// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {Temporal} from '@js-temporal/polyfill';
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

/**
 * UC supported column types
 * Copied from https://src.dev.databricks.com/databricks/universe@23a85902bb58695ab9293adc9f327b0714b55e72/-/blob/managed-catalog/api/messages/table.proto?L68
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ColumnTypeName = {
  COLUMN_TYPE_NAME_UNSPECIFIED: 'COLUMN_TYPE_NAME_UNSPECIFIED',
  BOOLEAN: 'BOOLEAN',
  BYTE: 'BYTE',
  SHORT: 'SHORT',
  INT: 'INT',
  LONG: 'LONG',
  FLOAT: 'FLOAT',
  DOUBLE: 'DOUBLE',
  DATE: 'DATE',
  TIMESTAMP: 'TIMESTAMP',
  STRING: 'STRING',
  BINARY: 'BINARY',
  DECIMAL: 'DECIMAL',
  INTERVAL: 'INTERVAL',
  ARRAY: 'ARRAY',
  STRUCT: 'STRUCT',
  MAP: 'MAP',
  CHAR: 'CHAR',
  NULL: 'NULL',
  USER_DEFINED_TYPE: 'USER_DEFINED_TYPE',
  TIMESTAMP_NTZ: 'TIMESTAMP_NTZ',
  VARIANT: 'VARIANT',
  TABLE_TYPE: 'TABLE_TYPE',
} as const;
export type ColumnTypeName =
  | (typeof ColumnTypeName)[keyof typeof ColumnTypeName]
  | (string & {});

/** The delta sharing authentication type. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DeltaSharingAuthenticationType = {
  /** Token-based authentication. */
  TOKEN: 'TOKEN',
  /** Databricks-managed authentication. */
  DATABRICKS: 'DATABRICKS',
  /** OIDC Federation authentication */
  OIDC_FEDERATION: 'OIDC_FEDERATION',
  /** OAuth Client Credentials Grant based authentication. This option is for provider imports only. */
  OAUTH_CLIENT_CREDENTIALS: 'OAUTH_CLIENT_CREDENTIALS',
  /**
   * Email-based sharing. The recipient is invited by email and chooses an authentication method
   * (TOKEN or DATABRICKS) when accepting the invite.
   */
  EMAIL: 'EMAIL',
} as const;
export type DeltaSharingAuthenticationType =
  | (typeof DeltaSharingAuthenticationType)[keyof typeof DeltaSharingAuthenticationType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const FunctionParameterMode = {
  FUNCTION_PARAMETER_MODE_UNSPECIFIED: 'FUNCTION_PARAMETER_MODE_UNSPECIFIED',
  IN: 'IN',
  OUT: 'OUT',
  INOUT: 'INOUT',
} as const;
export type FunctionParameterMode =
  | (typeof FunctionParameterMode)[keyof typeof FunctionParameterMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const FunctionParameterType = {
  FUNCTION_PARAMETER_TYPE_UNSPECIFIED: 'FUNCTION_PARAMETER_TYPE_UNSPECIFIED',
  PARAM: 'PARAM',
  COLUMN: 'COLUMN',
} as const;
export type FunctionParameterType =
  | (typeof FunctionParameterType)[keyof typeof FunctionParameterType]
  | (string & {});

/** The SecurableKind of a delta-shared object. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SharedSecurableKind = {
  SHARED_SECURABLE_KIND_UNSPECIFIED: 'SHARED_SECURABLE_KIND_UNSPECIFIED',
  FUNCTION_STANDARD: 'FUNCTION_STANDARD',
  FUNCTION_REGISTERED_MODEL: 'FUNCTION_REGISTERED_MODEL',
  FUNCTION_FEATURE_SPEC: 'FUNCTION_FEATURE_SPEC',
} as const;
export type SharedSecurableKind =
  | (typeof SharedSecurableKind)[keyof typeof SharedSecurableKind]
  | (string & {});

/** Where a shared asset stands in Global Distribution for a region. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AssetGlobalDistributionStatus_State = {
  /**
   * No state is reported: Global Distribution does not copy the asset, or its status in the
   * region is not known.
   */
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  /**
   * The asset has been copied to the region. `last_replicated_time` holds the completion time of
   * the latest copy.
   */
  REPLICATED: 'REPLICATED',
  /**
   * The asset is a view that reads no tables, so there is nothing to copy to the region for it.
   * It never has a `last_replicated_time`.
   */
  NOTHING_TO_REPLICATE: 'NOTHING_TO_REPLICATE',
  /**
   * The table can be copied to the region, but its first copy has not completed, so it cannot
   * be read from the region yet. It has no `last_replicated_time`.
   */
  PENDING: 'PENDING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AssetGlobalDistributionStatus_State =
  | (typeof AssetGlobalDistributionStatus_State)[keyof typeof AssetGlobalDistributionStatus_State]
  | (string & {});

/** Possible effective enablement states for SecureConnect on a provider. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EffectiveSecureConnectEnablement_Enum = {
  /** Unspecified; defaults to disabled. */
  ENUM_UNSPECIFIED: 'ENUM_UNSPECIFIED',
  /** SecureConnect is disabled at the provider level for the recipient. */
  DISABLED: 'DISABLED',
  /** SecureConnect is enabled at the provider level for the recipient. */
  ENABLED: 'ENABLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EffectiveSecureConnectEnablement_Enum =
  | (typeof EffectiveSecureConnectEnablement_Enum)[keyof typeof EffectiveSecureConnectEnablement_Enum]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PartitionSpecification_Partition_PartitionValue_PartitionValueOp =
  {
    EQUAL: 'EQUAL',
    LIKE: 'LIKE',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PartitionSpecification_Partition_PartitionValue_PartitionValueOp =
  | (typeof PartitionSpecification_Partition_PartitionValue_PartitionValueOp)[keyof typeof PartitionSpecification_Partition_PartitionValue_PartitionValueOp]
  | (string & {});

/** Possible enablement states for SecureConnect on a recipient. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SecureConnectEnablement_Enum = {
  /** Unspecified; defaults to disabled. */
  ENUM_UNSPECIFIED: 'ENUM_UNSPECIFIED',
  /** SecureConnect is disabled for the recipient. */
  DISABLED: 'DISABLED',
  /** SecureConnect is enabled for the recipient. */
  ENABLED: 'ENABLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type SecureConnectEnablement_Enum =
  | (typeof SecureConnectEnablement_Enum)[keyof typeof SecureConnectEnablement_Enum]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SharedDataObject_HistoryDataSharingStatus_Enum = {
  DISABLED: 'DISABLED',
  ENABLED: 'ENABLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type SharedDataObject_HistoryDataSharingStatus_Enum =
  | (typeof SharedDataObject_HistoryDataSharingStatus_Enum)[keyof typeof SharedDataObject_HistoryDataSharingStatus_Enum]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SharedDataObject_Status_Enum = {
  /** Object is being shared with recipients without any issues. */
  ACTIVE: 'ACTIVE',
  /**
   * For securables, the share owner has lost access to the securable,
   * so the securable is not being shared with the recipient.
   */
  PERMISSION_DENIED: 'PERMISSION_DENIED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type SharedDataObject_Status_Enum =
  | (typeof SharedDataObject_Status_Enum)[keyof typeof SharedDataObject_Status_Enum]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const UpdateShareRequest_SharedDataObjectUpdate_Action = {
  ADD: 'ADD',
  REMOVE: 'REMOVE',
  UPDATE: 'UPDATE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type UpdateShareRequest_SharedDataObjectUpdate_Action =
  | (typeof UpdateShareRequest_SharedDataObjectUpdate_Action)[keyof typeof UpdateShareRequest_SharedDataObjectUpdate_Action]
  | (string & {});

/** Global distribution freshness of one shared asset in one region. */
export interface AssetGlobalDistributionStatus {
  /** The name the asset is shared as within the share, for example "schema.table". */
  sharedAs?: string | undefined;
  /**
   * Completion time of the last successful copy to the region; unset if the asset has never been
   * fully copied there. For a view, the oldest last_replicated_time among its base tables, and
   * unset if any base table has never been copied or the view reads no tables. The view's base
   * tables are copied independently, so this is a lower bound rather than a consistent snapshot.
   */
  lastReplicatedTime?: Temporal.Instant | undefined;
  /**
   * Delta version of the table copy in the region after the last successful copy. Set only for
   * tables; unset for views and other assets without a Delta version.
   */
  replicaTableVersion?: bigint | undefined;
  /** Type of the shared asset, for example "TABLE" or "VIEW". */
  dataObjectType?: string | undefined;
  /** Where the asset stands in Global Distribution for the region. */
  state?: AssetGlobalDistributionStatus_State | undefined;
}

export interface CreateFederationPolicyRequest {
  /** Name of the recipient. This is the name of the recipient for which the policy is being created. */
  recipientName?: string | undefined;
  /** Name of the policy. This is the name of the policy to be created. */
  policy?: FederationPolicy | undefined;
}

export interface CreateProviderRequest {
  /** The name of the Provider. */
  name?: string | undefined;
  authenticationType?: DeltaSharingAuthenticationType | undefined;
  /** This field is required when the __authentication_type__ is **TOKEN**, **OAUTH_CLIENT_CREDENTIALS** or not provided. */
  recipientProfileStr?: string | undefined;
  /** Description about the provider. */
  comment?: string | undefined;
  /** Username of Provider owner. */
  owner?: string | undefined;
  /** The recipient profile. This field is only present when the authentication_type is `TOKEN` or `OAUTH_CLIENT_CREDENTIALS`. */
  recipientProfile?: RecipientProfile | undefined;
  /** Time at which this Provider was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of Provider creator. */
  createdBy?: string | undefined;
  /** Time at which this Provider was created, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified Provider. */
  updatedBy?: string | undefined;
  /** Cloud vendor of the provider's UC metastore. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  cloud?: string | undefined;
  /** Cloud region of the provider's UC metastore. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  region?: string | undefined;
  /** UUID of the provider's UC metastore. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  metastoreId?: string | undefined;
  /** The global UC metastore id of the data provider. This field is only present when the __authentication_type__ is **DATABRICKS**. The identifier is of format __cloud__:__region__:__metastore-uuid__. */
  dataProviderGlobalMetastoreId?: string | undefined;
}

export interface CreateRecipientRequest {
  /** Name of Recipient. */
  name?: string | undefined;
  /**
   * Authentication type that the recipient uses to access shared data. The type is set when the
   * recipient is created and cannot be changed afterwards.
   */
  authenticationType?: DeltaSharingAuthenticationType | undefined;
  /** The one-time sharing code provided by the data recipient. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  sharingCode?: string | undefined;
  /**
   * The global Unity Catalog metastore id provided by the data recipient.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   * The identifier is of format __cloud__:__region__:__metastore-uuid__.
   */
  dataRecipientGlobalMetastoreId?: string | undefined;
  /** Username of the recipient owner. When omitted on create, the caller becomes the owner. */
  owner?: string | undefined;
  /** Description about the recipient. */
  comment?: string | undefined;
  /**
   * IP addresses from which a recipient with the **TOKEN** or **OIDC_FEDERATION** authentication type
   * can access shared data. For a **TOKEN** recipient, the list also restricts where the token can be
   * activated. Access is allowed from any IP address when the list is not set. On update, the provided list
   * replaces the existing one, and an empty list removes the restriction. The list cannot be set
   * when the __authentication_type__ is **DATABRICKS**.
   */
  ipAccessList?: IpAccessList | undefined;
  /**
   * Recipient properties as map of string key-value pairs.
   * When provided in update request, the specified properties will override the existing
   * properties. To add and remove properties, one would need to perform a read-modify-write.
   */
  propertiesKvpairs?: PropertiesKvPairs | undefined;
  /** Expiration timestamp of the token, in epoch milliseconds. */
  expirationTime?: bigint | undefined;
  /**
   * Full activation url to retrieve the access token.
   * It will be empty if the token is already retrieved.
   */
  activationUrl?: string | undefined;
  /** A boolean status field showing whether the Recipient's activation URL has been exercised or not. */
  activated?: boolean | undefined;
  /** Time at which this recipient was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of recipient creator. */
  createdBy?: string | undefined;
  /**
   * Bearer tokens issued to the recipient. This field is only present when the
   * __authentication_type__ is **TOKEN**.
   */
  tokens?: RecipientTokenInfo[] | undefined;
  /** Time at which the recipient was updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of recipient updater. */
  updatedBy?: string | undefined;
  /**
   * Cloud vendor of the recipient's Unity Catalog Metastore.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   */
  cloud?: string | undefined;
  /**
   * Cloud region of the recipient's Unity Catalog Metastore.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   */
  region?: string | undefined;
  /**
   * Unique identifier of recipient's Unity Catalog Metastore.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   */
  metastoreId?: string | undefined;
  /** Unique identifier of the recipient. */
  id?: string | undefined;
  /**
   * The recipient-level SecureConnect setting. Share-level settings can override it. If unset at
   * creation and the metastore's `delta_sharing_secure_connect_enablement` is
   * `NEW_RECIPIENTS_ENABLED`, it is set to `ENABLED`; otherwise it stays unset, which means
   * disabled. Clean room recipients are created without it and follow the metastore's
   * `clean_room_secure_connect_enablement`; setting `ENABLED` later opts a clean room recipient in,
   * but `DISABLED` does not opt it out. Has no effect, and is returned unset, for accounts where
   * this setting is not supported.
   */
  secureConnectEnablement?: SecureConnectEnablement_Enum | undefined;
  /** The invited email address. Required when the __authentication_type__ is **EMAIL**, and only present for those recipients. */
  email?: string | undefined;
  /** Authentication types the invitee may choose from when activating. Each value must be **TOKEN** or **DATABRICKS**. Empty allows both. This field is only present when the __authentication_type__ is **EMAIL**. */
  allowedAcceptanceTypes?: DeltaSharingAuthenticationType[] | undefined;
  /** Optional allowlist of the data recipient's global metastore IDs permitted to accept the invite with the DATABRICKS acceptance type. Each ID is of the form __cloud__:__region__:__metastore-uuid__. Empty means any metastore is allowed. It has no effect when __allowed_acceptance_types__ doesn't allow **DATABRICKS**. This field is only present when the __authentication_type__ is **EMAIL**. */
  allowedDataRecipientGlobalMetastoreIds?: string[] | undefined;
}

export interface CreateShareRequest {
  /** Name of the share. */
  name?: string | undefined;
  /** Username of current owner of share. */
  owner?: string | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Cloud storage path, within an external location, under which the share stores the notebook
   * files added to it. When unset, notebook files are stored under the metastore root storage
   * location.
   */
  storageRoot?: string | undefined;
  /** A list of shared data objects within the share. */
  objects?: SharedDataObject[] | undefined;
  /** Time at which this share was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of share creator. */
  createdBy?: string | undefined;
  /** Time at which this share was updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of share updater. */
  updatedBy?: string | undefined;
  /** Full storage path, derived from `storage_root`, where the share's notebook files are stored. */
  storageLocation?: string | undefined;
}

export interface DeleteFederationPolicyRequest {
  /** Name of the recipient. This is the name of the recipient for which the policy is being deleted. */
  recipientName?: string | undefined;
  /** Name of the policy. This is the name of the policy to be deleted. */
  name?: string | undefined;
}

export interface DeleteProviderRequest {
  /** Name of the provider. */
  nameArg?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteProviderResponse {}

export interface DeleteRecipientRequest {
  /** Name of the recipient. */
  name?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteRecipientResponse {}

export interface DeleteShareRequest {
  /** The name of the share. */
  name?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteShareResponse {}

/** Represents a UC dependency. */
export interface Dependency {
  value?:
    | {$case: 'table'; table: TableDependency}
    | {$case: 'function'; function: FunctionDependency}
    | undefined;
}

/** Represents a list of dependencies. */
export interface DependencyList {
  /** An array of Dependency. */
  dependencies?: Dependency[] | undefined;
}

/**
 * Provider-level SecureConnect status computed for a recipient from the provider's settings.
 * Share- and table-level settings are evaluated separately at access time.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface EffectiveSecureConnectEnablement {}

export interface FederationPolicy {
  /**
   * Name of the federation policy. A recipient can have multiple policies with different names.
   * The name must contain only lowercase alphanumeric characters, numbers, and hyphens.
   */
  name?: string | undefined;
  policy?:
    | {
        $case: 'oidcPolicy';
        /** Specifies the policy to use for validating OIDC claims in the federated tokens. */
        oidcPolicy: OidcFederationPolicy;
      }
    | undefined;
  /** System-generated timestamp indicating when the policy was created. */
  createTime?: Temporal.Instant | undefined;
  /** Description of the policy. This is a user-provided description. */
  comment?: string | undefined;
  /** System-generated timestamp indicating when the policy was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /** Unique, immutable system-generated identifier for the federation policy. */
  id?: string | undefined;
}

export interface Function {
  /** The name of the function. */
  name?: string | undefined;
  /** The name of the schema that the function belongs to. */
  schema?: string | undefined;
  /** The name of the share that the function belongs to. */
  share?: string | undefined;
  /** The id of the share that the function belongs to. */
  shareId?: string | undefined;
  /** The id of the function. */
  id?: string | undefined;
  /** The storage location of the function. */
  storageLocation?: string | undefined;
  /** The comment of the function. */
  comment?: string | undefined;
  /** The aliass of registered model. */
  aliases?: RegisteredModelAlias[] | undefined;
  /** The tags of the function. */
  tags?: TagKeyValue[] | undefined;
  /** The securable kind of the function. */
  securableKind?: SharedSecurableKind | undefined;
  /** The full data type of the function. */
  fullDataType?: string | undefined;
  /** The data type of the function. */
  dataType?: ColumnTypeName | undefined;
  /** The routine definition of the function. */
  routineDefinition?: string | undefined;
  /** The function parameter information. */
  inputParams?: FunctionParameterInfos | undefined;
  /** The dependency list of the function. */
  dependencyList?: DependencyList | undefined;
  /** The properties of the function. */
  properties?: string | undefined;
}

/** A Function in UC as a dependency. */
export interface FunctionDependency {
  schemaName?: string | undefined;
  functionName?: string | undefined;
}

/** Represents a parameter of a function. The same message is used for both input and output columns. */
export interface FunctionParameterInfo {
  /** The name of the parameter. */
  name?: string | undefined;
  /** The type of the parameter in text format. */
  typeText?: string | undefined;
  /** The type of the parameter in JSON format. */
  typeJson?: string | undefined;
  /** The type of the parameter in Enum format. */
  typeName?: ColumnTypeName | undefined;
  /** The precision of the parameter type. */
  typePrecision?: number | undefined;
  /** The scale of the parameter type. */
  typeScale?: number | undefined;
  /** The interval type of the parameter type. */
  typeIntervalType?: string | undefined;
  /** The position of the parameter. */
  position?: number | undefined;
  /** The mode of the function parameter. */
  parameterMode?: FunctionParameterMode | undefined;
  /** The type of the function parameter. */
  parameterType?: FunctionParameterType | undefined;
  /** The default value of the parameter. */
  parameterDefault?: string | undefined;
  /** The comment of the parameter. */
  comment?: string | undefined;
}

export interface FunctionParameterInfos {
  /** The list of parameters of the function. */
  parameters?: FunctionParameterInfo[] | undefined;
}

export interface GetActivationUrlInfoRequest {
  /** The one time activation url. It also accepts activation token. */
  activationUrl?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetActivationUrlInfoResponse {}

export interface GetFederationPolicyRequest {
  /** Name of the recipient. This is the name of the recipient for which the policy is being retrieved. */
  recipientName?: string | undefined;
  /** Name of the policy. This is the name of the policy to be retrieved. */
  name?: string | undefined;
}

export interface GetProviderRequest {
  /** Name of the provider. */
  nameArg?: string | undefined;
}

export interface GetRecipientRequest {
  /** Name of the recipient. */
  name?: string | undefined;
}

export interface GetRecipientSharePermissionsResponse {
  /** An array of data share permissions for a recipient. */
  permissionsOut?: ShareToPrivilegeAssignment[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface GetSharePermissionsResponse {
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
  /** The privileges assigned to each principal */
  privilegeAssignments?: PrivilegeAssignment[] | undefined;
}

export interface GetShareRequest {
  /** The name of the share. */
  name?: string | undefined;
  /**
   * Whether to include the share's data objects in the response. When false or omitted, the
   * response omits `objects`.
   */
  includeSharedData?: boolean | undefined;
}

export interface IpAccessList {
  /** Allowed IP Addresses in CIDR notation. Limit of 100. */
  allowedIpAddresses?: string[] | undefined;
}

/** Request to list the global distribution status of each asset in a share for one region. */
export interface ListAssetGlobalDistributionStatusesRequest {
  /** Name of the share. */
  shareName?: string | undefined;
  /** Cloud of the global distribution region: one of "aws", "azure", or "gcp". Case-insensitive. */
  cloud?: string | undefined;
  /** Cloud region the share is distributed to, for example "us-west-2". Case-insensitive. */
  region?: string | undefined;
  /** Maximum number of statuses to return, at most 100. If unset or 0, the server uses 100. */
  pageSize?: number | undefined;
  /** Token from a previous response's next_page_token, used to fetch the next page. */
  pageToken?: string | undefined;
}

/** One page of asset global distribution statuses. */
export interface ListAssetGlobalDistributionStatusesResponse {
  /**
   * One status per asset in the share, ordered by shared_as then data_object_type. Assets not yet
   * copied to the region have no last_replicated_time; a page may be short even with a token.
   */
  assetGlobalDistributionStatuses?: AssetGlobalDistributionStatus[] | undefined;
  /** Token to pass as page_token to fetch the next page. Absent if there are no more pages. */
  nextPageToken?: string | undefined;
}

export interface ListFederationPoliciesRequest {
  /** Name of the recipient. This is the name of the recipient for which the policies are being listed. */
  recipientName?: string | undefined;
  maxResults?: number | undefined;
  pageToken?: string | undefined;
}

export interface ListFederationPoliciesResponse {
  policies?: FederationPolicy[] | undefined;
  nextPageToken?: string | undefined;
}

/**
 * Request to list the global distribution status of each table and view in a share the caller
 * receives, in the caller's metastore region.
 */
export interface ListProviderShareAssetGlobalDistributionStatusesRequest {
  /** Name of the provider that shares the share. */
  providerName?: string | undefined;
  /** Name of the share. */
  shareName?: string | undefined;
  /** Maximum number of statuses to return, at most 100. If unset or 0, the server uses 100. */
  pageSize?: number | undefined;
  /** Token from a previous response's next_page_token, used to fetch the next page. */
  pageToken?: string | undefined;
}

/** One page of asset global distribution statuses for a received share. */
export interface ListProviderShareAssetGlobalDistributionStatusesResponse {
  /**
   * One status per table or view in the share that has been copied to the caller's region, has
   * nothing to copy, or is a table whose first copy is pending, ordered by shared_as then
   * data_object_type. Other assets are omitted, so a page may be short or empty even with a
   * token. Empty when the share isn't globally distributed to the region.
   */
  assetGlobalDistributionStatuses?:
    | ProviderShareAssetGlobalDistributionStatus[]
    | undefined;
  /** Token to pass as page_token to fetch the next page. Absent if there are no more pages. */
  nextPageToken?: string | undefined;
  /**
   * Whether the share is globally distributed to the caller's region. True means every status on
   * this page is conclusive, so assets missing from asset_global_distribution_statuses haven't been
   * copied yet; false means the share isn't distributed there. Unset when nothing can be concluded:
   * the provider couldn't say whether the share is distributed, its copy in the region is still
   * being provisioned, an asset has no id to look up, or some view statuses couldn't be
   * determined, so a missing asset may still be copied.
   */
  globalDistributionEnabled?: boolean | undefined;
}

/** Request to fetch the list of assets of a share that is shared with the recipient. */
export interface ListProviderShareAssetsRequest {
  /** The name of the provider who owns the share. */
  providerNameArg?: string | undefined;
  /** The name of the share. */
  shareNameArg?: string | undefined;
  /** Maximum number of tables to return. */
  tableMaxResults?: number | undefined;
  /** Maximum number of functions to return. */
  functionMaxResults?: number | undefined;
  /** Maximum number of volumes to return. */
  volumeMaxResults?: number | undefined;
  /** Maximum number of notebooks to return. */
  notebookMaxResults?: number | undefined;
  /** Maximum number of skills to return. */
  skillMaxResults?: number | undefined;
}

/** Response to ListProviderShareAssets, which contains the list of assets of a share. */
export interface ListProviderShareAssetsResponse {
  /** The list of tables in the share. */
  tables?: Table[] | undefined;
  /** The list of functions in the share. */
  functions?: Function[] | undefined;
  /** The list of notebooks in the share. */
  notebooks?: NotebookFile[] | undefined;
  /** The list of volumes in the share. */
  volumes?: Volume[] | undefined;
  /** The list of skills in the share. */
  skills?: Skill[] | undefined;
  /** The metadata of the share. */
  share?: Share | undefined;
}

export interface ListProviderSharesRequest {
  /** Name of the provider in which to list shares. */
  providerNameArg?: string | undefined;
  /**
   * Maximum number of shares to return.
   * - when set to 0, the page length is set to a server configured value (recommended);
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - when set to a value less than 0, an invalid parameter error is returned;
   * - If not set, all valid shares are returned (not recommended).
   * - Note: The number of returned shares might be less than the specified max_results size, even zero.
   * The only definitive indication that no further shares can be fetched is when the next_page_token is unset from the response.
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListProviderSharesResponse {
  /** An array of provider shares. */
  shares?: ProviderShare[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface ListProvidersRequest {
  /**
   * If not provided, all providers will be returned.
   * If no providers exist with this ID, no results will be returned.
   */
  dataProviderGlobalMetastoreId?: string | undefined;
  /**
   * Maximum number of providers to return.
   * - when set to 0, the page length is set to a server configured value (recommended);
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - when set to a value less than 0, an invalid parameter error is returned;
   * - If not set, all valid providers are returned (not recommended).
   * - Note: The number of returned providers might be less than the specified max_results size, even zero.
   * The only definitive indication that no further providers can be fetched is when the next_page_token is unset from the response.
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListProvidersResponse {
  /** An array of provider information objects. */
  providers?: ProviderInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface ListRecipientSharePermissionsRequest {
  /** The name of the Recipient. */
  name?: string | undefined;
  /**
   * Maximum number of permissions to return.
   * - when set to 0, the page length is set to a server configured value (recommended);
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - when set to a value less than 0, an invalid parameter error is returned;
   * - If not set, all valid permissions are returned (not recommended).
   * - Note: The number of returned permissions might be less than the specified max_results size, even zero.
   * The only definitive indication that no further permissions can be fetched is when the next_page_token is unset from the response.
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListRecipientsRequest {
  /**
   * Global Unity Catalog metastore ID of a **DATABRICKS** recipient to filter by.
   * If not provided, all recipients will be returned.
   * If no recipients exist with this ID, no results will be returned.
   */
  dataRecipientGlobalMetastoreId?: string | undefined;
  /**
   * Maximum number of recipients to return.
   * - when set to 0, the page length is set to a server configured value (recommended);
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - when set to a value less than 0, an invalid parameter error is returned;
   * - If not set, all valid recipients are returned (not recommended).
   * - Note: The number of returned recipients might be less than the specified max_results size, even zero.
   * The only definitive indication that no further recipients can be fetched is when the next_page_token is unset from the response.
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
  /** If set, the response is scoped to the child recipients of the named parent recipient. Child recipients are otherwise hidden from the default list response. Only applicable to email recipient parents — non-email recipients have no children to scope to. */
  parentRecipientName?: string | undefined;
}

export interface ListRecipientsResponse {
  /** An array of recipient information objects. */
  recipients?: RecipientInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

/** Request to list the regions a share is distributed to. */
export interface ListShareGlobalDistributionRegionsRequest {
  /** Name of the share. */
  shareName?: string | undefined;
  /** Maximum number of regions to return, at most 100. If unset or 0, the server uses 100. */
  pageSize?: number | undefined;
  /** Token from a previous response's next_page_token, used to fetch the next page. */
  pageToken?: string | undefined;
}

/** One page of ready regions a share is distributed to. */
export interface ListShareGlobalDistributionRegionsResponse {
  /**
   * Ready regions the share is distributed to, sorted by cloud then region. A region still being
   * set up is not listed.
   */
  shareGlobalDistributionRegions?: ShareGlobalDistributionRegion[] | undefined;
  /** Token to pass as page_token to fetch the next page. Absent if there are no more pages. */
  nextPageToken?: string | undefined;
}

export interface ListSharePermissionsRequest {
  /** The name of the share. */
  name?: string | undefined;
  /**
   * Maximum number of permissions to return.
   * - when set to 0, the page length is set to a server configured value (recommended);
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - when set to a value less than 0, an invalid parameter error is returned;
   * - If not set, all valid permissions are returned (not recommended).
   * - Note: The number of returned permissions might be less than the specified max_results size, even zero.
   * The only definitive indication that no further permissions can be fetched is when the next_page_token is unset from the response.
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListSharesRequest {
  /**
   * Maximum number of shares to return.
   * - when set to 0, the page length is set to a server configured value (recommended);
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - when set to a value less than 0, an invalid parameter error is returned;
   * - If not set, all valid shares are returned (not recommended).
   * - Note: The number of returned shares might be less than the specified max_results size, even zero.
   * The only definitive indication that no further shares can be fetched is when the next_page_token is unset from the response.
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListSharesResponse {
  /** An array of data share information objects. */
  shares?: ShareInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface NotebookFile {
  /** Name of the notebook file. */
  name?: string | undefined;
  /** The name of the share that the notebook file belongs to. */
  share?: string | undefined;
  /** The id of the share that the notebook file belongs to. */
  shareId?: string | undefined;
  /** The id of the notebook file. */
  id?: string | undefined;
  /** The comment of the notebook file. */
  comment?: string | undefined;
  /** The tags of the notebook file. */
  tags?: TagKeyValue[] | undefined;
}

/**
 * Specifies the policy to use for validating OIDC claims in your federated tokens from Delta Sharing Clients.
 * Refer to https://docs.databricks.com/en/delta-sharing/create-recipient-oidc-fed for more details.
 */
export interface OidcFederationPolicy {
  /** The required token issuer, as specified in the 'iss' claim of federated tokens. */
  issuer?: string | undefined;
  /**
   * The claim that contains the subject of the token.
   * Depending on the identity provider and the use case (U2M or M2M), this can vary:
   * - For Entra ID (AAD):
   * * U2M flow (group access): Use `groups`.
   * * U2M flow (user access): Use `oid`.
   * * M2M flow (OAuth App access): Use `azp`.
   * - For other IdPs, refer to the specific IdP documentation.
   *
   * Supported `subject_claim` values are:
   * - `oid`: Object ID of the user.
   * - `azp`: Client ID of the OAuth app.
   * - `groups`: Object ID of the group.
   * - `sub`: Subject identifier for other use cases.
   */
  subjectClaim?: string | undefined;
  /**
   * The required token subject, as specified in the subject claim of federated tokens.
   * The subject claim identifies the identity of the user or machine accessing the resource.
   * Examples for Entra ID (AAD):
   * - U2M flow (group access): If the subject claim is `groups`, this must be the Object ID of the group in Entra ID.
   * - U2M flow (user access): If the subject claim is `oid`, this must be the Object ID of the user in Entra ID.
   * - M2M flow (OAuth App access): If the subject claim is `azp`, this must be the client ID of the OAuth app registered in Entra ID.
   */
  subject?: string | undefined;
  /**
   * The allowed token audiences, as specified in the 'aud' claim of federated tokens.
   * The audience identifier is intended to represent the recipient of the token.
   * Can be any non-empty string value. As long as the audience in the token matches at least one audience in the policy,
   */
  audiences?: string[] | undefined;
}

/**
 * PartitionSpecification defines the format of partition filtering specification for shared tables.
 * It consists of a list of Partitions which in turn include a list of PartitionValues.
 * - Partitions inside a single PartitionSpecification have OR logical relationship.
 * - PartitionValues inside a single Partition have AND logical relationship.
 * - PartitionValue.name must have distinct values inside a single Partition.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface PartitionSpecification {}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PartitionSpecification_Partition {
  /**
   * An array of partition values. A row belongs to the partition when it matches every value in
   * the array, and each `name` must appear at most once in the array.
   */
  values?: PartitionSpecification_Partition_PartitionValue[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PartitionSpecification_Partition_PartitionValue {
  /** The name of the partition column. */
  name?: string | undefined;
  /**
   * The value of the partition column. For **EQUAL** and **LIKE**, an unset value means `null`.
   * When this field is set, fields `recipient_property_key` and `in_values` can not be set.
   */
  value?: string | undefined;
  /**
   * The key of a Delta Sharing recipient's property. For example "databricks-account-id".
   * When this field is set, fields `value` and `in_values` can not be set.
   */
  recipientPropertyKey?: string | undefined;
  /**
   * The operator to apply for the value. **EQUAL** matches the partition value exactly;
   * **LIKE** matches it against a SQL `LIKE` pattern; **IN** matches any of `in_values`.
   */
  op?:
    | PartitionSpecification_Partition_PartitionValue_PartitionValueOp
    | undefined;
}

export interface PermissionsChange {
  /** The principal whose privileges we are changing. */
  principal?: string | undefined;
  /** The set of privileges to add. */
  add?: string[] | undefined;
  /** The set of privileges to remove. */
  remove?: string[] | undefined;
}

export interface PrivilegeAssignment {
  /** The principal (user email address or group name). */
  principal?: string | undefined;
  /** The privileges assigned to the principal. */
  privileges?: string[] | undefined;
}

/** An object with __properties__ containing map of key-value properties attached to the securable. */
export interface PropertiesKvPairs {
  /** A map of key-value properties attached to the securable. */
  properties?: Record<string, string> | undefined;
}

export interface ProviderInfo {
  /** The name of the Provider. */
  name?: string | undefined;
  authenticationType?: DeltaSharingAuthenticationType | undefined;
  /** This field is required when the __authentication_type__ is **TOKEN**, **OAUTH_CLIENT_CREDENTIALS** or not provided. */
  recipientProfileStr?: string | undefined;
  /** Description about the provider. */
  comment?: string | undefined;
  /** Username of Provider owner. */
  owner?: string | undefined;
  /** The recipient profile. This field is only present when the authentication_type is `TOKEN` or `OAUTH_CLIENT_CREDENTIALS`. */
  recipientProfile?: RecipientProfile | undefined;
  /** Time at which this Provider was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of Provider creator. */
  createdBy?: string | undefined;
  /** Time at which this Provider was created, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified Provider. */
  updatedBy?: string | undefined;
  /** Cloud vendor of the provider's UC metastore. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  cloud?: string | undefined;
  /** Cloud region of the provider's UC metastore. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  region?: string | undefined;
  /** UUID of the provider's UC metastore. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  metastoreId?: string | undefined;
  /** The global UC metastore id of the data provider. This field is only present when the __authentication_type__ is **DATABRICKS**. The identifier is of format __cloud__:__region__:__metastore-uuid__. */
  dataProviderGlobalMetastoreId?: string | undefined;
  /**
   * Provider-level SecureConnect status for this recipient, from the last asynchronous computation
   * of the provider's settings. Share- and table-level settings are not reflected. May lag
   * provider-side changes. Set only for Databricks-to-Databricks providers, and unset until first
   * computed.
   */
  effectiveSecureConnectEnablement?:
    | EffectiveSecureConnectEnablement_Enum
    | undefined;
}

export interface ProviderShare {
  /** The name of the Provider Share. */
  name?: string | undefined;
}

/** Global distribution freshness of one received asset in the caller's metastore region. */
export interface ProviderShareAssetGlobalDistributionStatus {
  /** The name the asset is shared as within the share, for example "schema.table". */
  sharedAs?: string | undefined;
  /**
   * Completion time of the last successful copy to the region; unset for a view that reads no
   * tables. For a view, the oldest last_replicated_time among its base tables, which are copied
   * independently, so this is a lower bound rather than a consistent snapshot.
   */
  lastReplicatedTime?: Temporal.Instant | undefined;
  /** Type of the shared asset, for example "TABLE" or "VIEW". */
  dataObjectType?: string | undefined;
  /** Where the asset stands in Global Distribution for the caller's region. */
  state?: AssetGlobalDistributionStatus_State | undefined;
}

/**
 * A recipient is the party that a provider shares data with through Delta Sharing. A recipient with
 * the **DATABRICKS** authentication type is identified by the global metastore ID of its Unity Catalog
 * metastore (Databricks-to-Databricks sharing). A recipient with the **TOKEN** authentication type
 * receives an activation link to download a credential file with a bearer token (open sharing). A
 * recipient with the **OIDC_FEDERATION** authentication type authenticates with short-lived OIDC tokens
 * from its own identity provider, validated by the recipient's federation policies (open sharing).
 */
export interface RecipientInfo {
  /** Name of Recipient. */
  name?: string | undefined;
  /**
   * Authentication type that the recipient uses to access shared data. The type is set when the
   * recipient is created and cannot be changed afterwards.
   */
  authenticationType?: DeltaSharingAuthenticationType | undefined;
  /** The one-time sharing code provided by the data recipient. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  sharingCode?: string | undefined;
  /**
   * The global Unity Catalog metastore id provided by the data recipient.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   * The identifier is of format __cloud__:__region__:__metastore-uuid__.
   */
  dataRecipientGlobalMetastoreId?: string | undefined;
  /** Username of the recipient owner. When omitted on create, the caller becomes the owner. */
  owner?: string | undefined;
  /** Description about the recipient. */
  comment?: string | undefined;
  /**
   * IP addresses from which a recipient with the **TOKEN** or **OIDC_FEDERATION** authentication type
   * can access shared data. For a **TOKEN** recipient, the list also restricts where the token can be
   * activated. Access is allowed from any IP address when the list is not set. On update, the provided list
   * replaces the existing one, and an empty list removes the restriction. The list cannot be set
   * when the __authentication_type__ is **DATABRICKS**.
   */
  ipAccessList?: IpAccessList | undefined;
  /**
   * Recipient properties as map of string key-value pairs.
   * When provided in update request, the specified properties will override the existing
   * properties. To add and remove properties, one would need to perform a read-modify-write.
   */
  propertiesKvpairs?: PropertiesKvPairs | undefined;
  /** Expiration timestamp of the token, in epoch milliseconds. */
  expirationTime?: bigint | undefined;
  /**
   * Full activation url to retrieve the access token.
   * It will be empty if the token is already retrieved.
   */
  activationUrl?: string | undefined;
  /** A boolean status field showing whether the Recipient's activation URL has been exercised or not. */
  activated?: boolean | undefined;
  /** Time at which this recipient was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of recipient creator. */
  createdBy?: string | undefined;
  /**
   * Bearer tokens issued to the recipient. This field is only present when the
   * __authentication_type__ is **TOKEN**.
   */
  tokens?: RecipientTokenInfo[] | undefined;
  /** Time at which the recipient was updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of recipient updater. */
  updatedBy?: string | undefined;
  /**
   * Cloud vendor of the recipient's Unity Catalog Metastore.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   */
  cloud?: string | undefined;
  /**
   * Cloud region of the recipient's Unity Catalog Metastore.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   */
  region?: string | undefined;
  /**
   * Unique identifier of recipient's Unity Catalog Metastore.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   */
  metastoreId?: string | undefined;
  /** Unique identifier of the recipient. */
  id?: string | undefined;
  /**
   * The recipient-level SecureConnect setting. Share-level settings can override it. If unset at
   * creation and the metastore's `delta_sharing_secure_connect_enablement` is
   * `NEW_RECIPIENTS_ENABLED`, it is set to `ENABLED`; otherwise it stays unset, which means
   * disabled. Clean room recipients are created without it and follow the metastore's
   * `clean_room_secure_connect_enablement`; setting `ENABLED` later opts a clean room recipient in,
   * but `DISABLED` does not opt it out. Has no effect, and is returned unset, for accounts where
   * this setting is not supported.
   */
  secureConnectEnablement?: SecureConnectEnablement_Enum | undefined;
  /** The invited email address. Required when the __authentication_type__ is **EMAIL**, and only present for those recipients. */
  email?: string | undefined;
  /** Authentication types the invitee may choose from when activating. Each value must be **TOKEN** or **DATABRICKS**. Empty allows both. This field is only present when the __authentication_type__ is **EMAIL**. */
  allowedAcceptanceTypes?: DeltaSharingAuthenticationType[] | undefined;
  /** Optional allowlist of the data recipient's global metastore IDs permitted to accept the invite with the DATABRICKS acceptance type. Each ID is of the form __cloud__:__region__:__metastore-uuid__. Empty means any metastore is allowed. It has no effect when __allowed_acceptance_types__ doesn't allow **DATABRICKS**. This field is only present when the __authentication_type__ is **EMAIL**. */
  allowedDataRecipientGlobalMetastoreIds?: string[] | undefined;
}

export interface RecipientProfile {
  /** The version number of the recipient's credentials on a share. */
  shareCredentialsVersion?: number | undefined;
  /** The endpoint for the share to be used by the recipient. */
  endpoint?: string | undefined;
  /** The token used to authorize the recipient. */
  bearerToken?: string | undefined;
}

export interface RecipientTokenInfo {
  /** Unique ID of the recipient token. */
  id?: string | undefined;
  /** Time at which this recipient token was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of recipient token creator. */
  createdBy?: string | undefined;
  /** Full activation URL to retrieve the access token. It will be empty if the token is already retrieved. */
  activationUrl?: string | undefined;
  /** Expiration timestamp of the token in epoch milliseconds. */
  expirationTime?: bigint | undefined;
  /** Time at which this recipient token was updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of recipient token updater. */
  updatedBy?: string | undefined;
}

/**
 * Requests an on-demand Global Distribution refresh for a share the caller can update.
 * Returns after acceptance without waiting for the refresh to finish. Rate limited per share.
 */
export interface RefreshShareGlobalDistributionRequest {
  /** The resource name of the share, in the format shares/{share_name}. */
  name?: string | undefined;
}

/** Acknowledges submission of an asynchronous Global Distribution refresh. */
export interface RefreshShareGlobalDistributionResponse {
  /**
   * Whether the refresh was accepted. The refresh runs asynchronously in the background; this
   * response carries no per-region or per-table result.
   */
  accepted?: boolean | undefined;
}

export interface RegisteredModelAlias {
  /** Name of the alias. */
  aliasName?: string | undefined;
  /** Numeric model version that alias will reference. */
  versionNum?: bigint | undefined;
}

export interface RetrieveTokenRequest {
  /** The one time activation url. It also accepts activation token. */
  activationUrl?: string | undefined;
}

export interface RetrieveTokenResponse {
  /** These field names must follow the delta sharing protocol. */
  shareCredentialsVersion?: number | undefined;
  /** The token used to authorize the recipient. */
  bearerToken?: string | undefined;
  /** The endpoint for the share to be used by the recipient. */
  endpoint?: string | undefined;
  /** Expiration timestamp of the token in epoch milliseconds. */
  expirationTime?: string | undefined;
}

export interface RotateRecipientTokenRequest {
  /** The name of the Recipient. */
  name?: string | undefined;
  /**
   * Number of seconds from now after which the existing bearer token expires. The rotation can only
   * move the expiration_time of the existing token earlier, and a value that would extend it returns
   * an error. Use 0 to expire the existing token immediately. A negative number returns an error.
   */
  existingTokenExpireInSeconds?: bigint | undefined;
}

/** Whether SecureConnect is enabled for a specific recipient. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface SecureConnectEnablement {}

export interface Share {
  name?: string | undefined;
  id?: string | undefined;
}

/** One cloud region the share is distributed to. */
export interface ShareGlobalDistributionRegion {
  /** Cloud of the region, for example "aws". */
  cloud?: string | undefined;
  /** Cloud region, for example "us-west-2". */
  region?: string | undefined;
}

/**
 * A share is a named collection of data and AI assets from a single Unity Catalog metastore that a
 * provider makes available to recipients through Delta Sharing. A share is created empty; tables,
 * views, volumes, models, notebook files, or whole schemas are added to it with **update**, and
 * recipients are granted access to it through share permissions.
 */
export interface ShareInfo {
  /** Name of the share. */
  name?: string | undefined;
  /** Username of current owner of share. */
  owner?: string | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Cloud storage path, within an external location, under which the share stores the notebook
   * files added to it. When unset, notebook files are stored under the metastore root storage
   * location.
   */
  storageRoot?: string | undefined;
  /** A list of shared data objects within the share. */
  objects?: SharedDataObject[] | undefined;
  /** Time at which this share was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of share creator. */
  createdBy?: string | undefined;
  /** Time at which this share was updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of share updater. */
  updatedBy?: string | undefined;
  /** Full storage path, derived from `storage_root`, where the share's notebook files are stored. */
  storageLocation?: string | undefined;
}

export interface ShareToPrivilegeAssignment {
  /** The share name. */
  shareName?: string | undefined;
  /** The privileges assigned to the principal. */
  privilegeAssignments?: PrivilegeAssignment[] | undefined;
}

export interface SharedDataObject {
  /**
   * A fully qualified name that uniquely identifies a data object.
   * For example, a table's fully qualified name is in the format of `<catalog>.<schema>.<table>`,
   * a schema's is `<catalog>.<schema>`, a volume's, model's, or function's is
   * `<catalog>.<schema>.<object_name>`, and a notebook file's is its workspace path.
   */
  name?: string | undefined;
  /**
   * The type of the data object. One of **TABLE**, **VIEW**, **MATERIALIZED_VIEW**,
   * **STREAMING_TABLE**, **FOREIGN_TABLE**, **SCHEMA**, **VOLUME**, **MODEL**, **FUNCTION**,
   * **FEATURE_SPEC**, or **NOTEBOOK_FILE**. Defaults to **TABLE** when omitted.
   */
  dataObjectType?: string | undefined;
  /** The time when this data object is added to the share, in epoch milliseconds. */
  addedAt?: bigint | undefined;
  /** Username of the sharer. */
  addedBy?: string | undefined;
  /** A user-provided comment when adding the data object to the share. */
  comment?: string | undefined;
  /**
   * A user-provided alias name for table-like data objects within the share.
   *
   * Use this field for table-like objects (for example: TABLE, VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, FOREIGN_TABLE).
   * For non-table objects (for example: VOLUME, MODEL, NOTEBOOK_FILE, FUNCTION), use `string_shared_as` instead.
   *
   *
   * Important: For non-table objects, this field must be omitted entirely.
   *
   * Format: Must be a 2-part name `<schema_name>.<table_name>` (e.g., "sales_schema.orders_table")
   * - Both schema and table names must contain only alphanumeric characters and underscores
   * - No periods, spaces, forward slashes, or control characters are allowed within each part
   * - Do not include the catalog name (use 2 parts, not 3)
   *
   * Behavior:
   * - If not provided, the service automatically generates the alias as `<schema>.<table>` from the object's original name
   * - If you don't want to specify this field, omit it entirely from the request (do not pass an empty string)
   * - The `shared_as` name must be unique within the share
   *
   * Examples:
   * - Valid: "analytics_schema.customer_view"
   * - Invalid: "catalog.analytics_schema.customer_view" (3 parts not allowed)
   * - Invalid: "analytics-schema.customer-view" (hyphens not allowed)
   */
  sharedAs?: string | undefined;
  /**
   * Whether to share the table's change data feed (CDF) with recipients. Requires change data
   * feed to be enabled on the source table, and implicitly enables history sharing. Only applies
   * to tables.
   */
  cdfEnabled?: boolean | undefined;
  /**
   * Whether to share the table's history, which lets recipients run time travel queries and
   * streaming reads against it. When a **TABLE** is added without this field or `cdf_enabled`,
   * history sharing is **ENABLED** by default; otherwise the default is **DISABLED**.
   */
  historyDataSharingStatus?:
    | SharedDataObject_HistoryDataSharingStatus_Enum
    | undefined;
  /**
   * The start version associated with the object.
   * This allows data providers to control the lowest object version that is accessible by clients.
   * If specified, clients can query snapshots or changes for versions >= start_version.
   * If not specified, clients can only query starting from the version of the object at the time
   * it was added to the share.
   *
   * NOTE: The start_version should be <= the `current` version of the object.
   */
  startVersion?: bigint | undefined;
  /**
   * Sharing status of the data object. **ACTIVE** means the object is being shared with recipients
   * without issues; **PERMISSION_DENIED** means the share owner has lost access to the object, so
   * it is not being shared with recipients.
   */
  status?: SharedDataObject_Status_Enum | undefined;
  /**
   * The content of the notebook file when the data object type is NOTEBOOK_FILE.
   * This should be base64 encoded.
   * Required for adding a NOTEBOOK_FILE, optional for updating, ignored for other types.
   */
  content?: string | undefined;
  /**
   * A user-provided alias name for non-table data objects within the share.
   *
   * Use this field for non-table objects (for example: VOLUME, MODEL, NOTEBOOK_FILE, FUNCTION).
   *
   * For table-like objects (for example: TABLE, VIEW, MATERIALIZED_VIEW, STREAMING_TABLE, FOREIGN_TABLE), use `shared_as` instead.
   *
   * Important: For table-like objects, this field must be omitted entirely.
   *
   * Format:
   * - For VOLUME: Must be a 2-part name `<schema_name>.<volume_name>` (e.g., "data_schema.ml_models")
   * - For FUNCTION: Must be a 2-part name `<schema_name>.<function_name>` (e.g., "udf_schema.calculate_tax")
   * - For MODEL: Must be a 2-part name `<schema_name>.<model_name>` (e.g., "models.prediction_model")
   * - For NOTEBOOK_FILE: Should be the notebook file name (e.g., "analysis_notebook.py")
   *
   * - All names must contain only alphanumeric characters and underscores
   * - No periods, spaces, forward slashes, or control characters are allowed within each part
   *
   * Behavior:
   * - If not provided, the service automatically generates the alias from the object's original name
   * - If you don't want to specify this field, omit it entirely from the request (do not pass an empty string)
   * - The `string_shared_as` name must be unique for objects of the same type within the share
   *
   * Examples:
   * - Valid for VOLUME: "data_schema.training_data"
   * - Valid for FUNCTION: "analytics.calculate_revenue"
   *
   * - Invalid: "catalog.data_schema.training_data" (3 parts not allowed for volumes)
   * - Invalid: "data-schema.training-data" (hyphens not allowed)
   */
  stringSharedAs?: string | undefined;
  /**
   * Array of partitions for the shared data. Only rows that belong to at least one of the listed
   * partitions are shared. Only applies to tables.
   */
  partitions?: PartitionSpecification_Partition[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-empty-object-type -- Proto-style nested message name.
export interface SharedDataObject_HistoryDataSharingStatus {}

/** Note: This is scoped to prevent future enum name conflicts. */
// eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-empty-object-type -- Proto-style nested message name.
export interface SharedDataObject_Status {}

/** An agent skill shared through a Delta Sharing share, as served to a recipient. */
export interface Skill {
  /** The name of the skill. */
  name?: string | undefined;
  /**
   * The shared-object ID that recipients match replicas on. For a skill shared through its
   * schema, which has no shared-object row, this is derived from the shared schema and the skill.
   */
  id?: string | undefined;
  /** The name of the schema that the skill belongs to. */
  schema?: string | undefined;
  /** The name of the share that the skill belongs to. */
  share?: string | undefined;
  /** The id of the share that the skill belongs to. */
  shareId?: string | undefined;
  /** The comment of the skill. */
  comment?: string | undefined;
  /** The bundle description parsed from the skill bundle's SKILL.md frontmatter. */
  description?: string | undefined;
  /** The name from the skill bundle frontmatter, which may differ from the resource name. */
  bundleName?: string | undefined;
}

export interface Table {
  /** The name of the table. */
  name?: string | undefined;
  /** The name of the schema that the table belongs to. */
  schema?: string | undefined;
  /** The name of the share that the table belongs to. */
  share?: string | undefined;
  /** The id of the share that the table belongs to. */
  shareId?: string | undefined;
  /** The id of the table. */
  id?: string | undefined;
  /** The comment of the table. */
  comment?: string | undefined;
  /** The Tags of the table. */
  tags?: TagKeyValue[] | undefined;
  /** The name of a materialized table. */
  materializedTableName?: string | undefined;
  /** The catalog and schema of the materialized table */
  materializationNamespace?: string | undefined;
}

/** A Table in UC as a dependency. */
export interface TableDependency {
  schemaName?: string | undefined;
  tableName?: string | undefined;
}

export interface TagKeyValue {
  /** name of the tag */
  key?: string | undefined;
  /** value of the tag associated with the key, could be optional */
  value?: string | undefined;
}

export interface UpdateProviderRequest {
  /** Name of the provider. */
  nameArg?: string | undefined;
  /** New name for the provider. */
  newName?: string | undefined;
  /** The name of the Provider. */
  name?: string | undefined;
  authenticationType?: DeltaSharingAuthenticationType | undefined;
  /** This field is required when the __authentication_type__ is **TOKEN**, **OAUTH_CLIENT_CREDENTIALS** or not provided. */
  recipientProfileStr?: string | undefined;
  /** Description about the provider. */
  comment?: string | undefined;
  /** Username of Provider owner. */
  owner?: string | undefined;
  /** The recipient profile. This field is only present when the authentication_type is `TOKEN` or `OAUTH_CLIENT_CREDENTIALS`. */
  recipientProfile?: RecipientProfile | undefined;
  /** Time at which this Provider was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of Provider creator. */
  createdBy?: string | undefined;
  /** Time at which this Provider was created, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified Provider. */
  updatedBy?: string | undefined;
  /** Cloud vendor of the provider's UC metastore. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  cloud?: string | undefined;
  /** Cloud region of the provider's UC metastore. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  region?: string | undefined;
  /** UUID of the provider's UC metastore. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  metastoreId?: string | undefined;
  /** The global UC metastore id of the data provider. This field is only present when the __authentication_type__ is **DATABRICKS**. The identifier is of format __cloud__:__region__:__metastore-uuid__. */
  dataProviderGlobalMetastoreId?: string | undefined;
}

export interface UpdateRecipientRequest {
  /** Name of the recipient. */
  nameArg?: string | undefined;
  /**
   * New name for the recipient.
   * .
   */
  newName?: string | undefined;
  /** Name of Recipient. */
  name?: string | undefined;
  /**
   * Authentication type that the recipient uses to access shared data. The type is set when the
   * recipient is created and cannot be changed afterwards.
   */
  authenticationType?: DeltaSharingAuthenticationType | undefined;
  /** The one-time sharing code provided by the data recipient. This field is only present when the __authentication_type__ is **DATABRICKS**. */
  sharingCode?: string | undefined;
  /**
   * The global Unity Catalog metastore id provided by the data recipient.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   * The identifier is of format __cloud__:__region__:__metastore-uuid__.
   */
  dataRecipientGlobalMetastoreId?: string | undefined;
  /** Username of the recipient owner. When omitted on create, the caller becomes the owner. */
  owner?: string | undefined;
  /** Description about the recipient. */
  comment?: string | undefined;
  /**
   * IP addresses from which a recipient with the **TOKEN** or **OIDC_FEDERATION** authentication type
   * can access shared data. For a **TOKEN** recipient, the list also restricts where the token can be
   * activated. Access is allowed from any IP address when the list is not set. On update, the provided list
   * replaces the existing one, and an empty list removes the restriction. The list cannot be set
   * when the __authentication_type__ is **DATABRICKS**.
   */
  ipAccessList?: IpAccessList | undefined;
  /**
   * Recipient properties as map of string key-value pairs.
   * When provided in update request, the specified properties will override the existing
   * properties. To add and remove properties, one would need to perform a read-modify-write.
   */
  propertiesKvpairs?: PropertiesKvPairs | undefined;
  /** Expiration timestamp of the token, in epoch milliseconds. */
  expirationTime?: bigint | undefined;
  /**
   * Full activation url to retrieve the access token.
   * It will be empty if the token is already retrieved.
   */
  activationUrl?: string | undefined;
  /** A boolean status field showing whether the Recipient's activation URL has been exercised or not. */
  activated?: boolean | undefined;
  /** Time at which this recipient was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of recipient creator. */
  createdBy?: string | undefined;
  /**
   * Bearer tokens issued to the recipient. This field is only present when the
   * __authentication_type__ is **TOKEN**.
   */
  tokens?: RecipientTokenInfo[] | undefined;
  /** Time at which the recipient was updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of recipient updater. */
  updatedBy?: string | undefined;
  /**
   * Cloud vendor of the recipient's Unity Catalog Metastore.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   */
  cloud?: string | undefined;
  /**
   * Cloud region of the recipient's Unity Catalog Metastore.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   */
  region?: string | undefined;
  /**
   * Unique identifier of recipient's Unity Catalog Metastore.
   * This field is only present when the __authentication_type__ is **DATABRICKS**.
   */
  metastoreId?: string | undefined;
  /** Unique identifier of the recipient. */
  id?: string | undefined;
  /**
   * The recipient-level SecureConnect setting. Share-level settings can override it. If unset at
   * creation and the metastore's `delta_sharing_secure_connect_enablement` is
   * `NEW_RECIPIENTS_ENABLED`, it is set to `ENABLED`; otherwise it stays unset, which means
   * disabled. Clean room recipients are created without it and follow the metastore's
   * `clean_room_secure_connect_enablement`; setting `ENABLED` later opts a clean room recipient in,
   * but `DISABLED` does not opt it out. Has no effect, and is returned unset, for accounts where
   * this setting is not supported.
   */
  secureConnectEnablement?: SecureConnectEnablement_Enum | undefined;
  /** The invited email address. Required when the __authentication_type__ is **EMAIL**, and only present for those recipients. */
  email?: string | undefined;
  /** Authentication types the invitee may choose from when activating. Each value must be **TOKEN** or **DATABRICKS**. Empty allows both. This field is only present when the __authentication_type__ is **EMAIL**. */
  allowedAcceptanceTypes?: DeltaSharingAuthenticationType[] | undefined;
  /** Optional allowlist of the data recipient's global metastore IDs permitted to accept the invite with the DATABRICKS acceptance type. Each ID is of the form __cloud__:__region__:__metastore-uuid__. Empty means any metastore is allowed. It has no effect when __allowed_acceptance_types__ doesn't allow **DATABRICKS**. This field is only present when the __authentication_type__ is **EMAIL**. */
  allowedDataRecipientGlobalMetastoreIds?: string[] | undefined;
}

export interface UpdateSharePermissionsRequest {
  /** The name of the share. */
  name?: string | undefined;
  /** Optional. Whether to return the latest permissions list of the share in the response. */
  omitPermissionsList?: boolean | undefined;
  /** Array of permissions change objects. */
  changes?: PermissionsChange[] | undefined;
}

export interface UpdateSharePermissionsResponse {
  /** The privileges assigned to each principal */
  privilegeAssignments?: PrivilegeAssignment[] | undefined;
}

export interface UpdateShareRequest {
  /** The name of the share. */
  nameArg?: string | undefined;
  /** New name for the share. */
  newName?: string | undefined;
  /** Array of shared data object updates. The server limits how many updates a single request can contain. */
  updates?: UpdateShareRequest_SharedDataObjectUpdate[] | undefined;
  /** Name of the share. */
  name?: string | undefined;
  /** Username of current owner of share. */
  owner?: string | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Cloud storage path, within an external location, under which the share stores the notebook
   * files added to it. When unset, notebook files are stored under the metastore root storage
   * location.
   */
  storageRoot?: string | undefined;
  /** A list of shared data objects within the share. */
  objects?: SharedDataObject[] | undefined;
  /** Time at which this share was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of share creator. */
  createdBy?: string | undefined;
  /** Time at which this share was updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of share updater. */
  updatedBy?: string | undefined;
  /** Full storage path, derived from `storage_root`, where the share's notebook files are stored. */
  storageLocation?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface UpdateShareRequest_SharedDataObjectUpdate {
  /**
   * One of: **ADD**, **REMOVE**, **UPDATE**. **ADD** adds the data object to the share,
   * **REMOVE** removes it, and **UPDATE** changes the properties of a data object that is already
   * in the share.
   */
  action?: UpdateShareRequest_SharedDataObjectUpdate_Action | undefined;
  /** The data object that is being added, removed, or updated. */
  dataObject?: SharedDataObject | undefined;
}

export interface Volume {
  /** The name of the volume. */
  name?: string | undefined;
  /**
   * This id maps to the shared_volume_id in database
   * Recipient needs shared_volume_id for recon
   * to check if this volume is already in recipient's DB or not.
   */
  id?: string | undefined;
  /** The name of the schema that the volume belongs to. */
  schema?: string | undefined;
  /** The name of the share that the volume belongs to. */
  share?: string | undefined;
  /** / The id of the share that the volume belongs to. */
  shareId?: string | undefined;
  /** The comment of the volume. */
  comment?: string | undefined;
  /** The tags of the volume. */
  tags?: TagKeyValue[] | undefined;
}

export const unmarshalAssetGlobalDistributionStatusSchema: z.ZodType<AssetGlobalDistributionStatus> =
  z
    .object({
      shared_as: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      last_replicated_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      replica_table_version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      data_object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sharedAs: d.shared_as,
      lastReplicatedTime: d.last_replicated_time,
      replicaTableVersion: d.replica_table_version,
      dataObjectType: d.data_object_type,
      state: d.state,
    }));

export const unmarshalCreateFederationPolicyRequestSchema: z.ZodType<CreateFederationPolicyRequest> =
  z
    .object({
      recipient_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      policy: z
        .lazy(() => unmarshalFederationPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      recipientName: d.recipient_name,
      policy: d.policy,
    }));

export const unmarshalCreateProviderRequestSchema: z.ZodType<CreateProviderRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      authentication_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      recipient_profile_str: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      recipient_profile: z
        .lazy(() => unmarshalRecipientProfileSchema)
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
      cloud: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      data_provider_global_metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      authenticationType: d.authentication_type,
      recipientProfileStr: d.recipient_profile_str,
      comment: d.comment,
      owner: d.owner,
      recipientProfile: d.recipient_profile,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      cloud: d.cloud,
      region: d.region,
      metastoreId: d.metastore_id,
      dataProviderGlobalMetastoreId: d.data_provider_global_metastore_id,
    }));

export const unmarshalCreateRecipientRequestSchema: z.ZodType<CreateRecipientRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      authentication_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sharing_code: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      data_recipient_global_metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ip_access_list: z
        .lazy(() => unmarshalIpAccessListSchema)
        .nullish()
        .transform(v => v ?? undefined),
      properties_kvpairs: z
        .lazy(() => unmarshalPropertiesKvPairsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      expiration_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      activation_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      activated: z
        .boolean()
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
      tokens: z
        .array(z.lazy(() => unmarshalRecipientTokenInfoSchema))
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
      cloud: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secure_connect_enablement: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      email: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      allowed_acceptance_types: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      allowed_data_recipient_global_metastore_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      authenticationType: d.authentication_type,
      sharingCode: d.sharing_code,
      dataRecipientGlobalMetastoreId: d.data_recipient_global_metastore_id,
      owner: d.owner,
      comment: d.comment,
      ipAccessList: d.ip_access_list,
      propertiesKvpairs: d.properties_kvpairs,
      expirationTime: d.expiration_time,
      activationUrl: d.activation_url,
      activated: d.activated,
      createdAt: d.created_at,
      createdBy: d.created_by,
      tokens: d.tokens,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      cloud: d.cloud,
      region: d.region,
      metastoreId: d.metastore_id,
      id: d.id,
      secureConnectEnablement: d.secure_connect_enablement,
      email: d.email,
      allowedAcceptanceTypes: d.allowed_acceptance_types,
      allowedDataRecipientGlobalMetastoreIds:
        d.allowed_data_recipient_global_metastore_ids,
    }));

export const unmarshalCreateShareRequestSchema: z.ZodType<CreateShareRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      objects: z
        .array(z.lazy(() => unmarshalSharedDataObjectSchema))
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
      storage_location: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      owner: d.owner,
      comment: d.comment,
      storageRoot: d.storage_root,
      objects: d.objects,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      storageLocation: d.storage_location,
    }));

export const unmarshalDeleteFederationPolicyRequestSchema: z.ZodType<DeleteFederationPolicyRequest> =
  z
    .object({
      recipient_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      recipientName: d.recipient_name,
      name: d.name,
    }));

export const unmarshalDeleteProviderRequestSchema: z.ZodType<DeleteProviderRequest> =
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

export const unmarshalDeleteProviderResponseSchema: z.ZodType<DeleteProviderResponse> =
  z.object({});

export const unmarshalDeleteRecipientRequestSchema: z.ZodType<DeleteRecipientRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
    }));

export const unmarshalDeleteRecipientResponseSchema: z.ZodType<DeleteRecipientResponse> =
  z.object({});

export const unmarshalDeleteShareRequestSchema: z.ZodType<DeleteShareRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
    }));

export const unmarshalDeleteShareResponseSchema: z.ZodType<DeleteShareResponse> =
  z.object({});

export const unmarshalDependencySchema: z.ZodType<Dependency> = z
  .object({
    table: z
      .lazy(() => unmarshalTableDependencySchema)
      .nullish()
      .transform(v => v ?? undefined),
    function: z
      .lazy(() => unmarshalFunctionDependencySchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(d => [d.table, d.function].filter(v => v !== undefined).length <= 1, {
    message: 'Dependency.Value: multiple oneof members set',
  })
  .transform(d => ({
    value:
      d.table !== undefined
        ? {$case: 'table' as const, table: d.table}
        : d.function !== undefined
          ? {$case: 'function' as const, function: d.function}
          : undefined,
  }));

export const unmarshalDependencyListSchema: z.ZodType<DependencyList> = z
  .object({
    dependencies: z
      .array(z.lazy(() => unmarshalDependencySchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    dependencies: d.dependencies,
  }));

export const unmarshalEffectiveSecureConnectEnablementSchema: z.ZodType<EffectiveSecureConnectEnablement> =
  z.object({});

export const unmarshalFederationPolicySchema: z.ZodType<FederationPolicy> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    oidc_policy: z
      .lazy(() => unmarshalOidcFederationPolicySchema)
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    policy:
      d.oidc_policy !== undefined
        ? {$case: 'oidcPolicy' as const, oidcPolicy: d.oidc_policy}
        : undefined,
    createTime: d.create_time,
    comment: d.comment,
    updateTime: d.update_time,
    id: d.id,
  }));

export const unmarshalFunctionSchema: z.ZodType<Function> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    storage_location: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    aliases: z
      .array(z.lazy(() => unmarshalRegisteredModelAliasSchema))
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalTagKeyValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    securable_kind: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    full_data_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    data_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    routine_definition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    input_params: z
      .lazy(() => unmarshalFunctionParameterInfosSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dependency_list: z
      .lazy(() => unmarshalDependencyListSchema)
      .nullish()
      .transform(v => v ?? undefined),
    properties: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    schema: d.schema,
    share: d.share,
    shareId: d.share_id,
    id: d.id,
    storageLocation: d.storage_location,
    comment: d.comment,
    aliases: d.aliases,
    tags: d.tags,
    securableKind: d.securable_kind,
    fullDataType: d.full_data_type,
    dataType: d.data_type,
    routineDefinition: d.routine_definition,
    inputParams: d.input_params,
    dependencyList: d.dependency_list,
    properties: d.properties,
  }));

export const unmarshalFunctionDependencySchema: z.ZodType<FunctionDependency> =
  z
    .object({
      schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      function_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      schemaName: d.schema_name,
      functionName: d.function_name,
    }));

export const unmarshalFunctionParameterInfoSchema: z.ZodType<FunctionParameterInfo> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      type_text: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      type_json: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      type_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      type_precision: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      type_scale: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      type_interval_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      position: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      parameter_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parameter_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parameter_default: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      typeText: d.type_text,
      typeJson: d.type_json,
      typeName: d.type_name,
      typePrecision: d.type_precision,
      typeScale: d.type_scale,
      typeIntervalType: d.type_interval_type,
      position: d.position,
      parameterMode: d.parameter_mode,
      parameterType: d.parameter_type,
      parameterDefault: d.parameter_default,
      comment: d.comment,
    }));

