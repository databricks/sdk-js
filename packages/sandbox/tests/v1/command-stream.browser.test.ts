import {describe, expect, it, vi} from 'vitest';

import {replayFirst} from '../../src/v1/command-stream';
import type {
  CommandStream,
  ProcessEventResponse,
} from '../../src/v1/command-stream';

const started: ProcessEventResponse = {
  process_event: {start: {pid: 42, command_id: 'cmd-1'}},
  sequence_number: 1,
};
const exited: ProcessEventResponse = {
  process_event: {end: {exit_code: 0}},
  sequence_number: 2,
};

describe('replayFirst iterator cleanup', () => {
  it.each(
    ['read', 'throw before start', 'throw after start'].flatMap(operation =>
      ['resolve', 'reject'].map(cleanup => ({operation, cleanup}))
    )
  )(
    'reports $operation failure before stalled cleanup can $cleanup',
    async ({operation, cleanup}) => {
      const failure = new Error('stream stopped');
      const cleanupFailure = new Error('late cleanup failure');
      const completed =
        Promise.withResolvers<IteratorResult<ProcessEventResponse>>();
      const next = vi.fn(
        (): Promise<IteratorResult<ProcessEventResponse>> =>
          Promise.reject(failure)
      );
      const returned = vi.fn(() => completed.promise);
      // The transport's cleanup remains pending until after error delivery.
      const iterator: AsyncIterator<ProcessEventResponse> = {
        next,
        return: returned,
      };
      const cancel = vi.fn();
      const source: CommandStream = {
        [Symbol.asyncIterator]: () => iterator,
        cancel,
      };
      const replay = replayFirst(source, iterator, {
        done: false,
        value: started,
      })[Symbol.asyncIterator]();
      if (operation !== 'throw before start') {
        expect(await replay.next()).toEqual({done: false, value: started});
      }
      const pending =
        operation === 'read' ? replay.next() : replay.throw?.(failure);
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        const outcome = await Promise.race([
          Promise.resolve(pending).then(
            result => ({result, failure: undefined}),
            (failure: unknown) => ({result: undefined, failure})
          ),
          new Promise<never>((_resolve, reject) => {
            timer = setTimeout(
              () => reject(new Error('cleanup blocked the original failure')),
              1000
            );
          }),
        ]);
        expect({
          ...outcome,
          reads: next.mock.calls,
          returns: returned.mock.calls,
          cancellations: cancel.mock.calls,
        }).toEqual({
          result: undefined,
          failure,
          reads: operation === 'read' ? [[]] : [],
          returns: [[]],
          cancellations: [],
        });
        expect(outcome.failure).toBe(failure);
      } finally {
        clearTimeout(timer);
        if (cleanup === 'resolve') {
          completed.resolve({done: true, value: undefined});
        } else {
          completed.reject(cleanupFailure);
        }
      }
      expect(await replay.next()).toEqual({done: true, value: undefined});
      expect(returned.mock.calls).toEqual([[]]);
    }
  );

  it.each(
    ['throw', 'reject'].flatMap(read =>
      ['absent', 'resolve', 'throw', 'reject'].map(cleanup => ({
        read,
        cleanup,
      }))
    )
  )(
    'preserves a $read read failure with $cleanup cleanup',
    async ({read, cleanup}) => {
      const readFailure = new Error('stream disconnected');
      const cleanupFailure = new Error('cleanup failed');
      const next = vi.fn((): Promise<IteratorResult<ProcessEventResponse>> => {
        if (read === 'throw') {
          throw readFailure;
        }
        return Promise.reject(readFailure);
      });
      const returned = vi.fn(
        (): Promise<IteratorResult<ProcessEventResponse>> => {
          if (cleanup === 'throw') {
            throw cleanupFailure;
          }
          if (cleanup === 'reject') {
            return Promise.reject(cleanupFailure);
          }
          return Promise.resolve({done: true, value: undefined});
        }
      );
      // The iterator models a transport whose read and cleanup fail separately.
      const iterator: AsyncIterator<ProcessEventResponse> = {
        next,
        ...(cleanup === 'absent' ? {} : {return: returned}),
      };
      const cancel = vi.fn();
      const source: CommandStream = {
        [Symbol.asyncIterator]: () => iterator,
        cancel,
      };
      const replay = replayFirst(source, iterator, {
        done: false,
        value: started,
      })[Symbol.asyncIterator]();
      const first = await replay.next();
      let result: IteratorResult<ProcessEventResponse> | undefined;
      let failure: unknown;
      try {
        result = await replay.next();
      } catch (error: unknown) {
        failure = error;
      }
      expect({
        first,
        result,
        failure,
        reads: next.mock.calls,
        returns: returned.mock.calls,
        cancellations: cancel.mock.calls,
      }).toEqual({
        first: {done: false, value: started},
        result: undefined,
        failure: readFailure,
        reads: [[]],
        returns: cleanup === 'absent' ? [] : [[]],
        cancellations: [],
      });
      expect(failure).toBe(readFailure);
    }
  );

  it.each(['throw', 'reject'])(
    'propagates a %s cleanup failure without a read failure',
    async cleanup => {
      const cleanupFailure = new Error('cleanup failed');
      const next = vi.fn((): Promise<IteratorResult<ProcessEventResponse>> => {
        return Promise.resolve({done: false, value: exited});
      });
      const returned = vi.fn(
        (): Promise<IteratorResult<ProcessEventResponse>> => {
          if (cleanup === 'throw') {
            throw cleanupFailure;
          }
          return Promise.reject(cleanupFailure);
        }
      );
      // The iterator models cleanup failing after a consumer stops normally.
      const iterator: AsyncIterator<ProcessEventResponse> = {
        next,
        return: returned,
      };
      const cancel = vi.fn();
      const source: CommandStream = {
        [Symbol.asyncIterator]: () => iterator,
        cancel,
      };
      const replay = replayFirst(source, iterator, {
        done: false,
        value: started,
      })[Symbol.asyncIterator]();
      const first = await replay.next();
      let result: IteratorResult<ProcessEventResponse> | undefined;
      let failure: unknown;
      try {
        result = await replay.return?.();
      } catch (error: unknown) {
        failure = error;
      }
      expect({
        first,
        result,
        failure,
        reads: next.mock.calls,
        returns: returned.mock.calls,
        cancellations: cancel.mock.calls,
      }).toEqual({
        first: {done: false, value: started},
        result: undefined,
        failure: cleanupFailure,
        reads: [],
        returns: [[]],
        cancellations: [],
      });
      expect(failure).toBe(cleanupFailure);
    }
  );

  it.each([
    {
      name: 'stopping at the buffered event',
      stopAfter: 1,
      want: {events: [started], cleanups: 1, returns: [[]]},
    },
    {
      name: 'stopping at a subsequent event',
      stopAfter: 2,
      want: {events: [started, exited], cleanups: 1, returns: [[]]},
    },
    {
      name: 'reaching normal exhaustion',
      stopAfter: 3,
      want: {events: [started, exited], cleanups: 1, returns: []},
    },
  ])('$name finalizes the producer once', async ({stopAfter, want}) => {
    let cleanups = 0;
    async function* produce(): AsyncGenerator<ProcessEventResponse> {
      try {
        yield started;
        yield exited;
      } finally {
        cleanups++;
      }
    }
    const iterator = produce();
    const returned = vi.spyOn(iterator, 'return');
    const source: CommandStream = {
      [Symbol.asyncIterator]: () => iterator,
      cancel: vi.fn(),
    };
    const wrapped = replayFirst(source, iterator, await iterator.next());
    const events: ProcessEventResponse[] = [];
    for await (const event of wrapped) {
      events.push(event);
      if (events.length === stopAfter) {
        break;
      }
    }
    expect({events, cleanups, returns: returned.mock.calls}).toEqual(want);
  });
  it.each(
    [false, true].flatMap(done =>
      ['return', 'throw'].flatMap(operation =>
        ['absent', 'resolve', 'throw', 'reject'].map(cleanup => ({
          done,
          operation,
          cleanup,
        }))
      )
    )
  )(
    'closes an unstarted wrapper with $operation, done=$done, cleanup=$cleanup',
    async ({done, operation, cleanup}) => {
      const injectedFailure = new Error('consumer stopped');
      const cleanupFailure = new Error('cleanup failed');
      const next = vi.fn((): Promise<IteratorResult<ProcessEventResponse>> => {
        return Promise.resolve({done: false, value: exited});
      });
      const returned = vi.fn(
        (): Promise<IteratorResult<ProcessEventResponse>> => {
          if (cleanup === 'throw') {
            throw cleanupFailure;
          }
          if (cleanup === 'reject') {
            return Promise.reject(cleanupFailure);
          }
          return Promise.resolve({done: true, value: undefined});
        }
      );
      // The admitted transport exposes independently fallible optional cleanup.
      const iterator: AsyncIterator<ProcessEventResponse> = {
        next,
        ...(cleanup === 'absent' ? {} : {return: returned}),
      };
      const cancel = vi.fn();
      const source: CommandStream = {
        [Symbol.asyncIterator]: () => iterator,
        cancel,
      };
      const replay = replayFirst(
        source,
        iterator,
        done ? {done: true, value: undefined} : {done: false, value: started}
      )[Symbol.asyncIterator]();
      let result: IteratorResult<ProcessEventResponse> | undefined;
      let failure: unknown;
      try {
        result =
          operation === 'return'
            ? await replay.return?.('closed')
            : await replay.throw?.(injectedFailure);
      } catch (error: unknown) {
        failure = error;
      }
      const after = await replay.next();
      const closedAgain = await replay.return?.();
      const cleanupFailed =
        !done && (cleanup === 'throw' || cleanup === 'reject');
      const expectedFailure =
        operation === 'throw'
          ? injectedFailure
          : cleanupFailed
            ? cleanupFailure
            : undefined;
      expect({
        result,
        failure,
        after,
        closedAgain,
        reads: next.mock.calls,
        returns: returned.mock.calls,
        cancellations: cancel.mock.calls,
      }).toEqual({
        result:
          expectedFailure === undefined
            ? {done: true, value: 'closed'}
            : undefined,
        failure: expectedFailure,
        after: {done: true, value: undefined},
        closedAgain: {done: true, value: undefined},
        reads: [],
        returns: !done && cleanup !== 'absent' ? [[]] : [],
        cancellations: [],
      });
      expect(failure).toBe(expectedFailure);
    }
  );

  it.each(['resolve', 'reject'])(
    'shares pending unstarted cleanup when it will %s',
    async cleanup => {
      const cleanupFailure = new Error('cleanup failed');
      const entered = Promise.withResolvers<void>();
      const completed =
        Promise.withResolvers<IteratorResult<ProcessEventResponse>>();
      const next = vi.fn(
        (): Promise<IteratorResult<ProcessEventResponse>> =>
          Promise.resolve({done: false, value: exited})
      );
      // The upstream iterator holds cleanup while both close requests are pending.
      const returned = vi.fn(() => {
        entered.resolve();
        return completed.promise;
      });
      const iterator: AsyncIterator<ProcessEventResponse> = {
        next,
        return: returned,
      };
      const cancel = vi.fn();
      const source: CommandStream = {
        [Symbol.asyncIterator]: () => iterator,
        cancel,
      };
      const replay = replayFirst(source, iterator, {
        done: false,
        value: started,
      })[Symbol.asyncIterator]();
      const settled: unknown[] = [];
      const pending = ['first', 'second'].map(value =>
        Promise.resolve(replay.return?.(value)).then(
          result => {
            const outcome = {result, failure: undefined};
            settled.push(outcome);
            return outcome;
          },
          (failure: unknown) => {
            const outcome = {result: undefined, failure};
            settled.push(outcome);
            return outcome;
          }
        )
      );
      try {
        await entered.promise;
        // Let all close continuations run while the producer remains blocked.
        await new Promise<void>(resolve => setTimeout(resolve, 0));
        expect({
          settled,
          reads: next.mock.calls,
          returns: returned.mock.calls,
          cancellations: cancel.mock.calls,
        }).toEqual({settled: [], reads: [], returns: [[]], cancellations: []});
      } finally {
        if (cleanup === 'resolve') {
          completed.resolve({done: true, value: undefined});
        } else {
          completed.reject(cleanupFailure);
        }
      }
      const outcomes = await Promise.all(pending);
      expect(outcomes).toEqual(
        cleanup === 'resolve'
          ? [
              {result: {done: true, value: 'first'}, failure: undefined},
              {result: {done: true, value: 'second'}, failure: undefined},
            ]
          : [
              {result: undefined, failure: cleanupFailure},
              {result: undefined, failure: cleanupFailure},
            ]
      );
      for (const outcome of outcomes) {
        expect(outcome.failure).toBe(
          cleanup === 'reject' ? cleanupFailure : undefined
        );
      }
      expect(await replay.return?.('again')).toEqual({
        done: true,
        value: 'again',
      });
      expect(returned.mock.calls).toEqual([[]]);
    }
  );
});
