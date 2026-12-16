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
  AccountsCreateMetastoreAssignmentRequest,
  AccountsCreateMetastoreAssignmentResponse,
  AccountsCreateMetastoreRequest,
  AccountsCreateMetastoreResponse,
  AccountsDeleteMetastoreAssignmentRequest,
  AccountsDeleteMetastoreAssignmentResponse,
  AccountsDeleteMetastoreRequest,
  AccountsDeleteMetastoreResponse,
  AccountsGetMetastoreAssignmentRequest,
  AccountsGetMetastoreAssignmentResponse,
  AccountsGetMetastoreRequest,
  AccountsGetMetastoreResponse,
  AccountsListMetastoresRequest,
  AccountsListMetastoresResponse,
  AccountsListWorkspaceIdsForMetastoreRequest,
  AccountsListWorkspaceIdsForMetastoreResponse,
  AccountsUpdateMetastoreAssignmentRequest,
  AccountsUpdateMetastoreAssignmentResponse,
  AccountsUpdateMetastoreRequest,
  AccountsUpdateMetastoreResponse,
  CreateMetastoreAssignmentRequest,
  CreateMetastoreAssignmentResponse,
  CreateMetastoreRequest,
  DeleteMetastoreAssignmentRequest,
  DeleteMetastoreAssignmentResponse,
  DeleteMetastoreRequest,
  DeleteMetastoreResponse,
  GetCurrentMetastoreAssignmentRequest,
  GetMetastoreRequest,
  GetMetastoreSummaryRequest,
  GetMetastoreSummaryResponse,
  ListMetastoresRequest,
  ListMetastoresResponse,
  MetastoreAssignment,
  MetastoreInfo,
  UndropMetastoreByIdRequest,
  UpdateMetastoreAssignmentRequest,
  UpdateMetastoreAssignmentResponse,
  UpdateMetastoreRequest,
} from './model';
import {
  marshalAccountsCreateMetastoreAssignmentRequestSchema,
  marshalAccountsCreateMetastoreRequestSchema,
  marshalAccountsUpdateMetastoreAssignmentRequestSchema,
  marshalAccountsUpdateMetastoreRequestSchema,
  marshalCreateMetastoreAssignmentRequestSchema,
  marshalCreateMetastoreRequestSchema,
  marshalUndropMetastoreByIdRequestSchema,
  marshalUpdateMetastoreAssignmentRequestSchema,
  marshalUpdateMetastoreRequestSchema,
  unmarshalAccountsCreateMetastoreAssignmentResponseSchema,
  unmarshalAccountsCreateMetastoreResponseSchema,
  unmarshalAccountsDeleteMetastoreAssignmentResponseSchema,
  unmarshalAccountsDeleteMetastoreResponseSchema,
  unmarshalAccountsGetMetastoreAssignmentResponseSchema,
  unmarshalAccountsGetMetastoreResponseSchema,
  unmarshalAccountsListMetastoresResponseSchema,
  unmarshalAccountsListWorkspaceIdsForMetastoreResponseSchema,
  unmarshalAccountsUpdateMetastoreAssignmentResponseSchema,
  unmarshalAccountsUpdateMetastoreResponseSchema,
  unmarshalCreateMetastoreAssignmentResponseSchema,
  unmarshalDeleteMetastoreAssignmentResponseSchema,
  unmarshalDeleteMetastoreResponseSchema,
  unmarshalGetMetastoreSummaryResponseSchema,
  unmarshalListMetastoresResponseSchema,
  unmarshalMetastoreAssignmentSchema,
  unmarshalMetastoreInfoSchema,
  unmarshalUpdateMetastoreAssignmentResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class MetastoresClient {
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

  /** Creates a Unity Catalog metastore. */
  async createAccountsMetastore(
    req: AccountsCreateMetastoreRequest,
    options?: CallOptions
  ): Promise<AccountsCreateMetastoreResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/metastores`;
    const body = marshalRequest(
      {...req, accountId: undefined},
      marshalAccountsCreateMetastoreRequestSchema
    );
    let resp: AccountsCreateMetastoreResponse | undefined;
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
        unmarshalAccountsCreateMetastoreResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates an assignment to a metastore for a workspace */
  async createAccountsMetastoreAssignment(
    req: AccountsCreateMetastoreAssignmentRequest,
    options?: CallOptions
  ): Promise<AccountsCreateMetastoreAssignmentResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.metastoreId === undefined) {
      throw new Error('path parameter "metastore_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/workspaces/${String(req.workspaceId ?? '')}/metastores/${encodePathVariable(req.metastoreId)}`;
    const body = marshalRequest(
      {
        ...req,
        accountId: undefined,
        workspaceId: undefined,
        metastoreId: undefined,
      },
      marshalAccountsCreateMetastoreAssignmentRequestSchema
    );
    let resp: AccountsCreateMetastoreAssignmentResponse | undefined;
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
        unmarshalAccountsCreateMetastoreAssignmentResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a Unity Catalog metastore for an account, both specified by ID. */
  async deleteAccountsMetastore(
    req: AccountsDeleteMetastoreRequest,
    options?: CallOptions
  ): Promise<AccountsDeleteMetastoreResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.metastoreId === undefined) {
      throw new Error('path parameter "metastore_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/metastores/${encodePathVariable(req.metastoreId)}`;
    const params = new URLSearchParams();
    if (req.force !== undefined) {
      params.append('force', String(req.force));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: AccountsDeleteMetastoreResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('DELETE', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalAccountsDeleteMetastoreResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a metastore assignment to a workspace, leaving the workspace with no metastore. */
  async deleteAccountsMetastoreAssignment(
    req: AccountsDeleteMetastoreAssignmentRequest,
    options?: CallOptions
  ): Promise<AccountsDeleteMetastoreAssignmentResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.metastoreId === undefined) {
      throw new Error('path parameter "metastore_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/workspaces/${String(req.workspaceId ?? '')}/metastores/${encodePathVariable(req.metastoreId)}`;
    let resp: AccountsDeleteMetastoreAssignmentResponse | undefined;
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
        unmarshalAccountsDeleteMetastoreAssignmentResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets a Unity Catalog metastore from an account, both specified by ID. */
  async getAccountsMetastore(
    req: AccountsGetMetastoreRequest,
    options?: CallOptions
  ): Promise<AccountsGetMetastoreResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.metastoreId === undefined) {
      throw new Error('path parameter "metastore_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/metastores/${encodePathVariable(req.metastoreId)}`;
    let resp: AccountsGetMetastoreResponse | undefined;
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
        unmarshalAccountsGetMetastoreResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets the metastore assignment, if any, for the workspace specified by ID.
   * If the workspace is assigned a metastore, the mapping will be returned.
   * If no metastore is assigned to the workspace, the assignment will not be
   * found and a 404 returned.
   */
  async getMetastoreAssignment(
    req: AccountsGetMetastoreAssignmentRequest,
    options?: CallOptions
  ): Promise<AccountsGetMetastoreAssignmentResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.workspaceId === undefined) {
      throw new Error('path parameter "workspace_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/workspaces/${String(req.workspaceId)}/metastore`;
    let resp: AccountsGetMetastoreAssignmentResponse | undefined;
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
        unmarshalAccountsGetMetastoreAssignmentResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets all Unity Catalog metastores associated with an account specified by ID. */
  async listAccountsMetastores(
    req: AccountsListMetastoresRequest,
    options?: CallOptions
  ): Promise<AccountsListMetastoresResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/metastores`;
    let resp: AccountsListMetastoresResponse | undefined;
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
        unmarshalAccountsListMetastoresResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets a list of all <Databricks> workspace IDs that have been assigned to given metastore. */
  async listMetastoreAssignments(
    req: AccountsListWorkspaceIdsForMetastoreRequest,
    options?: CallOptions
  ): Promise<AccountsListWorkspaceIdsForMetastoreResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.metastoreId === undefined) {
      throw new Error('path parameter "metastore_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/metastores/${encodePathVariable(req.metastoreId)}/workspaces`;
    let resp: AccountsListWorkspaceIdsForMetastoreResponse | undefined;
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
        unmarshalAccountsListWorkspaceIdsForMetastoreResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Updates an existing Unity Catalog metastore. */
  async updateAccountsMetastore(
    req: AccountsUpdateMetastoreRequest,
    options?: CallOptions
  ): Promise<AccountsUpdateMetastoreResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.metastoreId === undefined) {
      throw new Error('path parameter "metastore_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/metastores/${encodePathVariable(req.metastoreId)}`;
    const body = marshalRequest(
      {...req, accountId: undefined, metastoreId: undefined},
      marshalAccountsUpdateMetastoreRequestSchema
    );
    let resp: AccountsUpdateMetastoreResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('PUT', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalAccountsUpdateMetastoreResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Updates an assignment to a metastore for a workspace. Currently, only the default catalog may be updated. */
  async updateAccountsMetastoreAssignment(
    req: AccountsUpdateMetastoreAssignmentRequest,
    options?: CallOptions
  ): Promise<AccountsUpdateMetastoreAssignmentResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.metastoreId === undefined) {
      throw new Error('path parameter "metastore_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/workspaces/${String(req.workspaceId ?? '')}/metastores/${encodePathVariable(req.metastoreId)}`;
    const body = marshalRequest(
      {
        ...req,
        accountId: undefined,
        workspaceId: undefined,
        metastoreId: undefined,
      },
      marshalAccountsUpdateMetastoreAssignmentRequestSchema
    );
    let resp: AccountsUpdateMetastoreAssignmentResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('PUT', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalAccountsUpdateMetastoreAssignmentResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a new metastore based on a provided name and optional storage root path.
   * By default (if the __owner__ field is not set), the owner of the new metastore is the user calling
   * the __createMetastore__ API.  If the __owner__ field is set to the empty string (**""**), the ownership is
   * assigned to the System User instead.
   */
  async createMetastore(
    req: CreateMetastoreRequest,
    options?: CallOptions
  ): Promise<MetastoreInfo> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/metastores`;
    const body = marshalRequest(req, marshalCreateMetastoreRequestSchema);
    let resp: MetastoreInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalMetastoreInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a new metastore assignment.
   * If an assignment for the same __workspace_id__ exists, it will be overwritten by the new __metastore_id__ and
   * __default_catalog_name__. The caller must be an account admin.
   */
  async createMetastoreAssignment(
    req: CreateMetastoreAssignmentRequest,
    options?: CallOptions
  ): Promise<CreateMetastoreAssignmentResponse> {
    if (req.workspaceId === undefined) {
      throw new Error('path parameter "workspace_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/workspaces/${String(req.workspaceId)}/metastore`;
    const body = marshalRequest(
      {...req, workspaceId: undefined},
      marshalCreateMetastoreAssignmentRequestSchema
    );
    let resp: CreateMetastoreAssignmentResponse | undefined;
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
      resp = parseResponse(
        respBody,
        unmarshalCreateMetastoreAssignmentResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a metastore. The caller must be a metastore admin. */
  async deleteMetastore(
    req: DeleteMetastoreRequest,
    options?: CallOptions
  ): Promise<DeleteMetastoreResponse> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/metastores/${encodePathVariable(req.id)}`;
    const params = new URLSearchParams();
    if (req.force !== undefined) {
      params.append('force', String(req.force));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: DeleteMetastoreResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalDeleteMetastoreResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Deletes a metastore assignment, which unassigns the workspace from its metastore. The metastore itself is not deleted.
   * The caller must be an account administrator.
   */
  async deleteMetastoreAssignment(
    req: DeleteMetastoreAssignmentRequest,
    options?: CallOptions
  ): Promise<DeleteMetastoreAssignmentResponse> {
    if (req.workspaceId === undefined) {
      throw new Error('path parameter "workspace_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/workspaces/${String(req.workspaceId)}/metastore`;
    const params = new URLSearchParams();
    if (req.metastoreId !== undefined) {
      params.append('metastore_id', req.metastoreId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: DeleteMetastoreAssignmentResponse | undefined;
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
        unmarshalDeleteMetastoreAssignmentResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets the metastore assignment for the workspace being accessed. The response contains the workspace ID and
   * the ID of the assigned metastore.
   */
  async getCurrentMetastoreAssignment(
    _req: GetCurrentMetastoreAssignmentRequest,
    options?: CallOptions
  ): Promise<MetastoreAssignment> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/current-metastore-assignment`;
    let resp: MetastoreAssignment | undefined;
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
      resp = parseResponse(respBody, unmarshalMetastoreAssignmentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets a metastore that matches the supplied ID. The caller must be a metastore admin to retrieve this info. */
  async getMetastore(
    req: GetMetastoreRequest,
    options?: CallOptions
  ): Promise<MetastoreInfo> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/metastores/${encodePathVariable(req.id)}`;
    let resp: MetastoreInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalMetastoreInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets information about a metastore.
   * This summary includes the storage credential, the cloud vendor, the cloud region, and the global metastore ID.
   */
  async getMetastoreSummary(
    _req: GetMetastoreSummaryRequest,
    options?: CallOptions
  ): Promise<GetMetastoreSummaryResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/metastore_summary`;
    let resp: GetMetastoreSummaryResponse | undefined;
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
        unmarshalGetMetastoreSummaryResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets an array of the available metastores (as __MetastoreInfo__ objects). The caller must be an admin to retrieve this info.
   * There is no guarantee of a specific ordering of the elements in the array.
   *
   * NOTE: we recommend using max_results=0 to use the paginated version of this API. Unpaginated calls will be deprecated soon.
   *
   * PAGINATION BEHAVIOR: When using pagination (max_results >= 0), a page may contain zero results while still providing a next_page_token.
   * Clients must continue reading pages until next_page_token is absent, which is the only indication that the end of results has been reached.
   */
  async listMetastores(
    req: ListMetastoresRequest,
    options?: CallOptions
  ): Promise<ListMetastoresResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/metastores`;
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
    let resp: ListMetastoresResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListMetastoresResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listMetastoresIter(
    req: ListMetastoresRequest,
    options?: CallOptions
  ): AsyncGenerator<MetastoreInfo> {
    const pageReq: ListMetastoresRequest = {...req};
    for (;;) {
      const resp = await this.listMetastores(pageReq, options);
      for (const item of resp.metastores ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Restores a soft-deleted metastore identified by its ID. The caller must be an account admin.
   * A metastore may be eligible for restoration for up to five days after deletion. Restoration
   * may become unavailable earlier once permanent deletion begins. Returns the restored metastore.
   */
  async undropMetastoreById(
    req: UndropMetastoreByIdRequest,
    options?: CallOptions
  ): Promise<MetastoreInfo> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/metastores:undropById`;
    const body = marshalRequest(req, marshalUndropMetastoreByIdRequestSchema);
    let resp: MetastoreInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalMetastoreInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates information for a specific metastore. The caller must be a metastore admin.
   * If the __owner__ field is set to the empty string (**""**), the ownership is updated
   * to the System User.
   */
  async updateMetastore(
    req: UpdateMetastoreRequest,
    options?: CallOptions
  ): Promise<MetastoreInfo> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/metastores/${encodePathVariable(req.id)}`;
    const body = marshalRequest(
      {...req, id: undefined},
      marshalUpdateMetastoreRequestSchema
    );
    let resp: MetastoreInfo | undefined;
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
      resp = parseResponse(respBody, unmarshalMetastoreInfoSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates a metastore assignment. This operation can be used to update __metastore_id__ or __default_catalog_name__
   * for a specified Workspace, if the Workspace is already assigned a metastore.
   * Fields that you omit keep their current values.
   * The caller must be an account admin to update __metastore_id__; otherwise, the caller can be a Workspace admin.
   */
  async updateMetastoreAssignment(
    req: UpdateMetastoreAssignmentRequest,
    options?: CallOptions
  ): Promise<UpdateMetastoreAssignmentResponse> {
    if (req.workspaceId === undefined) {
      throw new Error('path parameter "workspace_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/unity-catalog/workspaces/${String(req.workspaceId)}/metastore`;
    const body = marshalRequest(
      {...req, workspaceId: undefined},
      marshalUpdateMetastoreAssignmentRequestSchema
    );
    let resp: UpdateMetastoreAssignmentResponse | undefined;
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
        unmarshalUpdateMetastoreAssignmentResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
