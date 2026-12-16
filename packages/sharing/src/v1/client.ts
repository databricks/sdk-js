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
  CreateFederationPolicyRequest,
  CreateProviderRequest,
  CreateRecipientRequest,
  CreateShareRequest,
  DeleteFederationPolicyRequest,
  DeleteProviderRequest,
  DeleteProviderResponse,
  DeleteRecipientRequest,
  DeleteRecipientResponse,
  DeleteShareRequest,
  DeleteShareResponse,
  FederationPolicy,
  GetActivationUrlInfoRequest,
  GetActivationUrlInfoResponse,
  GetFederationPolicyRequest,
  GetProviderRequest,
  GetRecipientRequest,
  GetRecipientSharePermissionsResponse,
  GetSharePermissionsResponse,
  GetShareRequest,
  ListAssetGlobalDistributionStatusesRequest,
  ListAssetGlobalDistributionStatusesResponse,
  ListFederationPoliciesRequest,
  ListFederationPoliciesResponse,
  ListProviderShareAssetGlobalDistributionStatusesRequest,
  ListProviderShareAssetGlobalDistributionStatusesResponse,
  ListProviderShareAssetsRequest,
  ListProviderShareAssetsResponse,
  ListProviderSharesRequest,
  ListProviderSharesResponse,
  ListProvidersRequest,
  ListProvidersResponse,
  ListRecipientSharePermissionsRequest,
  ListRecipientsRequest,
  ListRecipientsResponse,
  ListShareGlobalDistributionRegionsRequest,
  ListShareGlobalDistributionRegionsResponse,
  ListSharePermissionsRequest,
  ListSharesRequest,
  ListSharesResponse,
  ProviderInfo,
  ProviderShare,
  RecipientInfo,
  RefreshShareGlobalDistributionRequest,
  RefreshShareGlobalDistributionResponse,
  RetrieveTokenRequest,
  RetrieveTokenResponse,
  RotateRecipientTokenRequest,
  ShareInfo,
  UpdateProviderRequest,
  UpdateRecipientRequest,
  UpdateSharePermissionsRequest,
  UpdateSharePermissionsResponse,
  UpdateShareRequest,
} from './model';
import {
  marshalCreateProviderRequestSchema,
  marshalCreateRecipientRequestSchema,
  marshalCreateShareRequestSchema,
  marshalFederationPolicySchema,
  marshalRefreshShareGlobalDistributionRequestSchema,
  marshalRotateRecipientTokenRequestSchema,
  marshalUpdateProviderRequestSchema,
  marshalUpdateRecipientRequestSchema,
  marshalUpdateSharePermissionsRequestSchema,
  marshalUpdateShareRequestSchema,
  unmarshalDeleteProviderResponseSchema,
  unmarshalDeleteRecipientResponseSchema,
  unmarshalDeleteShareResponseSchema,
  unmarshalFederationPolicySchema,
  unmarshalGetActivationUrlInfoResponseSchema,
  unmarshalGetRecipientSharePermissionsResponseSchema,
  unmarshalGetSharePermissionsResponseSchema,
  unmarshalListAssetGlobalDistributionStatusesResponseSchema,
  unmarshalListFederationPoliciesResponseSchema,
  unmarshalListProviderShareAssetGlobalDistributionStatusesResponseSchema,
  unmarshalListProviderShareAssetsResponseSchema,
  unmarshalListProviderSharesResponseSchema,
  unmarshalListProvidersResponseSchema,
  unmarshalListRecipientsResponseSchema,
  unmarshalListShareGlobalDistributionRegionsResponseSchema,
  unmarshalListSharesResponseSchema,
  unmarshalProviderInfoSchema,
  unmarshalRecipientInfoSchema,
  unmarshalRefreshShareGlobalDistributionResponseSchema,
  unmarshalRetrieveTokenResponseSchema,
  unmarshalShareInfoSchema,
  unmarshalUpdateSharePermissionsResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class SharingClient {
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
   * Create a federation policy for an OIDC_FEDERATION recipient for sharing data from <Databricks> to non-<Databricks> recipients.
   * The caller must be the owner of the recipient.
   * When sharing data from <Databricks> to non-<Databricks> clients,
   * you can define a federation policy to authenticate non-<Databricks> recipients.
   * The federation policy validates OIDC claims in federated tokens and is defined at the recipient level.
   * This enables secretless sharing clients to authenticate using OIDC tokens.
   *
   * Supported scenarios for federation policies:
   * 1. **User-to-Machine (U2M) flow** (e.g., PowerBI): A user accesses a resource using their own identity.
   * 2. **Machine-to-Machine (M2M) flow** (e.g., OAuth App): An OAuth App accesses a resource using its own identity,
   * typically for tasks like running nightly jobs.
   *
   * For an overview, refer to:
   * - Blog post: Overview of feature: https://www.databricks.com/blog/announcing-oidc-token-federation-enhanced-delta-sharing-security
   *
   * For detailed configuration guides based on your use case:
   * - Creating a Federation Policy as a provider: https://docs.databricks.com/en/delta-sharing/create-recipient-oidc-fed
   * - Configuration and usage for Machine-to-Machine (M2M) applications (e.g., Python Delta Sharing Client): https://docs.databricks.com/aws/en/delta-sharing/sharing-over-oidc-m2m
   * - Configuration and usage for User-to-Machine (U2M) applications (e.g., PowerBI): https://docs.databricks.com/aws/en/delta-sharing/sharing-over-oidc-u2m
   */
  async createFederationPolicy(
    req: CreateFederationPolicyRequest,
    options?: CallOptions
  ): Promise<FederationPolicy> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/data-sharing/recipients/${encodePathVariable(req.recipientName ?? '')}/federation-policies`;
    const body =
      req.policy === undefined
        ? 'null'
        : marshalRequest(req.policy, marshalFederationPolicySchema);
    let resp: FederationPolicy | undefined;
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
      resp = parseResponse(respBody, unmarshalFederationPolicySchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a new authentication provider minimally based on a name and authentication type.
   * The caller must be an admin on the metastore.
   */
  async createProvider(
    req: CreateProviderRequest,
    options?: CallOptions
  ): Promise<ProviderInfo> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/providers`;
    const body = marshalRequest(req, marshalCreateProviderRequestSchema);
    let resp: ProviderInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalProviderInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a new recipient with the delta sharing authentication type in the metastore.
   * The caller must be a metastore admin or have the **CREATE_RECIPIENT** privilege on the metastore.
   */
  async createRecipient(
    req: CreateRecipientRequest,
    options?: CallOptions
  ): Promise<RecipientInfo> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/recipients`;
    const body = marshalRequest(req, marshalCreateRecipientRequestSchema);
    let resp: RecipientInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalRecipientInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a new share for data objects. Data objects can be added after creation with **update**.
   * The caller must be a metastore admin or have the **CREATE_SHARE** privilege on the metastore.
   */
  async createShare(
    req: CreateShareRequest,
    options?: CallOptions
  ): Promise<ShareInfo> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/shares`;
    const body = marshalRequest(req, marshalCreateShareRequestSchema);
    let resp: ShareInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalShareInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Deletes an existing federation policy for an OIDC_FEDERATION recipient.
   * The caller must be the owner of the recipient.
   */
  async deleteFederationPolicy(
    req: DeleteFederationPolicyRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.recipientName === undefined) {
      throw new Error('path parameter "recipient_name" is required');
    }
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/data-sharing/recipients/${encodePathVariable(req.recipientName)}/federation-policies/${encodePathVariable(req.name)}`;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Deletes an authentication provider, if the caller is a metastore admin or is the owner of the provider. */
  async deleteProvider(
    req: DeleteProviderRequest,
    options?: CallOptions
  ): Promise<DeleteProviderResponse> {
    if (req.nameArg === undefined) {
      throw new Error('path parameter "name_arg" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/providers/${encodePathVariable(req.nameArg)}`;
    let resp: DeleteProviderResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalDeleteProviderResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes the specified recipient from the metastore. The caller must be the owner of the recipient. */
  async deleteRecipient(
    req: DeleteRecipientRequest,
    options?: CallOptions
  ): Promise<DeleteRecipientResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/recipients/${encodePathVariable(req.name)}`;
    let resp: DeleteRecipientResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalDeleteRecipientResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a data object share from the metastore. The caller must be an owner of the share. */
  async deleteShare(
    req: DeleteShareRequest,
    options?: CallOptions
  ): Promise<DeleteShareResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/shares/${encodePathVariable(req.name)}`;
    let resp: DeleteShareResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalDeleteShareResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets an activation URL for a share. */
  async getActivationUrlInfo(
    req: GetActivationUrlInfoRequest,
    options?: CallOptions
  ): Promise<GetActivationUrlInfoResponse> {
    if (req.activationUrl === undefined) {
      throw new Error('path parameter "activation_url" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/public/data_sharing_activation_info/${encodePathVariable(req.activationUrl)}`;
    let resp: GetActivationUrlInfoResponse | undefined;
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
      resp = parseResponse(
        respBody,
        unmarshalGetActivationUrlInfoResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Reads an existing federation policy for an OIDC_FEDERATION recipient for sharing data from <Databricks> to non-<Databricks> recipients.
   * The caller must have read access to the recipient.
   */
  async getFederationPolicy(
    req: GetFederationPolicyRequest,
    options?: CallOptions
  ): Promise<FederationPolicy> {
    if (req.recipientName === undefined) {
      throw new Error('path parameter "recipient_name" is required');
    }
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/data-sharing/recipients/${encodePathVariable(req.recipientName)}/federation-policies/${encodePathVariable(req.name)}`;
    let resp: FederationPolicy | undefined;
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
      resp = parseResponse(respBody, unmarshalFederationPolicySchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets a specific authentication provider.
   * The caller must supply the name of the provider, and must either be a metastore admin or the owner of the provider.
   */
  async getProvider(
    req: GetProviderRequest,
    options?: CallOptions
  ): Promise<ProviderInfo> {
    if (req.nameArg === undefined) {
      throw new Error('path parameter "name_arg" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/providers/${encodePathVariable(req.nameArg)}`;
    let resp: ProviderInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalProviderInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets a share recipient from the metastore. The caller must be one of:
   * * A user with **USE_RECIPIENT** privilege on the metastore
   * * The owner of the share recipient
   * * A metastore admin
   */
  async getRecipient(
    req: GetRecipientRequest,
    options?: CallOptions
  ): Promise<RecipientInfo> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/recipients/${encodePathVariable(req.name)}`;
    let resp: RecipientInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalRecipientInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets a data object share from the metastore. The caller must have the USE_SHARE privilege on the metastore or be the owner of the share. */
  async getShare(
    req: GetShareRequest,
    options?: CallOptions
  ): Promise<ShareInfo> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/shares/${encodePathVariable(req.name)}`;
    const params = new URLSearchParams();
    if (req.includeSharedData !== undefined) {
      params.append('include_shared_data', String(req.includeSharedData));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ShareInfo | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalShareInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Lists the global distribution status of every asset in a share for one region. Requires the
   * same privileges as GetShare.
   */
  async listAssetGlobalDistributionStatuses(
    req: ListAssetGlobalDistributionStatusesRequest,
    options?: CallOptions
  ): Promise<ListAssetGlobalDistributionStatusesResponse> {
    if (req.shareName === undefined) {
      throw new Error('path parameter "share_name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/data-sharing/shares/${encodePathVariable(req.shareName)}/asset-global-distribution-statuses`;
    const params = new URLSearchParams();
    if (req.cloud !== undefined) {
      params.append('cloud', req.cloud);
    }
    if (req.region !== undefined) {
      params.append('region', req.region);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListAssetGlobalDistributionStatusesResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalListAssetGlobalDistributionStatusesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Lists federation policies for an OIDC_FEDERATION recipient for sharing data from <Databricks> to non-<Databricks> recipients.
   * The caller must have read access to the recipient.
   */
  async listFederationPolicies(
    req: ListFederationPoliciesRequest,
    options?: CallOptions
  ): Promise<ListFederationPoliciesResponse> {
    if (req.recipientName === undefined) {
      throw new Error('path parameter "recipient_name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/data-sharing/recipients/${encodePathVariable(req.recipientName)}/federation-policies`;
    const params = new URLSearchParams();
    if (req.maxResults !== undefined) {
      params.append('max_results', String(req.maxResults));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListFederationPoliciesResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalListFederationPoliciesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listFederationPoliciesIter(
    req: ListFederationPoliciesRequest,
    options?: CallOptions
  ): AsyncGenerator<FederationPolicy> {
    const pageReq: ListFederationPoliciesRequest = {...req};
    for (;;) {
      const resp = await this.listFederationPolicies(pageReq, options);
      for (const item of resp.policies ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Lists the global distribution status of every table and view in a share the caller receives, as
   * copied to the caller's metastore region. Requires the same privileges as GetProvider.
   */
  async listProviderShareAssetGlobalDistributionStatuses(
    req: ListProviderShareAssetGlobalDistributionStatusesRequest,
    options?: CallOptions
  ): Promise<ListProviderShareAssetGlobalDistributionStatusesResponse> {
    if (req.providerName === undefined) {
      throw new Error('path parameter "provider_name" is required');
    }
    if (req.shareName === undefined) {
      throw new Error('path parameter "share_name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/data-sharing/providers/${encodePathVariable(req.providerName)}/shares/${encodePathVariable(req.shareName)}/asset-global-distribution-statuses`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp:
      | ListProviderShareAssetGlobalDistributionStatusesResponse
      | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalListProviderShareAssetGlobalDistributionStatusesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get arrays of assets associated with a specified provider's share.
   * The caller is the recipient of the share.
   */
  async listProviderShareAssets(
    req: ListProviderShareAssetsRequest,
    options?: CallOptions
  ): Promise<ListProviderShareAssetsResponse> {
    if (req.providerNameArg === undefined) {
      throw new Error('path parameter "provider_name_arg" is required');
    }
    if (req.shareNameArg === undefined) {
      throw new Error('path parameter "share_name_arg" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/data-sharing/providers/${encodePathVariable(req.providerNameArg)}/shares/${encodePathVariable(req.shareNameArg)}`;
    const params = new URLSearchParams();
    if (req.tableMaxResults !== undefined) {
      params.append('table_max_results', String(req.tableMaxResults));
    }
    if (req.functionMaxResults !== undefined) {
      params.append('function_max_results', String(req.functionMaxResults));
    }
    if (req.volumeMaxResults !== undefined) {
      params.append('volume_max_results', String(req.volumeMaxResults));
    }
    if (req.notebookMaxResults !== undefined) {
      params.append('notebook_max_results', String(req.notebookMaxResults));
    }
    if (req.skillMaxResults !== undefined) {
      params.append('skill_max_results', String(req.skillMaxResults));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListProviderShareAssetsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalListProviderShareAssetsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets an array of a specified provider's shares within the metastore where:
   *
   * * the caller is a metastore admin, or
   * * the caller is the owner.
   */
  async listProviderShares(
    req: ListProviderSharesRequest,
    options?: CallOptions
  ): Promise<ListProviderSharesResponse> {
    if (req.providerNameArg === undefined) {
      throw new Error('path parameter "provider_name_arg" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/providers/${encodePathVariable(req.providerNameArg)}/shares`;
    const params = new URLSearchParams();
    if (req.maxResults !== undefined) {
      params.append('max_results', String(req.maxResults));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListProviderSharesResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalListProviderSharesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listProviderSharesIter(
    req: ListProviderSharesRequest,
    options?: CallOptions
  ): AsyncGenerator<ProviderShare> {
    const pageReq: ListProviderSharesRequest = {...req};
    for (;;) {
      const resp = await this.listProviderShares(pageReq, options);
      for (const item of resp.shares ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Gets an array of available authentication providers.
   * The caller must either be a metastore admin, have the **USE_PROVIDER** privilege on the providers,
   * or be the owner of the providers. Providers not owned by the caller and for which the caller does
   * not have the **USE_PROVIDER** privilege are not included in the response.
   * There is no guarantee of a specific ordering of the elements in the array.
   */
  async listProviders(
    req: ListProvidersRequest,
    options?: CallOptions
  ): Promise<ListProvidersResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/providers`;
    const params = new URLSearchParams();
    if (req.dataProviderGlobalMetastoreId !== undefined) {
      params.append(
        'data_provider_global_metastore_id',
        req.dataProviderGlobalMetastoreId
      );
    }
    if (req.maxResults !== undefined) {
      params.append('max_results', String(req.maxResults));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListProvidersResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalListProvidersResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listProvidersIter(
    req: ListProvidersRequest,
    options?: CallOptions
  ): AsyncGenerator<ProviderInfo> {
    const pageReq: ListProvidersRequest = {...req};
    for (;;) {
      const resp = await this.listProviders(pageReq, options);
      for (const item of resp.providers ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Gets the share permissions for the specified Recipient. The caller must have the **USE_RECIPIENT** privilege on the metastore or be the owner of the Recipient. */
  async listRecipientSharePermissions(
    req: ListRecipientSharePermissionsRequest,
    options?: CallOptions
  ): Promise<GetRecipientSharePermissionsResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/recipients/${encodePathVariable(req.name)}/share-permissions`;
    const params = new URLSearchParams();
    if (req.maxResults !== undefined) {
      params.append('max_results', String(req.maxResults));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GetRecipientSharePermissionsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalGetRecipientSharePermissionsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets an array of all share recipients within the current metastore where:
   *
   * * the caller is a metastore admin, or
   * * the caller is the owner.
   * There is no guarantee of a specific ordering of the elements in the array.
   */
  async listRecipients(
    req: ListRecipientsRequest,
    options?: CallOptions
  ): Promise<ListRecipientsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/recipients`;
    const params = new URLSearchParams();
    if (req.dataRecipientGlobalMetastoreId !== undefined) {
      params.append(
        'data_recipient_global_metastore_id',
        req.dataRecipientGlobalMetastoreId
      );
    }
    if (req.maxResults !== undefined) {
      params.append('max_results', String(req.maxResults));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.parentRecipientName !== undefined) {
      params.append('parent_recipient_name', req.parentRecipientName);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListRecipientsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalListRecipientsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listRecipientsIter(
    req: ListRecipientsRequest,
    options?: CallOptions
  ): AsyncGenerator<RecipientInfo> {
    const pageReq: ListRecipientsRequest = {...req};
    for (;;) {
      const resp = await this.listRecipients(pageReq, options);
      for (const item of resp.recipients ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Lists the regions a share is distributed to. Requires the same privileges as GetShare. */
  async listShareGlobalDistributionRegions(
    req: ListShareGlobalDistributionRegionsRequest,
    options?: CallOptions
  ): Promise<ListShareGlobalDistributionRegionsResponse> {
    if (req.shareName === undefined) {
      throw new Error('path parameter "share_name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/data-sharing/shares/${encodePathVariable(req.shareName)}/global-distribution-regions`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListShareGlobalDistributionRegionsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalListShareGlobalDistributionRegionsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets the permissions for a data share from the metastore.
   * The caller must have the USE_SHARE privilege on the metastore or be the owner of the share.
   */
  async listSharePermissions(
    req: ListSharePermissionsRequest,
    options?: CallOptions
  ): Promise<GetSharePermissionsResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/shares/${encodePathVariable(req.name)}/permissions`;
    const params = new URLSearchParams();
    if (req.maxResults !== undefined) {
      params.append('max_results', String(req.maxResults));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GetSharePermissionsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalGetSharePermissionsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets an array of data object shares from the metastore. If the caller has the USE_SHARE privilege on the metastore, all shares are returned. Otherwise, only shares owned by the caller are returned.
   * There is no guarantee of a specific ordering of the elements in the array.
   */
  async listShares(
    req: ListSharesRequest,
    options?: CallOptions
  ): Promise<ListSharesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/shares`;
    const params = new URLSearchParams();
    if (req.maxResults !== undefined) {
      params.append('max_results', String(req.maxResults));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListSharesResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalListSharesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listSharesIter(
    req: ListSharesRequest,
    options?: CallOptions
  ): AsyncGenerator<ShareInfo> {
    const pageReq: ListSharesRequest = {...req};
    for (;;) {
      const resp = await this.listShares(pageReq, options);
      for (const item of resp.shares ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Starts an on-demand Global Distribution refresh for a share. Returns once the refresh is
   * accepted, without waiting for it to finish.
   */
  async refreshShareGlobalDistribution(
    req: RefreshShareGlobalDistributionRequest,
    options?: CallOptions
  ): Promise<RefreshShareGlobalDistributionResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/${encodePathVariable(req.name)}/refresh-global-distribution`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalRefreshShareGlobalDistributionRequestSchema
    );
    let resp: RefreshShareGlobalDistributionResponse | undefined;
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
        unmarshalRefreshShareGlobalDistributionResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Retrieve access token with an activation url.
   * This is a public API without any authentication.
   */
  async retrieveAccessToken(
    req: RetrieveTokenRequest,
    options?: CallOptions
  ): Promise<RetrieveTokenResponse> {
    if (req.activationUrl === undefined) {
      throw new Error('path parameter "activation_url" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/public/data_sharing_activation/${encodePathVariable(req.activationUrl)}`;
    let resp: RetrieveTokenResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalRetrieveTokenResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Refreshes the specified recipient's delta sharing authentication token with the provided token info.
   * The caller must be the owner of the recipient.
   * Rotation issues a new token with a new activation URL and is only supported for recipients with the
   * **TOKEN** authentication type. Rotation fails with **INVALID_PARAMETER_VALUE** when the recipient
   * already has two activated tokens.
   */
  async rotateRecipientToken(
    req: RotateRecipientTokenRequest,
    options?: CallOptions
  ): Promise<RecipientInfo> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/recipients/${encodePathVariable(req.name)}/rotate-token`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalRotateRecipientTokenRequestSchema
    );
    let resp: RecipientInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalRecipientInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates the information for an authentication provider, if the caller is a metastore admin or is the owner of the provider.
   * If the update changes the provider name, the caller must be both a metastore admin and the owner of the provider.
   */
  async updateProvider(
    req: UpdateProviderRequest,
    options?: CallOptions
  ): Promise<ProviderInfo> {
    if (req.nameArg === undefined) {
      throw new Error('path parameter "name_arg" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/providers/${encodePathVariable(req.nameArg)}`;
    const body = marshalRequest(
      {...req, nameArg: undefined},
      marshalUpdateProviderRequestSchema
    );
    let resp: ProviderInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalProviderInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates an existing recipient in the metastore. The caller must be a metastore admin or the owner of the recipient.
   * If the recipient name will be updated, the user must be both a metastore admin and the owner of the recipient.
   */
  async updateRecipient(
    req: UpdateRecipientRequest,
    options?: CallOptions
  ): Promise<RecipientInfo> {
    if (req.nameArg === undefined) {
      throw new Error('path parameter "name_arg" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/recipients/${encodePathVariable(req.nameArg)}`;
    const body = marshalRequest(
      {...req, nameArg: undefined},
      marshalUpdateRecipientRequestSchema
    );
    let resp: RecipientInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalRecipientInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates the share with the changes and data objects in the request.
   * The caller must be the owner of the share or a metastore admin.
   *
   * When the caller is a metastore admin, only the __owner__ field can be updated.
   *
   * In the case the share name is changed, **updateShare** requires that the caller is the owner of the share
   * and has the CREATE_SHARE privilege.
   *
   * If there are notebook files in the share, the __storage_root__ field cannot be updated.
   *
   * For each table that is added through this method, the share owner must also have **SELECT** privilege on the table.
   * This privilege must be maintained indefinitely for recipients to be able to access the table.
   * Typically, you should use a group as the share owner.
   *
   * Table removals through **update** do not require additional privileges.
   */
  async updateShare(
    req: UpdateShareRequest,
    options?: CallOptions
  ): Promise<ShareInfo> {
    if (req.nameArg === undefined) {
      throw new Error('path parameter "name_arg" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/shares/${encodePathVariable(req.nameArg)}`;
    const body = marshalRequest(
      {...req, nameArg: undefined},
      marshalUpdateShareRequestSchema
    );
    let resp: ShareInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalShareInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates the permissions for a data share in the metastore.
   * The caller must have both the USE_SHARE and SET_SHARE_PERMISSION privileges on the metastore,
   * or be the owner of the share.
   *
   * For new recipient grants, the user must also be the owner of the recipients.
   * recipient revocations do not require additional privileges.
   */
  async updateSharePermissions(
    req: UpdateSharePermissionsRequest,
    options?: CallOptions
  ): Promise<UpdateSharePermissionsResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/shares/${encodePathVariable(req.name)}/permissions`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalUpdateSharePermissionsRequestSchema
    );
    let resp: UpdateSharePermissionsResponse | undefined;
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
      resp = parseResponse(
        respBody,
        unmarshalUpdateSharePermissionsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
