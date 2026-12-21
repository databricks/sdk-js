import {describe, expect, it, vi} from 'vitest';

import {replayFirst} from '../../src/v1/command-stream';
import type {
  CommandStream,
  ProcessEventResponse,
} from '../../src/v1/command-stream';

const start: ProcessEventResponse = {
  process_event: {start: {pid: 42, command_id: 'cmd-1'}},
  sequence_number: 1,
};
const data: ProcessEventResponse = {
  process_event: {
    data: {stdout: Buffer.from('out'), stderr: Buffer.from('err')},
  },
  sequence_number: 2,
};
const end: ProcessEventResponse = {
  process_event: {end: {exit_code: 0}},
  sequence_number: 3,
};

// A controlled stream isolates replay behavior and exposes forwarded cancellation.
function commandStream(
  responses: ProcessEventResponse[],
  failure?: Error
): CommandStream & {cancel: ReturnType<typeof vi.fn>} {
  async function* iterate(): AsyncGenerator<ProcessEventResponse> {
    yield* responses;
    if (failure !== undefined) {
      throw failure;
    }
  }
  const iterator = iterate();
  return {[Symbol.asyncIterator]: () => iterator, cancel: vi.fn()};
}

describe('replayFirst', () => {
  it.each([
    {name: 'empty', responses: []},
    {name: 'one event', responses: [start]},
    {name: 'complete command', responses: [start, data, end]},
    {name: 'attached output', responses: [data, end]},
    {name: 'retained exit', responses: [end]},
  ])('replays all events of an $name stream', async ({responses}) => {
    const source = commandStream(responses);
    const iterator = source[Symbol.asyncIterator]();
    const wrapped = replayFirst(source, iterator, await iterator.next());
    expect(await Array.fromAsync(wrapped)).toEqual(responses);
    expect(source.cancel).not.toHaveBeenCalled();
  });

  it('forwards cancellation to the live stream', async () => {
    const source = commandStream([start]);
    const iterator = source[Symbol.asyncIterator]();
    const wrapped: CommandStream = replayFirst(
      source,
      iterator,
      await iterator.next()
    );
    wrapped.cancel();
    expect(source.cancel.mock.calls).toEqual([[]]);
  });

  it('does not advance an iterator after an admitted completion', async () => {
    const source = commandStream([start]);
    const iterator = {
      next: vi.fn(
        async (): Promise<IteratorResult<ProcessEventResponse>> => ({
          done: false,
          value: start,
        })
      ),
    };
    const wrapped = replayFirst(source, iterator, {
      done: true,
      value: undefined,
    });
    expect(await Array.fromAsync(wrapped)).toEqual([]);
    expect(iterator.next.mock.calls).toEqual([]);
  });

  it('preserves an error after replaying the first event', async () => {
    const failure = new Error('connection lost');
    const source = commandStream([start], failure);
    const iterator = source[Symbol.asyncIterator]();
    const wrapped = replayFirst(source, iterator, await iterator.next());
    const replay = wrapped[Symbol.asyncIterator]();
    expect(await replay.next()).toEqual({done: false, value: start});
    await expect(replay.next()).rejects.toBe(failure);
  });

  it('shares one iterator without replaying an event twice', async () => {
    const source = commandStream([start, data, end]);
    const iterator = source[Symbol.asyncIterator]();
    const wrapped = replayFirst(source, iterator, await iterator.next());
    const replay = wrapped[Symbol.asyncIterator]();
    expect(wrapped[Symbol.asyncIterator]()).toBe(replay);
    expect(await replay.next()).toEqual({done: false, value: start});
    expect(await Array.fromAsync(wrapped)).toEqual([data, end]);
  });
});
