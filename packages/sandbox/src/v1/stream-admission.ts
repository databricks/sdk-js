import {status} from '@grpc/grpc-js';
import {retryOn} from '@databricks/sdk-core/ops';
import type {Retrier} from '@databricks/sdk-core/ops';
import type {CallOptions} from '@databricks/sdk-options/call';

import {toCommandError} from './command-error.js';
import {replayFirst} from './command-stream.js';
import type {CommandStream, ProcessEventResponse} from './command-stream.js';
import {executeStreamingResponseCall} from './utils.js';

const MAX_ATTACH_OPEN_RETRIES = 30;

interface OpenStreamConfig {
  retryOnOpen: boolean;
  options?: CallOptions | undefined;
  clientTimeout?: number | undefined;
}

export async function waitWithSignal<Result>(
  pending: Promise<Result>,
  signal: AbortSignal | undefined
): Promise<Result> {
  if (signal === undefined) {
    return pending;
  }
  let onAbort = (): void => undefined;
  const stopped = new Promise<never>((_resolve, reject) => {
    onAbort = (): void => {
      reject(toCommandError(signal.reason));
    };
    signal.addEventListener('abort', onAbort, {once: true});
    if (signal.aborted) {
      onAbort();
    }
  });
  try {
    return await Promise.race([stopped, pending]);
  } finally {
    signal.removeEventListener('abort', onAbort);
  }
}

export async function openStreamWithRetry(
  makeStream: (signal?: AbortSignal) => CommandStream | Promise<CommandStream>,
  config: OpenStreamConfig
): Promise<CommandStream> {
  const {retrier, ...rest} = config.options ?? {};
  const options: CallOptions = {
    ...rest,
    ...(config.retryOnOpen && {
      retrier:
        retrier ??
        ((): Retrier => {
          let remaining = MAX_ATTACH_OPEN_RETRIES;
          return retryOn({}, (error: unknown) => {
            try {
              return (
                typeof error === 'object' &&
                error !== null &&
                'code' in error &&
                error.code === status.UNAVAILABLE &&
                remaining-- > 0
              );
            } catch {
              // Unreadable status cannot justify retrying or replace the failure.
              return false;
            }
          });
        }),
    }),
  };
  let admitted: CommandStream | undefined;
  await executeStreamingResponseCall(
    async signal => {
      const pendingStream = new Promise<CommandStream>(resolve => {
        resolve(makeStream(signal));
      });
      let stream: CommandStream;
      try {
        stream = await waitWithSignal(pendingStream, signal);
      } catch (error) {
        // A factory can finish after cancellation, when no caller owns its stream.
        void pendingStream.then(
          lateStream => {
            try {
              lateStream.cancel();
            } catch {
              // Cleanup must not replace the cancellation already reported.
            }
          },
          () => undefined
        );
        throw toCommandError(error);
      }
      let iterator: AsyncIterator<ProcessEventResponse> | undefined;
      try {
        signal?.throwIfAborted();
        iterator = stream[Symbol.asyncIterator]();
        signal?.throwIfAborted();
        const first = await waitWithSignal(iterator.next(), signal);
        signal?.throwIfAborted();
        admitted = replayFirst(stream, iterator, first);
      } catch (error) {
        try {
          stream.cancel();
        } catch {
          // Cleanup must preserve the admission error and its retry policy.
        }
        // A blocked producer must not delay cancellation or the next attempt.
        void Promise.resolve()
          .then(() => iterator?.return?.())
          .catch(() => undefined);
        throw toCommandError(error);
      }
    },
    options,
    config.clientTimeout
  );
  if (admitted === undefined) {
    throw new Error('sandbox stream admission returned no stream');
  }
  return admitted;
}
