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
import {z} from 'zod';
import type {
  CreateCustomerManagedKeyRequest,
  CustomerManagedKey,
  DeleteCustomerManagedKeyRequest,
  GetCustomerManagedKeyRequest,
  ListCustomerManagedKeyRequest,
  ListCustomerManagedKeyResponse,
} from './model';
import {
  marshalCreateCustomerManagedKeyRequestSchema,
  unmarshalCustomerManagedKeySchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class KeyConfigurationsClient {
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
   * Creates a customer-managed key configuration object for an account, specified by ID.
   * This operation uploads a reference to a customer-managed key to <Databricks>.
   * If the key is assigned as a workspace's customer-managed key for managed services,
   * <Databricks> uses the key to encrypt the workspaces notebooks and secrets in the control plane,
   * in addition to Databricks SQL queries and query history. If it is specified as a
   * workspace's customer-managed key for workspace storage, the key encrypts the
   * workspace's root S3 bucket (which contains the workspace's root DBFS and system data)
   * and, optionally, cluster EBS volume data.
   *
   * **Important**: Customer-managed keys are supported only for some deployment types,
   * subscription types, and AWS regions that currently support creation of <Databricks> workspaces.
   *
   * This operation is available only if your account is on the E2 version of the
   * platform or on a select custom plan that allows multiple workspaces per account.
   *
   * **GCP only**: To create a customer-managed key on GCP, you must include the
   * `X-Databricks-GCP-SA-Access-Token` HTTP header in your request. This header must contain
   * a Google Cloud OAuth access token with the `cloud-platform` scope. The Google identity
   * associated with the token must also have the `setIamPermissions` and `getIamPermissions`
   * IAM permissions on the key resource. For details on obtaining this token, see
   * [Authenticate with Google ID tokens](https://docs.databricks.com/gcp/en/dev-tools/auth/authentication-google-id.html).
   */
  async createCustomerManagedKeyPublic(
    req: CreateCustomerManagedKeyRequest,
    options?: CallOptions
  ): Promise<CustomerManagedKey> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/customer-managed-keys`;
    const body = marshalRequest(
      {...req, accountId: undefined},
      marshalCreateCustomerManagedKeyRequestSchema
    );
    let resp: CustomerManagedKey | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalCustomerManagedKeySchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Deletes a customer-managed key configuration object for an account. You cannot delete a configuration that is associated with a running workspace. */
  async deleteCustomerManagedKeyPublic(
    req: DeleteCustomerManagedKeyRequest,
    options?: CallOptions
  ): Promise<CustomerManagedKey> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.customerManagedKeyId === undefined) {
      throw new Error('path parameter "customer_managed_key_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/customer-managed-keys/${encodePathVariable(req.customerManagedKeyId)}`;
    let resp: CustomerManagedKey | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalCustomerManagedKeySchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets a customer-managed key configuration object for an account, specified by ID.
   * This operation uploads a reference to a customer-managed key to <Databricks>.
   * If assigned as a workspace's customer-managed key for managed services, <Databricks> uses the
   * key to encrypt the workspaces notebooks and secrets in the control plane, in addition to
   * Databricks SQL queries and query history. If it is specified as a workspace's
   * customer-managed key for storage, the key encrypts the workspace's root S3 bucket
   * (which contains the workspace's root DBFS and system data) and, optionally, cluster EBS volume data.
   *
   * **Important**: Customer-managed keys are supported only for some deployment types,
   * subscription types, and AWS regions.
   *
   * This operation is available only if your account is on the E2 version of the platform.",
   */
  async getCustomerManagedKeyPublic(
    req: GetCustomerManagedKeyRequest,
    options?: CallOptions
  ): Promise<CustomerManagedKey> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    if (req.customerManagedKeyId === undefined) {
      throw new Error('path parameter "customer_managed_key_id" is required');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/customer-managed-keys/${encodePathVariable(req.customerManagedKeyId)}`;
    let resp: CustomerManagedKey | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalCustomerManagedKeySchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Lists <Databricks> customer-managed key configurations for an account. */
  async listCustomerManagedKeyPublic(
    req: ListCustomerManagedKeyRequest,
    options?: CallOptions
  ): Promise<ListCustomerManagedKeyResponse> {
    if (req.accountId === '') {
      throw new Error('path parameter "accountId" must not be empty');
    }
    const {host, accountId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/accounts/${encodePathVariable(req.accountId ?? accountId ?? '')}/customer-managed-keys`;
    let resp: ListCustomerManagedKeyResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = {
        customerManagedKeys: parseResponse(
          respBody,
          z.array(z.lazy(() => unmarshalCustomerManagedKeySchema))
        ),
      };
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}
