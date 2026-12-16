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
  CreateTagAssignmentRequest,
  DeleteTagAssignmentRequest,
  GetTagAssignmentRequest,
  ListTagAssignmentsRequest,
  ListTagAssignmentsResponse,
  TagAssignment,
  UpdateTagAssignmentRequest,
} from './model';
import {
  marshalTagAssignmentSchema,
  unmarshalListTagAssignmentsResponseSchema,
  unmarshalTagAssignmentSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class TagAssignmentsClient {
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

  /** Create a tag assignment */
  async createTagAssignment(
    req: CreateTagAssignmentRequest,
    options?: CallOptions
  ): Promise<TagAssignment> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/entity-tag-assignments`;
    const body =
      req.tagAssignment === undefined
        ? 'null'
        : marshalRequest(req.tagAssignment, marshalTagAssignmentSchema);
    let resp: TagAssignment | undefined;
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
      resp = parseResponse(respBody, unmarshalTagAssignmentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Delete a tag assignment */
  async deleteTagAssignment(
    req: DeleteTagAssignmentRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.entityType === undefined) {
      throw new Error('path parameter "entity_type" is required');
    }
    if (req.entityId === undefined) {
      throw new Error('path parameter "entity_id" is required');
    }
    if (req.tagKey === undefined) {
      throw new Error('path parameter "tag_key" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/entity-tag-assignments/${encodePathVariable(req.entityType)}/${encodePathVariable(req.entityId)}/tags/${encodePathVariable(req.tagKey)}`;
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

  /** Get a tag assignment */
  async getTagAssignment(
    req: GetTagAssignmentRequest,
    options?: CallOptions
  ): Promise<TagAssignment> {
    if (req.entityType === undefined) {
      throw new Error('path parameter "entity_type" is required');
    }
    if (req.entityId === undefined) {
      throw new Error('path parameter "entity_id" is required');
    }
    if (req.tagKey === undefined) {
      throw new Error('path parameter "tag_key" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/entity-tag-assignments/${encodePathVariable(req.entityType)}/${encodePathVariable(req.entityId)}/tags/${encodePathVariable(req.tagKey)}`;
    let resp: TagAssignment | undefined;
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
      resp = parseResponse(respBody, unmarshalTagAssignmentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** List the tag assignments for an entity */
  async listTagAssignments(
    req: ListTagAssignmentsRequest,
    options?: CallOptions
  ): Promise<ListTagAssignmentsResponse> {
    if (req.entityType === undefined) {
      throw new Error('path parameter "entity_type" is required');
    }
    if (req.entityId === undefined) {
      throw new Error('path parameter "entity_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/entity-tag-assignments/${encodePathVariable(req.entityType)}/${encodePathVariable(req.entityId)}/tags`;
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
    let resp: ListTagAssignmentsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListTagAssignmentsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listTagAssignmentsIter(
    req: ListTagAssignmentsRequest,
    options?: CallOptions
  ): AsyncGenerator<TagAssignment> {
    const pageReq: ListTagAssignmentsRequest = {...req};
    for (;;) {
      const resp = await this.listTagAssignments(pageReq, options);
      for (const item of resp.tagAssignments ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Update a tag assignment */
  async updateTagAssignment(
    req: UpdateTagAssignmentRequest,
    options?: CallOptions
  ): Promise<TagAssignment> {
    if (req.tagAssignment?.entityType === undefined) {
      throw new Error('path parameter "entity_type" is required');
    }
    if (req.tagAssignment.entityId === undefined) {
      throw new Error('path parameter "entity_id" is required');
    }
    if (req.tagAssignment.tagKey === undefined) {
      throw new Error('path parameter "tag_key" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/entity-tag-assignments/${encodePathVariable(req.tagAssignment.entityType)}/${encodePathVariable(req.tagAssignment.entityId)}/tags/${encodePathVariable(req.tagAssignment.tagKey)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body = marshalRequest(req.tagAssignment, marshalTagAssignmentSchema);
    let resp: TagAssignment | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest(
        'PATCH',
        fullUrl,
        headers,
        callSignal,
        body
      );
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalTagAssignmentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
