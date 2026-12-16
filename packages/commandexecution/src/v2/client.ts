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
  executeCall,
  executeHttpCall,
  marshalRequest,
  parseResponse,
  executeWait,
  StillRunningError,
} from './utils';
import pkgJson from '../../package.json' with {type: 'json'};
import type {
  CancelCommandRequest,
  CancelResponse,
  CreateContextRequest,
  CreateResponse,
  DestroyContextRequest,
  DestroyResponse,
  ExecuteCommandRequest,
  GetCommandStatusRequest,
  GetCommandStatusResponse,
  GetContextStatusRequest,
  GetContextStatusResponse,
} from './model';
import {
  CommandStatus,
  ContextStatus,
  marshalCancelCommandRequestSchema,
  marshalCreateContextRequestSchema,
  marshalDestroyContextRequestSchema,
  marshalExecuteCommandRequestSchema,
  unmarshalCancelResponseSchema,
  unmarshalCreateResponseSchema,
  unmarshalDestroyResponseSchema,
  unmarshalGetCommandStatusResponseSchema,
  unmarshalGetContextStatusResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class CommandExecutionClient {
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
   * Cancels a currently running command within an execution context.
   *
   * The command ID is obtained from a prior successful call to __execute__. Cancellation is asynchronous:
   * this method returns once the request is accepted, and the command moves through the `Cancelling`
   * status before reaching a terminal one. Poll __commandStatus__ to observe the outcome; a cancelled
   * command ends in the `Finished` status with an `error` result that describes the cancellation.
   */
  private async cancelBase(
    req: CancelCommandRequest,
    options?: CallOptions
  ): Promise<CancelResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/1.2/commands/cancel`;
    const body = marshalRequest(req, marshalCancelCommandRequestSchema);
    let resp: CancelResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalCancelResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Cancels a currently running command within an execution context.
   *
   * The command ID is obtained from a prior successful call to __execute__. Cancellation is asynchronous:
   * this method returns once the request is accepted, and the command moves through the `Cancelling`
   * status before reaching a terminal one. Poll __commandStatus__ to observe the outcome; a cancelled
   * command ends in the `Finished` status with an `error` result that describes the cancellation.
   */
  async cancel(
    req: CancelCommandRequest,
    options?: CallOptions
  ): Promise<CancelWaiter> {
    if (req.clusterId === undefined) {
      throw new Error(
        'request field clusterId required for polling is missing'
      );
    }
    if (req.contextId === undefined) {
      throw new Error(
        'request field contextId required for polling is missing'
      );
    }
    if (req.commandId === undefined) {
      throw new Error(
        'request field commandId required for polling is missing'
      );
    }
    await this.cancelBase(req, options);
    return new CancelWaiter(this, req.clusterId, req.contextId, req.commandId);
  }

  /**
   * Creates an execution context for running cluster commands.
   *
   * If successful, this method returns the ID of the new execution context. The context may still be
   * initializing when this method returns, so poll __contextStatus__ until the status is `Running` before
   * running commands in it. This method and the other methods of this API require the CAN ATTACH TO
   * permission on the cluster.
   */
  private async createBase(
    req: CreateContextRequest,
    options?: CallOptions
  ): Promise<CreateResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/1.2/contexts/create`;
    const body = marshalRequest(req, marshalCreateContextRequestSchema);
    let resp: CreateResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalCreateResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates an execution context for running cluster commands.
   *
   * If successful, this method returns the ID of the new execution context. The context may still be
   * initializing when this method returns, so poll __contextStatus__ until the status is `Running` before
   * running commands in it. This method and the other methods of this API require the CAN ATTACH TO
   * permission on the cluster.
   */
  async create(
    req: CreateContextRequest,
    options?: CallOptions
  ): Promise<CreateWaiter> {
    if (req.clusterId === undefined) {
      throw new Error(
        'request field clusterId required for polling is missing'
      );
    }
    const resp = await this.createBase(req, options);
    if (resp.id === undefined) {
      throw new Error('response field id required for polling is missing');
    }
    return new CreateWaiter(this, req.clusterId, resp.id);
  }

  /**
   * Deletes an execution context.
   *
   * Delete contexts you no longer need, because a cluster can host only a limited number of execution
   * contexts at a time. Deleting a context that no longer exists succeeds, so the call is safe to retry.
   */
  async destroy(
    req: DestroyContextRequest,
    options?: CallOptions
  ): Promise<DestroyResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/1.2/contexts/destroy`;
    const body = marshalRequest(req, marshalDestroyContextRequestSchema);
    let resp: DestroyResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalDestroyResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Runs a cluster command in the given execution context, using the provided language.
   *
   * If successful, it returns an ID for tracking the status of the command's execution. This method
   * returns as soon as the command is accepted, so poll __commandStatus__ with the returned ID to wait for
   * the command to finish and to read its results.
   */
  private async executeBase(
    req: ExecuteCommandRequest,
    options?: CallOptions
  ): Promise<CreateResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/1.2/commands/execute`;
    const body = marshalRequest(req, marshalExecuteCommandRequestSchema);
    let resp: CreateResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalCreateResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Runs a cluster command in the given execution context, using the provided language.
   *
   * If successful, it returns an ID for tracking the status of the command's execution. This method
   * returns as soon as the command is accepted, so poll __commandStatus__ with the returned ID to wait for
   * the command to finish and to read its results.
   */
  async execute(
    req: ExecuteCommandRequest,
    options?: CallOptions
  ): Promise<ExecuteWaiter> {
    if (req.clusterId === undefined) {
      throw new Error(
        'request field clusterId required for polling is missing'
      );
    }
    if (req.contextId === undefined) {
      throw new Error(
        'request field contextId required for polling is missing'
      );
    }
    const resp = await this.executeBase(req, options);
    if (resp.id === undefined) {
      throw new Error('response field id required for polling is missing');
    }
    return new ExecuteWaiter(this, req.clusterId, req.contextId, resp.id);
  }

  /**
   * Gets the status of and, if available, the results from a currently executing command.
   *
   * The command ID is obtained from a prior successful call to __execute__. Poll this method until the
   * status is one of the terminal values `Finished`, `Error` or `Cancelled`; the `results` field is
   * populated only once the command has reached a terminal status.
   */
  async getCommandStatus(
    req: GetCommandStatusRequest,
    options?: CallOptions
  ): Promise<GetCommandStatusResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/1.2/commands/status`;
    const params = new URLSearchParams();
    if (req.clusterId !== undefined) {
      params.append('clusterId', req.clusterId);
    }
    if (req.contextId !== undefined) {
      params.append('contextId', req.contextId);
    }
    if (req.commandId !== undefined) {
      params.append('commandId', req.commandId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GetCommandStatusResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalGetCommandStatusResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets the status for an execution context.
   *
   * After __Create__, poll this method until the status is `Running` or `Error`. Requests for a context
   * that has been deleted fail with an error instead of returning a status.
   */
  async getContextStatus(
    req: GetContextStatusRequest,
    options?: CallOptions
  ): Promise<GetContextStatusResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/1.2/contexts/status`;
    const params = new URLSearchParams();
    if (req.clusterId !== undefined) {
      params.append('clusterId', req.clusterId);
    }
    if (req.contextId !== undefined) {
      params.append('contextId', req.contextId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GetContextStatusResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalGetContextStatusResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}

export class CancelWaiter {
  constructor(
    private readonly client: CommandExecutionClient,
    readonly clusterId: string,
    readonly contextId: string,
    readonly commandId: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<GetCommandStatusResponse> {
    let result: GetCommandStatusResponse | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getCommandStatus(
        {
          clusterId: this.clusterId,
          contextId: this.contextId,
          commandId: this.commandId,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.status;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case CommandStatus.COMMAND_CANCELLED:
          result = pollResp;
          return;
        case CommandStatus.COMMAND_ERROR: {
          const msg = pollResp.results?.cause ?? '(no message)';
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
    const pollResp = await this.client.getCommandStatus(
      {
        clusterId: this.clusterId,
        contextId: this.contextId,
        commandId: this.commandId,
      },
      options
    );

    const status = pollResp.status;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case CommandStatus.COMMAND_CANCELLED:
      case CommandStatus.COMMAND_ERROR:
        return true;
      default:
        return false;
    }
  }
}

export class CreateWaiter {
  constructor(
    private readonly client: CommandExecutionClient,
    readonly clusterId: string,
    readonly contextId: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<GetContextStatusResponse> {
    let result: GetContextStatusResponse | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getContextStatus(
        {
          clusterId: this.clusterId,
          contextId: this.contextId,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.status;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case ContextStatus.CONTEXT_RUNNING:
          result = pollResp;
          return;
        case ContextStatus.CONTEXT_ERROR: {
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
    const pollResp = await this.client.getContextStatus(
      {
        clusterId: this.clusterId,
        contextId: this.contextId,
      },
      options
    );

    const status = pollResp.status;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case ContextStatus.CONTEXT_RUNNING:
      case ContextStatus.CONTEXT_ERROR:
        return true;
      default:
        return false;
    }
  }
}

export class ExecuteWaiter {
  constructor(
    private readonly client: CommandExecutionClient,
    readonly clusterId: string,
    readonly contextId: string,
    readonly commandId: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<GetCommandStatusResponse> {
    let result: GetCommandStatusResponse | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.getCommandStatus(
        {
          clusterId: this.clusterId,
          contextId: this.contextId,
          commandId: this.commandId,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.status;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case CommandStatus.COMMAND_FINISHED:
        case CommandStatus.COMMAND_ERROR:
          result = pollResp;
          return;
        case CommandStatus.COMMAND_CANCELLED:
        case CommandStatus.COMMAND_CANCELLING: {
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
    const pollResp = await this.client.getCommandStatus(
      {
        clusterId: this.clusterId,
        contextId: this.contextId,
        commandId: this.commandId,
      },
      options
    );

    const status = pollResp.status;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case CommandStatus.COMMAND_FINISHED:
      case CommandStatus.COMMAND_ERROR:
      case CommandStatus.COMMAND_CANCELLED:
      case CommandStatus.COMMAND_CANCELLING:
        return true;
      default:
        return false;
    }
  }
}
