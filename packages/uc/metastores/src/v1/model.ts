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
export const CleanRoomSecureConnectEnablement_Enum = {
  /** Unspecified; defaults to disabled. */
  ENUM_UNSPECIFIED: 'ENUM_UNSPECIFIED',
  /** Clean room recipients do not get SecureConnect from the metastore setting. */
  DISABLED: 'DISABLED',
  /**
   * Clean room recipients on the metastore use SecureConnect, subject to share-level settings.
   * Applies to existing clean rooms.
   */
  ENABLED: 'ENABLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoomSecureConnectEnablement_Enum =
  | (typeof CleanRoomSecureConnectEnablement_Enum)[keyof typeof CleanRoomSecureConnectEnablement_Enum]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DeltaSharingScope_Enum = {
  /**
   * Internal Delta Sharing enabled on metastore.
   * This applies to Databricks-managed authentication where both provider and recipient are
   * under the same account.
   */
  INTERNAL: 'INTERNAL',
  /**
   * Internal and External Delta Sharing enabled on metastore.
   * This allows all flavors of Delta Sharing.
   */
  INTERNAL_AND_EXTERNAL: 'INTERNAL_AND_EXTERNAL',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type DeltaSharingScope_Enum =
  | (typeof DeltaSharingScope_Enum)[keyof typeof DeltaSharingScope_Enum]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DeltaSharingSecureConnectEnablement_Enum = {
  /** Unspecified; defaults to per-recipient enablement. */
  ENUM_UNSPECIFIED: 'ENUM_UNSPECIFIED',
  /**
   * SecureConnect is set on each recipient individually. New recipients are not enabled unless
   * the create request enables them.
   */
  PER_RECIPIENT_ENABLEMENT: 'PER_RECIPIENT_ENABLEMENT',
  /**
   * New recipients, except clean room recipients, have SecureConnect enabled unless the create
   * request sets `secure_connect_enablement`. Existing recipients are unchanged.
   */
  NEW_RECIPIENTS_ENABLED: 'NEW_RECIPIENTS_ENABLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type DeltaSharingSecureConnectEnablement_Enum =
  | (typeof DeltaSharingSecureConnectEnablement_Enum)[keyof typeof DeltaSharingSecureConnectEnablement_Enum]
  | (string & {});

/** The mapping from workspace to metastore. */
export interface AccountsCreateMetastoreAssignmentRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Workspace ID. */
  workspaceId?: bigint | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
  metastoreAssignment?: MetastoreAssignment | undefined;
}

/** The metastore assignment was successfully created. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AccountsCreateMetastoreAssignmentResponse {}

/** Properties of the new metastore. */
export interface AccountsCreateMetastoreRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  metastoreInfo?: CreateAccountsMetastore | undefined;
}

export interface AccountsCreateMetastoreResponse {
  metastoreInfo?: MetastoreInfo | undefined;
}

/** Delete a metastore assignment to a workspace */
export interface AccountsDeleteMetastoreAssignmentRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Workspace ID. */
  workspaceId?: bigint | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
}

/** The metastore assignment was successfully deleted. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AccountsDeleteMetastoreAssignmentResponse {}

/** Delete a metastore for the given account */
export interface AccountsDeleteMetastoreRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
  /** Force deletion even if the metastore is not empty. Default is false. */
  force?: boolean | undefined;
}

/** The metastore was successfully deleted. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AccountsDeleteMetastoreResponse {}

/** Retrieves the assignment of which metastore to a given workspace */
export interface AccountsGetMetastoreAssignmentRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Workspace ID. */
  workspaceId?: bigint | undefined;
}

/** The workspace metastore assignment was successfully returned. */
export interface AccountsGetMetastoreAssignmentResponse {
  metastoreAssignment?: MetastoreAssignment | undefined;
}

/** Get a metastore for a given account */
export interface AccountsGetMetastoreRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
}

/** The metastore was successfully returned. */
export interface AccountsGetMetastoreResponse {
  metastoreInfo?: MetastoreInfo | undefined;
}

/** List the metastores for an account */
export interface AccountsListMetastoresRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
}

/** Metastores were returned successfully. */
export interface AccountsListMetastoresResponse {
  /** An array of metastore information objects. */
  metastores?: MetastoreInfo[] | undefined;
}

/** Lists all workspace IDs for a given metastore */
export interface AccountsListWorkspaceIdsForMetastoreRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
}

/** The metastore assignments were successfully returned. */
export interface AccountsListWorkspaceIdsForMetastoreResponse {
  workspaceIds?: bigint[] | undefined;
}

/** The metastore assignment to update. */
export interface AccountsUpdateMetastoreAssignmentRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Workspace ID. */
  workspaceId?: bigint | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
  metastoreAssignment?: MetastoreAssignment | undefined;
}

/** The metastore assignment was successfully updated. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AccountsUpdateMetastoreAssignmentResponse {}

/** Properties of the metastore to change. */
export interface AccountsUpdateMetastoreRequest {
  /** <Databricks> account ID of any type. For non-E2 account types, get your account ID from the [Accounts Console](https://docs.databricks.com/administration-guide/account-settings/usage.html) */
  accountId?: string | undefined;
  /** Unity Catalog metastore ID */
  metastoreId?: string | undefined;
  /** Properties of the metastore to change. */
  metastoreInfo?: UpdateAccountsMetastore | undefined;
}

/** The metastore update request succeeded. */
export interface AccountsUpdateMetastoreResponse {
  metastoreInfo?: MetastoreInfo | undefined;
}

/** The enablement level of SecureConnect for Clean Room collaborators on a metastore. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CleanRoomSecureConnectEnablement {}

export interface CreateAccountsMetastore {
  /** The user-specified name of the metastore. */
  name?: string | undefined;
  /** The storage root URL for metastore */
  storageRoot?: string | undefined;
  /** Unique identifier of the metastore's (Default) Data Access Configuration. */
  defaultDataAccessConfigId?: string | undefined;
  /** UUID of storage credential to access the metastore storage_root. */
  storageRootCredentialId?: string | undefined;
  /** The scope of Delta Sharing enabled for the metastore. */
  deltaSharingScope?: DeltaSharingScope_Enum | undefined;
  /** The lifetime of delta sharing recipient token in seconds. */
  deltaSharingRecipientTokenLifetimeInSeconds?: bigint | undefined;
  /** The organization name of a Delta Sharing entity, to be used in Databricks-to-Databricks Delta Sharing as the official name. */
  deltaSharingOrganizationName?: string | undefined;
  /** The owner of the metastore. */
  owner?: string | undefined;
  /** Privilege model version of the metastore, of the form `major.minor` (e.g., `1.0`). */
  privilegeModelVersion?: string | undefined;
  /** Cloud region which the metastore serves (e.g., `us-west-2`, `westus`). */
  region?: string | undefined;
  /** Unique identifier of metastore. */
  metastoreId?: string | undefined;
  /** Time at which this metastore was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of metastore creator. */
  createdBy?: string | undefined;
  /** Time at which the metastore was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the metastore. */
  updatedBy?: string | undefined;
  /** Name of the storage credential to access the metastore storage_root. */
  storageRootCredentialName?: string | undefined;
  /** Cloud vendor of the metastore home shard (e.g., `aws`, `azure`, `gcp`). */
  cloud?: string | undefined;
  /** Globally unique metastore ID across clouds and regions, of the form `cloud:region:metastore_id`. */
  globalMetastoreId?: string | undefined;
  /** Whether to allow non-DBR clients to directly access entities under the metastore. */
  externalAccessEnabled?: boolean | undefined;
}