export const unmarshalFunctionParameterInfosSchema: z.ZodType<FunctionParameterInfos> =
  z
    .object({
      parameters: z
        .array(z.lazy(() => unmarshalFunctionParameterInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parameters: d.parameters,
    }));

export const unmarshalGetActivationUrlInfoRequestSchema: z.ZodType<GetActivationUrlInfoRequest> =
  z
    .object({
      activation_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      activationUrl: d.activation_url,
    }));

export const unmarshalGetActivationUrlInfoResponseSchema: z.ZodType<GetActivationUrlInfoResponse> =
  z.object({});

export const unmarshalGetFederationPolicyRequestSchema: z.ZodType<GetFederationPolicyRequest> =
  z
    .object({
      recipient_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      recipientName: d.recipient_name,
      name: d.name,
    }));

export const unmarshalGetProviderRequestSchema: z.ZodType<GetProviderRequest> =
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

export const unmarshalGetRecipientRequestSchema: z.ZodType<GetRecipientRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
    }));

export const unmarshalGetRecipientSharePermissionsResponseSchema: z.ZodType<GetRecipientSharePermissionsResponse> =
  z
    .object({
      permissions_out: z
        .array(z.lazy(() => unmarshalShareToPrivilegeAssignmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permissionsOut: d.permissions_out,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGetSharePermissionsResponseSchema: z.ZodType<GetSharePermissionsResponse> =
  z
    .object({
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privilege_assignments: z
        .array(z.lazy(() => unmarshalPrivilegeAssignmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nextPageToken: d.next_page_token,
      privilegeAssignments: d.privilege_assignments,
    }));

export const unmarshalGetShareRequestSchema: z.ZodType<GetShareRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    include_shared_data: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    includeSharedData: d.include_shared_data,
  }));

export const unmarshalIpAccessListSchema: z.ZodType<IpAccessList> = z
  .object({
    allowed_ip_addresses: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    allowedIpAddresses: d.allowed_ip_addresses,
  }));

export const unmarshalListAssetGlobalDistributionStatusesRequestSchema: z.ZodType<ListAssetGlobalDistributionStatusesRequest> =
  z
    .object({
      share_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      cloud: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_size: z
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
      shareName: d.share_name,
      cloud: d.cloud,
      region: d.region,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListAssetGlobalDistributionStatusesResponseSchema: z.ZodType<ListAssetGlobalDistributionStatusesResponse> =
  z
    .object({
      asset_global_distribution_statuses: z
        .array(z.lazy(() => unmarshalAssetGlobalDistributionStatusSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      assetGlobalDistributionStatuses: d.asset_global_distribution_statuses,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListFederationPoliciesRequestSchema: z.ZodType<ListFederationPoliciesRequest> =
  z
    .object({
      recipient_name: z
        .string()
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
      recipientName: d.recipient_name,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListFederationPoliciesResponseSchema: z.ZodType<ListFederationPoliciesResponse> =
  z
    .object({
      policies: z
        .array(z.lazy(() => unmarshalFederationPolicySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      policies: d.policies,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListProviderShareAssetGlobalDistributionStatusesRequestSchema: z.ZodType<ListProviderShareAssetGlobalDistributionStatusesRequest> =
  z
    .object({
      provider_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      share_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_size: z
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
      providerName: d.provider_name,
      shareName: d.share_name,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListProviderShareAssetGlobalDistributionStatusesResponseSchema: z.ZodType<ListProviderShareAssetGlobalDistributionStatusesResponse> =
  z
    .object({
      asset_global_distribution_statuses: z
        .array(
          z.lazy(
            () => unmarshalProviderShareAssetGlobalDistributionStatusSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      global_distribution_enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      assetGlobalDistributionStatuses: d.asset_global_distribution_statuses,
      nextPageToken: d.next_page_token,
      globalDistributionEnabled: d.global_distribution_enabled,
    }));

export const unmarshalListProviderShareAssetsRequestSchema: z.ZodType<ListProviderShareAssetsRequest> =
  z
    .object({
      provider_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      share_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      table_max_results: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      function_max_results: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      volume_max_results: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      notebook_max_results: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      skill_max_results: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      providerNameArg: d.provider_name_arg,
      shareNameArg: d.share_name_arg,
      tableMaxResults: d.table_max_results,
      functionMaxResults: d.function_max_results,
      volumeMaxResults: d.volume_max_results,
      notebookMaxResults: d.notebook_max_results,
      skillMaxResults: d.skill_max_results,
    }));

export const unmarshalListProviderShareAssetsResponseSchema: z.ZodType<ListProviderShareAssetsResponse> =
  z
    .object({
      tables: z
        .array(z.lazy(() => unmarshalTableSchema))
        .nullish()
        .transform(v => v ?? undefined),
      functions: z
        .array(z.lazy(() => unmarshalFunctionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      notebooks: z
        .array(z.lazy(() => unmarshalNotebookFileSchema))
        .nullish()
        .transform(v => v ?? undefined),
      volumes: z
        .array(z.lazy(() => unmarshalVolumeSchema))
        .nullish()
        .transform(v => v ?? undefined),
      skills: z
        .array(z.lazy(() => unmarshalSkillSchema))
        .nullish()
        .transform(v => v ?? undefined),
      share: z
        .lazy(() => unmarshalShareSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tables: d.tables,
      functions: d.functions,
      notebooks: d.notebooks,
      volumes: d.volumes,
      skills: d.skills,
      share: d.share,
    }));

export const unmarshalListProviderSharesRequestSchema: z.ZodType<ListProviderSharesRequest> =
  z
    .object({
      provider_name_arg: z
        .string()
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
      providerNameArg: d.provider_name_arg,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListProviderSharesResponseSchema: z.ZodType<ListProviderSharesResponse> =
  z
    .object({
      shares: z
        .array(z.lazy(() => unmarshalProviderShareSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      shares: d.shares,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListProvidersRequestSchema: z.ZodType<ListProvidersRequest> =
  z
    .object({
      data_provider_global_metastore_id: z
        .string()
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
      dataProviderGlobalMetastoreId: d.data_provider_global_metastore_id,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListProvidersResponseSchema: z.ZodType<ListProvidersResponse> =
  z
    .object({
      providers: z
        .array(z.lazy(() => unmarshalProviderInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      providers: d.providers,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListRecipientSharePermissionsRequestSchema: z.ZodType<ListRecipientSharePermissionsRequest> =
  z
    .object({
      name: z
        .string()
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
      name: d.name,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListRecipientsRequestSchema: z.ZodType<ListRecipientsRequest> =
  z
    .object({
      data_recipient_global_metastore_id: z
        .string()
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
      parent_recipient_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dataRecipientGlobalMetastoreId: d.data_recipient_global_metastore_id,
      maxResults: d.max_results,
      pageToken: d.page_token,
      parentRecipientName: d.parent_recipient_name,
    }));

export const unmarshalListRecipientsResponseSchema: z.ZodType<ListRecipientsResponse> =
  z
    .object({
      recipients: z
        .array(z.lazy(() => unmarshalRecipientInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      recipients: d.recipients,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListShareGlobalDistributionRegionsRequestSchema: z.ZodType<ListShareGlobalDistributionRegionsRequest> =
  z
    .object({
      share_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_size: z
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
      shareName: d.share_name,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListShareGlobalDistributionRegionsResponseSchema: z.ZodType<ListShareGlobalDistributionRegionsResponse> =
  z
    .object({
      share_global_distribution_regions: z
        .array(z.lazy(() => unmarshalShareGlobalDistributionRegionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      shareGlobalDistributionRegions: d.share_global_distribution_regions,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSharePermissionsRequestSchema: z.ZodType<ListSharePermissionsRequest> =
  z
    .object({
      name: z
        .string()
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
      name: d.name,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListSharesRequestSchema: z.ZodType<ListSharesRequest> = z
  .object({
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
    maxResults: d.max_results,
    pageToken: d.page_token,
  }));

export const unmarshalListSharesResponseSchema: z.ZodType<ListSharesResponse> =
  z
    .object({
      shares: z
        .array(z.lazy(() => unmarshalShareInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      shares: d.shares,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalNotebookFileSchema: z.ZodType<NotebookFile> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalTagKeyValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    share: d.share,
    shareId: d.share_id,
    id: d.id,
    comment: d.comment,
    tags: d.tags,
  }));

export const unmarshalOidcFederationPolicySchema: z.ZodType<OidcFederationPolicy> =
  z
    .object({
      issuer: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      subject_claim: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      subject: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      audiences: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      issuer: d.issuer,
      subjectClaim: d.subject_claim,
      subject: d.subject,
      audiences: d.audiences,
    }));

export const unmarshalPartitionSpecificationSchema: z.ZodType<PartitionSpecification> =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPartitionSpecification_PartitionSchema: z.ZodType<PartitionSpecification_Partition> =
  z
    .object({
      values: z
        .array(
          z.lazy(
            () => unmarshalPartitionSpecification_Partition_PartitionValueSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      values: d.values,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPartitionSpecification_Partition_PartitionValueSchema: z.ZodType<PartitionSpecification_Partition_PartitionValue> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      recipient_property_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      op: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      value: d.value,
      recipientPropertyKey: d.recipient_property_key,
      op: d.op,
    }));

export const unmarshalPermissionsChangeSchema: z.ZodType<PermissionsChange> = z
  .object({
    principal: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    add: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    remove: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    principal: d.principal,
    add: d.add,
    remove: d.remove,
  }));

export const unmarshalPrivilegeAssignmentSchema: z.ZodType<PrivilegeAssignment> =
  z
    .object({
      principal: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privileges: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      principal: d.principal,
      privileges: d.privileges,
    }));

export const unmarshalPropertiesKvPairsSchema: z.ZodType<PropertiesKvPairs> = z
  .object({
    properties: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    properties: d.properties,
  }));

export const unmarshalProviderInfoSchema: z.ZodType<ProviderInfo> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    authentication_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    recipient_profile_str: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    recipient_profile: z
      .lazy(() => unmarshalRecipientProfileSchema)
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
    cloud: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    region: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    data_provider_global_metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_secure_connect_enablement: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    authenticationType: d.authentication_type,
    recipientProfileStr: d.recipient_profile_str,
    comment: d.comment,
    owner: d.owner,
    recipientProfile: d.recipient_profile,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    cloud: d.cloud,
    region: d.region,
    metastoreId: d.metastore_id,
    dataProviderGlobalMetastoreId: d.data_provider_global_metastore_id,
    effectiveSecureConnectEnablement: d.effective_secure_connect_enablement,
  }));

export const unmarshalProviderShareSchema: z.ZodType<ProviderShare> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalProviderShareAssetGlobalDistributionStatusSchema: z.ZodType<ProviderShareAssetGlobalDistributionStatus> =
  z
    .object({
      shared_as: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      last_replicated_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      data_object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sharedAs: d.shared_as,
      lastReplicatedTime: d.last_replicated_time,
      dataObjectType: d.data_object_type,
      state: d.state,
    }));

export const unmarshalRecipientInfoSchema: z.ZodType<RecipientInfo> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    authentication_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    sharing_code: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    data_recipient_global_metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ip_access_list: z
      .lazy(() => unmarshalIpAccessListSchema)
      .nullish()
      .transform(v => v ?? undefined),
    properties_kvpairs: z
      .lazy(() => unmarshalPropertiesKvPairsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    expiration_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    activation_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    activated: z
      .boolean()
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
    tokens: z
      .array(z.lazy(() => unmarshalRecipientTokenInfoSchema))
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
    cloud: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    region: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    secure_connect_enablement: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    email: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    allowed_acceptance_types: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    allowed_data_recipient_global_metastore_ids: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    authenticationType: d.authentication_type,
    sharingCode: d.sharing_code,
    dataRecipientGlobalMetastoreId: d.data_recipient_global_metastore_id,
    owner: d.owner,
    comment: d.comment,
    ipAccessList: d.ip_access_list,
    propertiesKvpairs: d.properties_kvpairs,
    expirationTime: d.expiration_time,
    activationUrl: d.activation_url,
    activated: d.activated,
    createdAt: d.created_at,
    createdBy: d.created_by,
    tokens: d.tokens,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    cloud: d.cloud,
    region: d.region,
    metastoreId: d.metastore_id,
    id: d.id,
    secureConnectEnablement: d.secure_connect_enablement,
    email: d.email,
    allowedAcceptanceTypes: d.allowed_acceptance_types,
    allowedDataRecipientGlobalMetastoreIds:
      d.allowed_data_recipient_global_metastore_ids,
  }));

export const unmarshalRecipientProfileSchema: z.ZodType<RecipientProfile> = z
  .object({
    share_credentials_version: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    endpoint: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    bearer_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    shareCredentialsVersion: d.share_credentials_version,
    endpoint: d.endpoint,
    bearerToken: d.bearer_token,
  }));

export const unmarshalRecipientTokenInfoSchema: z.ZodType<RecipientTokenInfo> =
  z
    .object({
      id: z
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
      activation_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      expiration_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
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
    })
    .transform(d => ({
      id: d.id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      activationUrl: d.activation_url,
      expirationTime: d.expiration_time,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
    }));

export const unmarshalRefreshShareGlobalDistributionRequestSchema: z.ZodType<RefreshShareGlobalDistributionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
    }));

export const unmarshalRefreshShareGlobalDistributionResponseSchema: z.ZodType<RefreshShareGlobalDistributionResponse> =
  z
    .object({
      accepted: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accepted: d.accepted,
    }));

export const unmarshalRegisteredModelAliasSchema: z.ZodType<RegisteredModelAlias> =
  z
    .object({
      alias_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version_num: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      aliasName: d.alias_name,
      versionNum: d.version_num,
    }));

export const unmarshalRetrieveTokenRequestSchema: z.ZodType<RetrieveTokenRequest> =
  z
    .object({
      activation_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      activationUrl: d.activation_url,
    }));

export const unmarshalRetrieveTokenResponseSchema: z.ZodType<RetrieveTokenResponse> =
  z
    .object({
      shareCredentialsVersion: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      bearerToken: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      expirationTime: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      shareCredentialsVersion: d.shareCredentialsVersion,
      bearerToken: d.bearerToken,
      endpoint: d.endpoint,
      expirationTime: d.expirationTime,
    }));

export const unmarshalRotateRecipientTokenRequestSchema: z.ZodType<RotateRecipientTokenRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      existing_token_expire_in_seconds: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      existingTokenExpireInSeconds: d.existing_token_expire_in_seconds,
    }));

export const unmarshalSecureConnectEnablementSchema: z.ZodType<SecureConnectEnablement> =
  z.object({});

export const unmarshalShareSchema: z.ZodType<Share> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    id: d.id,
  }));

export const unmarshalShareGlobalDistributionRegionSchema: z.ZodType<ShareGlobalDistributionRegion> =
  z
    .object({
      cloud: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cloud: d.cloud,
      region: d.region,
    }));

export const unmarshalShareInfoSchema: z.ZodType<ShareInfo> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    storage_root: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    objects: z
      .array(z.lazy(() => unmarshalSharedDataObjectSchema))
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
    storage_location: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    owner: d.owner,
    comment: d.comment,
    storageRoot: d.storage_root,
    objects: d.objects,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    storageLocation: d.storage_location,
  }));

export const unmarshalShareToPrivilegeAssignmentSchema: z.ZodType<ShareToPrivilegeAssignment> =
  z
    .object({
      share_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privilege_assignments: z
        .array(z.lazy(() => unmarshalPrivilegeAssignmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      shareName: d.share_name,
      privilegeAssignments: d.privilege_assignments,
    }));

export const unmarshalSharedDataObjectSchema: z.ZodType<SharedDataObject> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    data_object_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    added_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    added_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    shared_as: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cdf_enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    history_data_sharing_status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    start_version: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    content: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    string_shared_as: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    partitions: z
      .array(z.lazy(() => unmarshalPartitionSpecification_PartitionSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    dataObjectType: d.data_object_type,
    addedAt: d.added_at,
    addedBy: d.added_by,
    comment: d.comment,
    sharedAs: d.shared_as,
    cdfEnabled: d.cdf_enabled,
    historyDataSharingStatus: d.history_data_sharing_status,
    startVersion: d.start_version,
    status: d.status,
    content: d.content,
    stringSharedAs: d.string_shared_as,
    partitions: d.partitions,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSharedDataObject_HistoryDataSharingStatusSchema: z.ZodType<SharedDataObject_HistoryDataSharingStatus> =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSharedDataObject_StatusSchema: z.ZodType<SharedDataObject_Status> =
  z.object({});

export const unmarshalSkillSchema: z.ZodType<Skill> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    bundle_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    id: d.id,
    schema: d.schema,
    share: d.share,
    shareId: d.share_id,
    comment: d.comment,
    description: d.description,
    bundleName: d.bundle_name,
  }));

export const unmarshalTableSchema: z.ZodType<Table> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalTagKeyValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    materialized_table_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    materialization_namespace: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    schema: d.schema,
    share: d.share,
    shareId: d.share_id,
    id: d.id,
    comment: d.comment,
    tags: d.tags,
    materializedTableName: d.materialized_table_name,
    materializationNamespace: d.materialization_namespace,
  }));

export const unmarshalTableDependencySchema: z.ZodType<TableDependency> = z
  .object({
    schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    table_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    schemaName: d.schema_name,
    tableName: d.table_name,
  }));

export const unmarshalTagKeyValueSchema: z.ZodType<TagKeyValue> = z
  .object({
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const unmarshalUpdateProviderRequestSchema: z.ZodType<UpdateProviderRequest> =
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
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      authentication_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      recipient_profile_str: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      recipient_profile: z
        .lazy(() => unmarshalRecipientProfileSchema)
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
      cloud: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      data_provider_global_metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
      newName: d.new_name,
      name: d.name,
      authenticationType: d.authentication_type,
      recipientProfileStr: d.recipient_profile_str,
      comment: d.comment,
      owner: d.owner,
      recipientProfile: d.recipient_profile,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      cloud: d.cloud,
      region: d.region,
      metastoreId: d.metastore_id,
      dataProviderGlobalMetastoreId: d.data_provider_global_metastore_id,
    }));

export const unmarshalUpdateRecipientRequestSchema: z.ZodType<UpdateRecipientRequest> =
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
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      authentication_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sharing_code: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      data_recipient_global_metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ip_access_list: z
        .lazy(() => unmarshalIpAccessListSchema)
        .nullish()
        .transform(v => v ?? undefined),
      properties_kvpairs: z
        .lazy(() => unmarshalPropertiesKvPairsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      expiration_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      activation_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      activated: z
        .boolean()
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
      tokens: z
        .array(z.lazy(() => unmarshalRecipientTokenInfoSchema))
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
      cloud: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secure_connect_enablement: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      email: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      allowed_acceptance_types: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      allowed_data_recipient_global_metastore_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
      newName: d.new_name,
      name: d.name,
      authenticationType: d.authentication_type,
      sharingCode: d.sharing_code,
      dataRecipientGlobalMetastoreId: d.data_recipient_global_metastore_id,
      owner: d.owner,
      comment: d.comment,
      ipAccessList: d.ip_access_list,
      propertiesKvpairs: d.properties_kvpairs,
      expirationTime: d.expiration_time,
      activationUrl: d.activation_url,
      activated: d.activated,
      createdAt: d.created_at,
      createdBy: d.created_by,
      tokens: d.tokens,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      cloud: d.cloud,
      region: d.region,
      metastoreId: d.metastore_id,
      id: d.id,
      secureConnectEnablement: d.secure_connect_enablement,
      email: d.email,
      allowedAcceptanceTypes: d.allowed_acceptance_types,
      allowedDataRecipientGlobalMetastoreIds:
        d.allowed_data_recipient_global_metastore_ids,
    }));

export const unmarshalUpdateSharePermissionsRequestSchema: z.ZodType<UpdateSharePermissionsRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      omit_permissions_list: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      changes: z
        .array(z.lazy(() => unmarshalPermissionsChangeSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      omitPermissionsList: d.omit_permissions_list,
      changes: d.changes,
    }));

export const unmarshalUpdateSharePermissionsResponseSchema: z.ZodType<UpdateSharePermissionsResponse> =
  z
    .object({
      privilege_assignments: z
        .array(z.lazy(() => unmarshalPrivilegeAssignmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privilegeAssignments: d.privilege_assignments,
    }));

export const unmarshalUpdateShareRequestSchema: z.ZodType<UpdateShareRequest> =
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
      updates: z
        .array(
          z.lazy(() => unmarshalUpdateShareRequest_SharedDataObjectUpdateSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      objects: z
        .array(z.lazy(() => unmarshalSharedDataObjectSchema))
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
      storage_location: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
      newName: d.new_name,
      updates: d.updates,
      name: d.name,
      owner: d.owner,
      comment: d.comment,
      storageRoot: d.storage_root,
      objects: d.objects,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      storageLocation: d.storage_location,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalUpdateShareRequest_SharedDataObjectUpdateSchema: z.ZodType<UpdateShareRequest_SharedDataObjectUpdate> =
  z
    .object({
      action: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      data_object: z
        .lazy(() => unmarshalSharedDataObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      action: d.action,
      dataObject: d.data_object,
    }));

export const unmarshalVolumeSchema: z.ZodType<Volume> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalTagKeyValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    id: d.id,
    schema: d.schema,
    share: d.share,
    shareId: d.share_id,
    comment: d.comment,
    tags: d.tags,
  }));

export const marshalAssetGlobalDistributionStatusSchema: z.ZodType = z
  .object({
    sharedAs: z.string().optional(),
    lastReplicatedTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    replicaTableVersion: z.bigint().optional(),
    dataObjectType: z.string().optional(),
    state: z.string().optional(),
  })
  .transform(d => ({
    shared_as: d.sharedAs,
    last_replicated_time: d.lastReplicatedTime,
    replica_table_version: d.replicaTableVersion,
    data_object_type: d.dataObjectType,
    state: d.state,
  }));

export const marshalCreateFederationPolicyRequestSchema: z.ZodType = z
  .object({
    recipientName: z.string().optional(),
    policy: z.lazy(() => marshalFederationPolicySchema).optional(),
  })
  .transform(d => ({
    recipient_name: d.recipientName,
    policy: d.policy,
  }));

export const marshalCreateProviderRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    authenticationType: z.string().optional(),
    recipientProfileStr: z.string().optional(),
    comment: z.string().optional(),
    owner: z.string().optional(),
    recipientProfile: z.lazy(() => marshalRecipientProfileSchema).optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    cloud: z.string().optional(),
    region: z.string().optional(),
    metastoreId: z.string().optional(),
    dataProviderGlobalMetastoreId: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    authentication_type: d.authenticationType,
    recipient_profile_str: d.recipientProfileStr,
    comment: d.comment,
    owner: d.owner,
    recipient_profile: d.recipientProfile,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    cloud: d.cloud,
    region: d.region,
    metastore_id: d.metastoreId,
    data_provider_global_metastore_id: d.dataProviderGlobalMetastoreId,
  }));

export const marshalCreateRecipientRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    authenticationType: z.string().optional(),
    sharingCode: z.string().optional(),
    dataRecipientGlobalMetastoreId: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    ipAccessList: z.lazy(() => marshalIpAccessListSchema).optional(),
    propertiesKvpairs: z.lazy(() => marshalPropertiesKvPairsSchema).optional(),
    expirationTime: z.bigint().optional(),
    activationUrl: z.string().optional(),
    activated: z.boolean().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    tokens: z.array(z.lazy(() => marshalRecipientTokenInfoSchema)).optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    cloud: z.string().optional(),
    region: z.string().optional(),
    metastoreId: z.string().optional(),
    id: z.string().optional(),
    secureConnectEnablement: z.string().optional(),
    email: z.string().optional(),
    allowedAcceptanceTypes: z.array(z.string()).optional(),
    allowedDataRecipientGlobalMetastoreIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    authentication_type: d.authenticationType,
    sharing_code: d.sharingCode,
    data_recipient_global_metastore_id: d.dataRecipientGlobalMetastoreId,
    owner: d.owner,
    comment: d.comment,
    ip_access_list: d.ipAccessList,
    properties_kvpairs: d.propertiesKvpairs,
    expiration_time: d.expirationTime,
    activation_url: d.activationUrl,
    activated: d.activated,
    created_at: d.createdAt,
    created_by: d.createdBy,
    tokens: d.tokens,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    cloud: d.cloud,
    region: d.region,
    metastore_id: d.metastoreId,
    id: d.id,
    secure_connect_enablement: d.secureConnectEnablement,
    email: d.email,
    allowed_acceptance_types: d.allowedAcceptanceTypes,
    allowed_data_recipient_global_metastore_ids:
      d.allowedDataRecipientGlobalMetastoreIds,
  }));

export const marshalCreateShareRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageRoot: z.string().optional(),
    objects: z.array(z.lazy(() => marshalSharedDataObjectSchema)).optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    storageLocation: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    owner: d.owner,
    comment: d.comment,
    storage_root: d.storageRoot,
    objects: d.objects,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    storage_location: d.storageLocation,
  }));

