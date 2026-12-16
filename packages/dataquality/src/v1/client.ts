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
  CancelRefreshRequest,
  CancelRefreshResponse,
  CreateMonitorRequest,
  CreateRefreshRequest,
  DeleteMonitorRequest,
  DeleteRefreshRequest,
  GetMonitorRequest,
  GetRefreshRequest,
  ListMonitorRequest,
  ListMonitorResponse,
  ListRefreshRequest,
  ListRefreshResponse,
  Monitor,
  Refresh,
  UpdateMonitorRequest,
  UpdateRefreshRequest,
} from './model';
import {
  marshalCancelRefreshRequestSchema,
  marshalMonitorSchema,
  marshalRefreshSchema,
  unmarshalCancelRefreshResponseSchema,
  unmarshalListMonitorResponseSchema,
  unmarshalListRefreshResponseSchema,
  unmarshalMonitorSchema,
  unmarshalRefreshSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class DataQualityClient {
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
   * Cancels a data quality monitor refresh. Currently only supported for the `table` `object_type`.
   * The call must be made in the same workspace as where the monitor was created.
   *
   * The caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the table's parent catalog.
   * 2. **USE_CATALOG** on the table's parent catalog, and **MANAGE** and **USE_SCHEMA** on the table's parent schema.
   * 3. **USE_CATALOG** on the table's parent catalog, **USE_SCHEMA** on the table's parent schema, and **MANAGE** on the table.
   */
  async cancelRefresh(
    req: CancelRefreshRequest,
    options?: CallOptions
  ): Promise<CancelRefreshResponse> {
    if (req.objectType === undefined) {
      throw new Error('path parameter "object_type" is required');
    }
    if (req.objectId === undefined) {
      throw new Error('path parameter "object_id" is required');
    }
    if (req.refreshId === undefined) {
      throw new Error('path parameter "refresh_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/data-quality/v1/monitors/${encodePathVariable(req.objectType)}/${encodePathVariable(req.objectId)}/refreshes/${String(req.refreshId)}/cancel`;
    const body = marshalRequest(
      {
        ...req,
        objectType: undefined,
        objectId: undefined,
        refreshId: undefined,
      },
      marshalCancelRefreshRequestSchema
    );
    let resp: CancelRefreshResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalCancelRefreshResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Create a data quality monitor on a Unity Catalog object. The caller must provide either `anomaly_detection_config` for a schema monitor or `data_profiling_config` for a table monitor.
   *
   * For the `table` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the table's parent catalog, **USE_SCHEMA** on the table's parent schema, and **SELECT** on the table
   * 2. **USE_CATALOG** on the table's parent catalog, **MANAGE** and **USE_SCHEMA** on the table's parent schema, and **SELECT** on the table.
   * 3. **USE_CATALOG** on the table's parent catalog, **USE_SCHEMA** on the table's parent schema, and **MANAGE** and **SELECT** on the table.
   *
   * Workspace assets, such as the dashboard, will be created in the workspace where this call was made.
   *
   * For the `schema` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the schema's parent catalog.
   * 2. **USE_CATALOG** on the schema's parent catalog, and **MANAGE** and **USE_SCHEMA** on the schema.
   */
  async createMonitor(
    req: CreateMonitorRequest,
    options?: CallOptions
  ): Promise<Monitor> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/data-quality/v1/monitors`;
    const body =
      req.monitor === undefined
        ? 'null'
        : marshalRequest(req.monitor, marshalMonitorSchema);
    let resp: Monitor | undefined;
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
      resp = parseResponse(respBody, unmarshalMonitorSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a refresh. Currently only supported for the `table` `object_type`.
   * The call must be made in the same workspace as where the monitor was created.
   *
   * The caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the table's parent catalog.
   * 2. **USE_CATALOG** on the table's parent catalog, and **MANAGE** and **USE_SCHEMA** on the table's parent schema.
   * 3. **USE_CATALOG** on the table's parent catalog, **USE_SCHEMA** on the table's parent schema, and **MANAGE** on the table.
   */
  async createRefresh(
    req: CreateRefreshRequest,
    options?: CallOptions
  ): Promise<Refresh> {
    if (req.refresh?.objectType === undefined) {
      throw new Error('path parameter "object_type" is required');
    }
    if (req.refresh.objectId === undefined) {
      throw new Error('path parameter "object_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/data-quality/v1/monitors/${encodePathVariable(req.refresh.objectType)}/${encodePathVariable(req.refresh.objectId)}/refreshes`;
    const body = marshalRequest(req.refresh, marshalRefreshSchema);
    let resp: Refresh | undefined;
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
      resp = parseResponse(respBody, unmarshalRefreshSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Delete a data quality monitor on a Unity Catalog object.
   *
   * For the `table` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the table's parent catalog.
   * 2. **USE_CATALOG** on the table's parent catalog, and **MANAGE** and **USE_SCHEMA** on the table's parent schema.
   * 3. **USE_CATALOG** on the table's parent catalog, **USE_SCHEMA** on the table's parent schema, and **MANAGE** on the table.
   *
   * Note that the metric tables and dashboard will not be deleted as part of this call; those
   * assets must be manually cleaned up (if desired).
   *
   * For the `schema` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the schema's parent catalog.
   * 2. **USE_CATALOG** on the schema's parent catalog, and **MANAGE** and **USE_SCHEMA** on the schema.
   */
  async deleteMonitor(
    req: DeleteMonitorRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.objectType === undefined) {
      throw new Error('path parameter "object_type" is required');
    }
    if (req.objectId === undefined) {
      throw new Error('path parameter "object_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/data-quality/v1/monitors/${encodePathVariable(req.objectType)}/${encodePathVariable(req.objectId)}`;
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

  /** (Unimplemented) Delete a refresh */
  async deleteRefresh(
    req: DeleteRefreshRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.objectType === undefined) {
      throw new Error('path parameter "object_type" is required');
    }
    if (req.objectId === undefined) {
      throw new Error('path parameter "object_id" is required');
    }
    if (req.refreshId === undefined) {
      throw new Error('path parameter "refresh_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/data-quality/v1/monitors/${encodePathVariable(req.objectType)}/${encodePathVariable(req.objectId)}/refreshes/${String(req.refreshId)}`;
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
   * Read a data quality monitor on a Unity Catalog object.
   *
   * For the `table` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the table's parent catalog.
   * 2. **USE_CATALOG** on the table's parent catalog, and **MANAGE** and **USE_SCHEMA** on the table's parent schema.
   * 3. **USE_CATALOG** on the table's parent catalog, **USE_SCHEMA** on the table's parent schema, and **SELECT** on the table.
   *
   * For the `schema` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the schema's parent catalog.
   * 2. **USE_CATALOG** on the schema's parent catalog, and **USE_SCHEMA** on the schema.
   *
   * The returned information includes configuration values on the entity and parent entity as well as information on
   * assets created by the monitor. Some information (e.g. dashboard) may be filtered out
   * if the caller is in a different workspace than where the monitor was created.
   */
  async getMonitor(
    req: GetMonitorRequest,
    options?: CallOptions
  ): Promise<Monitor> {
    if (req.objectType === undefined) {
      throw new Error('path parameter "object_type" is required');
    }
    if (req.objectId === undefined) {
      throw new Error('path parameter "object_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/data-quality/v1/monitors/${encodePathVariable(req.objectType)}/${encodePathVariable(req.objectId)}`;
    let resp: Monitor | undefined;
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
      resp = parseResponse(respBody, unmarshalMonitorSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get data quality monitor refresh. The call must be made in the same workspace as where the monitor was created.
   *
   * For the `table` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the table's parent catalog.
   * 2. **USE_CATALOG** on the table's parent catalog, and **MANAGE** and **USE_SCHEMA** on the table's parent schema.
   * 3. **USE_CATALOG** on the table's parent catalog, **USE_SCHEMA** on the table's parent schema, and **SELECT** on the table.
   *
   * For the `schema` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the schema's parent catalog.
   * 2. **USE_CATALOG** on the schema's parent catalog, and **USE_SCHEMA** on the schema.
   */
  async getRefresh(
    req: GetRefreshRequest,
    options?: CallOptions
  ): Promise<Refresh> {
    if (req.objectType === undefined) {
      throw new Error('path parameter "object_type" is required');
    }
    if (req.objectId === undefined) {
      throw new Error('path parameter "object_id" is required');
    }
    if (req.refreshId === undefined) {
      throw new Error('path parameter "refresh_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/data-quality/v1/monitors/${encodePathVariable(req.objectType)}/${encodePathVariable(req.objectId)}/refreshes/${String(req.refreshId)}`;
    let resp: Refresh | undefined;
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
      resp = parseResponse(respBody, unmarshalRefreshSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** (Unimplemented) List data quality monitors. */
  async listMonitor(
    req: ListMonitorRequest,
    options?: CallOptions
  ): Promise<ListMonitorResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/data-quality/v1/monitors`;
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
    let resp: ListMonitorResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListMonitorResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listMonitorIter(
    req: ListMonitorRequest,
    options?: CallOptions
  ): AsyncGenerator<Monitor> {
    const pageReq: ListMonitorRequest = {...req};
    for (;;) {
      const resp = await this.listMonitor(pageReq, options);
      for (const item of resp.monitors ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * List data quality monitor refreshes. The call must be made in the same workspace as where the monitor was created.
   *
   * For the `table` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the table's parent catalog.
   * 2. **USE_CATALOG** on the table's parent catalog, and **MANAGE** and **USE_SCHEMA** on the table's parent schema.
   * 3. **USE_CATALOG** on the table's parent catalog, **USE_SCHEMA** on the table's parent schema, and **SELECT** on the table.
   *
   * For the `schema` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the schema's parent catalog.
   * 2. **USE_CATALOG** on the schema's parent catalog, and **USE_SCHEMA** on the schema.
   */
  async listRefresh(
    req: ListRefreshRequest,
    options?: CallOptions
  ): Promise<ListRefreshResponse> {
    if (req.objectType === undefined) {
      throw new Error('path parameter "object_type" is required');
    }
    if (req.objectId === undefined) {
      throw new Error('path parameter "object_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/data-quality/v1/monitors/${encodePathVariable(req.objectType)}/${encodePathVariable(req.objectId)}/refreshes`;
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
    let resp: ListRefreshResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListRefreshResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listRefreshIter(
    req: ListRefreshRequest,
    options?: CallOptions
  ): AsyncGenerator<Refresh> {
    const pageReq: ListRefreshRequest = {...req};
    for (;;) {
      const resp = await this.listRefresh(pageReq, options);
      for (const item of resp.refreshes ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Update a data quality monitor on a Unity Catalog object. Only the fields named in `update_mask` are changed.
   *
   * For the `table` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the table's parent catalog.
   * 2. **USE_CATALOG** on the table's parent catalog, and **MANAGE** and **USE_SCHEMA** on the table's parent schema.
   * 3. **USE_CATALOG** on the table's parent catalog, **USE_SCHEMA** on the table's parent schema, and **MANAGE** on the table.
   *
   * For the `schema` `object_type`, the caller must have either of the following sets of permissions:
   * 1. **MANAGE** and **USE_CATALOG** on the schema's parent catalog.
   * 2. **USE_CATALOG** on the schema's parent catalog, and **MANAGE** and **USE_SCHEMA** on the schema.
   */
  async updateMonitor(
    req: UpdateMonitorRequest,
    options?: CallOptions
  ): Promise<Monitor> {
    if (req.objectType === undefined) {
      throw new Error('path parameter "object_type" is required');
    }
    if (req.objectId === undefined) {
      throw new Error('path parameter "object_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/data-quality/v1/monitors/${encodePathVariable(req.objectType)}/${encodePathVariable(req.objectId)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.monitor === undefined
        ? 'null'
        : marshalRequest(req.monitor, marshalMonitorSchema);
    let resp: Monitor | undefined;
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
      resp = parseResponse(respBody, unmarshalMonitorSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** (Unimplemented) Update a refresh */
  async updateRefresh(
    req: UpdateRefreshRequest,
    options?: CallOptions
  ): Promise<Refresh> {
    if (req.objectType === undefined) {
      throw new Error('path parameter "object_type" is required');
    }
    if (req.objectId === undefined) {
      throw new Error('path parameter "object_id" is required');
    }
    if (req.refreshId === undefined) {
      throw new Error('path parameter "refresh_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/data-quality/v1/monitors/${encodePathVariable(req.objectType)}/${encodePathVariable(req.objectId)}/refreshes/${String(req.refreshId)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.refresh === undefined
        ? 'null'
        : marshalRequest(req.refresh, marshalRefreshSchema);
    let resp: Refresh | undefined;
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
      resp = parseResponse(respBody, unmarshalRefreshSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