export interface CreateMetastoreAssignmentRequest {
  /** The ID of the workspace to assign the metastore to. */
  workspaceId?: bigint | undefined;
  /** The unique ID of the metastore. */
  metastoreId?: string | undefined;
  /**
   * The name of the default catalog in the metastore.
   * This field is deprecated. Please use "Default Namespace API" to
   * configure the default catalog for a <Databricks> workspace.
   */
  defaultCatalogName?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CreateMetastoreAssignmentResponse {}

export interface CreateMetastoreRequest {
  /** The user-specified name of the metastore. */
  name?: string | undefined;
  /** The storage root URL for metastore */
  storageRoot?: string | undefined;
  /** Unique identifier of the metastore's (Default) Data Access Configuration. */
  defaultDataAccessConfigId?: string | undefined;
  /** UUID of storage credential to access the metastore storage_root. */
  storageRootCredentialId?: string | undefined;
  /** The scope of Delta Sharing enabled for the metastore. */
  deltaSharingScope?: DeltaSharingScope_Enum | undefined;
  /** The lifetime of delta sharing recipient token in seconds. */
  deltaSharingRecipientTokenLifetimeInSeconds?: bigint | undefined;
  /** The organization name of a Delta Sharing entity, to be used in Databricks-to-Databricks Delta Sharing as the official name. */
  deltaSharingOrganizationName?: string | undefined;
  /** The owner of the metastore. */
  owner?: string | undefined;
  /** Privilege model version of the metastore, of the form `major.minor` (e.g., `1.0`). */
  privilegeModelVersion?: string | undefined;
  /** Cloud region which the metastore serves (e.g., `us-west-2`, `westus`). */
  region?: string | undefined;
  /** Unique identifier of metastore. */
  metastoreId?: string | undefined;
  /** Time at which this metastore was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of metastore creator. */
  createdBy?: string | undefined;
  /** Time at which the metastore was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the metastore. */
  updatedBy?: string | undefined;
  /** Name of the storage credential to access the metastore storage_root. */
  storageRootCredentialName?: string | undefined;
  /** Cloud vendor of the metastore home shard (e.g., `aws`, `azure`, `gcp`). */
  cloud?: string | undefined;
  /** Globally unique metastore ID across clouds and regions, of the form `cloud:region:metastore_id`. */
  globalMetastoreId?: string | undefined;
  /** Whether to allow non-DBR clients to directly access entities under the metastore. */
  externalAccessEnabled?: boolean | undefined;
}

export interface DeleteMetastoreAssignmentRequest {
  /** The ID of the workspace to unassign from its metastore. */
  workspaceId?: bigint | undefined;
  /** The ID of the metastore to unassign from the workspace. */
  metastoreId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteMetastoreAssignmentResponse {}

export interface DeleteMetastoreRequest {
  /** Unique ID of the metastore. */
  id?: string | undefined;
  /** Force deletion even if the metastore is not empty. Default is false. */
  force?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteMetastoreResponse {}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeltaSharingScope {}

/** The default SecureConnect setting for new Delta Sharing recipients on a metastore. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeltaSharingSecureConnectEnablement {}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetCurrentMetastoreAssignmentRequest {}

export interface GetMetastoreRequest {
  /** Unique ID of the metastore. */
  id?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetMetastoreSummaryRequest {}

export interface GetMetastoreSummaryResponse {
  /** Unique identifier of metastore. */
  metastoreId?: string | undefined;
  /** The user-specified name of the metastore. */
  name?: string | undefined;
  /** Unique identifier of the metastore's (Default) Data Access Configuration. */
  defaultDataAccessConfigId?: string | undefined;
  /** UUID of storage credential to access the metastore storage_root. */
  storageRootCredentialId?: string | undefined;
  /** Cloud vendor of the metastore home shard (e.g., `aws`, `azure`, `gcp`). */
  cloud?: string | undefined;
  /** Cloud region which the metastore serves (e.g., `us-west-2`, `westus`). */
  region?: string | undefined;
  /** Globally unique metastore ID across clouds and regions, of the form `cloud:region:metastore_id`. */
  globalMetastoreId?: string | undefined;
  /** Name of the storage credential to access the metastore storage_root. */
  storageRootCredentialName?: string | undefined;
  /** Privilege model version of the metastore, of the form `major.minor` (e.g., `1.0`). */
  privilegeModelVersion?: string | undefined;
  /** The scope of Delta Sharing enabled for the metastore. */
  deltaSharingScope?: DeltaSharingScope_Enum | undefined;
  /** The lifetime of delta sharing recipient token in seconds. */
  deltaSharingRecipientTokenLifetimeInSeconds?: bigint | undefined;
  /** The organization name of a Delta Sharing entity, to be used in Databricks-to-Databricks Delta Sharing as the official name. */
  deltaSharingOrganizationName?: string | undefined;
  /** The storage root URL for metastore */
  storageRoot?: string | undefined;
  /** The owner of the metastore. */
  owner?: string | undefined;
  /** Time at which this metastore was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of metastore creator. */
  createdBy?: string | undefined;
  /** Time at which the metastore was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the metastore. */
  updatedBy?: string | undefined;
  /** Whether to allow non-DBR clients to directly access entities under the metastore. */
  externalAccessEnabled?: boolean | undefined;
  /**
   * The default SecureConnect setting applied to new Delta Sharing recipients, except clean room
   * recipients, created on the metastore. Changing it does not affect existing recipients. Unset
   * behaves as `PER_RECIPIENT_ENABLEMENT`. Returned unset for accounts where this setting is not
   * supported.
   */
  deltaSharingSecureConnectEnablement?:
    | DeltaSharingSecureConnectEnablement_Enum
    | undefined;
  /**
   * Whether clean room recipients on the metastore use SecureConnect. Applies to existing and new
   * clean rooms. A clean room recipient set to `ENABLED` uses SecureConnect regardless of this
   * setting, but setting it to `DISABLED` does not opt it out. Share-level settings can override
   * it. Unset behaves as `DISABLED`. Returned unset for accounts where this setting is not
   * supported.
   */
  cleanRoomSecureConnectEnablement?:
    | CleanRoomSecureConnectEnablement_Enum
    | undefined;
}

export interface ListMetastoresRequest {
  /**
   * Maximum number of metastores to return.
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - when set to 0, the page length is set to a server configured value (recommended);
   * - when set to a value less than 0, an invalid parameter error is returned;
   * - If not set, all the metastores are returned (not recommended).
   * - Note: The number of returned metastores might be less than the specified max_results size, even zero.
   * The only definitive indication that no further metastores can be fetched is when the next_page_token is unset from the response.
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListMetastoresResponse {
  /** An array of metastore information objects. */
  metastores?: MetastoreInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface MetastoreAssignment {
  /** The unique ID of the <Databricks> workspace. */
  workspaceId?: bigint | undefined;
  /** The unique ID of the metastore. */
  metastoreId?: string | undefined;
  /**
   * The name of the default catalog in the metastore. This field is deprecated.
   * Please use "Default Namespace API" to configure the default catalog for a <Databricks> workspace.
   */
  defaultCatalogName?: string | undefined;
}

export interface MetastoreInfo {
  /** The user-specified name of the metastore. */
  name?: string | undefined;
  /** The storage root URL for metastore */
  storageRoot?: string | undefined;
  /** Unique identifier of the metastore's (Default) Data Access Configuration. */
  defaultDataAccessConfigId?: string | undefined;
  /** UUID of storage credential to access the metastore storage_root. */
  storageRootCredentialId?: string | undefined;
  /** The scope of Delta Sharing enabled for the metastore. */
  deltaSharingScope?: DeltaSharingScope_Enum | undefined;
  /** The lifetime of delta sharing recipient token in seconds. */
  deltaSharingRecipientTokenLifetimeInSeconds?: bigint | undefined;
  /** The organization name of a Delta Sharing entity, to be used in Databricks-to-Databricks Delta Sharing as the official name. */
  deltaSharingOrganizationName?: string | undefined;
  /** The owner of the metastore. */
  owner?: string | undefined;
  /** Privilege model version of the metastore, of the form `major.minor` (e.g., `1.0`). */
  privilegeModelVersion?: string | undefined;
  /** Cloud region which the metastore serves (e.g., `us-west-2`, `westus`). */
  region?: string | undefined;
  /** Unique identifier of metastore. */
  metastoreId?: string | undefined;
  /** Time at which this metastore was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of metastore creator. */
  createdBy?: string | undefined;
  /** Time at which the metastore was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the metastore. */
  updatedBy?: string | undefined;
  /** Name of the storage credential to access the metastore storage_root. */
  storageRootCredentialName?: string | undefined;
  /** Cloud vendor of the metastore home shard (e.g., `aws`, `azure`, `gcp`). */
  cloud?: string | undefined;
  /** Globally unique metastore ID across clouds and regions, of the form `cloud:region:metastore_id`. */
  globalMetastoreId?: string | undefined;
  /** Whether to allow non-DBR clients to directly access entities under the metastore. */
  externalAccessEnabled?: boolean | undefined;
  /**
   * The default SecureConnect setting applied to new Delta Sharing recipients, except clean room
   * recipients, created on the metastore. Changing it does not affect existing recipients. Unset
   * behaves as `PER_RECIPIENT_ENABLEMENT`. Returned unset for accounts where this setting is not
   * supported. On those accounts, requests that set `NEW_RECIPIENTS_ENABLED` can be rejected;
   * otherwise the setting is ignored.
   */
  deltaSharingSecureConnectEnablement?:
    | DeltaSharingSecureConnectEnablement_Enum
    | undefined;
  /**
   * Whether clean room recipients on the metastore use SecureConnect. Applies to existing and new
   * clean rooms. A clean room recipient set to `ENABLED` uses SecureConnect regardless of this
   * setting, but setting it to `DISABLED` does not opt it out. Share-level settings can override
   * it. Unset behaves as `DISABLED`. Returned unset for accounts where this setting is not
   * supported. On those accounts, requests that set `ENABLED` can be rejected; otherwise the
   * setting is ignored.
   */
  cleanRoomSecureConnectEnablement?:
    | CleanRoomSecureConnectEnablement_Enum
    | undefined;
}

/** Request to restore a soft-deleted metastore by ID. */
export interface UndropMetastoreByIdRequest {
  /** Required. Id of the metastore to undrop. */
  id?: string | undefined;
}

export interface UpdateAccountsMetastore {
  /** The user-specified name of the metastore. */
  name?: string | undefined;
  /** The storage root URL for metastore */
  storageRoot?: string | undefined;
  /** Unique identifier of the metastore's (Default) Data Access Configuration. */
  defaultDataAccessConfigId?: string | undefined;
  /** UUID of storage credential to access the metastore storage_root. */
  storageRootCredentialId?: string | undefined;
  /** The scope of Delta Sharing enabled for the metastore. */
  deltaSharingScope?: DeltaSharingScope_Enum | undefined;
  /** The lifetime of delta sharing recipient token in seconds. */
  deltaSharingRecipientTokenLifetimeInSeconds?: bigint | undefined;
  /** The organization name of a Delta Sharing entity, to be used in Databricks-to-Databricks Delta Sharing as the official name. */
  deltaSharingOrganizationName?: string | undefined;
  /** The owner of the metastore. */
  owner?: string | undefined;
  /** Privilege model version of the metastore, of the form `major.minor` (e.g., `1.0`). */
  privilegeModelVersion?: string | undefined;
  /** Cloud region which the metastore serves (e.g., `us-west-2`, `westus`). */
  region?: string | undefined;
  /** Unique identifier of metastore. */
  metastoreId?: string | undefined;
  /** Time at which this metastore was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of metastore creator. */
  createdBy?: string | undefined;
  /** Time at which the metastore was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the metastore. */
  updatedBy?: string | undefined;
  /** Name of the storage credential to access the metastore storage_root. */
  storageRootCredentialName?: string | undefined;
  /** Cloud vendor of the metastore home shard (e.g., `aws`, `azure`, `gcp`). */
  cloud?: string | undefined;
  /** Globally unique metastore ID across clouds and regions, of the form `cloud:region:metastore_id`. */
  globalMetastoreId?: string | undefined;
  /** Whether to allow non-DBR clients to directly access entities under the metastore. */
  externalAccessEnabled?: boolean | undefined;
  /**
   * The default SecureConnect setting applied to new Delta Sharing recipients, except clean room
   * recipients, created on the metastore. Changing it does not affect existing recipients. Unset
   * behaves as `PER_RECIPIENT_ENABLEMENT`. Returned unset for accounts where this setting is not
   * supported. On those accounts, requests that set `NEW_RECIPIENTS_ENABLED` can be rejected;
   * otherwise the setting is ignored.
   */
  deltaSharingSecureConnectEnablement?:
    | DeltaSharingSecureConnectEnablement_Enum
    | undefined;
  /**
   * Whether clean room recipients on the metastore use SecureConnect. Applies to existing and new
   * clean rooms. A clean room recipient set to `ENABLED` uses SecureConnect regardless of this
   * setting, but setting it to `DISABLED` does not opt it out. Share-level settings can override
   * it. Unset behaves as `DISABLED`. Returned unset for accounts where this setting is not
   * supported. On those accounts, requests that set `ENABLED` can be rejected; otherwise the
   * setting is ignored.
   */
  cleanRoomSecureConnectEnablement?:
    | CleanRoomSecureConnectEnablement_Enum
    | undefined;
}

export interface UpdateMetastoreAssignmentRequest {
  /** The ID of the workspace whose metastore assignment is being updated. */
  workspaceId?: bigint | undefined;
  /** The unique ID of the metastore. Omit it to keep the current metastore. */
  metastoreId?: string | undefined;
  /**
   * The name of the default catalog in the metastore.
   * This field is deprecated. Please use "Default Namespace API" to
   * configure the default catalog for a <Databricks> workspace.
   */
  defaultCatalogName?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UpdateMetastoreAssignmentResponse {}

export interface UpdateMetastoreRequest {
  /** Unique ID of the metastore. */
  id?: string | undefined;
  /** New name for the metastore. */
  newName?: string | undefined;
  /** The user-specified name of the metastore. */
  name?: string | undefined;
  /** The storage root URL for metastore */
  storageRoot?: string | undefined;
  /** Unique identifier of the metastore's (Default) Data Access Configuration. */
  defaultDataAccessConfigId?: string | undefined;
  /** UUID of storage credential to access the metastore storage_root. */
  storageRootCredentialId?: string | undefined;
  /** The scope of Delta Sharing enabled for the metastore. */
  deltaSharingScope?: DeltaSharingScope_Enum | undefined;
  /** The lifetime of delta sharing recipient token in seconds. */
  deltaSharingRecipientTokenLifetimeInSeconds?: bigint | undefined;
  /** The organization name of a Delta Sharing entity, to be used in Databricks-to-Databricks Delta Sharing as the official name. */
  deltaSharingOrganizationName?: string | undefined;
  /** The owner of the metastore. */
  owner?: string | undefined;
  /** Privilege model version of the metastore, of the form `major.minor` (e.g., `1.0`). */
  privilegeModelVersion?: string | undefined;
  /** Cloud region which the metastore serves (e.g., `us-west-2`, `westus`). */
  region?: string | undefined;
  /** Unique identifier of metastore. */
  metastoreId?: string | undefined;
  /** Time at which this metastore was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of metastore creator. */
  createdBy?: string | undefined;
  /** Time at which the metastore was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the metastore. */
  updatedBy?: string | undefined;
  /** Name of the storage credential to access the metastore storage_root. */
  storageRootCredentialName?: string | undefined;
  /** Cloud vendor of the metastore home shard (e.g., `aws`, `azure`, `gcp`). */
  cloud?: string | undefined;
  /** Globally unique metastore ID across clouds and regions, of the form `cloud:region:metastore_id`. */
  globalMetastoreId?: string | undefined;
  /** Whether to allow non-DBR clients to directly access entities under the metastore. */
  externalAccessEnabled?: boolean | undefined;
  /**
   * The default SecureConnect setting applied to new Delta Sharing recipients, except clean room
   * recipients, created on the metastore. Changing it does not affect existing recipients. Unset
   * behaves as `PER_RECIPIENT_ENABLEMENT`. Returned unset for accounts where this setting is not
   * supported. On those accounts, requests that set `NEW_RECIPIENTS_ENABLED` can be rejected;
   * otherwise the setting is ignored.
   */
  deltaSharingSecureConnectEnablement?:
    | DeltaSharingSecureConnectEnablement_Enum
    | undefined;
  /**
   * Whether clean room recipients on the metastore use SecureConnect. Applies to existing and new
   * clean rooms. A clean room recipient set to `ENABLED` uses SecureConnect regardless of this
   * setting, but setting it to `DISABLED` does not opt it out. Share-level settings can override
   * it. Unset behaves as `DISABLED`. Returned unset for accounts where this setting is not
   * supported. On those accounts, requests that set `ENABLED` can be rejected; otherwise the
   * setting is ignored.
   */
  cleanRoomSecureConnectEnablement?:
    | CleanRoomSecureConnectEnablement_Enum
    | undefined;
}

export const unmarshalAccountsCreateMetastoreAssignmentRequestSchema: z.ZodType<AccountsCreateMetastoreAssignmentRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_assignment: z
        .lazy(() => unmarshalMetastoreAssignmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      workspaceId: d.workspace_id,
      metastoreId: d.metastore_id,
      metastoreAssignment: d.metastore_assignment,
    }));

export const unmarshalAccountsCreateMetastoreAssignmentResponseSchema: z.ZodType<AccountsCreateMetastoreAssignmentResponse> =
  z.object({});

export const unmarshalAccountsCreateMetastoreRequestSchema: z.ZodType<AccountsCreateMetastoreRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_info: z
        .lazy(() => unmarshalCreateAccountsMetastoreSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      metastoreInfo: d.metastore_info,
    }));

export const unmarshalAccountsCreateMetastoreResponseSchema: z.ZodType<AccountsCreateMetastoreResponse> =
  z
    .object({
      metastore_info: z
        .lazy(() => unmarshalMetastoreInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      metastoreInfo: d.metastore_info,
    }));

export const unmarshalAccountsDeleteMetastoreAssignmentRequestSchema: z.ZodType<AccountsDeleteMetastoreAssignmentRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      workspaceId: d.workspace_id,
      metastoreId: d.metastore_id,
    }));

