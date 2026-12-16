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
  CreateLogDeliveryConfigurationRequest,
  CreateLogDeliveryConfigurationResponse,
  GetLogDeliveryConfigurationRequest,
  GetLogDeliveryConfigurationResponse,
  ListLogDeliveryConfigurationRequest,
  ListLogDeliveryConfigurationResponse,
  LogDeliveryConfiguration,
  UpdateLogDeliveryConfigurationRequest,
  UpdateLogDeliveryConfigurationResponse,
} from './model';
import {
  marshalCreateLogDeliveryConfigurationRequestSchema,
  marshalUpdateLogDeliveryConfigurationRequestSchema,
  unmarshalCreateLogDeliveryConfigurationResponseSchema,
  unmarshalGetLogDeliveryConfigurationResponseSchema,
  unmarshalListLogDeliveryConfigurationResponseSchema,
  unmarshalUpdateLogDeliveryConfigurationResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class LogDeliveryClient {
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
   * Creates a new <Databricks> log delivery configuration to enable delivery of the specified type of logs to your storage location.
   * This requires that you already created a [credential object](:method:Credentials/Create) (which encapsulates a cross-account service IAM role)
   * and a [storage configuration object](:method:Storage/Create) (which encapsulates an S3 bucket).
   *
   * For full details, including the required IAM role policies and bucket policies,
   * see [Deliver and access billable usage logs](https://docs.databricks.com/administration-guide/account-settings/billable-usage-delivery.html)
   * or [Configure audit logging](https://docs.databricks.com/administration-guide/account-settings/audit-logs.html).
   *
   * **Note**: There is a limit on the number of log delivery configurations available per account (each limit applies separately to each log type including billable usage and audit logs).
   * You can create a maximum of two enabled account-level delivery configurations (configurations without a workspace filter) per type.
   * Additionally, you can create two enabled workspace-level delivery configurations per workspace for each log type, which means that the same workspace ID can occur in the workspace filter for no more than two delivery configurations per log type.
   *
   * You cannot delete a log delivery configuration, but you can disable it (see [Enable or disable log delivery configuration](:method:LogDelivery/PatchStatus)).
   */
  async createLogDeliveryConfiguration(
    req: CreateLogDeliveryConfigurationRequest,
    options?: CallOptions
  ): Promise<CreateLogDeliveryConfigurationResponse> {
    if (req.logDeliveryConfiguration?.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.logDeliveryConfiguration?.accountId ?? accountId ?? '')}/log-delivery`;
    const body = marshalRequest(
      {
        ...req,
        logDeliveryConfiguration:
          req.logDeliveryConfiguration === undefined
            ? undefined
            : {...req.logDeliveryConfiguration, accountId: undefined},
      },
      marshalCreateLogDeliveryConfigurationRequestSchema
    );
    let resp: CreateLogDeliveryConfigurationResponse | undefined;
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
        unmarshalCreateLogDeliveryConfigurationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets a <Databricks> log delivery configuration object for an account, both specified by ID. */
  async getLogDeliveryConfiguration(
    req: GetLogDeliveryConfigurationRequest,
    options?: CallOptions
  ): Promise<GetLogDeliveryConfigurationResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.configId === undefined) {
      throw new Error('path parameter "config_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/log-delivery/${encodePathVariable(req.configId)}`;
    let resp: GetLogDeliveryConfigurationResponse | undefined;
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
        unmarshalGetLogDeliveryConfigurationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets all <Databricks> log delivery configurations associated with an account specified by ID. */
  async listLogDeliveryConfiguration(
    req: ListLogDeliveryConfigurationRequest,
    options?: CallOptions
  ): Promise<ListLogDeliveryConfigurationResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/log-delivery`;
    const params = new URLSearchParams();
    if (req.credentialsId !== undefined) {
      params.append('credentials_id', req.credentialsId);
    }
    if (req.storageConfigurationId !== undefined) {
      params.append('storage_configuration_id', req.storageConfigurationId);
    }
    if (req.status !== undefined) {
      params.append('status', req.status);
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListLogDeliveryConfigurationResponse | undefined;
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
        unmarshalListLogDeliveryConfigurationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listLogDeliveryConfigurationIter(
    req: ListLogDeliveryConfigurationRequest,
    options?: CallOptions
  ): AsyncGenerator<LogDeliveryConfiguration> {
    const pageReq: ListLogDeliveryConfigurationRequest = {...req};
    for (;;) {
      const resp = await this.listLogDeliveryConfiguration(pageReq, options);
      for (const item of resp.logDeliveryConfigurations ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Enables or disables a log delivery configuration.
   * Deletion of delivery configurations is not supported, so disable log delivery configurations that are no longer needed.
   * Note that you can't re-enable a delivery configuration if this would violate the delivery configuration limits described under [Create log delivery](:method:LogDelivery/Create).
   */
  async updateLogDeliveryConfiguration(
    req: UpdateLogDeliveryConfigurationRequest,
    options?: CallOptions
  ): Promise<UpdateLogDeliveryConfigurationResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.configId === undefined) {
      throw new Error('path parameter "config_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/log-delivery/${encodePathVariable(req.configId)}`;
    const body = marshalRequest(
      {...req, accountId: undefined, configId: undefined},
      marshalUpdateLogDeliveryConfigurationRequestSchema
    );
    let resp: UpdateLogDeliveryConfigurationResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('PATCH', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalUpdateLogDeliveryConfigurationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
