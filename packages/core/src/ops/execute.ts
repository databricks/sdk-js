import type {Limiter} from './limiter';
import type {Options} from './options';
import type {Retrier} from './retrier';

// Coerces an unknown value to an Error instance.
function toError(value: unknown): Error {
  return value instanceof Error ? value : new Error(String(value));
}

// Throws the reason of the signal once it has aborted.
function throwIfAborted(signal: AbortSignal | undefined): void {
  if (signal?.aborted === true) {
    throw toError(signal.reason);
  }
}

/**
 * Sleeps for the given duration. It is mostly equivalent to setTimeout, but
 * can be interrupted by the AbortSignal if the signal aborts before the
 * duration elapses.
 */
export function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted === true) {
      reject(toError(signal.reason));
      return;
    }
    if (signal === undefined) {
      setTimeout(resolve, ms);
      return;
    }
    const onAbort = (): void => {
      clearTimeout(timer);
      reject(toError(signal.reason));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    signal.addEventListener('abort', onAbort, {once: true});
  });
}

/**
 * Waits for the rate limiter, and rejects with the signal's reason once the
 * signal aborts, even when the limiter ignores the signal.
 */
async function waitForLimiter(
  limiter: Limiter,
  signal: AbortSignal | undefined
): Promise<void> {
  if (signal === undefined) {
    await limiter.wait();
    return;
  }
  // Rejecting here, before the limiter is called, keeps the race below from
  // starting with a rejected promise that a wait which throws synchronously
  // would leave unhandled.
  if (signal.aborted) {
    throw toError(signal.reason);
  }
  let onAbort = (): void => undefined;
  const aborted = new Promise<never>((_, reject) => {
    onAbort = (): void => {
      reject(toError(signal.reason));
    };
  });
  signal.addEventListener('abort', onAbort, {once: true});
  try {
    // The executor turns a wait that throws synchronously, possibly after it
    // aborted the signal, into a rejection that the race handles along with
    // the abort.
    const waited = new Promise<void>(resolve => {
      resolve(limiter.wait(signal));
    });
    await Promise.race([waited, aborted]);
  } finally {
    signal.removeEventListener('abort', onAbort);
  }
}

// Sleeper is a convenience type for readability.
type Sleeper = (ms: number, signal?: AbortSignal) => Promise<void>;

/**
 * Executes operation op with the given options. When the retrier asks for a
 * wait that is equal to or longer than the time left before the deadline of
 * the timeout option, execute rejects at once with the error of the last
 * attempt.
 */
export async function execute(
  signal: AbortSignal | undefined,
  op: (signal?: AbortSignal) => Promise<void>,
  options?: Options
): Promise<void> {
  const opts: Options = {...options};
  return executeImpl(signal, op, opts, sleep);
}

/**
 * The actual implementation of execute. Its purpose is to ease testing by
 * providing a convenient way to mock the sleeping logic.
 */
async function executeImpl(
  signal: AbortSignal | undefined,
  op: (signal?: AbortSignal) => Promise<void>,
  opts: Options,
  sleep: Sleeper
): Promise<void> {
  // Optionally combine the signal with a timeout signal. If the signal
  // already has a deadline, that deadline is updated to the minimum of the
  // signal's deadline and the timeout. A negative timeout puts the deadline
  // before the start of the call, so its signal is already aborted. A signal
  // doesn't expose its own deadline, so only the timeout's deadline is known
  // here.
  let deadline: number | undefined;
  let timeoutSignal: AbortSignal | undefined;
  if (opts.timeout !== undefined && opts.timeout > 0) {
    deadline = performance.now() + opts.timeout;
    timeoutSignal = AbortSignal.timeout(opts.timeout);
  } else if (opts.timeout !== undefined && opts.timeout < 0) {
    timeoutSignal = AbortSignal.abort(
      new DOMException(
        'The operation was aborted due to timeout',
        'TimeoutError'
      )
    );
  }
  if (timeoutSignal !== undefined) {
    signal = signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal;
  }

  // Get a new retrier for this specific execution. This is instantiated
  // lazily if and when the first operation execution returns an error.
  let retrier: Retrier | undefined;

  for (;;) {
    // An attempt on a signal that has aborted, by the caller or at the
    // deadline, could still get credentials, which can send a token request.
    throwIfAborted(signal);
    if (opts.rateLimiter) {
      await waitForLimiter(opts.rateLimiter, signal);
      // The caller can abort while the wait settles, so the check sits right
      // before the attempt, with no await in between.
      throwIfAborted(signal);
    }

    try {
      await op(signal);
      return; // Nothing to retry.
    } catch (err: unknown) {
      const error = toError(err);

      if (retrier === undefined) {
        if (opts.retrier) {
          retrier = opts.retrier(); // Lazily instantiate the retrier.
        }
        if (retrier === undefined) {
          throw error; // No retrier == no retry.
        }
      }

      const delay = retrier.isRetriable(error);
      if (delay === undefined) {
        throw error; // Not retriable.
      }

      // A wait that reaches the deadline could only end in a deadline error,
      // so the call ends at once with the error of the last attempt. An
      // aborted signal still ends the call in the sleep, with its reason.
      if (
        deadline !== undefined &&
        signal?.aborted !== true &&
        delay >= deadline - performance.now()
      ) {
        throw error;
      }

      await sleep(delay, signal);
    }
  }
}
