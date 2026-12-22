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
  CreateZeroOpsAgentRequest,
  DeleteZeroOpsAgentRequest,
  GetZeroOpsAgentNotificationSubscriptionRequest,
  GetZeroOpsAgentRequest,
  ListZeroOpsAgentsRequest,
  ListZeroOpsAgentsResponse,
  UpdateZeroOpsAgentNotificationSubscriptionRequest,
  UpdateZeroOpsAgentRequest,
  ZeroOpsAgent,
  ZeroOpsAgentNotificationSubscription,
} from './model';
import {
  marshalZeroOpsAgentNotificationSubscriptionSchema,
  marshalZeroOpsAgentSchema,
  unmarshalListZeroOpsAgentsResponseSchema,
  unmarshalZeroOpsAgentNotificationSubscriptionSchema,
  unmarshalZeroOpsAgentSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class ZeroOpsClient {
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
   * Creates a ZeroOps Agent with the specified monitoring configuration.
   * The creator receives the `CAN_MANAGE` permission. New agents have no notifications
   * configured.
   *
   * To make creation idempotent, specify `zero_ops_agent_id` and reuse it on retries.
   * If an agent with that ID already exists, the request fails and leaves the agent
   * unchanged. If you omit the ID, a retry can create another agent.
   *
   * The agent must run as the caller or as a service principal on which the
   * caller has the `CAN_USE` permission.
   */
  async createZeroOpsAgent(
    req: CreateZeroOpsAgentRequest,
    options?: CallOptions
  ): Promise<ZeroOpsAgent> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/zero-ops/v1/agents`;
    const params = new URLSearchParams();
    if (req.zeroOpsAgentId !== undefined) {
      params.append('zero_ops_agent_id', req.zeroOpsAgentId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.zeroOpsAgent === undefined
        ? 'null'
        : marshalRequest(req.zeroOpsAgent, marshalZeroOpsAgentSchema);
    let resp: ZeroOpsAgent | undefined;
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
      resp = parseResponse(respBody, unmarshalZeroOpsAgentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Removes a ZeroOps Agent. Its insights will no longer be available.
   * Monitored assets are unaffected.
   *
   * The caller must have the `CAN_MANAGE` permission on the agent to call this API.
   */
  async deleteZeroOpsAgent(
    req: DeleteZeroOpsAgentRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/zero-ops/v1/${encodePathVariable(req.name)}`;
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
   * Retrieves details for a single ZeroOps Agent.
   * The caller must have the `CAN_VIEW` permission level or higher on the agent.
   */
  async getZeroOpsAgent(
    req: GetZeroOpsAgentRequest,
    options?: CallOptions
  ): Promise<ZeroOpsAgent> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/zero-ops/v1/${encodePathVariable(req.name)}`;
    let resp: ZeroOpsAgent | undefined;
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
      resp = parseResponse(respBody, unmarshalZeroOpsAgentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Retrieves the notification subscription of a ZeroOps Agent.
   * The caller must have the `CAN_VIEW` permission level or higher on the agent.
   */
  async getZeroOpsAgentNotificationSubscription(
    req: GetZeroOpsAgentNotificationSubscriptionRequest,
    options?: CallOptions
  ): Promise<ZeroOpsAgentNotificationSubscription> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/zero-ops/v1/${encodePathVariable(req.name)}`;
    let resp: ZeroOpsAgentNotificationSubscription | undefined;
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
        unmarshalZeroOpsAgentNotificationSubscriptionSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Lists ZeroOps Agents the caller can view (`CAN_VIEW` permission level or higher).
   * Result order may vary between listings. Following `next_page_token` through
   * all pages returns every agent that remains visible throughout the listing.
   */
  async listZeroOpsAgents(
    req: ListZeroOpsAgentsRequest,
    options?: CallOptions
  ): Promise<ListZeroOpsAgentsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/zero-ops/v1/agents`;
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
    let resp: ListZeroOpsAgentsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListZeroOpsAgentsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listZeroOpsAgentsIter(
    req: ListZeroOpsAgentsRequest,
    options?: CallOptions
  ): AsyncGenerator<ZeroOpsAgent> {
    const pageReq: ListZeroOpsAgentsRequest = {...req};
    for (;;) {
      const resp = await this.listZeroOpsAgents(pageReq, options);
      for (const item of resp.zeroOpsAgents ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Updates the configuration of a ZeroOps Agent.
   * Set `update_mask` to the fields to change, or `*` to replace all mutable
   * configuration. Changes are atomic.
   *
   * The caller must have the `CAN_MANAGE` permission on the agent. A request that
   * changes `run_as` must set it to the caller or to a service principal on which
   * the caller has the `CAN_USE` permission. Requests that update other fields, including
   * ones that resend the unchanged `run_as`, don't validate `run_as`, so any user
   * with the `CAN_MANAGE` permission on the agent can make them.
   */
  async updateZeroOpsAgent(
    req: UpdateZeroOpsAgentRequest,
    options?: CallOptions
  ): Promise<ZeroOpsAgent> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/zero-ops/v1/${encodePathVariable(req.zeroOpsAgent?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.zeroOpsAgent === undefined
        ? 'null'
        : marshalRequest(req.zeroOpsAgent, marshalZeroOpsAgentSchema);
    let resp: ZeroOpsAgent | undefined;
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
      resp = parseResponse(respBody, unmarshalZeroOpsAgentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates the notification subscription of a ZeroOps Agent.
   * Replaces all event-to-receiver mappings. An empty list disables notifications.
   *
   * The caller must have the `CAN_MANAGE` permission on the agent and permission
   * to use each notification destination.
   */
  async updateZeroOpsAgentNotificationSubscription(
    req: UpdateZeroOpsAgentNotificationSubscriptionRequest,
    options?: CallOptions
  ): Promise<ZeroOpsAgentNotificationSubscription> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/zero-ops/v1/${encodePathVariable(req.zeroOpsAgentNotificationSubscription?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.zeroOpsAgentNotificationSubscription === undefined
        ? 'null'
        : marshalRequest(
            req.zeroOpsAgentNotificationSubscription,
            marshalZeroOpsAgentNotificationSubscriptionSchema
          );
    let resp: ZeroOpsAgentNotificationSubscription | undefined;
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
      resp = parseResponse(
        respBody,
        unmarshalZeroOpsAgentNotificationSubscriptionSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