export const marshalDeleteFederationPolicyRequestSchema: z.ZodType = z
  .object({
    recipientName: z.string().optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    recipient_name: d.recipientName,
    name: d.name,
  }));

export const marshalDeleteProviderRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
  }));

export const marshalDeleteProviderResponseSchema: z.ZodType = z.object({});

export const marshalDeleteRecipientRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteRecipientResponseSchema: z.ZodType = z.object({});

export const marshalDeleteShareRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteShareResponseSchema: z.ZodType = z.object({});

export const marshalDependencySchema: z.ZodType = z
  .object({
    value: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('table'),
          table: z.lazy(() => marshalTableDependencySchema),
        }),
        z.object({
          $case: z.literal('function'),
          function: z.lazy(() => marshalFunctionDependencySchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.value?.$case === 'table' && {table: d.value.table}),
    ...(d.value?.$case === 'function' && {function: d.value.function}),
  }));

export const marshalDependencyListSchema: z.ZodType = z
  .object({
    dependencies: z.array(z.lazy(() => marshalDependencySchema)).optional(),
  })
  .transform(d => ({
    dependencies: d.dependencies,
  }));

export const marshalEffectiveSecureConnectEnablementSchema: z.ZodType =
  z.object({});

export const marshalFederationPolicySchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    policy: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('oidcPolicy'),
          oidcPolicy: z.lazy(() => marshalOidcFederationPolicySchema),
        }),
      ])
      .optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    comment: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    id: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    ...(d.policy?.$case === 'oidcPolicy' && {oidc_policy: d.policy.oidcPolicy}),
    create_time: d.createTime,
    comment: d.comment,
    update_time: d.updateTime,
    id: d.id,
  }));

