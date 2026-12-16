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
import type {
  CreateDatabaseCatalogRequest,
  CreateDatabaseInstanceRequest,
  CreateDatabaseInstanceRoleRequest,
  CreateDatabaseTableRequest,
  CreateSyncedDatabaseTableRequest,
  DatabaseCatalog,
  DatabaseCredential,
  DatabaseInstance,
  DatabaseInstanceRole,
  DatabaseTable,
  DeleteDatabaseCatalogRequest,
  DeleteDatabaseInstanceRequest,
  DeleteDatabaseInstanceRoleRequest,
  DeleteDatabaseTableRequest,
  DeleteSyncedDatabaseTableRequest,
  FindDatabaseInstanceByUidRequest,
  GenerateDatabaseCredentialRequest,
  GetDatabaseCatalogRequest,
  GetDatabaseInstanceRequest,
  GetDatabaseInstanceRoleRequest,
  GetDatabaseTableRequest,
  GetSyncedDatabaseTableRequest,
  ListDatabaseCatalogsRequest,
  ListDatabaseCatalogsResponse,
  ListDatabaseInstanceRolesRequest,
  ListDatabaseInstanceRolesResponse,
  ListDatabaseInstancesRequest,
  ListDatabaseInstancesResponse,
  ListSyncedDatabaseTablesRequest,
  ListSyncedDatabaseTablesResponse,
  SyncedDatabaseTable,
  UpdateDatabaseCatalogRequest,
  UpdateDatabaseInstanceRequest,
  UpdateSyncedDatabaseTableRequest,
} from './model';
import {
  DatabaseInstance_State,
  marshalDatabaseCatalogSchema,
  marshalDatabaseInstanceRoleSchema,
  marshalDatabaseInstanceSchema,
  marshalDatabaseTableSchema,
  marshalGenerateDatabaseCredentialRequestSchema,
  marshalSyncedDatabaseTableSchema,
  unmarshalDatabaseCatalogSchema,
  unmarshalDatabaseCredentialSchema,
  unmarshalDatabaseInstanceRoleSchema,
  unmarshalDatabaseInstanceSchema,
  unmarshalDatabaseTableSchema,
  unmarshalListDatabaseCatalogsResponseSchema,
  unmarshalListDatabaseInstanceRolesResponseSchema,
  unmarshalListDatabaseInstancesResponseSchema,
  unmarshalListSyncedDatabaseTablesResponseSchema,
  unmarshalSyncedDatabaseTableSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class DatabaseClient {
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
   * Create a Database Catalog.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Create a catalog](https://docs.databricks.com/api/postgres/v1/create-catalog).
   */
  async createDatabaseCatalog(
    req: CreateDatabaseCatalogRequest,
    options?: CallOptions
  ): Promise<DatabaseCatalog> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/catalogs`;
    const body =
      req.catalog === undefined
        ? 'null'
        : marshalRequest(req.catalog, marshalDatabaseCatalogSchema);
    let resp: DatabaseCatalog | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseCatalogSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Create a Database Instance.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Create a project](https://docs.databricks.com/api/postgres/v1/create-project).
   */
  private async createDatabaseInstanceBase(
    req: CreateDatabaseInstanceRequest,
    options?: CallOptions
  ): Promise<DatabaseInstance> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances`;
    const body =
      req.databaseInstance === undefined
        ? 'null'
        : marshalRequest(req.databaseInstance, marshalDatabaseInstanceSchema);
    let resp: DatabaseInstance | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseInstanceSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Create a Database Instance.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Create a project](https://docs.databricks.com/api/postgres/v1/create-project).
   */
  async createDatabaseInstance(
    req: CreateDatabaseInstanceRequest,
    options?: CallOptions
  ): Promise<CreateDatabaseInstanceWaiter> {
    const resp = await this.createDatabaseInstanceBase(req, options);
    if (resp.name === undefined) {
      throw new Error('response field name required for polling is missing');
    }
    return new CreateDatabaseInstanceWaiter(this, resp.name);
  }

  /**
   * Create a role for a Database Instance.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Create a role](https://docs.databricks.com/api/postgres/v1/create-role).
   */
  async createDatabaseInstanceRole(
    req: CreateDatabaseInstanceRoleRequest,
    options?: CallOptions
  ): Promise<DatabaseInstanceRole> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances/${encodePathVariable(req.instanceName ?? '')}/roles`;
    const params = new URLSearchParams();
    if (req.databaseInstanceName !== undefined) {
      params.append('database_instance_name', req.databaseInstanceName);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.databaseInstanceRole === undefined
        ? 'null'
        : marshalRequest(
            req.databaseInstanceRole,
            marshalDatabaseInstanceRoleSchema
          );
    let resp: DatabaseInstanceRole | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseInstanceRoleSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Create a Database Table. This registers a table that already exists in a Postgres database of a
   * database instance as a table in Unity Catalog. The Postgres database, schema and table must
   * already exist; the request does not create them. Repeating the request for the same table
   * succeeds, and a request for a name that is already registered from a different database or
   * instance fails. To create a Postgres table from a Unity Catalog source table instead, use
   * [Create a Synced Database Table](https://docs.databricks.com/api/workspace/database/createsynceddatabasetable).
   */
  async createDatabaseTable(
    req: CreateDatabaseTableRequest,
    options?: CallOptions
  ): Promise<DatabaseTable> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/tables`;
    const body =
      req.table === undefined
        ? 'null'
        : marshalRequest(req.table, marshalDatabaseTableSchema);
    let resp: DatabaseTable | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseTableSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Create a Synced Database Table.
   *
   * The table and its data synchronization pipeline are provisioned asynchronously. The response
   * reflects the initial state; use Get a Synced Database Table to follow the data synchronization
   * status until the table is online.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Create a synced table](https://docs.databricks.com/api/postgres/v1/create-synced-table).
   */
  async createSyncedDatabaseTable(
    req: CreateSyncedDatabaseTableRequest,
    options?: CallOptions
  ): Promise<SyncedDatabaseTable> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/synced_tables`;
    const body =
      req.syncedTable === undefined
        ? 'null'
        : marshalRequest(req.syncedTable, marshalSyncedDatabaseTableSchema);
    let resp: SyncedDatabaseTable | undefined;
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
      resp = parseResponse(respBody, unmarshalSyncedDatabaseTableSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Delete a Database Catalog. This removes the catalog from Unity Catalog, while the Postgres
   * database and its tables remain in the instance.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Delete a catalog](https://docs.databricks.com/api/postgres/v1/delete-catalog).
   */
  async deleteDatabaseCatalog(
    req: DeleteDatabaseCatalogRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/catalogs/${encodePathVariable(req.name)}`;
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
   * Delete a Database Instance.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Delete a project](https://docs.databricks.com/api/postgres/v1/delete-project).
   */
  async deleteDatabaseInstance(
    req: DeleteDatabaseInstanceRequest,
    options?: CallOptions
  ): Promise<void> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances/${encodePathVariable(req.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.force !== undefined) {
      params.append('force', String(req.force));
    }
    if (req.purge !== undefined) {
      params.append('purge', String(req.purge));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', fullUrl, headers, callSignal);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /**
   * Deletes a role for a Database Instance.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Delete a role](https://docs.databricks.com/api/postgres/v1/delete-role).
   */
  async deleteDatabaseInstanceRole(
    req: DeleteDatabaseInstanceRoleRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.instanceName === undefined) {
      throw new Error('path parameter "instance_name" is required');
    }
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances/${encodePathVariable(req.instanceName)}/roles/${encodePathVariable(req.name)}`;
    const params = new URLSearchParams();
    if (req.reassignOwnedTo !== undefined) {
      params.append('reassign_owned_to', req.reassignOwnedTo);
    }
    if (req.allowMissing !== undefined) {
      params.append('allow_missing', String(req.allowMissing));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', fullUrl, headers, callSignal);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /**
   * Delete a Database Table. This removes the table from Unity Catalog only; the Postgres table and its
   * data are kept. Tables in a database catalog cannot be deleted with this method, and synced tables
   * must be deleted with
   * [Delete a Synced Database Table](https://docs.databricks.com/api/workspace/database/deletesynceddatabasetable).
   */
  async deleteDatabaseTable(
    req: DeleteDatabaseTableRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/tables/${encodePathVariable(req.name)}`;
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
   * Delete a Synced Database Table.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Delete a synced table](https://docs.databricks.com/api/postgres/v1/delete-synced-table).
   */
  async deleteSyncedDatabaseTable(
    req: DeleteSyncedDatabaseTableRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/synced_tables/${encodePathVariable(req.name)}`;
    const params = new URLSearchParams();
    if (req.purgeData !== undefined) {
      params.append('purge_data', String(req.purgeData));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', fullUrl, headers, callSignal);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Find a Database Instance by its uid rather than by name. */
  async findDatabaseInstanceByUid(
    req: FindDatabaseInstanceByUidRequest,
    options?: CallOptions
  ): Promise<DatabaseInstance> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances:findByUid`;
    const params = new URLSearchParams();
    if (req.uid !== undefined) {
      params.append('uid', req.uid);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: DatabaseInstance | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseInstanceSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Generates a short-lived OAuth token for connecting to database instances. Connect with the
   * caller's Databricks identity as the Postgres user and the returned token as the password. For
   * details about OAuth token authentication, see
   * [About authentication](https://docs.databricks.com/aws/en/oltp/projects/authentication).
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Generate a database credential](https://docs.databricks.com/api/postgres/v1/generate-database-credential).
   */
  async generateDatabaseCredential(
    req: GenerateDatabaseCredentialRequest,
    options?: CallOptions
  ): Promise<DatabaseCredential> {
    if (req.requestId === undefined) {
      req = {...req, requestId: crypto.randomUUID()};
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/credentials`;
    const body = marshalRequest(
      req,
      marshalGenerateDatabaseCredentialRequestSchema
    );
    let resp: DatabaseCredential | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseCredentialSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get a Database Catalog.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Get a catalog](https://docs.databricks.com/api/postgres/v1/get-catalog).
   */
  async getDatabaseCatalog(
    req: GetDatabaseCatalogRequest,
    options?: CallOptions
  ): Promise<DatabaseCatalog> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/catalogs/${encodePathVariable(req.name)}`;
    let resp: DatabaseCatalog | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseCatalogSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get a Database Instance.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Get a project](https://docs.databricks.com/api/postgres/v1/get-project).
   */
  async getDatabaseInstance(
    req: GetDatabaseInstanceRequest,
    options?: CallOptions
  ): Promise<DatabaseInstance> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances/${encodePathVariable(req.name ?? '')}`;
    let resp: DatabaseInstance | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseInstanceSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets a role for a Database Instance.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Get a role](https://docs.databricks.com/api/postgres/v1/get-role).
   */
  async getDatabaseInstanceRole(
    req: GetDatabaseInstanceRoleRequest,
    options?: CallOptions
  ): Promise<DatabaseInstanceRole> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances/${encodePathVariable(req.instanceName ?? '')}/roles/${encodePathVariable(req.name ?? '')}`;
    let resp: DatabaseInstanceRole | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseInstanceRoleSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get a Database Table. The request fails if the name refers to a synced table or to a table that is
   * not a database table; for synced tables, use
   * [Get a Synced Database Table](https://docs.databricks.com/api/workspace/database/getsynceddatabasetable).
   */
  async getDatabaseTable(
    req: GetDatabaseTableRequest,
    options?: CallOptions
  ): Promise<DatabaseTable> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/tables/${encodePathVariable(req.name)}`;
    let resp: DatabaseTable | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseTableSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get a Synced Database Table.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [Get a synced table](https://docs.databricks.com/api/postgres/v1/get-synced-table).
   */
  async getSyncedDatabaseTable(
    req: GetSyncedDatabaseTableRequest,
    options?: CallOptions
  ): Promise<SyncedDatabaseTable> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/synced_tables/${encodePathVariable(req.name)}`;
    let resp: SyncedDatabaseTable | undefined;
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
      resp = parseResponse(respBody, unmarshalSyncedDatabaseTableSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** This API is currently unimplemented, but exposed for Terraform support. */
  async listDatabaseCatalogs(
    req: ListDatabaseCatalogsRequest,
    options?: CallOptions
  ): Promise<ListDatabaseCatalogsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances/${encodePathVariable(req.instanceName ?? '')}/catalogs`;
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
    let resp: ListDatabaseCatalogsResponse | undefined;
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
        unmarshalListDatabaseCatalogsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listDatabaseCatalogsIter(
    req: ListDatabaseCatalogsRequest,
    options?: CallOptions
  ): AsyncGenerator<DatabaseCatalog> {
    const pageReq: ListDatabaseCatalogsRequest = {...req};
    for (;;) {
      const resp = await this.listDatabaseCatalogs(pageReq, options);
      for (const item of resp.databaseCatalogs ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * List roles for a Database Instance.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [List roles](https://docs.databricks.com/api/postgres/v1/list-roles).
   */
  async listDatabaseInstanceRoles(
    req: ListDatabaseInstanceRolesRequest,
    options?: CallOptions
  ): Promise<ListDatabaseInstanceRolesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances/${encodePathVariable(req.instanceName ?? '')}/roles`;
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
    let resp: ListDatabaseInstanceRolesResponse | undefined;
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
        unmarshalListDatabaseInstanceRolesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listDatabaseInstanceRolesIter(
    req: ListDatabaseInstanceRolesRequest,
    options?: CallOptions
  ): AsyncGenerator<DatabaseInstanceRole> {
    const pageReq: ListDatabaseInstanceRolesRequest = {...req};
    for (;;) {
      const resp = await this.listDatabaseInstanceRoles(pageReq, options);
      for (const item of resp.databaseInstanceRoles ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * List Database Instances.
   *
   * For new workloads, Databricks recommends the Postgres API equivalent:
   * [List projects](https://docs.databricks.com/api/postgres/v1/list-projects).
   */
  async listDatabaseInstances(
    req: ListDatabaseInstancesRequest,
    options?: CallOptions
  ): Promise<ListDatabaseInstancesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances`;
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
    let resp: ListDatabaseInstancesResponse | undefined;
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
        unmarshalListDatabaseInstancesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listDatabaseInstancesIter(
    req: ListDatabaseInstancesRequest,
    options?: CallOptions
  ): AsyncGenerator<DatabaseInstance> {
    const pageReq: ListDatabaseInstancesRequest = {...req};
    for (;;) {
      const resp = await this.listDatabaseInstances(pageReq, options);
      for (const item of resp.databaseInstances ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** List synced database tables in a Database Instance. */
  async listSyncedDatabaseTables(
    req: ListSyncedDatabaseTablesRequest,
    options?: CallOptions
  ): Promise<ListSyncedDatabaseTablesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances/${encodePathVariable(req.instanceName ?? '')}/synced_tables`;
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
    let resp: ListSyncedDatabaseTablesResponse | undefined;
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
        unmarshalListSyncedDatabaseTablesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listSyncedDatabaseTablesIter(
    req: ListSyncedDatabaseTablesRequest,
    options?: CallOptions
  ): AsyncGenerator<SyncedDatabaseTable> {
    const pageReq: ListSyncedDatabaseTablesRequest = {...req};
    for (;;) {
      const resp = await this.listSyncedDatabaseTables(pageReq, options);
      for (const item of resp.syncedTables ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** This API is currently unimplemented, but exposed for Terraform support. */
  async updateDatabaseCatalog(
    req: UpdateDatabaseCatalogRequest,
    options?: CallOptions
  ): Promise<DatabaseCatalog> {
    if (req.databaseCatalog?.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/catalogs/${encodePathVariable(req.databaseCatalog.name)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body = marshalRequest(
      req.databaseCatalog,
      marshalDatabaseCatalogSchema
    );
    let resp: DatabaseCatalog | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseCatalogSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Update a Database Instance.
   *
   * For new workloads, Databricks recommends the Postgres API equivalents:
   * [Update a project](https://docs.databricks.com/api/postgres/v1/update-project) and
   * [Update an endpoint](https://docs.databricks.com/api/postgres/v1/update-endpoint).
   */
  async updateDatabaseInstance(
    req: UpdateDatabaseInstanceRequest,
    options?: CallOptions
  ): Promise<DatabaseInstance> {
    if (req.databaseInstance?.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/instances/${encodePathVariable(req.databaseInstance.name)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body = marshalRequest(
      req.databaseInstance,
      marshalDatabaseInstanceSchema
    );
    let resp: DatabaseInstance | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseInstanceSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** This API is currently unimplemented, but exposed for Terraform support. */
  async updateSyncedDatabaseTable(
    req: UpdateSyncedDatabaseTableRequest,
    options?: CallOptions
  ): Promise<SyncedDatabaseTable> {
    if (req.syncedTable?.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/database/synced_tables/${encodePathVariable(req.syncedTable.name)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body = marshalRequest(
      req.syncedTable,
      marshalSyncedDatabaseTableSchema
    );
    let resp: SyncedDatabaseTable | undefined;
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
      resp = parseResponse(respBody, unmarshalSyncedDatabaseTableSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}

export class CreateDatabaseInstanceWaiter {
  constructor(
    private readonly client: DatabaseClient,
    readonly name: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<DatabaseInstance> {
    let result: DatabaseInstance | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getDatabaseInstance(
        {
          name: this.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.state;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case DatabaseInstance_State.AVAILABLE:
          result = pollResp;
          return;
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
    const pollResp = await this.client.getDatabaseInstance(
      {
        name: this.name,
      },
      options
    );

    const status = pollResp.state;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case DatabaseInstance_State.AVAILABLE:
        return true;
      default:
        return false;
    }
  }
}
