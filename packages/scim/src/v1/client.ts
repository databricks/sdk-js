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
  AccountGroup,
  AccountServicePrincipal,
  AccountUser,
  CreateAccountGroupRequest,
  CreateAccountServicePrincipalRequest,
  CreateAccountUserRequest,
  CreateGroupRequest,
  CreateServicePrincipalRequest,
  CreateUserRequest,
  DeleteAccountGroupRequest,
  DeleteAccountServicePrincipalRequest,
  DeleteAccountUserRequest,
  DeleteGroupRequest,
  DeleteServicePrincipalRequest,
  DeleteUserRequest,
  GetAccountGroupRequest,
  GetAccountServicePrincipalRequest,
  GetAccountUserRequest,
  GetGroupRequest,
  GetPasswordPermissionLevelsRequest,
  GetPasswordPermissionLevelsResponse,
  GetPasswordPermissionsRequest,
  GetServicePrincipalRequest,
  GetUserRequest,
  Group,
  ListAccountGroupsRequest,
  ListAccountGroupsResponse,
  ListAccountServicePrincipalsRequest,
  ListAccountServicePrincipalsResponse,
  ListAccountUsersRequest,
  ListAccountUsersResponse,
  ListGroupsRequest,
  ListGroupsResponse,
  ListServicePrincipalResponse,
  ListServicePrincipalsRequest,
  ListUsersRequest,
  ListUsersResponse,
  MeRequest,
  PasswordPermissions,
  PasswordPermissionsRequest,
  PatchAccountGroupRequest,
  PatchAccountServicePrincipalRequest,
  PatchAccountUserRequest,
  PatchGroupRequest,
  PatchServicePrincipalRequest,
  PatchUserRequest,
  ServicePrincipal,
  UpdateAccountGroupRequest,
  UpdateAccountServicePrincipalRequest,
  UpdateAccountUserRequest,
  UpdateGroupRequest,
  UpdateServicePrincipalRequest,
  UpdateUserRequest,
  User,
} from './model';
import {
  marshalCreateAccountGroupRequestSchema,
  marshalCreateAccountServicePrincipalRequestSchema,
  marshalCreateAccountUserRequestSchema,
  marshalCreateGroupRequestSchema,
  marshalCreateServicePrincipalRequestSchema,
  marshalCreateUserRequestSchema,
  marshalPasswordPermissionsRequestSchema,
  marshalPatchAccountGroupRequestSchema,
  marshalPatchAccountServicePrincipalRequestSchema,
  marshalPatchAccountUserRequestSchema,
  marshalPatchGroupRequestSchema,
  marshalPatchServicePrincipalRequestSchema,
  marshalPatchUserRequestSchema,
  marshalUpdateAccountGroupRequestSchema,
  marshalUpdateAccountServicePrincipalRequestSchema,
  marshalUpdateAccountUserRequestSchema,
  marshalUpdateGroupRequestSchema,
  marshalUpdateServicePrincipalRequestSchema,
  marshalUpdateUserRequestSchema,
  unmarshalAccountGroupSchema,
  unmarshalAccountServicePrincipalSchema,
  unmarshalAccountUserSchema,
  unmarshalGetPasswordPermissionLevelsResponseSchema,
  unmarshalGroupSchema,
  unmarshalListAccountGroupsResponseSchema,
  unmarshalListAccountServicePrincipalsResponseSchema,
  unmarshalListAccountUsersResponseSchema,
  unmarshalListGroupsResponseSchema,
  unmarshalListServicePrincipalResponseSchema,
  unmarshalListUsersResponseSchema,
  unmarshalPasswordPermissionsSchema,
  unmarshalServicePrincipalSchema,
  unmarshalUserSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class ScimClient {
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

  /** Creates a group in the Databricks account with a unique name, using the supplied group details. */
  async createAccountGroup(
    req: CreateAccountGroupRequest,
    options?: CallOptions
  ): Promise<AccountGroup> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Groups`;
    const body = marshalRequest(
      {...req, accountId: undefined},
      marshalCreateAccountGroupRequestSchema
    );
    let resp: AccountGroup | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalAccountGroupSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a group from the Databricks account. */
  async deleteAccountGroup(
    req: DeleteAccountGroupRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Groups/${encodePathVariable(req.id)}`;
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

  /** Gets the information for a specific group in the Databricks account. */
  async getAccountGroup(
    req: GetAccountGroupRequest,
    options?: CallOptions
  ): Promise<AccountGroup> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Groups/${encodePathVariable(req.id)}`;
    let resp: AccountGroup | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalAccountGroupSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets all details of the groups associated with the Databricks account. As of 08/22/2025,
   * this endpoint will no longer return members. Instead, members should be retrieved by
   * iterating through `Get group details`. Existing accounts that rely on this attribute
   * will not be impacted and will continue receiving member data as before.
   */
  async listAccountGroups(
    req: ListAccountGroupsRequest,
    options?: CallOptions
  ): Promise<ListAccountGroupsResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Groups`;
    const params = new URLSearchParams();
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    if (req.attributes !== undefined) {
      params.append('attributes', req.attributes);
    }
    if (req.excludedAttributes !== undefined) {
      params.append('excludedAttributes', req.excludedAttributes);
    }
    if (req.startIndex !== undefined) {
      params.append('startIndex', String(req.startIndex));
    }
    if (req.count !== undefined) {
      params.append('count', String(req.count));
    }
    if (req.sortBy !== undefined) {
      params.append('sortBy', req.sortBy);
    }
    if (req.sortOrder !== undefined) {
      params.append('sortOrder', req.sortOrder);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListAccountGroupsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalListAccountGroupsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listAccountGroupsIter(
    req: ListAccountGroupsRequest,
    options?: CallOptions
  ): AsyncGenerator<AccountGroup> {
    const pageReq: ListAccountGroupsRequest = {...req};
    for (;;) {
      const resp = await this.listAccountGroups(pageReq, options);
      const items = resp.resources ?? [];
      for (const item of items) {
        yield item;
      }
      if (items.length === 0) {
        return;
      }
      pageReq.startIndex = (resp.startIndex ?? 0n) + BigInt(items.length);
    }
  }

  /** Partially updates the details of a group. */
  async patchAccountGroup(
    req: PatchAccountGroupRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Groups/${encodePathVariable(req.id)}`;
    const body = marshalRequest(
      {...req, accountId: undefined, id: undefined},
      marshalPatchAccountGroupRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('PATCH', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Updates the details of a group by replacing the entire group entity. */
  async updateAccountGroup(
    req: UpdateAccountGroupRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Groups/${encodePathVariable(req.id ?? '')}`;
    const body = marshalRequest(
      {...req, accountId: undefined, id: undefined},
      marshalUpdateAccountGroupRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('PUT', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Creates a new service principal in the <Databricks> account. */
  async createAccountServicePrincipal(
    req: CreateAccountServicePrincipalRequest,
    options?: CallOptions
  ): Promise<AccountServicePrincipal> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/ServicePrincipals`;
    const body = marshalRequest(
      {...req, accountId: undefined},
      marshalCreateAccountServicePrincipalRequestSchema
    );
    let resp: AccountServicePrincipal | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalAccountServicePrincipalSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a single service principal from the <Databricks> account. */
  async deleteAccountServicePrincipal(
    req: DeleteAccountServicePrincipalRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/ServicePrincipals/${encodePathVariable(req.id)}`;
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

  /** Gets the details for a single service principal in the <Databricks> account. */
  async getAccountServicePrincipal(
    req: GetAccountServicePrincipalRequest,
    options?: CallOptions
  ): Promise<AccountServicePrincipal> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/ServicePrincipals/${encodePathVariable(req.id)}`;
    let resp: AccountServicePrincipal | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalAccountServicePrincipalSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets the set of service principals associated with a <Databricks> account. */
  async listAccountServicePrincipals(
    req: ListAccountServicePrincipalsRequest,
    options?: CallOptions
  ): Promise<ListAccountServicePrincipalsResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/ServicePrincipals`;
    const params = new URLSearchParams();
    if (req.attributes !== undefined) {
      params.append('attributes', req.attributes);
    }
    if (req.count !== undefined) {
      params.append('count', String(req.count));
    }
    if (req.excludedAttributes !== undefined) {
      params.append('excludedAttributes', req.excludedAttributes);
    }
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    if (req.sortBy !== undefined) {
      params.append('sortBy', req.sortBy);
    }
    if (req.sortOrder !== undefined) {
      params.append('sortOrder', req.sortOrder);
    }
    if (req.startIndex !== undefined) {
      params.append('startIndex', String(req.startIndex));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListAccountServicePrincipalsResponse | undefined;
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
        unmarshalListAccountServicePrincipalsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listAccountServicePrincipalsIter(
    req: ListAccountServicePrincipalsRequest,
    options?: CallOptions
  ): AsyncGenerator<AccountServicePrincipal> {
    const pageReq: ListAccountServicePrincipalsRequest = {...req};
    for (;;) {
      const resp = await this.listAccountServicePrincipals(pageReq, options);
      const items = resp.resources ?? [];
      for (const item of items) {
        yield item;
      }
      if (items.length === 0) {
        return;
      }
      pageReq.startIndex = (resp.startIndex ?? 0n) + BigInt(items.length);
    }
  }

  /** Partially updates the details of a single service principal in the <Databricks> account. */
  async patchAccountServicePrincipal(
    req: PatchAccountServicePrincipalRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/ServicePrincipals/${encodePathVariable(req.id)}`;
    const body = marshalRequest(
      {...req, accountId: undefined, id: undefined},
      marshalPatchAccountServicePrincipalRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('PATCH', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /**
   * Updates the details of a single service principal.
   *
   * This action replaces the existing service principal that has the given ID.
   */
  async updateAccountServicePrincipal(
    req: UpdateAccountServicePrincipalRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/ServicePrincipals/${encodePathVariable(req.id ?? '')}`;
    const body = marshalRequest(
      {...req, accountId: undefined, id: undefined},
      marshalUpdateAccountServicePrincipalRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('PUT', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Creates a new user in the <Databricks> account. This new user will also be added to the <Databricks> account. */
  async createAccountUser(
    req: CreateAccountUserRequest,
    options?: CallOptions
  ): Promise<AccountUser> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Users`;
    const body = marshalRequest(
      {...req, accountId: undefined},
      marshalCreateAccountUserRequestSchema
    );
    let resp: AccountUser | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalAccountUserSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a user. Deleting a user from a <Databricks> account also removes objects associated with the user. */
  async deleteAccountUser(
    req: DeleteAccountUserRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Users/${encodePathVariable(req.id)}`;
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

  /** Gets information for a specific user in <Databricks> account. */
  async getAccountUser(
    req: GetAccountUserRequest,
    options?: CallOptions
  ): Promise<AccountUser> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Users/${encodePathVariable(req.id)}`;
    const params = new URLSearchParams();
    if (req.attributes !== undefined) {
      params.append('attributes', req.attributes);
    }
    if (req.count !== undefined) {
      params.append('count', String(req.count));
    }
    if (req.excludedAttributes !== undefined) {
      params.append('excludedAttributes', req.excludedAttributes);
    }
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    if (req.sortBy !== undefined) {
      params.append('sortBy', req.sortBy);
    }
    if (req.sortOrder !== undefined) {
      params.append('sortOrder', req.sortOrder);
    }
    if (req.startIndex !== undefined) {
      params.append('startIndex', String(req.startIndex));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: AccountUser | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalAccountUserSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets details for all the users associated with a <Databricks> account. */
  async listAccountUsers(
    req: ListAccountUsersRequest,
    options?: CallOptions
  ): Promise<ListAccountUsersResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Users`;
    const params = new URLSearchParams();
    if (req.attributes !== undefined) {
      params.append('attributes', req.attributes);
    }
    if (req.count !== undefined) {
      params.append('count', String(req.count));
    }
    if (req.excludedAttributes !== undefined) {
      params.append('excludedAttributes', req.excludedAttributes);
    }
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    if (req.sortBy !== undefined) {
      params.append('sortBy', req.sortBy);
    }
    if (req.sortOrder !== undefined) {
      params.append('sortOrder', req.sortOrder);
    }
    if (req.startIndex !== undefined) {
      params.append('startIndex', String(req.startIndex));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListAccountUsersResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalListAccountUsersResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listAccountUsersIter(
    req: ListAccountUsersRequest,
    options?: CallOptions
  ): AsyncGenerator<AccountUser> {
    const pageReq: ListAccountUsersRequest = {...req};
    for (;;) {
      const resp = await this.listAccountUsers(pageReq, options);
      const items = resp.resources ?? [];
      for (const item of items) {
        yield item;
      }
      if (items.length === 0) {
        return;
      }
      pageReq.startIndex = (resp.startIndex ?? 0n) + BigInt(items.length);
    }
  }

  /**
   * Partially updates a user resource by applying the supplied operations on specific user attributes.
   * The `userName` and `emails` attributes cannot be updated through this API; any supplied changes to them are ignored (no-op).
   */
  async patchAccountUser(
    req: PatchAccountUserRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Users/${encodePathVariable(req.id)}`;
    const body = marshalRequest(
      {...req, accountId: undefined, id: undefined},
      marshalPatchAccountUserRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('PATCH', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /**
   * Replaces a user's information with the data supplied in request.
   * The `userName` and `emails` attributes cannot be updated through this API; any supplied changes to them are ignored (no-op).
   */
  async updateAccountUser(
    req: UpdateAccountUserRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/scim/v2/Users/${encodePathVariable(req.id ?? '')}`;
    const body = marshalRequest(
      {...req, accountId: undefined, id: undefined},
      marshalUpdateAccountUserRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('PUT', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Get details about the current method caller's identity. */
  async me(req: MeRequest, options?: CallOptions): Promise<User> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Me`;
    const params = new URLSearchParams();
    if (req.attributes !== undefined) {
      params.append('attributes', req.attributes);
    }
    if (req.excludedAttributes !== undefined) {
      params.append('excludedAttributes', req.excludedAttributes);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: User | undefined;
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
      resp = parseResponse(respBody, unmarshalUserSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Creates a group in the <Databricks> workspace with a unique name, using the supplied group details. */
  async createGroup(
    req: CreateGroupRequest,
    options?: CallOptions
  ): Promise<Group> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Groups`;
    const body = marshalRequest(req, marshalCreateGroupRequestSchema);
    let resp: Group | undefined;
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
      resp = parseResponse(respBody, unmarshalGroupSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a group from the <Databricks> workspace. */
  async deleteGroup(
    req: DeleteGroupRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Groups/${encodePathVariable(req.id)}`;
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

  /** Gets the information for a specific group in the <Databricks> workspace. */
  async getGroup(req: GetGroupRequest, options?: CallOptions): Promise<Group> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Groups/${encodePathVariable(req.id)}`;
    let resp: Group | undefined;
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
      resp = parseResponse(respBody, unmarshalGroupSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets all details of the groups associated with the <Databricks> workspace. */
  async listGroups(
    req: ListGroupsRequest,
    options?: CallOptions
  ): Promise<ListGroupsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Groups`;
    const params = new URLSearchParams();
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    if (req.attributes !== undefined) {
      params.append('attributes', req.attributes);
    }
    if (req.excludedAttributes !== undefined) {
      params.append('excludedAttributes', req.excludedAttributes);
    }
    if (req.startIndex !== undefined) {
      params.append('startIndex', String(req.startIndex));
    }
    if (req.count !== undefined) {
      params.append('count', String(req.count));
    }
    if (req.sortBy !== undefined) {
      params.append('sortBy', req.sortBy);
    }
    if (req.sortOrder !== undefined) {
      params.append('sortOrder', req.sortOrder);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListGroupsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListGroupsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listGroupsIter(
    req: ListGroupsRequest,
    options?: CallOptions
  ): AsyncGenerator<Group> {
    const pageReq: ListGroupsRequest = {...req};
    for (;;) {
      const resp = await this.listGroups(pageReq, options);
      const items = resp.resources ?? [];
      for (const item of items) {
        yield item;
      }
      if (items.length === 0) {
        return;
      }
      pageReq.startIndex = (resp.startIndex ?? 0n) + BigInt(items.length);
    }
  }

  /** Partially updates the details of a group. */
  async patchGroup(
    req: PatchGroupRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Groups/${encodePathVariable(req.id)}`;
    const body = marshalRequest(
      {...req, id: undefined},
      marshalPatchGroupRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('PATCH', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Updates the details of a group by replacing the entire group entity. */
  async updateGroup(
    req: UpdateGroupRequest,
    options?: CallOptions
  ): Promise<void> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Groups/${encodePathVariable(req.id ?? '')}`;
    const body = marshalRequest(
      {...req, id: undefined},
      marshalUpdateGroupRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('PUT', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Creates a new service principal in the <Databricks> workspace. */
  async createServicePrincipal(
    req: CreateServicePrincipalRequest,
    options?: CallOptions
  ): Promise<ServicePrincipal> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/ServicePrincipals`;
    const body = marshalRequest(
      req,
      marshalCreateServicePrincipalRequestSchema
    );
    let resp: ServicePrincipal | undefined;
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
      resp = parseResponse(respBody, unmarshalServicePrincipalSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Delete a single service principal in the <Databricks> workspace. */
  async deleteServicePrincipal(
    req: DeleteServicePrincipalRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/ServicePrincipals/${encodePathVariable(req.id)}`;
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

  /** Gets the details for a single service principal define in the <Databricks> workspace. */
  async getServicePrincipal(
    req: GetServicePrincipalRequest,
    options?: CallOptions
  ): Promise<ServicePrincipal> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/ServicePrincipals/${encodePathVariable(req.id)}`;
    let resp: ServicePrincipal | undefined;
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
      resp = parseResponse(respBody, unmarshalServicePrincipalSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets the set of service principals associated with a <Databricks> workspace. */
  async listServicePrincipals(
    req: ListServicePrincipalsRequest,
    options?: CallOptions
  ): Promise<ListServicePrincipalResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/ServicePrincipals`;
    const params = new URLSearchParams();
    if (req.attributes !== undefined) {
      params.append('attributes', req.attributes);
    }
    if (req.count !== undefined) {
      params.append('count', String(req.count));
    }
    if (req.excludedAttributes !== undefined) {
      params.append('excludedAttributes', req.excludedAttributes);
    }
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    if (req.sortBy !== undefined) {
      params.append('sortBy', req.sortBy);
    }
    if (req.sortOrder !== undefined) {
      params.append('sortOrder', req.sortOrder);
    }
    if (req.startIndex !== undefined) {
      params.append('startIndex', String(req.startIndex));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListServicePrincipalResponse | undefined;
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
        unmarshalListServicePrincipalResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listServicePrincipalsIter(
    req: ListServicePrincipalsRequest,
    options?: CallOptions
  ): AsyncGenerator<ServicePrincipal> {
    const pageReq: ListServicePrincipalsRequest = {...req};
    for (;;) {
      const resp = await this.listServicePrincipals(pageReq, options);
      const items = resp.resources ?? [];
      for (const item of items) {
        yield item;
      }
      if (items.length === 0) {
        return;
      }
      pageReq.startIndex = (resp.startIndex ?? 0n) + BigInt(items.length);
    }
  }

  /** Partially updates the details of a single service principal in the <Databricks> workspace. */
  async patchServicePrincipal(
    req: PatchServicePrincipalRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/ServicePrincipals/${encodePathVariable(req.id)}`;
    const body = marshalRequest(
      {...req, id: undefined},
      marshalPatchServicePrincipalRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('PATCH', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /**
   * Updates the details of a single service principal.
   *
   * This action replaces the existing service principal with the same name.
   */
  async updateServicePrincipal(
    req: UpdateServicePrincipalRequest,
    options?: CallOptions
  ): Promise<void> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/ServicePrincipals/${encodePathVariable(req.id ?? '')}`;
    const body = marshalRequest(
      {...req, id: undefined},
      marshalUpdateServicePrincipalRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('PUT', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Creates a new user in the <Databricks> workspace. This new user will also be added to the <Databricks> account. */
  async createUser(
    req: CreateUserRequest,
    options?: CallOptions
  ): Promise<User> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Users`;
    const body = marshalRequest(req, marshalCreateUserRequestSchema);
    let resp: User | undefined;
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
      resp = parseResponse(respBody, unmarshalUserSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a user. Deleting a user from a <Databricks> workspace also removes objects associated with the user. */
  async deleteUser(
    req: DeleteUserRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Users/${encodePathVariable(req.id)}`;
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

  /** Gets the permission levels that a user can have on an object. */
  async getPermissionLevels(
    _req: GetPasswordPermissionLevelsRequest,
    options?: CallOptions
  ): Promise<GetPasswordPermissionLevelsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/permissions/authorization/passwords/permissionLevels`;
    let resp: GetPasswordPermissionLevelsResponse | undefined;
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
        unmarshalGetPasswordPermissionLevelsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets the permissions of all passwords. Passwords can inherit permissions from their root object. */
  async getPermissions(
    _req: GetPasswordPermissionsRequest,
    options?: CallOptions
  ): Promise<PasswordPermissions> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/permissions/authorization/passwords`;
    let resp: PasswordPermissions | undefined;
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
      resp = parseResponse(respBody, unmarshalPasswordPermissionsSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets information for a specific user in <Databricks> workspace. */
  async getUser(req: GetUserRequest, options?: CallOptions): Promise<User> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Users/${encodePathVariable(req.id)}`;
    const params = new URLSearchParams();
    if (req.attributes !== undefined) {
      params.append('attributes', req.attributes);
    }
    if (req.count !== undefined) {
      params.append('count', String(req.count));
    }
    if (req.excludedAttributes !== undefined) {
      params.append('excludedAttributes', req.excludedAttributes);
    }
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    if (req.sortBy !== undefined) {
      params.append('sortBy', req.sortBy);
    }
    if (req.sortOrder !== undefined) {
      params.append('sortOrder', req.sortOrder);
    }
    if (req.startIndex !== undefined) {
      params.append('startIndex', String(req.startIndex));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: User | undefined;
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
      resp = parseResponse(respBody, unmarshalUserSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Gets details for all the users associated with a <Databricks> workspace. */
  async listUsers(
    req: ListUsersRequest,
    options?: CallOptions
  ): Promise<ListUsersResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Users`;
    const params = new URLSearchParams();
    if (req.attributes !== undefined) {
      params.append('attributes', req.attributes);
    }
    if (req.count !== undefined) {
      params.append('count', String(req.count));
    }
    if (req.excludedAttributes !== undefined) {
      params.append('excludedAttributes', req.excludedAttributes);
    }
    if (req.filter !== undefined) {
      params.append('filter', req.filter);
    }
    if (req.sortBy !== undefined) {
      params.append('sortBy', req.sortBy);
    }
    if (req.sortOrder !== undefined) {
      params.append('sortOrder', req.sortOrder);
    }
    if (req.startIndex !== undefined) {
      params.append('startIndex', String(req.startIndex));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListUsersResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalListUsersResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listUsersIter(
    req: ListUsersRequest,
    options?: CallOptions
  ): AsyncGenerator<User> {
    const pageReq: ListUsersRequest = {...req};
    for (;;) {
      const resp = await this.listUsers(pageReq, options);
      const items = resp.resources ?? [];
      for (const item of items) {
        yield item;
      }
      if (items.length === 0) {
        return;
      }
      pageReq.startIndex = (resp.startIndex ?? 0n) + BigInt(items.length);
    }
  }

  /**
   * Partially updates a user resource by applying the supplied operations on specific user attributes.
   * The `userName` and `emails` attributes cannot be updated through this API; any supplied changes to them are ignored (no-op).
   */
  async patchUser(req: PatchUserRequest, options?: CallOptions): Promise<void> {
    if (req.id === undefined) {
      throw new Error('path parameter "id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Users/${encodePathVariable(req.id)}`;
    const body = marshalRequest(
      {...req, id: undefined},
      marshalPatchUserRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('PATCH', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Sets permissions on an object, replacing existing permissions if they exist. Deletes all direct permissions if none are specified. Objects can inherit permissions from their root object. */
  async setPermissions(
    req: PasswordPermissionsRequest,
    options?: CallOptions
  ): Promise<PasswordPermissions> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/permissions/authorization/passwords`;
    const body = marshalRequest(req, marshalPasswordPermissionsRequestSchema);
    let resp: PasswordPermissions | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('PUT', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalPasswordPermissionsSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Updates the permissions on all passwords. Passwords can inherit permissions from their root object. */
  async updatePermissions(
    req: PasswordPermissionsRequest,
    options?: CallOptions
  ): Promise<PasswordPermissions> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/permissions/authorization/passwords`;
    const body = marshalRequest(req, marshalPasswordPermissionsRequestSchema);
    let resp: PasswordPermissions | undefined;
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
      resp = parseResponse(respBody, unmarshalPasswordPermissionsSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Replaces a user's information with the data supplied in request.
   * The `userName` and `emails` attributes cannot be updated through this API; any supplied changes to them are ignored (no-op).
   */
  async updateUser(
    req: UpdateUserRequest,
    options?: CallOptions
  ): Promise<void> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/preview/scim/v2/Users/${encodePathVariable(req.id ?? '')}`;
    const body = marshalRequest(
      {...req, id: undefined},
      marshalUpdateUserRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('PUT', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }
}
