/**
 * Options used to configure Databricks API clients.
 *
 * @packageDocumentation
 */

import type {Credentials} from '@databricks/sdk-auth';
import type {HttpClient} from '@databricks/sdk-core/http';
import type {Logger} from '@databricks/sdk-core/logger';
import type {ProfileOptions} from '@databricks/sdk-core/profiles';

/** Options that configure a Databricks API client. */
export interface ClientOptions {
  /**
   * Host for the client. Creating a client with `''` throws a
   * {@link ClientOptionsError}.
   */
  host?: string;

  /**
   * Default Databricks account ID for account-level API paths that contain
   * an `{account_id}` segment. The request's own `accountId` field takes
   * precedence; this option is only consulted when the request leaves it
   * unset. A request whose `accountId` is empty throws before it is sent.
   * Creating a client with `''` throws a {@link ClientOptionsError}.
   */
  accountId?: string;

  /**
   * Databricks workspace ID used to route workspace-level API calls on
   * unified hosts (SPOG). When set, workspace-level methods send the
   * `X-Databricks-Workspace-Id` header on every request. Accepts either a
   * classic numeric workspace ID or another workspace identifier format that
   * the server understands. Ignored by clients that only expose account-level
   * methods. Creating a client with `''` throws a {@link ClientOptionsError}.
   */
  workspaceId?: string;

  /**
   * Base HTTP client used as the transport. Replaces the default fetch-based
   * client (e.g. for a proxy, custom TLS, or instrumentation).
   */
  httpClient?: HttpClient;

  /** Credentials used to authenticate requests. */
  credentials?: Credentials;

  /**
   * Default timeout, in milliseconds, of every call through the client. It
   * bounds all the attempts of a call and the waits between them, and a
   * call's own timeout overrides it. Without either, a call ends 5 minutes
   * after it starts, or 1 hour for an upload from a stream. A timeout of 0
   * turns the deadline off, and a negative timeout ends each call at once with
   * a TimeoutError, before it sends a request.
   */
  timeout?: number;

  /** Logger used to record diagnostic messages. */
  logger?: Logger;

  /**
   * Controls how a configuration profile fills the options left unset above.
   *
   * Profile resolution is enabled by default: the config file
   * (~/.databrickscfg or `$DATABRICKS_CONFIG_FILE`) and DATABRICKS_*
   * environment variables supply `host`, `accountId`, `workspaceId`, and
   * credentials whenever the caller does not set them explicitly. Explicit
   * values always win. Disable the file with `noProfile`, the environment
   * with `disableEnv`, or select a specific `profile`/`configFile`.
   */
  profileOptions?: ProfileOptions;
}

/** Discriminant codes for {@link ClientOptionsError}. */
export type ClientOptionsErrorCode =
  | 'EMPTY_HOST'
  | 'EMPTY_ACCOUNT_ID'
  | 'EMPTY_WORKSPACE_ID';

/**
 * Error that a client throws when it is created with {@link ClientOptions}
 * that cannot be valid.
 *
 * Use the {@link ClientOptionsError.code} field to distinguish between error
 * causes.
 */
export class ClientOptionsError extends Error {
  readonly code: ClientOptionsErrorCode;

  constructor(code: ClientOptionsErrorCode, message: string) {
    super(message);
    this.name = 'ClientOptionsError';
    this.code = code;
  }
}