export const unmarshalAccountsDeleteMetastoreAssignmentResponseSchema: z.ZodType<AccountsDeleteMetastoreAssignmentResponse> =
  z.object({});

export const unmarshalAccountsDeleteMetastoreRequestSchema: z.ZodType<AccountsDeleteMetastoreRequest> =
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
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      metastoreId: d.metastore_id,
      force: d.force,
    }));

export const unmarshalAccountsDeleteMetastoreResponseSchema: z.ZodType<AccountsDeleteMetastoreResponse> =
  z.object({});

export const unmarshalAccountsGetMetastoreAssignmentRequestSchema: z.ZodType<AccountsGetMetastoreAssignmentRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      workspaceId: d.workspace_id,
    }));

export const unmarshalAccountsGetMetastoreAssignmentResponseSchema: z.ZodType<AccountsGetMetastoreAssignmentResponse> =
  z
    .object({
      metastore_assignment: z
        .lazy(() => unmarshalMetastoreAssignmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      metastoreAssignment: d.metastore_assignment,
    }));

export const unmarshalAccountsGetMetastoreRequestSchema: z.ZodType<AccountsGetMetastoreRequest> =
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

export const unmarshalAccountsGetMetastoreResponseSchema: z.ZodType<AccountsGetMetastoreResponse> =
  z
    .object({
      metastore_info: z
        .lazy(() => unmarshalMetastoreInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      metastoreInfo: d.metastore_info,
    }));

