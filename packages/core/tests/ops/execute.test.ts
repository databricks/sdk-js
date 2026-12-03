import {afterEach, describe, it, expect, vi} from 'vitest';
import {ApiError} from '../../src/apierror';
import {Code} from '../../src/apierror/codes';
import {execute, sleep} from '../../src/ops/execute';
import type {Retrier} from '../../src/ops/retrier';
import type {Limiter} from '../../src/ops/limiter';
import type {Options} from '../../src/ops/options';

describe('execute retries', () => {
  const retriableError = new Error('retriable error');
  const nonRetriableError = new Error('non-retriable error');
  const retrier: Retrier = {
    isRetriable(err: Error): number | undefined {
      return err === retriableError ? 0 : undefined;
    },
  };

  const testCases: {
    name: string;
    callErrors: (Error | undefined)[];
    options: Options;
    wantErr: Error | undefined;
    wantCallCount: number;
  }[] = [
    {
      name: 'no retrier - fail immediately',
      callErrors: [retriableError],
      options: {},
      wantErr: retriableError,
      wantCallCount: 1,
    },
    {
      name: 'non-retriable error - fail immediately',
      callErrors: [nonRetriableError],
      options: {retrier: () => retrier},
      wantErr: nonRetriableError,
      wantCallCount: 1,
    },
    {
      name: 'retriable error - retry once then succeed',
      callErrors: [retriableError, undefined],
      options: {retrier: () => retrier},
      wantErr: undefined,
      wantCallCount: 2,
    },
    {
      name: 'retriable error - retry multiple times then succeed',
      callErrors: [retriableError, retriableError, retriableError, undefined],
      options: {retrier: () => retrier},
      wantErr: undefined,
      wantCallCount: 4,
    },
    {
      name: 'retriable error - retry then fail with non-retriable',
      callErrors: [retriableError, nonRetriableError],
      options: {retrier: () => retrier},
      wantErr: nonRetriableError,
      wantCallCount: 2,
    },
  ];

  it.each(testCases)(
    '$name',
    async ({callErrors, options, wantErr, wantCallCount}) => {
      let gotCallCount = 0;
      const call = (): Promise<void> => {
        const err = callErrors[gotCallCount];
        gotCallCount++;
        if (err) {
          return Promise.reject(err);
        }
        return Promise.resolve();
      };

      if (wantErr) {
        await expect(execute(undefined, call, options)).rejects.toBe(wantErr);
      } else {
        await execute(undefined, call, options);
      }

      expect(gotCallCount).toBe(wantCallCount);
    }
  );
});

describe('execute retry wait at the deadline', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  const unavailable = new ApiError({
    code: Code.UNAVAILABLE,
    message: 'Service Unavailable',
    details: {unknownDetails: []},
    httpStatusCode: 503,
  });

  const testCases: {
    name: string;
    timeout: number | undefined;
    wait: number;
    wantErr: Error | undefined;
    wantAttempts: number;
    wantElapsed: number;
  }[] = [
    {
      name: 'a wait longer than the time left - error of the attempt at once',
      timeout: 100,
      wait: 60_000,
      wantErr: unavailable,
      wantAttempts: 1,
      wantElapsed: 0,
    },
    {
      name: 'a wait equal to the time left - error of the attempt at once',
      timeout: 100,
      wait: 100,
      wantErr: unavailable,
      wantAttempts: 1,
      wantElapsed: 0,
    },
    {
      name: 'a wait shorter than the time left - retry after the wait',
      timeout: 100,
      wait: 10,
      wantErr: undefined,
      wantAttempts: 2,
      wantElapsed: 10,
    },
    {
      name: 'no timeout - retry after the wait',
      timeout: undefined,
      wait: 60_000,
      wantErr: undefined,
      wantAttempts: 2,
      wantElapsed: 60_000,
    },
  ];

  it.each(testCases)(
    '$name',
    async ({timeout, wait, wantErr, wantAttempts, wantElapsed}) => {
      // The deadline's clock and the retry wait are fake. The timeout's
      // signal keeps its real timer, which the test ends long before.
      vi.useFakeTimers({toFake: ['setTimeout', 'clearTimeout', 'performance']});
      let gotAttempts = 0;
      const call = (): Promise<void> => {
        gotAttempts++;
        return gotAttempts === 1
          ? Promise.reject(unavailable)
          : Promise.resolve();
      };
      const opts: Options = {
        retrier: () => ({isRetriable: () => wait}),
        ...(timeout !== undefined && {timeout}),
      };

      const start = performance.now();
      const got = execute(undefined, call, opts).then(
        () => ({err: undefined, elapsed: performance.now() - start}),
        (err: unknown) => ({err, elapsed: performance.now() - start})
      );
      await vi.runAllTimersAsync();

      expect({...(await got), attempts: gotAttempts}).toStrictEqual({
        err: wantErr,
        elapsed: wantElapsed,
        attempts: wantAttempts,
      });
    }
  );
});

