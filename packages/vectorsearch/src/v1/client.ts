// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {VERSION as AUTH_VERSION} from '@databricks/sdk-auth';
import type {ClientInfo} from '@databricks/sdk-core/clientinfo';
import {createDefault} from '@databricks/sdk-core/clientinfo';
import type {Logger} from '@databricks/sdk-core/logger';
import {NoOpLogger} from '@databricks/sdk-core/logger';
import type {CallOptions} from '@databricks/sdk-options/call';
import type {ClientOptions} from '@databricks/sdk-options/client';
import type {LroOptions} from '@databricks/sdk-options/lro';
import type {ResolvedClientConfig} from './transport';
import {checkClientOptions, resolveClientConfig} from './transport';
import {
  buildHttpRequest,
  encodePathVariable,
  executeCall,
  executeHttpCall,
  marshalRequest,
  parseResponse,
  flattenQueryParams,
  executeWait,
  StillRunningError,
} from './utils';
import pkgJson from '../../package.json' with {type: 'json'};
import type {
  CreateEndpointRequest,
  CreateVectorIndexRequest,
  DeleteDataVectorIndexRequest,
  DeleteDataVectorIndexResponse,
  DeleteEndpointRequest,
  DeleteEndpointResponse,
  DeleteVectorIndexRequest,
  DeleteVectorIndexResponse,
  Endpoint,
  GetEndpointRequest,
  GetVectorIndexRequest,
  ListEndpointResponse,
  ListEndpointsRequest,
  ListVectorIndexRequest,
  ListVectorIndexResponse,
  MiniVectorIndex,
  PatchEndpointBudgetPolicyRequest,
  PatchEndpointBudgetPolicyResponse,
  PatchEndpointRequest,
  QueryVectorIndexNextPageRequest,
  QueryVectorIndexRequest,
  QueryVectorIndexResponse,
  RetrieveUserVisibleMetricsRequest,
  RetrieveUserVisibleMetricsResponse,
  ScanVectorIndexRequest,
  ScanVectorIndexResponse,
  StartEndpointRequest,
  StopEndpointRequest,
  SyncVectorIndexRequest,
  SyncVectorIndexResponse,
  UpdateEndpointCustomTagsRequest,
  UpdateEndpointCustomTagsResponse,
  UpsertDataVectorIndexRequest,
  UpsertDataVectorIndexResponse,
  VectorIndex,
} from './model';
import {
  EndpointStatus_State,
  marshalCreateEndpointRequestSchema,
  marshalCreateVectorIndexRequestSchema,
  marshalPatchEndpointBudgetPolicyRequestSchema,
  marshalPatchEndpointRequestSchema,
  marshalQueryVectorIndexNextPageRequestSchema,
  marshalQueryVectorIndexRequestSchema,
  marshalRetrieveUserVisibleMetricsRequestSchema,
  marshalScanVectorIndexRequestSchema,
  marshalStartEndpointRequestSchema,
  marshalStopEndpointRequestSchema,
  marshalSyncVectorIndexRequestSchema,
  marshalUpdateEndpointCustomTagsRequestSchema,
  marshalUpsertDataVectorIndexRequestSchema,
  unmarshalDeleteDataVectorIndexResponseSchema,
  unmarshalDeleteEndpointResponseSchema,
  unmarshalDeleteVectorIndexResponseSchema,
  unmarshalEndpointSchema,
  unmarshalListEndpointResponseSchema,
  unmarshalListVectorIndexResponseSchema,
  unmarshalPatchEndpointBudgetPolicyResponseSchema,
  unmarshalQueryVectorIndexResponseSchema,
  unmarshalRetrieveUserVisibleMetricsResponseSchema,
  unmarshalScanVectorIndexResponseSchema,
  unmarshalSyncVectorIndexResponseSchema,
  unmarshalUpdateEndpointCustomTagsResponseSchema,
  unmarshalUpsertDataVectorIndexResponseSchema,
  unmarshalVectorIndexSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class VectorSearchClient {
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

  /** Create a new endpoint. */
  private async createEndpointBase(
    req: CreateEndpointRequest,
    options?: CallOptions
  ): Promise<Endpoint> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/endpoints`;
    const body = marshalRequest(req, marshalCreateEndpointRequestSchema);
    let resp: Endpoint | undefined;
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
      resp = parseResponse(respBody, unmarshalEndpointSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Create a new endpoint. */
  async createEndpoint(
    req: CreateEndpointRequest,
    options?: CallOptions
  ): Promise<CreateEndpointWaiter> {
    const resp = await this.createEndpointBase(req, options);
    if (resp.name === undefined) {
      throw new Error('response field name required for polling is missing');
    }
    return new CreateEndpointWaiter(this, resp.name);
  }

  /**
   * Create a new index on an endpoint. Creating a Delta Sync index also creates the pipeline that
   * populates it from the source table; a Direct Vector Access index starts empty and is populated
   * through Upsert data into an index.
   */
  async createVectorIndex(
    req: CreateVectorIndexRequest,
    options?: CallOptions
  ): Promise<VectorIndex> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/indexes`;
    const body = marshalRequest(req, marshalCreateVectorIndexRequestSchema);
    let resp: VectorIndex | undefined;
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
      resp = parseResponse(respBody, unmarshalVectorIndexSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Delete rows from a Direct Vector Access index by primary key. The response reports how many
   * rows were deleted and the primary keys of the rows that failed.
   */
  async deleteDataVectorIndex(
    req: DeleteDataVectorIndexRequest,
    options?: CallOptions
  ): Promise<DeleteDataVectorIndexResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/indexes/${encodePathVariable(req.name)}/delete-data`;
    const params = new URLSearchParams();
    if (req.primaryKeys !== undefined) {
      flattenQueryParams('primary_keys', req.primaryKeys, params);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: DeleteDataVectorIndexResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalDeleteDataVectorIndexResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Delete an AI Search endpoint. */
  async deleteEndpoint(
    req: DeleteEndpointRequest,
    options?: CallOptions
  ): Promise<DeleteEndpointResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/endpoints/${encodePathVariable(req.name)}`;
    let resp: DeleteEndpointResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalDeleteEndpointResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Delete an index and the data it holds. The source table of a Delta Sync index is not affected. */
  async deleteVectorIndex(
    req: DeleteVectorIndexRequest,
    options?: CallOptions
  ): Promise<DeleteVectorIndexResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/indexes/${encodePathVariable(req.name)}`;
    let resp: DeleteVectorIndexResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalDeleteVectorIndexResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Get details for a single AI Search endpoint. */
  async getEndpoint(
    req: GetEndpointRequest,
    options?: CallOptions
  ): Promise<Endpoint> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/endpoints/${encodePathVariable(req.name)}`;
    let resp: Endpoint | undefined;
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
      resp = parseResponse(respBody, unmarshalEndpointSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Get an index. */
  async getVectorIndex(
    req: GetVectorIndexRequest,
    options?: CallOptions
  ): Promise<VectorIndex> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/indexes/${encodePathVariable(req.name)}`;
    const params = new URLSearchParams();
    if (req.ensureRerankerCompatible !== undefined) {
      params.append(
        'ensure_reranker_compatible',
        String(req.ensureRerankerCompatible)
      );
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: VectorIndex | undefined;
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
      resp = parseResponse(respBody, unmarshalVectorIndexSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** List all AI Search endpoints in the workspace. */
  async listEndpoints(
    req: ListEndpointsRequest,
    options?: CallOptions
  ): Promise<ListEndpointResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/endpoints`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListEndpointResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListEndpointResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listEndpointsIter(
    req: ListEndpointsRequest,
    options?: CallOptions
  ): AsyncGenerator<Endpoint> {
    const pageReq: ListEndpointsRequest = {...req};
    for (;;) {
      const resp = await this.listEndpoints(pageReq, options);
      for (const item of resp.endpoints ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** List all indexes in the given endpoint. */
  async listVectorIndex(
    req: ListVectorIndexRequest,
    options?: CallOptions
  ): Promise<ListVectorIndexResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/indexes`;
    const params = new URLSearchParams();
    if (req.endpointName !== undefined) {
      params.append('endpoint_name', req.endpointName);
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListVectorIndexResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListVectorIndexResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listVectorIndexIter(
    req: ListVectorIndexRequest,
    options?: CallOptions
  ): AsyncGenerator<MiniVectorIndex> {
    const pageReq: ListVectorIndexRequest = {...req};
    for (;;) {
      const resp = await this.listVectorIndex(pageReq, options);
      for (const item of resp.vectorIndexes ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Update the Target QPS of a STANDARD endpoint. The response is the updated endpoint; its
   * scaling_info shows whether the resulting scaling change is applied or still in progress.
   */
  async patchEndpoint(
    req: PatchEndpointRequest,
    options?: CallOptions
  ): Promise<Endpoint> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/endpoints/${encodePathVariable(req.name)}`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalPatchEndpointRequestSchema
    );
    let resp: Endpoint | undefined;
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
      resp = parseResponse(respBody, unmarshalEndpointSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Update the budget policy that the endpoint's usage is attributed to. */
  async patchEndpointBudgetPolicy(
    req: PatchEndpointBudgetPolicyRequest,
    options?: CallOptions
  ): Promise<PatchEndpointBudgetPolicyResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/endpoints/${encodePathVariable(req.name)}/budget-policy`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalPatchEndpointBudgetPolicyRequestSchema
    );
    let resp: PatchEndpointBudgetPolicyResponse | undefined;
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
        unmarshalPatchEndpointBudgetPolicyResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Query an index with a vector, text, or both, and return the requested columns of the
   * best-matching rows.
   */
  async queryVectorIndex(
    req: QueryVectorIndexRequest,
    options?: CallOptions
  ): Promise<QueryVectorIndexResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/indexes/${encodePathVariable(req.name)}/query`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalQueryVectorIndexRequestSchema
    );
    let resp: QueryVectorIndexResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalQueryVectorIndexResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Use `next_page_token` returned from previous `QueryVectorIndex` or `QueryVectorIndexNextPage` request to fetch next page of results. */
  async queryVectorIndexNextPage(
    req: QueryVectorIndexNextPageRequest,
    options?: CallOptions
  ): Promise<QueryVectorIndexResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/indexes/${encodePathVariable(req.name)}/query-next-page`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalQueryVectorIndexNextPageRequestSchema
    );
    let resp: QueryVectorIndexResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalQueryVectorIndexResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Retrieve time series of usage and health metrics for an endpoint and its indexes, such as
   * request counts, request latency percentiles and endpoint utilization.
   */
  async retrieveUserVisibleMetrics(
    req: RetrieveUserVisibleMetricsRequest,
    options?: CallOptions
  ): Promise<RetrieveUserVisibleMetricsResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/endpoints/${encodePathVariable(req.name)}/metrics`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalRetrieveUserVisibleMetricsRequestSchema
    );
    let resp: RetrieveUserVisibleMetricsResponse | undefined;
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
        unmarshalRetrieveUserVisibleMetricsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Scan an index and return the first `num_results` rows after the exclusive `last_primary_key`.
   * Repeat the call with the returned `last_primary_key` to read the whole index.
   */
  async scanVectorIndex(
    req: ScanVectorIndexRequest,
    options?: CallOptions
  ): Promise<ScanVectorIndexResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/indexes/${encodePathVariable(req.name)}/scan`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalScanVectorIndexRequestSchema
    );
    let resp: ScanVectorIndexResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalScanVectorIndexResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Start a stopped endpoint. The endpoint serves the same indexes it had when it stopped. */
  async startEndpoint(
    req: StartEndpointRequest,
    options?: CallOptions
  ): Promise<Endpoint> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/endpoints/${encodePathVariable(req.name)}/start`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalStartEndpointRequestSchema
    );
    let resp: Endpoint | undefined;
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
      resp = parseResponse(respBody, unmarshalEndpointSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Stop an endpoint. Stopping removes the endpoint's serving compute and retains its indexes.
   * A stopped endpoint can't serve queries or sync indexes until it is started.
   */
  async stopEndpoint(
    req: StopEndpointRequest,
    options?: CallOptions
  ): Promise<Endpoint> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/endpoints/${encodePathVariable(req.name)}/stop`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalStopEndpointRequestSchema
    );
    let resp: Endpoint | undefined;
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
      resp = parseResponse(respBody, unmarshalEndpointSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Start a sync of a Delta Sync index with a `TRIGGERED` pipeline from its source table. An index
   * with a `CONTINUOUS` pipeline syncs automatically and rejects manual syncs.
   */
  async syncVectorIndex(
    req: SyncVectorIndexRequest,
    options?: CallOptions
  ): Promise<SyncVectorIndexResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/indexes/${encodePathVariable(req.name)}/sync`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalSyncVectorIndexRequestSchema
    );
    let resp: SyncVectorIndexResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalSyncVectorIndexResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Update the custom tags of an endpoint. */
  async updateEndpointCustomTags(
    req: UpdateEndpointCustomTagsRequest,
    options?: CallOptions
  ): Promise<UpdateEndpointCustomTagsResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/endpoints/${encodePathVariable(req.name)}/tags`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalUpdateEndpointCustomTagsRequestSchema
    );
    let resp: UpdateEndpointCustomTagsResponse | undefined;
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
        unmarshalUpdateEndpointCustomTagsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Insert rows into a Direct Vector Access index, replacing existing rows that have the same
   * primary key. The response reports how many rows succeeded and the primary keys of the rows that
   * failed.
   */
  async upsertDataVectorIndex(
    req: UpsertDataVectorIndexRequest,
    options?: CallOptions
  ): Promise<UpsertDataVectorIndexResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/vector-search/indexes/${encodePathVariable(req.name)}/upsert-data`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalUpsertDataVectorIndexRequestSchema
    );
    let resp: UpsertDataVectorIndexResponse | undefined;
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
        unmarshalUpsertDataVectorIndexResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}

export class CreateEndpointWaiter {
  constructor(
    private readonly client: VectorSearchClient,
    readonly name: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<Endpoint> {
    let result: Endpoint | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getEndpoint(
        {
          name: this.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.endpointStatus?.state;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case EndpointStatus_State.ONLINE:
          result = pollResp;
          return;
        case EndpointStatus_State.OFFLINE: {
          const msg = pollResp.endpointStatus?.message ?? '(no message)';
          throw new Error(`terminal state ${status}: ${msg}`);
        }
        default:
          throw new StillRunningError();
      }
    };

    await executeWait(call, options);
    if (result === undefined) {
      throw new Error('operation completed without a result.');
    }
    return result;
  }

  /** Checks whether the operation has reached a terminal state. */
  async done(options?: CallOptions): Promise<boolean> {
    const pollResp = await this.client.getEndpoint(
      {
        name: this.name,
      },
      options
    );

    const status = pollResp.endpointStatus?.state;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case EndpointStatus_State.ONLINE:
      case EndpointStatus_State.OFFLINE:
        return true;
      default:
        return false;
    }
  }
}