export const unmarshalAccountsListMetastoresRequestSchema: z.ZodType<AccountsListMetastoresRequest> =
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

export const unmarshalAccountsListMetastoresResponseSchema: z.ZodType<AccountsListMetastoresResponse> =
  z
    .object({
      metastores: z
        .array(z.lazy(() => unmarshalMetastoreInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      metastores: d.metastores,
    }));

export const unmarshalAccountsListWorkspaceIdsForMetastoreRequestSchema: z.ZodType<AccountsListWorkspaceIdsForMetastoreRequest> =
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

export const unmarshalAccountsListWorkspaceIdsForMetastoreResponseSchema: z.ZodType<AccountsListWorkspaceIdsForMetastoreResponse> =
  z
    .object({
      workspace_ids: z
        .array(
          z
            .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
            .transform(v => BigInt(v))
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceIds: d.workspace_ids,
    }));

export const unmarshalAccountsUpdateMetastoreAssignmentRequestSchema: z.ZodType<AccountsUpdateMetastoreAssignmentRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_assignment: z
        .lazy(() => unmarshalMetastoreAssignmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      workspaceId: d.workspace_id,
      metastoreId: d.metastore_id,
      metastoreAssignment: d.metastore_assignment,
    }));

export const unmarshalAccountsUpdateMetastoreAssignmentResponseSchema: z.ZodType<AccountsUpdateMetastoreAssignmentResponse> =
  z.object({});

export const unmarshalAccountsUpdateMetastoreRequestSchema: z.ZodType<AccountsUpdateMetastoreRequest> =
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
      metastore_info: z
        .lazy(() => unmarshalUpdateAccountsMetastoreSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      metastoreId: d.metastore_id,
      metastoreInfo: d.metastore_info,
    }));

export const unmarshalAccountsUpdateMetastoreResponseSchema: z.ZodType<AccountsUpdateMetastoreResponse> =
  z
    .object({
      metastore_info: z
        .lazy(() => unmarshalMetastoreInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      metastoreInfo: d.metastore_info,
    }));

export const unmarshalCleanRoomSecureConnectEnablementSchema: z.ZodType<CleanRoomSecureConnectEnablement> =
  z.object({});

export const unmarshalCreateAccountsMetastoreSchema: z.ZodType<CreateAccountsMetastore> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default_data_access_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root_credential_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_recipient_token_lifetime_in_seconds: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_organization_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privilege_model_version: z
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
      storage_root_credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      cloud: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      global_metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      external_access_enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      storageRoot: d.storage_root,
      defaultDataAccessConfigId: d.default_data_access_config_id,
      storageRootCredentialId: d.storage_root_credential_id,
      deltaSharingScope: d.delta_sharing_scope,
      deltaSharingRecipientTokenLifetimeInSeconds:
        d.delta_sharing_recipient_token_lifetime_in_seconds,
      deltaSharingOrganizationName: d.delta_sharing_organization_name,
      owner: d.owner,
      privilegeModelVersion: d.privilege_model_version,
      region: d.region,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      storageRootCredentialName: d.storage_root_credential_name,
      cloud: d.cloud,
      globalMetastoreId: d.global_metastore_id,
      externalAccessEnabled: d.external_access_enabled,
    }));

export const unmarshalCreateMetastoreAssignmentRequestSchema: z.ZodType<CreateMetastoreAssignmentRequest> =
  z
    .object({
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default_catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceId: d.workspace_id,
      metastoreId: d.metastore_id,
      defaultCatalogName: d.default_catalog_name,
    }));

export const unmarshalCreateMetastoreAssignmentResponseSchema: z.ZodType<CreateMetastoreAssignmentResponse> =
  z.object({});

export const unmarshalCreateMetastoreRequestSchema: z.ZodType<CreateMetastoreRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default_data_access_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root_credential_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_recipient_token_lifetime_in_seconds: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_organization_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privilege_model_version: z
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
      storage_root_credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      cloud: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      global_metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      external_access_enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      storageRoot: d.storage_root,
      defaultDataAccessConfigId: d.default_data_access_config_id,
      storageRootCredentialId: d.storage_root_credential_id,
      deltaSharingScope: d.delta_sharing_scope,
      deltaSharingRecipientTokenLifetimeInSeconds:
        d.delta_sharing_recipient_token_lifetime_in_seconds,
      deltaSharingOrganizationName: d.delta_sharing_organization_name,
      owner: d.owner,
      privilegeModelVersion: d.privilege_model_version,
      region: d.region,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      storageRootCredentialName: d.storage_root_credential_name,
      cloud: d.cloud,
      globalMetastoreId: d.global_metastore_id,
      externalAccessEnabled: d.external_access_enabled,
    }));

export const unmarshalDeleteMetastoreAssignmentRequestSchema: z.ZodType<DeleteMetastoreAssignmentRequest> =
  z
    .object({
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceId: d.workspace_id,
      metastoreId: d.metastore_id,
    }));

export const unmarshalDeleteMetastoreAssignmentResponseSchema: z.ZodType<DeleteMetastoreAssignmentResponse> =
  z.object({});

export const unmarshalDeleteMetastoreRequestSchema: z.ZodType<DeleteMetastoreRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      force: d.force,
    }));

export const unmarshalDeleteMetastoreResponseSchema: z.ZodType<DeleteMetastoreResponse> =
  z.object({});

export const unmarshalDeltaSharingScopeSchema: z.ZodType<DeltaSharingScope> =
  z.object({});

export const unmarshalDeltaSharingSecureConnectEnablementSchema: z.ZodType<DeltaSharingSecureConnectEnablement> =
  z.object({});

export const unmarshalGetCurrentMetastoreAssignmentRequestSchema: z.ZodType<GetCurrentMetastoreAssignmentRequest> =
  z.object({});

export const unmarshalGetMetastoreRequestSchema: z.ZodType<GetMetastoreRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
    }));

export const unmarshalGetMetastoreSummaryRequestSchema: z.ZodType<GetMetastoreSummaryRequest> =
  z.object({});

export const unmarshalGetMetastoreSummaryResponseSchema: z.ZodType<GetMetastoreSummaryResponse> =
  z
    .object({
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default_data_access_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root_credential_id: z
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
      global_metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root_credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privilege_model_version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_recipient_token_lifetime_in_seconds: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_organization_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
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
      external_access_enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_secure_connect_enablement: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      clean_room_secure_connect_enablement: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      metastoreId: d.metastore_id,
      name: d.name,
      defaultDataAccessConfigId: d.default_data_access_config_id,
      storageRootCredentialId: d.storage_root_credential_id,
      cloud: d.cloud,
      region: d.region,
      globalMetastoreId: d.global_metastore_id,
      storageRootCredentialName: d.storage_root_credential_name,
      privilegeModelVersion: d.privilege_model_version,
      deltaSharingScope: d.delta_sharing_scope,
      deltaSharingRecipientTokenLifetimeInSeconds:
        d.delta_sharing_recipient_token_lifetime_in_seconds,
      deltaSharingOrganizationName: d.delta_sharing_organization_name,
      storageRoot: d.storage_root,
      owner: d.owner,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      externalAccessEnabled: d.external_access_enabled,
      deltaSharingSecureConnectEnablement:
        d.delta_sharing_secure_connect_enablement,
      cleanRoomSecureConnectEnablement: d.clean_room_secure_connect_enablement,
    }));

export const unmarshalListMetastoresRequestSchema: z.ZodType<ListMetastoresRequest> =
  z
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