describe('execute timeout', () => {
  const testCases: {
    name: string;
    ctxTimeout: number;
    optTimeout: number;
    callDelay: number;
    wantTimeout: boolean;
    wantCalls: number;
  }[] = [
    {
      name: 'no timeout - call succeeds',
      ctxTimeout: 0,
      optTimeout: 0,
      callDelay: 10,
      wantTimeout: false,
      wantCalls: 1,
    },
    {
      name: 'context timeout - call times out',
      ctxTimeout: 10,
      optTimeout: 0,
      callDelay: 50,
      wantTimeout: true,
      wantCalls: 1,
    },
    {
      name: 'option timeout - call times out',
      ctxTimeout: 0,
      optTimeout: 10,
      callDelay: 50,
      wantTimeout: true,
      wantCalls: 1,
    },
    {
      name: 'minimum timeout - context timeout',
      ctxTimeout: 10,
      optTimeout: 100,
      callDelay: 50,
      wantTimeout: true,
      wantCalls: 1,
    },
    {
      name: 'minimum timeout - option timeout',
      ctxTimeout: 100,
      optTimeout: 10,
      callDelay: 50,
      wantTimeout: true,
      wantCalls: 1,
    },
    {
      name: 'negative option timeout - call times out',
      ctxTimeout: 0,
      optTimeout: -1,
      callDelay: 50,
      wantTimeout: true,
      wantCalls: 0,
    },
    {
      name: 'negative option timeout - earlier than the context timeout',
      ctxTimeout: 100,
      optTimeout: -1,
      callDelay: 50,
      wantTimeout: true,
      wantCalls: 0,
    },
  ];

  it.each(testCases)(
    '$name',
    async ({ctxTimeout, optTimeout, callDelay, wantTimeout, wantCalls}) => {
      // Cancellable call that succeeds after the call delay or throws the
      // abort reason if the signal is aborted.
      let gotCalls = 0;
      const call = async (signal?: AbortSignal): Promise<void> => {
        gotCalls++;
        await sleep(callDelay, signal);
      };

      const signal =
        ctxTimeout > 0 ? AbortSignal.timeout(ctxTimeout) : undefined;

      const opts: Options = optTimeout !== 0 ? {timeout: optTimeout} : {};

      if (wantTimeout) {
        await expect(execute(signal, call, opts)).rejects.toMatchObject({
          name: 'TimeoutError',
        });
      } else {
        await execute(signal, call, opts);
      }
      expect(gotCalls).toBe(wantCalls);
    }
  );
});

describe('execute rate limiting', () => {
  const testError = new Error('rate limited');

  const testCases: {
    name: string;
    limiter: Limiter | undefined;
    wantErr: Error | undefined;
    wantCalls: number;
  }[] = [
    {
      name: 'no limiter - call proceeds',
      limiter: undefined,
      wantErr: undefined,
      wantCalls: 1,
    },
    {
      name: 'limiter allows - call proceeds',
      limiter: {
        wait(): Promise<void> {
          // No-op limiter that always allows.
          return Promise.resolve();
        },
      },
      wantErr: undefined,
      wantCalls: 1,
    },
    {
      name: 'limiter blocks - call fails',
      limiter: {
        wait(): Promise<void> {
          return Promise.reject(testError);
        },
      },
      wantErr: testError,
      wantCalls: 0,
    },
  ];

  it.each(testCases)('$name', async ({limiter, wantErr, wantCalls}) => {
    let gotCalls = 0;
    const call = (): Promise<void> => {
      gotCalls++;
      return Promise.resolve();
    };

    const opts: Options = limiter ? {rateLimiter: limiter} : {};

    if (wantErr) {
      await expect(execute(undefined, call, opts)).rejects.toBe(wantErr);
    } else {
      await execute(undefined, call, opts);
    }

    expect(gotCalls).toBe(wantCalls);
  });
});

