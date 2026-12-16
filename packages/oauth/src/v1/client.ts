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
  CreateCustomOAuthAppIntegrationRequest,
  CreatePublishedOAuthAppIntegrationRequest,
  CreatePublishedOAuthAppIntegrationResponse,
  CustomOAuthAppIntegration,
  CustomOAuthAppIntegrationSecret,
  DeleteCustomOAuthAppIntegrationRequest,
  DeleteCustomOAuthAppIntegrationResponse,
  DeletePublishedOAuthAppIntegrationRequest,
  DeletePublishedOAuthAppIntegrationResponse,
  ExchangeTokenExchangeRequest,
  ExchangeTokenExchangeRequest_Response,
  GetCustomOAuthAppIntegrationRequest,
  GetPublishedOAuthAppIntegrationRequest,
  ListCustomOAuthAppIntegrationsRequest,
  ListCustomOAuthAppIntegrationsResponse,
  ListPublishedOAuthAppIntegrationsRequest,
  ListPublishedOAuthAppIntegrationsResponse,
  ListPublishedOAuthAppsRequest,
  ListPublishedOAuthAppsResponse,
  PublishedOAuthApp,
  PublishedOAuthAppIntegration,
  UpdateCustomOAuthAppIntegrationRequest,
  UpdateCustomOAuthAppIntegrationResponse,
  UpdatePublishedOAuthAppIntegrationRequest,
  UpdatePublishedOAuthAppIntegrationResponse,
} from './model';
import {
  marshalCreateCustomOAuthAppIntegrationRequestSchema,
  marshalCreatePublishedOAuthAppIntegrationRequestSchema,
  marshalExchangeTokenExchangeRequestSchema,
  marshalUpdateCustomOAuthAppIntegrationRequestSchema,
  marshalUpdatePublishedOAuthAppIntegrationRequestSchema,
  unmarshalCreatePublishedOAuthAppIntegrationResponseSchema,
  unmarshalCustomOAuthAppIntegrationSchema,
  unmarshalCustomOAuthAppIntegrationSecretSchema,
  unmarshalDeleteCustomOAuthAppIntegrationResponseSchema,
  unmarshalDeletePublishedOAuthAppIntegrationResponseSchema,
  unmarshalExchangeTokenExchangeRequest_ResponseSchema,
  unmarshalListCustomOAuthAppIntegrationsResponseSchema,
  unmarshalListPublishedOAuthAppIntegrationsResponseSchema,
  unmarshalListPublishedOAuthAppsResponseSchema,
  unmarshalPublishedOAuthAppIntegrationSchema,
  unmarshalUpdateCustomOAuthAppIntegrationResponseSchema,
  unmarshalUpdatePublishedOAuthAppIntegrationResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class OAuthClient {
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
   * Exchange tokens with an Identity Provider to get a new access token. It allows
   * specifying scopes to determine token permissions.
   *
   * POST /exchange-tokens/token is the documented public form, expressed via
   * `google.api.http` below. GET /exchange-tokens/$exchange is a legacy alias
   * used by the Spark driver's OAuth refresh path (DBHttpClient#get sends a body
   * via HttpGetWithEntity) and stays on the legacy `option (rpc).endpoints`
   * annotation: its path contains a literal `$`, which `google.api.http`'s
   * LITERAL grammar does not allow, and `HttpPathParser` does not percent-decode
   * template segments (so encoding as `%24exchange` would not match the literal
   * `$exchange` path the Spark driver sends). Per-endpoint
   * `visibility: PUBLIC_UNDOCUMENTED` preserves the DECO-7732 intent of
   * suppressing the GET alias from the public API spec.
   */
  async exchange(
    req: ExchangeTokenExchangeRequest,
    options?: CallOptions
  ): Promise<ExchangeTokenExchangeRequest_Response> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/credentials-manager/exchange-tokens/token`;
    const body = marshalRequest(req, marshalExchangeTokenExchangeRequestSchema);
    let resp: ExchangeTokenExchangeRequest_Response | undefined;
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
      resp = parseResponse(
        respBody,
        unmarshalExchangeTokenExchangeRequest_ResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Create Custom OAuth App Integration.
   *
   * You can retrieve the custom OAuth app integration via [CustomAppIntegration/get](https://docs.databricks.com/api/account/customappintegration/get).
   */
  async createCustomOAuthAppIntegration(
    req: CreateCustomOAuthAppIntegrationRequest,
    options?: CallOptions
  ): Promise<CustomOAuthAppIntegrationSecret> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/oauth2/custom-app-integrations`;
    const body = marshalRequest(
      {...req, accountId: undefined},
      marshalCreateCustomOAuthAppIntegrationRequestSchema
    );
    let resp: CustomOAuthAppIntegrationSecret | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalCustomOAuthAppIntegrationSecretSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Create Published OAuth App Integration.
   *
   * You can retrieve the published OAuth app integration via [PublishedAppIntegration/get](https://docs.databricks.com/api/account/publishedappintegration/get).
   */
  async createPublishedOAuthAppIntegration(
    req: CreatePublishedOAuthAppIntegrationRequest,
    options?: CallOptions
  ): Promise<CreatePublishedOAuthAppIntegrationResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/oauth2/published-app-integrations`;
    const body = marshalRequest(
      {...req, accountId: undefined},
      marshalCreatePublishedOAuthAppIntegrationRequestSchema
    );
    let resp: CreatePublishedOAuthAppIntegrationResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalCreatePublishedOAuthAppIntegrationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Delete an existing Custom OAuth App Integration.
   * You can retrieve the custom OAuth app integration via [CustomAppIntegration/get](https://docs.databricks.com/api/account/customappintegration/get).
   */
  async deleteCustomOAuthAppIntegration(
    req: DeleteCustomOAuthAppIntegrationRequest,
    options?: CallOptions
  ): Promise<DeleteCustomOAuthAppIntegrationResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/oauth2/custom-app-integrations/${encodePathVariable(req.integrationId ?? '')}`;
    let resp: DeleteCustomOAuthAppIntegrationResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalDeleteCustomOAuthAppIntegrationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Delete an existing Published OAuth App Integration. The app can no longer be used to sign in to the
   * account until it is enabled again with [PublishedAppIntegration/create](https://docs.databricks.com/api/account/publishedappintegration/create).
   */
  async deletePublishedOAuthAppIntegration(
    req: DeletePublishedOAuthAppIntegrationRequest,
    options?: CallOptions
  ): Promise<DeletePublishedOAuthAppIntegrationResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/oauth2/published-app-integrations/${encodePathVariable(req.integrationId ?? '')}`;
    let resp: DeletePublishedOAuthAppIntegrationResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalDeletePublishedOAuthAppIntegrationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets the Custom OAuth App Integration for the given integration id. */
  async getCustomOAuthAppIntegration(
    req: GetCustomOAuthAppIntegrationRequest,
    options?: CallOptions
  ): Promise<CustomOAuthAppIntegration> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/oauth2/custom-app-integrations/${encodePathVariable(req.integrationId ?? '')}`;
    let resp: CustomOAuthAppIntegration | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalCustomOAuthAppIntegrationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets the Published OAuth App Integration for the given integration id. */
  async getPublishedOAuthAppIntegration(
    req: GetPublishedOAuthAppIntegrationRequest,
    options?: CallOptions
  ): Promise<PublishedOAuthAppIntegration> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/oauth2/published-app-integrations/${encodePathVariable(req.integrationId ?? '')}`;
    let resp: PublishedOAuthAppIntegration | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalPublishedOAuthAppIntegrationSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Get the list of custom OAuth app integrations for the specified <Databricks> account. */
  async listCustomOAuthAppIntegrations(
    req: ListCustomOAuthAppIntegrationsRequest,
    options?: CallOptions
  ): Promise<ListCustomOAuthAppIntegrationsResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/oauth2/custom-app-integrations`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.includeCreatorUsername !== undefined) {
      params.append(
        'include_creator_username',
        String(req.includeCreatorUsername)
      );
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListCustomOAuthAppIntegrationsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalListCustomOAuthAppIntegrationsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listCustomOAuthAppIntegrationsIter(
    req: ListCustomOAuthAppIntegrationsRequest,
    options?: CallOptions
  ): AsyncGenerator<CustomOAuthAppIntegration> {
    const pageReq: ListCustomOAuthAppIntegrationsRequest = {...req};
    for (;;) {
      const resp = await this.listCustomOAuthAppIntegrations(pageReq, options);
      for (const item of resp.apps ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Get the list of published OAuth app integrations for the specified <Databricks> account. */
  async listPublishedOAuthAppIntegrations(
    req: ListPublishedOAuthAppIntegrationsRequest,
    options?: CallOptions
  ): Promise<ListPublishedOAuthAppIntegrationsResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/oauth2/published-app-integrations`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListPublishedOAuthAppIntegrationsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalListPublishedOAuthAppIntegrationsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listPublishedOAuthAppIntegrationsIter(
    req: ListPublishedOAuthAppIntegrationsRequest,
    options?: CallOptions
  ): AsyncGenerator<PublishedOAuthAppIntegration> {
    const pageReq: ListPublishedOAuthAppIntegrationsRequest = {...req};
    for (;;) {
      const resp = await this.listPublishedOAuthAppIntegrations(
        pageReq,
        options
      );
      for (const item of resp.apps ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Get all the available published OAuth apps in <Databricks>. */
  async listPublishedOAuthApps(
    req: ListPublishedOAuthAppsRequest,
    options?: CallOptions
  ): Promise<ListPublishedOAuthAppsResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/oauth2/published-apps`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListPublishedOAuthAppsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalListPublishedOAuthAppsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listPublishedOAuthAppsIter(
    req: ListPublishedOAuthAppsRequest,
    options?: CallOptions
  ): AsyncGenerator<PublishedOAuthApp> {
    const pageReq: ListPublishedOAuthAppsRequest = {...req};
    for (;;) {
      const resp = await this.listPublishedOAuthApps(pageReq, options);
      for (const item of resp.apps ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Updates an existing custom OAuth App Integration.
   * You can retrieve the custom OAuth app integration via [CustomAppIntegration/get](https://docs.databricks.com/api/account/customappintegration/get).
   */
  async updateCustomOAuthAppIntegration(
    req: UpdateCustomOAuthAppIntegrationRequest,
    options?: CallOptions
  ): Promise<UpdateCustomOAuthAppIntegrationResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/oauth2/custom-app-integrations/${encodePathVariable(req.integrationId ?? '')}`;
    const body = marshalRequest(
      {...req, accountId: undefined, integrationId: undefined},
      marshalUpdateCustomOAuthAppIntegrationRequestSchema
    );
    let resp: UpdateCustomOAuthAppIntegrationResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('PATCH', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalUpdateCustomOAuthAppIntegrationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates an existing published OAuth App Integration.
   * You can retrieve the published OAuth app integration via [PublishedAppIntegration/get](https://docs.databricks.com/api/account/publishedappintegration/get).
   */
  async updatePublishedOAuthAppIntegration(
    req: UpdatePublishedOAuthAppIntegrationRequest,
    options?: CallOptions
  ): Promise<UpdatePublishedOAuthAppIntegrationResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/oauth2/published-app-integrations/${encodePathVariable(req.integrationId ?? '')}`;
    const body = marshalRequest(
      {...req, accountId: undefined, integrationId: undefined},
      marshalUpdatePublishedOAuthAppIntegrationRequestSchema
    );
    let resp: UpdatePublishedOAuthAppIntegrationResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('PATCH', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalUpdatePublishedOAuthAppIntegrationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
