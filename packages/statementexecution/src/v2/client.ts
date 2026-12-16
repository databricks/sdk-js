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
  CancelStatementRequest,
  CancelStatementResponse,
  ExecuteStatementRequest,
  GetResultDataRequest,
  GetStatementResultRequest,
  ResultData,
  StatementResponse,
} from './model';
import {
  marshalCancelStatementRequestSchema,
  marshalExecuteStatementRequestSchema,
  unmarshalCancelStatementResponseSchema,
  unmarshalResultDataSchema,
  unmarshalStatementResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class StatementExecutionClient {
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
   * Requests that an executing statement be canceled. Callers must poll for status to see the
   * terminal state. The cancel response is empty; receiving a response indicates successful receipt.
   */
  async cancelStatement(
    req: CancelStatementRequest,
    options?: CallOptions
  ): Promise<CancelStatementResponse> {
    if (req.warehouseId === undefined) {
      throw new Error('path parameter "warehouse_id" is required');
    }
    if (req.statementId === undefined) {
      throw new Error('path parameter "statement_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sql/warehouses/${encodePathVariable(req.warehouseId)}/statements/${encodePathVariable(req.statementId)}/cancel`;
    const body = marshalRequest(
      {...req, warehouseId: undefined, statementId: undefined},
      marshalCancelStatementRequestSchema
    );
    let resp: CancelStatementResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalCancelStatementResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Execute a SQL statement and optionally await its results for a specified time.
   *
   * **Use case: small result sets with INLINE + JSON_ARRAY**
   *
   * For flows that generate small and predictable result sets (<= 25 MiB), `INLINE` responses of `JSON_ARRAY` result
   * data are typically the simplest way to execute and fetch result data.
   *
   * **Use case: large result sets with EXTERNAL_LINKS**
   *
   * Using `EXTERNAL_LINKS` to fetch result data allows you to fetch large result sets efficiently.
   * The main differences from using `INLINE` disposition are that the result data is accessed
   * with short-lived cloud-storage URLs, and
   * that there are 3 supported formats: `JSON_ARRAY`, `ARROW_STREAM` and `CSV` compared to only `JSON_ARRAY` with
   * `INLINE`.
   *
   * **External-link URLs**
   *
   * External links point to data stored within your workspace's internal cloud storage. The URLs are valid for only a
   * short period, <= 15 minutes. Alongside each `external_link` is an expiration field indicating the time at which the URL
   * is no longer valid. In `EXTERNAL_LINKS` mode, chunks can be resolved and fetched multiple times and in parallel.
   *
   * ----
   *
   * ### **Warning: Databricks strongly recommends that you protect the URLs that are returned by the `EXTERNAL_LINKS` disposition.**
   *
   * When you use the `EXTERNAL_LINKS` disposition, a short-lived cloud-storage URL is generated to download the
   * results. The URL contains temporary access credentials, so protect it and do not set an `Authorization` header in
   * the download request.
   *
   *
   *
   *
   *
   * The `EXTERNAL_LINKS` disposition can be disabled upon request by creating a [support case](/resources/support.html).
   *
   * See also [Security best practices](/sql/admin/sql-execution-tutorial.html#security-best-practices).
   *
   * ----
   *
   * StatementResponse contains `statement_id` and `status`; other fields might be absent or present depending on
   * context. If the SQL warehouse fails to execute the provided statement, a 200 response is returned with
   * `status.state` set to `FAILED` (in contrast to a failure when accepting the request, which results in a non-200
   * response). Details of the error can be found at `status.error` in case of execution failures.
   */
  async executeStatement(
    req: ExecuteStatementRequest,
    options?: CallOptions
  ): Promise<StatementResponse> {
    if (req.warehouseId === undefined) {
      throw new Error('path parameter "warehouse_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sql/warehouses/${encodePathVariable(req.warehouseId)}/statements`;
    const body = marshalRequest(
      {...req, warehouseId: undefined},
      marshalExecuteStatementRequestSchema
    );
    let resp: StatementResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalStatementResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * After the statement execution has `SUCCEEDED`, this request can be used to fetch any chunk by
   * index. Whereas the first chunk with `chunk_index=0` is typically fetched with the execute or the
   * get-status request, this request can be used to fetch subsequent chunks. The response structure is
   * identical to the nested `result` element of those responses, and similarly includes the
   * `next_chunk_index` field for simple iteration through the result set. Depending on `disposition`,
   * the response returns chunks of data either inline, or as links.
   */
  async getResultData(
    req: GetResultDataRequest,
    options?: CallOptions
  ): Promise<ResultData> {
    if (req.warehouseId === undefined) {
      throw new Error('path parameter "warehouse_id" is required');
    }
    if (req.statementId === undefined) {
      throw new Error('path parameter "statement_id" is required');
    }
    if (req.chunkIndex === undefined) {
      throw new Error('path parameter "chunk_index" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sql/warehouses/${encodePathVariable(req.warehouseId)}/statements/${encodePathVariable(req.statementId)}/result/chunks/${String(req.chunkIndex)}`;
    let resp: ResultData | undefined;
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
      resp = parseResponse(respBody, unmarshalResultDataSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * This request can be used to poll for the statement's status. StatementResponse contains
   * `statement_id` and `status`; other fields might be absent or present depending on context.
   * When the `status.state` field is `SUCCEEDED` it will also return the result manifest and the
   * first chunk of the result data. When the statement is in the terminal states `CANCELED`,
   * `CLOSED` or `FAILED`, it returns HTTP 200 with the state set. After at least 12 hours in
   * a terminal state, the statement is removed from the warehouse and further calls will receive an
   * HTTP 404 response.
   *
   * **NOTE**
   * This call currently might take up to 5 seconds to get the latest status and result.
   */
  async getStatementResult(
    req: GetStatementResultRequest,
    options?: CallOptions
  ): Promise<StatementResponse> {
    if (req.warehouseId === undefined) {
      throw new Error('path parameter "warehouse_id" is required');
    }
    if (req.statementId === undefined) {
      throw new Error('path parameter "statement_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sql/warehouses/${encodePathVariable(req.warehouseId)}/statements/${encodePathVariable(req.statementId)}`;
    let resp: StatementResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalStatementResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
