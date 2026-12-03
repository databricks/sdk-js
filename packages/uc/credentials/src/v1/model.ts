// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import JSONBig from 'json-bigint';
import {z} from 'zod';

// JSON codec that writes a bigint as the digits of a JSON number, as in utils.ts.
const jsonBigint = JSONBig({useNativeBigInt: true});

// JSON codec that reads a number of more than 15 characters as its text.
const jsonNumberText = JSONBig({storeAsString: true});

// Reads JSON as JSON.parse does, except that it reads an integer that a double cannot hold
// exactly as the bigint of its digits, which an int64 field reads exactly. Only text with
// 16 digits in a row can hold such an integer.
function parseJson(text: string): unknown {
  const value: unknown = JSON.parse(text);
  return /\d{16}/.test(text)
    ? withExactIntegers(value, jsonNumberText.parse(text) as unknown)
    : value;
}

// Replaces each integer in value that a double cannot hold exactly by the bigint of its
// digits in numberText, the same JSON as jsonNumberText reads it.
function withExactIntegers(value: unknown, numberText: unknown): unknown {
  if (typeof value === 'number') {
    return !Number.isSafeInteger(value) &&
      typeof numberText === 'string' &&
      /^-?\d+$/.test(numberText)
      ? BigInt(numberText)
      : value;
  }
  if (Array.isArray(value)) {
    const items = numberText as unknown[];
    return value.map((item: unknown, i) => withExactIntegers(item, items[i]));
  }
  if (typeof value === 'object' && value !== null) {
    const fields = numberText as Record<string, unknown>;
    return Object.fromEntries(
      Object.entries(value).map(([key, item]: [string, unknown]) => [
        key,
        withExactIntegers(item, fields[key]),
      ])
    );
  }
  return value;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IsolationMode = {
  ISOLATION_MODE_UNSPECIFIED: 'ISOLATION_MODE_UNSPECIFIED',
  ISOLATION_MODE_OPEN: 'ISOLATION_MODE_OPEN',
  ISOLATION_MODE_ISOLATED: 'ISOLATION_MODE_ISOLATED',
} as const;
export type IsolationMode =
  | (typeof IsolationMode)[keyof typeof IsolationMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PathOperation = {
  PATH_READ: 'PATH_READ',
  PATH_READ_WRITE: 'PATH_READ_WRITE',
  PATH_CREATE_TABLE: 'PATH_CREATE_TABLE',
} as const;
export type PathOperation =
  | (typeof PathOperation)[keyof typeof PathOperation]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TableOperation = {
  READ: 'READ',
  READ_WRITE: 'READ_WRITE',
} as const;
export type TableOperation =
  | (typeof TableOperation)[keyof typeof TableOperation]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const VolumeOperation = {
  READ_VOLUME: 'READ_VOLUME',
  WRITE_VOLUME: 'WRITE_VOLUME',
} as const;
export type VolumeOperation =
  | (typeof VolumeOperation)[keyof typeof VolumeOperation]
  | (string & {});

/** A enum represents the result of the file operation */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ValidateCredentialRequest_Result = {
  PASS: 'PASS',
  FAIL: 'FAIL',
  SKIP: 'SKIP',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ValidateCredentialRequest_Result =
  | (typeof ValidateCredentialRequest_Result)[keyof typeof ValidateCredentialRequest_Result]
  | (string & {});

/**
 * A enum represents the file operation performed on the external location
 * with the storage credential
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ValidateStorageCredentialRequest_FileOperation = {
  LIST: 'LIST',
  READ: 'READ',
  WRITE: 'WRITE',
  DELETE: 'DELETE',
  PATH_EXISTS: 'PATH_EXISTS',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ValidateStorageCredentialRequest_FileOperation =
  | (typeof ValidateStorageCredentialRequest_FileOperation)[keyof typeof ValidateStorageCredentialRequest_FileOperation]
  | (string & {});

/** A enum represents the result of the file operation */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ValidateStorageCredentialRequest_Result = {
  PASS: 'PASS',
  FAIL: 'FAIL',
  SKIP: 'SKIP',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ValidateStorageCredentialRequest_Result =
  | (typeof ValidateStorageCredentialRequest_Result)[keyof typeof ValidateStorageCredentialRequest_Result]
  | (string & {});

export interface AccountsCreateStorageCredentialRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
  credentialInfo?: CreateAccountsStorageCredential | undefined;
  /**
   * Optional, default false.
   * Supplying true to this argument skips validation of the created set of credentials.
   */
  skipValidation?: boolean | undefined;
}

export interface AccountsCreateStorageCredentialResponse {
  credentialInfo?: StorageCredentialInfo | undefined;
}

/** Deletes a storage credential for an account */
export interface AccountsDeleteStorageCredentialRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
  /** Name of the storage credential. */
  nameArg?: string | undefined;
  /** Force deletion even if the Storage Credential is not empty. Default is false. */
  force?: boolean | undefined;
}

/** The storage credential was successfully deleted. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AccountsDeleteStorageCredentialResponse {}

/** Retrieves a single storage credential */
export interface AccountsGetStorageCredentialRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
  /** Required. Name of the storage credential. */
  nameArg?: string | undefined;
}

/** The storage credential was successfully retrieved. */
export interface AccountsGetStorageCredentialResponse {
  credentialInfo?: StorageCredentialInfo | undefined;
}

/** Lists all storage credentials for the given account and metastore */
export interface AccountsListStorageCredentialsRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
}

/** The metastore storage credentials were successfully returned. */
export interface AccountsListStorageCredentialsResponse {
  /** An array of metastore storage credentials. */
  storageCredentials?: StorageCredentialInfo[] | undefined;
}

/** The storage credential to update. */
export interface AccountsUpdateStorageCredentialRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
  /** Name of the storage credential. */
  nameArg?: string | undefined;
  credentialInfo?: UpdateAccountsStorageCredential | undefined;
  /** Optional. Supplying true to this argument skips validation of the updated set of credentials. */
  skipValidation?: boolean | undefined;
}

/** The storage credential was successfully updated. */
export interface AccountsUpdateStorageCredentialResponse {
  credentialInfo?: StorageCredentialInfo | undefined;
}

