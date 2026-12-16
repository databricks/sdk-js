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
  flattenQueryParams,
} from './utils';
import pkgJson from '../../package.json' with {type: 'json'};
import type {
  BudgetPolicy,
  CreateBudgetPolicyRequest,
  DeleteBudgetPolicyRequest,
  GetBudgetPolicyRequest,
  ListBudgetPoliciesRequest,
  ListBudgetPoliciesResponse,
  UpdateBudgetPolicyRequest,
} from './model';
import {
  marshalBudgetPolicySchema,
  marshalCreateBudgetPolicyRequestSchema,
  marshalFilterSchema,
  marshalLimitConfigSchema,
  marshalSortSpecSchema,
  unmarshalBudgetPolicySchema,
  unmarshalListBudgetPoliciesResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class BudgetPolicyClient {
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

  /** Creates a new usage policy. The creator is granted the manager role on the new policy. */
  async createBudgetPolicy(
    req: CreateBudgetPolicyRequest,
    options?: CallOptions
  ): Promise<BudgetPolicy> {
    if (req.requestId === undefined) {
      req = {...req, requestId: crypto.randomUUID()};
    }
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/budget-policies`;
    const body = marshalRequest(
      {...req, accountId: undefined},
      marshalCreateBudgetPolicyRequestSchema
    );
    let resp: BudgetPolicy | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalBudgetPolicySchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a usage policy. */
  async deleteBudgetPolicy(
    req: DeleteBudgetPolicyRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.policyId === undefined) {
      throw new Error('path parameter "policy_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/budget-policies/${encodePathVariable(req.policyId)}`;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Retrieves a usage policy by its ID. */
  async getBudgetPolicy(
    req: GetBudgetPolicyRequest,
    options?: CallOptions
  ): Promise<BudgetPolicy> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.policyId === undefined) {
      throw new Error('path parameter "policy_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/budget-policies/${encodePathVariable(req.policyId)}`;
    let resp: BudgetPolicy | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalBudgetPolicySchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Lists the usage policies that the caller has permission to view. Policies are sorted by name
   * in ascending order unless `sort_spec` requests a different order.
   */
  async listBudgetPolicies(
    req: ListBudgetPoliciesRequest,
    options?: CallOptions
  ): Promise<ListBudgetPoliciesResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/budget-policies`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.filterBy !== undefined) {
      flattenQueryParams(
        'filter_by',
        marshalFilterSchema.parse(req.filterBy),
        params
      );
    }
    if (req.sortSpec !== undefined) {
      flattenQueryParams(
        'sort_spec',
        marshalSortSpecSchema.parse(req.sortSpec),
        params
      );
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListBudgetPoliciesResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalListBudgetPoliciesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listBudgetPoliciesIter(
    req: ListBudgetPoliciesRequest,
    options?: CallOptions
  ): AsyncGenerator<BudgetPolicy> {
    const pageReq: ListBudgetPoliciesRequest = {...req};
    for (;;) {
      const resp = await this.listBudgetPolicies(pageReq, options);
      for (const item of resp.policies ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Updates a usage policy. Changes apply only to serverless usage that starts after the update,
   * not to workloads that are already running.
   */
  async updateBudgetPolicy(
    req: UpdateBudgetPolicyRequest,
    options?: CallOptions
  ): Promise<BudgetPolicy> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.1/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/budget-policies/${encodePathVariable(req.policy?.policyId ?? '')}`;
    const params = new URLSearchParams();
    if (req.limitConfig !== undefined) {
      flattenQueryParams(
        'limit_config',
        marshalLimitConfigSchema.parse(req.limitConfig),
        params
      );
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.policy === undefined
        ? 'null'
        : marshalRequest(req.policy, marshalBudgetPolicySchema);
    let resp: BudgetPolicy | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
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
      resp = parseResponse(respBody, unmarshalBudgetPolicySchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
