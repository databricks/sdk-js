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
  AcknowledgeAssessmentWarningsRequest,
  AcknowledgeAssessmentWarningsResponse,
  AssessMigrationRequest,
  AssessMigrationResponse,
  Assessment,
  Branch,
  BranchOperationMetadata,
  Catalog,
  CatalogOperationMetadata,
  CdfConfig,
  CdfConfigOperationMetadata,
  CdfStatus,
  CreateBranchRequest,
  CreateCatalogRequest,
  CreateCdfConfigRequest,
  CreateDataApiRequest,
  CreateDatabaseRequest,
  CreateEndpointRequest,
  CreateMigrationRequest,
  CreateProjectRequest,
  CreateRoleRequest,
  CreateSnapshotRequest,
  CreateSyncedTableRequest,
  DataApi,
  DataApiOperationMetadata,
  Database,
  DatabaseCredential,
  DatabaseOperationMetadata,
  DeleteBranchRequest,
  DeleteCatalogRequest,
  DeleteCdfConfigRequest,
  DeleteDataApiRequest,
  DeleteDatabaseRequest,
  DeleteEndpointRequest,
  DeleteMigrationRequest,
  DeleteProjectRequest,
  DeleteRoleRequest,
  DeleteSnapshotRequest,
  DeleteSyncedTableRequest,
  Endpoint,
  EndpointOperationMetadata,
  GenerateDatabaseCredentialRequest,
  GetAssessmentRequest,
  GetBranchRequest,
  GetCatalogRequest,
  GetCdfConfigRequest,
  GetCdfStatusRequest,
  GetDataApiRequest,
  GetDatabaseRequest,
  GetEndpointRequest,
  GetMigrationRequest,
  GetOperationRequest,
  GetProjectRequest,
  GetRoleRequest,
  GetSnapshotRequest,
  GetSnapshotScheduleRequest,
  GetSyncedTableRequest,
  ListAssessmentsRequest,
  ListAssessmentsResponse,
  ListBranchesRequest,
  ListBranchesResponse,
  ListCdfConfigsRequest,
  ListCdfConfigsResponse,
  ListCdfStatusesRequest,
  ListCdfStatusesResponse,
  ListDatabasesRequest,
  ListDatabasesResponse,
  ListEndpointsRequest,
  ListEndpointsResponse,
  ListMigrationsRequest,
  ListMigrationsResponse,
  ListProjectsRequest,
  ListProjectsResponse,
  ListRolesRequest,
  ListRolesResponse,
  ListSnapshotsRequest,
  ListSnapshotsResponse,
  Migration,
  MigrationOperationMetadata,
  Operation,
  Project,
  ProjectOperationMetadata,
  RevealRolePasswordRequest,
  RevealRolePasswordResponse,
  Role,
  RoleOperationMetadata,
  Snapshot,
  SnapshotOperationMetadata,
  SnapshotSchedule,
  SnapshotScheduleOperationMetadata,
  StartMigrationRequest,
  StartMigrationResponse,
  SyncedTable,
  SyncedTableOperationMetadata,
  UndeleteBranchRequest,
  UndeleteMigrationRequest,
  UndeleteMigrationResponse,
  UndeleteProjectRequest,
  UpdateBranchRequest,
  UpdateDataApiRequest,
  UpdateDatabaseRequest,
  UpdateEndpointRequest,
  UpdateMigrationRequest,
  UpdateProjectRequest,
  UpdateRoleRequest,
  UpdateSnapshotScheduleRequest,
  UpdateSyncedTableRequest,
} from './model';
import {
  marshalAcknowledgeAssessmentWarningsRequestSchema,
  marshalAssessMigrationRequestSchema,
  marshalBranchSchema,
  marshalCatalogSchema,
  marshalCdfConfigSchema,
  marshalDataApiSchema,
  marshalDatabaseSchema,
  marshalEndpointSchema,
  marshalGenerateDatabaseCredentialRequestSchema,
  marshalMigrationSchema,
  marshalProjectSchema,
  marshalRevealRolePasswordRequestSchema,
  marshalRoleSchema,
  marshalSnapshotScheduleSchema,
  marshalSnapshotSchema,
  marshalStartMigrationRequestSchema,
  marshalSyncedTableSchema,
  marshalUndeleteBranchRequestSchema,
  marshalUndeleteMigrationRequestSchema,
  marshalUndeleteProjectRequestSchema,
  unmarshalAcknowledgeAssessmentWarningsResponseSchema,
  unmarshalAssessMigrationResponseSchema,
  unmarshalAssessmentSchema,
  unmarshalBranchOperationMetadataSchema,
  unmarshalBranchSchema,
  unmarshalCatalogOperationMetadataSchema,
  unmarshalCatalogSchema,
  unmarshalCdfConfigOperationMetadataSchema,
  unmarshalCdfConfigSchema,
  unmarshalCdfStatusSchema,
  unmarshalDataApiOperationMetadataSchema,
  unmarshalDataApiSchema,
  unmarshalDatabaseCredentialSchema,
  unmarshalDatabaseOperationMetadataSchema,
  unmarshalDatabaseSchema,
  unmarshalEndpointOperationMetadataSchema,
  unmarshalEndpointSchema,
  unmarshalListAssessmentsResponseSchema,
  unmarshalListBranchesResponseSchema,
  unmarshalListCdfConfigsResponseSchema,
  unmarshalListCdfStatusesResponseSchema,
  unmarshalListDatabasesResponseSchema,
  unmarshalListEndpointsResponseSchema,
  unmarshalListMigrationsResponseSchema,
  unmarshalListProjectsResponseSchema,
  unmarshalListRolesResponseSchema,
  unmarshalListSnapshotsResponseSchema,
  unmarshalMigrationOperationMetadataSchema,
  unmarshalMigrationSchema,
  unmarshalOperationSchema,
  unmarshalProjectOperationMetadataSchema,
  unmarshalProjectSchema,
  unmarshalRevealRolePasswordResponseSchema,
  unmarshalRoleOperationMetadataSchema,
  unmarshalRoleSchema,
  unmarshalSnapshotOperationMetadataSchema,
  unmarshalSnapshotScheduleOperationMetadataSchema,
  unmarshalSnapshotScheduleSchema,
  unmarshalSnapshotSchema,
  unmarshalStartMigrationResponseSchema,
  unmarshalSyncedTableOperationMetadataSchema,
  unmarshalSyncedTableSchema,
  unmarshalUndeleteMigrationResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class PostgresClient {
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

  /** Acknowledges non-blocking warnings on a specific assessment. */
  private async acknowledgeAssessmentWarningsBase(
    req: AcknowledgeAssessmentWarningsRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}/acknowledgeWarnings`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalAcknowledgeAssessmentWarningsRequestSchema
    );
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

  /** Acknowledges non-blocking warnings on a specific assessment. */
  async acknowledgeAssessmentWarnings(
    req: AcknowledgeAssessmentWarningsRequest,
    options?: CallOptions
  ): Promise<AcknowledgeAssessmentWarningsOperation> {
    const op = await this.acknowledgeAssessmentWarningsBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new AcknowledgeAssessmentWarningsOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Creates an immutable assessment run for the migration's current source configuration. */
  private async assessMigrationBase(
    req: AssessMigrationRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}/assess`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalAssessMigrationRequestSchema
    );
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

  /** Creates an immutable assessment run for the migration's current source configuration. */
  async assessMigration(
    req: AssessMigrationRequest,
    options?: CallOptions
  ): Promise<AssessMigrationOperation> {
    const op = await this.assessMigrationBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new AssessMigrationOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Creates a new database branch in the project. */
  private async createBranchBase(
    req: CreateBranchRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/branches`;
    const params = new URLSearchParams();
    if (req.branchId !== undefined) {
      params.append('branch_id', req.branchId);
    }
    if (req.replaceExisting !== undefined) {
      params.append('replace_existing', String(req.replaceExisting));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.branch === undefined
        ? 'null'
        : marshalRequest(req.branch, marshalBranchSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates a new database branch in the project. */
  async createBranch(
    req: CreateBranchRequest,
    options?: CallOptions
  ): Promise<CreateBranchOperation> {
    const op = await this.createBranchBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateBranchOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Registers a Postgres database from a Lakebase project branch as a catalog in Unity Catalog, so
   * that its schemas, tables and views are governed and discoverable through Unity Catalog. The
   * catalog is read-only; the data stays managed through Postgres. Returns a long-running
   * operation. Poll it until done is true; its response holds the new catalog. For an overview, see
   * https://docs.databricks.com/aws/en/oltp/projects/register-uc.
   */
  private async createCatalogBase(
    req: CreateCatalogRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/catalogs`;
    const params = new URLSearchParams();
    if (req.catalogId !== undefined) {
      params.append('catalog_id', req.catalogId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.catalog === undefined
        ? 'null'
        : marshalRequest(req.catalog, marshalCatalogSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Registers a Postgres database from a Lakebase project branch as a catalog in Unity Catalog, so
   * that its schemas, tables and views are governed and discoverable through Unity Catalog. The
   * catalog is read-only; the data stays managed through Postgres. Returns a long-running
   * operation. Poll it until done is true; its response holds the new catalog. For an overview, see
   * https://docs.databricks.com/aws/en/oltp/projects/register-uc.
   */
  async createCatalog(
    req: CreateCatalogRequest,
    options?: CallOptions
  ): Promise<CreateCatalogOperation> {
    const op = await this.createCatalogBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateCatalogOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Create a CDF configuration that materializes the change data feed for all
   * tables in a Postgres schema as open-format Delta tables in Unity Catalog.
   * Once created, each table's change history is continuously written to its
   * corresponding Lakehouse table. The creating identity, or the run-as service
   * principal, needs USE CATALOG on the catalog and USE SCHEMA and CREATE TABLE
   * on the schema. The returned operation is already done: it means the
   * configuration was saved, not that the initial snapshot has finished. Track
   * each table's progress with its CdfStatus.
   */
  private async createCdfConfigBase(
    req: CreateCdfConfigRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/cdf-configs`;
    const params = new URLSearchParams();
    if (req.cdfConfigId !== undefined) {
      params.append('cdf_config_id', req.cdfConfigId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.cdfConfig === undefined
        ? 'null'
        : marshalRequest(req.cdfConfig, marshalCdfConfigSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Create a CDF configuration that materializes the change data feed for all
   * tables in a Postgres schema as open-format Delta tables in Unity Catalog.
   * Once created, each table's change history is continuously written to its
   * corresponding Lakehouse table. The creating identity, or the run-as service
   * principal, needs USE CATALOG on the catalog and USE SCHEMA and CREATE TABLE
   * on the schema. The returned operation is already done: it means the
   * configuration was saved, not that the initial snapshot has finished. Track
   * each table's progress with its CdfStatus.
   */
  async createCdfConfig(
    req: CreateCdfConfigRequest,
    options?: CallOptions
  ): Promise<CreateCdfConfigOperation> {
    const op = await this.createCdfConfigBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateCdfConfigOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Enable Data API for a database. */
  private async createDataApiBase(
    req: CreateDataApiRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/data-api`;
    const body =
      req.dataApi === undefined
        ? 'null'
        : marshalRequest(req.dataApi, marshalDataApiSchema);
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

  /** Enable Data API for a database. */
  async createDataApi(
    req: CreateDataApiRequest,
    options?: CallOptions
  ): Promise<CreateDataApiOperation> {
    const op = await this.createDataApiBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateDataApiOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Create a Database.
   *
   * Creates a database in the specified branch. A branch can have multiple databases.
   */
  private async createDatabaseBase(
    req: CreateDatabaseRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/databases`;
    const params = new URLSearchParams();
    if (req.databaseId !== undefined) {
      params.append('database_id', req.databaseId);
    }
    if (req.replaceExisting !== undefined) {
      params.append('replace_existing', String(req.replaceExisting));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.database === undefined
        ? 'null'
        : marshalRequest(req.database, marshalDatabaseSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Create a Database.
   *
   * Creates a database in the specified branch. A branch can have multiple databases.
   */
  async createDatabase(
    req: CreateDatabaseRequest,
    options?: CallOptions
  ): Promise<CreateDatabaseOperation> {
    const op = await this.createDatabaseBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateDatabaseOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Creates a compute endpoint in the branch. Each branch gets its read-write endpoint when the branch is
   * created, so use this method to add read-only endpoints (read replicas) or, with `replace_existing`,
   * to reconfigure the existing read-write endpoint.
   */
  private async createEndpointBase(
    req: CreateEndpointRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/endpoints`;
    const params = new URLSearchParams();
    if (req.endpointId !== undefined) {
      params.append('endpoint_id', req.endpointId);
    }
    if (req.replaceExisting !== undefined) {
      params.append('replace_existing', String(req.replaceExisting));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.endpoint === undefined
        ? 'null'
        : marshalRequest(req.endpoint, marshalEndpointSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a compute endpoint in the branch. Each branch gets its read-write endpoint when the branch is
   * created, so use this method to add read-only endpoints (read replicas) or, with `replace_existing`,
   * to reconfigure the existing read-write endpoint.
   */
  async createEndpoint(
    req: CreateEndpointRequest,
    options?: CallOptions
  ): Promise<CreateEndpointOperation> {
    const op = await this.createEndpointBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateEndpointOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Creates a migration. */
  private async createMigrationBase(
    req: CreateMigrationRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/migrations`;
    const params = new URLSearchParams();
    if (req.migrationId !== undefined) {
      params.append('migration_id', req.migrationId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.migration === undefined
        ? 'null'
        : marshalRequest(req.migration, marshalMigrationSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates a migration. */
  async createMigration(
    req: CreateMigrationRequest,
    options?: CallOptions
  ): Promise<CreateMigrationOperation> {
    const op = await this.createMigrationBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateMigrationOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Creates a new Lakebase Autoscaling Postgres database project, which contains branches and compute endpoints.
   * The new project starts with a single branch, a read-write compute endpoint on that branch, a Postgres database
   * named `databricks_postgres`, and a Postgres role for the calling identity.
   */
  private async createProjectBase(
    req: CreateProjectRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/projects`;
    const params = new URLSearchParams();
    if (req.projectId !== undefined) {
      params.append('project_id', req.projectId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.project === undefined
        ? 'null'
        : marshalRequest(req.project, marshalProjectSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a new Lakebase Autoscaling Postgres database project, which contains branches and compute endpoints.
   * The new project starts with a single branch, a read-write compute endpoint on that branch, a Postgres database
   * named `databricks_postgres`, and a Postgres role for the calling identity.
   */
  async createProject(
    req: CreateProjectRequest,
    options?: CallOptions
  ): Promise<CreateProjectOperation> {
    const op = await this.createProjectBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateProjectOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Creates a new Postgres role in the branch. */
  private async createRoleBase(
    req: CreateRoleRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/roles`;
    const params = new URLSearchParams();
    if (req.roleId !== undefined) {
      params.append('role_id', req.roleId);
    }
    if (req.replaceExisting !== undefined) {
      params.append('replace_existing', String(req.replaceExisting));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.role === undefined
        ? 'null'
        : marshalRequest(req.role, marshalRoleSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates a new Postgres role in the branch. */
  async createRole(
    req: CreateRoleRequest,
    options?: CallOptions
  ): Promise<CreateRoleOperation> {
    const op = await this.createRoleBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateRoleOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Creates a snapshot, an immutable point-in-time copy of a branch's data, within the project.
   * Returns a long-running operation. Poll it until done is true; its response holds the new
   * snapshot.
   */
  private async createSnapshotBase(
    req: CreateSnapshotRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/snapshots`;
    const params = new URLSearchParams();
    if (req.snapshotId !== undefined) {
      params.append('snapshot_id', req.snapshotId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.snapshot === undefined
        ? 'null'
        : marshalRequest(req.snapshot, marshalSnapshotSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a snapshot, an immutable point-in-time copy of a branch's data, within the project.
   * Returns a long-running operation. Poll it until done is true; its response holds the new
   * snapshot.
   */
  async createSnapshot(
    req: CreateSnapshotRequest,
    options?: CallOptions
  ): Promise<CreateSnapshotOperation> {
    const op = await this.createSnapshotBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateSnapshotOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Create a Synced Table. Creates the synced table in Unity Catalog and the Postgres table on the
   * branch, and starts the pipeline that loads the initial data from the source table.
   */
  private async createSyncedTableBase(
    req: CreateSyncedTableRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/synced_tables`;
    const params = new URLSearchParams();
    if (req.syncedTableId !== undefined) {
      params.append('synced_table_id', req.syncedTableId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.syncedTable === undefined
        ? 'null'
        : marshalRequest(req.syncedTable, marshalSyncedTableSchema);
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Create a Synced Table. Creates the synced table in Unity Catalog and the Postgres table on the
   * branch, and starts the pipeline that loads the initial data from the source table.
   */
  async createSyncedTable(
    req: CreateSyncedTableRequest,
    options?: CallOptions
  ): Promise<CreateSyncedTableOperation> {
    const op = await this.createSyncedTableBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateSyncedTableOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Deletes the specified database branch. */
  private async deleteBranchBase(
    req: DeleteBranchRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    const params = new URLSearchParams();
    if (req.purge !== undefined) {
      params.append('purge', String(req.purge));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes the specified database branch. */
  async deleteBranch(
    req: DeleteBranchRequest,
    options?: CallOptions
  ): Promise<DeleteBranchOperation> {
    const op = await this.deleteBranchBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteBranchOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Deletes the catalog from Unity Catalog. The Postgres database and its tables remain in the
   * branch, and the database can be registered again afterwards. Returns a long-running operation.
   * Poll it until done is true.
   */
  private async deleteCatalogBase(
    req: DeleteCatalogRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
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

  /**
   * Deletes the catalog from Unity Catalog. The Postgres database and its tables remain in the
   * branch, and the database can be registered again afterwards. Returns a long-running operation.
   * Poll it until done is true.
   */
  async deleteCatalog(
    req: DeleteCatalogRequest,
    options?: CallOptions
  ): Promise<DeleteCatalogOperation> {
    const op = await this.deleteCatalogBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteCatalogOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Delete a CDF configuration and stop materializing the change data feed. When
   * force=true, also drops the Delta tables in Unity Catalog. When force=false
   * (default), the existing tables are preserved at their last state. Returns
   * NOT_FOUND if the configuration does not exist. The returned operation is
   * already done.
   */
  private async deleteCdfConfigBase(
    req: DeleteCdfConfigRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    const params = new URLSearchParams();
    if (req.force !== undefined) {
      params.append('force', String(req.force));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Delete a CDF configuration and stop materializing the change data feed. When
   * force=true, also drops the Delta tables in Unity Catalog. When force=false
   * (default), the existing tables are preserved at their last state. Returns
   * NOT_FOUND if the configuration does not exist. The returned operation is
   * already done.
   */
  async deleteCdfConfig(
    req: DeleteCdfConfigRequest,
    options?: CallOptions
  ): Promise<DeleteCdfConfigOperation> {
    const op = await this.deleteCdfConfigBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteCdfConfigOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Disable Data API for a database. */
  private async deleteDataApiBase(
    req: DeleteDataApiRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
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

  /** Disable Data API for a database. */
  async deleteDataApi(
    req: DeleteDataApiRequest,
    options?: CallOptions
  ): Promise<DeleteDataApiOperation> {
    const op = await this.deleteDataApiBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteDataApiOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Deletes the specified Postgres database. */
  private async deleteDatabaseBase(
    req: DeleteDatabaseRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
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

  /** Deletes the specified Postgres database. */
  async deleteDatabase(
    req: DeleteDatabaseRequest,
    options?: CallOptions
  ): Promise<DeleteDatabaseOperation> {
    const op = await this.deleteDatabaseBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteDatabaseOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Deletes the specified compute endpoint. Deletion is permanent. Only read-only endpoints can be
   * deleted this way, because a branch's read-write endpoint is deleted together with the branch. To stop
   * the compute costs of a read-write endpoint without deleting the branch, set `spec.disabled` to true.
   */
  private async deleteEndpointBase(
    req: DeleteEndpointRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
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

  /**
   * Deletes the specified compute endpoint. Deletion is permanent. Only read-only endpoints can be
   * deleted this way, because a branch's read-write endpoint is deleted together with the branch. To stop
   * the compute costs of a read-write endpoint without deleting the branch, set `spec.disabled` to true.
   */
  async deleteEndpoint(
    req: DeleteEndpointRequest,
    options?: CallOptions
  ): Promise<DeleteEndpointOperation> {
    const op = await this.deleteEndpointBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteEndpointOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Soft-deletes a migration. */
  private async deleteMigrationBase(
    req: DeleteMigrationRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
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

  /** Soft-deletes a migration. */
  async deleteMigration(
    req: DeleteMigrationRequest,
    options?: CallOptions
  ): Promise<DeleteMigrationOperation> {
    const op = await this.deleteMigrationBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteMigrationOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Deletes the specified database project. By default the project is soft-deleted and can be restored with
   * Undelete during its retention period; set `purge` to delete it permanently.
   */
  private async deleteProjectBase(
    req: DeleteProjectRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.purge !== undefined) {
      params.append('purge', String(req.purge));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Deletes the specified database project. By default the project is soft-deleted and can be restored with
   * Undelete during its retention period; set `purge` to delete it permanently.
   */
  async deleteProject(
    req: DeleteProjectRequest,
    options?: CallOptions
  ): Promise<DeleteProjectOperation> {
    const op = await this.deleteProjectBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteProjectOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Deletes the specified Postgres role. */
  private async deleteRoleBase(
    req: DeleteRoleRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    const params = new URLSearchParams();
    if (req.reassignOwnedTo !== undefined) {
      params.append('reassign_owned_to', req.reassignOwnedTo);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: Operation | undefined;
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
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes the specified Postgres role. */
  async deleteRole(
    req: DeleteRoleRequest,
    options?: CallOptions
  ): Promise<DeleteRoleOperation> {
    const op = await this.deleteRoleBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteRoleOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Deletes the specified snapshot. A deleted snapshot cannot be recovered. Returns a long-running
   * operation. Poll it until done is true.
   */
  private async deleteSnapshotBase(
    req: DeleteSnapshotRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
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

  /**
   * Deletes the specified snapshot. A deleted snapshot cannot be recovered. Returns a long-running
   * operation. Poll it until done is true.
   */
  async deleteSnapshot(
    req: DeleteSnapshotRequest,
    options?: CallOptions
  ): Promise<DeleteSnapshotOperation> {
    const op = await this.deleteSnapshotBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteSnapshotOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Delete a Synced Table. Drops the Postgres table, removes the synced table from its pipeline, and
   * deletes it from Unity Catalog. The pipeline itself is deleted when no other synced table uses it.
   */
  private async deleteSyncedTableBase(
    req: DeleteSyncedTableRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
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

  /**
   * Delete a Synced Table. Drops the Postgres table, removes the synced table from its pipeline, and
   * deletes it from Unity Catalog. The pipeline itself is deleted when no other synced table uses it.
   */
  async deleteSyncedTable(
    req: DeleteSyncedTableRequest,
    options?: CallOptions
  ): Promise<DeleteSyncedTableOperation> {
    const op = await this.deleteSyncedTableBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteSyncedTableOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Generates a short-lived OAuth token for connecting to a Postgres endpoint. Use the token as the
   * password and the caller's Databricks identity as the user name. The identity must have a
   * corresponding Postgres role. When the request sets no expiration, the token expires after one
   * hour. For connection steps, see
   * https://docs.databricks.com/aws/en/oltp/projects/authentication.
   */
  async generateDatabaseCredential(
    req: GenerateDatabaseCredentialRequest,
    options?: CallOptions
  ): Promise<DatabaseCredential> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/credentials`;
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

  /** Gets a migration assessment run. */
  async getAssessment(
    req: GetAssessmentRequest,
    options?: CallOptions
  ): Promise<Assessment> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: Assessment | undefined;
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
      resp = parseResponse(respBody, unmarshalAssessmentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Retrieves information about the specified database branch. */
  async getBranch(
    req: GetBranchRequest,
    options?: CallOptions
  ): Promise<Branch> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: Branch | undefined;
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
      resp = parseResponse(respBody, unmarshalBranchSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets the catalog with the given name. The status reports the Postgres database, project and
   * branch that the catalog registers.
   */
  async getCatalog(
    req: GetCatalogRequest,
    options?: CallOptions
  ): Promise<Catalog> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: Catalog | undefined;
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
      resp = parseResponse(respBody, unmarshalCatalogSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get a single Lakebase CDF configuration, including the source Postgres
   * schema and target Unity Catalog schema. Returns NOT_FOUND if the
   * configuration does not exist.
   */
  async getCdfConfig(
    req: GetCdfConfigRequest,
    options?: CallOptions
  ): Promise<CdfConfig> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: CdfConfig | undefined;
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
      resp = parseResponse(respBody, unmarshalCdfConfigSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get the CDF status of a single table within a Lakebase CDF configuration,
   * including its current state and the last committed position in the feed.
   * Returns RESOURCE_DOES_NOT_EXIST if the table is not currently replicated
   * under the configuration.
   */
  async getCdfStatus(
    req: GetCdfStatusRequest,
    options?: CallOptions
  ): Promise<CdfStatus> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: CdfStatus | undefined;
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
      resp = parseResponse(respBody, unmarshalCdfStatusSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Get Data API configuration for a database. */
  async getDataApi(
    req: GetDataApiRequest,
    options?: CallOptions
  ): Promise<DataApi> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: DataApi | undefined;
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
      resp = parseResponse(respBody, unmarshalDataApiSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Retrieves information about the specified Postgres database. */
  async getDatabase(
    req: GetDatabaseRequest,
    options?: CallOptions
  ): Promise<Database> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: Database | undefined;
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
      resp = parseResponse(respBody, unmarshalDatabaseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Retrieves information about the specified compute endpoint, including its connection details and operational state. */
  async getEndpoint(
    req: GetEndpointRequest,
    options?: CallOptions
  ): Promise<Endpoint> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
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

  /** Gets a migration. */
  async getMigration(
    req: GetMigrationRequest,
    options?: CallOptions
  ): Promise<Migration> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: Migration | undefined;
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
      resp = parseResponse(respBody, unmarshalMigrationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Retrieves the status of a long-running operation. Methods that create, update or delete
   * Postgres resources, such as projects, branches and endpoints, return an operation. Pass the full
   * operation name that such a call returned. While the operation runs, done is false. When it
   * finishes, done is true and either response holds the result of the method or error explains why
   * the operation failed or was cancelled.
   */
  private async getOperation(
    req: GetOperationRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name ?? '')}`;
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

  /** Retrieves information about the specified database project. */
  async getProject(
    req: GetProjectRequest,
    options?: CallOptions
  ): Promise<Project> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name ?? '')}`;
    let resp: Project | undefined;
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
      resp = parseResponse(respBody, unmarshalProjectSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Retrieves information about the specified Postgres role, including its authentication method and permissions. */
  async getRole(req: GetRoleRequest, options?: CallOptions): Promise<Role> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: Role | undefined;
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
      resp = parseResponse(respBody, unmarshalRoleSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Retrieves information about the specified snapshot. */
  async getSnapshot(
    req: GetSnapshotRequest,
    options?: CallOptions
  ): Promise<Snapshot> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: Snapshot | undefined;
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
      resp = parseResponse(respBody, unmarshalSnapshotSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Retrieves the snapshot schedule for a branch. A branch with no configured
   * schedule returns an empty schedule (not NOT_FOUND). Snapshots that the
   * schedule takes are returned by List Snapshots along with the project's other
   * snapshots.
   */
  async getSnapshotSchedule(
    req: GetSnapshotScheduleRequest,
    options?: CallOptions
  ): Promise<SnapshotSchedule> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: SnapshotSchedule | undefined;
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
      resp = parseResponse(respBody, unmarshalSnapshotScheduleSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Get a Synced Table. */
  async getSyncedTable(
    req: GetSyncedTableRequest,
    options?: CallOptions
  ): Promise<SyncedTable> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}`;
    let resp: SyncedTable | undefined;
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
      resp = parseResponse(respBody, unmarshalSyncedTableSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Lists assessment runs for a migration. */
  async listAssessments(
    req: ListAssessmentsRequest,
    options?: CallOptions
  ): Promise<ListAssessmentsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/assessments`;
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
    let resp: ListAssessmentsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListAssessmentsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listAssessmentsIter(
    req: ListAssessmentsRequest,
    options?: CallOptions
  ): AsyncGenerator<Assessment> {
    const pageReq: ListAssessmentsRequest = {...req};
    for (;;) {
      const resp = await this.listAssessments(pageReq, options);
      for (const item of resp.assessments ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Returns a paginated list of database branches in the project. */
  async listBranches(
    req: ListBranchesRequest,
    options?: CallOptions
  ): Promise<ListBranchesResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/branches`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.showDeleted !== undefined) {
      params.append('show_deleted', String(req.showDeleted));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListBranchesResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListBranchesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listBranchesIter(
    req: ListBranchesRequest,
    options?: CallOptions
  ): AsyncGenerator<Branch> {
    const pageReq: ListBranchesRequest = {...req};
    for (;;) {
      const resp = await this.listBranches(pageReq, options);
      for (const item of resp.branches ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * List all CDF configurations for a Lakebase database. Each configuration maps
   * a Postgres schema to a Unity Catalog schema where the change data feed is
   * materialized.
   */
  async listCdfConfigs(
    req: ListCdfConfigsRequest,
    options?: CallOptions
  ): Promise<ListCdfConfigsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/cdf-configs`;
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
    let resp: ListCdfConfigsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListCdfConfigsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listCdfConfigsIter(
    req: ListCdfConfigsRequest,
    options?: CallOptions
  ): AsyncGenerator<CdfConfig> {
    const pageReq: ListCdfConfigsRequest = {...req};
    for (;;) {
      const resp = await this.listCdfConfigs(pageReq, options);
      for (const item of resp.cdfConfigs ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * List the per-table CDF statuses within a Lakebase CDF configuration. Each
   * status shows whether a table's change data feed is snapshotting, streaming,
   * or skipped.
   */
  async listCdfStatuses(
    req: ListCdfStatusesRequest,
    options?: CallOptions
  ): Promise<ListCdfStatusesResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/cdf-statuses`;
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
    let resp: ListCdfStatusesResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListCdfStatusesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listCdfStatusesIter(
    req: ListCdfStatusesRequest,
    options?: CallOptions
  ): AsyncGenerator<CdfStatus> {
    const pageReq: ListCdfStatusesRequest = {...req};
    for (;;) {
      const resp = await this.listCdfStatuses(pageReq, options);
      for (const item of resp.cdfStatuses ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Returns a list of Postgres databases in the branch. */
  async listDatabases(
    req: ListDatabasesRequest,
    options?: CallOptions
  ): Promise<ListDatabasesResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/databases`;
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
    let resp: ListDatabasesResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListDatabasesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listDatabasesIter(
    req: ListDatabasesRequest,
    options?: CallOptions
  ): AsyncGenerator<Database> {
    const pageReq: ListDatabasesRequest = {...req};
    for (;;) {
      const resp = await this.listDatabases(pageReq, options);
      for (const item of resp.databases ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Lists the compute endpoints in the branch, including its read-write endpoint and any read-only
   * endpoints.
   */
  async listEndpoints(
    req: ListEndpointsRequest,
    options?: CallOptions
  ): Promise<ListEndpointsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/endpoints`;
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
    let resp: ListEndpointsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListEndpointsResponseSchema);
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

  /** Lists migrations in the workspace. */
  async listMigrations(
    req: ListMigrationsRequest,
    options?: CallOptions
  ): Promise<ListMigrationsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/migrations`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.showDeleted !== undefined) {
      params.append('show_deleted', String(req.showDeleted));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListMigrationsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListMigrationsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listMigrationsIter(
    req: ListMigrationsRequest,
    options?: CallOptions
  ): AsyncGenerator<Migration> {
    const pageReq: ListMigrationsRequest = {...req};
    for (;;) {
      const resp = await this.listMigrations(pageReq, options);
      for (const item of resp.migrations ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Returns a paginated list of database projects in the workspace that the user has permission to access. */
  async listProjects(
    req: ListProjectsRequest,
    options?: CallOptions
  ): Promise<ListProjectsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/projects`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.showDeleted !== undefined) {
      params.append('show_deleted', String(req.showDeleted));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListProjectsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListProjectsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listProjectsIter(
    req: ListProjectsRequest,
    options?: CallOptions
  ): AsyncGenerator<Project> {
    const pageReq: ListProjectsRequest = {...req};
    for (;;) {
      const resp = await this.listProjects(pageReq, options);
      for (const item of resp.projects ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Returns a paginated list of Postgres roles in the branch. */
  async listRoles(
    req: ListRolesRequest,
    options?: CallOptions
  ): Promise<ListRolesResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/roles`;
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
    let resp: ListRolesResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListRolesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listRolesIter(
    req: ListRolesRequest,
    options?: CallOptions
  ): AsyncGenerator<Role> {
    const pageReq: ListRolesRequest = {...req};
    for (;;) {
      const resp = await this.listRoles(pageReq, options);
      for (const item of resp.roles ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Returns a paginated list of snapshots in the project. */
  async listSnapshots(
    req: ListSnapshotsRequest,
    options?: CallOptions
  ): Promise<ListSnapshotsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.parent)}/snapshots`;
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
    let resp: ListSnapshotsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListSnapshotsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listSnapshotsIter(
    req: ListSnapshotsRequest,
    options?: CallOptions
  ): AsyncGenerator<Snapshot> {
    const pageReq: ListSnapshotsRequest = {...req};
    for (;;) {
      const resp = await this.listSnapshots(pageReq, options);
      for (const item of resp.snapshots ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Reveals the current password for a password-authenticated Postgres role. */
  async revealRolePassword(
    req: RevealRolePasswordRequest,
    options?: CallOptions
  ): Promise<RevealRolePasswordResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}/password`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalRevealRolePasswordRequestSchema
    );
    let resp: RevealRolePasswordResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalRevealRolePasswordResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Starts the assessed migration named in the request, moving it from READY_TO_START into
   * execution. Its first phase, SCHEMA_LOAD, creates the target databases, roles, and schema on the
   * migration's target Lakebase branch without copying any table data, ahead of INITIAL_DATA_LOAD.
   */
  private async startMigrationBase(
    req: StartMigrationRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}/start`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalStartMigrationRequestSchema
    );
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

  /**
   * Starts the assessed migration named in the request, moving it from READY_TO_START into
   * execution. Its first phase, SCHEMA_LOAD, creates the target databases, roles, and schema on the
   * migration's target Lakebase branch without copying any table data, ahead of INITIAL_DATA_LOAD.
   */
  async startMigration(
    req: StartMigrationRequest,
    options?: CallOptions
  ): Promise<StartMigrationOperation> {
    const op = await this.startMigrationBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new StartMigrationOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Undeletes the specified database branch. */
  private async undeleteBranchBase(
    req: UndeleteBranchRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}/undelete`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalUndeleteBranchRequestSchema
    );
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

  /** Undeletes the specified database branch. */
  async undeleteBranch(
    req: UndeleteBranchRequest,
    options?: CallOptions
  ): Promise<UndeleteBranchOperation> {
    const op = await this.undeleteBranchBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UndeleteBranchOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Restores a soft-deleted migration before it is permanently purged. */
  private async undeleteMigrationBase(
    req: UndeleteMigrationRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}/undelete`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalUndeleteMigrationRequestSchema
    );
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

  /** Restores a soft-deleted migration before it is permanently purged. */
  async undeleteMigration(
    req: UndeleteMigrationRequest,
    options?: CallOptions
  ): Promise<UndeleteMigrationOperation> {
    const op = await this.undeleteMigrationBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UndeleteMigrationOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Restores a soft-deleted project together with its branches and their data, compute endpoints, Postgres
   * databases and roles, project settings, and permissions. A project can be restored until its `purge_time`;
   * after that it is permanently deleted and cannot be recovered.
   */
  private async undeleteProjectBase(
    req: UndeleteProjectRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.name)}/undelete`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalUndeleteProjectRequestSchema
    );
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

  /**
   * Restores a soft-deleted project together with its branches and their data, compute endpoints, Postgres
   * databases and roles, project settings, and permissions. A project can be restored until its `purge_time`;
   * after that it is permanently deleted and cannot be recovered.
   */
  async undeleteProject(
    req: UndeleteProjectRequest,
    options?: CallOptions
  ): Promise<UndeleteProjectOperation> {
    const op = await this.undeleteProjectBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UndeleteProjectOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Updates the specified database branch. You can set this branch as the project's default branch, or protect/unprotect it. */
  private async updateBranchBase(
    req: UpdateBranchRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.branch?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.branch === undefined
        ? 'null'
        : marshalRequest(req.branch, marshalBranchSchema);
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

  /** Updates the specified database branch. You can set this branch as the project's default branch, or protect/unprotect it. */
  async updateBranch(
    req: UpdateBranchRequest,
    options?: CallOptions
  ): Promise<UpdateBranchOperation> {
    const op = await this.updateBranchBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UpdateBranchOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Update Data API configuration for a database. */
  private async updateDataApiBase(
    req: UpdateDataApiRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.dataApi?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.dataApi === undefined
        ? 'null'
        : marshalRequest(req.dataApi, marshalDataApiSchema);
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

  /** Update Data API configuration for a database. */
  async updateDataApi(
    req: UpdateDataApiRequest,
    options?: CallOptions
  ): Promise<UpdateDataApiOperation> {
    const op = await this.updateDataApiBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UpdateDataApiOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Updates the specified Postgres database. Only the fields named in `update_mask` change. */
  private async updateDatabaseBase(
    req: UpdateDatabaseRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.database?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.database === undefined
        ? 'null'
        : marshalRequest(req.database, marshalDatabaseSchema);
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

  /** Updates the specified Postgres database. Only the fields named in `update_mask` change. */
  async updateDatabase(
    req: UpdateDatabaseRequest,
    options?: CallOptions
  ): Promise<UpdateDatabaseOperation> {
    const op = await this.updateDatabaseBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UpdateDatabaseOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Updates the configuration of the specified compute endpoint. Only the `spec` fields named in
   * `update_mask` change, and `spec.endpoint_type` cannot be changed. The endpoint keeps its hostnames
   * across updates, so existing connection strings stay valid.
   */
  private async updateEndpointBase(
    req: UpdateEndpointRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.endpoint?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.endpoint === undefined
        ? 'null'
        : marshalRequest(req.endpoint, marshalEndpointSchema);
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
   * Updates the configuration of the specified compute endpoint. Only the `spec` fields named in
   * `update_mask` change, and `spec.endpoint_type` cannot be changed. The endpoint keeps its hostnames
   * across updates, so existing connection strings stay valid.
   */
  async updateEndpoint(
    req: UpdateEndpointRequest,
    options?: CallOptions
  ): Promise<UpdateEndpointOperation> {
    const op = await this.updateEndpointBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UpdateEndpointOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Updates user-owned migration configuration. */
  private async updateMigrationBase(
    req: UpdateMigrationRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.migration?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.migration === undefined
        ? 'null'
        : marshalRequest(req.migration, marshalMigrationSchema);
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

  /** Updates user-owned migration configuration. */
  async updateMigration(
    req: UpdateMigrationRequest,
    options?: CallOptions
  ): Promise<UpdateMigrationOperation> {
    const op = await this.updateMigrationBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UpdateMigrationOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Updates the configuration of the specified database project. Only the fields named in `update_mask` change. */
  private async updateProjectBase(
    req: UpdateProjectRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.project?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.project === undefined
        ? 'null'
        : marshalRequest(req.project, marshalProjectSchema);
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

  /** Updates the configuration of the specified database project. Only the fields named in `update_mask` change. */
  async updateProject(
    req: UpdateProjectRequest,
    options?: CallOptions
  ): Promise<UpdateProjectOperation> {
    const op = await this.updateProjectBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UpdateProjectOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Updates the mutable fields of a Postgres role for a branch.
   *
   * The fields `spec.identity_type`, `spec.auth_method`, and
   * `spec.postgres_role` are fixed when the role is created. UpdateRole
   * ignores values supplied for these fields in the request body and
   * retains their existing values. Explicitly naming one of these fields
   * in `update_mask` returns an INVALID_PARAMETER_VALUE error.
   */
  private async updateRoleBase(
    req: UpdateRoleRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.role?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.role === undefined
        ? 'null'
        : marshalRequest(req.role, marshalRoleSchema);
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
   * Updates the mutable fields of a Postgres role for a branch.
   *
   * The fields `spec.identity_type`, `spec.auth_method`, and
   * `spec.postgres_role` are fixed when the role is created. UpdateRole
   * ignores values supplied for these fields in the request body and
   * retains their existing values. Explicitly naming one of these fields
   * in `update_mask` returns an INVALID_PARAMETER_VALUE error.
   */
  async updateRole(
    req: UpdateRoleRequest,
    options?: CallOptions
  ): Promise<UpdateRoleOperation> {
    const op = await this.updateRoleBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UpdateRoleOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Sets the snapshot schedule for a branch. The `schedule` field is replaced
   * wholesale; an empty schedule disables automatic snapshots. The caller needs
   * CAN_MANAGE permission on the project.
   */
  private async updateSnapshotScheduleBase(
    req: UpdateSnapshotScheduleRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.snapshotSchedule?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.snapshotSchedule === undefined
        ? 'null'
        : marshalRequest(req.snapshotSchedule, marshalSnapshotScheduleSchema);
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
   * Sets the snapshot schedule for a branch. The `schedule` field is replaced
   * wholesale; an empty schedule disables automatic snapshots. The caller needs
   * CAN_MANAGE permission on the project.
   */
  async updateSnapshotSchedule(
    req: UpdateSnapshotScheduleRequest,
    options?: CallOptions
  ): Promise<UpdateSnapshotScheduleOperation> {
    const op = await this.updateSnapshotScheduleBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UpdateSnapshotScheduleOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Update a Synced Table. */
  private async updateSyncedTableBase(
    req: UpdateSyncedTableRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/postgres/${encodePathVariable(req.syncedTable?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.syncedTable === undefined
        ? 'null'
        : marshalRequest(req.syncedTable, marshalSyncedTableSchema);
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

  /** Update a Synced Table. */
  async updateSyncedTable(
    req: UpdateSyncedTableRequest,
    options?: CallOptions
  ): Promise<UpdateSyncedTableOperation> {
    const op = await this.updateSyncedTableBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UpdateSyncedTableOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }
}

export class AcknowledgeAssessmentWarningsOperation {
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
  metadata(): Promise<MigrationOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalMigrationOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(
    options?: LroOptions
  ): Promise<AcknowledgeAssessmentWarningsResponse> {
    let result: AcknowledgeAssessmentWarningsResponse | undefined;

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

      result = z
        .lazy(() => unmarshalAcknowledgeAssessmentWarningsResponseSchema)
        .parse(op.result.response);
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

export class AssessMigrationOperation {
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
  metadata(): Promise<MigrationOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalMigrationOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<AssessMigrationResponse> {
    let result: AssessMigrationResponse | undefined;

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

      result = z
        .lazy(() => unmarshalAssessMigrationResponseSchema)
        .parse(op.result.response);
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

export class CreateBranchOperation {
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
  metadata(): Promise<BranchOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalBranchOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Branch> {
    let result: Branch | undefined;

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

      result = z.lazy(() => unmarshalBranchSchema).parse(op.result.response);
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

export class CreateCatalogOperation {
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
  metadata(): Promise<CatalogOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalCatalogOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Catalog> {
    let result: Catalog | undefined;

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

      result = z.lazy(() => unmarshalCatalogSchema).parse(op.result.response);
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

export class CreateCdfConfigOperation {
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
  metadata(): Promise<CdfConfigOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalCdfConfigOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<CdfConfig> {
    let result: CdfConfig | undefined;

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

      result = z.lazy(() => unmarshalCdfConfigSchema).parse(op.result.response);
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

export class CreateDataApiOperation {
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
  metadata(): Promise<DataApiOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalDataApiOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<DataApi> {
    let result: DataApi | undefined;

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

      result = z.lazy(() => unmarshalDataApiSchema).parse(op.result.response);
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

export class CreateDatabaseOperation {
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
  metadata(): Promise<DatabaseOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalDatabaseOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Database> {
    let result: Database | undefined;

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

      result = z.lazy(() => unmarshalDatabaseSchema).parse(op.result.response);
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

export class CreateEndpointOperation {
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
  metadata(): Promise<EndpointOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalEndpointOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Endpoint> {
    let result: Endpoint | undefined;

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

      result = z.lazy(() => unmarshalEndpointSchema).parse(op.result.response);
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

export class CreateMigrationOperation {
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
  metadata(): Promise<MigrationOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalMigrationOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Migration> {
    let result: Migration | undefined;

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

      result = z.lazy(() => unmarshalMigrationSchema).parse(op.result.response);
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

export class CreateProjectOperation {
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
  metadata(): Promise<ProjectOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalProjectOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Project> {
    let result: Project | undefined;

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

      result = z.lazy(() => unmarshalProjectSchema).parse(op.result.response);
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

export class CreateRoleOperation {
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
  metadata(): Promise<RoleOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalRoleOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Role> {
    let result: Role | undefined;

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

      result = z.lazy(() => unmarshalRoleSchema).parse(op.result.response);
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

export class CreateSnapshotOperation {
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
  metadata(): Promise<SnapshotOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalSnapshotOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Snapshot> {
    let result: Snapshot | undefined;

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

      result = z.lazy(() => unmarshalSnapshotSchema).parse(op.result.response);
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

export class CreateSyncedTableOperation {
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
  metadata(): Promise<SyncedTableOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalSyncedTableOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<SyncedTable> {
    let result: SyncedTable | undefined;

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

      result = z
        .lazy(() => unmarshalSyncedTableSchema)
        .parse(op.result.response);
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

export class DeleteBranchOperation {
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
  metadata(): Promise<BranchOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalBranchOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class DeleteCatalogOperation {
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
  metadata(): Promise<CatalogOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalCatalogOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class DeleteCdfConfigOperation {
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
  metadata(): Promise<CdfConfigOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalCdfConfigOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class DeleteDataApiOperation {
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
  metadata(): Promise<DataApiOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalDataApiOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class DeleteDatabaseOperation {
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
  metadata(): Promise<DatabaseOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalDatabaseOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class DeleteEndpointOperation {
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
  metadata(): Promise<EndpointOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalEndpointOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class DeleteMigrationOperation {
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
  metadata(): Promise<MigrationOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalMigrationOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Migration> {
    let result: Migration | undefined;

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

      result = z.lazy(() => unmarshalMigrationSchema).parse(op.result.response);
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

export class DeleteProjectOperation {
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
  metadata(): Promise<ProjectOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalProjectOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class DeleteRoleOperation {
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
  metadata(): Promise<RoleOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalRoleOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class DeleteSnapshotOperation {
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
  metadata(): Promise<SnapshotOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalSnapshotOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class DeleteSyncedTableOperation {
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
  metadata(): Promise<SyncedTableOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalSyncedTableOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class StartMigrationOperation {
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
  metadata(): Promise<MigrationOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalMigrationOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<StartMigrationResponse> {
    let result: StartMigrationResponse | undefined;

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

      result = z
        .lazy(() => unmarshalStartMigrationResponseSchema)
        .parse(op.result.response);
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

export class UndeleteBranchOperation {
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
  metadata(): Promise<BranchOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalBranchOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class UndeleteMigrationOperation {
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
  metadata(): Promise<MigrationOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalMigrationOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<UndeleteMigrationResponse> {
    let result: UndeleteMigrationResponse | undefined;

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

      result = z
        .lazy(() => unmarshalUndeleteMigrationResponseSchema)
        .parse(op.result.response);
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

export class UndeleteProjectOperation {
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
  metadata(): Promise<ProjectOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalProjectOperationMetadataSchema)
        .parse(this.operation.metadata)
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

export class UpdateBranchOperation {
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
  metadata(): Promise<BranchOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalBranchOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Branch> {
    let result: Branch | undefined;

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

      result = z.lazy(() => unmarshalBranchSchema).parse(op.result.response);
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

export class UpdateDataApiOperation {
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
  metadata(): Promise<DataApiOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalDataApiOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<DataApi> {
    let result: DataApi | undefined;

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

      result = z.lazy(() => unmarshalDataApiSchema).parse(op.result.response);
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

export class UpdateDatabaseOperation {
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
  metadata(): Promise<DatabaseOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalDatabaseOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Database> {
    let result: Database | undefined;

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

      result = z.lazy(() => unmarshalDatabaseSchema).parse(op.result.response);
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

export class UpdateEndpointOperation {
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
  metadata(): Promise<EndpointOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalEndpointOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Endpoint> {
    let result: Endpoint | undefined;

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

      result = z.lazy(() => unmarshalEndpointSchema).parse(op.result.response);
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

export class UpdateMigrationOperation {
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
  metadata(): Promise<MigrationOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalMigrationOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Migration> {
    let result: Migration | undefined;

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

      result = z.lazy(() => unmarshalMigrationSchema).parse(op.result.response);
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

export class UpdateProjectOperation {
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
  metadata(): Promise<ProjectOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalProjectOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Project> {
    let result: Project | undefined;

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

      result = z.lazy(() => unmarshalProjectSchema).parse(op.result.response);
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

export class UpdateRoleOperation {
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
  metadata(): Promise<RoleOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalRoleOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<Role> {
    let result: Role | undefined;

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

      result = z.lazy(() => unmarshalRoleSchema).parse(op.result.response);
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

export class UpdateSnapshotScheduleOperation {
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
  metadata(): Promise<SnapshotScheduleOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalSnapshotScheduleOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<SnapshotSchedule> {
    let result: SnapshotSchedule | undefined;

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

      result = z
        .lazy(() => unmarshalSnapshotScheduleSchema)
        .parse(op.result.response);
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

export class UpdateSyncedTableOperation {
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
  metadata(): Promise<SyncedTableOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalSyncedTableOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<SyncedTable> {
    let result: SyncedTable | undefined;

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

      result = z
        .lazy(() => unmarshalSyncedTableSchema)
        .parse(op.result.response);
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