export interface AwsCredentials {
  creds?: {$case: 'stsRole'; stsRole: AwsCredentials_StsRole} | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AwsCredentials_StsRole {
  /** The Amazon Resource Name (ARN) of the cross account IAM role. */
  roleArn?: string | undefined;
}

/** The AWS IAM role configuration */
export interface AwsIamRole {
  /** The Amazon Resource Name (ARN) of the AWS IAM role used to vend temporary credentials. */
  roleArn?: string | undefined;
  /**
   * The Amazon Resource Name (ARN) of the AWS IAM user managed by <Databricks>.
   * This is the identity that is going to assume the AWS IAM role.
   */
  unityCatalogIamArn?: string | undefined;
  /** The external ID used in role assumption to prevent the confused deputy problem. */
  externalId?: string | undefined;
}

/**
 * Azure Active Directory token, essentially the Oauth token for Azure Service Principal or Managed
 * Identity.
 * Read more at https://learn.microsoft.com/en-us/azure/databricks/dev-tools/api/latest/aad/service-prin-aad-token
 */
export interface AzureActiveDirectoryToken {
  /** Opaque token that contains claims that you can use in Azure Active Directory to access cloud services. */
  aadToken?: string | undefined;
}

/** The Azure managed identity configuration. */
export interface AzureManagedIdentity {
  /**
   * The Azure resource ID of the Azure Databricks Access Connector. Use the format
   * `/subscriptions/{guid}/resourceGroups/{rg-name}/providers/Microsoft.Databricks/accessConnectors/{connector-name}`.
   */
  accessConnectorId?: string | undefined;
  /**
   * The Azure resource ID of the managed identity. Use the format,
   * `/subscriptions/{guid}/resourceGroups/{rg-name}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identity-name}`
   * This is only available for user-assgined identities. For system-assigned identities, the access_connector_id is used to identify the identity.
   * If this field is not provided, then we assume the AzureManagedIdentity is using the system-assigned identity.
   */
  managedIdentityId?: string | undefined;
  /** The <Databricks> internal ID that represents this managed identity. */
  credentialId?: string | undefined;
}

/** The Azure service principal configuration. Only applicable when purpose is **STORAGE**. */
export interface AzureServicePrincipal {
  /** The directory ID corresponding to the Azure Active Directory (AAD) tenant of the application. */
  directoryId?: string | undefined;
  /** The application ID of the application registration within the referenced AAD tenant. */
  applicationId?: string | undefined;
  /** The client secret generated for the above app ID in AAD. */
  clientSecret?: string | undefined;
}

/**
 * Azure temporary credentials for API authentication.
 * Read more at https://docs.microsoft.com/en-us/rest/api/storageservices/create-user-delegation-sas
 */
export interface AzureUserDelegationSas {
  /** The signed URI (SAS Token) used to access blob services for a given path */
  sasToken?: string | undefined;
}

/**
 * The Cloudflare API token configuration.
 * Read more at https://developers.cloudflare.com/r2/api/s3/tokens/
 */
export interface CloudflareApiToken {
  /** The access key ID associated with the API token. */
  accessKeyId?: string | undefined;
  /** The secret access token generated for the above access key ID. */
  secretAccessKey?: string | undefined;
  /** The ID of the account associated with the API token. */
  accountId?: string | undefined;
}

/**
 * A storage credential represents an authentication and authorization mechanism for accessing
 * data stored on your cloud tenant. It holds exactly one cloud credential, for example an AWS
 * IAM role, an Azure managed identity or service principal, or a GCP service account. Only the
 * field for the selected credential type is set in requests and responses.
 */
export interface CreateAccountsStorageCredential {
  /**
   * The credential name. The name must be unique among storage and service
   * credentials within the metastore.
   */
  name?: string | undefined;
  /** (--[Create:REQ, Update:OPT] The long-lived cloud credential.--) */
  credential?:
    | {
        $case: 'awsIamRole';
        /** The AWS IAM role configuration. */
        awsIamRole: AwsIamRole;
      }
    | {
        $case: 'azureServicePrincipal';
        /** The Azure service principal configuration. */
        azureServicePrincipal: AzureServicePrincipal;
      }
    | {
        $case: 'gcpServiceAccountKey';
        /** The GCP service account key configuration. */
        gcpServiceAccountKey: GcpServiceAccountKey;
      }
    | {
        $case: 'azureManagedIdentity';
        /** The Azure managed identity configuration. */
        azureManagedIdentity: AzureManagedIdentity;
      }
    | {
        $case: 'databricksGcpServiceAccount';
        /** The <Databricks> managed GCP service account configuration. */
        databricksGcpServiceAccount: DatabricksGcpServiceAccount;
      }
    | {
        $case: 'cloudflareApiToken';
        /** The Cloudflare API token configuration. */
        cloudflareApiToken: CloudflareApiToken;
      }
    | undefined;
  /** Comment associated with the credential. */
  comment?: string | undefined;
  /**
   * Whether the credential is usable only for read operations. Only applicable
   * when purpose is **STORAGE**.
   */
  readOnly?: boolean | undefined;
  /** Username of current owner of credential. */
  owner?: string | undefined;
  /** The unique identifier of the credential. */
  id?: string | undefined;
  /** Unique identifier of the parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this credential was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of credential creator. */
  createdBy?: string | undefined;
  /** Time at which this credential was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the credential. */
  updatedBy?: string | undefined;
  /**
   * Whether this credential is the current metastore's root storage credential.
   * Only applicable when purpose is **STORAGE**.
   */
  usedForManagedStorage?: boolean | undefined;
  /** The full name of the credential. */
  fullName?: string | undefined;
  /**
   * Whether the current securable is accessible from all workspaces or a
   * specific set of workspaces.
   */
  isolationMode?: IsolationMode | undefined;
}

export interface CreateCredentialAwsCredentials {
  creds?: {$case: 'stsRole'; stsRole: AwsCredentials_StsRole} | undefined;
}

export interface CreateCredentialRequest {
  /**
   * Optional. Supplying true to this argument skips validation of the created
   * set of credentials.
   */
  skipValidation?: boolean | undefined;
  /**
   * The credential name. The name must be unique among storage and service
   * credentials within the metastore.
   */
  name?: string | undefined;
  /** (--[Create:REQ, Update:OPT] The long-lived cloud credential.--) */
  credential?:
    | {
        $case: 'awsIamRole';
        /** The AWS IAM role configuration. */
        awsIamRole: AwsIamRole;
      }
    | {
        $case: 'azureServicePrincipal';
        /** The Azure service principal configuration. */
        azureServicePrincipal: AzureServicePrincipal;
      }
    | {
        $case: 'gcpServiceAccountKey';
        /** The GCP service account key configuration. */
        gcpServiceAccountKey: GcpServiceAccountKey;
      }
    | {
        $case: 'azureManagedIdentity';
        /** The Azure managed identity configuration. */
        azureManagedIdentity: AzureManagedIdentity;
      }
    | {
        $case: 'databricksGcpServiceAccount';
        /** The <Databricks> managed GCP service account configuration. */
        databricksGcpServiceAccount: DatabricksGcpServiceAccount;
      }
    | {
        $case: 'cloudflareApiToken';
        /** The Cloudflare API token configuration. */
        cloudflareApiToken: CloudflareApiToken;
      }
    | undefined;
  /** Comment associated with the credential. */
  comment?: string | undefined;
  /**
   * Whether the credential is usable only for read operations. Only applicable
   * when purpose is **STORAGE**.
   */
  readOnly?: boolean | undefined;
  /** Username of current owner of credential. */
  owner?: string | undefined;
  /** The unique identifier of the credential. */
  id?: string | undefined;
  /** Unique identifier of the parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this credential was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of credential creator. */
  createdBy?: string | undefined;
  /** Time at which this credential was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the credential. */
  updatedBy?: string | undefined;
  /**
   * Whether this credential is the current metastore's root storage credential.
   * Only applicable when purpose is **STORAGE**.
   */
  usedForManagedStorage?: boolean | undefined;
  /** The full name of the credential. */
  fullName?: string | undefined;
  /**
   * Whether the current securable is accessible from all workspaces or a
   * specific set of workspaces.
   */
  isolationMode?: IsolationMode | undefined;
}

export interface CreateCredentialsRequest {
  accountId?: string | undefined;
  /** The human-readable name of the credential configuration object. */
  credentialsName?: string | undefined;
  /** (-- NOTE(austin) This oneof is a future-looking definition when we add other clouds --) */
  cloudCredentials?:
    | {$case: 'awsCredentials'; awsCredentials: CreateCredentialAwsCredentials}
    | undefined;
}

export interface CreateStorageCredentialRequest {
  /** Supplying true to this argument skips validation of the created credential. */
  skipValidation?: boolean | undefined;
  /**
   * The credential name. The name must be unique among storage and service
   * credentials within the metastore.
   */
  name?: string | undefined;
  /** (--[Create:REQ, Update:OPT] The long-lived cloud credential.--) */
  credential?:
    | {
        $case: 'awsIamRole';
        /** The AWS IAM role configuration. */
        awsIamRole: AwsIamRole;
      }
    | {
        $case: 'azureServicePrincipal';
        /** The Azure service principal configuration. */
        azureServicePrincipal: AzureServicePrincipal;
      }
    | {
        $case: 'gcpServiceAccountKey';
        /** The GCP service account key configuration. */
        gcpServiceAccountKey: GcpServiceAccountKey;
      }
    | {
        $case: 'azureManagedIdentity';
        /** The Azure managed identity configuration. */
        azureManagedIdentity: AzureManagedIdentity;
      }
    | {
        $case: 'databricksGcpServiceAccount';
        /** The <Databricks> managed GCP service account configuration. */
        databricksGcpServiceAccount: DatabricksGcpServiceAccount;
      }
    | {
        $case: 'cloudflareApiToken';
        /** The Cloudflare API token configuration. */
        cloudflareApiToken: CloudflareApiToken;
      }
    | undefined;
  /** Comment associated with the credential. */
  comment?: string | undefined;
  /**
   * Whether the credential is usable only for read operations. Only applicable
   * when purpose is **STORAGE**.
   */
  readOnly?: boolean | undefined;
  /** Username of current owner of credential. */
  owner?: string | undefined;
  /** The unique identifier of the credential. */
  id?: string | undefined;
  /** Unique identifier of the parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this credential was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of credential creator. */
  createdBy?: string | undefined;
  /** Time at which this credential was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the credential. */
  updatedBy?: string | undefined;
  /**
   * Whether this credential is the current metastore's root storage credential.
   * Only applicable when purpose is **STORAGE**.
   */
  usedForManagedStorage?: boolean | undefined;
  /** The full name of the credential. */
  fullName?: string | undefined;
  /**
   * Whether the current securable is accessible from all workspaces or a
   * specific set of workspaces.
   */
  isolationMode?: IsolationMode | undefined;
}

/**
 * A storage credential represents an authentication and authorization mechanism for accessing
 * data stored on your cloud tenant. It holds exactly one cloud credential, for example an AWS
 * IAM role, an Azure managed identity or service principal, or a GCP service account. Only the
 * field for the selected credential type is set in requests and responses.
 */
export interface CredentialInfo {
  /**
   * The credential name. The name must be unique among storage and service
   * credentials within the metastore.
   */
  name?: string | undefined;
  /** (--[Create:REQ, Update:OPT] The long-lived cloud credential.--) */
  credential?:
    | {
        $case: 'awsIamRole';
        /** The AWS IAM role configuration. */
        awsIamRole: AwsIamRole;
      }
    | {
        $case: 'azureServicePrincipal';
        /** The Azure service principal configuration. */
        azureServicePrincipal: AzureServicePrincipal;
      }
    | {
        $case: 'gcpServiceAccountKey';
        /** The GCP service account key configuration. */
        gcpServiceAccountKey: GcpServiceAccountKey;
      }
    | {
        $case: 'azureManagedIdentity';
        /** The Azure managed identity configuration. */
        azureManagedIdentity: AzureManagedIdentity;
      }
    | {
        $case: 'databricksGcpServiceAccount';
        /** The <Databricks> managed GCP service account configuration. */
        databricksGcpServiceAccount: DatabricksGcpServiceAccount;
      }
    | {
        $case: 'cloudflareApiToken';
        /** The Cloudflare API token configuration. */
        cloudflareApiToken: CloudflareApiToken;
      }
    | undefined;
  /** Comment associated with the credential. */
  comment?: string | undefined;
  /**
   * Whether the credential is usable only for read operations. Only applicable
   * when purpose is **STORAGE**.
   */
  readOnly?: boolean | undefined;
  /** Username of current owner of credential. */
  owner?: string | undefined;
  /** The unique identifier of the credential. */
  id?: string | undefined;
  /** Unique identifier of the parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this credential was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of credential creator. */
  createdBy?: string | undefined;
  /** Time at which this credential was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the credential. */
  updatedBy?: string | undefined;
  /**
   * Whether this credential is the current metastore's root storage credential.
   * Only applicable when purpose is **STORAGE**.
   */
  usedForManagedStorage?: boolean | undefined;
  /** The full name of the credential. */
  fullName?: string | undefined;
  /**
   * Whether the current securable is accessible from all workspaces or a
   * specific set of workspaces.
   */
  isolationMode?: IsolationMode | undefined;
}

export interface Credentials {
  /** <Databricks> credential configuration ID. */
  credentialsId?: string | undefined;
  /** The <Databricks> account ID that hosts the credential. */
  accountId?: string | undefined;
  /** (-- NOTE(austin) This oneof is a future-looking definition when we add other clouds --) */
  cloudCredentials?:
    | {$case: 'awsCredentials'; awsCredentials: AwsCredentials}
    | undefined;
  /** The human-readable name of the credential configuration object. */
  credentialsName?: string | undefined;
  /** Time in epoch milliseconds when the credential was created. */
  creationTime?: bigint | undefined;
}

/**
 * GCP long-lived credential.
 * <Databricks>-created Google Cloud Storage service account.
 */
export interface DatabricksGcpServiceAccount {
  /** The email of the service account. */
  email?: string | undefined;
  /** The ID that represents the private key for this Service Account */
  privateKeyId?: string | undefined;
  /** The <Databricks> internal ID that represents this managed identity. */
  credentialId?: string | undefined;
}

export interface DeleteCredentialRequest {
  /** Name of the credential. */
  nameArg?: string | undefined;
  /**
   * Force deletion even if there are dependent services (when purpose is
   * **SERVICE**) or dependent external locations and external tables (when
   * purpose is **STORAGE**).
   */
  force?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteCredentialResponse {}

export interface DeleteCredentialsRequest {
  /** Databricks Account API credential configuration ID */
  credentialsId?: string | undefined;
  accountId?: string | undefined;
}

export interface DeleteStorageCredentialRequest {
  /** Name of the storage credential. */
  nameArg?: string | undefined;
  /**
   * Force deletion even if there are dependent external locations or external
   * tables.
   */
  force?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteStorageCredentialResponse {}

/**
 * GCP temporary credentials for API authentication.
 * Read more at https://developers.google.com/identity/protocols/oauth2/service-account
 */
export interface GcpOauthToken {
  /** The OAuth 2.0 access token to pass as a bearer token to Google Cloud APIs. */
  oauthToken?: string | undefined;
}

/**
 * GCP long-lived credential.
 * GCP Service Account.
 */
export interface GcpServiceAccountKey {
  /** The email of the service account. */
  email?: string | undefined;
  /** The ID of the service account's private key. */
  privateKeyId?: string | undefined;
  /** The service account's RSA private key. */
  privateKey?: string | undefined;
}

export interface GenerateTemporaryPathCredentialRequest {
  /** URL for path-based access. */
  url?: string | undefined;
  /** The operation being performed on the path. */
  operation?: PathOperation | undefined;
  /**
   * Optional. When set to true, the service will not validate that the generated
   * credentials can perform write operations, therefore no new paths will be created
   * and the response will not contain valid credentials. Defaults to false.
   */
  dryRun?: boolean | undefined;
}

export interface GenerateTemporaryPathCredentialResponse {
  /** The temporary credential. */
  credentials?:
    | {
        $case: 'awsTempCredentials';
        /** Temporary AWS credentials that can be used to sign AWS API requests. */
        awsTempCredentials: TemporaryAwsCredentials;
      }
    | {
        $case: 'azureUserDelegationSas';
        /** An Azure user delegation shared access signature (SAS) that grants access to the requested storage path. */
        azureUserDelegationSas: AzureUserDelegationSas;
      }
    | {
        $case: 'gcpOauthToken';
        /** A GCP OAuth 2.0 access token that is issued for the credential's service account. */
        gcpOauthToken: GcpOauthToken;
      }
    | {
        $case: 'azureAad';
        /** A Microsoft Entra ID (formerly Azure Active Directory) token that is issued for the credential's identity. */
        azureAad: AzureActiveDirectoryToken;
      }
    | {
        $case: 'r2TempCredentials';
        /** Temporary Cloudflare R2 credentials that can be used with the R2 S3-compatible API. */
        r2TempCredentials: R2Credentials;
      }
    | undefined;
  /**
   * Server time when the credential will expire, in epoch milliseconds.
   * The API client is advised to cache the credential given this expiration time.
   */
  expirationTime?: bigint | undefined;
  /** The URL of the storage path accessible by the temporary credential. */
  url?: string | undefined;
}

export interface GenerateTemporaryServiceCredentialRequest {
  /** The name of the service credential used to generate a temporary credential */
  credentialName?: string | undefined;
  options?:
    | {
        $case: 'azureOptions';
        /**
         * Options for an Azure service credential. They are required when the service credential uses an Azure managed
         * identity.
         */
        azureOptions: GenerateTemporaryServiceCredentialRequest_AzureOptions;
      }
    | {
        $case: 'gcpOptions';
        /**
         * Options for a GCP service credential. They are required when the service credential uses a <Databricks>-managed GCP
         * service account.
         */
        gcpOptions: GenerateTemporaryServiceCredentialRequest_GcpOptions;
      }
    | undefined;
}

/** The Azure cloud options to customize the requested temporary credential */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface GenerateTemporaryServiceCredentialRequest_AzureOptions {
  /**
   * The resources to which the temporary Azure credential should apply. These resources
   * are the scopes that are passed to the token provider (see https://learn.microsoft.com/python/api/azure-core/azure.core.credentials.tokencredential?view=azure-python).
   * Exactly one resource is supported, and its URL must end with the `.default` scope.
   */
  resources?: string[] | undefined;
}

/** The GCP cloud options to customize the requested temporary credential */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface GenerateTemporaryServiceCredentialRequest_GcpOptions {
  /**
   * The scopes to which the temporary GCP credential should apply. These resources
   * are the scopes that are passed to the token provider (see
   * https://google-auth.readthedocs.io/en/latest/reference/google.auth.html#google.auth.credentials.Credentials).
   * Each scope must be a Google OAuth 2.0 scope URL on the `googleapis.com` or `www.googleapis.com` host.
   */
  scopes?: string[] | undefined;
}

export interface GenerateTemporaryTableCredentialRequest {
  /** UUID of the table to read or write. */
  tableId?: string | undefined;
  /**
   * The operation performed against the table data, either READ or READ_WRITE. If READ_WRITE is specified,
   * the credentials returned will have write permissions, otherwise, it will be read only.
   */
  operation?: TableOperation | undefined;
}

export interface GenerateTemporaryTableCredentialResponse {
  /** The temporary credential. */
  credentials?:
    | {
        $case: 'awsTempCredentials';
        /** Temporary AWS credentials that can be used to sign AWS API requests. */
        awsTempCredentials: TemporaryAwsCredentials;
      }
    | {
        $case: 'azureUserDelegationSas';
        /** An Azure user delegation shared access signature (SAS) that grants access to the requested storage path. */
        azureUserDelegationSas: AzureUserDelegationSas;
      }
    | {
        $case: 'gcpOauthToken';
        /** A GCP OAuth 2.0 access token that is issued for the credential's service account. */
        gcpOauthToken: GcpOauthToken;
      }
    | {
        $case: 'azureAad';
        /** A Microsoft Entra ID (formerly Azure Active Directory) token that is issued for the credential's identity. */
        azureAad: AzureActiveDirectoryToken;
      }
    | {
        $case: 'r2TempCredentials';
        /** Temporary Cloudflare R2 credentials that can be used with the R2 S3-compatible API. */
        r2TempCredentials: R2Credentials;
      }
    | undefined;
  /**
   * Server time when the credential will expire, in epoch milliseconds.
   * The API client is advised to cache the credential given this expiration time.
   */
  expirationTime?: bigint | undefined;
  /** The URL of the storage path accessible by the temporary credential. */
  url?: string | undefined;
}

/** Generate volume credentials RPC */
export interface GenerateTemporaryVolumeCredentialRequest {
  /** Id of the volume to read or write. */
  volumeId?: string | undefined;
  /**
   * The operation performed against the volume data, either READ_VOLUME or WRITE_VOLUME. If WRITE_VOLUME is specified,
   * the credentials returned will have write permissions, otherwise, it will be read only.
   */
  operation?: VolumeOperation | undefined;
}

export interface GenerateTemporaryVolumeCredentialResponse {
  /** The temporary credential. */
  credentials?:
    | {
        $case: 'awsTempCredentials';
        /** Temporary AWS credentials that can be used to sign AWS API requests. */
        awsTempCredentials: TemporaryAwsCredentials;
      }
    | {
        $case: 'azureUserDelegationSas';
        /** An Azure user delegation shared access signature (SAS) that grants access to the requested storage path. */
        azureUserDelegationSas: AzureUserDelegationSas;
      }
    | {
        $case: 'gcpOauthToken';
        /** A GCP OAuth 2.0 access token that is issued for the credential's service account. */
        gcpOauthToken: GcpOauthToken;
      }
    | {
        $case: 'azureAad';
        /** A Microsoft Entra ID (formerly Azure Active Directory) token that is issued for the credential's identity. */
        azureAad: AzureActiveDirectoryToken;
      }
    | {
        $case: 'r2TempCredentials';
        /** Temporary Cloudflare R2 credentials that can be used with the R2 S3-compatible API. */
        r2TempCredentials: R2Credentials;
      }
    | undefined;
  /**
   * Server time when the credential will expire, in epoch milliseconds.
   * The API client is advised to cache the credential given this expiration time.
   */
  expirationTime?: bigint | undefined;
  /** The URL of the storage path accessible by the temporary credential. */
  url?: string | undefined;
}

export interface GetCredentialRequest {
  /** Name of the credential. */
  nameArg?: string | undefined;
}

export interface GetCredentialsRequest {
  /** Credential configuration ID */
  credentialsId?: string | undefined;
  accountId?: string | undefined;
}

/**
 * TODO(UC-1710): The legacy /storage-credentials API is being deprecated.
 * Please use the new consolidated /credentials API instead.
 * See https://github.com/databricks-eng/universe/pull/857047#discussion_r1924779791 for an example of a case when that wasn't possible.
 */
export interface GetStorageCredentialRequest {
  /** Name of the storage credential. */
  nameArg?: string | undefined;
}

export interface ListCredentialsPublicRequest {
  accountId?: string | undefined;
}

/**
 * ListCredentialsRequest is used to list credentials in the metastore.
 * Returns an array of credentials (as CredentialInfo objects). The array is
 * limited to the credentials that the caller has permission to access. If the
 * caller is a metastore admin, retrieval of credentials is unrestricted.
 *
 * There is no guarantee of a specific ordering of the elements in the array.
 */
export interface ListCredentialsRequest {
  /**
   * Whether to include credentials not bound to the workspace.
   * Effective only if the user has permission to update the credential–workspace binding.
   */
  includeUnbound?: boolean | undefined;
  /**
   * Maximum number of credentials to return.
   * - If not set, the default max page size is used.
   * - When set to a value greater than 0, the page length is the minimum of
   * this value and a server-configured value.
   * - When set to 0, the page length is set to a server-configured value
   * (recommended).
   * - When set to a value less than 0, an invalid parameter error is
   * returned.
   */
  maxResults?: number | undefined;
  /** Opaque token to retrieve the next page of results. */
  pageToken?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ListCredentialsRequest_Response {
  credentials?: CredentialInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no
   * more pages.
   * __page_token__ should be set to this value for the next request (for the
   * next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface ListCredentialsResponse {
  credentials?: Credentials[] | undefined;
}

export interface ListStorageCredentialsRequest {
  /**
   * Whether to include credentials not bound to the workspace.
   * Effective only if the user has permission to update the credential–workspace binding.
   */
  includeUnbound?: boolean | undefined;
  /**
   * Maximum number of storage credentials to return.
   * If not set, all the storage credentials are returned (not recommended).
   * - when set to a value greater than 0, the page length is the minimum of
   * this value and a server configured value;
   * - when set to 0, the page length is set to a server configured value
   * (recommended);
   * - when set to a value less than 0, an invalid parameter error is returned;
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListStorageCredentialsResponse {
  storageCredentials?: StorageCredentialInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no
   * more pages.
   * __page_token__ should be set to this value for the next request (for the
   * next page of results).
   */
  nextPageToken?: string | undefined;
}

/**
 * R2 temporary credentials for API authentication.
 * Read more at https://developers.cloudflare.com/r2/api/s3/tokens/.
 */
export interface R2Credentials {
  /** The access key ID that identifies the temporary credentials. */
  accessKeyId?: string | undefined;
  /** The secret access key associated with the access key. */
  secretAccessKey?: string | undefined;
  /** The generated JWT that users must pass to use the temporary credentials. */
  sessionToken?: string | undefined;
}

/**
 * A storage credential represents an authentication and authorization mechanism for accessing
 * data stored on your cloud tenant. It holds exactly one cloud credential, for example an AWS
 * IAM role, an Azure managed identity or service principal, or a GCP service account. Only the
 * field for the selected credential type is set in requests and responses.
 */
export interface StorageCredentialInfo {
  /**
   * The credential name. The name must be unique among storage and service
   * credentials within the metastore.
   */
  name?: string | undefined;
  /** (--[Create:REQ, Update:OPT] The long-lived cloud credential.--) */
  credential?:
    | {
        $case: 'awsIamRole';
        /** The AWS IAM role configuration. */
        awsIamRole: AwsIamRole;
      }
    | {
        $case: 'azureServicePrincipal';
        /** The Azure service principal configuration. */
        azureServicePrincipal: AzureServicePrincipal;
      }
    | {
        $case: 'gcpServiceAccountKey';
        /** The GCP service account key configuration. */
        gcpServiceAccountKey: GcpServiceAccountKey;
      }
    | {
        $case: 'azureManagedIdentity';
        /** The Azure managed identity configuration. */
        azureManagedIdentity: AzureManagedIdentity;
      }
    | {
        $case: 'databricksGcpServiceAccount';
        /** The <Databricks> managed GCP service account configuration. */
        databricksGcpServiceAccount: DatabricksGcpServiceAccount;
      }
    | {
        $case: 'cloudflareApiToken';
        /** The Cloudflare API token configuration. */
        cloudflareApiToken: CloudflareApiToken;
      }
    | undefined;
  /** Comment associated with the credential. */
  comment?: string | undefined;
  /**
   * Whether the credential is usable only for read operations. Only applicable
   * when purpose is **STORAGE**.
   */
  readOnly?: boolean | undefined;
  /** Username of current owner of credential. */
  owner?: string | undefined;
  /** The unique identifier of the credential. */
  id?: string | undefined;
  /** Unique identifier of the parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this credential was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of credential creator. */
  createdBy?: string | undefined;
  /** Time at which this credential was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the credential. */
  updatedBy?: string | undefined;
  /**
   * Whether this credential is the current metastore's root storage credential.
   * Only applicable when purpose is **STORAGE**.
   */
  usedForManagedStorage?: boolean | undefined;
  /** The full name of the credential. */
  fullName?: string | undefined;
  /**
   * Whether the current securable is accessible from all workspaces or a
   * specific set of workspaces.
   */
  isolationMode?: IsolationMode | undefined;
}

/**
 * AWS temporary credentials for API authentication.
 * Read more at https://docs.aws.amazon.com/STS/latest/APIReference/API_Credentials.html.
 */
export interface TemporaryAwsCredentials {
  /** The access key ID that identifies the temporary credentials. */
  accessKeyId?: string | undefined;
  /** The secret access key that can be used to sign AWS API requests. */
  secretAccessKey?: string | undefined;
  /** The token that users must pass to AWS API to use the temporary credentials. */
  sessionToken?: string | undefined;
  /**
   * The Amazon Resource Name (ARN) of the S3 access point for
   * temporary credentials related the external location.
   */
  accessPoint?: string | undefined;
}

export interface TemporaryCredentials {
  /** The temporary credential. */
  credentials?:
    | {
        $case: 'awsTempCredentials';
        /** Temporary AWS credentials that can be used to sign AWS API requests. */
        awsTempCredentials: TemporaryAwsCredentials;
      }
    | {
        $case: 'azureUserDelegationSas';
        /** An Azure user delegation shared access signature (SAS) that grants access to the requested storage path. */
        azureUserDelegationSas: AzureUserDelegationSas;
      }
    | {
        $case: 'gcpOauthToken';
        /** A GCP OAuth 2.0 access token that is issued for the credential's service account. */
        gcpOauthToken: GcpOauthToken;
      }
    | {
        $case: 'azureAad';
        /** A Microsoft Entra ID (formerly Azure Active Directory) token that is issued for the credential's identity. */
        azureAad: AzureActiveDirectoryToken;
      }
    | {
        $case: 'r2TempCredentials';
        /** Temporary Cloudflare R2 credentials that can be used with the R2 S3-compatible API. */
        r2TempCredentials: R2Credentials;
      }
    | undefined;
  /**
   * Server time when the credential will expire, in epoch milliseconds.
   * The API client is advised to cache the credential given this expiration time.
   */
  expirationTime?: bigint | undefined;
  /** The URL of the storage path accessible by the temporary credential. */
  url?: string | undefined;
}

/**
 * A storage credential represents an authentication and authorization mechanism for accessing
 * data stored on your cloud tenant. It holds exactly one cloud credential, for example an AWS
 * IAM role, an Azure managed identity or service principal, or a GCP service account. Only the
 * field for the selected credential type is set in requests and responses.
 */
export interface UpdateAccountsStorageCredential {
  /**
   * The credential name. The name must be unique among storage and service
   * credentials within the metastore.
   */
  name?: string | undefined;
  /** (--[Create:REQ, Update:OPT] The long-lived cloud credential.--) */
  credential?:
    | {
        $case: 'awsIamRole';
        /** The AWS IAM role configuration. */
        awsIamRole: AwsIamRole;
      }
    | {
        $case: 'azureServicePrincipal';
        /** The Azure service principal configuration. */
        azureServicePrincipal: AzureServicePrincipal;
      }
    | {
        $case: 'gcpServiceAccountKey';
        /** The GCP service account key configuration. */
        gcpServiceAccountKey: GcpServiceAccountKey;
      }
    | {
        $case: 'azureManagedIdentity';
        /** The Azure managed identity configuration. */
        azureManagedIdentity: AzureManagedIdentity;
      }
    | {
        $case: 'databricksGcpServiceAccount';
        /** The <Databricks> managed GCP service account configuration. */
        databricksGcpServiceAccount: DatabricksGcpServiceAccount;
      }
    | {
        $case: 'cloudflareApiToken';
        /** The Cloudflare API token configuration. */
        cloudflareApiToken: CloudflareApiToken;
      }
    | undefined;
  /** Comment associated with the credential. */
  comment?: string | undefined;
  /**
   * Whether the credential is usable only for read operations. Only applicable
   * when purpose is **STORAGE**.
   */
  readOnly?: boolean | undefined;
  /** Username of current owner of credential. */
  owner?: string | undefined;
  /** The unique identifier of the credential. */
  id?: string | undefined;
  /** Unique identifier of the parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this credential was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of credential creator. */
  createdBy?: string | undefined;
  /** Time at which this credential was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the credential. */
  updatedBy?: string | undefined;
  /**
   * Whether this credential is the current metastore's root storage credential.
   * Only applicable when purpose is **STORAGE**.
   */
  usedForManagedStorage?: boolean | undefined;
  /** The full name of the credential. */
  fullName?: string | undefined;
  /**
   * Whether the current securable is accessible from all workspaces or a
   * specific set of workspaces.
   */
  isolationMode?: IsolationMode | undefined;
}

export interface UpdateCredentialRequest {
  /** Name of the credential. */
  nameArg?: string | undefined;
  /** New name of credential. */
  newName?: string | undefined;
  /** Supply true to this argument to skip validation of the updated credential. */
  skipValidation?: boolean | undefined;
  /**
   * Force an update even if there are dependent services (when purpose is
   * **SERVICE**) or dependent external locations and external tables (when
   * purpose is **STORAGE**).
   */
  force?: boolean | undefined;
  /**
   * The credential name. The name must be unique among storage and service
   * credentials within the metastore.
   */
  name?: string | undefined;
  /** (--[Create:REQ, Update:OPT] The long-lived cloud credential.--) */
  credential?:
    | {
        $case: 'awsIamRole';
        /** The AWS IAM role configuration. */
        awsIamRole: AwsIamRole;
      }
    | {
        $case: 'azureServicePrincipal';
        /** The Azure service principal configuration. */
        azureServicePrincipal: AzureServicePrincipal;
      }
    | {
        $case: 'gcpServiceAccountKey';
        /** The GCP service account key configuration. */
        gcpServiceAccountKey: GcpServiceAccountKey;
      }
    | {
        $case: 'azureManagedIdentity';
        /** The Azure managed identity configuration. */
        azureManagedIdentity: AzureManagedIdentity;
      }
    | {
        $case: 'databricksGcpServiceAccount';
        /** The <Databricks> managed GCP service account configuration. */
        databricksGcpServiceAccount: DatabricksGcpServiceAccount;
      }
    | {
        $case: 'cloudflareApiToken';
        /** The Cloudflare API token configuration. */
        cloudflareApiToken: CloudflareApiToken;
      }
    | undefined;
  /** Comment associated with the credential. */
  comment?: string | undefined;
  /**
   * Whether the credential is usable only for read operations. Only applicable
   * when purpose is **STORAGE**.
   */
  readOnly?: boolean | undefined;
  /** Username of current owner of credential. */
  owner?: string | undefined;
  /** The unique identifier of the credential. */
  id?: string | undefined;
  /** Unique identifier of the parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this credential was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of credential creator. */
  createdBy?: string | undefined;
  /** Time at which this credential was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the credential. */
  updatedBy?: string | undefined;
  /**
   * Whether this credential is the current metastore's root storage credential.
   * Only applicable when purpose is **STORAGE**.
   */
  usedForManagedStorage?: boolean | undefined;
  /** The full name of the credential. */
  fullName?: string | undefined;
  /**
   * Whether the current securable is accessible from all workspaces or a
   * specific set of workspaces.
   */
  isolationMode?: IsolationMode | undefined;
}

export interface UpdateStorageCredentialRequest {
  /** Name of the storage credential. */
  nameArg?: string | undefined;
  /** New name for the storage credential. */
  newName?: string | undefined;
  /** Supplying true to this argument skips validation of the updated credential. */
  skipValidation?: boolean | undefined;
  /**
   * Force update even if there are dependent external locations or external
   * tables.
   */
  force?: boolean | undefined;
  /**
   * The credential name. The name must be unique among storage and service
   * credentials within the metastore.
   */
  name?: string | undefined;
  /** (--[Create:REQ, Update:OPT] The long-lived cloud credential.--) */
  credential?:
    | {
        $case: 'awsIamRole';
        /** The AWS IAM role configuration. */
        awsIamRole: AwsIamRole;
      }
    | {
        $case: 'azureServicePrincipal';
        /** The Azure service principal configuration. */
        azureServicePrincipal: AzureServicePrincipal;
      }
    | {
        $case: 'gcpServiceAccountKey';
        /** The GCP service account key configuration. */
        gcpServiceAccountKey: GcpServiceAccountKey;
      }
    | {
        $case: 'azureManagedIdentity';
        /** The Azure managed identity configuration. */
        azureManagedIdentity: AzureManagedIdentity;
      }
    | {
        $case: 'databricksGcpServiceAccount';
        /** The <Databricks> managed GCP service account configuration. */
        databricksGcpServiceAccount: DatabricksGcpServiceAccount;
      }
    | {
        $case: 'cloudflareApiToken';
        /** The Cloudflare API token configuration. */
        cloudflareApiToken: CloudflareApiToken;
      }
    | undefined;
  /** Comment associated with the credential. */
  comment?: string | undefined;
  /**
   * Whether the credential is usable only for read operations. Only applicable
   * when purpose is **STORAGE**.
   */
  readOnly?: boolean | undefined;
  /** Username of current owner of credential. */
  owner?: string | undefined;
  /** The unique identifier of the credential. */
  id?: string | undefined;
  /** Unique identifier of the parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this credential was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of credential creator. */
  createdBy?: string | undefined;
  /** Time at which this credential was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the credential. */
  updatedBy?: string | undefined;
  /**
   * Whether this credential is the current metastore's root storage credential.
   * Only applicable when purpose is **STORAGE**.
   */
  usedForManagedStorage?: boolean | undefined;
  /** The full name of the credential. */
  fullName?: string | undefined;
  /**
   * Whether the current securable is accessible from all workspaces or a
   * specific set of workspaces.
   */
  isolationMode?: IsolationMode | undefined;
}

export interface ValidateCredentialRequest {
  credential?:
    | {
        $case: 'credentialName';
        /**
         * Required. The name of an existing credential or long-lived cloud
         * credential to validate.
         */
        credentialName: string;
      }
    | {
        $case: 'awsIamRole';
        /** Deprecated: create a credential and pass its credential_name instead. */
        awsIamRole: AwsIamRole;
      }
    | {
        $case: 'azureManagedIdentity';
        /** Deprecated: create a credential and pass its credential_name instead. */
        azureManagedIdentity: AzureManagedIdentity;
      }
    | {
        $case: 'databricksGcpServiceAccount';
        /** Deprecated: create a credential and pass its credential_name instead. */
        databricksGcpServiceAccount: DatabricksGcpServiceAccount;
      }
    | undefined;
  /**
   * The name of an existing external location to validate. Only applicable for
   * storage credentials (purpose is
   * **STORAGE**.)
   */
  externalLocationName?: string | undefined;
  /**
   * The external location url to validate. Only applicable when purpose is
   * **STORAGE**.
   */
  url?: string | undefined;
  /**
   * Whether the credential is only usable for read operations. Only applicable
   * for storage credentials (purpose is
   * **STORAGE**.)
   */
  readOnly?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ValidateCredentialRequest_ValidationResult {
  /** The results of the tested operation. */
  result?: ValidateCredentialRequest_Result | undefined;
  /** Error message would exist when the result does not equal to **PASS**. */
  message?: string | undefined;
}

export interface ValidateCredentialResponse {
  /** The results of the validation check. */
  results?: ValidateCredentialRequest_ValidationResult[] | undefined;
  /**
   * Whether the tested location is a directory in cloud storage. Only
   * applicable for when purpose is **STORAGE**.
   */
  isDir?: boolean | undefined;
}

export interface ValidateStorageCredentialRequest {
  credential?:
    | {
        $case: 'storageCredentialName';
        /**
         * Required. The name of an existing credential or long-lived cloud
         * credential to validate.
         */
        storageCredentialName: string;
      }
    | {
        $case: 'awsIamRole';
        /**
         * Deprecated: create a storage credential and pass its storage_credential_name instead.
         * The AWS IAM role configuration.
         */
        awsIamRole: AwsIamRole;
      }
    | {
        $case: 'azureServicePrincipal';
        /**
         * Deprecated: create a storage credential and pass its storage_credential_name instead.
         * The Azure service principal configuration.
         */
        azureServicePrincipal: AzureServicePrincipal;
      }
    | {
        $case: 'azureManagedIdentity';
        /**
         * Deprecated: create a storage credential and pass its storage_credential_name instead.
         * The Azure managed identity configuration.
         */
        azureManagedIdentity: AzureManagedIdentity;
      }
    | {
        $case: 'databricksGcpServiceAccount';
        /**
         * Deprecated: create a storage credential and pass its storage_credential_name instead.
         * The <Databricks> created GCP service account configuration.
         */
        databricksGcpServiceAccount: DatabricksGcpServiceAccount;
      }
    | {
        $case: 'cloudflareApiToken';
        /**
         * Deprecated: create a storage credential and pass its storage_credential_name instead.
         * The Cloudflare API token configuration.
         */
        cloudflareApiToken: CloudflareApiToken;
      }
    | undefined;
  /** The name of an existing external location to validate. */
  externalLocationName?: string | undefined;
  /** The external location url to validate. */
  url?: string | undefined;
  /** Whether the storage credential is only usable for read operations. */
  readOnly?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ValidateStorageCredentialRequest_ValidationResult {
  /** The operation tested. */
  operation?: ValidateStorageCredentialRequest_FileOperation | undefined;
  /** The results of the tested operation. */
  result?: ValidateStorageCredentialRequest_Result | undefined;
  /** Error message would exist when the result does not equal to **PASS**. */
  message?: string | undefined;
}

export interface ValidateStorageCredentialResponse {
  /** Whether the tested location is a directory in cloud storage. */
  isDir?: boolean | undefined;
  /** The results of the validation check. */
  results?: ValidateStorageCredentialRequest_ValidationResult[] | undefined;
}

export const unmarshalAccountsCreateStorageCredentialRequestSchema: z.ZodType<AccountsCreateStorageCredentialRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_info: z
        .lazy(() => unmarshalCreateAccountsStorageCredentialSchema)
        .nullish()
        .transform(v => v ?? undefined),
      skip_validation: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      metastoreId: d.metastore_id,
      credentialInfo: d.credential_info,
      skipValidation: d.skip_validation,
    }));

export const unmarshalAccountsCreateStorageCredentialResponseSchema: z.ZodType<AccountsCreateStorageCredentialResponse> =
  z
    .object({
      credential_info: z
        .lazy(() => unmarshalStorageCredentialInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      credentialInfo: d.credential_info,
    }));

export const unmarshalAccountsDeleteStorageCredentialRequestSchema: z.ZodType<AccountsDeleteStorageCredentialRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      metastoreId: d.metastore_id,
      nameArg: d.name_arg,
      force: d.force,
    }));

export const unmarshalAccountsDeleteStorageCredentialResponseSchema: z.ZodType<AccountsDeleteStorageCredentialResponse> =
  z.object({});

export const unmarshalAccountsGetStorageCredentialRequestSchema: z.ZodType<AccountsGetStorageCredentialRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      metastoreId: d.metastore_id,
      nameArg: d.name_arg,
    }));

