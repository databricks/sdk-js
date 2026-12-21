import {afterEach, describe, expect, it, vi} from 'vitest';
import {status} from '@grpc/grpc-js';

import {openStreamWithRetry} from '../../src/v1/stream-admission';
import type {
  CommandStream,
  ProcessEventResponse,
} from '../../src/v1/command-stream';

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const start: ProcessEventResponse = {
  process_event: {start: {pid: 42, command_id: 'cmd-1'}},
  sequence_number: 1,
};
const end: ProcessEventResponse = {
  process_event: {end: {exit_code: 0}},
  sequence_number: 2,
};

// A controlled stream exposes open failures and cancellation without a transport.
function externalStream(
  responses: ProcessEventResponse[],
  failure?: Error
): CommandStream & {cancel: ReturnType<typeof vi.fn>} {
  async function* iterate(): AsyncGenerator<ProcessEventResponse> {
    if (failure !== undefined) {
      throw failure;
    }
    yield* responses;
  }
  const iterator = iterate();
  return {[Symbol.asyncIterator]: () => iterator, cancel: vi.fn()};
}

describe('openStreamWithRetry', () => {
  it.each(
    [false, true].flatMap(retryOnOpen =>
      ['own', 'inherited'].flatMap(location =>
        ['factory', 'first response'].map(phase => ({
          retryOnOpen,
          location,
          phase,
        }))
      )
    )
  )(
    'preserves an unreadable $location status from the $phase (retry=$retryOnOpen)',
    async ({retryOnOpen, location, phase}) => {
      class TransportFailure extends Error {}
      const failure = new TransportFailure('original admission failure');
      let inspections = 0;
      Object.defineProperty(
        location === 'own' ? failure : TransportFailure.prototype,
        'code',
        {
          get: () => {
            inspections++;
            throw new Error('status inspection failed');
          },
        }
      );
      let attempts = 0;
      let cancellations = 0;
      let returns = 0;
      // The external stream may report failures with caller-defined diagnostics.
      const source: CommandStream = {
        cancel: () => {
          cancellations++;
        },
        [Symbol.asyncIterator]: () => ({
          next: () => Promise.reject(failure),
          return: () => {
            returns++;
            return Promise.resolve({done: true, value: undefined});
          },
        }),
      };
      const outcome = await openStreamWithRetry(
        () => {
          attempts++;
          if (phase === 'factory') {
            throw failure;
          }
          return source;
        },
        {retryOnOpen, options: {timeout: 0}}
      ).then(
        async admitted => ({
          events: await Array.fromAsync(admitted),
          error: undefined,
          originalError: false,
        }),
        (error: unknown) => ({
          events: [],
          error,
          originalError: error === failure,
        })
      );
      expect({
        ...outcome,
        attempts,
        cancellations,
        returns,
        inspections,
      }).toStrictEqual({
        events: [],
        error: failure,
        originalError: true,
        attempts: 1,
        cancellations: phase === 'factory' ? 0 : 1,
        returns: phase === 'factory' ? 0 : 1,
        inspections: retryOnOpen ? 1 : 0,
      });
    }
  );

  it.each(
    [false, true].flatMap(retryOnOpen =>
      [false, true].flatMap(synchronous =>
        [false, true].flatMap(native =>
          [false, true].map(nestedCause => ({
            retryOnOpen,
            synchronous,
            native,
            nestedCause,
            nativeLabel: nestedCause
              ? `${String(native)} with nested cause`
              : native,
          }))
        )
      )
    )
  )(
    'preserves factory status: retry=$retryOnOpen synchronous=$synchronous native=$nativeLabel',
    async ({retryOnOpen, synchronous, native, nestedCause}) => {
      const diagnostic = Symbol('factory diagnostic');
      const statusFields = {
        code: status.UNAVAILABLE,
        details: 'factory unavailable',
        [diagnostic]: 'connection not established',
        ...(nestedCause && {cause: new Error('socket unavailable')}),
      };
      const failure = native
        ? Object.assign(new Error('factory unavailable'), statusFields)
        : statusFields;
      const expected =
        failure instanceof Error
          ? failure
          : Object.assign(
              new Error('Command transport failed', {cause: failure}),
              statusFields,
              {cause: failure}
            );
      const recovered = externalStream([start, end]);
      let attempts = 0;
      const observed: Error[] = [];
      // The external factory can fail before returning its stream promise.
      const outcome = await openStreamWithRetry(
        () => {
          if (++attempts > 1) {
            return recovered;
          }
          if (synchronous) {
            throw failure;
          }
          return Promise.reject(failure);
        },
        {
          retryOnOpen,
          options: {
            timeout: 0,
            retrier: () => ({
              isRetriable: error => {
                observed.push(error);
                return Reflect.get(error, 'code') === status.UNAVAILABLE
                  ? 0
                  : undefined;
              },
            }),
          },
        }
      ).then(
        async stream => ({
          events: await Array.fromAsync(stream),
          error: undefined,
        }),
        (error: unknown) => ({events: [], error})
      );
      expect({
        outcome,
        attempts,
        observed,
        cancellations: recovered.cancel.mock.calls,
      }).toStrictEqual({
        outcome: {
          events: retryOnOpen ? [start, end] : [],
          error: retryOnOpen ? undefined : expected,
        },
        attempts: retryOnOpen ? 2 : 1,
        observed: retryOnOpen ? [expected] : [],
        cancellations: [],
      });
      const actual = retryOnOpen ? observed[0] : outcome.error;
      if (!(actual instanceof Error)) {
        expect.fail(
          'expected the original factory status to remain observable'
        );
      }
      const properties = [actual, expected].map(error => ({
        constructor: error.constructor,
        descriptors: Object.fromEntries(
          Reflect.ownKeys(error)
            .filter(key => key !== 'stack')
            .map(key => [key, Object.getOwnPropertyDescriptor(error, key)])
        ),
      }));
      expect(properties[0]).toStrictEqual(properties[1]);
      expect(native ? actual : actual.cause).toBe(failure);
    }
  );

  it.each(
    [false, true].flatMap(retryOnOpen =>
      [false, true].flatMap(cancelThrows =>
        (['factory', 'iterator', 'first response'] as const).map(phase => ({
          retryOnOpen,
          cancelThrows,
          phase,
        }))
      )
    )
  )(
    'rejects cancellation at the $phase handoff: retry=$retryOnOpen cancelThrows=$cancelThrows',
    async ({retryOnOpen, cancelThrows, phase}) => {
      const controller = new AbortController();
      const failure = new DOMException('admission stopped', 'AbortError');
      let attempts = 0;
      let acquisitions = 0;
      let reads = 0;
      let returns = 0;
      const iterator: AsyncIterator<ProcessEventResponse> = {
        next: () => {
          reads++;
          if (phase === 'first response') {
            queueMicrotask(() => controller.abort(failure));
          }
          return Promise.resolve({done: false, value: start});
        },
        return: () => {
          returns++;
          return Promise.resolve({done: true, value: undefined});
        },
      };
      const cancel = vi.fn(() => {
        if (cancelThrows) {
          throw new Error('cleanup failed');
        }
      });
      // The external stream controls cancellation at each asynchronous handoff.
      const source: CommandStream = {
        [Symbol.asyncIterator]: () => {
          acquisitions++;
          if (phase === 'iterator') {
            controller.abort(failure);
          }
          return iterator;
        },
        cancel,
      };
      const outcome = await openStreamWithRetry(
        () => {
          attempts++;
          if (phase === 'factory') {
            queueMicrotask(() => controller.abort(failure));
          }
          return source;
        },
        {
          retryOnOpen,
          options: {
            signal: controller.signal,
            timeout: 0,
            retrier: () => ({isRetriable: () => 0}),
          },
        }
      ).then(
        () => ({admitted: true, error: undefined, originalError: false}),
        (error: unknown) => ({
          admitted: false,
          error,
          originalError: error === failure,
        })
      );
      expect({
        ...outcome,
        attempts,
        acquisitions,
        reads,
        returns,
        cancellations: cancel.mock.calls,
      }).toStrictEqual({
        admitted: false,
        error: failure,
        originalError: true,
        attempts: 1,
        acquisitions: phase === 'factory' ? 0 : 1,
        reads: phase === 'first response' ? 1 : 0,
        returns: phase === 'factory' ? 0 : 1,
        cancellations: [[]],
      });
    }
  );

  it.each(
    [false, true].flatMap(retryOnOpen =>
      [false, true].flatMap(cancelThrows =>
        ['method', 'getter'].map(acquisition => ({
          retryOnOpen,
          cancelThrows,
          acquisition,
        }))
      )
    )
  )(
    'cancels a stream whose iterator $acquisition throws: retry=$retryOnOpen cancelThrows=$cancelThrows',
    async ({retryOnOpen, cancelThrows, acquisition}) => {
      const failure = Object.assign(new Error('iterator unavailable'), {
        code: status.UNAVAILABLE,
      });
      let acquisitions = 0;
      let attempts = 0;
      const cancel = vi.fn(() => {
        if (cancelThrows) {
          throw new Error('cleanup failed');
        }
      });
      // A caller-owned stream can fail before it provides an iterator to clean up.
      const failedSource: CommandStream =
        acquisition === 'method'
          ? {
              [Symbol.asyncIterator]: () => {
                acquisitions++;
                throw failure;
              },
              cancel,
            }
          : {
              get [Symbol.asyncIterator](): () => AsyncIterator<ProcessEventResponse> {
                acquisitions++;
                throw failure;
              },
              cancel,
            };
      const recoveredSource = externalStream([start, end]);
      const outcome = await openStreamWithRetry(
        () => (++attempts === 1 ? failedSource : recoveredSource),
        {
          retryOnOpen,
          options: {
            timeout: 0,
            retrier: () => ({isRetriable: () => 0}),
          },
        }
      ).then(
        async admitted => ({
          events: await Array.fromAsync(admitted),
          error: undefined,
          originalError: false,
        }),
        (error: unknown) => ({
          events: [],
          error,
          originalError: error === failure,
        })
      );
      expect({
        ...outcome,
        attempts,
        acquisitions,
        failedCancellations: cancel.mock.calls,
        recoveredCancellations: recoveredSource.cancel.mock.calls,
      }).toStrictEqual({
        events: retryOnOpen ? [start, end] : [],
        error: retryOnOpen ? undefined : failure,
        originalError: !retryOnOpen,
        attempts: retryOnOpen ? 2 : 1,
        acquisitions: 1,
        failedCancellations: [[]],
        recoveredCancellations: [],
      });
    }
  );

  it.each([false, true])(
    'rejects a stream whose factory aborted before returning: retry=%s',
    async retryOnOpen => {
      const controller = new AbortController();
      const failure = new DOMException('admission stopped', 'AbortError');
      let cancellations = 0;
      let iterations = 0;
      const source: CommandStream = {
        async *[Symbol.asyncIterator]() {
          iterations++;
          yield start;
          yield end;
        },
        cancel: () => {
          cancellations++;
        },
      };
      const outcome = await openStreamWithRetry(
        () => {
          controller.abort(failure);
          return source;
        },
        {retryOnOpen, options: {signal: controller.signal, timeout: 0}}
      ).then(
        async admitted => ({
          events: await Array.fromAsync(admitted),
          error: undefined,
        }),
        (error: unknown) => ({events: [], error})
      );
      expect({...outcome, cancellations, iterations}).toStrictEqual({
        events: [],
        error: failure,
        cancellations: 1,
        iterations: 0,
      });
    }
  );

  it.each(
    [false, true].flatMap(retryOnOpen =>
      ['abort', 'deadline'].flatMap(reason =>
        ['stream', 'throwing cancel', 'reject'].map(settlement => ({
          retryOnOpen,
          reason,
          settlement,
        }))
      )
    )
  )(
    'ends a pending factory before late $settlement: retry=$retryOnOpen reason=$reason',
    async ({retryOnOpen, reason, settlement}) => {
      vi.useFakeTimers();
      const controller = new AbortController();
      const deadline = new AbortController();
      // Control the deadline clock without replacing admission or retry behavior.
      vi.spyOn(AbortSignal, 'timeout').mockReturnValue(deadline.signal);
      const failure = new DOMException(
        'admission stopped',
        reason === 'abort' ? 'AbortError' : 'TimeoutError'
      );
      const pending = Promise.withResolvers<CommandStream>();
      const started = Promise.withResolvers<void>();
      let attempts = 0;
      let cancellations = 0;
      let iterations = 0;
      const source: CommandStream = {
        async *[Symbol.asyncIterator]() {
          iterations++;
          yield start;
          yield end;
        },
        cancel: () => {
          cancellations++;
          if (settlement === 'throwing cancel') {
            throw new Error('late cleanup failed');
          }
        },
      };
      let outcome: {events: ProcessEventResponse[]; error: unknown} | undefined;
      const opening = openStreamWithRetry(
        () => {
          attempts++;
          started.resolve();
          return pending.promise;
        },
        {
          retryOnOpen,
          options: {
            signal: controller.signal,
            timeout: 100,
            retrier: () => ({isRetriable: () => 0}),
          },
        }
      ).then(
        async admitted => {
          outcome = {events: await Array.fromAsync(admitted), error: undefined};
        },
        (error: unknown) => {
          outcome = {events: [], error};
        }
      );
      await started.promise;
      (reason === 'abort' ? controller : deadline).abort(failure);
      await vi.advanceTimersByTimeAsync(0);
      const beforeLate = outcome;
      if (settlement === 'reject') {
        pending.reject(new Error('late factory failure'));
      } else {
        pending.resolve(source);
      }
      await vi.advanceTimersByTimeAsync(0);
      await opening;
      expect({
        beforeLate,
        outcome,
        attempts,
        cancellations,
        iterations,
      }).toStrictEqual({
        beforeLate: {events: [], error: failure},
        outcome: {events: [], error: failure},
        attempts: 1,
        cancellations: settlement === 'reject' ? 0 : 1,
        iterations: 0,
      });
    }
  );

  it.each(
    [false, true].flatMap(retryOnOpen =>
      [false, true].flatMap(cancelThrows =>
        ['throw', 'reject'].flatMap(nextMode =>
          ['return', 'throw', 'reject', 'pending'].map(returnMode => ({
            retryOnOpen,
            cancelThrows,
            nextMode,
            returnMode,
          }))
        )
      )
    )
  )(
    'preserves admission failure and releases iterator: retry=$retryOnOpen cancelThrows=$cancelThrows next=$nextMode return=$returnMode',
    async ({retryOnOpen, cancelThrows, nextMode, returnMode}) => {
      const failure = Object.assign(new Error('admission unavailable'), {
        code: status.UNAVAILABLE,
      });
      const cleanupFailure = new Error('cleanup failed');
      let attempts = 0;
      let cancellations = 0;
      let returns = 0;
      const iterator: AsyncIterator<ProcessEventResponse> = {
        next: () => {
          if (nextMode === 'throw') {
            throw failure;
          }
          return Promise.reject(failure);
        },
        return: () => {
          returns++;
          switch (returnMode) {
            case 'throw':
              throw cleanupFailure;
            case 'reject':
              return Promise.reject(cleanupFailure);
            case 'pending':
              return new Promise<IteratorResult<ProcessEventResponse>>(
                () => undefined
              );
            default:
              return Promise.resolve({done: true, value: undefined});
          }
        },
      };
      // An external stream exercises caller-owned cancellation and cleanup.
      const failedSource: CommandStream = {
        [Symbol.asyncIterator]: () => iterator,
        cancel: () => {
          cancellations++;
          if (cancelThrows) {
            throw cleanupFailure;
          }
        },
      };
      const outcome = await openStreamWithRetry(
        () => (++attempts === 1 ? failedSource : externalStream([start, end])),
        {
          retryOnOpen,
          options: {
            timeout: 0,
            retrier: () => ({isRetriable: () => 0}),
          },
        }
      ).then(
        async admitted => ({
          events: await Array.fromAsync(admitted),
          error: undefined,
        }),
        (error: unknown) => ({events: [], error})
      );
      expect({...outcome, attempts, cancellations, returns}).toStrictEqual({
        events: retryOnOpen ? [start, end] : [],
        error: retryOnOpen ? undefined : failure,
        attempts: retryOnOpen ? 2 : 1,
        cancellations: 1,
        returns: 1,
      });
    }
  );

  it('bounds unavailable admission retries without a first-response timeout', async () => {
    vi.useFakeTimers();
    const failure = Object.assign(new Error('unavailable'), {
      code: status.UNAVAILABLE,
    });
    const makeStream = vi.fn(() => {
      throw failure;
    });
    const opening = openStreamWithRetry(makeStream, {
      retryOnOpen: true,
      options: {timeout: 0},
    }).catch((error: unknown) => error);
    await vi.runAllTimersAsync();
    expect(await opening).toBe(failure);
    expect(makeStream).toHaveBeenCalledTimes(31);
  });

  it.each([
    {
      name: 'execute unavailable',
      retryOnOpen: false,
      code: status.UNAVAILABLE,
      failures: 1,
      retrier: () => ({isRetriable: () => 0}),
      fails: true,
      want: {events: [], attempts: 1, cancellations: [[[]]]},
    },
    {
      name: 'attachment permission denied',
      retryOnOpen: true,
      code: status.PERMISSION_DENIED,
      failures: 1,
      retrier: undefined,
      fails: true,
      want: {events: [], attempts: 1, cancellations: [[[]]]},
    },
    {
      name: 'attachment retried once',
      retryOnOpen: true,
      code: status.UNAVAILABLE,
      failures: 1,
      retrier: () => ({isRetriable: () => 0}),
      fails: false,
      want: {events: [start, end], attempts: 2, cancellations: [[[]], []]},
    },
    {
      name: 'caller retry cap',
      retryOnOpen: true,
      code: status.UNAVAILABLE,
      failures: Infinity,
      retrier: () => {
        let attempts = 0;
        return {isRetriable: () => (++attempts < 3 ? 0 : undefined)};
      },
      fails: true,
      want: {events: [], attempts: 3, cancellations: [[[]], [[]], [[]]]},
    },
  ])(
    'applies the open retry policy: $name',
    async ({retryOnOpen, code, failures, retrier, fails, want}) => {
      const failure = Object.assign(new Error('open failed'), {code});
      const sources: Array<ReturnType<typeof externalStream>> = [];
      const makeStream = () => {
        const source =
          sources.length < failures
            ? externalStream([], failure)
            : externalStream([start, end]);
        sources.push(source);
        return source;
      };
      const outcome = await openStreamWithRetry(makeStream, {
        retryOnOpen,
        options: retrier === undefined ? {} : {retrier},
      }).then(
        async admitted => ({
          events: await Array.fromAsync(admitted),
          error: undefined,
          originalError: false,
        }),
        (error: unknown) => ({
          events: [],
          error,
          originalError: error === failure,
        })
      );
      expect({
        ...outcome,
        attempts: sources.length,
        cancellations: sources.map(source => source.cancel.mock.calls),
      }).toStrictEqual({
        ...want,
        error: fails ? failure : undefined,
        originalError: fails,
      });
    }
  );

  it('releases the admission signal after the first event', async () => {
    const controller = new AbortController();
    const source = externalStream([start, end]);
    const admitted = await openStreamWithRetry(() => source, {
      retryOnOpen: false,
      clientTimeout: -1,
      options: {timeout: 0, signal: controller.signal},
    });
    controller.abort();
    expect(await Array.fromAsync(admitted)).toEqual([start, end]);
    expect(source.cancel.mock.calls).toEqual([]);
  });

  it.each([
    {
      name: 'expired',
      timeout: -1,
      errorName: 'TimeoutError',
      message: 'The operation was aborted due to timeout',
    },
    {
      name: 'aborted',
      timeout: 0,
      errorName: 'AbortError',
      message: 'admission stopped',
    },
  ])(
    'does not issue a request when already $name',
    async ({name, timeout, errorName, message}) => {
      const failure = new DOMException(message, errorName);
      const source = externalStream([start]);
      const makeStream = vi.fn(() => source);
      const outcome = await openStreamWithRetry(makeStream, {
        retryOnOpen: true,
        options: {
          timeout,
          ...(name === 'aborted' && {signal: AbortSignal.abort(failure)}),
        },
      }).then(
        async admitted => ({
          events: await Array.fromAsync(admitted),
          error: undefined,
          originalError: false,
        }),
        (error: unknown) => ({
          events: [],
          error,
          originalError: error === failure,
        })
      );
      expect({
        ...outcome,
        attempts: makeStream.mock.calls.length,
        cancellations: source.cancel.mock.calls,
      }).toStrictEqual({
        events: [],
        error: failure,
        originalError: name === 'aborted',
        attempts: 0,
        cancellations: [],
      });
    }
  );

  it.each(['abort', 'deadline'] as const)(
    'cancels and releases an idle open on %s',
    async reason => {
      vi.useFakeTimers();
      const controller = new AbortController();
      const deadline = new AbortController();
      // Control the deadline without replacing stream admission or cleanup.
      vi.spyOn(AbortSignal, 'timeout').mockReturnValue(deadline.signal);
      const failure = new DOMException(
        'admission stopped',
        reason === 'abort' ? 'AbortError' : 'TimeoutError'
      );
      const cancelled = Promise.withResolvers<void>();
      const cancel = vi.fn(() => {
        cancelled.resolve();
      });
      const source: CommandStream = {
        cancel,
        [Symbol.asyncIterator]: async function* () {
          await cancelled.promise;
        },
      };
      const makeStream = vi.fn(() => source);
      const opening = openStreamWithRetry(makeStream, {
        retryOnOpen: true,
        options: {signal: controller.signal, timeout: 5},
      });
      const outcome = opening.then(
        async admitted => ({
          events: await Array.fromAsync(admitted),
          error: undefined,
          originalError: false,
        }),
        (error: unknown) => ({
          events: [],
          error,
          originalError: error === failure,
        })
      );
      await vi.advanceTimersByTimeAsync(0);
      (reason === 'abort' ? controller : deadline).abort(failure);
      await vi.runAllTimersAsync();
      expect({
        ...(await outcome),
        attempts: makeStream.mock.calls.length,
        cancellations: cancel.mock.calls,
      }).toStrictEqual({
        events: [],
        error: failure,
        originalError: true,
        attempts: 1,
        cancellations: [[]],
      });
    }
  );
});
