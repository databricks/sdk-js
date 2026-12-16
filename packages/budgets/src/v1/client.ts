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
  BudgetConfiguration,
  BudgetSpendStatus,
  CreateBudgetConfigurationRequest,
  CreateBudgetConfigurationResponse,
  DeleteBudgetConfigurationRequest,
  DeleteBudgetConfigurationResponse,
  GetBudgetConfigurationRequest,
  GetBudgetConfigurationResponse,
  GetBudgetSpendStatusRequest,
  ListBudgetConfigurationsRequest,
  ListBudgetConfigurationsResponse,
  ListBudgetSpendStatusesRequest,
  ListBudgetSpendStatusesResponse,
  UpdateBudgetConfigurationRequest,
  UpdateBudgetConfigurationResponse,
} from './model';
import {
  marshalCreateBudgetConfigurationRequestSchema,
  marshalUpdateBudgetConfigurationRequestSchema,
  unmarshalBudgetSpendStatusSchema,
  unmarshalCreateBudgetConfigurationResponseSchema,
  unmarshalDeleteBudgetConfigurationResponseSchema,
  unmarshalGetBudgetConfigurationResponseSchema,
  unmarshalListBudgetConfigurationsResponseSchema,
  unmarshalListBudgetSpendStatusesResponseSchema,
  unmarshalUpdateBudgetConfigurationResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class BudgetsClient {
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

  /** Create a new budget configuration for an account. For full details, see https://docs.databricks.com/en/admin/account-settings/budgets.html. */
  async createBudgetConfiguration(
    req: CreateBudgetConfigurationRequest,
    options?: CallOptions
  ): Promise<CreateBudgetConfigurationResponse> {
    if (req.budget?.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/accounts/${encodePathVariable(req.budget?.accountId ?? accountId ?? '')}/budgets`;
    const body = marshalRequest(
      {
        ...req,
        budget:
          req.budget === undefined
            ? undefined
            : {...req.budget, accountId: undefined},
      },
      marshalCreateBudgetConfigurationRequestSchema
    );
    let resp: CreateBudgetConfigurationResponse | undefined;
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
        unmarshalCreateBudgetConfigurationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a budget configuration for an account. Both account and budget configuration are specified by ID. This cannot be undone. */
  async deleteBudgetConfiguration(
    req: DeleteBudgetConfigurationRequest,
    options?: CallOptions
  ): Promise<DeleteBudgetConfigurationResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.budgetId === undefined) {
      throw new Error('path parameter "budget_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/budgets/${encodePathVariable(req.budgetId)}`;
    let resp: DeleteBudgetConfigurationResponse | undefined;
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
        unmarshalDeleteBudgetConfigurationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets a budget configuration for an account. Both account and budget configuration are specified by ID. */
  async getBudgetConfiguration(
    req: GetBudgetConfigurationRequest,
    options?: CallOptions
  ): Promise<GetBudgetConfigurationResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.budgetId === undefined) {
      throw new Error('path parameter "budget_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/budgets/${encodePathVariable(req.budgetId)}`;
    let resp: GetBudgetConfigurationResponse | undefined;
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
        unmarshalGetBudgetConfigurationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get the calling user's live spend against the blocking thresholds of a single Unity Gateway
   * budget. Any account user can call this for their own spend. Spend is reported in USD at list
   * price and is near-real-time, so it may differ slightly from billing data. Returns NOT_FOUND if
   * the budget doesn't exist or has no blocking thresholds.
   */
  async getBudgetSpendStatus(
    req: GetBudgetSpendStatusRequest,
    options?: CallOptions
  ): Promise<BudgetSpendStatus> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/${encodePathVariable(req.name)}`;
    let resp: BudgetSpendStatus | undefined;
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
      resp = parseResponse(respBody, unmarshalBudgetSpendStatusSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets all budgets associated with this account. */
  async listBudgetConfigurations(
    req: ListBudgetConfigurationsRequest,
    options?: CallOptions
  ): Promise<ListBudgetConfigurationsResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/budgets`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListBudgetConfigurationsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalListBudgetConfigurationsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listBudgetConfigurationsIter(
    req: ListBudgetConfigurationsRequest,
    options?: CallOptions
  ): AsyncGenerator<BudgetConfiguration> {
    const pageReq: ListBudgetConfigurationsRequest = {...req};
    for (;;) {
      const resp = await this.listBudgetConfigurations(pageReq, options);
      for (const item of resp.budgets ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * List the calling user's live spend against the blocking thresholds across the account's Unity
   * Gateway budgets. Any account user can call this for their own spend. Spend is reported in USD
   * at list price and is near-real-time, so it may differ slightly from billing data. By default,
   * returns every budget in the account that has a blocking threshold. Use `filter` to narrow
   * results by workspace.
   */
  async listBudgetSpendStatuses(
    req: ListBudgetSpendStatusesRequest,
    options?: CallOptions
  ): Promise<ListBudgetSpendStatusesResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/${encodePathVariable(req.parent)}/budget-spend-statuses`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListBudgetSpendStatusesResponse | undefined;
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
        unmarshalListBudgetSpendStatusesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Updates a budget configuration for an account. Both account and budget configuration are specified by ID. */
  async updateBudgetConfiguration(
    req: UpdateBudgetConfigurationRequest,
    options?: CallOptions
  ): Promise<UpdateBudgetConfigurationResponse> {
    if (req.budget?.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.budgetId === undefined) {
      throw new Error('path parameter "budget_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/accounts/${encodePathVariable(req.budget?.accountId ?? accountId ?? '')}/budgets/${encodePathVariable(req.budgetId)}`;
    const body = marshalRequest(
      {
        ...req,
        budget:
          req.budget === undefined
            ? undefined
            : {...req.budget, accountId: undefined},
        budgetId: undefined,
      },
      marshalUpdateBudgetConfigurationRequestSchema
    );
    let resp: UpdateBudgetConfigurationResponse | undefined;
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
        unmarshalUpdateBudgetConfigurationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
