/**
 * Options used to configure individual calls against the Databricks API.
 *
 * @packageDocumentation
 */

import type {Limiter, Retrier} from '@databricks/sdk-core/ops';

/** Options that configure a single call against the Databricks API. */
export interface CallOptions {
  /**
   * Cancels the call when aborted. If {@link CallOptions.timeout} is also
   * set, the call is cancelled when either the signal aborts or the timeout
   * elapses, whichever happens first. The signal does not replace the default
   * deadline, so a call that should outlast it sets a longer timeout, or a
   * timeout of 0 to end only when the signal aborts. For a download, the
   * signal stops applying once a successful response arrives: aborting it
   * later does not affect the returned stream, which the caller cancels
   * instead.
   */
  signal?: AbortSignal;

  /**
   * Provides a fresh {@link Retrier} for each call. The function is invoked
   * once per call and must be safe to invoke concurrently. The returned
   * retrier must be fresh within the context of a single call (e.g. no need
   * to reset a backoff policy).
   *
   * If omitted, the call is not retried.
   */
  retrier?: () => Retrier;

  /**
   * Rate limiter applied before each call attempt. If omitted, the call is
   * not rate limited.
   */
  rateLimiter?: Limiter;

  /**
   * Timeout, in milliseconds, that covers the entire execution including
   * retries. If the signal already has a deadline, it is updated to the
   * minimum of the signal's deadline and this timeout. It overrides the
   * client's timeout. Without either, the call ends 5 minutes after it starts,
   * or 1 hour for an upload from a stream. A timeout of 0 turns the deadline
   * off, and a negative timeout ends the call at once with a TimeoutError,
   * before it sends a request. For a download, the timeout stops applying once a successful
   * response arrives, so it does not cut off reads of the returned stream.
   */
  timeout?: number;
}