export const marshalFunctionSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    schema: z.string().optional(),
    share: z.string().optional(),
    shareId: z.string().optional(),
    id: z.string().optional(),
    storageLocation: z.string().optional(),
    comment: z.string().optional(),
    aliases: z
      .array(z.lazy(() => marshalRegisteredModelAliasSchema))
      .optional(),
    tags: z.array(z.lazy(() => marshalTagKeyValueSchema)).optional(),
    securableKind: z.string().optional(),
    fullDataType: z.string().optional(),
    dataType: z.string().optional(),
    routineDefinition: z.string().optional(),
    inputParams: z.lazy(() => marshalFunctionParameterInfosSchema).optional(),
    dependencyList: z.lazy(() => marshalDependencyListSchema).optional(),
    properties: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    schema: d.schema,
    share: d.share,
    share_id: d.shareId,
    id: d.id,
    storage_location: d.storageLocation,
    comment: d.comment,
    aliases: d.aliases,
    tags: d.tags,
    securable_kind: d.securableKind,
    full_data_type: d.fullDataType,
    data_type: d.dataType,
    routine_definition: d.routineDefinition,
    input_params: d.inputParams,
    dependency_list: d.dependencyList,
    properties: d.properties,
  }));

export const marshalFunctionDependencySchema: z.ZodType = z
  .object({
    schemaName: z.string().optional(),
    functionName: z.string().optional(),
  })
  .transform(d => ({
    schema_name: d.schemaName,
    function_name: d.functionName,
  }));