export const unmarshalAccountsGetStorageCredentialResponseSchema: z.ZodType<AccountsGetStorageCredentialResponse> =
  z
    .object({
      credential_info: z
        .lazy(() => unmarshalStorageCredentialInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      credentialInfo: d.credential_info,
    }));

export const unmarshalAccountsListStorageCredentialsRequestSchema: z.ZodType<AccountsListStorageCredentialsRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      metastoreId: d.metastore_id,
    }));

export const unmarshalAccountsListStorageCredentialsResponseSchema: z.ZodType<AccountsListStorageCredentialsResponse> =
  z
    .object({
      storage_credentials: z
        .array(z.lazy(() => unmarshalStorageCredentialInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      storageCredentials: d.storage_credentials,
    }));

export const unmarshalAccountsUpdateStorageCredentialRequestSchema: z.ZodType<AccountsUpdateStorageCredentialRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_info: z
        .lazy(() => unmarshalUpdateAccountsStorageCredentialSchema)
        .nullish()
        .transform(v => v ?? undefined),
      skip_validation: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      metastoreId: d.metastore_id,
      nameArg: d.name_arg,
      credentialInfo: d.credential_info,
      skipValidation: d.skip_validation,
    }));

export const unmarshalAccountsUpdateStorageCredentialResponseSchema: z.ZodType<AccountsUpdateStorageCredentialResponse> =
  z
    .object({
      credential_info: z
        .lazy(() => unmarshalStorageCredentialInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      credentialInfo: d.credential_info,
    }));

export const unmarshalAwsCredentialsSchema: z.ZodType<AwsCredentials> = z
  .object({
    sts_role: z
      .lazy(() => unmarshalAwsCredentials_StsRoleSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    creds:
      d.sts_role !== undefined
        ? {$case: 'stsRole' as const, stsRole: d.sts_role}
        : undefined,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAwsCredentials_StsRoleSchema: z.ZodType<AwsCredentials_StsRole> =
  z
    .object({
      role_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      roleArn: d.role_arn,
    }));

export const unmarshalAwsIamRoleSchema: z.ZodType<AwsIamRole> = z
  .object({
    role_arn: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    unity_catalog_iam_arn: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    external_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    roleArn: d.role_arn,
    unityCatalogIamArn: d.unity_catalog_iam_arn,
    externalId: d.external_id,
  }));

export const unmarshalAzureActiveDirectoryTokenSchema: z.ZodType<AzureActiveDirectoryToken> =
  z
    .object({
      aad_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      aadToken: d.aad_token,
    }));

export const unmarshalAzureManagedIdentitySchema: z.ZodType<AzureManagedIdentity> =
  z
    .object({
      access_connector_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      managed_identity_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accessConnectorId: d.access_connector_id,
      managedIdentityId: d.managed_identity_id,
      credentialId: d.credential_id,
    }));

export const unmarshalAzureServicePrincipalSchema: z.ZodType<AzureServicePrincipal> =
  z
    .object({
      directory_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      application_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      client_secret: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      directoryId: d.directory_id,
      applicationId: d.application_id,
      clientSecret: d.client_secret,
    }));

export const unmarshalAzureUserDelegationSasSchema: z.ZodType<AzureUserDelegationSas> =
  z
    .object({
      sas_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sasToken: d.sas_token,
    }));

export const unmarshalCloudflareApiTokenSchema: z.ZodType<CloudflareApiToken> =
  z
    .object({
      access_key_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secret_access_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accessKeyId: d.access_key_id,
      secretAccessKey: d.secret_access_key,
      accountId: d.account_id,
    }));

