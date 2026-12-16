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
  CreateEntityTagAssignmentRequest,
  DeleteEntityTagAssignmentRequest,
  EntityTagAssignment,
  GetEntityTagAssignmentRequest,
  ListEntityTagAssignmentsRequest,
  ListEntityTagAssignmentsResponse,
  UpdateEntityTagAssignmentRequest,
} from './model';
import {
  marshalEntityTagAssignmentSchema,
  unmarshalEntityTagAssignmentSchema,
  unmarshalListEntityTagAssignmentsResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class EntityTagAssignmentsClient {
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
   * Creates a tag assignment for an Unity Catalog entity.
   *
   * To add tags to Unity Catalog entities, you must own the entity or have the following privileges:
   * - **APPLY TAG** on the entity
   * - **USE SCHEMA** on the entity's parent schema
   * - **USE CATALOG** on the entity's parent catalog
   *
   * To add a governed tag to Unity Catalog entities, you must also have the **ASSIGN** or **MANAGE** permission on the tag policy. See [Manage tag policy permissions](https://docs.databricks.com/aws/en/admin/tag-policies/manage-permissions).
   */
  async createEntityTagAssignment(
    req: CreateEntityTagAssignmentRequest,
    options?: CallOptions
  ): Promise<EntityTagAssignment> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/entity-tag-assignments`;
    const body =
      req.tagAssignment === undefined
        ? 'null'
        : marshalRequest(req.tagAssignment, marshalEntityTagAssignmentSchema);
    let resp: EntityTagAssignment | undefined;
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
      resp = parseResponse(respBody, unmarshalEntityTagAssignmentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Deletes a tag assignment for an Unity Catalog entity by its key.
   *
   * To delete tags from Unity Catalog entities, you must own the entity or have the following privileges:
   * - **APPLY TAG** on the entity
   * - **USE_SCHEMA** on the entity's parent schema
   * - **USE_CATALOG** on the entity's parent catalog
   *
   * To delete a governed tag from Unity Catalog entities, you must also have the **ASSIGN** or **MANAGE** permission on the tag policy. See [Manage tag policy permissions](https://docs.databricks.com/aws/en/admin/tag-policies/manage-permissions).
   */
  async deleteEntityTagAssignment(
    req: DeleteEntityTagAssignmentRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.entityType === undefined) {
      throw new Error('path parameter "entity_type" is required');
    }
    if (req.entityName === undefined) {
      throw new Error('path parameter "entity_name" is required');
    }
    if (req.tagKey === undefined) {
      throw new Error('path parameter "tag_key" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/entity-tag-assignments/${encodePathVariable(req.entityType)}/${encodePathVariable(req.entityName)}/tags/${encodePathVariable(req.tagKey)}`;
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

  /** Gets a tag assignment for an Unity Catalog entity by tag key. */
  async getEntityTagAssignment(
    req: GetEntityTagAssignmentRequest,
    options?: CallOptions
  ): Promise<EntityTagAssignment> {
    if (req.entityType === undefined) {
      throw new Error('path parameter "entity_type" is required');
    }
    if (req.entityName === undefined) {
      throw new Error('path parameter "entity_name" is required');
    }
    if (req.tagKey === undefined) {
      throw new Error('path parameter "tag_key" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/entity-tag-assignments/${encodePathVariable(req.entityType)}/${encodePathVariable(req.entityName)}/tags/${encodePathVariable(req.tagKey)}`;
    let resp: EntityTagAssignment | undefined;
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
      resp = parseResponse(respBody, unmarshalEntityTagAssignmentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * List tag assignments for an Unity Catalog entity
   *
   * PAGINATION BEHAVIOR: The API is by default paginated, a page may contain zero results while still providing a next_page_token.
   * Clients must continue reading pages until next_page_token is absent, which is the only indication that the end of results has been reached.
   */
  async listEntityTagAssignments(
    req: ListEntityTagAssignmentsRequest,
    options?: CallOptions
  ): Promise<ListEntityTagAssignmentsResponse> {
    if (req.entityType === undefined) {
      throw new Error('path parameter "entity_type" is required');
    }
    if (req.entityName === undefined) {
      throw new Error('path parameter "entity_name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/entity-tag-assignments/${encodePathVariable(req.entityType)}/${encodePathVariable(req.entityName)}/tags`;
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
    let resp: ListEntityTagAssignmentsResponse | undefined;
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
        unmarshalListEntityTagAssignmentsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listEntityTagAssignmentsIter(
    req: ListEntityTagAssignmentsRequest,
    options?: CallOptions
  ): AsyncGenerator<EntityTagAssignment> {
    const pageReq: ListEntityTagAssignmentsRequest = {...req};
    for (;;) {
      const resp = await this.listEntityTagAssignments(pageReq, options);
      for (const item of resp.tagAssignments ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Updates an existing tag assignment for an Unity Catalog entity.
   *
   * To update tags to Unity Catalog entities, you must own the entity or have the following privileges:
   * - **APPLY TAG** on the entity
   * - **USE SCHEMA** on the entity's parent schema
   * - **USE CATALOG** on the entity's parent catalog
   *
   * To update a governed tag to Unity Catalog entities, you must also have the **ASSIGN** or **MANAGE** permission on the tag policy. See [Manage tag policy permissions](https://docs.databricks.com/aws/en/admin/tag-policies/manage-permissions).
   */
  async updateEntityTagAssignment(
    req: UpdateEntityTagAssignmentRequest,
    options?: CallOptions
  ): Promise<EntityTagAssignment> {
    if (req.tagAssignment?.entityType === undefined) {
      throw new Error('path parameter "entity_type" is required');
    }
    if (req.tagAssignment.entityName === undefined) {
      throw new Error('path parameter "entity_name" is required');
    }
    if (req.tagAssignment.tagKey === undefined) {
      throw new Error('path parameter "tag_key" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/entity-tag-assignments/${encodePathVariable(req.tagAssignment.entityType)}/${encodePathVariable(req.tagAssignment.entityName)}/tags/${encodePathVariable(req.tagAssignment.tagKey)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body = marshalRequest(
      req.tagAssignment,
      marshalEntityTagAssignmentSchema
    );
    let resp: EntityTagAssignment | undefined;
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
      resp = parseResponse(respBody, unmarshalEntityTagAssignmentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
