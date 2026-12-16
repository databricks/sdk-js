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
  CreateForecastingExperimentRequest,
  CreateForecastingExperimentResponse,
  ForecastingExperiment,
  GetForecastingExperimentRequest,
} from './model';
import {
  ForecastingExperiment_State,
  marshalCreateForecastingExperimentRequestSchema,
  unmarshalCreateForecastingExperimentResponseSchema,
  unmarshalForecastingExperimentSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class ForecastingClient {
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

  /** Creates a serverless forecasting experiment. Returns the experiment ID. */
  private async createForecastingExperimentBase(
    req: CreateForecastingExperimentRequest,
    options?: CallOptions
  ): Promise<CreateForecastingExperimentResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/automl/create-forecasting-experiment`;
    const body = marshalRequest(
      req,
      marshalCreateForecastingExperimentRequestSchema
    );
    let resp: CreateForecastingExperimentResponse | undefined;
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
      resp = parseResponse(
        respBody,
        unmarshalCreateForecastingExperimentResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates a serverless forecasting experiment. Returns the experiment ID. */
  async createForecastingExperiment(
    req: CreateForecastingExperimentRequest,
    options?: CallOptions
  ): Promise<CreateForecastingExperimentWaiter> {
    const resp = await this.createForecastingExperimentBase(req, options);
    if (resp.experimentId === undefined) {
      throw new Error(
        'response field experimentId required for polling is missing'
      );
    }
    return new CreateForecastingExperimentWaiter(this, resp.experimentId);
  }

  /** Public RPC to get forecasting experiment */
  async getForecastingExperiment(
    req: GetForecastingExperimentRequest,
    options?: CallOptions
  ): Promise<ForecastingExperiment> {
    if (req.experimentId === undefined) {
      throw new Error('path parameter "experiment_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/automl/get-forecasting-experiment/${encodePathVariable(req.experimentId)}`;
    let resp: ForecastingExperiment | undefined;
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
      resp = parseResponse(respBody, unmarshalForecastingExperimentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}

export class CreateForecastingExperimentWaiter {
  constructor(
    private readonly client: ForecastingClient,
    readonly experimentId: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<ForecastingExperiment> {
    let result: ForecastingExperiment | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getForecastingExperiment(
        {
          experimentId: this.experimentId,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.state;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case ForecastingExperiment_State.SUCCEEDED:
          result = pollResp;
          return;
        case ForecastingExperiment_State.FAILED:
        case ForecastingExperiment_State.CANCELLED: {
          const msg = '(no message)';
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
    const pollResp = await this.client.getForecastingExperiment(
      {
        experimentId: this.experimentId,
      },
      options
    );

    const status = pollResp.state;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case ForecastingExperiment_State.SUCCEEDED:
      case ForecastingExperiment_State.FAILED:
      case ForecastingExperiment_State.CANCELLED:
        return true;
      default:
        return false;
    }
  }
}
