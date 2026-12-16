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
  CreateGlobalInitScriptRequest,
  CreateGlobalInitScriptResponse,
  DeleteGlobalInitScriptRequest,
  DeleteGlobalInitScriptResponse,
  GetGlobalInitScriptRequest,
  GlobalInitScriptDetails,
  ListGlobalInitScriptsRequest,
  ListGlobalInitScriptsResponse,
  UpdateGlobalInitScriptRequest,
  UpdateGlobalInitScriptResponse,
} from './model';
import {
  marshalCreateGlobalInitScriptRequestSchema,
  marshalUpdateGlobalInitScriptRequestSchema,
  unmarshalCreateGlobalInitScriptResponseSchema,
  unmarshalDeleteGlobalInitScriptResponseSchema,
  unmarshalGlobalInitScriptDetailsSchema,
  unmarshalListGlobalInitScriptsResponseSchema,
  unmarshalUpdateGlobalInitScriptResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class GlobalInitScriptsClient {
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

  /** Creates a new global init script in this workspace. The number of global init scripts per workspace is limited. */
  async createGlobalInitScript(
    req: CreateGlobalInitScriptRequest,
    options?: CallOptions
  ): Promise<CreateGlobalInitScriptResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/global-init-scripts`;
    const body = marshalRequest(
      req,
      marshalCreateGlobalInitScriptRequestSchema
    );
    let resp: CreateGlobalInitScriptResponse | undefined;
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
        unmarshalCreateGlobalInitScriptResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a global init script. */
  async deleteGlobalInitScript(
    req: DeleteGlobalInitScriptRequest,
    options?: CallOptions
  ): Promise<DeleteGlobalInitScriptResponse> {
    if (req.scriptId === undefined) {
      throw new Error('path parameter "script_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/global-init-scripts/${encodePathVariable(req.scriptId)}`;
    let resp: DeleteGlobalInitScriptResponse | undefined;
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
      resp = parseResponse(
        respBody,
        unmarshalDeleteGlobalInitScriptResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets all the details of a script, including its Base64-encoded contents. */
  async getGlobalInitScript(
    req: GetGlobalInitScriptRequest,
    options?: CallOptions
  ): Promise<GlobalInitScriptDetails> {
    if (req.scriptId === undefined) {
      throw new Error('path parameter "script_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/global-init-scripts/${encodePathVariable(req.scriptId)}`;
    let resp: GlobalInitScriptDetails | undefined;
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
      resp = parseResponse(respBody, unmarshalGlobalInitScriptDetailsSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get a list of all global init scripts for this workspace. This returns all properties for each script but **not** the script contents.
   * To retrieve the contents of a script, use the [get a global init script](:method:globalinitscripts/get) operation.
   */
  async listGlobalInitScripts(
    _req: ListGlobalInitScriptsRequest,
    options?: CallOptions
  ): Promise<ListGlobalInitScriptsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/global-init-scripts`;
    let resp: ListGlobalInitScriptsResponse | undefined;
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
        unmarshalListGlobalInitScriptsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates a global init script, specifying only the fields to change. All fields are optional.
   * Unspecified fields retain their current value.
   */
  async updateGlobalInitScript(
    req: UpdateGlobalInitScriptRequest,
    options?: CallOptions
  ): Promise<UpdateGlobalInitScriptResponse> {
    if (req.scriptId === undefined) {
      throw new Error('path parameter "script_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/global-init-scripts/${encodePathVariable(req.scriptId)}`;
    const body = marshalRequest(
      {...req, scriptId: undefined},
      marshalUpdateGlobalInitScriptRequestSchema
    );
    let resp: UpdateGlobalInitScriptResponse | undefined;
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
        unmarshalUpdateGlobalInitScriptResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
