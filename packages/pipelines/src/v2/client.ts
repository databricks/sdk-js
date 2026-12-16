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
  ApplyEnvironmentRequest,
  ApplyEnvironmentResponse,
  ClonePipelineRequest,
  ClonePipelineResponse,
  CreatePipelineRequest,
  CreatePipelineResponse,
  DeletePipelineRequest,
  DeletePipelineResponse,
  EditPipelineRequest,
  EditPipelineResponse,
  GetPipelineRequest,
  GetPipelineResponse,
  GetUpdateRequest,
  GetUpdateResponse,
  GraphElement,
  ListGraphElementsRequest,
  ListGraphElementsResponse,
  ListPipelineEventsRequest,
  ListPipelineEventsResponse,
  ListPipelinesRequest,
  ListPipelinesResponse,
  ListUpdatesRequest,
  ListUpdatesResponse,
  PipelineEvent,
  PipelineStateInfo,
  StartUpdateRequest,
  StartUpdateResponse,
  StopPipelineRequest,
  StopPipelineResponse,
} from './model';
import {
  PipelineState_PipelineState,
  marshalApplyEnvironmentRequestSchema,
  marshalClonePipelineRequestSchema,
  marshalCreatePipelineRequestSchema,
  marshalEditPipelineRequestSchema,
  marshalStartUpdateRequestSchema,
  marshalStopPipelineRequestSchema,
  unmarshalApplyEnvironmentResponseSchema,
  unmarshalClonePipelineResponseSchema,
  unmarshalCreatePipelineResponseSchema,
  unmarshalDeletePipelineResponseSchema,
  unmarshalEditPipelineResponseSchema,
  unmarshalGetPipelineResponseSchema,
  unmarshalGetUpdateResponseSchema,
  unmarshalListGraphElementsResponseSchema,
  unmarshalListPipelineEventsResponseSchema,
  unmarshalListPipelinesResponseSchema,
  unmarshalListUpdatesResponseSchema,
  unmarshalStartUpdateResponseSchema,
  unmarshalStopPipelineResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class PipelinesClient {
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
   * Applies the current pipeline environment onto the pipeline compute. The environment applied can be used by subsequent
   * dev-mode updates.
   */
  async applyEnvironment(
    req: ApplyEnvironmentRequest,
    options?: CallOptions
  ): Promise<ApplyEnvironmentResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines/${encodePathVariable(req.pipelineId ?? '')}/environment/apply`;
    const body = marshalRequest(
      {...req, pipelineId: undefined},
      marshalApplyEnvironmentRequestSchema
    );
    let resp: ApplyEnvironmentResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalApplyEnvironmentResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a new pipeline using Unity Catalog from a pipeline using Hive Metastore.
   * This method returns the ID of the newly created clone.
   * Additionally, this method starts an update for the newly created pipeline.
   */
  async clone(
    req: ClonePipelineRequest,
    options?: CallOptions
  ): Promise<ClonePipelineResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines/${encodePathVariable(req.pipelineId ?? '')}/clone`;
    const body = marshalRequest(
      {...req, pipelineId: undefined},
      marshalClonePipelineRequestSchema
    );
    let resp: ClonePipelineResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalClonePipelineResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a new data processing pipeline based on the requested configuration. If successful, this method returns
   * the ID of the new pipeline.
   */
  async create(
    req: CreatePipelineRequest,
    options?: CallOptions
  ): Promise<CreatePipelineResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines`;
    const body = marshalRequest(req, marshalCreatePipelineRequestSchema);
    let resp: CreatePipelineResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalCreatePipelineResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Deletes a pipeline. If the pipeline publishes to Unity Catalog, pipeline deletion will cascade to
   * all pipeline tables. Please reach out to <Databricks> support for assistance to undo this action.
   */
  async delete(
    req: DeletePipelineRequest,
    options?: CallOptions
  ): Promise<DeletePipelineResponse> {
    if (req.pipelineId === undefined) {
      throw new Error('path parameter "pipeline_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines/${encodePathVariable(req.pipelineId)}`;
    const params = new URLSearchParams();
    if (req.force !== undefined) {
      params.append('force', String(req.force));
    }
    if (req.cascade !== undefined) {
      params.append('cascade', String(req.cascade));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: DeletePipelineResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalDeletePipelineResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Updates a pipeline with the supplied configuration. */
  async edit(
    req: EditPipelineRequest,
    options?: CallOptions
  ): Promise<EditPipelineResponse> {
    if (req.pipelineId === undefined) {
      throw new Error('path parameter "pipeline_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines/${encodePathVariable(req.pipelineId)}`;
    const body = marshalRequest(
      {...req, pipelineId: undefined},
      marshalEditPipelineRequestSchema
    );
    let resp: EditPipelineResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('PUT', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalEditPipelineResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Retrieves events for a pipeline. */
  async events(
    req: ListPipelineEventsRequest,
    options?: CallOptions
  ): Promise<ListPipelineEventsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines/${encodePathVariable(req.pipelineId ?? '')}/events`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.maxResults !== undefined) {
      params.append('max_results', String(req.maxResults));
    }
    if (req.orderBy !== undefined) {
      flattenQueryParams('order_by', req.orderBy, params);
    }
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListPipelineEventsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListPipelineEventsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *eventsIter(
    req: ListPipelineEventsRequest,
    options?: CallOptions
  ): AsyncGenerator<PipelineEvent> {
    const pageReq: ListPipelineEventsRequest = {...req};
    for (;;) {
      const resp = await this.events(pageReq, options);
      for (const item of resp.events ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Returns the details of a pipeline, including its settings, current state, and the status of its
   * most recent updates.
   */
  async get(
    req: GetPipelineRequest,
    options?: CallOptions
  ): Promise<GetPipelineResponse> {
    if (req.pipelineId === undefined) {
      throw new Error('path parameter "pipeline_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines/${encodePathVariable(req.pipelineId)}`;
    let resp: GetPipelineResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalGetPipelineResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets an update from an active pipeline. */
  async getUpdate(
    req: GetUpdateRequest,
    options?: CallOptions
  ): Promise<GetUpdateResponse> {
    if (req.pipelineId === undefined) {
      throw new Error('path parameter "pipeline_id" is required');
    }
    if (req.updateId === undefined) {
      throw new Error('path parameter "update_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines/${encodePathVariable(req.pipelineId)}/updates/${encodePathVariable(req.updateId)}`;
    let resp: GetUpdateResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalGetUpdateResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Lists pipelines defined in the Spark Declarative Pipelines system. */
  async list(
    req: ListPipelinesRequest,
    options?: CallOptions
  ): Promise<ListPipelinesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.maxResults !== undefined) {
      params.append('max_results', String(req.maxResults));
    }
    if (req.orderBy !== undefined) {
      flattenQueryParams('order_by', req.orderBy, params);
    }
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListPipelinesResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListPipelinesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listIter(
    req: ListPipelinesRequest,
    options?: CallOptions
  ): AsyncGenerator<PipelineStateInfo> {
    const pageReq: ListPipelinesRequest = {...req};
    for (;;) {
      const resp = await this.list(pageReq, options);
      for (const item of resp.statuses ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Lists the elements of a completed pipeline update's graph (datasets, sinks and flows) with
   * the data dependencies between them.
   *
   * Error messages for these cases start with a stable reason token:
   * - GRAPH_NOT_READY (NOT_FOUND): the update has not finished or its graph is still being
   * written. Retry later.
   * - NO_GRAPH (NOT_FOUND): the update finished without recording a graph. Retrying does not
   * help.
   * REQUEST_LIMIT_EXCEEDED means the caller exceeded its rate limit.
   */
  async listGraphElements(
    req: ListGraphElementsRequest,
    options?: CallOptions
  ): Promise<ListGraphElementsResponse> {
    if (req.pipelineId === undefined) {
      throw new Error('path parameter "pipeline_id" is required');
    }
    if (req.updateId === undefined) {
      throw new Error('path parameter "update_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines/${encodePathVariable(req.pipelineId)}/updates/${encodePathVariable(req.updateId)}/graph/elements`;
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
    let resp: ListGraphElementsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListGraphElementsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listGraphElementsIter(
    req: ListGraphElementsRequest,
    options?: CallOptions
  ): AsyncGenerator<GraphElement> {
    const pageReq: ListGraphElementsRequest = {...req};
    for (;;) {
      const resp = await this.listGraphElements(pageReq, options);
      for (const item of resp.graphElements ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** List updates for an active pipeline. */
  async listUpdates(
    req: ListUpdatesRequest,
    options?: CallOptions
  ): Promise<ListUpdatesResponse> {
    if (req.pipelineId === undefined) {
      throw new Error('path parameter "pipeline_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines/${encodePathVariable(req.pipelineId)}/updates`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.maxResults !== undefined) {
      params.append('max_results', String(req.maxResults));
    }
    if (req.untilUpdateId !== undefined) {
      params.append('until_update_id', req.untilUpdateId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListUpdatesResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListUpdatesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Starts a new update for the pipeline. If there is already an active update for the pipeline, the request will fail and the active update will remain running. */
  async start(
    req: StartUpdateRequest,
    options?: CallOptions
  ): Promise<StartUpdateResponse> {
    if (req.pipelineId === undefined) {
      throw new Error('path parameter "pipeline_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines/${encodePathVariable(req.pipelineId)}/updates`;
    const body = marshalRequest(
      {...req, pipelineId: undefined},
      marshalStartUpdateRequestSchema
    );
    let resp: StartUpdateResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalStartUpdateResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Stops the pipeline by canceling the active update. If there is no active update for the pipeline, this request is a no-op. */
  private async stopBase(
    req: StopPipelineRequest,
    options?: CallOptions
  ): Promise<StopPipelineResponse> {
    if (req.pipelineId === undefined) {
      throw new Error('path parameter "pipeline_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/pipelines/${encodePathVariable(req.pipelineId)}/stop`;
    const body = marshalRequest(
      {...req, pipelineId: undefined},
      marshalStopPipelineRequestSchema
    );
    let resp: StopPipelineResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalStopPipelineResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Stops the pipeline by canceling the active update. If there is no active update for the pipeline, this request is a no-op. */
  async stop(
    req: StopPipelineRequest,
    options?: CallOptions
  ): Promise<StopWaiter> {
    if (req.pipelineId === undefined) {
      throw new Error(
        'request field pipelineId required for polling is missing'
      );
    }
    await this.stopBase(req, options);
    return new StopWaiter(this, req.pipelineId);
  }
}

export class StopWaiter {
  constructor(
    private readonly client: PipelinesClient,
    readonly pipelineId: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<GetPipelineResponse> {
    let result: GetPipelineResponse | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.get(
        {
          pipelineId: this.pipelineId,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.state;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case PipelineState_PipelineState.IDLE:
          result = pollResp;
          return;
        case PipelineState_PipelineState.FAILED: {
          const msg = pollResp.cause ?? '(no message)';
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
    const pollResp = await this.client.get(
      {
        pipelineId: this.pipelineId,
      },
      options
    );

    const status = pollResp.state;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case PipelineState_PipelineState.IDLE:
      case PipelineState_PipelineState.FAILED:
        return true;
      default:
        return false;
    }
  }
}