export const unmarshalCreateAccountsStorageCredentialSchema: z.ZodType<CreateAccountsStorageCredential> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_iam_role: z
        .lazy(() => unmarshalAwsIamRoleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_service_principal: z
        .lazy(() => unmarshalAzureServicePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_service_account_key: z
        .lazy(() => unmarshalGcpServiceAccountKeySchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_managed_identity: z
        .lazy(() => unmarshalAzureManagedIdentitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      databricks_gcp_service_account: z
        .lazy(() => unmarshalDatabricksGcpServiceAccountSchema)
        .nullish()
        .transform(v => v ?? undefined),
      cloudflare_api_token: z
        .lazy(() => unmarshalCloudflareApiTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      used_for_managed_storage: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.aws_iam_role,
          d.azure_service_principal,
          d.gcp_service_account_key,
          d.azure_managed_identity,
          d.databricks_gcp_service_account,
          d.cloudflare_api_token,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'CreateAccountsStorageCredential.Credential: multiple oneof members set',
      }
    )
    .transform(d => ({
      name: d.name,
      credential:
        d.aws_iam_role !== undefined
          ? {$case: 'awsIamRole' as const, awsIamRole: d.aws_iam_role}
          : d.azure_service_principal !== undefined
            ? {
                $case: 'azureServicePrincipal' as const,
                azureServicePrincipal: d.azure_service_principal,
              }
            : d.gcp_service_account_key !== undefined
              ? {
                  $case: 'gcpServiceAccountKey' as const,
                  gcpServiceAccountKey: d.gcp_service_account_key,
                }
              : d.azure_managed_identity !== undefined
                ? {
                    $case: 'azureManagedIdentity' as const,
                    azureManagedIdentity: d.azure_managed_identity,
                  }
                : d.databricks_gcp_service_account !== undefined
                  ? {
                      $case: 'databricksGcpServiceAccount' as const,
                      databricksGcpServiceAccount:
                        d.databricks_gcp_service_account,
                    }
                  : d.cloudflare_api_token !== undefined
                    ? {
                        $case: 'cloudflareApiToken' as const,
                        cloudflareApiToken: d.cloudflare_api_token,
                      }
                    : undefined,
      comment: d.comment,
      readOnly: d.read_only,
      owner: d.owner,
      id: d.id,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      usedForManagedStorage: d.used_for_managed_storage,
      fullName: d.full_name,
      isolationMode: d.isolation_mode,
    }));

export const unmarshalCreateCredentialAwsCredentialsSchema: z.ZodType<CreateCredentialAwsCredentials> =
  z
    .object({
      sts_role: z
        .lazy(() => unmarshalAwsCredentials_StsRoleSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      creds:
        d.sts_role !== undefined
          ? {$case: 'stsRole' as const, stsRole: d.sts_role}
          : undefined,
    }));

export const unmarshalCreateCredentialRequestSchema: z.ZodType<CreateCredentialRequest> =
  z
    .object({
      skip_validation: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_iam_role: z
        .lazy(() => unmarshalAwsIamRoleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_service_principal: z
        .lazy(() => unmarshalAzureServicePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_service_account_key: z
        .lazy(() => unmarshalGcpServiceAccountKeySchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_managed_identity: z
        .lazy(() => unmarshalAzureManagedIdentitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      databricks_gcp_service_account: z
        .lazy(() => unmarshalDatabricksGcpServiceAccountSchema)
        .nullish()
        .transform(v => v ?? undefined),
      cloudflare_api_token: z
        .lazy(() => unmarshalCloudflareApiTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      used_for_managed_storage: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.aws_iam_role,
          d.azure_service_principal,
          d.gcp_service_account_key,
          d.azure_managed_identity,
          d.databricks_gcp_service_account,
          d.cloudflare_api_token,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'CreateCredentialRequest.Credential: multiple oneof members set',
      }
    )
    .transform(d => ({
      skipValidation: d.skip_validation,
      name: d.name,
      credential:
        d.aws_iam_role !== undefined
          ? {$case: 'awsIamRole' as const, awsIamRole: d.aws_iam_role}
          : d.azure_service_principal !== undefined
            ? {
                $case: 'azureServicePrincipal' as const,
                azureServicePrincipal: d.azure_service_principal,
              }
            : d.gcp_service_account_key !== undefined
              ? {
                  $case: 'gcpServiceAccountKey' as const,
                  gcpServiceAccountKey: d.gcp_service_account_key,
                }
              : d.azure_managed_identity !== undefined
                ? {
                    $case: 'azureManagedIdentity' as const,
                    azureManagedIdentity: d.azure_managed_identity,
                  }
                : d.databricks_gcp_service_account !== undefined
                  ? {
                      $case: 'databricksGcpServiceAccount' as const,
                      databricksGcpServiceAccount:
                        d.databricks_gcp_service_account,
                    }
                  : d.cloudflare_api_token !== undefined
                    ? {
                        $case: 'cloudflareApiToken' as const,
                        cloudflareApiToken: d.cloudflare_api_token,
                      }
                    : undefined,
      comment: d.comment,
      readOnly: d.read_only,
      owner: d.owner,
      id: d.id,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      usedForManagedStorage: d.used_for_managed_storage,
      fullName: d.full_name,
      isolationMode: d.isolation_mode,
    }));

export const unmarshalCreateCredentialsRequestSchema: z.ZodType<CreateCredentialsRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credentials_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_credentials: z
        .lazy(() => unmarshalCreateCredentialAwsCredentialsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      credentialsName: d.credentials_name,
      cloudCredentials:
        d.aws_credentials !== undefined
          ? {
              $case: 'awsCredentials' as const,
              awsCredentials: d.aws_credentials,
            }
          : undefined,
    }));

export const unmarshalCreateStorageCredentialRequestSchema: z.ZodType<CreateStorageCredentialRequest> =
  z
    .object({
      skip_validation: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_iam_role: z
        .lazy(() => unmarshalAwsIamRoleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_service_principal: z
        .lazy(() => unmarshalAzureServicePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_service_account_key: z
        .lazy(() => unmarshalGcpServiceAccountKeySchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_managed_identity: z
        .lazy(() => unmarshalAzureManagedIdentitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      databricks_gcp_service_account: z
        .lazy(() => unmarshalDatabricksGcpServiceAccountSchema)
        .nullish()
        .transform(v => v ?? undefined),
      cloudflare_api_token: z
        .lazy(() => unmarshalCloudflareApiTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      used_for_managed_storage: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.aws_iam_role,
          d.azure_service_principal,
          d.gcp_service_account_key,
          d.azure_managed_identity,
          d.databricks_gcp_service_account,
          d.cloudflare_api_token,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'CreateStorageCredentialRequest.Credential: multiple oneof members set',
      }
    )
    .transform(d => ({
      skipValidation: d.skip_validation,
      name: d.name,
      credential:
        d.aws_iam_role !== undefined
          ? {$case: 'awsIamRole' as const, awsIamRole: d.aws_iam_role}
          : d.azure_service_principal !== undefined
            ? {
                $case: 'azureServicePrincipal' as const,
                azureServicePrincipal: d.azure_service_principal,
              }
            : d.gcp_service_account_key !== undefined
              ? {
                  $case: 'gcpServiceAccountKey' as const,
                  gcpServiceAccountKey: d.gcp_service_account_key,
                }
              : d.azure_managed_identity !== undefined
                ? {
                    $case: 'azureManagedIdentity' as const,
                    azureManagedIdentity: d.azure_managed_identity,
                  }
                : d.databricks_gcp_service_account !== undefined
                  ? {
                      $case: 'databricksGcpServiceAccount' as const,
                      databricksGcpServiceAccount:
                        d.databricks_gcp_service_account,
                    }
                  : d.cloudflare_api_token !== undefined
                    ? {
                        $case: 'cloudflareApiToken' as const,
                        cloudflareApiToken: d.cloudflare_api_token,
                      }
                    : undefined,
      comment: d.comment,
      readOnly: d.read_only,
      owner: d.owner,
      id: d.id,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      usedForManagedStorage: d.used_for_managed_storage,
      fullName: d.full_name,
      isolationMode: d.isolation_mode,
    }));

export const unmarshalCredentialInfoSchema: z.ZodType<CredentialInfo> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    aws_iam_role: z
      .lazy(() => unmarshalAwsIamRoleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    azure_service_principal: z
      .lazy(() => unmarshalAzureServicePrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    gcp_service_account_key: z
      .lazy(() => unmarshalGcpServiceAccountKeySchema)
      .nullish()
      .transform(v => v ?? undefined),
    azure_managed_identity: z
      .lazy(() => unmarshalAzureManagedIdentitySchema)
      .nullish()
      .transform(v => v ?? undefined),
    databricks_gcp_service_account: z
      .lazy(() => unmarshalDatabricksGcpServiceAccountSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cloudflare_api_token: z
      .lazy(() => unmarshalCloudflareApiTokenSchema)
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    read_only: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    updated_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    used_for_managed_storage: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    isolation_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.aws_iam_role,
        d.azure_service_principal,
        d.gcp_service_account_key,
        d.azure_managed_identity,
        d.databricks_gcp_service_account,
        d.cloudflare_api_token,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'CredentialInfo.Credential: multiple oneof members set'}
  )
  .transform(d => ({
    name: d.name,
    credential:
      d.aws_iam_role !== undefined
        ? {$case: 'awsIamRole' as const, awsIamRole: d.aws_iam_role}
        : d.azure_service_principal !== undefined
          ? {
              $case: 'azureServicePrincipal' as const,
              azureServicePrincipal: d.azure_service_principal,
            }
          : d.gcp_service_account_key !== undefined
            ? {
                $case: 'gcpServiceAccountKey' as const,
                gcpServiceAccountKey: d.gcp_service_account_key,
              }
            : d.azure_managed_identity !== undefined
              ? {
                  $case: 'azureManagedIdentity' as const,
                  azureManagedIdentity: d.azure_managed_identity,
                }
              : d.databricks_gcp_service_account !== undefined
                ? {
                    $case: 'databricksGcpServiceAccount' as const,
                    databricksGcpServiceAccount:
                      d.databricks_gcp_service_account,
                  }
                : d.cloudflare_api_token !== undefined
                  ? {
                      $case: 'cloudflareApiToken' as const,
                      cloudflareApiToken: d.cloudflare_api_token,
                    }
                  : undefined,
    comment: d.comment,
    readOnly: d.read_only,
    owner: d.owner,
    id: d.id,
    metastoreId: d.metastore_id,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    usedForManagedStorage: d.used_for_managed_storage,
    fullName: d.full_name,
    isolationMode: d.isolation_mode,
  }));

export const unmarshalCredentialsSchema: z.ZodType<Credentials> = z
  .object({
    credentials_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    account_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    aws_credentials: z
      .lazy(() => unmarshalAwsCredentialsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    credentials_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creation_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    credentialsId: d.credentials_id,
    accountId: d.account_id,
    cloudCredentials:
      d.aws_credentials !== undefined
        ? {$case: 'awsCredentials' as const, awsCredentials: d.aws_credentials}
        : undefined,
    credentialsName: d.credentials_name,
    creationTime: d.creation_time,
  }));

export const unmarshalDatabricksGcpServiceAccountSchema: z.ZodType<DatabricksGcpServiceAccount> =
  z
    .object({
      email: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_key_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      email: d.email,
      privateKeyId: d.private_key_id,
      credentialId: d.credential_id,
    }));

export const unmarshalDeleteCredentialRequestSchema: z.ZodType<DeleteCredentialRequest> =
  z
    .object({
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
      force: d.force,
    }));

export const unmarshalDeleteCredentialResponseSchema: z.ZodType<DeleteCredentialResponse> =
  z.object({});

export const unmarshalDeleteCredentialsRequestSchema: z.ZodType<DeleteCredentialsRequest> =
  z
    .object({
      credentials_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      credentialsId: d.credentials_id,
      accountId: d.account_id,
    }));

export const unmarshalDeleteStorageCredentialRequestSchema: z.ZodType<DeleteStorageCredentialRequest> =
  z
    .object({
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
      force: d.force,
    }));

export const unmarshalDeleteStorageCredentialResponseSchema: z.ZodType<DeleteStorageCredentialResponse> =
  z.object({});

export const unmarshalGcpOauthTokenSchema: z.ZodType<GcpOauthToken> = z
  .object({
    oauth_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    oauthToken: d.oauth_token,
  }));

export const unmarshalGcpServiceAccountKeySchema: z.ZodType<GcpServiceAccountKey> =
  z
    .object({
      email: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_key_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      email: d.email,
      privateKeyId: d.private_key_id,
      privateKey: d.private_key,
    }));

export const unmarshalGenerateTemporaryPathCredentialRequestSchema: z.ZodType<GenerateTemporaryPathCredentialRequest> =
  z
    .object({
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      operation: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dry_run: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      url: d.url,
      operation: d.operation,
      dryRun: d.dry_run,
    }));

export const unmarshalGenerateTemporaryPathCredentialResponseSchema: z.ZodType<GenerateTemporaryPathCredentialResponse> =
  z
    .object({
      aws_temp_credentials: z
        .lazy(() => unmarshalTemporaryAwsCredentialsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_user_delegation_sas: z
        .lazy(() => unmarshalAzureUserDelegationSasSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_oauth_token: z
        .lazy(() => unmarshalGcpOauthTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_aad: z
        .lazy(() => unmarshalAzureActiveDirectoryTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      r2_temp_credentials: z
        .lazy(() => unmarshalR2CredentialsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      expiration_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.aws_temp_credentials,
          d.azure_user_delegation_sas,
          d.gcp_oauth_token,
          d.azure_aad,
          d.r2_temp_credentials,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'GenerateTemporaryPathCredentialResponse.Credentials: multiple oneof members set',
      }
    )
    .transform(d => ({
      credentials:
        d.aws_temp_credentials !== undefined
          ? {
              $case: 'awsTempCredentials' as const,
              awsTempCredentials: d.aws_temp_credentials,
            }
          : d.azure_user_delegation_sas !== undefined
            ? {
                $case: 'azureUserDelegationSas' as const,
                azureUserDelegationSas: d.azure_user_delegation_sas,
              }
            : d.gcp_oauth_token !== undefined
              ? {
                  $case: 'gcpOauthToken' as const,
                  gcpOauthToken: d.gcp_oauth_token,
                }
              : d.azure_aad !== undefined
                ? {$case: 'azureAad' as const, azureAad: d.azure_aad}
                : d.r2_temp_credentials !== undefined
                  ? {
                      $case: 'r2TempCredentials' as const,
                      r2TempCredentials: d.r2_temp_credentials,
                    }
                  : undefined,
      expirationTime: d.expiration_time,
      url: d.url,
    }));

export const unmarshalGenerateTemporaryServiceCredentialRequestSchema: z.ZodType<GenerateTemporaryServiceCredentialRequest> =
  z
    .object({
      credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      azure_options: z
        .lazy(
          () =>
            unmarshalGenerateTemporaryServiceCredentialRequest_AzureOptionsSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      gcp_options: z
        .lazy(
          () =>
            unmarshalGenerateTemporaryServiceCredentialRequest_GcpOptionsSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.azure_options, d.gcp_options].filter(v => v !== undefined).length <=
        1,
      {
        message:
          'GenerateTemporaryServiceCredentialRequest.Options: multiple oneof members set',
      }
    )
    .transform(d => ({
      credentialName: d.credential_name,
      options:
        d.azure_options !== undefined
          ? {$case: 'azureOptions' as const, azureOptions: d.azure_options}
          : d.gcp_options !== undefined
            ? {$case: 'gcpOptions' as const, gcpOptions: d.gcp_options}
            : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalGenerateTemporaryServiceCredentialRequest_AzureOptionsSchema: z.ZodType<GenerateTemporaryServiceCredentialRequest_AzureOptions> =
  z
    .object({
      resources: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      resources: d.resources,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalGenerateTemporaryServiceCredentialRequest_GcpOptionsSchema: z.ZodType<GenerateTemporaryServiceCredentialRequest_GcpOptions> =
  z
    .object({
      scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scopes: d.scopes,
    }));

export const unmarshalGenerateTemporaryTableCredentialRequestSchema: z.ZodType<GenerateTemporaryTableCredentialRequest> =
  z
    .object({
      table_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      operation: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tableId: d.table_id,
      operation: d.operation,
    }));

export const unmarshalGenerateTemporaryTableCredentialResponseSchema: z.ZodType<GenerateTemporaryTableCredentialResponse> =
  z
    .object({
      aws_temp_credentials: z
        .lazy(() => unmarshalTemporaryAwsCredentialsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_user_delegation_sas: z
        .lazy(() => unmarshalAzureUserDelegationSasSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_oauth_token: z
        .lazy(() => unmarshalGcpOauthTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_aad: z
        .lazy(() => unmarshalAzureActiveDirectoryTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      r2_temp_credentials: z
        .lazy(() => unmarshalR2CredentialsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      expiration_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.aws_temp_credentials,
          d.azure_user_delegation_sas,
          d.gcp_oauth_token,
          d.azure_aad,
          d.r2_temp_credentials,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'GenerateTemporaryTableCredentialResponse.Credentials: multiple oneof members set',
      }
    )
    .transform(d => ({
      credentials:
        d.aws_temp_credentials !== undefined
          ? {
              $case: 'awsTempCredentials' as const,
              awsTempCredentials: d.aws_temp_credentials,
            }
          : d.azure_user_delegation_sas !== undefined
            ? {
                $case: 'azureUserDelegationSas' as const,
                azureUserDelegationSas: d.azure_user_delegation_sas,
              }
            : d.gcp_oauth_token !== undefined
              ? {
                  $case: 'gcpOauthToken' as const,
                  gcpOauthToken: d.gcp_oauth_token,
                }
              : d.azure_aad !== undefined
                ? {$case: 'azureAad' as const, azureAad: d.azure_aad}
                : d.r2_temp_credentials !== undefined
                  ? {
                      $case: 'r2TempCredentials' as const,
                      r2TempCredentials: d.r2_temp_credentials,
                    }
                  : undefined,
      expirationTime: d.expiration_time,
      url: d.url,
    }));

export const unmarshalGenerateTemporaryVolumeCredentialRequestSchema: z.ZodType<GenerateTemporaryVolumeCredentialRequest> =
  z
    .object({
      volume_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      operation: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      volumeId: d.volume_id,
      operation: d.operation,
    }));

export const unmarshalGenerateTemporaryVolumeCredentialResponseSchema: z.ZodType<GenerateTemporaryVolumeCredentialResponse> =
  z
    .object({
      aws_temp_credentials: z
        .lazy(() => unmarshalTemporaryAwsCredentialsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_user_delegation_sas: z
        .lazy(() => unmarshalAzureUserDelegationSasSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_oauth_token: z
        .lazy(() => unmarshalGcpOauthTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_aad: z
        .lazy(() => unmarshalAzureActiveDirectoryTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      r2_temp_credentials: z
        .lazy(() => unmarshalR2CredentialsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      expiration_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.aws_temp_credentials,
          d.azure_user_delegation_sas,
          d.gcp_oauth_token,
          d.azure_aad,
          d.r2_temp_credentials,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'GenerateTemporaryVolumeCredentialResponse.Credentials: multiple oneof members set',
      }
    )
    .transform(d => ({
      credentials:
        d.aws_temp_credentials !== undefined
          ? {
              $case: 'awsTempCredentials' as const,
              awsTempCredentials: d.aws_temp_credentials,
            }
          : d.azure_user_delegation_sas !== undefined
            ? {
                $case: 'azureUserDelegationSas' as const,
                azureUserDelegationSas: d.azure_user_delegation_sas,
              }
            : d.gcp_oauth_token !== undefined
              ? {
                  $case: 'gcpOauthToken' as const,
                  gcpOauthToken: d.gcp_oauth_token,
                }
              : d.azure_aad !== undefined
                ? {$case: 'azureAad' as const, azureAad: d.azure_aad}
                : d.r2_temp_credentials !== undefined
                  ? {
                      $case: 'r2TempCredentials' as const,
                      r2TempCredentials: d.r2_temp_credentials,
                    }
                  : undefined,
      expirationTime: d.expiration_time,
      url: d.url,
    }));

export const unmarshalGetCredentialRequestSchema: z.ZodType<GetCredentialRequest> =
  z
    .object({
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
    }));

export const unmarshalGetCredentialsRequestSchema: z.ZodType<GetCredentialsRequest> =
  z
    .object({
      credentials_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      credentialsId: d.credentials_id,
      accountId: d.account_id,
    }));

export const unmarshalGetStorageCredentialRequestSchema: z.ZodType<GetStorageCredentialRequest> =
  z
    .object({
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
    }));

export const unmarshalListCredentialsPublicRequestSchema: z.ZodType<ListCredentialsPublicRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
    }));

export const unmarshalListCredentialsRequestSchema: z.ZodType<ListCredentialsRequest> =
  z
    .object({
      include_unbound: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      includeUnbound: d.include_unbound,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalListCredentialsRequest_ResponseSchema: z.ZodType<ListCredentialsRequest_Response> =
  z
    .object({
      credentials: z
        .array(z.lazy(() => unmarshalCredentialInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      credentials: d.credentials,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListCredentialsResponseSchema: z.ZodType<ListCredentialsResponse> =
  z
    .object({
      credentials: z
        .array(z.lazy(() => unmarshalCredentialsSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      credentials: d.credentials,
    }));

export const unmarshalListStorageCredentialsRequestSchema: z.ZodType<ListStorageCredentialsRequest> =
  z
    .object({
      include_unbound: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      includeUnbound: d.include_unbound,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListStorageCredentialsResponseSchema: z.ZodType<ListStorageCredentialsResponse> =
  z
    .object({
      storage_credentials: z
        .array(z.lazy(() => unmarshalStorageCredentialInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      storageCredentials: d.storage_credentials,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalR2CredentialsSchema: z.ZodType<R2Credentials> = z
  .object({
    access_key_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    secret_access_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    session_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    accessKeyId: d.access_key_id,
    secretAccessKey: d.secret_access_key,
    sessionToken: d.session_token,
  }));

export const unmarshalStorageCredentialInfoSchema: z.ZodType<StorageCredentialInfo> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_iam_role: z
        .lazy(() => unmarshalAwsIamRoleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_service_principal: z
        .lazy(() => unmarshalAzureServicePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_service_account_key: z
        .lazy(() => unmarshalGcpServiceAccountKeySchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_managed_identity: z
        .lazy(() => unmarshalAzureManagedIdentitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      databricks_gcp_service_account: z
        .lazy(() => unmarshalDatabricksGcpServiceAccountSchema)
        .nullish()
        .transform(v => v ?? undefined),
      cloudflare_api_token: z
        .lazy(() => unmarshalCloudflareApiTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      used_for_managed_storage: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.aws_iam_role,
          d.azure_service_principal,
          d.gcp_service_account_key,
          d.azure_managed_identity,
          d.databricks_gcp_service_account,
          d.cloudflare_api_token,
        ].filter(v => v !== undefined).length <= 1,
      {message: 'StorageCredentialInfo.Credential: multiple oneof members set'}
    )
    .transform(d => ({
      name: d.name,
      credential:
        d.aws_iam_role !== undefined
          ? {$case: 'awsIamRole' as const, awsIamRole: d.aws_iam_role}
          : d.azure_service_principal !== undefined
            ? {
                $case: 'azureServicePrincipal' as const,
                azureServicePrincipal: d.azure_service_principal,
              }
            : d.gcp_service_account_key !== undefined
              ? {
                  $case: 'gcpServiceAccountKey' as const,
                  gcpServiceAccountKey: d.gcp_service_account_key,
                }
              : d.azure_managed_identity !== undefined
                ? {
                    $case: 'azureManagedIdentity' as const,
                    azureManagedIdentity: d.azure_managed_identity,
                  }
                : d.databricks_gcp_service_account !== undefined
                  ? {
                      $case: 'databricksGcpServiceAccount' as const,
                      databricksGcpServiceAccount:
                        d.databricks_gcp_service_account,
                    }
                  : d.cloudflare_api_token !== undefined
                    ? {
                        $case: 'cloudflareApiToken' as const,
                        cloudflareApiToken: d.cloudflare_api_token,
                      }
                    : undefined,
      comment: d.comment,
      readOnly: d.read_only,
      owner: d.owner,
      id: d.id,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      usedForManagedStorage: d.used_for_managed_storage,
      fullName: d.full_name,
      isolationMode: d.isolation_mode,
    }));

export const unmarshalTemporaryAwsCredentialsSchema: z.ZodType<TemporaryAwsCredentials> =
  z
    .object({
      access_key_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secret_access_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      session_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      access_point: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accessKeyId: d.access_key_id,
      secretAccessKey: d.secret_access_key,
      sessionToken: d.session_token,
      accessPoint: d.access_point,
    }));

export const unmarshalTemporaryCredentialsSchema: z.ZodType<TemporaryCredentials> =
  z
    .object({
      aws_temp_credentials: z
        .lazy(() => unmarshalTemporaryAwsCredentialsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_user_delegation_sas: z
        .lazy(() => unmarshalAzureUserDelegationSasSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_oauth_token: z
        .lazy(() => unmarshalGcpOauthTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_aad: z
        .lazy(() => unmarshalAzureActiveDirectoryTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      r2_temp_credentials: z
        .lazy(() => unmarshalR2CredentialsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      expiration_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.aws_temp_credentials,
          d.azure_user_delegation_sas,
          d.gcp_oauth_token,
          d.azure_aad,
          d.r2_temp_credentials,
        ].filter(v => v !== undefined).length <= 1,
      {message: 'TemporaryCredentials.Credentials: multiple oneof members set'}
    )
    .transform(d => ({
      credentials:
        d.aws_temp_credentials !== undefined
          ? {
              $case: 'awsTempCredentials' as const,
              awsTempCredentials: d.aws_temp_credentials,
            }
          : d.azure_user_delegation_sas !== undefined
            ? {
                $case: 'azureUserDelegationSas' as const,
                azureUserDelegationSas: d.azure_user_delegation_sas,
              }
            : d.gcp_oauth_token !== undefined
              ? {
                  $case: 'gcpOauthToken' as const,
                  gcpOauthToken: d.gcp_oauth_token,
                }
              : d.azure_aad !== undefined
                ? {$case: 'azureAad' as const, azureAad: d.azure_aad}
                : d.r2_temp_credentials !== undefined
                  ? {
                      $case: 'r2TempCredentials' as const,
                      r2TempCredentials: d.r2_temp_credentials,
                    }
                  : undefined,
      expirationTime: d.expiration_time,
      url: d.url,
    }));

export const unmarshalUpdateAccountsStorageCredentialSchema: z.ZodType<UpdateAccountsStorageCredential> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_iam_role: z
        .lazy(() => unmarshalAwsIamRoleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_service_principal: z
        .lazy(() => unmarshalAzureServicePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_service_account_key: z
        .lazy(() => unmarshalGcpServiceAccountKeySchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_managed_identity: z
        .lazy(() => unmarshalAzureManagedIdentitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      databricks_gcp_service_account: z
        .lazy(() => unmarshalDatabricksGcpServiceAccountSchema)
        .nullish()
        .transform(v => v ?? undefined),
      cloudflare_api_token: z
        .lazy(() => unmarshalCloudflareApiTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      used_for_managed_storage: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.aws_iam_role,
          d.azure_service_principal,
          d.gcp_service_account_key,
          d.azure_managed_identity,
          d.databricks_gcp_service_account,
          d.cloudflare_api_token,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'UpdateAccountsStorageCredential.Credential: multiple oneof members set',
      }
    )
    .transform(d => ({
      name: d.name,
      credential:
        d.aws_iam_role !== undefined
          ? {$case: 'awsIamRole' as const, awsIamRole: d.aws_iam_role}
          : d.azure_service_principal !== undefined
            ? {
                $case: 'azureServicePrincipal' as const,
                azureServicePrincipal: d.azure_service_principal,
              }
            : d.gcp_service_account_key !== undefined
              ? {
                  $case: 'gcpServiceAccountKey' as const,
                  gcpServiceAccountKey: d.gcp_service_account_key,
                }
              : d.azure_managed_identity !== undefined
                ? {
                    $case: 'azureManagedIdentity' as const,
                    azureManagedIdentity: d.azure_managed_identity,
                  }
                : d.databricks_gcp_service_account !== undefined
                  ? {
                      $case: 'databricksGcpServiceAccount' as const,
                      databricksGcpServiceAccount:
                        d.databricks_gcp_service_account,
                    }
                  : d.cloudflare_api_token !== undefined
                    ? {
                        $case: 'cloudflareApiToken' as const,
                        cloudflareApiToken: d.cloudflare_api_token,
                      }
                    : undefined,
      comment: d.comment,
      readOnly: d.read_only,
      owner: d.owner,
      id: d.id,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      usedForManagedStorage: d.used_for_managed_storage,
      fullName: d.full_name,
      isolationMode: d.isolation_mode,
    }));

export const unmarshalUpdateCredentialRequestSchema: z.ZodType<UpdateCredentialRequest> =
  z
    .object({
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      new_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      skip_validation: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_iam_role: z
        .lazy(() => unmarshalAwsIamRoleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_service_principal: z
        .lazy(() => unmarshalAzureServicePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_service_account_key: z
        .lazy(() => unmarshalGcpServiceAccountKeySchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_managed_identity: z
        .lazy(() => unmarshalAzureManagedIdentitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      databricks_gcp_service_account: z
        .lazy(() => unmarshalDatabricksGcpServiceAccountSchema)
        .nullish()
        .transform(v => v ?? undefined),
      cloudflare_api_token: z
        .lazy(() => unmarshalCloudflareApiTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      used_for_managed_storage: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.aws_iam_role,
          d.azure_service_principal,
          d.gcp_service_account_key,
          d.azure_managed_identity,
          d.databricks_gcp_service_account,
          d.cloudflare_api_token,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'UpdateCredentialRequest.Credential: multiple oneof members set',
      }
    )
    .transform(d => ({
      nameArg: d.name_arg,
      newName: d.new_name,
      skipValidation: d.skip_validation,
      force: d.force,
      name: d.name,
      credential:
        d.aws_iam_role !== undefined
          ? {$case: 'awsIamRole' as const, awsIamRole: d.aws_iam_role}
          : d.azure_service_principal !== undefined
            ? {
                $case: 'azureServicePrincipal' as const,
                azureServicePrincipal: d.azure_service_principal,
              }
            : d.gcp_service_account_key !== undefined
              ? {
                  $case: 'gcpServiceAccountKey' as const,
                  gcpServiceAccountKey: d.gcp_service_account_key,
                }
              : d.azure_managed_identity !== undefined
                ? {
                    $case: 'azureManagedIdentity' as const,
                    azureManagedIdentity: d.azure_managed_identity,
                  }
                : d.databricks_gcp_service_account !== undefined
                  ? {
                      $case: 'databricksGcpServiceAccount' as const,
                      databricksGcpServiceAccount:
                        d.databricks_gcp_service_account,
                    }
                  : d.cloudflare_api_token !== undefined
                    ? {
                        $case: 'cloudflareApiToken' as const,
                        cloudflareApiToken: d.cloudflare_api_token,
                      }
                    : undefined,
      comment: d.comment,
      readOnly: d.read_only,
      owner: d.owner,
      id: d.id,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      usedForManagedStorage: d.used_for_managed_storage,
      fullName: d.full_name,
      isolationMode: d.isolation_mode,
    }));

export const unmarshalUpdateStorageCredentialRequestSchema: z.ZodType<UpdateStorageCredentialRequest> =
  z
    .object({
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      new_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      skip_validation: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_iam_role: z
        .lazy(() => unmarshalAwsIamRoleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_service_principal: z
        .lazy(() => unmarshalAzureServicePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_service_account_key: z
        .lazy(() => unmarshalGcpServiceAccountKeySchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_managed_identity: z
        .lazy(() => unmarshalAzureManagedIdentitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      databricks_gcp_service_account: z
        .lazy(() => unmarshalDatabricksGcpServiceAccountSchema)
        .nullish()
        .transform(v => v ?? undefined),
      cloudflare_api_token: z
        .lazy(() => unmarshalCloudflareApiTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      used_for_managed_storage: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.aws_iam_role,
          d.azure_service_principal,
          d.gcp_service_account_key,
          d.azure_managed_identity,
          d.databricks_gcp_service_account,
          d.cloudflare_api_token,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'UpdateStorageCredentialRequest.Credential: multiple oneof members set',
      }
    )
    .transform(d => ({
      nameArg: d.name_arg,
      newName: d.new_name,
      skipValidation: d.skip_validation,
      force: d.force,
      name: d.name,
      credential:
        d.aws_iam_role !== undefined
          ? {$case: 'awsIamRole' as const, awsIamRole: d.aws_iam_role}
          : d.azure_service_principal !== undefined
            ? {
                $case: 'azureServicePrincipal' as const,
                azureServicePrincipal: d.azure_service_principal,
              }
            : d.gcp_service_account_key !== undefined
              ? {
                  $case: 'gcpServiceAccountKey' as const,
                  gcpServiceAccountKey: d.gcp_service_account_key,
                }
              : d.azure_managed_identity !== undefined
                ? {
                    $case: 'azureManagedIdentity' as const,
                    azureManagedIdentity: d.azure_managed_identity,
                  }
                : d.databricks_gcp_service_account !== undefined
                  ? {
                      $case: 'databricksGcpServiceAccount' as const,
                      databricksGcpServiceAccount:
                        d.databricks_gcp_service_account,
                    }
                  : d.cloudflare_api_token !== undefined
                    ? {
                        $case: 'cloudflareApiToken' as const,
                        cloudflareApiToken: d.cloudflare_api_token,
                      }
                    : undefined,
      comment: d.comment,
      readOnly: d.read_only,
      owner: d.owner,
      id: d.id,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      usedForManagedStorage: d.used_for_managed_storage,
      fullName: d.full_name,
      isolationMode: d.isolation_mode,
    }));

export const unmarshalValidateCredentialRequestSchema: z.ZodType<ValidateCredentialRequest> =
  z
    .object({
      credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_iam_role: z
        .lazy(() => unmarshalAwsIamRoleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_managed_identity: z
        .lazy(() => unmarshalAzureManagedIdentitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      databricks_gcp_service_account: z
        .lazy(() => unmarshalDatabricksGcpServiceAccountSchema)
        .nullish()
        .transform(v => v ?? undefined),
      external_location_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.credential_name,
          d.aws_iam_role,
          d.azure_managed_identity,
          d.databricks_gcp_service_account,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'ValidateCredentialRequest.Credential: multiple oneof members set',
      }
    )
    .transform(d => ({
      credential:
        d.credential_name !== undefined
          ? {
              $case: 'credentialName' as const,
              credentialName: d.credential_name,
            }
          : d.aws_iam_role !== undefined
            ? {$case: 'awsIamRole' as const, awsIamRole: d.aws_iam_role}
            : d.azure_managed_identity !== undefined
              ? {
                  $case: 'azureManagedIdentity' as const,
                  azureManagedIdentity: d.azure_managed_identity,
                }
              : d.databricks_gcp_service_account !== undefined
                ? {
                    $case: 'databricksGcpServiceAccount' as const,
                    databricksGcpServiceAccount:
                      d.databricks_gcp_service_account,
                  }
                : undefined,
      externalLocationName: d.external_location_name,
      url: d.url,
      readOnly: d.read_only,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalValidateCredentialRequest_ValidationResultSchema: z.ZodType<ValidateCredentialRequest_ValidationResult> =
  z
    .object({
      result: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      result: d.result,
      message: d.message,
    }));

export const unmarshalValidateCredentialResponseSchema: z.ZodType<ValidateCredentialResponse> =
  z
    .object({
      results: z
        .array(
          z.lazy(
            () => unmarshalValidateCredentialRequest_ValidationResultSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      isDir: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      results: d.results,
      isDir: d.isDir,
    }));

export const unmarshalValidateStorageCredentialRequestSchema: z.ZodType<ValidateStorageCredentialRequest> =
  z
    .object({
      storage_credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_iam_role: z
        .lazy(() => unmarshalAwsIamRoleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_service_principal: z
        .lazy(() => unmarshalAzureServicePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_managed_identity: z
        .lazy(() => unmarshalAzureManagedIdentitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      databricks_gcp_service_account: z
        .lazy(() => unmarshalDatabricksGcpServiceAccountSchema)
        .nullish()
        .transform(v => v ?? undefined),
      cloudflare_api_token: z
        .lazy(() => unmarshalCloudflareApiTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      external_location_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.storage_credential_name,
          d.aws_iam_role,
          d.azure_service_principal,
          d.azure_managed_identity,
          d.databricks_gcp_service_account,
          d.cloudflare_api_token,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'ValidateStorageCredentialRequest.Credential: multiple oneof members set',
      }
    )
    .transform(d => ({
      credential:
        d.storage_credential_name !== undefined
          ? {
              $case: 'storageCredentialName' as const,
              storageCredentialName: d.storage_credential_name,
            }
          : d.aws_iam_role !== undefined
            ? {$case: 'awsIamRole' as const, awsIamRole: d.aws_iam_role}
            : d.azure_service_principal !== undefined
              ? {
                  $case: 'azureServicePrincipal' as const,
                  azureServicePrincipal: d.azure_service_principal,
                }
              : d.azure_managed_identity !== undefined
                ? {
                    $case: 'azureManagedIdentity' as const,
                    azureManagedIdentity: d.azure_managed_identity,
                  }
                : d.databricks_gcp_service_account !== undefined
                  ? {
                      $case: 'databricksGcpServiceAccount' as const,
                      databricksGcpServiceAccount:
                        d.databricks_gcp_service_account,
                    }
                  : d.cloudflare_api_token !== undefined
                    ? {
                        $case: 'cloudflareApiToken' as const,
                        cloudflareApiToken: d.cloudflare_api_token,
                      }
                    : undefined,
      externalLocationName: d.external_location_name,
      url: d.url,
      readOnly: d.read_only,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalValidateStorageCredentialRequest_ValidationResultSchema: z.ZodType<ValidateStorageCredentialRequest_ValidationResult> =
  z
    .object({
      operation: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      result: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      operation: d.operation,
      result: d.result,
      message: d.message,
    }));

export const unmarshalValidateStorageCredentialResponseSchema: z.ZodType<ValidateStorageCredentialResponse> =
  z
    .object({
      isDir: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      results: z
        .array(
          z.lazy(
            () =>
              unmarshalValidateStorageCredentialRequest_ValidationResultSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      isDir: d.isDir,
      results: d.results,
    }));

export const marshalAccountsCreateStorageCredentialRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    metastoreId: z.string().optional(),
    credentialInfo: z
      .lazy(() => marshalCreateAccountsStorageCredentialSchema)
      .optional(),
    skipValidation: z.boolean().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    metastore_id: d.metastoreId,
    credential_info: d.credentialInfo,
    skip_validation: d.skipValidation,
  }));

export const marshalAccountsCreateStorageCredentialResponseSchema: z.ZodType = z
  .object({
    credentialInfo: z.lazy(() => marshalStorageCredentialInfoSchema).optional(),
  })
  .transform(d => ({
    credential_info: d.credentialInfo,
  }));

export const marshalAccountsDeleteStorageCredentialRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    metastoreId: z.string().optional(),
    nameArg: z.string().optional(),
    force: z.boolean().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    metastore_id: d.metastoreId,
    name_arg: d.nameArg,
    force: d.force,
  }));

export const marshalAccountsDeleteStorageCredentialResponseSchema: z.ZodType =
  z.object({});

export const marshalAccountsGetStorageCredentialRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    metastoreId: z.string().optional(),
    nameArg: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    metastore_id: d.metastoreId,
    name_arg: d.nameArg,
  }));

export const marshalAccountsGetStorageCredentialResponseSchema: z.ZodType = z
  .object({
    credentialInfo: z.lazy(() => marshalStorageCredentialInfoSchema).optional(),
  })
  .transform(d => ({
    credential_info: d.credentialInfo,
  }));

export const marshalAccountsListStorageCredentialsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    metastoreId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    metastore_id: d.metastoreId,
  }));

export const marshalAccountsListStorageCredentialsResponseSchema: z.ZodType = z
  .object({
    storageCredentials: z
      .array(z.lazy(() => marshalStorageCredentialInfoSchema))
      .optional(),
  })
  .transform(d => ({
    storage_credentials: d.storageCredentials,
  }));

export const marshalAccountsUpdateStorageCredentialRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    metastoreId: z.string().optional(),
    nameArg: z.string().optional(),
    credentialInfo: z
      .lazy(() => marshalUpdateAccountsStorageCredentialSchema)
      .optional(),
    skipValidation: z.boolean().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    metastore_id: d.metastoreId,
    name_arg: d.nameArg,
    credential_info: d.credentialInfo,
    skip_validation: d.skipValidation,
  }));

export const marshalAccountsUpdateStorageCredentialResponseSchema: z.ZodType = z
  .object({
    credentialInfo: z.lazy(() => marshalStorageCredentialInfoSchema).optional(),
  })
  .transform(d => ({
    credential_info: d.credentialInfo,
  }));

export const marshalAwsCredentialsSchema: z.ZodType = z
  .object({
    creds: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('stsRole'),
          stsRole: z.lazy(() => marshalAwsCredentials_StsRoleSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.creds?.$case === 'stsRole' && {sts_role: d.creds.stsRole}),
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAwsCredentials_StsRoleSchema: z.ZodType = z
  .object({
    roleArn: z.string().optional(),
  })
  .transform(d => ({
    role_arn: d.roleArn,
  }));

export const marshalAwsIamRoleSchema: z.ZodType = z
  .object({
    roleArn: z.string().optional(),
    unityCatalogIamArn: z.string().optional(),
    externalId: z.string().optional(),
  })
  .transform(d => ({
    role_arn: d.roleArn,
    unity_catalog_iam_arn: d.unityCatalogIamArn,
    external_id: d.externalId,
  }));

export const marshalAzureActiveDirectoryTokenSchema: z.ZodType = z
  .object({
    aadToken: z.string().optional(),
  })
  .transform(d => ({
    aad_token: d.aadToken,
  }));

export const marshalAzureManagedIdentitySchema: z.ZodType = z
  .object({
    accessConnectorId: z.string().optional(),
    managedIdentityId: z.string().optional(),
    credentialId: z.string().optional(),
  })
  .transform(d => ({
    access_connector_id: d.accessConnectorId,
    managed_identity_id: d.managedIdentityId,
    credential_id: d.credentialId,
  }));

export const marshalAzureServicePrincipalSchema: z.ZodType = z
  .object({
    directoryId: z.string().optional(),
    applicationId: z.string().optional(),
    clientSecret: z.string().optional(),
  })
  .transform(d => ({
    directory_id: d.directoryId,
    application_id: d.applicationId,
    client_secret: d.clientSecret,
  }));

export const marshalAzureUserDelegationSasSchema: z.ZodType = z
  .object({
    sasToken: z.string().optional(),
  })
  .transform(d => ({
    sas_token: d.sasToken,
  }));

export const marshalCloudflareApiTokenSchema: z.ZodType = z
  .object({
    accessKeyId: z.string().optional(),
    secretAccessKey: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    access_key_id: d.accessKeyId,
    secret_access_key: d.secretAccessKey,
    account_id: d.accountId,
  }));

export const marshalCreateAccountsStorageCredentialSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    credential: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsIamRole'),
          awsIamRole: z.lazy(() => marshalAwsIamRoleSchema),
        }),
        z.object({
          $case: z.literal('azureServicePrincipal'),
          azureServicePrincipal: z.lazy(
            () => marshalAzureServicePrincipalSchema
          ),
        }),
        z.object({
          $case: z.literal('gcpServiceAccountKey'),
          gcpServiceAccountKey: z.lazy(() => marshalGcpServiceAccountKeySchema),
        }),
        z.object({
          $case: z.literal('azureManagedIdentity'),
          azureManagedIdentity: z.lazy(() => marshalAzureManagedIdentitySchema),
        }),
        z.object({
          $case: z.literal('databricksGcpServiceAccount'),
          databricksGcpServiceAccount: z.lazy(
            () => marshalDatabricksGcpServiceAccountSchema
          ),
        }),
        z.object({
          $case: z.literal('cloudflareApiToken'),
          cloudflareApiToken: z.lazy(() => marshalCloudflareApiTokenSchema),
        }),
      ])
      .optional(),
    comment: z.string().optional(),
    readOnly: z.boolean().optional(),
    owner: z.string().optional(),
    id: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    usedForManagedStorage: z.boolean().optional(),
    fullName: z.string().optional(),
    isolationMode: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    ...(d.credential?.$case === 'awsIamRole' && {
      aws_iam_role: d.credential.awsIamRole,
    }),
    ...(d.credential?.$case === 'azureServicePrincipal' && {
      azure_service_principal: d.credential.azureServicePrincipal,
    }),
    ...(d.credential?.$case === 'gcpServiceAccountKey' && {
      gcp_service_account_key: d.credential.gcpServiceAccountKey,
    }),
    ...(d.credential?.$case === 'azureManagedIdentity' && {
      azure_managed_identity: d.credential.azureManagedIdentity,
    }),
    ...(d.credential?.$case === 'databricksGcpServiceAccount' && {
      databricks_gcp_service_account: d.credential.databricksGcpServiceAccount,
    }),
    ...(d.credential?.$case === 'cloudflareApiToken' && {
      cloudflare_api_token: d.credential.cloudflareApiToken,
    }),
    comment: d.comment,
    read_only: d.readOnly,
    owner: d.owner,
    id: d.id,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    used_for_managed_storage: d.usedForManagedStorage,
    full_name: d.fullName,
    isolation_mode: d.isolationMode,
  }));

export const marshalCreateCredentialAwsCredentialsSchema: z.ZodType = z
  .object({
    creds: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('stsRole'),
          stsRole: z.lazy(() => marshalAwsCredentials_StsRoleSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.creds?.$case === 'stsRole' && {sts_role: d.creds.stsRole}),
  }));

export const marshalCreateCredentialRequestSchema: z.ZodType = z
  .object({
    skipValidation: z.boolean().optional(),
    name: z.string().optional(),
    credential: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsIamRole'),
          awsIamRole: z.lazy(() => marshalAwsIamRoleSchema),
        }),
        z.object({
          $case: z.literal('azureServicePrincipal'),
          azureServicePrincipal: z.lazy(
            () => marshalAzureServicePrincipalSchema
          ),
        }),
        z.object({
          $case: z.literal('gcpServiceAccountKey'),
          gcpServiceAccountKey: z.lazy(() => marshalGcpServiceAccountKeySchema),
        }),
        z.object({
          $case: z.literal('azureManagedIdentity'),
          azureManagedIdentity: z.lazy(() => marshalAzureManagedIdentitySchema),
        }),
        z.object({
          $case: z.literal('databricksGcpServiceAccount'),
          databricksGcpServiceAccount: z.lazy(
            () => marshalDatabricksGcpServiceAccountSchema
          ),
        }),
        z.object({
          $case: z.literal('cloudflareApiToken'),
          cloudflareApiToken: z.lazy(() => marshalCloudflareApiTokenSchema),
        }),
      ])
      .optional(),
    comment: z.string().optional(),
    readOnly: z.boolean().optional(),
    owner: z.string().optional(),
    id: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    usedForManagedStorage: z.boolean().optional(),
    fullName: z.string().optional(),
    isolationMode: z.string().optional(),
  })
  .transform(d => ({
    skip_validation: d.skipValidation,
    name: d.name,
    ...(d.credential?.$case === 'awsIamRole' && {
      aws_iam_role: d.credential.awsIamRole,
    }),
    ...(d.credential?.$case === 'azureServicePrincipal' && {
      azure_service_principal: d.credential.azureServicePrincipal,
    }),
    ...(d.credential?.$case === 'gcpServiceAccountKey' && {
      gcp_service_account_key: d.credential.gcpServiceAccountKey,
    }),
    ...(d.credential?.$case === 'azureManagedIdentity' && {
      azure_managed_identity: d.credential.azureManagedIdentity,
    }),
    ...(d.credential?.$case === 'databricksGcpServiceAccount' && {
      databricks_gcp_service_account: d.credential.databricksGcpServiceAccount,
    }),
    ...(d.credential?.$case === 'cloudflareApiToken' && {
      cloudflare_api_token: d.credential.cloudflareApiToken,
    }),
    comment: d.comment,
    read_only: d.readOnly,
    owner: d.owner,
    id: d.id,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    used_for_managed_storage: d.usedForManagedStorage,
    full_name: d.fullName,
    isolation_mode: d.isolationMode,
  }));

export const marshalCreateCredentialsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    credentialsName: z.string().optional(),
    cloudCredentials: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsCredentials'),
          awsCredentials: z.lazy(
            () => marshalCreateCredentialAwsCredentialsSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    credentials_name: d.credentialsName,
    ...(d.cloudCredentials?.$case === 'awsCredentials' && {
      aws_credentials: d.cloudCredentials.awsCredentials,
    }),
  }));

export const marshalCreateStorageCredentialRequestSchema: z.ZodType = z
  .object({
    skipValidation: z.boolean().optional(),
    name: z.string().optional(),
    credential: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsIamRole'),
          awsIamRole: z.lazy(() => marshalAwsIamRoleSchema),
        }),
        z.object({
          $case: z.literal('azureServicePrincipal'),
          azureServicePrincipal: z.lazy(
            () => marshalAzureServicePrincipalSchema
          ),
        }),
        z.object({
          $case: z.literal('gcpServiceAccountKey'),
          gcpServiceAccountKey: z.lazy(() => marshalGcpServiceAccountKeySchema),
        }),
        z.object({
          $case: z.literal('azureManagedIdentity'),
          azureManagedIdentity: z.lazy(() => marshalAzureManagedIdentitySchema),
        }),
        z.object({
          $case: z.literal('databricksGcpServiceAccount'),
          databricksGcpServiceAccount: z.lazy(
            () => marshalDatabricksGcpServiceAccountSchema
          ),
        }),
        z.object({
          $case: z.literal('cloudflareApiToken'),
          cloudflareApiToken: z.lazy(() => marshalCloudflareApiTokenSchema),
        }),
      ])
      .optional(),
    comment: z.string().optional(),
    readOnly: z.boolean().optional(),
    owner: z.string().optional(),
    id: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    usedForManagedStorage: z.boolean().optional(),
    fullName: z.string().optional(),
    isolationMode: z.string().optional(),
  })
  .transform(d => ({
    skip_validation: d.skipValidation,
    name: d.name,
    ...(d.credential?.$case === 'awsIamRole' && {
      aws_iam_role: d.credential.awsIamRole,
    }),
    ...(d.credential?.$case === 'azureServicePrincipal' && {
      azure_service_principal: d.credential.azureServicePrincipal,
    }),
    ...(d.credential?.$case === 'gcpServiceAccountKey' && {
      gcp_service_account_key: d.credential.gcpServiceAccountKey,
    }),
    ...(d.credential?.$case === 'azureManagedIdentity' && {
      azure_managed_identity: d.credential.azureManagedIdentity,
    }),
    ...(d.credential?.$case === 'databricksGcpServiceAccount' && {
      databricks_gcp_service_account: d.credential.databricksGcpServiceAccount,
    }),
    ...(d.credential?.$case === 'cloudflareApiToken' && {
      cloudflare_api_token: d.credential.cloudflareApiToken,
    }),
    comment: d.comment,
    read_only: d.readOnly,
    owner: d.owner,
    id: d.id,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    used_for_managed_storage: d.usedForManagedStorage,
    full_name: d.fullName,
    isolation_mode: d.isolationMode,
  }));

export const marshalCredentialInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    credential: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsIamRole'),
          awsIamRole: z.lazy(() => marshalAwsIamRoleSchema),
        }),
        z.object({
          $case: z.literal('azureServicePrincipal'),
          azureServicePrincipal: z.lazy(
            () => marshalAzureServicePrincipalSchema
          ),
        }),
        z.object({
          $case: z.literal('gcpServiceAccountKey'),
          gcpServiceAccountKey: z.lazy(() => marshalGcpServiceAccountKeySchema),
        }),
        z.object({
          $case: z.literal('azureManagedIdentity'),
          azureManagedIdentity: z.lazy(() => marshalAzureManagedIdentitySchema),
        }),
        z.object({
          $case: z.literal('databricksGcpServiceAccount'),
          databricksGcpServiceAccount: z.lazy(
            () => marshalDatabricksGcpServiceAccountSchema
          ),
        }),
        z.object({
          $case: z.literal('cloudflareApiToken'),
          cloudflareApiToken: z.lazy(() => marshalCloudflareApiTokenSchema),
        }),
      ])
      .optional(),
    comment: z.string().optional(),
    readOnly: z.boolean().optional(),
    owner: z.string().optional(),
    id: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    usedForManagedStorage: z.boolean().optional(),
    fullName: z.string().optional(),
    isolationMode: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    ...(d.credential?.$case === 'awsIamRole' && {
      aws_iam_role: d.credential.awsIamRole,
    }),
    ...(d.credential?.$case === 'azureServicePrincipal' && {
      azure_service_principal: d.credential.azureServicePrincipal,
    }),
    ...(d.credential?.$case === 'gcpServiceAccountKey' && {
      gcp_service_account_key: d.credential.gcpServiceAccountKey,
    }),
    ...(d.credential?.$case === 'azureManagedIdentity' && {
      azure_managed_identity: d.credential.azureManagedIdentity,
    }),
    ...(d.credential?.$case === 'databricksGcpServiceAccount' && {
      databricks_gcp_service_account: d.credential.databricksGcpServiceAccount,
    }),
    ...(d.credential?.$case === 'cloudflareApiToken' && {
      cloudflare_api_token: d.credential.cloudflareApiToken,
    }),
    comment: d.comment,
    read_only: d.readOnly,
    owner: d.owner,
    id: d.id,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    used_for_managed_storage: d.usedForManagedStorage,
    full_name: d.fullName,
    isolation_mode: d.isolationMode,
  }));

export const marshalCredentialsSchema: z.ZodType = z
  .object({
    credentialsId: z.string().optional(),
    accountId: z.string().optional(),
    cloudCredentials: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsCredentials'),
          awsCredentials: z.lazy(() => marshalAwsCredentialsSchema),
        }),
      ])
      .optional(),
    credentialsName: z.string().optional(),
    creationTime: z.bigint().optional(),
  })
  .transform(d => ({
    credentials_id: d.credentialsId,
    account_id: d.accountId,
    ...(d.cloudCredentials?.$case === 'awsCredentials' && {
      aws_credentials: d.cloudCredentials.awsCredentials,
    }),
    credentials_name: d.credentialsName,
    creation_time: d.creationTime,
  }));

export const marshalDatabricksGcpServiceAccountSchema: z.ZodType = z
  .object({
    email: z.string().optional(),
    privateKeyId: z.string().optional(),
    credentialId: z.string().optional(),
  })
  .transform(d => ({
    email: d.email,
    private_key_id: d.privateKeyId,
    credential_id: d.credentialId,
  }));

export const marshalDeleteCredentialRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    force: z.boolean().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    force: d.force,
  }));

export const marshalDeleteCredentialResponseSchema: z.ZodType = z.object({});

export const marshalDeleteCredentialsRequestSchema: z.ZodType = z
  .object({
    credentialsId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    credentials_id: d.credentialsId,
    account_id: d.accountId,
  }));

export const marshalDeleteStorageCredentialRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    force: z.boolean().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    force: d.force,
  }));

export const marshalDeleteStorageCredentialResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalGcpOauthTokenSchema: z.ZodType = z
  .object({
    oauthToken: z.string().optional(),
  })
  .transform(d => ({
    oauth_token: d.oauthToken,
  }));

export const marshalGcpServiceAccountKeySchema: z.ZodType = z
  .object({
    email: z.string().optional(),
    privateKeyId: z.string().optional(),
    privateKey: z.string().optional(),
  })
  .transform(d => ({
    email: d.email,
    private_key_id: d.privateKeyId,
    private_key: d.privateKey,
  }));

export const marshalGenerateTemporaryPathCredentialRequestSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    operation: z.string().optional(),
    dryRun: z.boolean().optional(),
  })
  .transform(d => ({
    url: d.url,
    operation: d.operation,
    dry_run: d.dryRun,
  }));

export const marshalGenerateTemporaryPathCredentialResponseSchema: z.ZodType = z
  .object({
    credentials: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsTempCredentials'),
          awsTempCredentials: z.lazy(
            () => marshalTemporaryAwsCredentialsSchema
          ),
        }),
        z.object({
          $case: z.literal('azureUserDelegationSas'),
          azureUserDelegationSas: z.lazy(
            () => marshalAzureUserDelegationSasSchema
          ),
        }),
        z.object({
          $case: z.literal('gcpOauthToken'),
          gcpOauthToken: z.lazy(() => marshalGcpOauthTokenSchema),
        }),
        z.object({
          $case: z.literal('azureAad'),
          azureAad: z.lazy(() => marshalAzureActiveDirectoryTokenSchema),
        }),
        z.object({
          $case: z.literal('r2TempCredentials'),
          r2TempCredentials: z.lazy(() => marshalR2CredentialsSchema),
        }),
      ])
      .optional(),
    expirationTime: z.bigint().optional(),
    url: z.string().optional(),
  })
  .transform(d => ({
    ...(d.credentials?.$case === 'awsTempCredentials' && {
      aws_temp_credentials: d.credentials.awsTempCredentials,
    }),
    ...(d.credentials?.$case === 'azureUserDelegationSas' && {
      azure_user_delegation_sas: d.credentials.azureUserDelegationSas,
    }),
    ...(d.credentials?.$case === 'gcpOauthToken' && {
      gcp_oauth_token: d.credentials.gcpOauthToken,
    }),
    ...(d.credentials?.$case === 'azureAad' && {
      azure_aad: d.credentials.azureAad,
    }),
    ...(d.credentials?.$case === 'r2TempCredentials' && {
      r2_temp_credentials: d.credentials.r2TempCredentials,
    }),
    expiration_time: d.expirationTime,
    url: d.url,
  }));

export const marshalGenerateTemporaryServiceCredentialRequestSchema: z.ZodType =
  z
    .object({
      credentialName: z.string().optional(),
      options: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('azureOptions'),
            azureOptions: z.lazy(
              () =>
                marshalGenerateTemporaryServiceCredentialRequest_AzureOptionsSchema
            ),
          }),
          z.object({
            $case: z.literal('gcpOptions'),
            gcpOptions: z.lazy(
              () =>
                marshalGenerateTemporaryServiceCredentialRequest_GcpOptionsSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      credential_name: d.credentialName,
      ...(d.options?.$case === 'azureOptions' && {
        azure_options: d.options.azureOptions,
      }),
      ...(d.options?.$case === 'gcpOptions' && {
        gcp_options: d.options.gcpOptions,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalGenerateTemporaryServiceCredentialRequest_AzureOptionsSchema: z.ZodType =
  z
    .object({
      resources: z.array(z.string()).optional(),
    })
    .transform(d => ({
      resources: d.resources,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalGenerateTemporaryServiceCredentialRequest_GcpOptionsSchema: z.ZodType =
  z
    .object({
      scopes: z.array(z.string()).optional(),
    })
    .transform(d => ({
      scopes: d.scopes,
    }));

export const marshalGenerateTemporaryTableCredentialRequestSchema: z.ZodType = z
  .object({
    tableId: z.string().optional(),
    operation: z.string().optional(),
  })
  .transform(d => ({
    table_id: d.tableId,
    operation: d.operation,
  }));

export const marshalGenerateTemporaryTableCredentialResponseSchema: z.ZodType =
  z
    .object({
      credentials: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('awsTempCredentials'),
            awsTempCredentials: z.lazy(
              () => marshalTemporaryAwsCredentialsSchema
            ),
          }),
          z.object({
            $case: z.literal('azureUserDelegationSas'),
            azureUserDelegationSas: z.lazy(
              () => marshalAzureUserDelegationSasSchema
            ),
          }),
          z.object({
            $case: z.literal('gcpOauthToken'),
            gcpOauthToken: z.lazy(() => marshalGcpOauthTokenSchema),
          }),
          z.object({
            $case: z.literal('azureAad'),
            azureAad: z.lazy(() => marshalAzureActiveDirectoryTokenSchema),
          }),
          z.object({
            $case: z.literal('r2TempCredentials'),
            r2TempCredentials: z.lazy(() => marshalR2CredentialsSchema),
          }),
        ])
        .optional(),
      expirationTime: z.bigint().optional(),
      url: z.string().optional(),
    })
    .transform(d => ({
      ...(d.credentials?.$case === 'awsTempCredentials' && {
        aws_temp_credentials: d.credentials.awsTempCredentials,
      }),
      ...(d.credentials?.$case === 'azureUserDelegationSas' && {
        azure_user_delegation_sas: d.credentials.azureUserDelegationSas,
      }),
      ...(d.credentials?.$case === 'gcpOauthToken' && {
        gcp_oauth_token: d.credentials.gcpOauthToken,
      }),
      ...(d.credentials?.$case === 'azureAad' && {
        azure_aad: d.credentials.azureAad,
      }),
      ...(d.credentials?.$case === 'r2TempCredentials' && {
        r2_temp_credentials: d.credentials.r2TempCredentials,
      }),
      expiration_time: d.expirationTime,
      url: d.url,
    }));

export const marshalGenerateTemporaryVolumeCredentialRequestSchema: z.ZodType =
  z
    .object({
      volumeId: z.string().optional(),
      operation: z.string().optional(),
    })
    .transform(d => ({
      volume_id: d.volumeId,
      operation: d.operation,
    }));

export const marshalGenerateTemporaryVolumeCredentialResponseSchema: z.ZodType =
  z
    .object({
      credentials: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('awsTempCredentials'),
            awsTempCredentials: z.lazy(
              () => marshalTemporaryAwsCredentialsSchema
            ),
          }),
          z.object({
            $case: z.literal('azureUserDelegationSas'),
            azureUserDelegationSas: z.lazy(
              () => marshalAzureUserDelegationSasSchema
            ),
          }),
          z.object({
            $case: z.literal('gcpOauthToken'),
            gcpOauthToken: z.lazy(() => marshalGcpOauthTokenSchema),
          }),
          z.object({
            $case: z.literal('azureAad'),
            azureAad: z.lazy(() => marshalAzureActiveDirectoryTokenSchema),
          }),
          z.object({
            $case: z.literal('r2TempCredentials'),
            r2TempCredentials: z.lazy(() => marshalR2CredentialsSchema),
          }),
        ])
        .optional(),
      expirationTime: z.bigint().optional(),
      url: z.string().optional(),
    })
    .transform(d => ({
      ...(d.credentials?.$case === 'awsTempCredentials' && {
        aws_temp_credentials: d.credentials.awsTempCredentials,
      }),
      ...(d.credentials?.$case === 'azureUserDelegationSas' && {
        azure_user_delegation_sas: d.credentials.azureUserDelegationSas,
      }),
      ...(d.credentials?.$case === 'gcpOauthToken' && {
        gcp_oauth_token: d.credentials.gcpOauthToken,
      }),
      ...(d.credentials?.$case === 'azureAad' && {
        azure_aad: d.credentials.azureAad,
      }),
      ...(d.credentials?.$case === 'r2TempCredentials' && {
        r2_temp_credentials: d.credentials.r2TempCredentials,
      }),
      expiration_time: d.expirationTime,
      url: d.url,
    }));

export const marshalGetCredentialRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
  }));

export const marshalGetCredentialsRequestSchema: z.ZodType = z
  .object({
    credentialsId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    credentials_id: d.credentialsId,
    account_id: d.accountId,
  }));

export const marshalGetStorageCredentialRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
  }));

export const marshalListCredentialsPublicRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
  }));

export const marshalListCredentialsRequestSchema: z.ZodType = z
  .object({
    includeUnbound: z.boolean().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    include_unbound: d.includeUnbound,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalListCredentialsRequest_ResponseSchema: z.ZodType = z
  .object({
    credentials: z.array(z.lazy(() => marshalCredentialInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    credentials: d.credentials,
    next_page_token: d.nextPageToken,
  }));

export const marshalListCredentialsResponseSchema: z.ZodType = z
  .object({
    credentials: z.array(z.lazy(() => marshalCredentialsSchema)).optional(),
  })
  .transform(d => ({
    credentials: d.credentials,
  }));

export const marshalListStorageCredentialsRequestSchema: z.ZodType = z
  .object({
    includeUnbound: z.boolean().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    include_unbound: d.includeUnbound,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListStorageCredentialsResponseSchema: z.ZodType = z
  .object({
    storageCredentials: z
      .array(z.lazy(() => marshalStorageCredentialInfoSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    storage_credentials: d.storageCredentials,
    next_page_token: d.nextPageToken,
  }));

export const marshalR2CredentialsSchema: z.ZodType = z
  .object({
    accessKeyId: z.string().optional(),
    secretAccessKey: z.string().optional(),
    sessionToken: z.string().optional(),
  })
  .transform(d => ({
    access_key_id: d.accessKeyId,
    secret_access_key: d.secretAccessKey,
    session_token: d.sessionToken,
  }));

export const marshalStorageCredentialInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    credential: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsIamRole'),
          awsIamRole: z.lazy(() => marshalAwsIamRoleSchema),
        }),
        z.object({
          $case: z.literal('azureServicePrincipal'),
          azureServicePrincipal: z.lazy(
            () => marshalAzureServicePrincipalSchema
          ),
        }),
        z.object({
          $case: z.literal('gcpServiceAccountKey'),
          gcpServiceAccountKey: z.lazy(() => marshalGcpServiceAccountKeySchema),
        }),
        z.object({
          $case: z.literal('azureManagedIdentity'),
          azureManagedIdentity: z.lazy(() => marshalAzureManagedIdentitySchema),
        }),
        z.object({
          $case: z.literal('databricksGcpServiceAccount'),
          databricksGcpServiceAccount: z.lazy(
            () => marshalDatabricksGcpServiceAccountSchema
          ),
        }),
        z.object({
          $case: z.literal('cloudflareApiToken'),
          cloudflareApiToken: z.lazy(() => marshalCloudflareApiTokenSchema),
        }),
      ])
      .optional(),
    comment: z.string().optional(),
    readOnly: z.boolean().optional(),
    owner: z.string().optional(),
    id: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    usedForManagedStorage: z.boolean().optional(),
    fullName: z.string().optional(),
    isolationMode: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    ...(d.credential?.$case === 'awsIamRole' && {
      aws_iam_role: d.credential.awsIamRole,
    }),
    ...(d.credential?.$case === 'azureServicePrincipal' && {
      azure_service_principal: d.credential.azureServicePrincipal,
    }),
    ...(d.credential?.$case === 'gcpServiceAccountKey' && {
      gcp_service_account_key: d.credential.gcpServiceAccountKey,
    }),
    ...(d.credential?.$case === 'azureManagedIdentity' && {
      azure_managed_identity: d.credential.azureManagedIdentity,
    }),
    ...(d.credential?.$case === 'databricksGcpServiceAccount' && {
      databricks_gcp_service_account: d.credential.databricksGcpServiceAccount,
    }),
    ...(d.credential?.$case === 'cloudflareApiToken' && {
      cloudflare_api_token: d.credential.cloudflareApiToken,
    }),
    comment: d.comment,
    read_only: d.readOnly,
    owner: d.owner,
    id: d.id,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    used_for_managed_storage: d.usedForManagedStorage,
    full_name: d.fullName,
    isolation_mode: d.isolationMode,
  }));

