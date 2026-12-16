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
  AppendSessionItemsRequest,
  AppendSessionItemsResponse,
  ClearSessionItemsRequest,
  ClearSessionItemsResponse,
  CreateManagedMemoryEntryRequest,
  CreateManagedMemoryStoreRequest,
  CreateSessionRequest,
  CreateSessionStoreRequest,
  DeleteManagedMemoryEntryRequest,
  DeleteManagedMemoryStoreRequest,
  DeleteSessionRequest,
  DeleteSessionStoreRequest,
  ExtractMemoriesRequest,
  ExtractMemoriesResponse,
  ForkSessionRequest,
  ForkSessionResponse,
  GetManagedMemoryEntryRequest,
  GetManagedMemoryStoreRequest,
  GetMemoryStorePermissionRequest,
  GetSessionRequest,
  GetSessionStorePermissionRequest,
  GetSessionStoreRequest,
  GrantMemoryStorePermissionRequest,
  GrantMemoryStorePermissionResponse,
  GrantSessionStorePermissionRequest,
  GrantSessionStorePermissionResponse,
  ListManagedMemoryEntriesRequest,
  ListManagedMemoryEntriesResponse,
  ListManagedMemoryStoresRequest,
  ListManagedMemoryStoresResponse,
  ListMemoryStorePermissionsRequest,
  ListMemoryStorePermissionsResponse,
  ListSessionItemsRequest,
  ListSessionItemsResponse,
  ListSessionStorePermissionsRequest,
  ListSessionStorePermissionsResponse,
  ListSessionStoresRequest,
  ListSessionStoresResponse,
  ListSessionsRequest,
  ListSessionsResponse,
  ManagedMemoryEntry,
  ManagedMemoryEntrySearchResult,
  ManagedMemoryStore,
  MemoryStorePermission,
  PopSessionItemRequest,
  PopSessionItemResponse,
  RevokeMemoryStorePermissionRequest,
  RevokeMemoryStorePermissionResponse,
  RevokeSessionStorePermissionRequest,
  RevokeSessionStorePermissionResponse,
  SearchManagedMemoryEntriesRequest,
  SearchManagedMemoryEntriesResponse,
  Session,
  SessionItem,
  SessionStore,
  SessionStorePermission,
  UpdateManagedMemoryEntryRequest,
  UpdateManagedMemoryStoreRequest,
  UpdateSessionRequest,
  UpdateSessionStoreRequest,
} from './model';
import {
  marshalAppendSessionItemsRequestSchema,
  marshalClearSessionItemsRequestSchema,
  marshalExtractMemoriesRequestSchema,
  marshalForkSessionRequestSchema,
  marshalGrantMemoryStorePermissionRequestSchema,
  marshalGrantSessionStorePermissionRequestSchema,
  marshalManagedMemoryEntrySchema,
  marshalManagedMemoryStoreSchema,
  marshalPopSessionItemRequestSchema,
  marshalRevokeMemoryStorePermissionRequestSchema,
  marshalRevokeSessionStorePermissionRequestSchema,
  marshalSearchManagedMemoryEntriesRequestSchema,
  marshalSessionSchema,
  marshalSessionStoreSchema,
  unmarshalAppendSessionItemsResponseSchema,
  unmarshalClearSessionItemsResponseSchema,
  unmarshalExtractMemoriesResponseSchema,
  unmarshalForkSessionResponseSchema,
  unmarshalGrantMemoryStorePermissionResponseSchema,
  unmarshalGrantSessionStorePermissionResponseSchema,
  unmarshalListManagedMemoryEntriesResponseSchema,
  unmarshalListManagedMemoryStoresResponseSchema,
  unmarshalListMemoryStorePermissionsResponseSchema,
  unmarshalListSessionItemsResponseSchema,
  unmarshalListSessionStorePermissionsResponseSchema,
  unmarshalListSessionStoresResponseSchema,
  unmarshalListSessionsResponseSchema,
  unmarshalManagedMemoryEntrySchema,
  unmarshalManagedMemoryStoreSchema,
  unmarshalMemoryStorePermissionSchema,
  unmarshalPopSessionItemResponseSchema,
  unmarshalRevokeMemoryStorePermissionResponseSchema,
  unmarshalRevokeSessionStorePermissionResponseSchema,
  unmarshalSearchManagedMemoryEntriesResponseSchema,
  unmarshalSessionSchema,
  unmarshalSessionStorePermissionSchema,
  unmarshalSessionStoreSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class AgentKitClient {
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

  /** Appends items to a session. */
  async appendSessionItems(
    req: AppendSessionItemsRequest,
    options?: CallOptions
  ): Promise<AppendSessionItemsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/items:append`;
    const body = marshalRequest(
      {...req, parent: undefined},
      marshalAppendSessionItemsRequestSchema
    );
    let resp: AppendSessionItemsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalAppendSessionItemsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Clears all items from a session. */
  async clearSessionItems(
    req: ClearSessionItemsRequest,
    options?: CallOptions
  ): Promise<ClearSessionItemsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/items:clear`;
    const body = marshalRequest(
      {...req, parent: undefined},
      marshalClearSessionItemsRequestSchema
    );
    let resp: ClearSessionItemsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalClearSessionItemsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a memory entry using exclusive-create semantics. Callers may choose the entry
   * ID; the service generates one when it is omitted. Returns `ALREADY_EXISTS` when an entry with
   * the same actor and path already exists. `session_id` is deprecated and ignored: a created
   * entry is stored without a session, and an entry is unique by actor and path.
   */
  async createMemory(
    req: CreateManagedMemoryEntryRequest,
    options?: CallOptions
  ): Promise<ManagedMemoryEntry> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/entries`;
    const params = new URLSearchParams();
    if (req.managedMemoryEntryId !== undefined) {
      params.append('managed_memory_entry_id', req.managedMemoryEntryId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.managedMemoryEntry === undefined
        ? 'null'
        : marshalRequest(
            req.managedMemoryEntry,
            marshalManagedMemoryEntrySchema
          );
    let resp: ManagedMemoryEntry | undefined;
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
      resp = parseResponse(respBody, unmarshalManagedMemoryEntrySchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Creates a memory store in the caller's workspace. Returns `ALREADY_EXISTS` when a store with
   * the requested ID already exists.
   */
  async createMemoryStore(
    req: CreateManagedMemoryStoreRequest,
    options?: CallOptions
  ): Promise<ManagedMemoryStore> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/memory-stores`;
    const params = new URLSearchParams();
    if (req.managedMemoryStoreId !== undefined) {
      params.append('managed_memory_store_id', req.managedMemoryStoreId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.managedMemoryStore === undefined
        ? 'null'
        : marshalRequest(
            req.managedMemoryStore,
            marshalManagedMemoryStoreSchema
          );
    let resp: ManagedMemoryStore | undefined;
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
      resp = parseResponse(respBody, unmarshalManagedMemoryStoreSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates a session within a session store. */
  async createSession(
    req: CreateSessionRequest,
    options?: CallOptions
  ): Promise<Session> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/sessions`;
    const params = new URLSearchParams();
    if (req.sessionId !== undefined) {
      params.append('session_id', req.sessionId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.session === undefined
        ? 'null'
        : marshalRequest(req.session, marshalSessionSchema);
    let resp: Session | undefined;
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
      resp = parseResponse(respBody, unmarshalSessionSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates a session store. */
  async createSessionStore(
    req: CreateSessionStoreRequest,
    options?: CallOptions
  ): Promise<SessionStore> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/session-stores`;
    const params = new URLSearchParams();
    if (req.sessionStoreId !== undefined) {
      params.append('session_store_id', req.sessionStoreId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.sessionStore === undefined
        ? 'null'
        : marshalRequest(req.sessionStore, marshalSessionStoreSchema);
    let resp: SessionStore | undefined;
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
      resp = parseResponse(respBody, unmarshalSessionStoreSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Deletes a memory entry by resource name. Returns `NOT_FOUND` when the entry does not
   * exist in the caller's workspace. The entry stops appearing in Get, List and Search. In a store
   * that records memory history, the versions written before the delete, including their content,
   * stay readable through `ListMemoryChanges` and `GetMemoryChange` to anyone who can read the
   * store, until the store itself is deleted.
   */
  async deleteMemory(
    req: DeleteManagedMemoryEntryRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}`;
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
   * Deletes a memory store by resource name. Deleting a store also deletes all of its memory
   * entries, and its ID becomes available for reuse. Returns `NOT_FOUND` when the store does not
   * exist in the caller's workspace.
   */
  async deleteMemoryStore(
    req: DeleteManagedMemoryStoreRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}`;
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
   * Deletes a session, its items, and any descendant sessions recursively. Independently retained
   * memory is not deleted.
   */
  async deleteSession(
    req: DeleteSessionRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}`;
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
   * Deletes a session store, its sessions and items, and its service-managed storage. Memory entries
   * retained by a separate Memory Store are not deleted.
   */
  async deleteSessionStore(
    req: DeleteSessionStoreRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}`;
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
   * Synchronously extracts memories from a single session into the given memory store, returning
   * the entries that were written.
   */
  async extractMemories(
    req: ExtractMemoriesRequest,
    options?: CallOptions
  ): Promise<ExtractMemoriesResponse> {
    if (req.sessionStore === undefined) {
      throw new Error('path parameter "session_store" is required');
    }
    if (req.sessionId === undefined) {
      throw new Error('path parameter "session_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.sessionStore)}/sessions/${encodePathVariable(req.sessionId)}/extractions`;
    const body = marshalRequest(
      {...req, sessionStore: undefined, sessionId: undefined},
      marshalExtractMemoriesRequestSchema
    );
    let resp: ExtractMemoriesResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalExtractMemoriesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Forks a session into an independent top-level copy. Copied items receive new IDs but keep
   * their original `create_time`.
   */
  async forkSession(
    req: ForkSessionRequest,
    options?: CallOptions
  ): Promise<ForkSessionResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/sessions:fork`;
    const body = marshalRequest(
      {...req, parent: undefined},
      marshalForkSessionRequestSchema
    );
    let resp: ForkSessionResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalForkSessionResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Retrieves a memory entry by resource name. Returns `NOT_FOUND` when the entry does not exist in
   * the caller's workspace.
   */
  async getMemory(
    req: GetManagedMemoryEntryRequest,
    options?: CallOptions
  ): Promise<ManagedMemoryEntry> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}`;
    const params = new URLSearchParams();
    if (req.view !== undefined) {
      params.append('view', req.view);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ManagedMemoryEntry | undefined;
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
      resp = parseResponse(respBody, unmarshalManagedMemoryEntrySchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Retrieves a memory store by resource name. Returns `NOT_FOUND` when the store does not
   * exist in the caller's workspace.
   */
  async getMemoryStore(
    req: GetManagedMemoryStoreRequest,
    options?: CallOptions
  ): Promise<ManagedMemoryStore> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}`;
    let resp: ManagedMemoryStore | undefined;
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
      resp = parseResponse(respBody, unmarshalManagedMemoryStoreSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Retrieves the current caller's effective memory store permission. Returns PERMISSION_LEVEL_UNSPECIFIED when the caller has no access. */
  async getMemoryStorePermission(
    req: GetMemoryStorePermissionRequest,
    options?: CallOptions
  ): Promise<MemoryStorePermission> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}/permissions/self`;
    let resp: MemoryStorePermission | undefined;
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
      resp = parseResponse(respBody, unmarshalMemoryStorePermissionSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets a session by resource name. */
  async getSession(
    req: GetSessionRequest,
    options?: CallOptions
  ): Promise<Session> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}`;
    let resp: Session | undefined;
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
      resp = parseResponse(respBody, unmarshalSessionSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets a session store by resource name. */
  async getSessionStore(
    req: GetSessionStoreRequest,
    options?: CallOptions
  ): Promise<SessionStore> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}`;
    let resp: SessionStore | undefined;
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
      resp = parseResponse(respBody, unmarshalSessionStoreSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Retrieves the current caller's effective session store permission. Returns PERMISSION_LEVEL_UNSPECIFIED when the caller has no access. */
  async getSessionStorePermission(
    req: GetSessionStorePermissionRequest,
    options?: CallOptions
  ): Promise<SessionStorePermission> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}/permissions/self`;
    let resp: SessionStorePermission | undefined;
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
      resp = parseResponse(respBody, unmarshalSessionStorePermissionSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Grants a READ or WRITE permission on a memory store to a principal. Only the owner or a workspace admin may grant permissions. */
  async grantMemoryStorePermission(
    req: GrantMemoryStorePermissionRequest,
    options?: CallOptions
  ): Promise<GrantMemoryStorePermissionResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}/permissions:grant`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalGrantMemoryStorePermissionRequestSchema
    );
    let resp: GrantMemoryStorePermissionResponse | undefined;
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
        unmarshalGrantMemoryStorePermissionResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Grants a READ or WRITE permission on a session store to a principal. Only the owner or a workspace admin may grant permissions. */
  async grantSessionStorePermission(
    req: GrantSessionStorePermissionRequest,
    options?: CallOptions
  ): Promise<GrantSessionStorePermissionResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}/permissions:grant`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalGrantSessionStorePermissionRequestSchema
    );
    let resp: GrantSessionStorePermissionResponse | undefined;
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
        unmarshalGrantSessionStorePermissionResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Lists memory entries for one actor. An exact `path` returns the actor's entries at that path,
   * ignoring session metadata. Otherwise, `path_prefix` restricts the actor partition. Where the
   * deprecated `session_id` is ignored, each returned entry is the newest for its actor and path.
   * `view` controls whether each returned entry includes memory content.
   */
  async listMemories(
    req: ListManagedMemoryEntriesRequest,
    options?: CallOptions
  ): Promise<ListManagedMemoryEntriesResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/entries`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.actorId !== undefined) {
      params.append('actor_id', req.actorId);
    }
    if (req.pathPrefix !== undefined) {
      params.append('path_prefix', req.pathPrefix);
    }
    if (req.sessionId !== undefined) {
      params.append('session_id', req.sessionId);
    }
    if (req.view !== undefined) {
      params.append('view', req.view);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListManagedMemoryEntriesResponse | undefined;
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
        unmarshalListManagedMemoryEntriesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listMemoriesIter(
    req: ListManagedMemoryEntriesRequest,
    options?: CallOptions
  ): AsyncGenerator<ManagedMemoryEntry> {
    const pageReq: ListManagedMemoryEntriesRequest = {...req};
    for (;;) {
      const resp = await this.listMemories(pageReq, options);
      for (const item of resp.managedMemoryEntries ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Lists explicit memory store grants. Only the owner or a workspace admin may list permissions. */
  async listMemoryStorePermissions(
    req: ListMemoryStorePermissionsRequest,
    options?: CallOptions
  ): Promise<ListMemoryStorePermissionsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/permissions`;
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
    let resp: ListMemoryStorePermissionsResponse | undefined;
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
        unmarshalListMemoryStorePermissionsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listMemoryStorePermissionsIter(
    req: ListMemoryStorePermissionsRequest,
    options?: CallOptions
  ): AsyncGenerator<MemoryStorePermission> {
    const pageReq: ListMemoryStorePermissionsRequest = {...req};
    for (;;) {
      const resp = await this.listMemoryStorePermissions(pageReq, options);
      for (const item of resp.memoryStorePermissions ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Lists memory stores in the caller's workspace. */
  async listMemoryStores(
    req: ListManagedMemoryStoresRequest,
    options?: CallOptions
  ): Promise<ListManagedMemoryStoresResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/memory-stores`;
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
    let resp: ListManagedMemoryStoresResponse | undefined;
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
        unmarshalListManagedMemoryStoresResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listMemoryStoresIter(
    req: ListManagedMemoryStoresRequest,
    options?: CallOptions
  ): AsyncGenerator<ManagedMemoryStore> {
    const pageReq: ListManagedMemoryStoresRequest = {...req};
    for (;;) {
      const resp = await this.listMemoryStores(pageReq, options);
      for (const item of resp.managedMemoryStores ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Lists items in a session. */
  async listSessionItems(
    req: ListSessionItemsRequest,
    options?: CallOptions
  ): Promise<ListSessionItemsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/items`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.orderBy !== undefined) {
      params.append('order_by', req.orderBy);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListSessionItemsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListSessionItemsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listSessionItemsIter(
    req: ListSessionItemsRequest,
    options?: CallOptions
  ): AsyncGenerator<SessionItem> {
    const pageReq: ListSessionItemsRequest = {...req};
    for (;;) {
      const resp = await this.listSessionItems(pageReq, options);
      for (const item of resp.sessionItems ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Lists explicit session store grants. Only the owner or a workspace admin may list permissions. */
  async listSessionStorePermissions(
    req: ListSessionStorePermissionsRequest,
    options?: CallOptions
  ): Promise<ListSessionStorePermissionsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/permissions`;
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
    let resp: ListSessionStorePermissionsResponse | undefined;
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
        unmarshalListSessionStorePermissionsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listSessionStorePermissionsIter(
    req: ListSessionStorePermissionsRequest,
    options?: CallOptions
  ): AsyncGenerator<SessionStorePermission> {
    const pageReq: ListSessionStorePermissionsRequest = {...req};
    for (;;) {
      const resp = await this.listSessionStorePermissions(pageReq, options);
      for (const item of resp.sessionStorePermissions ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Lists session stores. */
  async listSessionStores(
    req: ListSessionStoresRequest,
    options?: CallOptions
  ): Promise<ListSessionStoresResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/session-stores`;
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
    let resp: ListSessionStoresResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListSessionStoresResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listSessionStoresIter(
    req: ListSessionStoresRequest,
    options?: CallOptions
  ): AsyncGenerator<SessionStore> {
    const pageReq: ListSessionStoresRequest = {...req};
    for (;;) {
      const resp = await this.listSessionStores(pageReq, options);
      for (const item of resp.sessionStores ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Lists sessions within a session store. */
  async listSessions(
    req: ListSessionsRequest,
    options?: CallOptions
  ): Promise<ListSessionsResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/sessions`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    if (req.orderBy !== undefined) {
      params.append('order_by', req.orderBy);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListSessionsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListSessionsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listSessionsIter(
    req: ListSessionsRequest,
    options?: CallOptions
  ): AsyncGenerator<Session> {
    const pageReq: ListSessionsRequest = {...req};
    for (;;) {
      const resp = await this.listSessions(pageReq, options);
      for (const item of resp.sessions ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Pops the newest item from a session. */
  async popSessionItem(
    req: PopSessionItemRequest,
    options?: CallOptions
  ): Promise<PopSessionItemResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/items:pop`;
    const body = marshalRequest(
      {...req, parent: undefined},
      marshalPopSessionItemRequestSchema
    );
    let resp: PopSessionItemResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalPopSessionItemResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Removes a principal's explicit READ and WRITE grants on a memory store. Only the owner or a workspace admin may revoke permissions. Ownership and inherited access are unaffected. */
  async revokeMemoryStorePermission(
    req: RevokeMemoryStorePermissionRequest,
    options?: CallOptions
  ): Promise<RevokeMemoryStorePermissionResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}/permissions:revoke`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalRevokeMemoryStorePermissionRequestSchema
    );
    let resp: RevokeMemoryStorePermissionResponse | undefined;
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
        unmarshalRevokeMemoryStorePermissionResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Removes a principal's explicit READ and WRITE grants on a session store. Only the owner or a workspace admin may revoke permissions. Ownership and inherited access are unaffected. */
  async revokeSessionStorePermission(
    req: RevokeSessionStorePermissionRequest,
    options?: CallOptions
  ): Promise<RevokeSessionStorePermissionResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.name)}/permissions:revoke`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalRevokeSessionStorePermissionRequestSchema
    );
    let resp: RevokeSessionStorePermissionResponse | undefined;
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
        unmarshalRevokeSessionStorePermissionResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Searches memory entries by text query for one actor. Returns matching entries and
   * scores ranked by relevance.
   */
  async searchMemories(
    req: SearchManagedMemoryEntriesRequest,
    options?: CallOptions
  ): Promise<SearchManagedMemoryEntriesResponse> {
    if (req.parent === undefined) {
      throw new Error('path parameter "parent" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.parent)}/entries:search`;
    const body = marshalRequest(
      {...req, parent: undefined},
      marshalSearchManagedMemoryEntriesRequestSchema
    );
    let resp: SearchManagedMemoryEntriesResponse | undefined;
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
        unmarshalSearchManagedMemoryEntriesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *searchMemoriesIter(
    req: SearchManagedMemoryEntriesRequest,
    options?: CallOptions
  ): AsyncGenerator<ManagedMemoryEntrySearchResult> {
    const pageReq: SearchManagedMemoryEntriesRequest = {...req};
    for (;;) {
      const resp = await this.searchMemories(pageReq, options);
      for (const item of resp.results ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Updates selected mutable fields on a memory entry. Identity fields are immutable. */
  async updateMemory(
    req: UpdateManagedMemoryEntryRequest,
    options?: CallOptions
  ): Promise<ManagedMemoryEntry> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.managedMemoryEntry?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.managedMemoryEntry === undefined
        ? 'null'
        : marshalRequest(
            req.managedMemoryEntry,
            marshalManagedMemoryEntrySchema
          );
    let resp: ManagedMemoryEntry | undefined;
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
      resp = parseResponse(respBody, unmarshalManagedMemoryEntrySchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Updates a memory store's description and metadata. */
  async updateMemoryStore(
    req: UpdateManagedMemoryStoreRequest,
    options?: CallOptions
  ): Promise<ManagedMemoryStore> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.managedMemoryStore?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.managedMemoryStore === undefined
        ? 'null'
        : marshalRequest(
            req.managedMemoryStore,
            marshalManagedMemoryStoreSchema
          );
    let resp: ManagedMemoryStore | undefined;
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
      resp = parseResponse(respBody, unmarshalManagedMemoryStoreSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Updates a session's mutable fields. */
  async updateSession(
    req: UpdateSessionRequest,
    options?: CallOptions
  ): Promise<Session> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.session?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.session === undefined
        ? 'null'
        : marshalRequest(req.session, marshalSessionSchema);
    let resp: Session | undefined;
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
      resp = parseResponse(respBody, unmarshalSessionSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Updates a session store's description and metadata. */
  async updateSessionStore(
    req: UpdateSessionStoreRequest,
    options?: CallOptions
  ): Promise<SessionStore> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/agents/${encodePathVariable(req.sessionStore?.name ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.sessionStore === undefined
        ? 'null'
        : marshalRequest(req.sessionStore, marshalSessionStoreSchema);
    let resp: SessionStore | undefined;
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
      resp = parseResponse(respBody, unmarshalSessionStoreSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
