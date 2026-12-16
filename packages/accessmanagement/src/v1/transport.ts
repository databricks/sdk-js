// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import type {Credentials} from '@databricks/sdk-auth';
import {defaultCredentials} from '@databricks/sdk-auth/credentials';
import type {ClientInfo} from '@databricks/sdk-core/clientinfo';
import type {
  HttpClient,
  HttpRequest,
  HttpResponse,
} from '@databricks/sdk-core/http';
import {newFetchHttpClient} from '@databricks/sdk-core/http';
import type {Profile} from '@databricks/sdk-core/profiles';
import {resolve} from '@databricks/sdk-core/profiles';
import type {ClientOptions} from '@databricks/sdk-options/client';
import {ClientOptionsError} from '@databricks/sdk-options/client';

/**
 * The configuration a client needs to issue requests, resolved from
 * {@link ClientOptions} and a configuration profile.
 */
export interface ResolvedClientConfig {
  /** Host with any trailing slash removed. */
  host: string;

  /**
   * Default account ID for account-level paths that contain an account_id
   * segment. A request's own accountId still wins, and an empty one throws.
   */
  accountId?: string;

  /**
   * Workspace ID used to route workspace-level calls on unified hosts (SPOG).
   */
  workspaceId?: string;

  /** HTTP client with authentication applied. */
  httpClient: HttpClient;

  /**
   * Credentials resolved for this client (the caller's explicit credentials or
   * the default chain). A subclass transport reuses these to authenticate on
   * the same wire rather than resolving a second credential chain.
   */
  credentials: Credentials;

  /**
   * Client info that composes the User-Agent. A subclass transport builds the
   * same User-Agent the HTTP client sends by taking clientInfo with the
   * credentials' auth method.
   */
  clientInfo: ClientInfo;

  /**
   * Timeout, in milliseconds, that the client sets. A call that sets no
   * timeout of its own takes it as its deadline.
   */
  timeout?: number;
}

/**
 * Throws a {@link ClientOptionsError} if host, accountId, or workspaceId is
 * empty. No host, account, or workspace is empty, so the value is a mistake,
 * while an unset option is resolved from the profile.
 */
export function checkClientOptions(options: ClientOptions): void {
  if (options.host === '') {
    throw new ClientOptionsError('EMPTY_HOST', 'empty host');
  }
  if (options.accountId === '') {
    throw new ClientOptionsError('EMPTY_ACCOUNT_ID', 'empty accountId');
  }
  if (options.workspaceId === '') {
    throw new ClientOptionsError('EMPTY_WORKSPACE_ID', 'empty workspaceId');
  }
}

/**
 * Resolves {@link ClientOptions} into a {@link ResolvedClientConfig}.
 *
 * A configuration profile is always resolved from the config file and
 * environment variables (per options.profileOptions); it supplies host,
 * accountId, workspaceId, and credentials wherever the caller did not set them
 * explicitly. Explicit options always take precedence. Each request's
 * User-Agent is clientInfo with the auth method of the credentials.
 *
 * @throws if host is neither provided nor present in the resolved profile.
 */
export async function resolveClientConfig(
  options: ClientOptions,
  clientInfo: ClientInfo
): Promise<ResolvedClientConfig> {
  const profile: Profile = await resolve(options.profileOptions);

  const host = normalizeHost(options.host ?? profile.host);
  if (host === undefined) {
    throw new Error('Host is required.');
  }

  // The provided httpClient (or the default fetch client) is the base wire;
  // authentication is layered on top of it. The default credential chain
  // reuses the profile resolved above so that the same profileOptions govern
  // host and authentication alike.
  const base = options.httpClient ?? newFetchHttpClient();
  const credentials =
    options.credentials ?? defaultCredentials({profile: {...profile, host}});
  const httpClient: HttpClient = new AuthHttpClient(
    base,
    credentials,
    clientInfo
  );

  const accountId = options.accountId ?? profile.accountId;
  const workspaceId = options.workspaceId ?? profile.workspaceId;

  return {
    host,
    httpClient,
    credentials,
    clientInfo,
    ...(accountId !== undefined && {accountId}),
    ...(workspaceId !== undefined && {workspaceId}),
    ...(options.timeout !== undefined && {timeout: options.timeout}),
  };
}

function normalizeHost(host: string | undefined): string | undefined {
  const trimmed = host?.trim();
  if (trimmed === undefined || trimmed === '') {
    return undefined;
  }
  const absolute = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  return absolute.replace(/\/$/, '');
}

/**
 * Wraps an HttpClient and adds authentication headers and the User-Agent to
 * requests.
 */
class AuthHttpClient implements HttpClient {
  constructor(
    private readonly base: HttpClient,
    private readonly credentials: Credentials,
    private readonly clientInfo: ClientInfo
  ) {}

  async send(request: HttpRequest): Promise<HttpResponse> {
    const authHeaders = await untilAborted(
      () => this.credentials.authHeaders(),
      request.signal
    );
    // Do not modify the original request.
    const headers = new Headers(request.headers);
    for (const h of authHeaders) {
      headers.set(h.key, h.value);
    }
    // Default credentials choose their auth method when they first sign a
    // request, so the method is read after signing.
    const info = this.clientInfo.with({
      key: 'auth',
      value: this.credentials.name(),
    });
    headers.set('User-Agent', info.toString());
    // The signal can abort after the credentials arrive, and no request goes
    // out after the call's deadline.
    request.signal?.throwIfAborted();
    return this.base.send({...request, headers});
  }
}

/**
 * Runs wait, and rejects with the reason of signal once it aborts. Credentials
 * take no signal, and getting them counts against the call's deadline.
 */
async function untilAborted<T>(
  wait: () => Promise<T>,
  signal: AbortSignal | undefined
): Promise<T> {
  if (signal === undefined) {
    return wait();
  }
  signal.throwIfAborted();
  let onAbort = (): void => undefined;
  const aborted = new Promise<never>((_, reject) => {
    onAbort = (): void => {
      reject(
        signal.reason instanceof Error
          ? signal.reason
          : new Error(String(signal.reason))
      );
    };
  });
  signal.addEventListener('abort', onAbort, {once: true});
  try {
    return await Promise.race([wait(), aborted]);
  } finally {
    signal.removeEventListener('abort', onAbort);
  }
}
