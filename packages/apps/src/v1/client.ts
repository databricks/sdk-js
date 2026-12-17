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
  executeWait,
  StillRunningError,
} from './utils';
import pkgJson from '../../package.json' with {type: 'json'};
import {z} from 'zod';
import type {
  App,
  AppDeployment,
  AppDeploymentScanFinding,
  AppThumbnail,
  AppUpdate,
  AsyncUpdateAppRequest,
  CreateAppDeploymentRequest,
  CreateAppRequest,
  CreateCustomTemplateRequest,
  CreateSpaceRequest,
  CustomTemplate,
  DeleteAppRequest,
  DeleteAppThumbnailRequest,
  DeleteCustomTemplateRequest,
  DeleteSpaceRequest,
  GetAppDeploymentRequest,
  GetAppDeploymentScanFindingRequest,
  GetAppRequest,
  GetAppUpdateRequest,
  GetCustomTemplateRequest,
  GetOperationRequest,
  GetSpaceRequest,
  ListAppDeploymentScanFindingsRequest,
  ListAppDeploymentScanFindingsResponse,
  ListAppDeploymentsRequest,
  ListAppDeploymentsResponse,
  ListAppsRequest,
  ListAppsResponse,
  ListCustomTemplatesRequest,
  ListCustomTemplatesResponse,
  ListSpacesRequest,
  ListSpacesResponse,
  Operation,
  RollbackAppDeploymentRequest,
  Space,
  SpaceUpdate,
  StartAppRequest,
  StopAppRequest,
  UpdateAppDeploymentScanFindingRequest,
  UpdateAppRequest,
  UpdateAppThumbnailRequest,
  UpdateCustomTemplateRequest,
  UpdateSpaceRequest,
} from './model';
import {
  AppDeployment_State,
  AppUpdate_UpdateStatus_UpdateState,
  ComputeStatus_ComputeState,
  marshalAppDeploymentScanFindingSchema,
  marshalAppDeploymentSchema,
  marshalAppSchema,
  marshalAsyncUpdateAppRequestSchema,
  marshalCustomTemplateSchema,
  marshalRollbackAppDeploymentRequestSchema,
  marshalSpaceSchema,
  marshalStartAppRequestSchema,
  marshalStopAppRequestSchema,
  marshalUpdateAppThumbnailRequestSchema,
  unmarshalAppDeploymentScanFindingSchema,
  unmarshalAppDeploymentSchema,
  unmarshalAppSchema,
  unmarshalAppThumbnailSchema,
  unmarshalAppUpdateSchema,
  unmarshalCustomTemplateSchema,
  unmarshalListAppDeploymentScanFindingsResponseSchema,
  unmarshalListAppDeploymentsResponseSchema,
  unmarshalListAppsResponseSchema,
  unmarshalListCustomTemplatesResponseSchema,
  unmarshalListSpacesResponseSchema,
  unmarshalOperationSchema,
  unmarshalSpaceSchema,
  unmarshalSpaceUpdateSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class AppsClient {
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

  /** Creates an app update and starts the update process. The update process is asynchronous and the status of the update can be checked with the GetAppUpdate method. */
  private async asyncUpdateAppBase(
    req: AsyncUpdateAppRequest,
    options?: CallOptions
  ): Promise<AppUpdate> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.appName ?? '')}/update`;
    const body = marshalRequest(
      {...req, appName: undefined},
      marshalAsyncUpdateAppRequestSchema
    );
    let resp: AppUpdate | undefined;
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
      resp = parseResponse(respBody, unmarshalAppUpdateSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates an app update and starts the update process. The update process is asynchronous and the status of the update can be checked with the GetAppUpdate method. */
  async asyncUpdateApp(
    req: AsyncUpdateAppRequest,
    options?: CallOptions
  ): Promise<AsyncUpdateAppWaiter> {
    if (req.appName === undefined) {
      throw new Error('request field appName required for polling is missing');
    }
    await this.asyncUpdateAppBase(req, options);
    return new AsyncUpdateAppWaiter(this, req.appName);
  }

  /** Creates a new app. */
  private async createAppBase(
    req: CreateAppRequest,
    options?: CallOptions
  ): Promise<App> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps`;
    const params = new URLSearchParams();
    if (req.noCompute !== undefined) {
      params.append('no_compute', String(req.noCompute));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.app === undefined
        ? 'null'
        : marshalRequest(req.app, marshalAppSchema);
    let resp: App | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest(
        'POST',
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
      resp = parseResponse(respBody, unmarshalAppSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates a new app. */
  async createApp(
    req: CreateAppRequest,
    options?: CallOptions
  ): Promise<CreateAppWaiter> {
    const resp = await this.createAppBase(req, options);
    if (resp.name === undefined) {
      throw new Error('response field name required for polling is missing');
    }
    return new CreateAppWaiter(this, resp.name);
  }

  /**
   * Creates an app deployment for the app with the supplied name. The call returns while the
   * deployment is still `IN_PROGRESS`; poll the deployment until it reaches a terminal state. The
   * request fails with RESOURCE_CONFLICT if another deployment of the same app is still pending and
   * has not timed out.
   */
  private async createAppDeploymentBase(
    req: CreateAppDeploymentRequest,
    options?: CallOptions
  ): Promise<AppDeployment> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.appName ?? '')}/deployments`;
    const body =
      req.appDeployment === undefined
        ? 'null'
        : marshalRequest(req.appDeployment, marshalAppDeploymentSchema);
    let resp: AppDeployment | undefined;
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
      resp = parseResponse(respBody, unmarshalAppDeploymentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates an app deployment for the app with the supplied name. The call returns while the
   * deployment is still `IN_PROGRESS`; poll the deployment until it reaches a terminal state. The
   * request fails with RESOURCE_CONFLICT if another deployment of the same app is still pending and
   * has not timed out.
   */
  async createAppDeployment(
    req: CreateAppDeploymentRequest,
    options?: CallOptions
  ): Promise<CreateAppDeploymentWaiter> {
    if (req.appName === undefined) {
      throw new Error('request field appName required for polling is missing');
    }
    const resp = await this.createAppDeploymentBase(req, options);
    if (resp.deploymentId === undefined) {
      throw new Error(
        'response field deploymentId required for polling is missing'
      );
    }
    return new CreateAppDeploymentWaiter(this, resp.deploymentId, req.appName);
  }

  /** Creates a custom template. */
  async createCustomTemplate(
    req: CreateCustomTemplateRequest,
    options?: CallOptions
  ): Promise<CustomTemplate> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps-settings/templates`;
    const body =
      req.template === undefined
        ? 'null'
        : marshalRequest(req.template, marshalCustomTemplateSchema);
    let resp: CustomTemplate | undefined;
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
      resp = parseResponse(respBody, unmarshalCustomTemplateSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates a new app space. */
  private async createSpaceBase(
    req: CreateSpaceRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/app-spaces`;
    const body =
      req.space === undefined
        ? 'null'
        : marshalRequest(req.space, marshalSpaceSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates a new app space. */
  async createSpace(
    req: CreateSpaceRequest,
    options?: CallOptions
  ): Promise<CreateSpaceOperation> {
    const op = await this.createSpaceBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateSpaceOperation(op, (req, options) =>
      this.getSpaceOperation(req, options)
    );
  }

  /** Deletes an app and the dedicated service principal created for it. */
  async deleteApp(req: DeleteAppRequest, options?: CallOptions): Promise<App> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.name ?? '')}`;
    let resp: App | undefined;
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
      resp = parseResponse(respBody, unmarshalAppSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes the thumbnail for an app. Requires the CAN MANAGE permission on the app. */
  async deleteAppThumbnail(
    req: DeleteAppThumbnailRequest,
    options?: CallOptions
  ): Promise<void> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.name ?? '')}/thumbnail`;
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

  /** Deletes the custom template with the specified name. */
  async deleteCustomTemplate(
    req: DeleteCustomTemplateRequest,
    options?: CallOptions
  ): Promise<CustomTemplate> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps-settings/templates/${encodePathVariable(req.name)}`;
    let resp: CustomTemplate | undefined;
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
      resp = parseResponse(respBody, unmarshalCustomTemplateSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes the app space with the supplied name. Spaces are identified by name, not by id. The workspace's default space can't be deleted. */
  private async deleteSpaceBase(
    req: DeleteSpaceRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/app-spaces/${encodePathVariable(req.name)}`;
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes the app space with the supplied name. Spaces are identified by name, not by id. The workspace's default space can't be deleted. */
  async deleteSpace(
    req: DeleteSpaceRequest,
    options?: CallOptions
  ): Promise<DeleteSpaceOperation> {
    const op = await this.deleteSpaceBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteSpaceOperation(op, (req, options) =>
      this.getSpaceOperation(req, options)
    );
  }

  /** Retrieves information for the app with the supplied name. */
  async getApp(req: GetAppRequest, options?: CallOptions): Promise<App> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.name ?? '')}`;
    let resp: App | undefined;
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
      resp = parseResponse(respBody, unmarshalAppSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Retrieves information for the app deployment with the supplied name and deployment id. */
  async getAppDeployment(
    req: GetAppDeploymentRequest,
    options?: CallOptions
  ): Promise<AppDeployment> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.appName ?? '')}/deployments/${encodePathVariable(req.deploymentId ?? '')}`;
    let resp: AppDeployment | undefined;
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
      resp = parseResponse(respBody, unmarshalAppDeploymentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Retrieves a single security scan finding for an app deployment. */
  async getAppDeploymentScanFinding(
    req: GetAppDeploymentScanFindingRequest,
    options?: CallOptions
  ): Promise<AppDeploymentScanFinding> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/${encodePathVariable(req.name)}`;
    let resp: AppDeploymentScanFinding | undefined;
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
      resp = parseResponse(respBody, unmarshalAppDeploymentScanFindingSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets the status of an app update. */
  async getAppUpdate(
    req: GetAppUpdateRequest,
    options?: CallOptions
  ): Promise<AppUpdate> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.appName ?? '')}/update`;
    let resp: AppUpdate | undefined;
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
      resp = parseResponse(respBody, unmarshalAppUpdateSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets the custom template with the specified name. */
  async getCustomTemplate(
    req: GetCustomTemplateRequest,
    options?: CallOptions
  ): Promise<CustomTemplate> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps-settings/templates/${encodePathVariable(req.name)}`;
    let resp: CustomTemplate | undefined;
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
      resp = parseResponse(respBody, unmarshalCustomTemplateSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Retrieves information for the app space with the supplied name. Spaces are identified by name, not by id. */
  async getSpace(req: GetSpaceRequest, options?: CallOptions): Promise<Space> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/app-spaces/${encodePathVariable(req.name ?? '')}`;
    let resp: Space | undefined;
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
      resp = parseResponse(respBody, unmarshalSpaceSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets the status of an app space update operation. */
  private async getSpaceOperation(
    req: GetOperationRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/app-spaces/${encodePathVariable(req.name ?? '')}/operation`;
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Lists the security scan findings for an app deployment. */
  async listAppDeploymentScanFindings(
    req: ListAppDeploymentScanFindingsRequest,
    options?: CallOptions
  ): Promise<ListAppDeploymentScanFindingsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/${encodePathVariable(req.parent)}/scanFindings`;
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
    let resp: ListAppDeploymentScanFindingsResponse | undefined;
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
        unmarshalListAppDeploymentScanFindingsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listAppDeploymentScanFindingsIter(
    req: ListAppDeploymentScanFindingsRequest,
    options?: CallOptions
  ): AsyncGenerator<AppDeploymentScanFinding> {
    const pageReq: ListAppDeploymentScanFindingsRequest = {...req};
    for (;;) {
      const resp = await this.listAppDeploymentScanFindings(pageReq, options);
      for (const item of resp.appDeploymentScanFindings ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Lists all app deployments for the app with the supplied name. The history holds only the app's
   * most recent deployments.
   */
  async listAppDeployments(
    req: ListAppDeploymentsRequest,
    options?: CallOptions
  ): Promise<ListAppDeploymentsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.appName ?? '')}/deployments`;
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
    let resp: ListAppDeploymentsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListAppDeploymentsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listAppDeploymentsIter(
    req: ListAppDeploymentsRequest,
    options?: CallOptions
  ): AsyncGenerator<AppDeployment> {
    const pageReq: ListAppDeploymentsRequest = {...req};
    for (;;) {
      const resp = await this.listAppDeployments(pageReq, options);
      for (const item of resp.appDeployments ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Lists all apps in the workspace. */
  async listApps(
    req: ListAppsRequest,
    options?: CallOptions
  ): Promise<ListAppsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.space !== undefined) {
      params.append('space', req.space);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListAppsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListAppsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listAppsIter(
    req: ListAppsRequest,
    options?: CallOptions
  ): AsyncGenerator<App> {
    const pageReq: ListAppsRequest = {...req};
    for (;;) {
      const resp = await this.listApps(pageReq, options);
      for (const item of resp.apps ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Lists all custom templates in the workspace. */
  async listCustomTemplates(
    req: ListCustomTemplatesRequest,
    options?: CallOptions
  ): Promise<ListCustomTemplatesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps-settings/templates`;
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
    let resp: ListCustomTemplatesResponse | undefined;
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
        unmarshalListCustomTemplatesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listCustomTemplatesIter(
    req: ListCustomTemplatesRequest,
    options?: CallOptions
  ): AsyncGenerator<CustomTemplate> {
    const pageReq: ListCustomTemplatesRequest = {...req};
    for (;;) {
      const resp = await this.listCustomTemplates(pageReq, options);
      for (const item of resp.templates ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Lists all app spaces in the workspace. */
  async listSpaces(
    req: ListSpacesRequest,
    options?: CallOptions
  ): Promise<ListSpacesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/app-spaces`;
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
    let resp: ListSpacesResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListSpacesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listSpacesIter(
    req: ListSpacesRequest,
    options?: CallOptions
  ): AsyncGenerator<Space> {
    const pageReq: ListSpacesRequest = {...req};
    for (;;) {
      const resp = await this.listSpaces(pageReq, options);
      for (const item of resp.spaces ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Rolls back an app to a previously succeeded deployment. For scalable/container apps this
   * relaunches the image the target deployment already built, skipping the source download and
   * build phases, so a rollback is significantly faster than a fresh deployment.
   */
  private async rollbackAppDeploymentBase(
    req: RollbackAppDeploymentRequest,
    options?: CallOptions
  ): Promise<AppDeployment> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.name)}/rollback`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalRollbackAppDeploymentRequestSchema
    );
    let resp: AppDeployment | undefined;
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
      resp = parseResponse(respBody, unmarshalAppDeploymentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Rolls back an app to a previously succeeded deployment. For scalable/container apps this
   * relaunches the image the target deployment already built, skipping the source download and
   * build phases, so a rollback is significantly faster than a fresh deployment.
   */
  async rollbackAppDeployment(
    req: RollbackAppDeploymentRequest,
    options?: CallOptions
  ): Promise<RollbackAppDeploymentWaiter> {
    if (req.name === undefined) {
      throw new Error('request field name required for polling is missing');
    }
    const resp = await this.rollbackAppDeploymentBase(req, options);
    if (resp.deploymentId === undefined) {
      throw new Error(
        'response field deploymentId required for polling is missing'
      );
    }
    return new RollbackAppDeploymentWaiter(this, resp.deploymentId, req.name);
  }

  /** Start the last active deployment of the app in the workspace. */
  private async startAppBase(
    req: StartAppRequest,
    options?: CallOptions
  ): Promise<App> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.name ?? '')}/start`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalStartAppRequestSchema
    );
    let resp: App | undefined;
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
      resp = parseResponse(respBody, unmarshalAppSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Start the last active deployment of the app in the workspace. */
  async startApp(
    req: StartAppRequest,
    options?: CallOptions
  ): Promise<StartAppWaiter> {
    if (req.name === undefined) {
      throw new Error('request field name required for polling is missing');
    }
    await this.startAppBase(req, options);
    return new StartAppWaiter(this, req.name);
  }

  /** Stops the active deployment of the app in the workspace. */
  private async stopAppBase(
    req: StopAppRequest,
    options?: CallOptions
  ): Promise<App> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.name ?? '')}/stop`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalStopAppRequestSchema
    );
    let resp: App | undefined;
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
      resp = parseResponse(respBody, unmarshalAppSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Stops the active deployment of the app in the workspace. */
  async stopApp(
    req: StopAppRequest,
    options?: CallOptions
  ): Promise<StopAppWaiter> {
    if (req.name === undefined) {
      throw new Error('request field name required for polling is missing');
    }
    await this.stopAppBase(req, options);
    return new StopAppWaiter(this, req.name);
  }

  /**
   * Updates the app with the supplied name. Omitted `description`, `resources`, `user_api_scopes`,
   * `telemetry_export_destinations`, and `git_repository` are cleared. Include their current values to
   * preserve them. Clearing `git_repository` also resets the default git source and source code path, and
   * the request is rejected when git-backed apps are enforced for the workspace.
   * Omission behavior for other fields is field-specific. For partial updates, use the
   * Create an app update API (`POST /api/2.0/apps/{app_name}/update`) with an explicit `update_mask`.
   */
  async updateApp(req: UpdateAppRequest, options?: CallOptions): Promise<App> {
    if (req.app?.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.app.name)}`;
    const body = marshalRequest(req.app, marshalAppSchema);
    let resp: App | undefined;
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
      resp = parseResponse(respBody, unmarshalAppSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Updates the triage status (resolved / ignored / in-progress) of a single scan finding. */
  async updateAppDeploymentScanFinding(
    req: UpdateAppDeploymentScanFindingRequest,
    options?: CallOptions
  ): Promise<AppDeploymentScanFinding> {
    if (req.appDeploymentScanFinding?.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/${encodePathVariable(req.appDeploymentScanFinding.name)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body = marshalRequest(
      req.appDeploymentScanFinding,
      marshalAppDeploymentScanFindingSchema
    );
    let resp: AppDeploymentScanFinding | undefined;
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
      resp = parseResponse(respBody, unmarshalAppDeploymentScanFindingSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Sets or replaces the thumbnail for an app. Requires the CAN MANAGE permission on the app. The
   * response is an empty object and does not include the stored image.
   */
  async updateAppThumbnail(
    req: UpdateAppThumbnailRequest,
    options?: CallOptions
  ): Promise<AppThumbnail> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps/${encodePathVariable(req.name ?? '')}/thumbnail`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalUpdateAppThumbnailRequestSchema
    );
    let resp: AppThumbnail | undefined;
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
      resp = parseResponse(respBody, unmarshalAppThumbnailSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Updates the custom template with the specified name. Note that the template name cannot be updated. */
  async updateCustomTemplate(
    req: UpdateCustomTemplateRequest,
    options?: CallOptions
  ): Promise<CustomTemplate> {
    if (req.template?.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/apps-settings/templates/${encodePathVariable(req.template.name)}`;
    const body = marshalRequest(req.template, marshalCustomTemplateSchema);
    let resp: CustomTemplate | undefined;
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
      resp = parseResponse(respBody, unmarshalCustomTemplateSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates the app space with the supplied name. Spaces are identified by name, not by id. The workspace's default space can't be updated.
   * The update process is asynchronous and the status of the update can be checked with the GetSpaceOperation method.
   */
  private async updateSpaceBase(
    req: UpdateSpaceRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.space?.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/app-spaces/${encodePathVariable(req.space.name)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body = marshalRequest(req.space, marshalSpaceSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates the app space with the supplied name. Spaces are identified by name, not by id. The workspace's default space can't be updated.
   * The update process is asynchronous and the status of the update can be checked with the GetSpaceOperation method.
   */
  async updateSpace(
    req: UpdateSpaceRequest,
    options?: CallOptions
  ): Promise<UpdateSpaceOperation> {
    const op = await this.updateSpaceBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UpdateSpaceOperation(op, (req, options) =>
      this.getSpaceOperation(req, options)
    );
  }
}

export class CreateSpaceOperation {
  constructor(
    private operation: Operation,
    private readonly getOperation: (
      req: GetOperationRequest,
      options?: CallOptions
    ) => Promise<Operation>
  ) {}

  /** Returns the server-assigned name of the long-running operation. */
  name(): Promise<string | undefined> {
    return Promise.resolve(this.operation.name);
  }

  /** Returns metadata associated with the long-running operation. */
  metadata(): Promise<Space | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z.lazy(() => unmarshalSpaceSchema).parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Space> {
    let result: Space | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const op = await this.getOperation(
        {
          name: this.operation.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );
      if (op.name === undefined || op.name === '') {
        throw new Error('invalid operation response: missing operation name');
      }
      this.operation = op;
      if (op.done === undefined) {
        throw new Error('invalid operation response: missing done field');
      }
      if (!op.done) {
        throw new StillRunningError();
      }

      if (op.result?.$case === 'error') {
        const err = op.result.error;
        const msg =
          err.message !== undefined && err.message !== ''
            ? err.message
            : 'unknown error';
        const errorMsg =
          err.errorCode !== undefined ? `[${err.errorCode}] ${msg}` : msg;
        throw new Error(`operation failed: ${errorMsg}`, {
          cause: err,
        });
      }

      if (op.result?.$case !== 'response') {
        throw new Error('operation completed without a response');
      }

      result = z.lazy(() => unmarshalSpaceSchema).parse(op.result.response);
    };

    await executeWait(call, options);
    if (result === undefined) {
      throw new Error('operation completed without a result.');
    }
    return result;
  }

  /** Checks whether the operation has completed */
  async done(options?: CallOptions): Promise<boolean> {
    const op = await this.getOperation({name: this.operation.name}, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    this.operation = op;
    if (op.done === undefined) {
      throw new Error('invalid operation response: missing done field');
    }
    return op.done;
  }
}

export class DeleteSpaceOperation {
  constructor(
    private operation: Operation,
    private readonly getOperation: (
      req: GetOperationRequest,
      options?: CallOptions
    ) => Promise<Operation>
  ) {}

  /** Returns the server-assigned name of the long-running operation. */
  name(): Promise<string | undefined> {
    return Promise.resolve(this.operation.name);
  }

  /** Returns metadata associated with the long-running operation. */
  metadata(): Promise<Space | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z.lazy(() => unmarshalSpaceSchema).parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<void> {
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const op = await this.getOperation(
        {
          name: this.operation.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );
      if (op.name === undefined || op.name === '') {
        throw new Error('invalid operation response: missing operation name');
      }
      this.operation = op;
      if (op.done === undefined) {
        throw new Error('invalid operation response: missing done field');
      }
      if (!op.done) {
        throw new StillRunningError();
      }

      if (op.result?.$case === 'error') {
        const err = op.result.error;
        const msg =
          err.message !== undefined && err.message !== ''
            ? err.message
            : 'unknown error';
        const errorMsg =
          err.errorCode !== undefined ? `[${err.errorCode}] ${msg}` : msg;
        throw new Error(`operation failed: ${errorMsg}`, {
          cause: err,
        });
      }
    };

    await executeWait(call, options);
  }

  /** Checks whether the operation has completed */
  async done(options?: CallOptions): Promise<boolean> {
    const op = await this.getOperation({name: this.operation.name}, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    this.operation = op;
    if (op.done === undefined) {
      throw new Error('invalid operation response: missing done field');
    }
    return op.done;
  }
}

export class UpdateSpaceOperation {
  constructor(
    private operation: Operation,
    private readonly getOperation: (
      req: GetOperationRequest,
      options?: CallOptions
    ) => Promise<Operation>
  ) {}

  /** Returns the server-assigned name of the long-running operation. */
  name(): Promise<string | undefined> {
    return Promise.resolve(this.operation.name);
  }

  /** Returns metadata associated with the long-running operation. */
  metadata(): Promise<SpaceUpdate | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z.lazy(() => unmarshalSpaceUpdateSchema).parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Space> {
    let result: Space | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const op = await this.getOperation(
        {
          name: this.operation.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );
      if (op.name === undefined || op.name === '') {
        throw new Error('invalid operation response: missing operation name');
      }
      this.operation = op;
      if (op.done === undefined) {
        throw new Error('invalid operation response: missing done field');
      }
      if (!op.done) {
        throw new StillRunningError();
      }

      if (op.result?.$case === 'error') {
        const err = op.result.error;
        const msg =
          err.message !== undefined && err.message !== ''
            ? err.message
            : 'unknown error';
        const errorMsg =
          err.errorCode !== undefined ? `[${err.errorCode}] ${msg}` : msg;
        throw new Error(`operation failed: ${errorMsg}`, {
          cause: err,
        });
      }

      if (op.result?.$case !== 'response') {
        throw new Error('operation completed without a response');
      }

      result = z.lazy(() => unmarshalSpaceSchema).parse(op.result.response);
    };

    await executeWait(call, options);
    if (result === undefined) {
      throw new Error('operation completed without a result.');
    }
    return result;
  }

  /** Checks whether the operation has completed */
  async done(options?: CallOptions): Promise<boolean> {
    const op = await this.getOperation({name: this.operation.name}, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    this.operation = op;
    if (op.done === undefined) {
      throw new Error('invalid operation response: missing done field');
    }
    return op.done;
  }
}

export class AsyncUpdateAppWaiter {
  constructor(
    private readonly client: AppsClient,
    readonly appName: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<AppUpdate> {
    let result: AppUpdate | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getAppUpdate(
        {
          appName: this.appName,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.status?.state;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case AppUpdate_UpdateStatus_UpdateState.SUCCEEDED:
          result = pollResp;
          return;
        case AppUpdate_UpdateStatus_UpdateState.FAILED: {
          const msg = pollResp.status?.message ?? '(no message)';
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
    const pollResp = await this.client.getAppUpdate(
      {
        appName: this.appName,
      },
      options
    );

    const status = pollResp.status?.state;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case AppUpdate_UpdateStatus_UpdateState.SUCCEEDED:
      case AppUpdate_UpdateStatus_UpdateState.FAILED:
        return true;
      default:
        return false;
    }
  }
}

export class CreateAppWaiter {
  constructor(
    private readonly client: AppsClient,
    readonly name: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<App> {
    let result: App | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getApp(
        {
          name: this.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.computeStatus?.state;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case ComputeStatus_ComputeState.ACTIVE:
          result = pollResp;
          return;
        case ComputeStatus_ComputeState.ERROR:
        case ComputeStatus_ComputeState.STOPPED: {
          const msg = pollResp.computeStatus?.message ?? '(no message)';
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
    const pollResp = await this.client.getApp(
      {
        name: this.name,
      },
      options
    );

    const status = pollResp.computeStatus?.state;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case ComputeStatus_ComputeState.ACTIVE:
      case ComputeStatus_ComputeState.ERROR:
      case ComputeStatus_ComputeState.STOPPED:
        return true;
      default:
        return false;
    }
  }
}

export class CreateAppDeploymentWaiter {
  constructor(
    private readonly client: AppsClient,
    readonly deploymentId: string,
    readonly appName: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<AppDeployment> {
    let result: AppDeployment | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getAppDeployment(
        {
          deploymentId: this.deploymentId,
          appName: this.appName,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.status?.state;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case AppDeployment_State.SUCCEEDED:
          result = pollResp;
          return;
        case AppDeployment_State.FAILED: {
          const msg = pollResp.status?.message ?? '(no message)';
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
    const pollResp = await this.client.getAppDeployment(
      {
        deploymentId: this.deploymentId,
        appName: this.appName,
      },
      options
    );

    const status = pollResp.status?.state;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case AppDeployment_State.SUCCEEDED:
      case AppDeployment_State.FAILED:
        return true;
      default:
        return false;
    }
  }
}

export class RollbackAppDeploymentWaiter {
  constructor(
    private readonly client: AppsClient,
    readonly deploymentId: string,
    readonly appName: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<AppDeployment> {
    let result: AppDeployment | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getAppDeployment(
        {
          deploymentId: this.deploymentId,
          appName: this.appName,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.status?.state;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case AppDeployment_State.SUCCEEDED:
          result = pollResp;
          return;
        case AppDeployment_State.FAILED: {
          const msg = pollResp.status?.message ?? '(no message)';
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
    const pollResp = await this.client.getAppDeployment(
      {
        deploymentId: this.deploymentId,
        appName: this.appName,
      },
      options
    );

    const status = pollResp.status?.state;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case AppDeployment_State.SUCCEEDED:
      case AppDeployment_State.FAILED:
        return true;
      default:
        return false;
    }
  }
}

export class StartAppWaiter {
  constructor(
    private readonly client: AppsClient,
    readonly name: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<App> {
    let result: App | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getApp(
        {
          name: this.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.computeStatus?.state;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case ComputeStatus_ComputeState.ACTIVE:
          result = pollResp;
          return;
        case ComputeStatus_ComputeState.ERROR:
        case ComputeStatus_ComputeState.STOPPED: {
          const msg = pollResp.computeStatus?.message ?? '(no message)';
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
    const pollResp = await this.client.getApp(
      {
        name: this.name,
      },
      options
    );

    const status = pollResp.computeStatus?.state;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case ComputeStatus_ComputeState.ACTIVE:
      case ComputeStatus_ComputeState.ERROR:
      case ComputeStatus_ComputeState.STOPPED:
        return true;
      default:
        return false;
    }
  }
}

export class StopAppWaiter {
  constructor(
    private readonly client: AppsClient,
    readonly name: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<App> {
    let result: App | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getApp(
        {
          name: this.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.computeStatus?.state;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case ComputeStatus_ComputeState.STOPPED:
          result = pollResp;
          return;
        case ComputeStatus_ComputeState.ERROR: {
          const msg = pollResp.computeStatus?.message ?? '(no message)';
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
    const pollResp = await this.client.getApp(
      {
        name: this.name,
      },
      options
    );

    const status = pollResp.computeStatus?.state;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case ComputeStatus_ComputeState.STOPPED:
      case ComputeStatus_ComputeState.ERROR:
        return true;
      default:
        return false;
    }
  }
}