export const marshalFunctionParameterInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    typeText: z.string().optional(),
    typeJson: z.string().optional(),
    typeName: z.string().optional(),
    typePrecision: z.number().int().optional(),
    typeScale: z.number().int().optional(),
    typeIntervalType: z.string().optional(),
    position: z.number().int().optional(),
    parameterMode: z.string().optional(),
    parameterType: z.string().optional(),
    parameterDefault: z.string().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    type_text: d.typeText,
    type_json: d.typeJson,
    type_name: d.typeName,
    type_precision: d.typePrecision,
    type_scale: d.typeScale,
    type_interval_type: d.typeIntervalType,
    position: d.position,
    parameter_mode: d.parameterMode,
    parameter_type: d.parameterType,
    parameter_default: d.parameterDefault,
    comment: d.comment,
  }));

export const marshalFunctionParameterInfosSchema: z.ZodType = z
  .object({
    parameters: z
      .array(z.lazy(() => marshalFunctionParameterInfoSchema))
      .optional(),
  })
  .transform(d => ({
    parameters: d.parameters,
  }));

export const marshalGetActivationUrlInfoRequestSchema: z.ZodType = z
  .object({
    activationUrl: z.string().optional(),
  })
  .transform(d => ({
    activation_url: d.activationUrl,
  }));

export const marshalGetActivationUrlInfoResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalGetFederationPolicyRequestSchema: z.ZodType = z
  .object({
    recipientName: z.string().optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    recipient_name: d.recipientName,
    name: d.name,
  }));

export const marshalGetProviderRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
  }));

export const marshalGetRecipientRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetRecipientSharePermissionsResponseSchema: z.ZodType = z
  .object({
    permissionsOut: z
      .array(z.lazy(() => marshalShareToPrivilegeAssignmentSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    permissions_out: d.permissionsOut,
    next_page_token: d.nextPageToken,
  }));

export const marshalGetSharePermissionsResponseSchema: z.ZodType = z
  .object({
    nextPageToken: z.string().optional(),
    privilegeAssignments: z
      .array(z.lazy(() => marshalPrivilegeAssignmentSchema))
      .optional(),
  })
  .transform(d => ({
    next_page_token: d.nextPageToken,
    privilege_assignments: d.privilegeAssignments,
  }));

export const marshalGetShareRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    includeSharedData: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    include_shared_data: d.includeSharedData,
  }));

export const marshalIpAccessListSchema: z.ZodType = z
  .object({
    allowedIpAddresses: z.array(z.string()).optional(),
  })
  .transform(d => ({
    allowed_ip_addresses: d.allowedIpAddresses,
  }));

export const marshalListAssetGlobalDistributionStatusesRequestSchema: z.ZodType =
  z
    .object({
      shareName: z.string().optional(),
      cloud: z.string().optional(),
      region: z.string().optional(),
      pageSize: z.number().int().optional(),
      pageToken: z.string().optional(),
    })
    .transform(d => ({
      share_name: d.shareName,
      cloud: d.cloud,
      region: d.region,
      page_size: d.pageSize,
      page_token: d.pageToken,
    }));

export const marshalListAssetGlobalDistributionStatusesResponseSchema: z.ZodType =
  z
    .object({
      assetGlobalDistributionStatuses: z
        .array(z.lazy(() => marshalAssetGlobalDistributionStatusSchema))
        .optional(),
      nextPageToken: z.string().optional(),
    })
    .transform(d => ({
      asset_global_distribution_statuses: d.assetGlobalDistributionStatuses,
      next_page_token: d.nextPageToken,
    }));

export const marshalListFederationPoliciesRequestSchema: z.ZodType = z
  .object({
    recipientName: z.string().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    recipient_name: d.recipientName,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListFederationPoliciesResponseSchema: z.ZodType = z
  .object({
    policies: z.array(z.lazy(() => marshalFederationPolicySchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    policies: d.policies,
    next_page_token: d.nextPageToken,
  }));

export const marshalListProviderShareAssetGlobalDistributionStatusesRequestSchema: z.ZodType =
  z
    .object({
      providerName: z.string().optional(),
      shareName: z.string().optional(),
      pageSize: z.number().int().optional(),
      pageToken: z.string().optional(),
    })
    .transform(d => ({
      provider_name: d.providerName,
      share_name: d.shareName,
      page_size: d.pageSize,
      page_token: d.pageToken,
    }));

export const marshalListProviderShareAssetGlobalDistributionStatusesResponseSchema: z.ZodType =
  z
    .object({
      assetGlobalDistributionStatuses: z
        .array(
          z.lazy(() => marshalProviderShareAssetGlobalDistributionStatusSchema)
        )
        .optional(),
      nextPageToken: z.string().optional(),
      globalDistributionEnabled: z.boolean().optional(),
    })
    .transform(d => ({
      asset_global_distribution_statuses: d.assetGlobalDistributionStatuses,
      next_page_token: d.nextPageToken,
      global_distribution_enabled: d.globalDistributionEnabled,
    }));

export const marshalListProviderShareAssetsRequestSchema: z.ZodType = z
  .object({
    providerNameArg: z.string().optional(),
    shareNameArg: z.string().optional(),
    tableMaxResults: z.number().int().optional(),
    functionMaxResults: z.number().int().optional(),
    volumeMaxResults: z.number().int().optional(),
    notebookMaxResults: z.number().int().optional(),
    skillMaxResults: z.number().int().optional(),
  })
  .transform(d => ({
    provider_name_arg: d.providerNameArg,
    share_name_arg: d.shareNameArg,
    table_max_results: d.tableMaxResults,
    function_max_results: d.functionMaxResults,
    volume_max_results: d.volumeMaxResults,
    notebook_max_results: d.notebookMaxResults,
    skill_max_results: d.skillMaxResults,
  }));

export const marshalListProviderShareAssetsResponseSchema: z.ZodType = z
  .object({
    tables: z.array(z.lazy(() => marshalTableSchema)).optional(),
    functions: z.array(z.lazy(() => marshalFunctionSchema)).optional(),
    notebooks: z.array(z.lazy(() => marshalNotebookFileSchema)).optional(),
    volumes: z.array(z.lazy(() => marshalVolumeSchema)).optional(),
    skills: z.array(z.lazy(() => marshalSkillSchema)).optional(),
    share: z.lazy(() => marshalShareSchema).optional(),
  })
  .transform(d => ({
    tables: d.tables,
    functions: d.functions,
    notebooks: d.notebooks,
    volumes: d.volumes,
    skills: d.skills,
    share: d.share,
  }));

export const marshalListProviderSharesRequestSchema: z.ZodType = z
  .object({
    providerNameArg: z.string().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    provider_name_arg: d.providerNameArg,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListProviderSharesResponseSchema: z.ZodType = z
  .object({
    shares: z.array(z.lazy(() => marshalProviderShareSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    shares: d.shares,
    next_page_token: d.nextPageToken,
  }));

export const marshalListProvidersRequestSchema: z.ZodType = z
  .object({
    dataProviderGlobalMetastoreId: z.string().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    data_provider_global_metastore_id: d.dataProviderGlobalMetastoreId,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListProvidersResponseSchema: z.ZodType = z
  .object({
    providers: z.array(z.lazy(() => marshalProviderInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    providers: d.providers,
    next_page_token: d.nextPageToken,
  }));

export const marshalListRecipientSharePermissionsRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListRecipientsRequestSchema: z.ZodType = z
  .object({
    dataRecipientGlobalMetastoreId: z.string().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
    parentRecipientName: z.string().optional(),
  })
  .transform(d => ({
    data_recipient_global_metastore_id: d.dataRecipientGlobalMetastoreId,
    max_results: d.maxResults,
    page_token: d.pageToken,
    parent_recipient_name: d.parentRecipientName,
  }));

export const marshalListRecipientsResponseSchema: z.ZodType = z
  .object({
    recipients: z.array(z.lazy(() => marshalRecipientInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    recipients: d.recipients,
    next_page_token: d.nextPageToken,
  }));

export const marshalListShareGlobalDistributionRegionsRequestSchema: z.ZodType =
  z
    .object({
      shareName: z.string().optional(),
      pageSize: z.number().int().optional(),
      pageToken: z.string().optional(),
    })
    .transform(d => ({
      share_name: d.shareName,
      page_size: d.pageSize,
      page_token: d.pageToken,
    }));

export const marshalListShareGlobalDistributionRegionsResponseSchema: z.ZodType =
  z
    .object({
      shareGlobalDistributionRegions: z
        .array(z.lazy(() => marshalShareGlobalDistributionRegionSchema))
        .optional(),
      nextPageToken: z.string().optional(),
    })
    .transform(d => ({
      share_global_distribution_regions: d.shareGlobalDistributionRegions,
      next_page_token: d.nextPageToken,
    }));

export const marshalListSharePermissionsRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListSharesRequestSchema: z.ZodType = z
  .object({
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListSharesResponseSchema: z.ZodType = z
  .object({
    shares: z.array(z.lazy(() => marshalShareInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    shares: d.shares,
    next_page_token: d.nextPageToken,
  }));

export const marshalNotebookFileSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    share: z.string().optional(),
    shareId: z.string().optional(),
    id: z.string().optional(),
    comment: z.string().optional(),
    tags: z.array(z.lazy(() => marshalTagKeyValueSchema)).optional(),
  })
  .transform(d => ({
    name: d.name,
    share: d.share,
    share_id: d.shareId,
    id: d.id,
    comment: d.comment,
    tags: d.tags,
  }));

export const marshalOidcFederationPolicySchema: z.ZodType = z
  .object({
    issuer: z.string().optional(),
    subjectClaim: z.string().optional(),
    subject: z.string().optional(),
    audiences: z.array(z.string()).optional(),
  })
  .transform(d => ({
    issuer: d.issuer,
    subject_claim: d.subjectClaim,
    subject: d.subject,
    audiences: d.audiences,
  }));

export const marshalPartitionSpecificationSchema: z.ZodType = z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPartitionSpecification_PartitionSchema: z.ZodType = z
  .object({
    values: z
      .array(
        z.lazy(
          () => marshalPartitionSpecification_Partition_PartitionValueSchema
        )
      )
      .optional(),
  })
  .transform(d => ({
    values: d.values,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPartitionSpecification_Partition_PartitionValueSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
      value: z.string().optional(),
      recipientPropertyKey: z.string().optional(),
      op: z.string().optional(),
    })
    .transform(d => ({
      name: d.name,
      value: d.value,
      recipient_property_key: d.recipientPropertyKey,
      op: d.op,
    }));

export const marshalPermissionsChangeSchema: z.ZodType = z
  .object({
    principal: z.string().optional(),
    add: z.array(z.string()).optional(),
    remove: z.array(z.string()).optional(),
  })
  .transform(d => ({
    principal: d.principal,
    add: d.add,
    remove: d.remove,
  }));

export const marshalPrivilegeAssignmentSchema: z.ZodType = z
  .object({
    principal: z.string().optional(),
    privileges: z.array(z.string()).optional(),
  })
  .transform(d => ({
    principal: d.principal,
    privileges: d.privileges,
  }));

export const marshalPropertiesKvPairsSchema: z.ZodType = z
  .object({
    properties: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    properties: d.properties,
  }));

export const marshalProviderInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    authenticationType: z.string().optional(),
    recipientProfileStr: z.string().optional(),
    comment: z.string().optional(),
    owner: z.string().optional(),
    recipientProfile: z.lazy(() => marshalRecipientProfileSchema).optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    cloud: z.string().optional(),
    region: z.string().optional(),
    metastoreId: z.string().optional(),
    dataProviderGlobalMetastoreId: z.string().optional(),
    effectiveSecureConnectEnablement: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    authentication_type: d.authenticationType,
    recipient_profile_str: d.recipientProfileStr,
    comment: d.comment,
    owner: d.owner,
    recipient_profile: d.recipientProfile,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    cloud: d.cloud,
    region: d.region,
    metastore_id: d.metastoreId,
    data_provider_global_metastore_id: d.dataProviderGlobalMetastoreId,
    effective_secure_connect_enablement: d.effectiveSecureConnectEnablement,
  }));

export const marshalProviderShareSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalProviderShareAssetGlobalDistributionStatusSchema: z.ZodType =
  z
    .object({
      sharedAs: z.string().optional(),
      lastReplicatedTime: z
        .any()
        .transform((d: Temporal.Instant) => timestampToWire(d))
        .optional(),
      dataObjectType: z.string().optional(),
      state: z.string().optional(),
    })
    .transform(d => ({
      shared_as: d.sharedAs,
      last_replicated_time: d.lastReplicatedTime,
      data_object_type: d.dataObjectType,
      state: d.state,
    }));

export const marshalRecipientInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    authenticationType: z.string().optional(),
    sharingCode: z.string().optional(),
    dataRecipientGlobalMetastoreId: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    ipAccessList: z.lazy(() => marshalIpAccessListSchema).optional(),
    propertiesKvpairs: z.lazy(() => marshalPropertiesKvPairsSchema).optional(),
    expirationTime: z.bigint().optional(),
    activationUrl: z.string().optional(),
    activated: z.boolean().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    tokens: z.array(z.lazy(() => marshalRecipientTokenInfoSchema)).optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    cloud: z.string().optional(),
    region: z.string().optional(),
    metastoreId: z.string().optional(),
    id: z.string().optional(),
    secureConnectEnablement: z.string().optional(),
    email: z.string().optional(),
    allowedAcceptanceTypes: z.array(z.string()).optional(),
    allowedDataRecipientGlobalMetastoreIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    authentication_type: d.authenticationType,
    sharing_code: d.sharingCode,
    data_recipient_global_metastore_id: d.dataRecipientGlobalMetastoreId,
    owner: d.owner,
    comment: d.comment,
    ip_access_list: d.ipAccessList,
    properties_kvpairs: d.propertiesKvpairs,
    expiration_time: d.expirationTime,
    activation_url: d.activationUrl,
    activated: d.activated,
    created_at: d.createdAt,
    created_by: d.createdBy,
    tokens: d.tokens,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    cloud: d.cloud,
    region: d.region,
    metastore_id: d.metastoreId,
    id: d.id,
    secure_connect_enablement: d.secureConnectEnablement,
    email: d.email,
    allowed_acceptance_types: d.allowedAcceptanceTypes,
    allowed_data_recipient_global_metastore_ids:
      d.allowedDataRecipientGlobalMetastoreIds,
  }));

export const marshalRecipientProfileSchema: z.ZodType = z
  .object({
    shareCredentialsVersion: z.number().int().optional(),
    endpoint: z.string().optional(),
    bearerToken: z.string().optional(),
  })
  .transform(d => ({
    share_credentials_version: d.shareCredentialsVersion,
    endpoint: d.endpoint,
    bearer_token: d.bearerToken,
  }));

export const marshalRecipientTokenInfoSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    activationUrl: z.string().optional(),
    expirationTime: z.bigint().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    created_at: d.createdAt,
    created_by: d.createdBy,
    activation_url: d.activationUrl,
    expiration_time: d.expirationTime,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
  }));

export const marshalRefreshShareGlobalDistributionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalRefreshShareGlobalDistributionResponseSchema: z.ZodType = z
  .object({
    accepted: z.boolean().optional(),
  })
  .transform(d => ({
    accepted: d.accepted,
  }));

export const marshalRegisteredModelAliasSchema: z.ZodType = z
  .object({
    aliasName: z.string().optional(),
    versionNum: z.bigint().optional(),
  })
  .transform(d => ({
    alias_name: d.aliasName,
    version_num: d.versionNum,
  }));

export const marshalRetrieveTokenRequestSchema: z.ZodType = z
  .object({
    activationUrl: z.string().optional(),
  })
  .transform(d => ({
    activation_url: d.activationUrl,
  }));

export const marshalRetrieveTokenResponseSchema: z.ZodType = z
  .object({
    shareCredentialsVersion: z.number().int().optional(),
    bearerToken: z.string().optional(),
    endpoint: z.string().optional(),
    expirationTime: z.string().optional(),
  })
  .transform(d => ({
    shareCredentialsVersion: d.shareCredentialsVersion,
    bearerToken: d.bearerToken,
    endpoint: d.endpoint,
    expirationTime: d.expirationTime,
  }));

export const marshalRotateRecipientTokenRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    existingTokenExpireInSeconds: z.bigint().optional(),
  })
  .transform(d => ({
    name: d.name,
    existing_token_expire_in_seconds: d.existingTokenExpireInSeconds,
  }));