export const marshalTemporaryAwsCredentialsSchema: z.ZodType = z
  .object({
    accessKeyId: z.string().optional(),
    secretAccessKey: z.string().optional(),
    sessionToken: z.string().optional(),
    accessPoint: z.string().optional(),
  })
  .transform(d => ({
    access_key_id: d.accessKeyId,
    secret_access_key: d.secretAccessKey,
    session_token: d.sessionToken,
    access_point: d.accessPoint,
  }));

export const marshalTemporaryCredentialsSchema: z.ZodType = z
  .object({
    credentials: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsTempCredentials'),
          awsTempCredentials: z.lazy(
            () => marshalTemporaryAwsCredentialsSchema
          ),
        }),
        z.object({
          $case: z.literal('azureUserDelegationSas'),
          azureUserDelegationSas: z.lazy(
            () => marshalAzureUserDelegationSasSchema
          ),
        }),
        z.object({
          $case: z.literal('gcpOauthToken'),
          gcpOauthToken: z.lazy(() => marshalGcpOauthTokenSchema),
        }),
        z.object({
          $case: z.literal('azureAad'),
          azureAad: z.lazy(() => marshalAzureActiveDirectoryTokenSchema),
        }),
        z.object({
          $case: z.literal('r2TempCredentials'),
          r2TempCredentials: z.lazy(() => marshalR2CredentialsSchema),
        }),
      ])
      .optional(),
    expirationTime: z.bigint().optional(),
    url: z.string().optional(),
  })
  .transform(d => ({
    ...(d.credentials?.$case === 'awsTempCredentials' && {
      aws_temp_credentials: d.credentials.awsTempCredentials,
    }),
    ...(d.credentials?.$case === 'azureUserDelegationSas' && {
      azure_user_delegation_sas: d.credentials.azureUserDelegationSas,
    }),
    ...(d.credentials?.$case === 'gcpOauthToken' && {
      gcp_oauth_token: d.credentials.gcpOauthToken,
    }),
    ...(d.credentials?.$case === 'azureAad' && {
      azure_aad: d.credentials.azureAad,
    }),
    ...(d.credentials?.$case === 'r2TempCredentials' && {
      r2_temp_credentials: d.credentials.r2TempCredentials,
    }),
    expiration_time: d.expirationTime,
    url: d.url,
  }));

export const marshalUpdateAccountsStorageCredentialSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    credential: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsIamRole'),
          awsIamRole: z.lazy(() => marshalAwsIamRoleSchema),
        }),
        z.object({
          $case: z.literal('azureServicePrincipal'),
          azureServicePrincipal: z.lazy(
            () => marshalAzureServicePrincipalSchema
          ),
        }),
        z.object({
          $case: z.literal('gcpServiceAccountKey'),
          gcpServiceAccountKey: z.lazy(() => marshalGcpServiceAccountKeySchema),
        }),
        z.object({
          $case: z.literal('azureManagedIdentity'),
          azureManagedIdentity: z.lazy(() => marshalAzureManagedIdentitySchema),
        }),
        z.object({
          $case: z.literal('databricksGcpServiceAccount'),
          databricksGcpServiceAccount: z.lazy(
            () => marshalDatabricksGcpServiceAccountSchema
          ),
        }),
        z.object({
          $case: z.literal('cloudflareApiToken'),
          cloudflareApiToken: z.lazy(() => marshalCloudflareApiTokenSchema),
        }),
      ])
      .optional(),
    comment: z.string().optional(),
    readOnly: z.boolean().optional(),
    owner: z.string().optional(),
    id: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    usedForManagedStorage: z.boolean().optional(),
    fullName: z.string().optional(),
    isolationMode: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    ...(d.credential?.$case === 'awsIamRole' && {
      aws_iam_role: d.credential.awsIamRole,
    }),
    ...(d.credential?.$case === 'azureServicePrincipal' && {
      azure_service_principal: d.credential.azureServicePrincipal,
    }),
    ...(d.credential?.$case === 'gcpServiceAccountKey' && {
      gcp_service_account_key: d.credential.gcpServiceAccountKey,
    }),
    ...(d.credential?.$case === 'azureManagedIdentity' && {
      azure_managed_identity: d.credential.azureManagedIdentity,
    }),
    ...(d.credential?.$case === 'databricksGcpServiceAccount' && {
      databricks_gcp_service_account: d.credential.databricksGcpServiceAccount,
    }),
    ...(d.credential?.$case === 'cloudflareApiToken' && {
      cloudflare_api_token: d.credential.cloudflareApiToken,
    }),
    comment: d.comment,
    read_only: d.readOnly,
    owner: d.owner,
    id: d.id,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    used_for_managed_storage: d.usedForManagedStorage,
    full_name: d.fullName,
    isolation_mode: d.isolationMode,
  }));

export const marshalUpdateCredentialRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    newName: z.string().optional(),
    skipValidation: z.boolean().optional(),
    force: z.boolean().optional(),
    name: z.string().optional(),
    credential: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsIamRole'),
          awsIamRole: z.lazy(() => marshalAwsIamRoleSchema),
        }),
        z.object({
          $case: z.literal('azureServicePrincipal'),
          azureServicePrincipal: z.lazy(
            () => marshalAzureServicePrincipalSchema
          ),
        }),
        z.object({
          $case: z.literal('gcpServiceAccountKey'),
          gcpServiceAccountKey: z.lazy(() => marshalGcpServiceAccountKeySchema),
        }),
        z.object({
          $case: z.literal('azureManagedIdentity'),
          azureManagedIdentity: z.lazy(() => marshalAzureManagedIdentitySchema),
        }),
        z.object({
          $case: z.literal('databricksGcpServiceAccount'),
          databricksGcpServiceAccount: z.lazy(
            () => marshalDatabricksGcpServiceAccountSchema
          ),
        }),
        z.object({
          $case: z.literal('cloudflareApiToken'),
          cloudflareApiToken: z.lazy(() => marshalCloudflareApiTokenSchema),
        }),
      ])
      .optional(),
    comment: z.string().optional(),
    readOnly: z.boolean().optional(),
    owner: z.string().optional(),
    id: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    usedForManagedStorage: z.boolean().optional(),
    fullName: z.string().optional(),
    isolationMode: z.string().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    new_name: d.newName,
    skip_validation: d.skipValidation,
    force: d.force,
    name: d.name,
    ...(d.credential?.$case === 'awsIamRole' && {
      aws_iam_role: d.credential.awsIamRole,
    }),
    ...(d.credential?.$case === 'azureServicePrincipal' && {
      azure_service_principal: d.credential.azureServicePrincipal,
    }),
    ...(d.credential?.$case === 'gcpServiceAccountKey' && {
      gcp_service_account_key: d.credential.gcpServiceAccountKey,
    }),
    ...(d.credential?.$case === 'azureManagedIdentity' && {
      azure_managed_identity: d.credential.azureManagedIdentity,
    }),
    ...(d.credential?.$case === 'databricksGcpServiceAccount' && {
      databricks_gcp_service_account: d.credential.databricksGcpServiceAccount,
    }),
    ...(d.credential?.$case === 'cloudflareApiToken' && {
      cloudflare_api_token: d.credential.cloudflareApiToken,
    }),
    comment: d.comment,
    read_only: d.readOnly,
    owner: d.owner,
    id: d.id,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    used_for_managed_storage: d.usedForManagedStorage,
    full_name: d.fullName,
    isolation_mode: d.isolationMode,
  }));

export const marshalUpdateStorageCredentialRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    newName: z.string().optional(),
    skipValidation: z.boolean().optional(),
    force: z.boolean().optional(),
    name: z.string().optional(),
    credential: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsIamRole'),
          awsIamRole: z.lazy(() => marshalAwsIamRoleSchema),
        }),
        z.object({
          $case: z.literal('azureServicePrincipal'),
          azureServicePrincipal: z.lazy(
            () => marshalAzureServicePrincipalSchema
          ),
        }),
        z.object({
          $case: z.literal('gcpServiceAccountKey'),
          gcpServiceAccountKey: z.lazy(() => marshalGcpServiceAccountKeySchema),
        }),
        z.object({
          $case: z.literal('azureManagedIdentity'),
          azureManagedIdentity: z.lazy(() => marshalAzureManagedIdentitySchema),
        }),
        z.object({
          $case: z.literal('databricksGcpServiceAccount'),
          databricksGcpServiceAccount: z.lazy(
            () => marshalDatabricksGcpServiceAccountSchema
          ),
        }),
        z.object({
          $case: z.literal('cloudflareApiToken'),
          cloudflareApiToken: z.lazy(() => marshalCloudflareApiTokenSchema),
        }),
      ])
      .optional(),
    comment: z.string().optional(),
    readOnly: z.boolean().optional(),
    owner: z.string().optional(),
    id: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    usedForManagedStorage: z.boolean().optional(),
    fullName: z.string().optional(),
    isolationMode: z.string().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    new_name: d.newName,
    skip_validation: d.skipValidation,
    force: d.force,
    name: d.name,
    ...(d.credential?.$case === 'awsIamRole' && {
      aws_iam_role: d.credential.awsIamRole,
    }),
    ...(d.credential?.$case === 'azureServicePrincipal' && {
      azure_service_principal: d.credential.azureServicePrincipal,
    }),
    ...(d.credential?.$case === 'gcpServiceAccountKey' && {
      gcp_service_account_key: d.credential.gcpServiceAccountKey,
    }),
    ...(d.credential?.$case === 'azureManagedIdentity' && {
      azure_managed_identity: d.credential.azureManagedIdentity,
    }),
    ...(d.credential?.$case === 'databricksGcpServiceAccount' && {
      databricks_gcp_service_account: d.credential.databricksGcpServiceAccount,
    }),
    ...(d.credential?.$case === 'cloudflareApiToken' && {
      cloudflare_api_token: d.credential.cloudflareApiToken,
    }),
    comment: d.comment,
    read_only: d.readOnly,
    owner: d.owner,
    id: d.id,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    used_for_managed_storage: d.usedForManagedStorage,
    full_name: d.fullName,
    isolation_mode: d.isolationMode,
  }));

