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
  executeStreamingRequestCall,
  executeHttpCall,
  sendAndCheckError,
  executeStreamingResponseCall,
  marshalRequest,
  parseResponse,
} from './utils';
import pkgJson from '../../package.json' with {type: 'json'};
import type {
  CreateDirectoryRequest,
  CreateDirectoryResponse,
  CreateSandboxRequest,
  DeletePathRequest,
  DeletePathResponse,
  DeleteSandboxRequest,
  DownloadFileRequest,
  DownloadFileResponse,
  ExecuteCommandSyncRequest,
  ExecuteCommandSyncResponse,
  GetMetadataRequest,
  GetMetadataResponse,
  GetSandboxRequest,
  ListCommandsRequest,
  ListCommandsResponse,
  ListDirectoryContentsRequest,
  ListDirectoryContentsResponse,
  ListSandboxesRequest,
  ListSandboxesResponse,
  RenamePathRequest,
  RenamePathResponse,
  Sandbox,
  SandboxFileInfo,
  StartSandboxRequest,
  StopSandboxRequest,
  UpdateSandboxRequest,
  UploadFileRequest,
  UploadFileResponse,
} from './model';
import {
  marshalCreateDirectoryRequestSchema,
  marshalDeletePathRequestSchema,
  marshalExecuteCommandSyncRequestSchema,
  marshalRenamePathRequestSchema,
  marshalSandboxSchema,
  marshalStartSandboxRequestSchema,
  marshalStopSandboxRequestSchema,
  unmarshalCreateDirectoryResponseSchema,
  unmarshalDeletePathResponseSchema,
  unmarshalExecuteCommandSyncResponseSchema,
  unmarshalGetMetadataResponseSchema,
  unmarshalListCommandsResponseSchema,
  unmarshalListDirectoryContentsResponseSchema,
  unmarshalListSandboxesResponseSchema,
  unmarshalRenamePathResponseSchema,
  unmarshalSandboxSchema,
  unmarshalUploadFileResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class SandboxClient {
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

  private resolveConfig(): Promise<ResolvedClientConfig> {
    this.config ??= resolveClientConfig(this.options, this.clientInfo);
    return this.config;
  }

  /**
   * Creates a sandbox with the given `sandbox_id` and starts provisioning it. Provisioning
   * is asynchronous: the response usually shows the sandbox in `SANDBOX_STATE_PENDING`, so
   * poll GetSandbox until the state is `SANDBOX_STATE_RUNNING` before running commands in it.
   * A sandbox that fails to provision ends in `SANDBOX_STATE_STOPPED`. Returns ALREADY_EXISTS
   * if a sandbox with the same ID already exists in the workspace.
   */
  async createSandbox(
    req: CreateSandboxRequest,
    options?: CallOptions
  ): Promise<Sandbox> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sandboxes`;
    const params = new URLSearchParams();
    if (req.sandboxId !== undefined) {
      params.append('sandbox_id', req.sandboxId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.sandbox === undefined
        ? 'null'
        : marshalRequest(req.sandbox, marshalSandboxSchema);
    let resp: Sandbox | undefined;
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
      resp = parseResponse(respBody, unmarshalSandboxSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Deletes a sandbox, including the data in its home directory. A pending or running
   * sandbox is stopped first and is removed once the teardown completes, after which
   * GetSandbox returns NOT_FOUND. Deleting a sandbox that is already being deleted succeeds.
   */
  async deleteSandbox(
    req: DeleteSandboxRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/${encodePathVariable(req.name)}`;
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

  /** Retrieves a Sandbox by name. */
  async getSandbox(
    req: GetSandboxRequest,
    options?: CallOptions
  ): Promise<Sandbox> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/${encodePathVariable(req.name)}`;
    let resp: Sandbox | undefined;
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
      resp = parseResponse(respBody, unmarshalSandboxSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Lists the sandboxes in the workspace that are visible to the caller, including
   * stopped sandboxes. Sandboxes that are being deleted are not returned.
   */
  async listSandboxes(
    req: ListSandboxesRequest,
    options?: CallOptions
  ): Promise<ListSandboxesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sandboxes`;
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
    let resp: ListSandboxesResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListSandboxesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listSandboxesIter(
    req: ListSandboxesRequest,
    options?: CallOptions
  ): AsyncGenerator<Sandbox> {
    const pageReq: ListSandboxesRequest = {...req};
    for (;;) {
      const resp = await this.listSandboxes(pageReq, options);
      for (const item of resp.sandboxes ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * Starts a previously stopped sandbox under the same sandbox name, with the data in its
   * home directory intact. Starting is asynchronous: the response usually shows the sandbox
   * in `SANDBOX_STATE_PENDING`, so poll GetSandbox until the state is `SANDBOX_STATE_RUNNING`.
   * Returns NOT_FOUND if the sandbox does not exist, FAILED_PRECONDITION if it is pending or
   * running, and ABORTED while it is still stopping.
   */
  async startSandbox(
    req: StartSandboxRequest,
    options?: CallOptions
  ): Promise<Sandbox> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/${encodePathVariable(req.name)}/start`;
    const body = marshalRequest(req, marshalStartSandboxRequestSchema);
    let resp: Sandbox | undefined;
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
      resp = parseResponse(respBody, unmarshalSandboxSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Stops a running sandbox, preserving it so it can later be restarted with a Start
   * request. Stopping is asynchronous: the response usually shows the sandbox in
   * `SANDBOX_STATE_STOPPING`, and it settles to `SANDBOX_STATE_STOPPED` once the shutdown
   * completes. The data in the home directory is kept; other local changes are discarded.
   * Stopping a sandbox that is already stopped or stopping succeeds without changes.
   */
  async stopSandbox(
    req: StopSandboxRequest,
    options?: CallOptions
  ): Promise<Sandbox> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/${encodePathVariable(req.name)}/stop`;
    const body = marshalRequest(req, marshalStopSandboxRequestSchema);
    let resp: Sandbox | undefined;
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
      resp = parseResponse(respBody, unmarshalSandboxSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates mutable fields on an existing Sandbox. Allowlisted update_mask
   * paths today: display_name, spec.compute.inactivity_timeout.
   * Returns INVALID_PARAMETER_VALUE for empty masks or unknown paths;
   * NOT_FOUND if the sandbox does not exist.
   */
  async updateSandbox(
    req: UpdateSandboxRequest,
    options?: CallOptions
  ): Promise<Sandbox> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/${encodePathVariable(req.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.sandbox === undefined
        ? 'null'
        : marshalRequest(req.sandbox, marshalSandboxSchema);
    let resp: Sandbox | undefined;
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
      resp = parseResponse(respBody, unmarshalSandboxSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates a directory in a sandbox, including missing parents by default. */
  async createDirectory(
    req: CreateDirectoryRequest,
    options?: CallOptions
  ): Promise<CreateDirectoryResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sandbox-files/${encodePathVariable(req.parent)}/directories:make`;
    const body = marshalRequest(req, marshalCreateDirectoryRequestSchema);
    let resp: CreateDirectoryResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalCreateDirectoryResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Deletes a file, symlink, or empty directory, with an option for recursive deletion.
   * Succeeds if the path is already absent.
   */
  async deletePath(
    req: DeletePathRequest,
    options?: CallOptions
  ): Promise<DeletePathResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sandbox-files/${encodePathVariable(req.parent)}/paths:remove`;
    const body = marshalRequest(req, marshalDeletePathRequestSchema);
    let resp: DeletePathResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalDeletePathResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Returns metadata for a path without following its final symlink. */
  async getMetadata(
    req: GetMetadataRequest,
    options?: CallOptions
  ): Promise<GetMetadataResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sandbox-files/${encodePathVariable(req.parent)}/paths:describe`;
    const params = new URLSearchParams();
    if (req.path !== undefined) {
      params.append('path', req.path);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GetMetadataResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalGetMetadataResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Lists a directory's immediate children in UTF-8 name order. Later pages may reflect concurrent changes. */
  async listDirectoryContents(
    req: ListDirectoryContentsRequest,
    options?: CallOptions
  ): Promise<ListDirectoryContentsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sandbox-files/${encodePathVariable(req.parent)}/directory-entries`;
    const params = new URLSearchParams();
    if (req.path !== undefined) {
      params.append('path', req.path);
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListDirectoryContentsResponse | undefined;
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
        unmarshalListDirectoryContentsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listDirectoryContentsIter(
    req: ListDirectoryContentsRequest,
    options?: CallOptions
  ): AsyncGenerator<SandboxFileInfo> {
    const pageReq: ListDirectoryContentsRequest = {...req};
    for (;;) {
      const resp = await this.listDirectoryContents(pageReq, options);
      for (const item of resp.contents ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Renames a path within a sandbox. The destination must be absent and on the same filesystem. */
  async renamePath(
    req: RenamePathRequest,
    options?: CallOptions
  ): Promise<RenamePathResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sandbox-files/${encodePathVariable(req.parent)}/paths:rename`;
    const body = marshalRequest(req, marshalRenamePathRequestSchema);
    let resp: RenamePathResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalRenamePathResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Downloads a regular file from a sandbox as an application/octet-stream body.
   * The sandbox starts automatically if it is stopped. Filesystem access uses
   * the sandbox user's permissions and follows symbolic links.
   *
   * A full download returns 200 OK. A satisfiable single byte range returns
   * 206 Partial Content. Multiple byte ranges are unsupported and return 400.
   * Invalid ranges are ignored; an unsatisfiable range returns 416 with
   * Content-Range describing the file length. Range is ignored for empty files.
   *
   * Conditional requests can return 304 Not Modified or 412 Precondition Failed.
   * If-Range selects a partial response only when its strong entity tag matches;
   * otherwise, the entire file is returned. HTTP-date validators in If-Range
   * cause a full download. Reads are not snapshots: concurrent in-place writes
   * can affect the returned bytes. HEAD is unsupported.
   *
   * Range and conditional options may be supplied as query parameters or HTTP
   * headers. A parameter and one header may both be supplied when their values
   * match exactly. Conflicting values or repeated parameters return 400.
   */
  async downloadFile(
    req: DownloadFileRequest,
    options?: CallOptions
  ): Promise<DownloadFileResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sandbox-files/${encodePathVariable(req.parent)}/content`;
    const params = new URLSearchParams();
    if (req.path !== undefined) {
      params.append('path', req.path);
    }
    if (req.range !== undefined) {
      params.append('byte_range', req.range);
    }
    if (req.ifRange !== undefined) {
      params.append('if_range', req.ifRange);
    }
    if (req.ifMatch !== undefined) {
      params.append('if_match', req.ifMatch);
    }
    if (req.ifNoneMatch !== undefined) {
      params.append('if_none_match', req.ifNoneMatch);
    }
    if (req.ifModifiedSince !== undefined) {
      params.append('if_modified_since', req.ifModifiedSince);
    }
    if (req.ifUnmodifiedSince !== undefined) {
      params.append('if_unmodified_since', req.ifUnmodifiedSince);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: DownloadFileResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({Accept: 'application/octet-stream'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const httpResp = await sendAndCheckError({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      const contentLengthHeader = httpResp.headers.get('Content-Length');
      resp = {
        contentLength:
          contentLengthHeader !== null
            ? BigInt(contentLengthHeader)
            : undefined,
        etag: httpResp.headers.get('etag') ?? undefined,
        lastModified: httpResp.headers.get('Last-Modified') ?? undefined,
        contentRange: httpResp.headers.get('Content-Range') ?? undefined,
        acceptRanges: httpResp.headers.get('Accept-Ranges') ?? undefined,
        contentType: httpResp.headers.get('Content-Type') ?? undefined,
        contents: httpResp.body ?? undefined,
      };
    };
    await executeStreamingResponseCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Uploads an application/octet-stream body to a sandbox. The sandbox starts
   * automatically if it is stopped. Filesystem access uses the sandbox user's
   * permissions. Replacements follow symbolic links.
   *
   * Creates the file or replaces its entire contents, creating parent directories if
   * missing. The completed upload becomes visible atomically. A failure before
   * commit leaves an existing destination unchanged; a lost response after commit
   * does not undo the upload. Completion does not guarantee crash durability.
   *
   * Returns 201 Created for a new file or 204 No Content for a replacement.
   * Set overwrite=false or supply If-None-Match: * to create a file only if the
   * destination does not exist. An existing entry, including a symbolic link,
   * returns 412 Precondition Failed. Conflicting options or repeated overwrite
   * parameters return 400. Other If-None-Match values, Content-Range, If-Match,
   * and If-Unmodified-Since are unsupported and return 400.
   */
  async uploadFile(
    req: UploadFileRequest,
    options?: CallOptions
  ): Promise<UploadFileResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sandbox-files/${encodePathVariable(req.parent)}/content`;
    const params = new URLSearchParams();
    if (req.path !== undefined) {
      params.append('path', req.path);
    }
    if (req.overwrite !== undefined) {
      params.append('overwrite', String(req.overwrite));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    if (options?.retrier !== undefined) {
      throw new Error(
        'retries are unsupported for client-side streaming methods'
      );
    }
    let resp: UploadFileResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/octet-stream'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest(
        'PUT',
        fullUrl,
        headers,
        callSignal,
        req.contents
      );
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalUploadFileResponseSchema);
    };
    await executeStreamingRequestCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Runs a command in the sandbox and blocks until it exits, returning the
   * captured stdout, stderr and exit code in a single response.
   */
  async executeCommandSync(
    req: ExecuteCommandSyncRequest,
    options?: CallOptions
  ): Promise<ExecuteCommandSyncResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sandbox-exec/${encodePathVariable(req.name)}/exec-sync`;
    const body = marshalRequest(req, marshalExecuteCommandSyncRequestSchema);
    let resp: ExecuteCommandSyncResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalExecuteCommandSyncResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Lists the tracked command executions (running and completed) in a sandbox,
   * newest first.
   */
  async listCommands(
    req: ListCommandsRequest,
    options?: CallOptions
  ): Promise<ListCommandsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/sandbox-exec/${encodePathVariable(req.parent ?? '')}/commands`;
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
    let resp: ListCommandsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListCommandsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