describe('execute rate limiting at the deadline', () => {
  const testCases: {
    name: string;
    wait: (signal?: AbortSignal) => Promise<void>;
    timeout?: number;
    abortAfter?: number;
    abortedBefore?: boolean;
    abortInWait?: boolean;
    wantErrName: string | undefined;
    wantWaits: number;
  }[] = [
    {
      name: 'a wait that never ends - deadline error',
      wait: () => new Promise<void>(() => undefined),
      timeout: 10,
      wantErrName: 'TimeoutError',
      wantWaits: 1,
    },
    {
      name: 'a wait that never ends - caller abort',
      wait: () => new Promise<void>(() => undefined),
      abortAfter: 10,
      wantErrName: 'AbortError',
      wantWaits: 1,
    },
    {
      name: 'a wait longer than the deadline - deadline error',
      wait: () => sleep(50),
      timeout: 10,
      wantErrName: 'TimeoutError',
      wantWaits: 1,
    },
    {
      name: 'a wait that honors the signal - deadline error',
      wait: signal => sleep(50, signal),
      timeout: 10,
      wantErrName: 'TimeoutError',
      wantWaits: 1,
    },
    {
      name: 'a signal aborted before the call - limiter not called',
      wait: (signal): Promise<void> => {
        // Throws synchronously, as a limiter can when it checks the signal.
        signal?.throwIfAborted();
        return Promise.resolve();
      },
      abortedBefore: true,
      wantErrName: 'AbortError',
      wantWaits: 0,
    },
    {
      name: 'a wait that aborts the signal and throws - limiter error',
      wait: (signal): Promise<void> => {
        // Throws synchronously, after the caller's abort in the same tick.
        signal?.throwIfAborted();
        return Promise.resolve();
      },
      abortInWait: true,
      wantErrName: 'AbortError',
      wantWaits: 1,
    },
    {
      name: 'a wait shorter than the deadline - call proceeds',
      wait: () => sleep(50),
      timeout: 1000,
      wantErrName: undefined,
      wantWaits: 1,
    },
  ];

  it.each(testCases)(
    '$name',
    async ({
      wait,
      timeout,
      abortAfter,
      abortedBefore,
      abortInWait,
      wantErrName,
      wantWaits,
    }) => {
      const controller = new AbortController();
      let waitSignal: AbortSignal | undefined;
      let gotWaits = 0;
      const limiter: Limiter = {
        wait(signal?: AbortSignal): Promise<void> {
          gotWaits++;
          waitSignal = signal;
          if (abortInWait === true) {
            controller.abort();
          }
          return wait(signal);
        },
      };
      let gotCalls = 0;
      const call = (): Promise<void> => {
        gotCalls++;
        return Promise.resolve();
      };
      if (abortAfter !== undefined) {
        setTimeout(() => {
          controller.abort();
        }, abortAfter);
      }
      if (abortedBefore === true) {
        controller.abort();
      }
      const callerSignal =
        abortAfter !== undefined ||
        abortedBefore === true ||
        abortInWait === true
          ? controller.signal
          : undefined;
      const opts: Options = {
        rateLimiter: limiter,
        ...(timeout !== undefined && {timeout}),
      };

      const gotErr = await execute(callerSignal, call, opts).then(
        () => undefined,
        (err: unknown) => err
      );
      expect(gotWaits).toBe(wantWaits);
      if (wantErrName !== undefined) {
        // The call rejects with the reason of the signal that aborted, the
        // deadline's or the caller's.
        const abortedSignal = waitSignal ?? callerSignal;
        expect(abortedSignal?.aborted).toBe(true);
        expect(gotErr).toBe(abortedSignal?.reason);
        expect(gotErr).toMatchObject({name: wantErrName});
        // An attempt that the wait releases after the deadline isn't sent.
        await sleep(60);
        expect(gotCalls).toBe(0);
      } else {
        expect(gotErr).toBeUndefined();
        expect(gotCalls).toBe(1);
      }
    }
  );
});

describe('execute cancellation after the rate limiter wait', () => {
  // The caller aborts the given number of microtasks after the limiter's wait
  // resolves, which covers each point up to where an attempt starts.
  it.each([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])(
    'should not start an attempt on an aborted signal %i microtasks after the wait',
    async depth => {
      const controller = new AbortController();
      const abortAfterMicrotasks = (n: number): void => {
        if (n === 0) {
          controller.abort();
          return;
        }
        queueMicrotask(() => {
          abortAfterMicrotasks(n - 1);
        });
      };
      const limiter: Limiter = {
        wait(): Promise<void> {
          abortAfterMicrotasks(depth);
          return Promise.resolve();
        },
      };
      const gotAbortedAtAttempt: boolean[] = [];
      const call = (signal?: AbortSignal): Promise<void> => {
        gotAbortedAtAttempt.push(signal?.aborted ?? false);
        return Promise.resolve();
      };

      const gotErr = await execute(controller.signal, call, {
        rateLimiter: limiter,
      }).then(
        () => undefined,
        (err: unknown) => err
      );
      // Either the abort ends the call before its attempt, or the attempt
      // starts on a live signal before the abort.
      if (gotErr === undefined) {
        expect(gotAbortedAtAttempt).toEqual([false]);
      } else {
        expect(gotErr).toBe(controller.signal.reason);
        expect(gotAbortedAtAttempt).toEqual([]);
      }
    }
  );
});

describe('sleep listener cleanup', () => {
  it('should not leave stale listeners on the signal after resolution', async () => {
    const controller = new AbortController();
    const signal = controller.signal;

    const ctSpy = vi.spyOn(globalThis, 'clearTimeout');

    // Simulate 5 retries, each sleeping 0 ms with the same signal.
    for (let i = 0; i < 5; i++) {
      await sleep(0, signal);
    }

    // Abort the signal. If any stale listeners remained, they would call
    // clearTimeout. Zero calls means every listener was properly removed.
    controller.abort();

    expect(ctSpy).toHaveBeenCalledTimes(0);

    ctSpy.mockRestore();
  });
});

describe('execute context cancellation', () => {
  it('should stop retrying when the signal is aborted', async () => {
    const testErr = new Error('test error');
    const call = (): Promise<void> => Promise.reject(testErr); // Always fail.
    const retrier: Retrier = {
      isRetriable(): number | undefined {
        return 5; // Always retry after 5ms.
      },
    };

    const controller = new AbortController();
    setTimeout(() => {
      controller.abort();
    }, 10);

    await expect(
      execute(controller.signal, call, {retrier: () => retrier})
    ).rejects.toMatchObject({name: 'AbortError'});
  });
});