export const marshalSecureConnectEnablementSchema: z.ZodType = z.object({});

export const marshalShareSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    id: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    id: d.id,
  }));

export const marshalShareGlobalDistributionRegionSchema: z.ZodType = z
  .object({
    cloud: z.string().optional(),
    region: z.string().optional(),
  })
  .transform(d => ({
    cloud: d.cloud,
    region: d.region,
  }));

export const marshalShareInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageRoot: z.string().optional(),
    objects: z.array(z.lazy(() => marshalSharedDataObjectSchema)).optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    storageLocation: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    owner: d.owner,
    comment: d.comment,
    storage_root: d.storageRoot,
    objects: d.objects,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    storage_location: d.storageLocation,
  }));

export const marshalShareToPrivilegeAssignmentSchema: z.ZodType = z
  .object({
    shareName: z.string().optional(),
    privilegeAssignments: z
      .array(z.lazy(() => marshalPrivilegeAssignmentSchema))
      .optional(),
  })
  .transform(d => ({
    share_name: d.shareName,
    privilege_assignments: d.privilegeAssignments,
  }));

export const marshalSharedDataObjectSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    dataObjectType: z.string().optional(),
    addedAt: z.bigint().optional(),
    addedBy: z.string().optional(),
    comment: z.string().optional(),
    sharedAs: z.string().optional(),
    cdfEnabled: z.boolean().optional(),
    historyDataSharingStatus: z.string().optional(),
    startVersion: z.bigint().optional(),
    status: z.string().optional(),
    content: z.string().optional(),
    stringSharedAs: z.string().optional(),
    partitions: z
      .array(z.lazy(() => marshalPartitionSpecification_PartitionSchema))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    data_object_type: d.dataObjectType,
    added_at: d.addedAt,
    added_by: d.addedBy,
    comment: d.comment,
    shared_as: d.sharedAs,
    cdf_enabled: d.cdfEnabled,
    history_data_sharing_status: d.historyDataSharingStatus,
    start_version: d.startVersion,
    status: d.status,
    content: d.content,
    string_shared_as: d.stringSharedAs,
    partitions: d.partitions,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSharedDataObject_HistoryDataSharingStatusSchema: z.ZodType =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSharedDataObject_StatusSchema: z.ZodType = z.object({});

export const marshalSkillSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    id: z.string().optional(),
    schema: z.string().optional(),
    share: z.string().optional(),
    shareId: z.string().optional(),
    comment: z.string().optional(),
    description: z.string().optional(),
    bundleName: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    id: d.id,
    schema: d.schema,
    share: d.share,
    share_id: d.shareId,
    comment: d.comment,
    description: d.description,
    bundle_name: d.bundleName,
  }));

export const marshalTableSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    schema: z.string().optional(),
    share: z.string().optional(),
    shareId: z.string().optional(),
    id: z.string().optional(),
    comment: z.string().optional(),
    tags: z.array(z.lazy(() => marshalTagKeyValueSchema)).optional(),
    materializedTableName: z.string().optional(),
    materializationNamespace: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    schema: d.schema,
    share: d.share,
    share_id: d.shareId,
    id: d.id,
    comment: d.comment,
    tags: d.tags,
    materialized_table_name: d.materializedTableName,
    materialization_namespace: d.materializationNamespace,
  }));

export const marshalTableDependencySchema: z.ZodType = z
  .object({
    schemaName: z.string().optional(),
    tableName: z.string().optional(),
  })
  .transform(d => ({
    schema_name: d.schemaName,
    table_name: d.tableName,
  }));

export const marshalTagKeyValueSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalUpdateProviderRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    newName: z.string().optional(),
    name: z.string().optional(),
    authenticationType: z.string().optional(),
    recipientProfileStr: z.string().optional(),
    comment: z.string().optional(),
    owner: z.string().optional(),
    recipientProfile: z.lazy(() => marshalRecipientProfileSchema).optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    cloud: z.string().optional(),
    region: z.string().optional(),
    metastoreId: z.string().optional(),
    dataProviderGlobalMetastoreId: z.string().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    new_name: d.newName,
    name: d.name,
    authentication_type: d.authenticationType,
    recipient_profile_str: d.recipientProfileStr,
    comment: d.comment,
    owner: d.owner,
    recipient_profile: d.recipientProfile,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    cloud: d.cloud,
    region: d.region,
    metastore_id: d.metastoreId,
    data_provider_global_metastore_id: d.dataProviderGlobalMetastoreId,
  }));

export const marshalUpdateRecipientRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    newName: z.string().optional(),
    name: z.string().optional(),
    authenticationType: z.string().optional(),
    sharingCode: z.string().optional(),
    dataRecipientGlobalMetastoreId: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    ipAccessList: z.lazy(() => marshalIpAccessListSchema).optional(),
    propertiesKvpairs: z.lazy(() => marshalPropertiesKvPairsSchema).optional(),
    expirationTime: z.bigint().optional(),
    activationUrl: z.string().optional(),
    activated: z.boolean().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    tokens: z.array(z.lazy(() => marshalRecipientTokenInfoSchema)).optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    cloud: z.string().optional(),
    region: z.string().optional(),
    metastoreId: z.string().optional(),
    id: z.string().optional(),
    secureConnectEnablement: z.string().optional(),
    email: z.string().optional(),
    allowedAcceptanceTypes: z.array(z.string()).optional(),
    allowedDataRecipientGlobalMetastoreIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    new_name: d.newName,
    name: d.name,
    authentication_type: d.authenticationType,
    sharing_code: d.sharingCode,
    data_recipient_global_metastore_id: d.dataRecipientGlobalMetastoreId,
    owner: d.owner,
    comment: d.comment,
    ip_access_list: d.ipAccessList,
    properties_kvpairs: d.propertiesKvpairs,
    expiration_time: d.expirationTime,
    activation_url: d.activationUrl,
    activated: d.activated,
    created_at: d.createdAt,
    created_by: d.createdBy,
    tokens: d.tokens,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    cloud: d.cloud,
    region: d.region,
    metastore_id: d.metastoreId,
    id: d.id,
    secure_connect_enablement: d.secureConnectEnablement,
    email: d.email,
    allowed_acceptance_types: d.allowedAcceptanceTypes,
    allowed_data_recipient_global_metastore_ids:
      d.allowedDataRecipientGlobalMetastoreIds,
  }));

export const marshalUpdateSharePermissionsRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    omitPermissionsList: z.boolean().optional(),
    changes: z.array(z.lazy(() => marshalPermissionsChangeSchema)).optional(),
  })
  .transform(d => ({
    name: d.name,
    omit_permissions_list: d.omitPermissionsList,
    changes: d.changes,
  }));

export const marshalUpdateSharePermissionsResponseSchema: z.ZodType = z
  .object({
    privilegeAssignments: z
      .array(z.lazy(() => marshalPrivilegeAssignmentSchema))
      .optional(),
  })
  .transform(d => ({
    privilege_assignments: d.privilegeAssignments,
  }));

export const marshalUpdateShareRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    newName: z.string().optional(),
    updates: z
      .array(
        z.lazy(() => marshalUpdateShareRequest_SharedDataObjectUpdateSchema)
      )
      .optional(),
    name: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageRoot: z.string().optional(),
    objects: z.array(z.lazy(() => marshalSharedDataObjectSchema)).optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    storageLocation: z.string().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    new_name: d.newName,
    updates: d.updates,
    name: d.name,
    owner: d.owner,
    comment: d.comment,
    storage_root: d.storageRoot,
    objects: d.objects,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    storage_location: d.storageLocation,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalUpdateShareRequest_SharedDataObjectUpdateSchema: z.ZodType =
  z
    .object({
      action: z.string().optional(),
      dataObject: z.lazy(() => marshalSharedDataObjectSchema).optional(),
    })
    .transform(d => ({
      action: d.action,
      data_object: d.dataObject,
    }));

export const marshalVolumeSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    id: z.string().optional(),
    schema: z.string().optional(),
    share: z.string().optional(),
    shareId: z.string().optional(),
    comment: z.string().optional(),
    tags: z.array(z.lazy(() => marshalTagKeyValueSchema)).optional(),
  })
  .transform(d => ({
    name: d.name,
    id: d.id,
    schema: d.schema,
    share: d.share,
    share_id: d.shareId,
    comment: d.comment,
    tags: d.tags,
  }));

// Writes a timestamp in its ProtoJSON form: in UTC, with 0, 3, 6, or 9 fractional digits.
// Throws a RangeError on a timestamp before 0001-01-01 or after 9999-12-31, which a
// ProtoJSON timestamp cannot hold.
function timestampToWire(t: Temporal.Instant): string {
  const nanos = t.epochNanoseconds;
  if (nanos < -62_135_596_800_000_000_000n) {
    throw new RangeError(
      `Timestamp ${t.toString()} is before 0001-01-01, the earliest that a JSON timestamp holds`
    );
  }
  if (nanos >= 253_402_300_800_000_000_000n) {
    throw new RangeError(
      `Timestamp ${t.toString()} is after 9999-12-31, the latest that a JSON timestamp holds`
    );
  }
  return t.toString({
    fractionalSecondDigits:
      nanos % 1_000_000_000n === 0n
        ? 0
        : nanos % 1_000_000n === 0n
          ? 3
          : nanos % 1_000n === 0n
            ? 6
            : 9,
  });
}

/** Converts AssetGlobalDistributionStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AssetGlobalDistributionStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: AssetGlobalDistributionStatus): string =>
    jsonBigint.stringify(
      marshalAssetGlobalDistributionStatusSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AssetGlobalDistributionStatus =>
    unmarshalAssetGlobalDistributionStatusSchema.parse(parseJson(json)),
};

/** Converts CreateFederationPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateFederationPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateFederationPolicyRequest): string =>
    jsonBigint.stringify(
      marshalCreateFederationPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateFederationPolicyRequest =>
    unmarshalCreateFederationPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts CreateProviderRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateProviderRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateProviderRequest): string =>
    jsonBigint.stringify(marshalCreateProviderRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateProviderRequest =>
    unmarshalCreateProviderRequestSchema.parse(parseJson(json)),
};

/** Converts CreateRecipientRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRecipientRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRecipientRequest): string =>
    jsonBigint.stringify(marshalCreateRecipientRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRecipientRequest =>
    unmarshalCreateRecipientRequestSchema.parse(parseJson(json)),
};

/** Converts CreateShareRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateShareRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateShareRequest): string =>
    jsonBigint.stringify(marshalCreateShareRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateShareRequest =>
    unmarshalCreateShareRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteFederationPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteFederationPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteFederationPolicyRequest): string =>
    jsonBigint.stringify(
      marshalDeleteFederationPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteFederationPolicyRequest =>
    unmarshalDeleteFederationPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteProviderRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteProviderRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteProviderRequest): string =>
    jsonBigint.stringify(marshalDeleteProviderRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteProviderRequest =>
    unmarshalDeleteProviderRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteProviderResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteProviderResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteProviderResponse): string =>
    jsonBigint.stringify(marshalDeleteProviderResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteProviderResponse =>
    unmarshalDeleteProviderResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteRecipientRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRecipientRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRecipientRequest): string =>
    jsonBigint.stringify(marshalDeleteRecipientRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRecipientRequest =>
    unmarshalDeleteRecipientRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteRecipientResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRecipientResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRecipientResponse): string =>
    jsonBigint.stringify(marshalDeleteRecipientResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRecipientResponse =>
    unmarshalDeleteRecipientResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteShareRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteShareRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteShareRequest): string =>
    jsonBigint.stringify(marshalDeleteShareRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteShareRequest =>
    unmarshalDeleteShareRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteShareResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteShareResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteShareResponse): string =>
    jsonBigint.stringify(marshalDeleteShareResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteShareResponse =>
    unmarshalDeleteShareResponseSchema.parse(parseJson(json)),
};

/** Converts Dependency messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Dependency = {
  /** Returns the JSON of the message. */
  toJson: (message: Dependency): string =>
    jsonBigint.stringify(marshalDependencySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Dependency =>
    unmarshalDependencySchema.parse(parseJson(json)),
};

/** Converts DependencyList messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DependencyList = {
  /** Returns the JSON of the message. */
  toJson: (message: DependencyList): string =>
    jsonBigint.stringify(marshalDependencyListSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DependencyList =>
    unmarshalDependencyListSchema.parse(parseJson(json)),
};

/** Converts EffectiveSecureConnectEnablement messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EffectiveSecureConnectEnablement = {
  /** Returns the JSON of the message. */
  toJson: (message: EffectiveSecureConnectEnablement): string =>
    jsonBigint.stringify(
      marshalEffectiveSecureConnectEnablementSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EffectiveSecureConnectEnablement =>
    unmarshalEffectiveSecureConnectEnablementSchema.parse(parseJson(json)),
};

/** Converts FederationPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FederationPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: FederationPolicy): string =>
    jsonBigint.stringify(marshalFederationPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FederationPolicy =>
    unmarshalFederationPolicySchema.parse(parseJson(json)),
};

/** Converts Function messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Function = {
  /** Returns the JSON of the message. */
  toJson: (message: Function): string =>
    jsonBigint.stringify(marshalFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Function =>
    unmarshalFunctionSchema.parse(parseJson(json)),
};

/** Converts FunctionDependency messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FunctionDependency = {
  /** Returns the JSON of the message. */
  toJson: (message: FunctionDependency): string =>
    jsonBigint.stringify(marshalFunctionDependencySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FunctionDependency =>
    unmarshalFunctionDependencySchema.parse(parseJson(json)),
};

/** Converts FunctionParameterInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FunctionParameterInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: FunctionParameterInfo): string =>
    jsonBigint.stringify(marshalFunctionParameterInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FunctionParameterInfo =>
    unmarshalFunctionParameterInfoSchema.parse(parseJson(json)),
};

/** Converts FunctionParameterInfos messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FunctionParameterInfos = {
  /** Returns the JSON of the message. */
  toJson: (message: FunctionParameterInfos): string =>
    jsonBigint.stringify(marshalFunctionParameterInfosSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FunctionParameterInfos =>
    unmarshalFunctionParameterInfosSchema.parse(parseJson(json)),
};

/** Converts GetActivationUrlInfoRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetActivationUrlInfoRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetActivationUrlInfoRequest): string =>
    jsonBigint.stringify(
      marshalGetActivationUrlInfoRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetActivationUrlInfoRequest =>
    unmarshalGetActivationUrlInfoRequestSchema.parse(parseJson(json)),
};

/** Converts GetActivationUrlInfoResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetActivationUrlInfoResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetActivationUrlInfoResponse): string =>
    jsonBigint.stringify(
      marshalGetActivationUrlInfoResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetActivationUrlInfoResponse =>
    unmarshalGetActivationUrlInfoResponseSchema.parse(parseJson(json)),
};

/** Converts GetFederationPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetFederationPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetFederationPolicyRequest): string =>
    jsonBigint.stringify(
      marshalGetFederationPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetFederationPolicyRequest =>
    unmarshalGetFederationPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts GetProviderRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetProviderRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetProviderRequest): string =>
    jsonBigint.stringify(marshalGetProviderRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetProviderRequest =>
    unmarshalGetProviderRequestSchema.parse(parseJson(json)),
};

/** Converts GetRecipientRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRecipientRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRecipientRequest): string =>
    jsonBigint.stringify(marshalGetRecipientRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRecipientRequest =>
    unmarshalGetRecipientRequestSchema.parse(parseJson(json)),
};

/** Converts GetRecipientSharePermissionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRecipientSharePermissionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRecipientSharePermissionsResponse): string =>
    jsonBigint.stringify(
      marshalGetRecipientSharePermissionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRecipientSharePermissionsResponse =>
    unmarshalGetRecipientSharePermissionsResponseSchema.parse(parseJson(json)),
};

/** Converts GetSharePermissionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSharePermissionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSharePermissionsResponse): string =>
    jsonBigint.stringify(
      marshalGetSharePermissionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSharePermissionsResponse =>
    unmarshalGetSharePermissionsResponseSchema.parse(parseJson(json)),
};

/** Converts GetShareRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetShareRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetShareRequest): string =>
    jsonBigint.stringify(marshalGetShareRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetShareRequest =>
    unmarshalGetShareRequestSchema.parse(parseJson(json)),
};

/** Converts IpAccessList messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IpAccessList = {
  /** Returns the JSON of the message. */
  toJson: (message: IpAccessList): string =>
    jsonBigint.stringify(marshalIpAccessListSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IpAccessList =>
    unmarshalIpAccessListSchema.parse(parseJson(json)),
};

/** Converts ListAssetGlobalDistributionStatusesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAssetGlobalDistributionStatusesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAssetGlobalDistributionStatusesRequest): string =>
    jsonBigint.stringify(
      marshalListAssetGlobalDistributionStatusesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAssetGlobalDistributionStatusesRequest =>
    unmarshalListAssetGlobalDistributionStatusesRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListAssetGlobalDistributionStatusesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAssetGlobalDistributionStatusesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAssetGlobalDistributionStatusesResponse): string =>
    jsonBigint.stringify(
      marshalListAssetGlobalDistributionStatusesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAssetGlobalDistributionStatusesResponse =>
    unmarshalListAssetGlobalDistributionStatusesResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListFederationPoliciesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListFederationPoliciesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListFederationPoliciesRequest): string =>
    jsonBigint.stringify(
      marshalListFederationPoliciesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListFederationPoliciesRequest =>
    unmarshalListFederationPoliciesRequestSchema.parse(parseJson(json)),
};

/** Converts ListFederationPoliciesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListFederationPoliciesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListFederationPoliciesResponse): string =>
    jsonBigint.stringify(
      marshalListFederationPoliciesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListFederationPoliciesResponse =>
    unmarshalListFederationPoliciesResponseSchema.parse(parseJson(json)),
};

/** Converts ListProviderShareAssetGlobalDistributionStatusesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProviderShareAssetGlobalDistributionStatusesRequest = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ListProviderShareAssetGlobalDistributionStatusesRequest
  ): string =>
    jsonBigint.stringify(
      marshalListProviderShareAssetGlobalDistributionStatusesRequestSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ListProviderShareAssetGlobalDistributionStatusesRequest =>
    unmarshalListProviderShareAssetGlobalDistributionStatusesRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListProviderShareAssetGlobalDistributionStatusesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProviderShareAssetGlobalDistributionStatusesResponse = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ListProviderShareAssetGlobalDistributionStatusesResponse
  ): string =>
    jsonBigint.stringify(
      marshalListProviderShareAssetGlobalDistributionStatusesResponseSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ListProviderShareAssetGlobalDistributionStatusesResponse =>
    unmarshalListProviderShareAssetGlobalDistributionStatusesResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListProviderShareAssetsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProviderShareAssetsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListProviderShareAssetsRequest): string =>
    jsonBigint.stringify(
      marshalListProviderShareAssetsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListProviderShareAssetsRequest =>
    unmarshalListProviderShareAssetsRequestSchema.parse(parseJson(json)),
};

/** Converts ListProviderShareAssetsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProviderShareAssetsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListProviderShareAssetsResponse): string =>
    jsonBigint.stringify(
      marshalListProviderShareAssetsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListProviderShareAssetsResponse =>
    unmarshalListProviderShareAssetsResponseSchema.parse(parseJson(json)),
};

/** Converts ListProviderSharesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProviderSharesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListProviderSharesRequest): string =>
    jsonBigint.stringify(marshalListProviderSharesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListProviderSharesRequest =>
    unmarshalListProviderSharesRequestSchema.parse(parseJson(json)),
};

/** Converts ListProviderSharesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProviderSharesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListProviderSharesResponse): string =>
    jsonBigint.stringify(
      marshalListProviderSharesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListProviderSharesResponse =>
    unmarshalListProviderSharesResponseSchema.parse(parseJson(json)),
};

/** Converts ListProvidersRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProvidersRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListProvidersRequest): string =>
    jsonBigint.stringify(marshalListProvidersRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListProvidersRequest =>
    unmarshalListProvidersRequestSchema.parse(parseJson(json)),
};

/** Converts ListProvidersResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProvidersResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListProvidersResponse): string =>
    jsonBigint.stringify(marshalListProvidersResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListProvidersResponse =>
    unmarshalListProvidersResponseSchema.parse(parseJson(json)),
};

/** Converts ListRecipientSharePermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRecipientSharePermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRecipientSharePermissionsRequest): string =>
    jsonBigint.stringify(
      marshalListRecipientSharePermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRecipientSharePermissionsRequest =>
    unmarshalListRecipientSharePermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListRecipientsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRecipientsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRecipientsRequest): string =>
    jsonBigint.stringify(marshalListRecipientsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRecipientsRequest =>
    unmarshalListRecipientsRequestSchema.parse(parseJson(json)),
};

/** Converts ListRecipientsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRecipientsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRecipientsResponse): string =>
    jsonBigint.stringify(marshalListRecipientsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRecipientsResponse =>
    unmarshalListRecipientsResponseSchema.parse(parseJson(json)),
};

/** Converts ListShareGlobalDistributionRegionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListShareGlobalDistributionRegionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListShareGlobalDistributionRegionsRequest): string =>
    jsonBigint.stringify(
      marshalListShareGlobalDistributionRegionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListShareGlobalDistributionRegionsRequest =>
    unmarshalListShareGlobalDistributionRegionsRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListShareGlobalDistributionRegionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListShareGlobalDistributionRegionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListShareGlobalDistributionRegionsResponse): string =>
    jsonBigint.stringify(
      marshalListShareGlobalDistributionRegionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListShareGlobalDistributionRegionsResponse =>
    unmarshalListShareGlobalDistributionRegionsResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListSharePermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSharePermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSharePermissionsRequest): string =>
    jsonBigint.stringify(
      marshalListSharePermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSharePermissionsRequest =>
    unmarshalListSharePermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSharesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSharesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSharesRequest): string =>
    jsonBigint.stringify(marshalListSharesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSharesRequest =>
    unmarshalListSharesRequestSchema.parse(parseJson(json)),
};

/** Converts ListSharesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSharesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSharesResponse): string =>
    jsonBigint.stringify(marshalListSharesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSharesResponse =>
    unmarshalListSharesResponseSchema.parse(parseJson(json)),
};

/** Converts NotebookFile messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NotebookFile = {
  /** Returns the JSON of the message. */
  toJson: (message: NotebookFile): string =>
    jsonBigint.stringify(marshalNotebookFileSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NotebookFile =>
    unmarshalNotebookFileSchema.parse(parseJson(json)),
};

/** Converts OidcFederationPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OidcFederationPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: OidcFederationPolicy): string =>
    jsonBigint.stringify(marshalOidcFederationPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OidcFederationPolicy =>
    unmarshalOidcFederationPolicySchema.parse(parseJson(json)),
};

/** Converts PartitionSpecification messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PartitionSpecification = {
  /** Returns the JSON of the message. */
  toJson: (message: PartitionSpecification): string =>
    jsonBigint.stringify(marshalPartitionSpecificationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PartitionSpecification =>
    unmarshalPartitionSpecificationSchema.parse(parseJson(json)),
};

/** Converts PartitionSpecification_Partition messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PartitionSpecification_Partition = {
  /** Returns the JSON of the message. */
  toJson: (message: PartitionSpecification_Partition): string =>
    jsonBigint.stringify(
      marshalPartitionSpecification_PartitionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PartitionSpecification_Partition =>
    unmarshalPartitionSpecification_PartitionSchema.parse(parseJson(json)),
};

/** Converts PartitionSpecification_Partition_PartitionValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PartitionSpecification_Partition_PartitionValue = {
  /** Returns the JSON of the message. */
  toJson: (message: PartitionSpecification_Partition_PartitionValue): string =>
    jsonBigint.stringify(
      marshalPartitionSpecification_Partition_PartitionValueSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PartitionSpecification_Partition_PartitionValue =>
    unmarshalPartitionSpecification_Partition_PartitionValueSchema.parse(
      parseJson(json)
    ),
};

/** Converts PermissionsChange messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PermissionsChange = {
  /** Returns the JSON of the message. */
  toJson: (message: PermissionsChange): string =>
    jsonBigint.stringify(marshalPermissionsChangeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PermissionsChange =>
    unmarshalPermissionsChangeSchema.parse(parseJson(json)),
};

/** Converts PrivilegeAssignment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivilegeAssignment = {
  /** Returns the JSON of the message. */
  toJson: (message: PrivilegeAssignment): string =>
    jsonBigint.stringify(marshalPrivilegeAssignmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PrivilegeAssignment =>
    unmarshalPrivilegeAssignmentSchema.parse(parseJson(json)),
};

/** Converts PropertiesKvPairs messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PropertiesKvPairs = {
  /** Returns the JSON of the message. */
  toJson: (message: PropertiesKvPairs): string =>
    jsonBigint.stringify(marshalPropertiesKvPairsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PropertiesKvPairs =>
    unmarshalPropertiesKvPairsSchema.parse(parseJson(json)),
};

/** Converts ProviderInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ProviderInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ProviderInfo): string =>
    jsonBigint.stringify(marshalProviderInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ProviderInfo =>
    unmarshalProviderInfoSchema.parse(parseJson(json)),
};

/** Converts ProviderShare messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ProviderShare = {
  /** Returns the JSON of the message. */
  toJson: (message: ProviderShare): string =>
    jsonBigint.stringify(marshalProviderShareSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ProviderShare =>
    unmarshalProviderShareSchema.parse(parseJson(json)),
};

/** Converts ProviderShareAssetGlobalDistributionStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ProviderShareAssetGlobalDistributionStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: ProviderShareAssetGlobalDistributionStatus): string =>
    jsonBigint.stringify(
      marshalProviderShareAssetGlobalDistributionStatusSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ProviderShareAssetGlobalDistributionStatus =>
    unmarshalProviderShareAssetGlobalDistributionStatusSchema.parse(
      parseJson(json)
    ),
};

/** Converts RecipientInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RecipientInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: RecipientInfo): string =>
    jsonBigint.stringify(marshalRecipientInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RecipientInfo =>
    unmarshalRecipientInfoSchema.parse(parseJson(json)),
};

/** Converts RecipientProfile messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RecipientProfile = {
  /** Returns the JSON of the message. */
  toJson: (message: RecipientProfile): string =>
    jsonBigint.stringify(marshalRecipientProfileSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RecipientProfile =>
    unmarshalRecipientProfileSchema.parse(parseJson(json)),
};

/** Converts RecipientTokenInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RecipientTokenInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: RecipientTokenInfo): string =>
    jsonBigint.stringify(marshalRecipientTokenInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RecipientTokenInfo =>
    unmarshalRecipientTokenInfoSchema.parse(parseJson(json)),
};

/** Converts RefreshShareGlobalDistributionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RefreshShareGlobalDistributionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RefreshShareGlobalDistributionRequest): string =>
    jsonBigint.stringify(
      marshalRefreshShareGlobalDistributionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RefreshShareGlobalDistributionRequest =>
    unmarshalRefreshShareGlobalDistributionRequestSchema.parse(parseJson(json)),
};

/** Converts RefreshShareGlobalDistributionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RefreshShareGlobalDistributionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RefreshShareGlobalDistributionResponse): string =>
    jsonBigint.stringify(
      marshalRefreshShareGlobalDistributionResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RefreshShareGlobalDistributionResponse =>
    unmarshalRefreshShareGlobalDistributionResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts RegisteredModelAlias messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RegisteredModelAlias = {
  /** Returns the JSON of the message. */
  toJson: (message: RegisteredModelAlias): string =>
    jsonBigint.stringify(marshalRegisteredModelAliasSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RegisteredModelAlias =>
    unmarshalRegisteredModelAliasSchema.parse(parseJson(json)),
};

/** Converts RetrieveTokenRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RetrieveTokenRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RetrieveTokenRequest): string =>
    jsonBigint.stringify(marshalRetrieveTokenRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RetrieveTokenRequest =>
    unmarshalRetrieveTokenRequestSchema.parse(parseJson(json)),
};

/** Converts RetrieveTokenResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RetrieveTokenResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RetrieveTokenResponse): string =>
    jsonBigint.stringify(marshalRetrieveTokenResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RetrieveTokenResponse =>
    unmarshalRetrieveTokenResponseSchema.parse(parseJson(json)),
};

/** Converts RotateRecipientTokenRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RotateRecipientTokenRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RotateRecipientTokenRequest): string =>
    jsonBigint.stringify(
      marshalRotateRecipientTokenRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RotateRecipientTokenRequest =>
    unmarshalRotateRecipientTokenRequestSchema.parse(parseJson(json)),
};

/** Converts SecureConnectEnablement messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SecureConnectEnablement = {
  /** Returns the JSON of the message. */
  toJson: (message: SecureConnectEnablement): string =>
    jsonBigint.stringify(marshalSecureConnectEnablementSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SecureConnectEnablement =>
    unmarshalSecureConnectEnablementSchema.parse(parseJson(json)),
};

/** Converts Share messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Share = {
  /** Returns the JSON of the message. */
  toJson: (message: Share): string =>
    jsonBigint.stringify(marshalShareSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Share =>
    unmarshalShareSchema.parse(parseJson(json)),
};

/** Converts ShareGlobalDistributionRegion messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ShareGlobalDistributionRegion = {
  /** Returns the JSON of the message. */
  toJson: (message: ShareGlobalDistributionRegion): string =>
    jsonBigint.stringify(
      marshalShareGlobalDistributionRegionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ShareGlobalDistributionRegion =>
    unmarshalShareGlobalDistributionRegionSchema.parse(parseJson(json)),
};

/** Converts ShareInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ShareInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ShareInfo): string =>
    jsonBigint.stringify(marshalShareInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ShareInfo =>
    unmarshalShareInfoSchema.parse(parseJson(json)),
};

/** Converts ShareToPrivilegeAssignment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ShareToPrivilegeAssignment = {
  /** Returns the JSON of the message. */
  toJson: (message: ShareToPrivilegeAssignment): string =>
    jsonBigint.stringify(
      marshalShareToPrivilegeAssignmentSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ShareToPrivilegeAssignment =>
    unmarshalShareToPrivilegeAssignmentSchema.parse(parseJson(json)),
};

/** Converts SharedDataObject messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SharedDataObject = {
  /** Returns the JSON of the message. */
  toJson: (message: SharedDataObject): string =>
    jsonBigint.stringify(marshalSharedDataObjectSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SharedDataObject =>
    unmarshalSharedDataObjectSchema.parse(parseJson(json)),
};

/** Converts SharedDataObject_HistoryDataSharingStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SharedDataObject_HistoryDataSharingStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: SharedDataObject_HistoryDataSharingStatus): string =>
    jsonBigint.stringify(
      marshalSharedDataObject_HistoryDataSharingStatusSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SharedDataObject_HistoryDataSharingStatus =>
    unmarshalSharedDataObject_HistoryDataSharingStatusSchema.parse(
      parseJson(json)
    ),
};

/** Converts SharedDataObject_Status messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SharedDataObject_Status = {
  /** Returns the JSON of the message. */
  toJson: (message: SharedDataObject_Status): string =>
    jsonBigint.stringify(marshalSharedDataObject_StatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SharedDataObject_Status =>
    unmarshalSharedDataObject_StatusSchema.parse(parseJson(json)),
};

/** Converts Skill messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Skill = {
  /** Returns the JSON of the message. */
  toJson: (message: Skill): string =>
    jsonBigint.stringify(marshalSkillSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Skill =>
    unmarshalSkillSchema.parse(parseJson(json)),
};

/** Converts Table messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Table = {
  /** Returns the JSON of the message. */
  toJson: (message: Table): string =>
    jsonBigint.stringify(marshalTableSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Table =>
    unmarshalTableSchema.parse(parseJson(json)),
};

/** Converts TableDependency messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TableDependency = {
  /** Returns the JSON of the message. */
  toJson: (message: TableDependency): string =>
    jsonBigint.stringify(marshalTableDependencySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TableDependency =>
    unmarshalTableDependencySchema.parse(parseJson(json)),
};

/** Converts TagKeyValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TagKeyValue = {
  /** Returns the JSON of the message. */
  toJson: (message: TagKeyValue): string =>
    jsonBigint.stringify(marshalTagKeyValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TagKeyValue =>
    unmarshalTagKeyValueSchema.parse(parseJson(json)),
};

/** Converts UpdateProviderRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateProviderRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateProviderRequest): string =>
    jsonBigint.stringify(marshalUpdateProviderRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateProviderRequest =>
    unmarshalUpdateProviderRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateRecipientRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRecipientRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRecipientRequest): string =>
    jsonBigint.stringify(marshalUpdateRecipientRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRecipientRequest =>
    unmarshalUpdateRecipientRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateSharePermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSharePermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSharePermissionsRequest): string =>
    jsonBigint.stringify(
      marshalUpdateSharePermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSharePermissionsRequest =>
    unmarshalUpdateSharePermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateSharePermissionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSharePermissionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSharePermissionsResponse): string =>
    jsonBigint.stringify(
      marshalUpdateSharePermissionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSharePermissionsResponse =>
    unmarshalUpdateSharePermissionsResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateShareRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateShareRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateShareRequest): string =>
    jsonBigint.stringify(marshalUpdateShareRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateShareRequest =>
    unmarshalUpdateShareRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateShareRequest_SharedDataObjectUpdate messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateShareRequest_SharedDataObjectUpdate = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateShareRequest_SharedDataObjectUpdate): string =>
    jsonBigint.stringify(
      marshalUpdateShareRequest_SharedDataObjectUpdateSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateShareRequest_SharedDataObjectUpdate =>
    unmarshalUpdateShareRequest_SharedDataObjectUpdateSchema.parse(
      parseJson(json)
    ),
};

/** Converts Volume messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Volume = {
  /** Returns the JSON of the message. */
  toJson: (message: Volume): string =>
    jsonBigint.stringify(marshalVolumeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Volume =>
    unmarshalVolumeSchema.parse(parseJson(json)),
};