export const unmarshalListMetastoresResponseSchema: z.ZodType<ListMetastoresResponse> =
  z
    .object({
      metastores: z
        .array(z.lazy(() => unmarshalMetastoreInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      metastores: d.metastores,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalMetastoreAssignmentSchema: z.ZodType<MetastoreAssignment> =
  z
    .object({
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default_catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceId: d.workspace_id,
      metastoreId: d.metastore_id,
      defaultCatalogName: d.default_catalog_name,
    }));

export const unmarshalMetastoreInfoSchema: z.ZodType<MetastoreInfo> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    storage_root: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_data_access_config_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    storage_root_credential_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    delta_sharing_scope: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    delta_sharing_recipient_token_lifetime_in_seconds: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    delta_sharing_organization_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    privilege_model_version: z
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
    storage_root_credential_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cloud: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    global_metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    external_access_enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    delta_sharing_secure_connect_enablement: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    clean_room_secure_connect_enablement: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    storageRoot: d.storage_root,
    defaultDataAccessConfigId: d.default_data_access_config_id,
    storageRootCredentialId: d.storage_root_credential_id,
    deltaSharingScope: d.delta_sharing_scope,
    deltaSharingRecipientTokenLifetimeInSeconds:
      d.delta_sharing_recipient_token_lifetime_in_seconds,
    deltaSharingOrganizationName: d.delta_sharing_organization_name,
    owner: d.owner,
    privilegeModelVersion: d.privilege_model_version,
    region: d.region,
    metastoreId: d.metastore_id,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    storageRootCredentialName: d.storage_root_credential_name,
    cloud: d.cloud,
    globalMetastoreId: d.global_metastore_id,
    externalAccessEnabled: d.external_access_enabled,
    deltaSharingSecureConnectEnablement:
      d.delta_sharing_secure_connect_enablement,
    cleanRoomSecureConnectEnablement: d.clean_room_secure_connect_enablement,
  }));

export const unmarshalUndropMetastoreByIdRequestSchema: z.ZodType<UndropMetastoreByIdRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
    }));

export const unmarshalUpdateAccountsMetastoreSchema: z.ZodType<UpdateAccountsMetastore> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default_data_access_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root_credential_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_recipient_token_lifetime_in_seconds: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_organization_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privilege_model_version: z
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
      storage_root_credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      cloud: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      global_metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      external_access_enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_secure_connect_enablement: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      clean_room_secure_connect_enablement: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      storageRoot: d.storage_root,
      defaultDataAccessConfigId: d.default_data_access_config_id,
      storageRootCredentialId: d.storage_root_credential_id,
      deltaSharingScope: d.delta_sharing_scope,
      deltaSharingRecipientTokenLifetimeInSeconds:
        d.delta_sharing_recipient_token_lifetime_in_seconds,
      deltaSharingOrganizationName: d.delta_sharing_organization_name,
      owner: d.owner,
      privilegeModelVersion: d.privilege_model_version,
      region: d.region,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      storageRootCredentialName: d.storage_root_credential_name,
      cloud: d.cloud,
      globalMetastoreId: d.global_metastore_id,
      externalAccessEnabled: d.external_access_enabled,
      deltaSharingSecureConnectEnablement:
        d.delta_sharing_secure_connect_enablement,
      cleanRoomSecureConnectEnablement: d.clean_room_secure_connect_enablement,
    }));

export const unmarshalUpdateMetastoreAssignmentRequestSchema: z.ZodType<UpdateMetastoreAssignmentRequest> =
  z
    .object({
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default_catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceId: d.workspace_id,
      metastoreId: d.metastore_id,
      defaultCatalogName: d.default_catalog_name,
    }));

export const unmarshalUpdateMetastoreAssignmentResponseSchema: z.ZodType<UpdateMetastoreAssignmentResponse> =
  z.object({});

export const unmarshalUpdateMetastoreRequestSchema: z.ZodType<UpdateMetastoreRequest> =
  z
    .object({
      id: z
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
      storage_root: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default_data_access_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_root_credential_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_recipient_token_lifetime_in_seconds: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_organization_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privilege_model_version: z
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
      storage_root_credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      cloud: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      global_metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      external_access_enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      delta_sharing_secure_connect_enablement: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      clean_room_secure_connect_enablement: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      newName: d.new_name,
      name: d.name,
      storageRoot: d.storage_root,
      defaultDataAccessConfigId: d.default_data_access_config_id,
      storageRootCredentialId: d.storage_root_credential_id,
      deltaSharingScope: d.delta_sharing_scope,
      deltaSharingRecipientTokenLifetimeInSeconds:
        d.delta_sharing_recipient_token_lifetime_in_seconds,
      deltaSharingOrganizationName: d.delta_sharing_organization_name,
      owner: d.owner,
      privilegeModelVersion: d.privilege_model_version,
      region: d.region,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      storageRootCredentialName: d.storage_root_credential_name,
      cloud: d.cloud,
      globalMetastoreId: d.global_metastore_id,
      externalAccessEnabled: d.external_access_enabled,
      deltaSharingSecureConnectEnablement:
        d.delta_sharing_secure_connect_enablement,
      cleanRoomSecureConnectEnablement: d.clean_room_secure_connect_enablement,
    }));

export const marshalAccountsCreateMetastoreAssignmentRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      workspaceId: z.bigint().optional(),
      metastoreId: z.string().optional(),
      metastoreAssignment: z
        .lazy(() => marshalMetastoreAssignmentSchema)
        .optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      workspace_id: d.workspaceId,
      metastore_id: d.metastoreId,
      metastore_assignment: d.metastoreAssignment,
    }));

export const marshalAccountsCreateMetastoreAssignmentResponseSchema: z.ZodType =
  z.object({});

export const marshalAccountsCreateMetastoreRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    metastoreInfo: z
      .lazy(() => marshalCreateAccountsMetastoreSchema)
      .optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    metastore_info: d.metastoreInfo,
  }));

export const marshalAccountsCreateMetastoreResponseSchema: z.ZodType = z
  .object({
    metastoreInfo: z.lazy(() => marshalMetastoreInfoSchema).optional(),
  })
  .transform(d => ({
    metastore_info: d.metastoreInfo,
  }));

export const marshalAccountsDeleteMetastoreAssignmentRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      workspaceId: z.bigint().optional(),
      metastoreId: z.string().optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      workspace_id: d.workspaceId,
      metastore_id: d.metastoreId,
    }));

export const marshalAccountsDeleteMetastoreAssignmentResponseSchema: z.ZodType =
  z.object({});

export const marshalAccountsDeleteMetastoreRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    metastoreId: z.string().optional(),
    force: z.boolean().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    metastore_id: d.metastoreId,
    force: d.force,
  }));

export const marshalAccountsDeleteMetastoreResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalAccountsGetMetastoreAssignmentRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    workspaceId: z.bigint().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    workspace_id: d.workspaceId,
  }));

export const marshalAccountsGetMetastoreAssignmentResponseSchema: z.ZodType = z
  .object({
    metastoreAssignment: z
      .lazy(() => marshalMetastoreAssignmentSchema)
      .optional(),
  })
  .transform(d => ({
    metastore_assignment: d.metastoreAssignment,
  }));

export const marshalAccountsGetMetastoreRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    metastoreId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    metastore_id: d.metastoreId,
  }));

export const marshalAccountsGetMetastoreResponseSchema: z.ZodType = z
  .object({
    metastoreInfo: z.lazy(() => marshalMetastoreInfoSchema).optional(),
  })
  .transform(d => ({
    metastore_info: d.metastoreInfo,
  }));

export const marshalAccountsListMetastoresRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
  }));

export const marshalAccountsListMetastoresResponseSchema: z.ZodType = z
  .object({
    metastores: z.array(z.lazy(() => marshalMetastoreInfoSchema)).optional(),
  })
  .transform(d => ({
    metastores: d.metastores,
  }));

export const marshalAccountsListWorkspaceIdsForMetastoreRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      metastoreId: z.string().optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      metastore_id: d.metastoreId,
    }));

export const marshalAccountsListWorkspaceIdsForMetastoreResponseSchema: z.ZodType =
  z
    .object({
      workspaceIds: z.array(z.bigint()).optional(),
    })
    .transform(d => ({
      workspace_ids: d.workspaceIds,
    }));

export const marshalAccountsUpdateMetastoreAssignmentRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      workspaceId: z.bigint().optional(),
      metastoreId: z.string().optional(),
      metastoreAssignment: z
        .lazy(() => marshalMetastoreAssignmentSchema)
        .optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      workspace_id: d.workspaceId,
      metastore_id: d.metastoreId,
      metastore_assignment: d.metastoreAssignment,
    }));

export const marshalAccountsUpdateMetastoreAssignmentResponseSchema: z.ZodType =
  z.object({});

export const marshalAccountsUpdateMetastoreRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    metastoreId: z.string().optional(),
    metastoreInfo: z
      .lazy(() => marshalUpdateAccountsMetastoreSchema)
      .optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    metastore_id: d.metastoreId,
    metastore_info: d.metastoreInfo,
  }));

export const marshalAccountsUpdateMetastoreResponseSchema: z.ZodType = z
  .object({
    metastoreInfo: z.lazy(() => marshalMetastoreInfoSchema).optional(),
  })
  .transform(d => ({
    metastore_info: d.metastoreInfo,
  }));

export const marshalCleanRoomSecureConnectEnablementSchema: z.ZodType =
  z.object({});

export const marshalCreateAccountsMetastoreSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    storageRoot: z.string().optional(),
    defaultDataAccessConfigId: z.string().optional(),
    storageRootCredentialId: z.string().optional(),
    deltaSharingScope: z.string().optional(),
    deltaSharingRecipientTokenLifetimeInSeconds: z.bigint().optional(),
    deltaSharingOrganizationName: z.string().optional(),
    owner: z.string().optional(),
    privilegeModelVersion: z.string().optional(),
    region: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    storageRootCredentialName: z.string().optional(),
    cloud: z.string().optional(),
    globalMetastoreId: z.string().optional(),
    externalAccessEnabled: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    storage_root: d.storageRoot,
    default_data_access_config_id: d.defaultDataAccessConfigId,
    storage_root_credential_id: d.storageRootCredentialId,
    delta_sharing_scope: d.deltaSharingScope,
    delta_sharing_recipient_token_lifetime_in_seconds:
      d.deltaSharingRecipientTokenLifetimeInSeconds,
    delta_sharing_organization_name: d.deltaSharingOrganizationName,
    owner: d.owner,
    privilege_model_version: d.privilegeModelVersion,
    region: d.region,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    storage_root_credential_name: d.storageRootCredentialName,
    cloud: d.cloud,
    global_metastore_id: d.globalMetastoreId,
    external_access_enabled: d.externalAccessEnabled,
  }));

export const marshalCreateMetastoreAssignmentRequestSchema: z.ZodType = z
  .object({
    workspaceId: z.bigint().optional(),
    metastoreId: z.string().optional(),
    defaultCatalogName: z.string().optional(),
  })
  .transform(d => ({
    workspace_id: d.workspaceId,
    metastore_id: d.metastoreId,
    default_catalog_name: d.defaultCatalogName,
  }));

export const marshalCreateMetastoreAssignmentResponseSchema: z.ZodType =
  z.object({});

export const marshalCreateMetastoreRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    storageRoot: z.string().optional(),
    defaultDataAccessConfigId: z.string().optional(),
    storageRootCredentialId: z.string().optional(),
    deltaSharingScope: z.string().optional(),
    deltaSharingRecipientTokenLifetimeInSeconds: z.bigint().optional(),
    deltaSharingOrganizationName: z.string().optional(),
    owner: z.string().optional(),
    privilegeModelVersion: z.string().optional(),
    region: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    storageRootCredentialName: z.string().optional(),
    cloud: z.string().optional(),
    globalMetastoreId: z.string().optional(),
    externalAccessEnabled: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    storage_root: d.storageRoot,
    default_data_access_config_id: d.defaultDataAccessConfigId,
    storage_root_credential_id: d.storageRootCredentialId,
    delta_sharing_scope: d.deltaSharingScope,
    delta_sharing_recipient_token_lifetime_in_seconds:
      d.deltaSharingRecipientTokenLifetimeInSeconds,
    delta_sharing_organization_name: d.deltaSharingOrganizationName,
    owner: d.owner,
    privilege_model_version: d.privilegeModelVersion,
    region: d.region,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    storage_root_credential_name: d.storageRootCredentialName,
    cloud: d.cloud,
    global_metastore_id: d.globalMetastoreId,
    external_access_enabled: d.externalAccessEnabled,
  }));

export const marshalDeleteMetastoreAssignmentRequestSchema: z.ZodType = z
  .object({
    workspaceId: z.bigint().optional(),
    metastoreId: z.string().optional(),
  })
  .transform(d => ({
    workspace_id: d.workspaceId,
    metastore_id: d.metastoreId,
  }));

export const marshalDeleteMetastoreAssignmentResponseSchema: z.ZodType =
  z.object({});

export const marshalDeleteMetastoreRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    force: z.boolean().optional(),
  })
  .transform(d => ({
    id: d.id,
    force: d.force,
  }));

export const marshalDeleteMetastoreResponseSchema: z.ZodType = z.object({});

export const marshalDeltaSharingScopeSchema: z.ZodType = z.object({});

export const marshalDeltaSharingSecureConnectEnablementSchema: z.ZodType =
  z.object({});

export const marshalGetCurrentMetastoreAssignmentRequestSchema: z.ZodType =
  z.object({});

export const marshalGetMetastoreRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalGetMetastoreSummaryRequestSchema: z.ZodType = z.object({});

export const marshalGetMetastoreSummaryResponseSchema: z.ZodType = z
  .object({
    metastoreId: z.string().optional(),
    name: z.string().optional(),
    defaultDataAccessConfigId: z.string().optional(),
    storageRootCredentialId: z.string().optional(),
    cloud: z.string().optional(),
    region: z.string().optional(),
    globalMetastoreId: z.string().optional(),
    storageRootCredentialName: z.string().optional(),
    privilegeModelVersion: z.string().optional(),
    deltaSharingScope: z.string().optional(),
    deltaSharingRecipientTokenLifetimeInSeconds: z.bigint().optional(),
    deltaSharingOrganizationName: z.string().optional(),
    storageRoot: z.string().optional(),
    owner: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    externalAccessEnabled: z.boolean().optional(),
    deltaSharingSecureConnectEnablement: z.string().optional(),
    cleanRoomSecureConnectEnablement: z.string().optional(),
  })
  .transform(d => ({
    metastore_id: d.metastoreId,
    name: d.name,
    default_data_access_config_id: d.defaultDataAccessConfigId,
    storage_root_credential_id: d.storageRootCredentialId,
    cloud: d.cloud,
    region: d.region,
    global_metastore_id: d.globalMetastoreId,
    storage_root_credential_name: d.storageRootCredentialName,
    privilege_model_version: d.privilegeModelVersion,
    delta_sharing_scope: d.deltaSharingScope,
    delta_sharing_recipient_token_lifetime_in_seconds:
      d.deltaSharingRecipientTokenLifetimeInSeconds,
    delta_sharing_organization_name: d.deltaSharingOrganizationName,
    storage_root: d.storageRoot,
    owner: d.owner,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    external_access_enabled: d.externalAccessEnabled,
    delta_sharing_secure_connect_enablement:
      d.deltaSharingSecureConnectEnablement,
    clean_room_secure_connect_enablement: d.cleanRoomSecureConnectEnablement,
  }));

export const marshalListMetastoresRequestSchema: z.ZodType = z
  .object({
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListMetastoresResponseSchema: z.ZodType = z
  .object({
    metastores: z.array(z.lazy(() => marshalMetastoreInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    metastores: d.metastores,
    next_page_token: d.nextPageToken,
  }));

export const marshalMetastoreAssignmentSchema: z.ZodType = z
  .object({
    workspaceId: z.bigint().optional(),
    metastoreId: z.string().optional(),
    defaultCatalogName: z.string().optional(),
  })
  .transform(d => ({
    workspace_id: d.workspaceId,
    metastore_id: d.metastoreId,
    default_catalog_name: d.defaultCatalogName,
  }));

export const marshalMetastoreInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    storageRoot: z.string().optional(),
    defaultDataAccessConfigId: z.string().optional(),
    storageRootCredentialId: z.string().optional(),
    deltaSharingScope: z.string().optional(),
    deltaSharingRecipientTokenLifetimeInSeconds: z.bigint().optional(),
    deltaSharingOrganizationName: z.string().optional(),
    owner: z.string().optional(),
    privilegeModelVersion: z.string().optional(),
    region: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    storageRootCredentialName: z.string().optional(),
    cloud: z.string().optional(),
    globalMetastoreId: z.string().optional(),
    externalAccessEnabled: z.boolean().optional(),
    deltaSharingSecureConnectEnablement: z.string().optional(),
    cleanRoomSecureConnectEnablement: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    storage_root: d.storageRoot,
    default_data_access_config_id: d.defaultDataAccessConfigId,
    storage_root_credential_id: d.storageRootCredentialId,
    delta_sharing_scope: d.deltaSharingScope,
    delta_sharing_recipient_token_lifetime_in_seconds:
      d.deltaSharingRecipientTokenLifetimeInSeconds,
    delta_sharing_organization_name: d.deltaSharingOrganizationName,
    owner: d.owner,
    privilege_model_version: d.privilegeModelVersion,
    region: d.region,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    storage_root_credential_name: d.storageRootCredentialName,
    cloud: d.cloud,
    global_metastore_id: d.globalMetastoreId,
    external_access_enabled: d.externalAccessEnabled,
    delta_sharing_secure_connect_enablement:
      d.deltaSharingSecureConnectEnablement,
    clean_room_secure_connect_enablement: d.cleanRoomSecureConnectEnablement,
  }));

export const marshalUndropMetastoreByIdRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalUpdateAccountsMetastoreSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    storageRoot: z.string().optional(),
    defaultDataAccessConfigId: z.string().optional(),
    storageRootCredentialId: z.string().optional(),
    deltaSharingScope: z.string().optional(),
    deltaSharingRecipientTokenLifetimeInSeconds: z.bigint().optional(),
    deltaSharingOrganizationName: z.string().optional(),
    owner: z.string().optional(),
    privilegeModelVersion: z.string().optional(),
    region: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    storageRootCredentialName: z.string().optional(),
    cloud: z.string().optional(),
    globalMetastoreId: z.string().optional(),
    externalAccessEnabled: z.boolean().optional(),
    deltaSharingSecureConnectEnablement: z.string().optional(),
    cleanRoomSecureConnectEnablement: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    storage_root: d.storageRoot,
    default_data_access_config_id: d.defaultDataAccessConfigId,
    storage_root_credential_id: d.storageRootCredentialId,
    delta_sharing_scope: d.deltaSharingScope,
    delta_sharing_recipient_token_lifetime_in_seconds:
      d.deltaSharingRecipientTokenLifetimeInSeconds,
    delta_sharing_organization_name: d.deltaSharingOrganizationName,
    owner: d.owner,
    privilege_model_version: d.privilegeModelVersion,
    region: d.region,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    storage_root_credential_name: d.storageRootCredentialName,
    cloud: d.cloud,
    global_metastore_id: d.globalMetastoreId,
    external_access_enabled: d.externalAccessEnabled,
    delta_sharing_secure_connect_enablement:
      d.deltaSharingSecureConnectEnablement,
    clean_room_secure_connect_enablement: d.cleanRoomSecureConnectEnablement,
  }));

export const marshalUpdateMetastoreAssignmentRequestSchema: z.ZodType = z
  .object({
    workspaceId: z.bigint().optional(),
    metastoreId: z.string().optional(),
    defaultCatalogName: z.string().optional(),
  })
  .transform(d => ({
    workspace_id: d.workspaceId,
    metastore_id: d.metastoreId,
    default_catalog_name: d.defaultCatalogName,
  }));

export const marshalUpdateMetastoreAssignmentResponseSchema: z.ZodType =
  z.object({});

export const marshalUpdateMetastoreRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    newName: z.string().optional(),
    name: z.string().optional(),
    storageRoot: z.string().optional(),
    defaultDataAccessConfigId: z.string().optional(),
    storageRootCredentialId: z.string().optional(),
    deltaSharingScope: z.string().optional(),
    deltaSharingRecipientTokenLifetimeInSeconds: z.bigint().optional(),
    deltaSharingOrganizationName: z.string().optional(),
    owner: z.string().optional(),
    privilegeModelVersion: z.string().optional(),
    region: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    storageRootCredentialName: z.string().optional(),
    cloud: z.string().optional(),
    globalMetastoreId: z.string().optional(),
    externalAccessEnabled: z.boolean().optional(),
    deltaSharingSecureConnectEnablement: z.string().optional(),
    cleanRoomSecureConnectEnablement: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    new_name: d.newName,
    name: d.name,
    storage_root: d.storageRoot,
    default_data_access_config_id: d.defaultDataAccessConfigId,
    storage_root_credential_id: d.storageRootCredentialId,
    delta_sharing_scope: d.deltaSharingScope,
    delta_sharing_recipient_token_lifetime_in_seconds:
      d.deltaSharingRecipientTokenLifetimeInSeconds,
    delta_sharing_organization_name: d.deltaSharingOrganizationName,
    owner: d.owner,
    privilege_model_version: d.privilegeModelVersion,
    region: d.region,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    storage_root_credential_name: d.storageRootCredentialName,
    cloud: d.cloud,
    global_metastore_id: d.globalMetastoreId,
    external_access_enabled: d.externalAccessEnabled,
    delta_sharing_secure_connect_enablement:
      d.deltaSharingSecureConnectEnablement,
    clean_room_secure_connect_enablement: d.cleanRoomSecureConnectEnablement,
  }));

/** Converts AccountsCreateMetastoreAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsCreateMetastoreAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsCreateMetastoreAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalAccountsCreateMetastoreAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsCreateMetastoreAssignmentRequest =>
    unmarshalAccountsCreateMetastoreAssignmentRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsCreateMetastoreAssignmentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsCreateMetastoreAssignmentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsCreateMetastoreAssignmentResponse): string =>
    jsonBigint.stringify(
      marshalAccountsCreateMetastoreAssignmentResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsCreateMetastoreAssignmentResponse =>
    unmarshalAccountsCreateMetastoreAssignmentResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsCreateMetastoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsCreateMetastoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsCreateMetastoreRequest): string =>
    jsonBigint.stringify(
      marshalAccountsCreateMetastoreRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsCreateMetastoreRequest =>
    unmarshalAccountsCreateMetastoreRequestSchema.parse(parseJson(json)),
};

/** Converts AccountsCreateMetastoreResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsCreateMetastoreResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsCreateMetastoreResponse): string =>
    jsonBigint.stringify(
      marshalAccountsCreateMetastoreResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsCreateMetastoreResponse =>
    unmarshalAccountsCreateMetastoreResponseSchema.parse(parseJson(json)),
};

/** Converts AccountsDeleteMetastoreAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsDeleteMetastoreAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsDeleteMetastoreAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalAccountsDeleteMetastoreAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsDeleteMetastoreAssignmentRequest =>
    unmarshalAccountsDeleteMetastoreAssignmentRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsDeleteMetastoreAssignmentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsDeleteMetastoreAssignmentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsDeleteMetastoreAssignmentResponse): string =>
    jsonBigint.stringify(
      marshalAccountsDeleteMetastoreAssignmentResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsDeleteMetastoreAssignmentResponse =>
    unmarshalAccountsDeleteMetastoreAssignmentResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsDeleteMetastoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsDeleteMetastoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsDeleteMetastoreRequest): string =>
    jsonBigint.stringify(
      marshalAccountsDeleteMetastoreRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsDeleteMetastoreRequest =>
    unmarshalAccountsDeleteMetastoreRequestSchema.parse(parseJson(json)),
};

/** Converts AccountsDeleteMetastoreResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsDeleteMetastoreResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsDeleteMetastoreResponse): string =>
    jsonBigint.stringify(
      marshalAccountsDeleteMetastoreResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsDeleteMetastoreResponse =>
    unmarshalAccountsDeleteMetastoreResponseSchema.parse(parseJson(json)),
};

/** Converts AccountsGetMetastoreAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsGetMetastoreAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsGetMetastoreAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalAccountsGetMetastoreAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsGetMetastoreAssignmentRequest =>
    unmarshalAccountsGetMetastoreAssignmentRequestSchema.parse(parseJson(json)),
};

/** Converts AccountsGetMetastoreAssignmentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsGetMetastoreAssignmentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsGetMetastoreAssignmentResponse): string =>
    jsonBigint.stringify(
      marshalAccountsGetMetastoreAssignmentResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsGetMetastoreAssignmentResponse =>
    unmarshalAccountsGetMetastoreAssignmentResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsGetMetastoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsGetMetastoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsGetMetastoreRequest): string =>
    jsonBigint.stringify(
      marshalAccountsGetMetastoreRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsGetMetastoreRequest =>
    unmarshalAccountsGetMetastoreRequestSchema.parse(parseJson(json)),
};

/** Converts AccountsGetMetastoreResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsGetMetastoreResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsGetMetastoreResponse): string =>
    jsonBigint.stringify(
      marshalAccountsGetMetastoreResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsGetMetastoreResponse =>
    unmarshalAccountsGetMetastoreResponseSchema.parse(parseJson(json)),
};

/** Converts AccountsListMetastoresRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsListMetastoresRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsListMetastoresRequest): string =>
    jsonBigint.stringify(
      marshalAccountsListMetastoresRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsListMetastoresRequest =>
    unmarshalAccountsListMetastoresRequestSchema.parse(parseJson(json)),
};

/** Converts AccountsListMetastoresResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsListMetastoresResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsListMetastoresResponse): string =>
    jsonBigint.stringify(
      marshalAccountsListMetastoresResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsListMetastoresResponse =>
    unmarshalAccountsListMetastoresResponseSchema.parse(parseJson(json)),
};

/** Converts AccountsListWorkspaceIdsForMetastoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsListWorkspaceIdsForMetastoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsListWorkspaceIdsForMetastoreRequest): string =>
    jsonBigint.stringify(
      marshalAccountsListWorkspaceIdsForMetastoreRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsListWorkspaceIdsForMetastoreRequest =>
    unmarshalAccountsListWorkspaceIdsForMetastoreRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsListWorkspaceIdsForMetastoreResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsListWorkspaceIdsForMetastoreResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsListWorkspaceIdsForMetastoreResponse): string =>
    jsonBigint.stringify(
      marshalAccountsListWorkspaceIdsForMetastoreResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsListWorkspaceIdsForMetastoreResponse =>
    unmarshalAccountsListWorkspaceIdsForMetastoreResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsUpdateMetastoreAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsUpdateMetastoreAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsUpdateMetastoreAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalAccountsUpdateMetastoreAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsUpdateMetastoreAssignmentRequest =>
    unmarshalAccountsUpdateMetastoreAssignmentRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsUpdateMetastoreAssignmentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsUpdateMetastoreAssignmentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsUpdateMetastoreAssignmentResponse): string =>
    jsonBigint.stringify(
      marshalAccountsUpdateMetastoreAssignmentResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsUpdateMetastoreAssignmentResponse =>
    unmarshalAccountsUpdateMetastoreAssignmentResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts AccountsUpdateMetastoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsUpdateMetastoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsUpdateMetastoreRequest): string =>
    jsonBigint.stringify(
      marshalAccountsUpdateMetastoreRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsUpdateMetastoreRequest =>
    unmarshalAccountsUpdateMetastoreRequestSchema.parse(parseJson(json)),
};

/** Converts AccountsUpdateMetastoreResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountsUpdateMetastoreResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountsUpdateMetastoreResponse): string =>
    jsonBigint.stringify(
      marshalAccountsUpdateMetastoreResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountsUpdateMetastoreResponse =>
    unmarshalAccountsUpdateMetastoreResponseSchema.parse(parseJson(json)),
};

/** Converts CleanRoomSecureConnectEnablement messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomSecureConnectEnablement = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomSecureConnectEnablement): string =>
    jsonBigint.stringify(
      marshalCleanRoomSecureConnectEnablementSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomSecureConnectEnablement =>
    unmarshalCleanRoomSecureConnectEnablementSchema.parse(parseJson(json)),
};

/** Converts CreateAccountsMetastore messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAccountsMetastore = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAccountsMetastore): string =>
    jsonBigint.stringify(marshalCreateAccountsMetastoreSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAccountsMetastore =>
    unmarshalCreateAccountsMetastoreSchema.parse(parseJson(json)),
};

/** Converts CreateMetastoreAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateMetastoreAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateMetastoreAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalCreateMetastoreAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateMetastoreAssignmentRequest =>
    unmarshalCreateMetastoreAssignmentRequestSchema.parse(parseJson(json)),
};

/** Converts CreateMetastoreAssignmentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateMetastoreAssignmentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateMetastoreAssignmentResponse): string =>
    jsonBigint.stringify(
      marshalCreateMetastoreAssignmentResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateMetastoreAssignmentResponse =>
    unmarshalCreateMetastoreAssignmentResponseSchema.parse(parseJson(json)),
};

/** Converts CreateMetastoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateMetastoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateMetastoreRequest): string =>
    jsonBigint.stringify(marshalCreateMetastoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateMetastoreRequest =>
    unmarshalCreateMetastoreRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteMetastoreAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteMetastoreAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteMetastoreAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalDeleteMetastoreAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteMetastoreAssignmentRequest =>
    unmarshalDeleteMetastoreAssignmentRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteMetastoreAssignmentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteMetastoreAssignmentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteMetastoreAssignmentResponse): string =>
    jsonBigint.stringify(
      marshalDeleteMetastoreAssignmentResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteMetastoreAssignmentResponse =>
    unmarshalDeleteMetastoreAssignmentResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteMetastoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteMetastoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteMetastoreRequest): string =>
    jsonBigint.stringify(marshalDeleteMetastoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteMetastoreRequest =>
    unmarshalDeleteMetastoreRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteMetastoreResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteMetastoreResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteMetastoreResponse): string =>
    jsonBigint.stringify(marshalDeleteMetastoreResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteMetastoreResponse =>
    unmarshalDeleteMetastoreResponseSchema.parse(parseJson(json)),
};

/** Converts DeltaSharingScope messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeltaSharingScope = {
  /** Returns the JSON of the message. */
  toJson: (message: DeltaSharingScope): string =>
    jsonBigint.stringify(marshalDeltaSharingScopeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeltaSharingScope =>
    unmarshalDeltaSharingScopeSchema.parse(parseJson(json)),
};

/** Converts DeltaSharingSecureConnectEnablement messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeltaSharingSecureConnectEnablement = {
  /** Returns the JSON of the message. */
  toJson: (message: DeltaSharingSecureConnectEnablement): string =>
    jsonBigint.stringify(
      marshalDeltaSharingSecureConnectEnablementSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeltaSharingSecureConnectEnablement =>
    unmarshalDeltaSharingSecureConnectEnablementSchema.parse(parseJson(json)),
};

/** Converts GetCurrentMetastoreAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCurrentMetastoreAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCurrentMetastoreAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalGetCurrentMetastoreAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCurrentMetastoreAssignmentRequest =>
    unmarshalGetCurrentMetastoreAssignmentRequestSchema.parse(parseJson(json)),
};

/** Converts GetMetastoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMetastoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMetastoreRequest): string =>
    jsonBigint.stringify(marshalGetMetastoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMetastoreRequest =>
    unmarshalGetMetastoreRequestSchema.parse(parseJson(json)),
};

/** Converts GetMetastoreSummaryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMetastoreSummaryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMetastoreSummaryRequest): string =>
    jsonBigint.stringify(
      marshalGetMetastoreSummaryRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMetastoreSummaryRequest =>
    unmarshalGetMetastoreSummaryRequestSchema.parse(parseJson(json)),
};

/** Converts GetMetastoreSummaryResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMetastoreSummaryResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMetastoreSummaryResponse): string =>
    jsonBigint.stringify(
      marshalGetMetastoreSummaryResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMetastoreSummaryResponse =>
    unmarshalGetMetastoreSummaryResponseSchema.parse(parseJson(json)),
};

/** Converts ListMetastoresRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListMetastoresRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListMetastoresRequest): string =>
    jsonBigint.stringify(marshalListMetastoresRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListMetastoresRequest =>
    unmarshalListMetastoresRequestSchema.parse(parseJson(json)),
};

/** Converts ListMetastoresResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListMetastoresResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListMetastoresResponse): string =>
    jsonBigint.stringify(marshalListMetastoresResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListMetastoresResponse =>
    unmarshalListMetastoresResponseSchema.parse(parseJson(json)),
};

/** Converts MetastoreAssignment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MetastoreAssignment = {
  /** Returns the JSON of the message. */
  toJson: (message: MetastoreAssignment): string =>
    jsonBigint.stringify(marshalMetastoreAssignmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MetastoreAssignment =>
    unmarshalMetastoreAssignmentSchema.parse(parseJson(json)),
};

/** Converts MetastoreInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MetastoreInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: MetastoreInfo): string =>
    jsonBigint.stringify(marshalMetastoreInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MetastoreInfo =>
    unmarshalMetastoreInfoSchema.parse(parseJson(json)),
};

/** Converts UndropMetastoreByIdRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UndropMetastoreByIdRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UndropMetastoreByIdRequest): string =>
    jsonBigint.stringify(
      marshalUndropMetastoreByIdRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UndropMetastoreByIdRequest =>
    unmarshalUndropMetastoreByIdRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateAccountsMetastore messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAccountsMetastore = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAccountsMetastore): string =>
    jsonBigint.stringify(marshalUpdateAccountsMetastoreSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAccountsMetastore =>
    unmarshalUpdateAccountsMetastoreSchema.parse(parseJson(json)),
};

/** Converts UpdateMetastoreAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateMetastoreAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateMetastoreAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalUpdateMetastoreAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateMetastoreAssignmentRequest =>
    unmarshalUpdateMetastoreAssignmentRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateMetastoreAssignmentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateMetastoreAssignmentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateMetastoreAssignmentResponse): string =>
    jsonBigint.stringify(
      marshalUpdateMetastoreAssignmentResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateMetastoreAssignmentResponse =>
    unmarshalUpdateMetastoreAssignmentResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateMetastoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateMetastoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateMetastoreRequest): string =>
    jsonBigint.stringify(marshalUpdateMetastoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateMetastoreRequest =>
    unmarshalUpdateMetastoreRequestSchema.parse(parseJson(json)),
};
