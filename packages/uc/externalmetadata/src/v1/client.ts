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
  CreateExternalMetadataRequest,
  DeleteExternalMetadataRequest,
  ExternalMetadata,
  GetExternalMetadataRequest,
  ListExternalMetadataRequest,
  ListExternalMetadataResponseV2,
  UpdateExternalMetadataRequest,
} from './model';
import {
  marshalExternalMetadataSchema,
  unmarshalExternalMetadataSchema,
  unmarshalListExternalMetadataResponseV2Schema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class ExternalMetadataClient {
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
   * Creates a new external metadata object in the parent metastore if the caller is a metastore admin or has the **CREATE_EXTERNAL_METADATA** privilege.
   * Grants **BROWSE** to all account users upon creation by default.
   */
  async createExternalMetadataV2(
    req: CreateExternalMetadataRequest,
    options?: CallOptions
  ): Promise<ExternalMetadata> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/lineage-tracking/external-metadata`;
    const body =
      req.externalMetadata === undefined
        ? 'null'
        : marshalRequest(req.externalMetadata, marshalExternalMetadataSchema);
    let resp: ExternalMetadata | undefined;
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
      resp = parseResponse(respBody, unmarshalExternalMetadataSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Deletes the external metadata object that matches the supplied name. Every external lineage relationship in
   * which the object is the source or the target is deleted with it.
   * The caller must be a metastore admin, the owner of the external metadata object, or a user that has the **MANAGE** privilege.
   */
  async deleteExternalMetadataV2(
    req: DeleteExternalMetadataRequest,
    options?: CallOptions
  ): Promise<void> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/lineage-tracking/external-metadata/${encodePathVariable(req.name ?? '')}`;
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

  /**
   * Gets the specified external metadata object in a metastore.
   * The caller must be a metastore admin, the owner of the external metadata object, or a user that has the **BROWSE** privilege.
   */
  async getExternalMetadataV2(
    req: GetExternalMetadataRequest,
    options?: CallOptions
  ): Promise<ExternalMetadata> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/lineage-tracking/external-metadata/${encodePathVariable(req.name ?? '')}`;
    let resp: ExternalMetadata | undefined;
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
      resp = parseResponse(respBody, unmarshalExternalMetadataSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets an array of external metadata objects in the metastore.
   * If the caller is the metastore admin, all external metadata objects will be retrieved.
   * Otherwise, only external metadata objects that the caller has **BROWSE** on will be retrieved.
   * There is no guarantee of a specific ordering of the elements in the array.
   */
  async listExternalMetadataV2(
    req: ListExternalMetadataRequest,
    options?: CallOptions
  ): Promise<ListExternalMetadataResponseV2> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/lineage-tracking/external-metadata`;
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
    let resp: ListExternalMetadataResponseV2 | undefined;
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
        unmarshalListExternalMetadataResponseV2Schema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listExternalMetadataV2Iter(
    req: ListExternalMetadataRequest,
    options?: CallOptions
  ): AsyncGenerator<ExternalMetadata> {
    const pageReq: ListExternalMetadataRequest = {...req};
    for (;;) {
      const resp = await this.listExternalMetadataV2(pageReq, options);
      for (const item of resp.externalMetadata ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Updates the external metadata object that matches the supplied name. The caller can only update either the owner or other metadata fields in one request.
   * The caller must be a metastore admin, the owner of the external metadata object, or a user that has the **MODIFY** privilege.
   * If the caller is updating the owner, they must also have the **MANAGE** privilege.
   */
  async updateExternalMetadataV2(
    req: UpdateExternalMetadataRequest,
    options?: CallOptions
  ): Promise<ExternalMetadata> {
    if (req.externalMetadata?.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/lineage-tracking/external-metadata/${encodePathVariable(req.externalMetadata.name)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body = marshalRequest(
      req.externalMetadata,
      marshalExternalMetadataSchema
    );
    let resp: ExternalMetadata | undefined;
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
      resp = parseResponse(respBody, unmarshalExternalMetadataSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
