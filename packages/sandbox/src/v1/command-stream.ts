import type {Buffer} from 'node:buffer';

export interface ProcessEventResponse {
  process_event?: {
    start?: {pid?: number; command_id?: string};
    data?: {stdout?: Buffer; stderr?: Buffer; pty?: Buffer};
    end?: {exit_code?: number};
  };
  sequence_number?: number;
}

export interface CommandStream extends AsyncIterable<ProcessEventResponse> {
  cancel(): void;
}

export function replayFirst(
  stream: CommandStream,
  iterator: AsyncIterator<ProcessEventResponse>,
  first: IteratorResult<ProcessEventResponse>
): CommandStream {
  let consumed = false;
  async function* iterate(): AsyncGenerator<ProcessEventResponse> {
    consumed = true;
    if (first.done === true) {
      return;
    }
    let exhausted = false;
    let failed = false;
    try {
      yield first.value;
      for (;;) {
        const next = await iterator.next();
        if (next.done === true) {
          exhausted = true;
          return;
        }
        yield next.value;
      }
    } catch (error: unknown) {
      failed = true;
      throw error;
    } finally {
      if (!exhausted) {
        if (failed) {
          // A stalled producer's cleanup must not hide its read failure.
          void Promise.resolve()
            .then(() => iterator.return?.())
            .catch(() => undefined);
        } else {
          await iterator.return?.();
        }
      }
    }
  }
  const generator = iterate();
  let unconsumedCleanup:
    | Promise<IteratorResult<ProcessEventResponse>>
    | undefined;
  async function closeUnconsumed(): Promise<void> {
    if (!consumed) {
      consumed = true;
      if (first.done !== true) {
        unconsumedCleanup = iterator.return?.();
      }
    }
    try {
      // Concurrent closes wait for the same producer cleanup.
      await unconsumedCleanup;
    } finally {
      unconsumedCleanup = undefined;
    }
  }
  async function finish(
    operation: Promise<IteratorResult<ProcessEventResponse>>
  ): Promise<IteratorResult<ProcessEventResponse>> {
    try {
      const result = await operation;
      // An unstarted generator skips finally despite owning an admitted iterator.
      await closeUnconsumed();
      return result;
    } catch (failure: unknown) {
      // Unstarted cleanup must not delay the consumer's injected failure.
      void closeUnconsumed().catch(() => undefined);
      throw failure;
    }
  }
  const cursor: AsyncIterator<ProcessEventResponse> = {
    next: (): Promise<IteratorResult<ProcessEventResponse>> => generator.next(),
    return: (value?: unknown): Promise<IteratorResult<ProcessEventResponse>> =>
      finish(generator.return(value)),
    throw: (error?: unknown): Promise<IteratorResult<ProcessEventResponse>> =>
      finish(generator.throw(error)),
  };
  return {
    [Symbol.asyncIterator]: () => cursor,
    cancel: (): void => {
      stream.cancel();
    },
  };
}