export const marshalValidateCredentialRequestSchema: z.ZodType = z
  .object({
    credential: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('credentialName'),
          credentialName: z.string(),
        }),
        z.object({
          $case: z.literal('awsIamRole'),
          awsIamRole: z.lazy(() => marshalAwsIamRoleSchema),
        }),
        z.object({
          $case: z.literal('azureManagedIdentity'),
          azureManagedIdentity: z.lazy(() => marshalAzureManagedIdentitySchema),
        }),
        z.object({
          $case: z.literal('databricksGcpServiceAccount'),
          databricksGcpServiceAccount: z.lazy(
            () => marshalDatabricksGcpServiceAccountSchema
          ),
        }),
      ])
      .optional(),
    externalLocationName: z.string().optional(),
    url: z.string().optional(),
    readOnly: z.boolean().optional(),
  })
  .transform(d => ({
    ...(d.credential?.$case === 'credentialName' && {
      credential_name: d.credential.credentialName,
    }),
    ...(d.credential?.$case === 'awsIamRole' && {
      aws_iam_role: d.credential.awsIamRole,
    }),
    ...(d.credential?.$case === 'azureManagedIdentity' && {
      azure_managed_identity: d.credential.azureManagedIdentity,
    }),
    ...(d.credential?.$case === 'databricksGcpServiceAccount' && {
      databricks_gcp_service_account: d.credential.databricksGcpServiceAccount,
    }),
    external_location_name: d.externalLocationName,
    url: d.url,
    read_only: d.readOnly,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalValidateCredentialRequest_ValidationResultSchema: z.ZodType =
  z
    .object({
      result: z.string().optional(),
      message: z.string().optional(),
    })
    .transform(d => ({
      result: d.result,
      message: d.message,
    }));

export const marshalValidateCredentialResponseSchema: z.ZodType = z
  .object({
    results: z
      .array(
        z.lazy(() => marshalValidateCredentialRequest_ValidationResultSchema)
      )
      .optional(),
    isDir: z.boolean().optional(),
  })
  .transform(d => ({
    results: d.results,
    isDir: d.isDir,
  }));

export const marshalValidateStorageCredentialRequestSchema: z.ZodType = z
  .object({
    credential: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('storageCredentialName'),
          storageCredentialName: z.string(),
        }),
        z.object({
          $case: z.literal('awsIamRole'),
          awsIamRole: z.lazy(() => marshalAwsIamRoleSchema),
        }),
        z.object({
          $case: z.literal('azureServicePrincipal'),
          azureServicePrincipal: z.lazy(
            () => marshalAzureServicePrincipalSchema
          ),
        }),
        z.object({
          $case: z.literal('azureManagedIdentity'),
          azureManagedIdentity: z.lazy(() => marshalAzureManagedIdentitySchema),
        }),
        z.object({
          $case: z.literal('databricksGcpServiceAccount'),
          databricksGcpServiceAccount: z.lazy(
            () => marshalDatabricksGcpServiceAccountSchema
          ),
        }),
        z.object({
          $case: z.literal('cloudflareApiToken'),
          cloudflareApiToken: z.lazy(() => marshalCloudflareApiTokenSchema),
        }),
      ])
      .optional(),
    externalLocationName: z.string().optional(),
    url: z.string().optional(),
    readOnly: z.boolean().optional(),
  })
  .transform(d => ({
    ...(d.credential?.$case === 'storageCredentialName' && {
      storage_credential_name: d.credential.storageCredentialName,
    }),
    ...(d.credential?.$case === 'awsIamRole' && {
      aws_iam_role: d.credential.awsIamRole,
    }),
    ...(d.credential?.$case === 'azureServicePrincipal' && {
      azure_service_principal: d.credential.azureServicePrincipal,
    }),
    ...(d.credential?.$case === 'azureManagedIdentity' && {
      azure_managed_identity: d.credential.azureManagedIdentity,
    }),
    ...(d.credential?.$case === 'databricksGcpServiceAccount' && {
      databricks_gcp_service_account: d.credential.databricksGcpServiceAccount,
    }),
    ...(d.credential?.$case === 'cloudflareApiToken' && {
      cloudflare_api_token: d.credential.cloudflareApiToken,
    }),
    external_location_name: d.externalLocationName,
    url: d.url,
    read_only: d.readOnly,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalValidateStorageCredentialRequest_ValidationResultSchema: z.ZodType =
  z
    .object({
      operation: z.string().optional(),
      result: z.string().optional(),
      message: z.string().optional(),
    })
    .transform(d => ({
      operation: d.operation,
      result: d.result,
      message: d.message,
    }));

export const marshalValidateStorageCredentialResponseSchema: z.ZodType = z
  .object({
    isDir: z.boolean().optional(),
    results: z
      .array(
        z.lazy(
          () => marshalValidateStorageCredentialRequest_ValidationResultSchema
        )
      )
      .optional(),
  })
  .transform(d => ({
    isDir: d.isDir,
    results: d.results,
  }));

/** Converts AccountsCreateStorageCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsCreateStorageCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsCreateStorageCredentialRequest): string =>
    jsonBigint.stringify(
      marshalAccountsCreateStorageCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsCreateStorageCredentialRequest =>
    unmarshalAccountsCreateStorageCredentialRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsCreateStorageCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsCreateStorageCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsCreateStorageCredentialResponse): string =>
    jsonBigint.stringify(
      marshalAccountsCreateStorageCredentialResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsCreateStorageCredentialResponse =>
    unmarshalAccountsCreateStorageCredentialResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsDeleteStorageCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsDeleteStorageCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsDeleteStorageCredentialRequest): string =>
    jsonBigint.stringify(
      marshalAccountsDeleteStorageCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsDeleteStorageCredentialRequest =>
    unmarshalAccountsDeleteStorageCredentialRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsDeleteStorageCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsDeleteStorageCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsDeleteStorageCredentialResponse): string =>
    jsonBigint.stringify(
      marshalAccountsDeleteStorageCredentialResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsDeleteStorageCredentialResponse =>
    unmarshalAccountsDeleteStorageCredentialResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsGetStorageCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsGetStorageCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsGetStorageCredentialRequest): string =>
    jsonBigint.stringify(
      marshalAccountsGetStorageCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsGetStorageCredentialRequest =>
    unmarshalAccountsGetStorageCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts AccountsGetStorageCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsGetStorageCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsGetStorageCredentialResponse): string =>
    jsonBigint.stringify(
      marshalAccountsGetStorageCredentialResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsGetStorageCredentialResponse =>
    unmarshalAccountsGetStorageCredentialResponseSchema.parse(parseJson(json)),
};

/** Converts AccountsListStorageCredentialsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsListStorageCredentialsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsListStorageCredentialsRequest): string =>
    jsonBigint.stringify(
      marshalAccountsListStorageCredentialsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsListStorageCredentialsRequest =>
    unmarshalAccountsListStorageCredentialsRequestSchema.parse(parseJson(json)),
};

/** Converts AccountsListStorageCredentialsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsListStorageCredentialsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsListStorageCredentialsResponse): string =>
    jsonBigint.stringify(
      marshalAccountsListStorageCredentialsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsListStorageCredentialsResponse =>
    unmarshalAccountsListStorageCredentialsResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsUpdateStorageCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsUpdateStorageCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsUpdateStorageCredentialRequest): string =>
    jsonBigint.stringify(
      marshalAccountsUpdateStorageCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsUpdateStorageCredentialRequest =>
    unmarshalAccountsUpdateStorageCredentialRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsUpdateStorageCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsUpdateStorageCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsUpdateStorageCredentialResponse): string =>
    jsonBigint.stringify(
      marshalAccountsUpdateStorageCredentialResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsUpdateStorageCredentialResponse =>
    unmarshalAccountsUpdateStorageCredentialResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts AwsCredentials messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AwsCredentials = {
  /** Returns the JSON of the message. */
  toJson: (message: AwsCredentials): string =>
    jsonBigint.stringify(marshalAwsCredentialsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AwsCredentials =>
    unmarshalAwsCredentialsSchema.parse(parseJson(json)),
};

/** Converts AwsCredentials_StsRole messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AwsCredentials_StsRole = {
  /** Returns the JSON of the message. */
  toJson: (message: AwsCredentials_StsRole): string =>
    jsonBigint.stringify(marshalAwsCredentials_StsRoleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AwsCredentials_StsRole =>
    unmarshalAwsCredentials_StsRoleSchema.parse(parseJson(json)),
};

/** Converts AwsIamRole messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AwsIamRole = {
  /** Returns the JSON of the message. */
  toJson: (message: AwsIamRole): string =>
    jsonBigint.stringify(marshalAwsIamRoleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AwsIamRole =>
    unmarshalAwsIamRoleSchema.parse(parseJson(json)),
};

/** Converts AzureActiveDirectoryToken messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AzureActiveDirectoryToken = {
  /** Returns the JSON of the message. */
  toJson: (message: AzureActiveDirectoryToken): string =>
    jsonBigint.stringify(marshalAzureActiveDirectoryTokenSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AzureActiveDirectoryToken =>
    unmarshalAzureActiveDirectoryTokenSchema.parse(parseJson(json)),
};

/** Converts AzureManagedIdentity messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AzureManagedIdentity = {
  /** Returns the JSON of the message. */
  toJson: (message: AzureManagedIdentity): string =>
    jsonBigint.stringify(marshalAzureManagedIdentitySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AzureManagedIdentity =>
    unmarshalAzureManagedIdentitySchema.parse(parseJson(json)),
};

/** Converts AzureServicePrincipal messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AzureServicePrincipal = {
  /** Returns the JSON of the message. */
  toJson: (message: AzureServicePrincipal): string =>
    jsonBigint.stringify(marshalAzureServicePrincipalSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AzureServicePrincipal =>
    unmarshalAzureServicePrincipalSchema.parse(parseJson(json)),
};

/** Converts AzureUserDelegationSas messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AzureUserDelegationSas = {
  /** Returns the JSON of the message. */
  toJson: (message: AzureUserDelegationSas): string =>
    jsonBigint.stringify(marshalAzureUserDelegationSasSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AzureUserDelegationSas =>
    unmarshalAzureUserDelegationSasSchema.parse(parseJson(json)),
};

/** Converts CloudflareApiToken messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CloudflareApiToken = {
  /** Returns the JSON of the message. */
  toJson: (message: CloudflareApiToken): string =>
    jsonBigint.stringify(marshalCloudflareApiTokenSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CloudflareApiToken =>
    unmarshalCloudflareApiTokenSchema.parse(parseJson(json)),
};

/** Converts CreateAccountsStorageCredential messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAccountsStorageCredential = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAccountsStorageCredential): string =>
    jsonBigint.stringify(
      marshalCreateAccountsStorageCredentialSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAccountsStorageCredential =>
    unmarshalCreateAccountsStorageCredentialSchema.parse(parseJson(json)),
};

/** Converts CreateCredentialAwsCredentials messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCredentialAwsCredentials = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCredentialAwsCredentials): string =>
    jsonBigint.stringify(
      marshalCreateCredentialAwsCredentialsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCredentialAwsCredentials =>
    unmarshalCreateCredentialAwsCredentialsSchema.parse(parseJson(json)),
};

/** Converts CreateCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCredentialRequest): string =>
    jsonBigint.stringify(marshalCreateCredentialRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCredentialRequest =>
    unmarshalCreateCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts CreateCredentialsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCredentialsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCredentialsRequest): string =>
    jsonBigint.stringify(marshalCreateCredentialsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCredentialsRequest =>
    unmarshalCreateCredentialsRequestSchema.parse(parseJson(json)),
};

/** Converts CreateStorageCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateStorageCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateStorageCredentialRequest): string =>
    jsonBigint.stringify(
      marshalCreateStorageCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateStorageCredentialRequest =>
    unmarshalCreateStorageCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts CredentialInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CredentialInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: CredentialInfo): string =>
    jsonBigint.stringify(marshalCredentialInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CredentialInfo =>
    unmarshalCredentialInfoSchema.parse(parseJson(json)),
};

/** Converts Credentials messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Credentials = {
  /** Returns the JSON of the message. */
  toJson: (message: Credentials): string =>
    jsonBigint.stringify(marshalCredentialsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Credentials =>
    unmarshalCredentialsSchema.parse(parseJson(json)),
};

/** Converts DatabricksGcpServiceAccount messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabricksGcpServiceAccount = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabricksGcpServiceAccount): string =>
    jsonBigint.stringify(
      marshalDatabricksGcpServiceAccountSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabricksGcpServiceAccount =>
    unmarshalDatabricksGcpServiceAccountSchema.parse(parseJson(json)),
};

/** Converts DeleteCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCredentialRequest): string =>
    jsonBigint.stringify(marshalDeleteCredentialRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCredentialRequest =>
    unmarshalDeleteCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCredentialResponse): string =>
    jsonBigint.stringify(marshalDeleteCredentialResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCredentialResponse =>
    unmarshalDeleteCredentialResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteCredentialsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCredentialsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCredentialsRequest): string =>
    jsonBigint.stringify(marshalDeleteCredentialsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCredentialsRequest =>
    unmarshalDeleteCredentialsRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteStorageCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteStorageCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteStorageCredentialRequest): string =>
    jsonBigint.stringify(
      marshalDeleteStorageCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteStorageCredentialRequest =>
    unmarshalDeleteStorageCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteStorageCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteStorageCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteStorageCredentialResponse): string =>
    jsonBigint.stringify(
      marshalDeleteStorageCredentialResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteStorageCredentialResponse =>
    unmarshalDeleteStorageCredentialResponseSchema.parse(parseJson(json)),
};

/** Converts GcpOauthToken messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GcpOauthToken = {
  /** Returns the JSON of the message. */
  toJson: (message: GcpOauthToken): string =>
    jsonBigint.stringify(marshalGcpOauthTokenSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GcpOauthToken =>
    unmarshalGcpOauthTokenSchema.parse(parseJson(json)),
};

/** Converts GcpServiceAccountKey messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GcpServiceAccountKey = {
  /** Returns the JSON of the message. */
  toJson: (message: GcpServiceAccountKey): string =>
    jsonBigint.stringify(marshalGcpServiceAccountKeySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GcpServiceAccountKey =>
    unmarshalGcpServiceAccountKeySchema.parse(parseJson(json)),
};

/** Converts GenerateTemporaryPathCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenerateTemporaryPathCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenerateTemporaryPathCredentialRequest): string =>
    jsonBigint.stringify(
      marshalGenerateTemporaryPathCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenerateTemporaryPathCredentialRequest =>
    unmarshalGenerateTemporaryPathCredentialRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenerateTemporaryPathCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenerateTemporaryPathCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenerateTemporaryPathCredentialResponse): string =>
    jsonBigint.stringify(
      marshalGenerateTemporaryPathCredentialResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenerateTemporaryPathCredentialResponse =>
    unmarshalGenerateTemporaryPathCredentialResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenerateTemporaryServiceCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenerateTemporaryServiceCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenerateTemporaryServiceCredentialRequest): string =>
    jsonBigint.stringify(
      marshalGenerateTemporaryServiceCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenerateTemporaryServiceCredentialRequest =>
    unmarshalGenerateTemporaryServiceCredentialRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenerateTemporaryServiceCredentialRequest_AzureOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenerateTemporaryServiceCredentialRequest_AzureOptions = {
  /** Returns the JSON of the message. */
  toJson: (
    message: GenerateTemporaryServiceCredentialRequest_AzureOptions
  ): string =>
    jsonBigint.stringify(
      marshalGenerateTemporaryServiceCredentialRequest_AzureOptionsSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): GenerateTemporaryServiceCredentialRequest_AzureOptions =>
    unmarshalGenerateTemporaryServiceCredentialRequest_AzureOptionsSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenerateTemporaryServiceCredentialRequest_GcpOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenerateTemporaryServiceCredentialRequest_GcpOptions = {
  /** Returns the JSON of the message. */
  toJson: (
    message: GenerateTemporaryServiceCredentialRequest_GcpOptions
  ): string =>
    jsonBigint.stringify(
      marshalGenerateTemporaryServiceCredentialRequest_GcpOptionsSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): GenerateTemporaryServiceCredentialRequest_GcpOptions =>
    unmarshalGenerateTemporaryServiceCredentialRequest_GcpOptionsSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenerateTemporaryTableCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenerateTemporaryTableCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenerateTemporaryTableCredentialRequest): string =>
    jsonBigint.stringify(
      marshalGenerateTemporaryTableCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenerateTemporaryTableCredentialRequest =>
    unmarshalGenerateTemporaryTableCredentialRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenerateTemporaryTableCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenerateTemporaryTableCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenerateTemporaryTableCredentialResponse): string =>
    jsonBigint.stringify(
      marshalGenerateTemporaryTableCredentialResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenerateTemporaryTableCredentialResponse =>
    unmarshalGenerateTemporaryTableCredentialResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenerateTemporaryVolumeCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenerateTemporaryVolumeCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenerateTemporaryVolumeCredentialRequest): string =>
    jsonBigint.stringify(
      marshalGenerateTemporaryVolumeCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenerateTemporaryVolumeCredentialRequest =>
    unmarshalGenerateTemporaryVolumeCredentialRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenerateTemporaryVolumeCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenerateTemporaryVolumeCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenerateTemporaryVolumeCredentialResponse): string =>
    jsonBigint.stringify(
      marshalGenerateTemporaryVolumeCredentialResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenerateTemporaryVolumeCredentialResponse =>
    unmarshalGenerateTemporaryVolumeCredentialResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCredentialRequest): string =>
    jsonBigint.stringify(marshalGetCredentialRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCredentialRequest =>
    unmarshalGetCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts GetCredentialsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCredentialsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCredentialsRequest): string =>
    jsonBigint.stringify(marshalGetCredentialsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCredentialsRequest =>
    unmarshalGetCredentialsRequestSchema.parse(parseJson(json)),
};

/** Converts GetStorageCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetStorageCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetStorageCredentialRequest): string =>
    jsonBigint.stringify(
      marshalGetStorageCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetStorageCredentialRequest =>
    unmarshalGetStorageCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts ListCredentialsPublicRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCredentialsPublicRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCredentialsPublicRequest): string =>
    jsonBigint.stringify(
      marshalListCredentialsPublicRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCredentialsPublicRequest =>
    unmarshalListCredentialsPublicRequestSchema.parse(parseJson(json)),
};

/** Converts ListCredentialsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCredentialsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCredentialsRequest): string =>
    jsonBigint.stringify(marshalListCredentialsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCredentialsRequest =>
    unmarshalListCredentialsRequestSchema.parse(parseJson(json)),
};

/** Converts ListCredentialsRequest_Response messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCredentialsRequest_Response = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCredentialsRequest_Response): string =>
    jsonBigint.stringify(
      marshalListCredentialsRequest_ResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCredentialsRequest_Response =>
    unmarshalListCredentialsRequest_ResponseSchema.parse(parseJson(json)),
};

/** Converts ListCredentialsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCredentialsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCredentialsResponse): string =>
    jsonBigint.stringify(marshalListCredentialsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCredentialsResponse =>
    unmarshalListCredentialsResponseSchema.parse(parseJson(json)),
};

/** Converts ListStorageCredentialsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListStorageCredentialsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListStorageCredentialsRequest): string =>
    jsonBigint.stringify(
      marshalListStorageCredentialsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListStorageCredentialsRequest =>
    unmarshalListStorageCredentialsRequestSchema.parse(parseJson(json)),
};

/** Converts ListStorageCredentialsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListStorageCredentialsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListStorageCredentialsResponse): string =>
    jsonBigint.stringify(
      marshalListStorageCredentialsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListStorageCredentialsResponse =>
    unmarshalListStorageCredentialsResponseSchema.parse(parseJson(json)),
};

/** Converts R2Credentials messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const R2Credentials = {
  /** Returns the JSON of the message. */
  toJson: (message: R2Credentials): string =>
    jsonBigint.stringify(marshalR2CredentialsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): R2Credentials =>
    unmarshalR2CredentialsSchema.parse(parseJson(json)),
};

/** Converts StorageCredentialInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StorageCredentialInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: StorageCredentialInfo): string =>
    jsonBigint.stringify(marshalStorageCredentialInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StorageCredentialInfo =>
    unmarshalStorageCredentialInfoSchema.parse(parseJson(json)),
};

/** Converts TemporaryAwsCredentials messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TemporaryAwsCredentials = {
  /** Returns the JSON of the message. */
  toJson: (message: TemporaryAwsCredentials): string =>
    jsonBigint.stringify(marshalTemporaryAwsCredentialsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TemporaryAwsCredentials =>
    unmarshalTemporaryAwsCredentialsSchema.parse(parseJson(json)),
};

/** Converts TemporaryCredentials messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TemporaryCredentials = {
  /** Returns the JSON of the message. */
  toJson: (message: TemporaryCredentials): string =>
    jsonBigint.stringify(marshalTemporaryCredentialsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TemporaryCredentials =>
    unmarshalTemporaryCredentialsSchema.parse(parseJson(json)),
};

/** Converts UpdateAccountsStorageCredential messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAccountsStorageCredential = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAccountsStorageCredential): string =>
    jsonBigint.stringify(
      marshalUpdateAccountsStorageCredentialSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAccountsStorageCredential =>
    unmarshalUpdateAccountsStorageCredentialSchema.parse(parseJson(json)),
};

/** Converts UpdateCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCredentialRequest): string =>
    jsonBigint.stringify(marshalUpdateCredentialRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCredentialRequest =>
    unmarshalUpdateCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateStorageCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateStorageCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateStorageCredentialRequest): string =>
    jsonBigint.stringify(
      marshalUpdateStorageCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateStorageCredentialRequest =>
    unmarshalUpdateStorageCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts ValidateCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ValidateCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ValidateCredentialRequest): string =>
    jsonBigint.stringify(marshalValidateCredentialRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ValidateCredentialRequest =>
    unmarshalValidateCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts ValidateCredentialRequest_ValidationResult messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ValidateCredentialRequest_ValidationResult = {
  /** Returns the JSON of the message. */
  toJson: (message: ValidateCredentialRequest_ValidationResult): string =>
    jsonBigint.stringify(
      marshalValidateCredentialRequest_ValidationResultSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ValidateCredentialRequest_ValidationResult =>
    unmarshalValidateCredentialRequest_ValidationResultSchema.parse(
      parseJson(json)
    ),
};

/** Converts ValidateCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ValidateCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ValidateCredentialResponse): string =>
    jsonBigint.stringify(
      marshalValidateCredentialResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ValidateCredentialResponse =>
    unmarshalValidateCredentialResponseSchema.parse(parseJson(json)),
};

/** Converts ValidateStorageCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ValidateStorageCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ValidateStorageCredentialRequest): string =>
    jsonBigint.stringify(
      marshalValidateStorageCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ValidateStorageCredentialRequest =>
    unmarshalValidateStorageCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts ValidateStorageCredentialRequest_ValidationResult messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ValidateStorageCredentialRequest_ValidationResult = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ValidateStorageCredentialRequest_ValidationResult
  ): string =>
    jsonBigint.stringify(
      marshalValidateStorageCredentialRequest_ValidationResultSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ValidateStorageCredentialRequest_ValidationResult =>
    unmarshalValidateStorageCredentialRequest_ValidationResultSchema.parse(
      parseJson(json)
    ),
};

/** Converts ValidateStorageCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ValidateStorageCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ValidateStorageCredentialResponse): string =>
    jsonBigint.stringify(
      marshalValidateStorageCredentialResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ValidateStorageCredentialResponse =>
    unmarshalValidateStorageCredentialResponseSchema.parse(parseJson(json)),
};
