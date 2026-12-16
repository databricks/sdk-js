// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {VERSION as AUTH_VERSION} from '@databricks/sdk-auth';
import type {ClientInfo} from '@databricks/sdk-core/clientinfo';
import {createDefault} from '@databricks/sdk-core/clientinfo';
import type {Logger} from '@databricks/sdk-core/logger';
import {NoOpLogger} from '@databricks/sdk-core/logger';
import type {CallOptions} from '@databricks/sdk-options/call';
import type {ClientOptions} from '@databricks/sdk-options/client';
import type {ResolvedClientConfig} from './transport';
import {checkClientOptions, resolveClientConfig} from './transport';
import {
  buildHttpRequest,
  encodePathVariable,
  executeCall,
  executeHttpCall,
  marshalRequest,
  parseResponse,
} from './utils';
import pkgJson from '../../package.json' with {type: 'json'};
import type {
  CreateTokenRequest,
  CreateTokenResponse,
  ListTokensRequest,
  ListTokensResponse,
  RevokeTokenRequest,
  RevokeTokenResponse,
  UpdateTokenRequest,
  UpdateTokenResponse,
} from './model';
import {
  marshalCreateTokenRequestSchema,
  marshalRevokeTokenRequestSchema,
  marshalUpdateTokenRequestSchema,
  unmarshalCreateTokenResponseSchema,
  unmarshalListTokensResponseSchema,
  unmarshalRevokeTokenResponseSchema,
  unmarshalUpdateTokenResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class TokensClient {
  private readonly options: ClientOptions;
  private readonly logger: Logger;
  // User-Agent segments, composed once at construction from createDefault()
  // merged with this package's identity. Each request adds the auth method,
  // which default credentials choose only when they first sign a request.
  private readonly clientInfo: ClientInfo;
  // Memoized configuration. The profile is resolved once, lazily, on the first
  // request, then reused; host, workspaceId/accountId, and credentials are
  // filled from it when not set explicitly on the options.
  private config: Promise<ResolvedClientConfig> | undefined;

  constructor(options: ClientOptions) {
    checkClientOptions(options);
    this.options = options;
    this.logger = options.logger ?? new NoOpLogger();
    this.clientInfo = createDefault()
      .with(PACKAGE_SEGMENT)
      .with({key: 'sdk-js-auth', value: AUTH_VERSION});
  }

  // Internal SDK implementation: do not depend on this method. It resolves and
  // memoizes client configuration so the host, credentials, User-Agent, and
  // authenticated HTTP client stay consistent.
  protected resolveConfig(): Promise<ResolvedClientConfig> {
    this.config ??= resolveClientConfig(this.options, this.clientInfo);
    return this.config;
  }

  /**
   * Creates and returns a token for a user. If this call is made through token authentication, it creates
   * a token with the same client ID as the authenticated token. If the user's token quota is exceeded, this call
   * returns an error **QUOTA_EXCEEDED**.
   */
  async createToken(
    req: CreateTokenRequest,
    options?: CallOptions
  ): Promise<CreateTokenResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/token/create`;
    const body = marshalRequest(req, marshalCreateTokenRequestSchema);
    let resp: CreateTokenResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalCreateTokenResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Lists all the valid tokens for a user-workspace pair. */
  async listTokens(
    _req: ListTokensRequest,
    options?: CallOptions
  ): Promise<ListTokensResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/token/list`;
    let resp: ListTokensResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalListTokensResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Revokes an access token.
   *
   * If a token with the specified ID is not valid, this call returns an error **RESOURCE_DOES_NOT_EXIST**.
   */
  async revokeToken(
    req: RevokeTokenRequest,
    options?: CallOptions
  ): Promise<RevokeTokenResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/token/delete`;
    const body = marshalRequest(req, marshalRevokeTokenRequestSchema);
    let resp: RevokeTokenResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalRevokeTokenResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates the comment or scopes of a token.
   *
   * If a token with the specified ID is not valid, this call returns an error **NOT_FOUND**.
   */
  async updateToken(
    req: UpdateTokenRequest,
    options?: CallOptions
  ): Promise<UpdateTokenResponse> {
    if (req.tokenId === undefined) {
      throw new Error('path parameter "token_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/token/${encodePathVariable(req.tokenId)}`;
    const body = marshalRequest(
      {...req, tokenId: undefined},
      marshalUpdateTokenRequestSchema
    );
    let resp: UpdateTokenResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('PATCH', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalUpdateTokenResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
