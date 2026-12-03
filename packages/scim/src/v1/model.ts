// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import type {JsonValue} from '@databricks/sdk-core/wkt';
import JSONBig from 'json-bigint';
import {z} from 'zod';

// parseJson reads an integer beyond 2^53 as a bigint, which a JSON number holds as a double.
const jsonValueSchema: z.ZodType<JsonValue> = z.lazy(() =>
  z.union([
    z.null(),
    z.number(),
    z.bigint().transform(v => Number(v)),
    z.string(),
    z.boolean(),
    z.record(z.string(), jsonValueSchema),
    z.array(jsonValueSchema),
  ])
);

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
export const GetSortOrder = {
  GET_SORT_ORDER_UNSPECIFIED: 'GET_SORT_ORDER_UNSPECIFIED',
  ASCENDING: 'ascending',
  DESCENDING: 'descending',
} as const;
export type GetSortOrder =
  | (typeof GetSortOrder)[keyof typeof GetSortOrder]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GroupSchema = {
  GROUP_SCHEMA_UNSPECIFIED: 'GROUP_SCHEMA_UNSPECIFIED',
  URN_IETF_PARAMS_SCIM_SCHEMAS_CORE_2_0_GROUP:
    'urn:ietf:params:scim:schemas:core:2.0:Group',
} as const;
export type GroupSchema =
  | (typeof GroupSchema)[keyof typeof GroupSchema]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ListResponseSchema = {
  LIST_RESPONSE_SCHEMA_UNSPECIFIED: 'LIST_RESPONSE_SCHEMA_UNSPECIFIED',
  URN_IETF_PARAMS_SCIM_API_MESSAGES_2_0_LIST_RESPONSE:
    'urn:ietf:params:scim:api:messages:2.0:ListResponse',
} as const;
export type ListResponseSchema =
  | (typeof ListResponseSchema)[keyof typeof ListResponseSchema]
  | (string & {});

/** Type of patch operation. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PatchOp = {
  PATCH_OP_UNSPECIFIED: 'PATCH_OP_UNSPECIFIED',
  ADD: 'add',
  REMOVE: 'remove',
  REPLACE: 'replace',
} as const;
export type PatchOp = (typeof PatchOp)[keyof typeof PatchOp] | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PatchSchema = {
  PATCH_SCHEMA_UNSPECIFIED: 'PATCH_SCHEMA_UNSPECIFIED',
  URN_IETF_PARAMS_SCIM_API_MESSAGES_2_0_PATCH_OP:
    'urn:ietf:params:scim:api:messages:2.0:PatchOp',
} as const;
export type PatchSchema =
  | (typeof PatchSchema)[keyof typeof PatchSchema]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ServicePrincipalSchema = {
  SERVICE_PRINCIPAL_SCHEMA_UNSPECIFIED: 'SERVICE_PRINCIPAL_SCHEMA_UNSPECIFIED',
  URN_IETF_PARAMS_SCIM_SCHEMAS_CORE_2_0_SERVICE_PRINCIPAL:
    'urn:ietf:params:scim:schemas:core:2.0:ServicePrincipal',
} as const;
export type ServicePrincipalSchema =
  | (typeof ServicePrincipalSchema)[keyof typeof ServicePrincipalSchema]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const UserSchema = {
  USER_SCHEMA_UNSPECIFIED: 'USER_SCHEMA_UNSPECIFIED',
  URN_IETF_PARAMS_SCIM_SCHEMAS_CORE_2_0_USER:
    'urn:ietf:params:scim:schemas:core:2.0:User',
  URN_IETF_PARAMS_SCIM_SCHEMAS_EXTENSION_WORKSPACE_2_0_USER:
    'urn:ietf:params:scim:schemas:extension:workspace:2.0:User',
} as const;
export type UserSchema =
  | (typeof UserSchema)[keyof typeof UserSchema]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AccountGetSortOrder_GetSortOrder = {
  GET_SORT_ORDER_UNSPECIFIED: 'GET_SORT_ORDER_UNSPECIFIED',
  ASCENDING: 'ascending',
  DESCENDING: 'descending',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AccountGetSortOrder_GetSortOrder =
  | (typeof AccountGetSortOrder_GetSortOrder)[keyof typeof AccountGetSortOrder_GetSortOrder]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AccountListSort_Order = {
  ORDER_UNSPECIFIED: 'ORDER_UNSPECIFIED',
  ASCENDING: 'ascending',
  DESCENDING: 'descending',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AccountListSort_Order =
  | (typeof AccountListSort_Order)[keyof typeof AccountListSort_Order]
  | (string & {});

/** Type of patch operation. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AccountPatchOp_PatchOp = {
  PATCH_OP_UNSPECIFIED: 'PATCH_OP_UNSPECIFIED',
  ADD: 'add',
  REMOVE: 'remove',
  REPLACE: 'replace',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AccountPatchOp_PatchOp =
  | (typeof AccountPatchOp_PatchOp)[keyof typeof AccountPatchOp_PatchOp]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AccountPatchSchema_PatchSchema = {
  PATCH_SCHEMA_UNSPECIFIED: 'PATCH_SCHEMA_UNSPECIFIED',
  URN_IETF_PARAMS_SCIM_API_MESSAGES_2_0_PATCH_OP:
    'urn:ietf:params:scim:api:messages:2.0:PatchOp',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AccountPatchSchema_PatchSchema =
  | (typeof AccountPatchSchema_PatchSchema)[keyof typeof AccountPatchSchema_PatchSchema]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ListSort_Order = {
  ORDER_UNSPECIFIED: 'ORDER_UNSPECIFIED',
  ASCENDING: 'ascending',
  DESCENDING: 'descending',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ListSort_Order =
  | (typeof ListSort_Order)[keyof typeof ListSort_Order]
  | (string & {});

/** Permission level */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PasswordPermission_Level = {
  LEVEL_UNSPECIFIED: 'LEVEL_UNSPECIFIED',
  CAN_USE: 'CAN_USE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PasswordPermission_Level =
  | (typeof PasswordPermission_Level)[keyof typeof PasswordPermission_Level]
  | (string & {});

export interface AccountComplexValue {
  /** Provides a human-readable name for the value, such as the display name of a group member. */
  display?: string | undefined;
  /**
   * Indicates whether this is the primary or preferred value of a multi-valued attribute. At most
   * one value can be primary.
   */
  primary?: boolean | undefined;
  /**
   * References the resource that the value refers to by its URI, such as the user, service
   * principal or group entry of a group member.
   */
  ref?: string | undefined;
  /** Indicates the function or kind of the value within a multi-valued attribute. */
  type?: string | undefined;
  /**
   * Holds the value of the attribute. For references to other resources, such as group members,
   * this is the ID of the referenced resource.
   */
  value?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AccountGetSortOrder {}

/**
 * Represents a group of users, service principals and other groups in the Databricks account.
 * Members inherit the permissions that are granted to the group.
 */
export interface AccountGroup {
  /**
   * Identifies the group by a human-readable name. The name must be unique within the account and
   * must not exceed 255 characters.
   */
  displayName?: string | undefined;
  /**
   * Identifies the group in an external identity provider. Identity providers use it to match the
   * groups they manage to Databricks groups, so it should be unique among the groups in the account.
   */
  externalId?: string | undefined;
  /** Identifies the group within Databricks. Databricks generates the ID when the group is created. */
  id?: string | undefined;
  /**
   * Lists the members of the group. Each entry identifies a user, service principal or group in the
   * account by its ID in the value sub-attribute.
   */
  members?: AccountComplexValue[] | undefined;
  /** Container for the group identifier. Workspace local versus account. */
  meta?: AccountResourceMeta | undefined;
  /**
   * Lists the account roles that are assigned to the group. The only supported role value is
   * `account_admin`.
   */
  roles?: AccountComplexValue[] | undefined;
  /** Identifies the Databricks account that the group belongs to. */
  accountId?: string | undefined;
}

/**
 * ListSortOrder and GetSortOrder share enum values, which is not supported.
 * We use nesting as a workaround.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AccountListSort {}

export interface AccountName {
  /** Family name of the <Databricks> user. */
  familyName?: string | undefined;
  /** Given name of the <Databricks> user. */
  givenName?: string | undefined;
}

export interface AccountPatch {
  /** Type of patch operation. */
  op?: AccountPatchOp_PatchOp | undefined;
  /**
   * Specifies the attribute that the operation targets, optionally with a filter that selects one
   * value of a multi-valued attribute. The path is required for remove operations. When it is
   * omitted, the operation applies to the resource itself and the value holds the attributes to add
   * or replace.
   */
  path?: string | undefined;
  /**
   * Holds the value that the operation adds or sets. Depending on the target, it is a single value,
   * a list of entries for a multi-valued attribute, or an object with the attributes to change when
   * the path is omitted. Remove operations do not need a value.
   */
  value?: JsonValue | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AccountPatchOp {}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AccountPatchSchema {}

export interface AccountResourceMeta {
  /** Identifier for group type. Can be local workspace group (`WorkspaceGroup`) or account group (`Group`). */
  resourceType?: string | undefined;
}

/**
 * Represents a service principal in the Databricks account. Service principals are identities for
 * jobs, automated tools and systems such as scripts, apps and CI/CD platforms.
 */
export interface AccountServicePrincipal {
  /**
   * Indicates whether the service principal is active. A deactivated service principal cannot
   * authenticate or access Databricks APIs, but it keeps its permissions.
   */
  active?: boolean | undefined;
  /**
   * Identifies the service principal when it authenticates to Databricks. Databricks generates
   * the application ID, except on Azure, where it can be the application ID of a Microsoft Entra
   * ID service principal.
   */
  applicationId?: string | undefined;
  /** Identifies the service principal by a human-readable name. */
  displayName?: string | undefined;
  /**
   * Identifies the service principal in an external identity provider. Identity providers use it
   * to match the service principals they manage to Databricks service principals.
   */
  externalId?: string | undefined;
  /**
   * Identifies the service principal within Databricks. Databricks generates the ID when the
   * service principal is created.
   */
  id?: string | undefined;
  /**
   * Lists the account roles that are assigned to the service principal. The only supported role
   * value is `account_admin`.
   */
  roles?: AccountComplexValue[] | undefined;
  /** Identifies the Databricks account that the service principal belongs to. */
  accountId?: string | undefined;
}

export interface AccountUser {
  /** If this user is active */
  active?: boolean | undefined;
  /** String that represents a concatenation of given and family names. For example `John Smith`. */
  displayName?: string | undefined;
  /** All the emails associated with the <Databricks> user. This attribute cannot be updated through the SCIM PATCH or PUT APIs; any supplied change is ignored. */
  emails?: AccountComplexValue[] | undefined;
  /** External ID is not currently supported. It is reserved for future use. */
  externalId?: string | undefined;
  /** <Databricks> user ID. */
  id?: string | undefined;
  name?: AccountName | undefined;
  /** Indicates if the group has the admin role. */
  roles?: AccountComplexValue[] | undefined;
  /** Email address of the <Databricks> user. This attribute cannot be updated through the SCIM PATCH or PUT APIs; any supplied change is ignored. */
  userName?: string | undefined;
  /** <Databricks> account ID */
  accountId?: string | undefined;
}

export interface ComplexValue {
  display?: string | undefined;
  primary?: boolean | undefined;
  ref?: string | undefined;
  type?: string | undefined;
  value?: string | undefined;
}

export interface CreateAccountGroupRequest {
  /**
   * Sets the human-readable name of the group. The name must be unique within the account and must
   * not exceed 255 characters.
   */
  displayName?: string | undefined;
  /** Sets the identifier of the group in an external identity provider. */
  externalId?: string | undefined;
  /** Identifies the group within Databricks. */
  id?: string | undefined;
  /**
   * Lists the members of the group. Each entry identifies a user, service principal or group in the
   * account by its ID in the value sub-attribute.
   */
  members?: AccountComplexValue[] | undefined;
  /** Container  for the group identifier. Workspace local versus account. */
  meta?: AccountResourceMeta | undefined;
  /**
   * Lists the account roles that are assigned to the group. The only supported role value is
   * `account_admin`.
   */
  roles?: AccountComplexValue[] | undefined;
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
}

export interface CreateAccountServicePrincipalRequest {
  /**
   * Indicates whether the service principal is active. A deactivated service principal cannot
   * authenticate or access Databricks APIs, but it keeps its permissions.
   */
  active?: boolean | undefined;
  /**
   * Sets the application ID of a Microsoft Entra ID service principal. Only Azure accepts this
   * field. On AWS and GCP, Databricks generates the application ID and rejects requests that set
   * it.
   */
  applicationId?: string | undefined;
  /**
   * Sets the human-readable name of the service principal. The name is required unless the
   * request sets `applicationId`.
   */
  displayName?: string | undefined;
  /** Sets the identifier of the service principal in an external identity provider. */
  externalId?: string | undefined;
  /** Identifies the service principal within Databricks. */
  id?: string | undefined;
  /**
   * Lists the account roles that are assigned to the service principal. The only supported role
   * value is `account_admin`.
   */
  roles?: AccountComplexValue[] | undefined;
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
}

export interface CreateAccountUserRequest {
  /** If this user is active */
  active?: boolean | undefined;
  /** String that represents a concatenation of given and family names. For example `John Smith`. */
  displayName?: string | undefined;
  /** All the emails associated with the <Databricks> user. */
  emails?: AccountComplexValue[] | undefined;
  /** External ID is not currently supported. It is reserved for future use. */
  externalId?: string | undefined;
  /** <Databricks> user ID. */
  id?: string | undefined;
  name?: AccountName | undefined;
  /** Indicates if the group has the admin role. */
  roles?: AccountComplexValue[] | undefined;
  /** Email address of the <Databricks> user. */
  userName?: string | undefined;
  /** <Databricks> account ID */
  accountId?: string | undefined;
}

export interface CreateGroupRequest {
  /** String that represents a human-readable group name */
  displayName?: string | undefined;
  /** Entitlements assigned to the group. See [assigning entitlements](https://docs.databricks.com/administration-guide/users-groups/index.html#assigning-entitlements) for a full list of supported values. */
  entitlements?: ComplexValue[] | undefined;
  externalId?: string | undefined;
  groups?: ComplexValue[] | undefined;
  /** <Databricks> group ID */
  id?: string | undefined;
  members?: ComplexValue[] | undefined;
  /** Container  for the group identifier. Workspace local versus account. */
  meta?: ResourceMeta | undefined;
  /** Corresponds to AWS instance profile/arn role. */
  roles?: ComplexValue[] | undefined;
  /** The schema of the group. */
  schemas?: GroupSchema[] | undefined;
}

export interface CreateServicePrincipalRequest {
  /** If this user is active */
  active?: boolean | undefined;
  /** UUID relating to the service principal */
  applicationId?: string | undefined;
  /** String that represents a concatenation of given and family names. */
  displayName?: string | undefined;
  /** Entitlements assigned to the service principal. See [assigning entitlements](https://docs.databricks.com/administration-guide/users-groups/index.html#assigning-entitlements) for a full list of supported values. */
  entitlements?: ComplexValue[] | undefined;
  externalId?: string | undefined;
  groups?: ComplexValue[] | undefined;
  /** <Databricks> service principal ID. */
  id?: string | undefined;
  /** Corresponds to AWS instance profile/arn role. */
  roles?: ComplexValue[] | undefined;
  /** The schema of the List response. */
  schemas?: ServicePrincipalSchema[] | undefined;
}

export interface CreateUserRequest {
  /** If this user is active */
  active?: boolean | undefined;
  /** String that represents a concatenation of given and family names. For example `John Smith`. This field cannot be updated through the Workspace SCIM APIs when [identity federation is enabled](https://docs.databricks.com/administration-guide/users-groups/best-practices.html#enable-identity-federation). Use Account SCIM APIs to update `displayName`. */
  displayName?: string | undefined;
  /** All the emails associated with the <Databricks> user. */
  emails?: ComplexValue[] | undefined;
  /** Entitlements assigned to the user. See [assigning entitlements](https://docs.databricks.com/administration-guide/users-groups/index.html#assigning-entitlements) for a full list of supported values. */
  entitlements?: ComplexValue[] | undefined;
  /** External ID is not currently supported. It is reserved for future use. */
  externalId?: string | undefined;
  groups?: ComplexValue[] | undefined;
  /** <Databricks> user ID. */
  id?: string | undefined;
  name?: Name | undefined;
  /** Corresponds to AWS instance profile/arn role. */
  roles?: ComplexValue[] | undefined;
  /** The schema of the user. */
  schemas?: UserSchema[] | undefined;
  /** Email address of the <Databricks> user. */
  userName?: string | undefined;
}

/** Delete a group */
export interface DeleteAccountGroupRequest {
  /** Unique ID for a group in the Databricks account. */
  id?: string | undefined;
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
}

/** Delete a service principal */
export interface DeleteAccountServicePrincipalRequest {
  /** Unique ID for a service principal in the <Databricks> account. */
  id?: string | undefined;
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
}

/** Delete a user */
export interface DeleteAccountUserRequest {
  /** Unique ID for a user in the <Databricks> account. */
  id?: string | undefined;
  /** <Databricks> account ID */
  accountId?: string | undefined;
}

/** Delete a group */
export interface DeleteGroupRequest {
  /** Unique ID for a group in the <Databricks> workspace. */
  id?: string | undefined;
}

/** Delete a service principal */
export interface DeleteServicePrincipalRequest {
  /** Unique ID for a service principal in the <Databricks> workspace. */
  id?: string | undefined;
}

/** Delete a user */
export interface DeleteUserRequest {
  /** Unique ID for a user in the <Databricks> workspace. */
  id?: string | undefined;
}

/** Get group details */
export interface GetAccountGroupRequest {
  /** Unique ID for a group in the Databricks account. */
  id?: string | undefined;
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
}

/** Get service principal details */
export interface GetAccountServicePrincipalRequest {
  /** Unique ID for a service principal in the <Databricks> account. */
  id?: string | undefined;
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
}

/** Get user details */
export interface GetAccountUserRequest {
  /** Comma-separated list of attributes to return in response. */
  attributes?: string | undefined;
  /** Desired number of results per page. Default is 10000. */
  count?: number | undefined;
  /** Comma-separated list of attributes to exclude in response. */
  excludedAttributes?: string | undefined;
  /** Query by which the results have to be filtered. Supported operators are equals(`eq`), contains(`co`), starts with(`sw`) and not equals(`ne`). Additionally, simple expressions can be formed using logical operators - `and` and `or`. The [SCIM RFC](https://tools.ietf.org/html/rfc7644#section-3.4.2.2) has more details but we currently only support simple expressions. */
  filter?: string | undefined;
  /** Unique ID for a user in the <Databricks> account. */
  id?: string | undefined;
  /** Attribute to sort the results. Multi-part paths are supported. For example, `userName`, `name.givenName`, and `emails`. */
  sortBy?: string | undefined;
  /** The order to sort the results. */
  sortOrder?: AccountGetSortOrder_GetSortOrder | undefined;
  /** Specifies the index of the first result. First item is number 1. */
  startIndex?: number | undefined;
  /** <Databricks> account ID */
  accountId?: string | undefined;
}

/** Get group details */
export interface GetGroupRequest {
  /** Unique ID for a group in the <Databricks> workspace. */
  id?: string | undefined;
}

/** Get object permission levels */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetPasswordPermissionLevelsRequest {}

export interface GetPasswordPermissionLevelsResponse {
  /** Specific permission levels */
  permissionLevels?: PasswordPermissionsDescription[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetPasswordPermissionsRequest {}

/** Get service principal details */
export interface GetServicePrincipalRequest {
  /** Unique ID for a service principal in the <Databricks> workspace. */
  id?: string | undefined;
}

/** Get user details */
export interface GetUserRequest {
  /** Comma-separated list of attributes to return in response. */
  attributes?: string | undefined;
  /** Desired number of results per page. */
  count?: number | undefined;
  /** Comma-separated list of attributes to exclude in response. */
  excludedAttributes?: string | undefined;
  /** Query by which the results have to be filtered. Supported operators are equals(`eq`), contains(`co`), starts with(`sw`) and not equals(`ne`). Additionally, simple expressions can be formed using logical operators - `and` and `or`. The [SCIM RFC](https://tools.ietf.org/html/rfc7644#section-3.4.2.2) has more details but we currently only support simple expressions. */
  filter?: string | undefined;
  /** Unique ID for a user in the <Databricks> workspace. */
  id?: string | undefined;
  /** Attribute to sort the results. Multi-part paths are supported. For example, `userName`, `name.givenName`, and `emails`. */
  sortBy?: string | undefined;
  /** The order to sort the results. */
  sortOrder?: GetSortOrder | undefined;
  /** Specifies the index of the first result. First item is number 1. */
  startIndex?: number | undefined;
}

export interface Group {
  /** String that represents a human-readable group name */
  displayName?: string | undefined;
  /** Entitlements assigned to the group. See [assigning entitlements](https://docs.databricks.com/administration-guide/users-groups/index.html#assigning-entitlements) for a full list of supported values. */
  entitlements?: ComplexValue[] | undefined;
  /** external_id should be unique for identifying groups */
  externalId?: string | undefined;
  groups?: ComplexValue[] | undefined;
  /** <Databricks> group ID */
  id?: string | undefined;
  members?: ComplexValue[] | undefined;
  /** Container for the group identifier. Workspace local versus account. */
  meta?: ResourceMeta | undefined;
  /** Corresponds to AWS instance profile/arn role. */
  roles?: ComplexValue[] | undefined;
  /** The schema of the group. */
  schemas?: GroupSchema[] | undefined;
}

/** List group details */
export interface ListAccountGroupsRequest {
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
  /** Query by which the results have to be filtered. Supported operators are equals(`eq`), contains(`co`), starts with(`sw`) and not equals(`ne`). Additionally, simple expressions can be formed using logical operators - `and` and `or`. The [SCIM RFC](https://tools.ietf.org/html/rfc7644#section-3.4.2.2) has more details but we currently only support simple expressions. */
  filter?: string | undefined;
  /** Comma-separated list of attributes to return in response. */
  attributes?: string | undefined;
  /** Comma-separated list of attributes to exclude in response. */
  excludedAttributes?: string | undefined;
  /** Specifies the index of the first result. First item is number 1. */
  startIndex?: bigint | undefined;
  /** Specifies the number of results per page. When omitted, the server uses its default page size. */
  count?: bigint | undefined;
  /** Attribute to sort the results. */
  sortBy?: string | undefined;
  /** The order to sort the results. */
  sortOrder?: AccountListSort_Order | undefined;
}

export interface ListAccountGroupsResponse {
  /** Total results returned in the response. */
  itemsPerPage?: number | undefined;
  /** Group objects returned in the response. */
  resources?: AccountGroup[] | undefined;
  /** Starting index of all the results that matched the request filters. First item is number 1. */
  startIndex?: bigint | undefined;
  /** Total results that match the request filters. */
  totalResults?: number | undefined;
}

/** List service principals */
export interface ListAccountServicePrincipalsRequest {
  /** Comma-separated list of attributes to return in response. */
  attributes?: string | undefined;
  /** Desired number of results per page. Default is 10000. */
  count?: bigint | undefined;
  /** Comma-separated list of attributes to exclude in response. */
  excludedAttributes?: string | undefined;
  /** Query by which the results have to be filtered. Supported operators are equals(`eq`), contains(`co`), starts with(`sw`) and not equals(`ne`). Additionally, simple expressions can be formed using logical operators - `and` and `or`. The [SCIM RFC](https://tools.ietf.org/html/rfc7644#section-3.4.2.2) has more details but we currently only support simple expressions. */
  filter?: string | undefined;
  /** Attribute to sort the results. */
  sortBy?: string | undefined;
  /** The order to sort the results. */
  sortOrder?: AccountListSort_Order | undefined;
  /** Specifies the index of the first result. First item is number 1. */
  startIndex?: bigint | undefined;
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
}

export interface ListAccountServicePrincipalsResponse {
  /** Total results returned in the response. */
  itemsPerPage?: number | undefined;
  /** Lists the service principals that are returned in the response. */
  resources?: AccountServicePrincipal[] | undefined;
  /** Starting index of all the results that matched the request filters. First item is number 1. */
  startIndex?: bigint | undefined;
  /** Total results that match the request filters. */
  totalResults?: number | undefined;
}

/** List users */
export interface ListAccountUsersRequest {
  /** Comma-separated list of attributes to return in response. */
  attributes?: string | undefined;
  /** Desired number of results per page. Default is 10000. */
  count?: bigint | undefined;
  /** Comma-separated list of attributes to exclude in response. */
  excludedAttributes?: string | undefined;
  /** Query by which the results have to be filtered. Supported operators are equals(`eq`), contains(`co`), starts with(`sw`) and not equals(`ne`). Additionally, simple expressions can be formed using logical operators - `and` and `or`. The [SCIM RFC](https://tools.ietf.org/html/rfc7644#section-3.4.2.2) has more details but we currently only support simple expressions. */
  filter?: string | undefined;
  /** Attribute to sort the results. Multi-part paths are supported. For example, `userName`, `name.givenName`, and `emails`. */
  sortBy?: string | undefined;
  /** The order to sort the results. */
  sortOrder?: AccountListSort_Order | undefined;
  /** Specifies the index of the first result. First item is number 1. */
  startIndex?: bigint | undefined;
  /** <Databricks> account ID */
  accountId?: string | undefined;
}

export interface ListAccountUsersResponse {
  /** Total results returned in the response. */
  itemsPerPage?: number | undefined;
  /** User objects returned in the response. */
  resources?: AccountUser[] | undefined;
  /** Starting index of all the results that matched the request filters. First item is number 1. */
  startIndex?: bigint | undefined;
  /** Total results that match the request filters. */
  totalResults?: number | undefined;
}

/** List group details */
export interface ListGroupsRequest {
  /** Query by which the results have to be filtered. Supported operators are equals(`eq`), contains(`co`), starts with(`sw`) and not equals(`ne`). Additionally, simple expressions can be formed using logical operators - `and` and `or`. The [SCIM RFC](https://tools.ietf.org/html/rfc7644#section-3.4.2.2) has more details but we currently only support simple expressions. */
  filter?: string | undefined;
  /** Comma-separated list of attributes to return in response. */
  attributes?: string | undefined;
  /** Comma-separated list of attributes to exclude in response. */
  excludedAttributes?: string | undefined;
  /** Specifies the index of the first result. First item is number 1. */
  startIndex?: bigint | undefined;
  /** Desired number of results per page. */
  count?: bigint | undefined;
  /** Attribute to sort the results. */
  sortBy?: string | undefined;
  /** The order to sort the results. */
  sortOrder?: ListSort_Order | undefined;
}

export interface ListGroupsResponse {
  /** Total results returned in the response. */
  itemsPerPage?: number | undefined;
  /** User objects returned in the response. */
  resources?: Group[] | undefined;
  /** The schema of the service principal. */
  schemas?: ListResponseSchema[] | undefined;
  /** Starting index of all the results that matched the request filters. First item is number 1. */
  startIndex?: bigint | undefined;
  /** Total results that match the request filters. */
  totalResults?: number | undefined;
}

export interface ListServicePrincipalResponse {
  /** Total results returned in the response. */
  itemsPerPage?: number | undefined;
  /** User objects returned in the response. */
  resources?: ServicePrincipal[] | undefined;
  /** The schema of the List response. */
  schemas?: ListResponseSchema[] | undefined;
  /** Starting index of all the results that matched the request filters. First item is number 1. */
  startIndex?: bigint | undefined;
  /** Total results that match the request filters. */
  totalResults?: number | undefined;
}

/** List service principals */
export interface ListServicePrincipalsRequest {
  /** Comma-separated list of attributes to return in response. */
  attributes?: string | undefined;
  /** Desired number of results per page. */
  count?: bigint | undefined;
  /** Comma-separated list of attributes to exclude in response. */
  excludedAttributes?: string | undefined;
  /** Query by which the results have to be filtered. Supported operators are equals(`eq`), contains(`co`), starts with(`sw`) and not equals(`ne`). Additionally, simple expressions can be formed using logical operators - `and` and `or`. The [SCIM RFC](https://tools.ietf.org/html/rfc7644#section-3.4.2.2) has more details but we currently only support simple expressions. */
  filter?: string | undefined;
  /** Attribute to sort the results. */
  sortBy?: string | undefined;
  /** The order to sort the results. */
  sortOrder?: ListSort_Order | undefined;
  /** Specifies the index of the first result. First item is number 1. */
  startIndex?: bigint | undefined;
}

/**
 * ListSortOrder and GetSortOrder share enum values, which is not supported.
 * We use nesting as a workaround.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ListSort {}

/** List users */
export interface ListUsersRequest {
  /** Comma-separated list of attributes to return in response. */
  attributes?: string | undefined;
  /** Desired number of results per page. */
  count?: bigint | undefined;
  /** Comma-separated list of attributes to exclude in response. */
  excludedAttributes?: string | undefined;
  /** Query by which the results have to be filtered. Supported operators are equals(`eq`), contains(`co`), starts with(`sw`) and not equals(`ne`). Additionally, simple expressions can be formed using logical operators - `and` and `or`. The [SCIM RFC](https://tools.ietf.org/html/rfc7644#section-3.4.2.2) has more details but we currently only support simple expressions. */
  filter?: string | undefined;
  /** Attribute to sort the results. Multi-part paths are supported. For example, `userName`, `name.givenName`, and `emails`. */
  sortBy?: string | undefined;
  /** The order to sort the results. */
  sortOrder?: ListSort_Order | undefined;
  /** Specifies the index of the first result. First item is number 1. */
  startIndex?: bigint | undefined;
}

export interface ListUsersResponse {
  /** Total results returned in the response. */
  itemsPerPage?: number | undefined;
  /** User objects returned in the response. */
  resources?: User[] | undefined;
  /** The schema of the List response. */
  schemas?: ListResponseSchema[] | undefined;
  /** Starting index of all the results that matched the request filters. First item is number 1. */
  startIndex?: bigint | undefined;
  /** Total results that match the request filters. */
  totalResults?: number | undefined;
}

export interface MeRequest {
  /** Comma-separated list of attributes to return in response. */
  attributes?: string | undefined;
  /** Comma-separated list of attributes to exclude in response. */
  excludedAttributes?: string | undefined;
}

export interface Name {
  /** Family name of the <Databricks> user. */
  familyName?: string | undefined;
  /** Given name of the <Databricks> user. */
  givenName?: string | undefined;
}

export interface PasswordAccessControlRequest {
  /** name of the group */
  groupName?: string | undefined;
  /** Permission level */
  permissionLevel?: PasswordPermission_Level | undefined;
  /** application ID of a service principal */
  servicePrincipalName?: string | undefined;
  /** name of the user */
  userName?: string | undefined;
}

export interface PasswordAccessControlResponse {
  /** All permissions. */
  allPermissions?: PasswordPermission[] | undefined;
  /** Display name of the user or service principal. */
  displayName?: string | undefined;
  /** name of the group */
  groupName?: string | undefined;
  /** Name of the service principal. */
  servicePrincipalName?: string | undefined;
  /** name of the user */
  userName?: string | undefined;
}

export interface PasswordPermission {
  inherited?: boolean | undefined;
  inheritedFromObject?: string[] | undefined;
  /** Permission level */
  permissionLevel?: PasswordPermission_Level | undefined;
}

export interface PasswordPermissions {
  accessControlList?: PasswordAccessControlResponse[] | undefined;
  objectId?: string | undefined;
  objectType?: string | undefined;
}

export interface PasswordPermissionsDescription {
  description?: string | undefined;
  /** Permission level */
  permissionLevel?: PasswordPermission_Level | undefined;
}

export interface PasswordPermissionsRequest {
  accessControlList?: PasswordAccessControlRequest[] | undefined;
}

export interface Patch {
  /** Type of patch operation. */
  op?: PatchOp | undefined;
  /** Selection of patch operation */
  path?: string | undefined;
  /** Value to modify */
  value?: JsonValue | undefined;
}

export interface PatchAccountGroupRequest {
  /** Unique ID for a group in the Databricks account. */
  id?: string | undefined;
  /** Lists the patch operations to apply to the group. */
  operations?: AccountPatch[] | undefined;
  /** The schema of the patch request. Must be ["urn:ietf:params:scim:api:messages:2.0:PatchOp"]. */
  schemas?: AccountPatchSchema_PatchSchema[] | undefined;
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
}

export interface PatchAccountServicePrincipalRequest {
  /** Unique ID for a service principal in the Databricks account. */
  id?: string | undefined;
  /** Lists the patch operations to apply to the service principal. */
  operations?: AccountPatch[] | undefined;
  /** The schema of the patch request. Must be ["urn:ietf:params:scim:api:messages:2.0:PatchOp"]. */
  schemas?: AccountPatchSchema_PatchSchema[] | undefined;
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
}

export interface PatchAccountUserRequest {
  /** Unique ID in the <Databricks> workspace. */
  id?: string | undefined;
  operations?: AccountPatch[] | undefined;
  /** The schema of the patch request. Must be ["urn:ietf:params:scim:api:messages:2.0:PatchOp"]. */
  schemas?: AccountPatchSchema_PatchSchema[] | undefined;
  /** <Databricks> account ID */
  accountId?: string | undefined;
}

export interface PatchGroupRequest {
  /** Unique ID in the <Databricks> workspace. */
  id?: string | undefined;
  operations?: Patch[] | undefined;
  /** The schema of the patch request. Must be ["urn:ietf:params:scim:api:messages:2.0:PatchOp"]. */
  schemas?: PatchSchema[] | undefined;
}

export interface PatchServicePrincipalRequest {
  /** Unique ID in the <Databricks> workspace. */
  id?: string | undefined;
  operations?: Patch[] | undefined;
  /** The schema of the patch request. Must be ["urn:ietf:params:scim:api:messages:2.0:PatchOp"]. */
  schemas?: PatchSchema[] | undefined;
}

export interface PatchUserRequest {
  /** Unique ID in the <Databricks> workspace. */
  id?: string | undefined;
  operations?: Patch[] | undefined;
  /** The schema of the patch request. Must be ["urn:ietf:params:scim:api:messages:2.0:PatchOp"]. */
  schemas?: PatchSchema[] | undefined;
}

export interface ResourceMeta {
  /** Identifier for group type. Can be local workspace group (`WorkspaceGroup`) or account group (`Group`). */
  resourceType?: string | undefined;
}

export interface ServicePrincipal {
  /** If this user is active */
  active?: boolean | undefined;
  /** UUID relating to the service principal */
  applicationId?: string | undefined;
  /** String that represents a concatenation of given and family names. */
  displayName?: string | undefined;
  /** Entitlements assigned to the service principal. See [assigning entitlements](https://docs.databricks.com/administration-guide/users-groups/index.html#assigning-entitlements) for a full list of supported values. */
  entitlements?: ComplexValue[] | undefined;
  externalId?: string | undefined;
  groups?: ComplexValue[] | undefined;
  /** <Databricks> service principal ID. */
  id?: string | undefined;
  /** Corresponds to AWS instance profile/arn role. */
  roles?: ComplexValue[] | undefined;
  /** The schema of the List response. */
  schemas?: ServicePrincipalSchema[] | undefined;
}

export interface UpdateAccountGroupRequest {
  /**
   * Sets the human-readable name of the group. The name must be unique within the account and must
   * not exceed 255 characters.
   */
  displayName?: string | undefined;
  /** Sets the identifier of the group in an external identity provider. */
  externalId?: string | undefined;
  /** Identifies the group within Databricks. */
  id?: string | undefined;
  /**
   * Lists the members of the group. Each entry identifies a user, service principal or group in the
   * account by its ID in the value sub-attribute.
   */
  members?: AccountComplexValue[] | undefined;
  /** Container  for the group identifier. Workspace local versus account. */
  meta?: AccountResourceMeta | undefined;
  /**
   * Lists the account roles that are assigned to the group. The only supported role value is
   * `account_admin`.
   */
  roles?: AccountComplexValue[] | undefined;
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
}

export interface UpdateAccountServicePrincipalRequest {
  /**
   * Indicates whether the service principal is active. A deactivated service principal cannot
   * authenticate or access Databricks APIs, but it keeps its permissions.
   */
  active?: boolean | undefined;
  /**
   * Sets the application ID of a Microsoft Entra ID service principal. Only Azure accepts this
   * field. On AWS and GCP, Databricks generates the application ID and rejects requests that set
   * it.
   */
  applicationId?: string | undefined;
  /**
   * Sets the human-readable name of the service principal. The name is required unless the
   * request sets `applicationId`.
   */
  displayName?: string | undefined;
  /** Sets the identifier of the service principal in an external identity provider. */
  externalId?: string | undefined;
  /** Identifies the service principal within Databricks. */
  id?: string | undefined;
  /**
   * Lists the account roles that are assigned to the service principal. The only supported role
   * value is `account_admin`.
   */
  roles?: AccountComplexValue[] | undefined;
  /** Identifies the Databricks account. */
  accountId?: string | undefined;
}

export interface UpdateAccountUserRequest {
  /** If this user is active */
  active?: boolean | undefined;
  /** String that represents a concatenation of given and family names. For example `John Smith`. */
  displayName?: string | undefined;
  /** All the emails associated with the <Databricks> user. This attribute cannot be updated through the SCIM PATCH or PUT APIs; any supplied change is ignored. */
  emails?: AccountComplexValue[] | undefined;
  /** External ID is not currently supported. It is reserved for future use. */
  externalId?: string | undefined;
  /** <Databricks> user ID. */
  id?: string | undefined;
  name?: AccountName | undefined;
  /** Indicates if the group has the admin role. */
  roles?: AccountComplexValue[] | undefined;
  /** Email address of the <Databricks> user. This attribute cannot be updated through the SCIM PATCH or PUT APIs; any supplied change is ignored. */
  userName?: string | undefined;
  /** <Databricks> account ID */
  accountId?: string | undefined;
}

export interface UpdateGroupRequest {
  /** String that represents a human-readable group name */
  displayName?: string | undefined;
  /** Entitlements assigned to the group. See [assigning entitlements](https://docs.databricks.com/administration-guide/users-groups/index.html#assigning-entitlements) for a full list of supported values. */
  entitlements?: ComplexValue[] | undefined;
  externalId?: string | undefined;
  groups?: ComplexValue[] | undefined;
  /** <Databricks> group ID */
  id?: string | undefined;
  members?: ComplexValue[] | undefined;
  /** Container  for the group identifier. Workspace local versus account. */
  meta?: ResourceMeta | undefined;
  /** Corresponds to AWS instance profile/arn role. */
  roles?: ComplexValue[] | undefined;
  /** The schema of the group. */
  schemas?: GroupSchema[] | undefined;
}

export interface UpdateServicePrincipalRequest {
  /** If this user is active */
  active?: boolean | undefined;
  /** UUID relating to the service principal */
  applicationId?: string | undefined;
  /** String that represents a concatenation of given and family names. */
  displayName?: string | undefined;
  /** Entitlements assigned to the service principal. See [assigning entitlements](https://docs.databricks.com/administration-guide/users-groups/index.html#assigning-entitlements) for a full list of supported values. */
  entitlements?: ComplexValue[] | undefined;
  externalId?: string | undefined;
  groups?: ComplexValue[] | undefined;
  /** <Databricks> service principal ID. */
  id?: string | undefined;
  /** Corresponds to AWS instance profile/arn role. */
  roles?: ComplexValue[] | undefined;
  /** The schema of the List response. */
  schemas?: ServicePrincipalSchema[] | undefined;
}

export interface UpdateUserRequest {
  /** If this user is active */
  active?: boolean | undefined;
  /** String that represents a concatenation of given and family names. For example `John Smith`. This field cannot be updated through the Workspace SCIM APIs when [identity federation is enabled](https://docs.databricks.com/administration-guide/users-groups/best-practices.html#enable-identity-federation). Use Account SCIM APIs to update `displayName`. */
  displayName?: string | undefined;
  /** All the emails associated with the <Databricks> user. This attribute cannot be updated through the SCIM PATCH or PUT APIs; any supplied change is ignored. */
  emails?: ComplexValue[] | undefined;
  /** Entitlements assigned to the user. See [assigning entitlements](https://docs.databricks.com/administration-guide/users-groups/index.html#assigning-entitlements) for a full list of supported values. */
  entitlements?: ComplexValue[] | undefined;
  /** External ID is not currently supported. It is reserved for future use. */
  externalId?: string | undefined;
  groups?: ComplexValue[] | undefined;
  /** <Databricks> user ID. */
  id?: string | undefined;
  name?: Name | undefined;
  /** Corresponds to AWS instance profile/arn role. */
  roles?: ComplexValue[] | undefined;
  /** The schema of the user. */
  schemas?: UserSchema[] | undefined;
  /** Email address of the <Databricks> user. This attribute cannot be updated through the SCIM PATCH or PUT APIs; any supplied change is ignored. */
  userName?: string | undefined;
}

export interface User {
  /** If this user is active */
  active?: boolean | undefined;
  /** String that represents a concatenation of given and family names. For example `John Smith`. This field cannot be updated through the Workspace SCIM APIs when [identity federation is enabled](https://docs.databricks.com/administration-guide/users-groups/best-practices.html#enable-identity-federation). Use Account SCIM APIs to update `displayName`. */
  displayName?: string | undefined;
  /** All the emails associated with the <Databricks> user. This attribute cannot be updated through the SCIM PATCH or PUT APIs; any supplied change is ignored. */
  emails?: ComplexValue[] | undefined;
  /** Entitlements assigned to the user. See [assigning entitlements](https://docs.databricks.com/administration-guide/users-groups/index.html#assigning-entitlements) for a full list of supported values. */
  entitlements?: ComplexValue[] | undefined;
  /** External ID is not currently supported. It is reserved for future use. */
  externalId?: string | undefined;
  groups?: ComplexValue[] | undefined;
  /** <Databricks> user ID. */
  id?: string | undefined;
  name?: Name | undefined;
  /** Corresponds to AWS instance profile/arn role. */
  roles?: ComplexValue[] | undefined;
  /** The schema of the user. */
  schemas?: UserSchema[] | undefined;
  /** Email address of the <Databricks> user. This attribute cannot be updated through the SCIM PATCH or PUT APIs; any supplied change is ignored. */
  userName?: string | undefined;
}

export const unmarshalAccountComplexValueSchema: z.ZodType<AccountComplexValue> =
  z
    .object({
      display: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      primary: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      $ref: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      display: d.display,
      primary: d.primary,
      ref: d.$ref,
      type: d.type,
      value: d.value,
    }));

export const unmarshalAccountGetSortOrderSchema: z.ZodType<AccountGetSortOrder> =
  z.object({});

export const unmarshalAccountGroupSchema: z.ZodType<AccountGroup> = z
  .object({
    displayName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    externalId: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    members: z
      .array(z.lazy(() => unmarshalAccountComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    meta: z
      .lazy(() => unmarshalAccountResourceMetaSchema)
      .nullish()
      .transform(v => v ?? undefined),
    roles: z
      .array(z.lazy(() => unmarshalAccountComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    account_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    displayName: d.displayName,
    externalId: d.externalId,
    id: d.id,
    members: d.members,
    meta: d.meta,
    roles: d.roles,
    accountId: d.account_id,
  }));

export const unmarshalAccountListSortSchema: z.ZodType<AccountListSort> =
  z.object({});

export const unmarshalAccountNameSchema: z.ZodType<AccountName> = z
  .object({
    familyName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    givenName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    familyName: d.familyName,
    givenName: d.givenName,
  }));

export const unmarshalAccountPatchSchema: z.ZodType<AccountPatch> = z
  .object({
    op: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: jsonValueSchema.optional(),
  })
  .transform(d => ({
    op: d.op,
    path: d.path,
    value: d.value,
  }));

export const unmarshalAccountPatchOpSchema: z.ZodType<AccountPatchOp> =
  z.object({});

export const unmarshalAccountPatchSchemaSchema: z.ZodType<AccountPatchSchema> =
  z.object({});

export const unmarshalAccountResourceMetaSchema: z.ZodType<AccountResourceMeta> =
  z
    .object({
      resourceType: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      resourceType: d.resourceType,
    }));

export const unmarshalAccountServicePrincipalSchema: z.ZodType<AccountServicePrincipal> =
  z
    .object({
      active: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      applicationId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      displayName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      externalId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      roles: z
        .array(z.lazy(() => unmarshalAccountComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      active: d.active,
      applicationId: d.applicationId,
      displayName: d.displayName,
      externalId: d.externalId,
      id: d.id,
      roles: d.roles,
      accountId: d.account_id,
    }));

export const unmarshalAccountUserSchema: z.ZodType<AccountUser> = z
  .object({
    active: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    displayName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    emails: z
      .array(z.lazy(() => unmarshalAccountComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    externalId: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .lazy(() => unmarshalAccountNameSchema)
      .nullish()
      .transform(v => v ?? undefined),
    roles: z
      .array(z.lazy(() => unmarshalAccountComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    userName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    account_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    active: d.active,
    displayName: d.displayName,
    emails: d.emails,
    externalId: d.externalId,
    id: d.id,
    name: d.name,
    roles: d.roles,
    userName: d.userName,
    accountId: d.account_id,
  }));

export const unmarshalComplexValueSchema: z.ZodType<ComplexValue> = z
  .object({
    display: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    primary: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    $ref: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    display: d.display,
    primary: d.primary,
    ref: d.$ref,
    type: d.type,
    value: d.value,
  }));

export const unmarshalCreateAccountGroupRequestSchema: z.ZodType<CreateAccountGroupRequest> =
  z
    .object({
      displayName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      externalId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      members: z
        .array(z.lazy(() => unmarshalAccountComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      meta: z
        .lazy(() => unmarshalAccountResourceMetaSchema)
        .nullish()
        .transform(v => v ?? undefined),
      roles: z
        .array(z.lazy(() => unmarshalAccountComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      displayName: d.displayName,
      externalId: d.externalId,
      id: d.id,
      members: d.members,
      meta: d.meta,
      roles: d.roles,
      accountId: d.account_id,
    }));

export const unmarshalCreateAccountServicePrincipalRequestSchema: z.ZodType<CreateAccountServicePrincipalRequest> =
  z
    .object({
      active: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      applicationId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      displayName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      externalId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      roles: z
        .array(z.lazy(() => unmarshalAccountComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      active: d.active,
      applicationId: d.applicationId,
      displayName: d.displayName,
      externalId: d.externalId,
      id: d.id,
      roles: d.roles,
      accountId: d.account_id,
    }));

export const unmarshalCreateAccountUserRequestSchema: z.ZodType<CreateAccountUserRequest> =
  z
    .object({
      active: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      displayName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      emails: z
        .array(z.lazy(() => unmarshalAccountComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      externalId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .lazy(() => unmarshalAccountNameSchema)
        .nullish()
        .transform(v => v ?? undefined),
      roles: z
        .array(z.lazy(() => unmarshalAccountComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      userName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      active: d.active,
      displayName: d.displayName,
      emails: d.emails,
      externalId: d.externalId,
      id: d.id,
      name: d.name,
      roles: d.roles,
      userName: d.userName,
      accountId: d.account_id,
    }));

export const unmarshalCreateGroupRequestSchema: z.ZodType<CreateGroupRequest> =
  z
    .object({
      displayName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entitlements: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      externalId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      groups: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      members: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      meta: z
        .lazy(() => unmarshalResourceMetaSchema)
        .nullish()
        .transform(v => v ?? undefined),
      roles: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      schemas: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      displayName: d.displayName,
      entitlements: d.entitlements,
      externalId: d.externalId,
      groups: d.groups,
      id: d.id,
      members: d.members,
      meta: d.meta,
      roles: d.roles,
      schemas: d.schemas,
    }));

export const unmarshalCreateServicePrincipalRequestSchema: z.ZodType<CreateServicePrincipalRequest> =
  z
    .object({
      active: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      applicationId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      displayName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entitlements: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      externalId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      groups: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      roles: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      schemas: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      active: d.active,
      applicationId: d.applicationId,
      displayName: d.displayName,
      entitlements: d.entitlements,
      externalId: d.externalId,
      groups: d.groups,
      id: d.id,
      roles: d.roles,
      schemas: d.schemas,
    }));

export const unmarshalCreateUserRequestSchema: z.ZodType<CreateUserRequest> = z
  .object({
    active: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    displayName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    emails: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    entitlements: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    externalId: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    groups: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .lazy(() => unmarshalNameSchema)
      .nullish()
      .transform(v => v ?? undefined),
    roles: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    schemas: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    userName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    active: d.active,
    displayName: d.displayName,
    emails: d.emails,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    name: d.name,
    roles: d.roles,
    schemas: d.schemas,
    userName: d.userName,
  }));

export const unmarshalDeleteAccountGroupRequestSchema: z.ZodType<DeleteAccountGroupRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      accountId: d.account_id,
    }));

export const unmarshalDeleteAccountServicePrincipalRequestSchema: z.ZodType<DeleteAccountServicePrincipalRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      accountId: d.account_id,
    }));

export const unmarshalDeleteAccountUserRequestSchema: z.ZodType<DeleteAccountUserRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      accountId: d.account_id,
    }));

export const unmarshalDeleteGroupRequestSchema: z.ZodType<DeleteGroupRequest> =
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

export const unmarshalDeleteServicePrincipalRequestSchema: z.ZodType<DeleteServicePrincipalRequest> =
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

export const unmarshalDeleteUserRequestSchema: z.ZodType<DeleteUserRequest> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
  }));

export const unmarshalGetAccountGroupRequestSchema: z.ZodType<GetAccountGroupRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      accountId: d.account_id,
    }));

export const unmarshalGetAccountServicePrincipalRequestSchema: z.ZodType<GetAccountServicePrincipalRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      accountId: d.account_id,
    }));

export const unmarshalGetAccountUserRequestSchema: z.ZodType<GetAccountUserRequest> =
  z
    .object({
      attributes: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      count: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      excludedAttributes: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sortBy: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sortOrder: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      startIndex: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      attributes: d.attributes,
      count: d.count,
      excludedAttributes: d.excludedAttributes,
      filter: d.filter,
      id: d.id,
      sortBy: d.sortBy,
      sortOrder: d.sortOrder,
      startIndex: d.startIndex,
      accountId: d.account_id,
    }));

export const unmarshalGetGroupRequestSchema: z.ZodType<GetGroupRequest> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
  }));

export const unmarshalGetPasswordPermissionLevelsRequestSchema: z.ZodType<GetPasswordPermissionLevelsRequest> =
  z.object({});

export const unmarshalGetPasswordPermissionLevelsResponseSchema: z.ZodType<GetPasswordPermissionLevelsResponse> =
  z
    .object({
      permission_levels: z
        .array(z.lazy(() => unmarshalPasswordPermissionsDescriptionSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permissionLevels: d.permission_levels,
    }));

export const unmarshalGetPasswordPermissionsRequestSchema: z.ZodType<GetPasswordPermissionsRequest> =
  z.object({});

export const unmarshalGetServicePrincipalRequestSchema: z.ZodType<GetServicePrincipalRequest> =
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

export const unmarshalGetUserRequestSchema: z.ZodType<GetUserRequest> = z
  .object({
    attributes: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    excludedAttributes: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filter: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    sortBy: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    sortOrder: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    startIndex: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    attributes: d.attributes,
    count: d.count,
    excludedAttributes: d.excludedAttributes,
    filter: d.filter,
    id: d.id,
    sortBy: d.sortBy,
    sortOrder: d.sortOrder,
    startIndex: d.startIndex,
  }));

export const unmarshalGroupSchema: z.ZodType<Group> = z
  .object({
    displayName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entitlements: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    externalId: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    groups: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    members: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    meta: z
      .lazy(() => unmarshalResourceMetaSchema)
      .nullish()
      .transform(v => v ?? undefined),
    roles: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    schemas: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    displayName: d.displayName,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    members: d.members,
    meta: d.meta,
    roles: d.roles,
    schemas: d.schemas,
  }));

export const unmarshalListAccountGroupsRequestSchema: z.ZodType<ListAccountGroupsRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      attributes: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      excludedAttributes: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      startIndex: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      sortBy: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sortOrder: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      filter: d.filter,
      attributes: d.attributes,
      excludedAttributes: d.excludedAttributes,
      startIndex: d.startIndex,
      count: d.count,
      sortBy: d.sortBy,
      sortOrder: d.sortOrder,
    }));

export const unmarshalListAccountGroupsResponseSchema: z.ZodType<ListAccountGroupsResponse> =
  z
    .object({
      itemsPerPage: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      Resources: z
        .array(z.lazy(() => unmarshalAccountGroupSchema))
        .nullish()
        .transform(v => v ?? undefined),
      startIndex: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      totalResults: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      itemsPerPage: d.itemsPerPage,
      resources: d.Resources,
      startIndex: d.startIndex,
      totalResults: d.totalResults,
    }));

export const unmarshalListAccountServicePrincipalsRequestSchema: z.ZodType<ListAccountServicePrincipalsRequest> =
  z
    .object({
      attributes: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      excludedAttributes: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sortBy: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sortOrder: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      startIndex: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      attributes: d.attributes,
      count: d.count,
      excludedAttributes: d.excludedAttributes,
      filter: d.filter,
      sortBy: d.sortBy,
      sortOrder: d.sortOrder,
      startIndex: d.startIndex,
      accountId: d.account_id,
    }));

export const unmarshalListAccountServicePrincipalsResponseSchema: z.ZodType<ListAccountServicePrincipalsResponse> =
  z
    .object({
      itemsPerPage: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      Resources: z
        .array(z.lazy(() => unmarshalAccountServicePrincipalSchema))
        .nullish()
        .transform(v => v ?? undefined),
      startIndex: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      totalResults: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      itemsPerPage: d.itemsPerPage,
      resources: d.Resources,
      startIndex: d.startIndex,
      totalResults: d.totalResults,
    }));

export const unmarshalListAccountUsersRequestSchema: z.ZodType<ListAccountUsersRequest> =
  z
    .object({
      attributes: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      excludedAttributes: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sortBy: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sortOrder: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      startIndex: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      attributes: d.attributes,
      count: d.count,
      excludedAttributes: d.excludedAttributes,
      filter: d.filter,
      sortBy: d.sortBy,
      sortOrder: d.sortOrder,
      startIndex: d.startIndex,
      accountId: d.account_id,
    }));

export const unmarshalListAccountUsersResponseSchema: z.ZodType<ListAccountUsersResponse> =
  z
    .object({
      itemsPerPage: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      Resources: z
        .array(z.lazy(() => unmarshalAccountUserSchema))
        .nullish()
        .transform(v => v ?? undefined),
      startIndex: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      totalResults: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      itemsPerPage: d.itemsPerPage,
      resources: d.Resources,
      startIndex: d.startIndex,
      totalResults: d.totalResults,
    }));

export const unmarshalListGroupsRequestSchema: z.ZodType<ListGroupsRequest> = z
  .object({
    filter: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    attributes: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    excludedAttributes: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    startIndex: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    sortBy: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    sortOrder: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    filter: d.filter,
    attributes: d.attributes,
    excludedAttributes: d.excludedAttributes,
    startIndex: d.startIndex,
    count: d.count,
    sortBy: d.sortBy,
    sortOrder: d.sortOrder,
  }));

export const unmarshalListGroupsResponseSchema: z.ZodType<ListGroupsResponse> =
  z
    .object({
      itemsPerPage: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      Resources: z
        .array(z.lazy(() => unmarshalGroupSchema))
        .nullish()
        .transform(v => v ?? undefined),
      schemas: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      startIndex: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      totalResults: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      itemsPerPage: d.itemsPerPage,
      resources: d.Resources,
      schemas: d.schemas,
      startIndex: d.startIndex,
      totalResults: d.totalResults,
    }));

export const unmarshalListServicePrincipalResponseSchema: z.ZodType<ListServicePrincipalResponse> =
  z
    .object({
      itemsPerPage: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      Resources: z
        .array(z.lazy(() => unmarshalServicePrincipalSchema))
        .nullish()
        .transform(v => v ?? undefined),
      schemas: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      startIndex: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      totalResults: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      itemsPerPage: d.itemsPerPage,
      resources: d.Resources,
      schemas: d.schemas,
      startIndex: d.startIndex,
      totalResults: d.totalResults,
    }));

export const unmarshalListServicePrincipalsRequestSchema: z.ZodType<ListServicePrincipalsRequest> =
  z
    .object({
      attributes: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      excludedAttributes: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sortBy: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sortOrder: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      startIndex: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      attributes: d.attributes,
      count: d.count,
      excludedAttributes: d.excludedAttributes,
      filter: d.filter,
      sortBy: d.sortBy,
      sortOrder: d.sortOrder,
      startIndex: d.startIndex,
    }));

export const unmarshalListSortSchema: z.ZodType<ListSort> = z.object({});

export const unmarshalListUsersRequestSchema: z.ZodType<ListUsersRequest> = z
  .object({
    attributes: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    excludedAttributes: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filter: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    sortBy: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    sortOrder: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    startIndex: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    attributes: d.attributes,
    count: d.count,
    excludedAttributes: d.excludedAttributes,
    filter: d.filter,
    sortBy: d.sortBy,
    sortOrder: d.sortOrder,
    startIndex: d.startIndex,
  }));

export const unmarshalListUsersResponseSchema: z.ZodType<ListUsersResponse> = z
  .object({
    itemsPerPage: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    Resources: z
      .array(z.lazy(() => unmarshalUserSchema))
      .nullish()
      .transform(v => v ?? undefined),
    schemas: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    startIndex: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    totalResults: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    itemsPerPage: d.itemsPerPage,
    resources: d.Resources,
    schemas: d.schemas,
    startIndex: d.startIndex,
    totalResults: d.totalResults,
  }));

export const unmarshalMeRequestSchema: z.ZodType<MeRequest> = z
  .object({
    attributes: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    excludedAttributes: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    attributes: d.attributes,
    excludedAttributes: d.excludedAttributes,
  }));

export const unmarshalNameSchema: z.ZodType<Name> = z
  .object({
    familyName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    givenName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    familyName: d.familyName,
    givenName: d.givenName,
  }));

export const unmarshalPasswordAccessControlRequestSchema: z.ZodType<PasswordAccessControlRequest> =
  z
    .object({
      group_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      permission_level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      user_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      groupName: d.group_name,
      permissionLevel: d.permission_level,
      servicePrincipalName: d.service_principal_name,
      userName: d.user_name,
    }));

export const unmarshalPasswordAccessControlResponseSchema: z.ZodType<PasswordAccessControlResponse> =
  z
    .object({
      all_permissions: z
        .array(z.lazy(() => unmarshalPasswordPermissionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      group_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      user_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      allPermissions: d.all_permissions,
      displayName: d.display_name,
      groupName: d.group_name,
      servicePrincipalName: d.service_principal_name,
      userName: d.user_name,
    }));

export const unmarshalPasswordPermissionSchema: z.ZodType<PasswordPermission> =
  z
    .object({
      inherited: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      inherited_from_object: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      permission_level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      inherited: d.inherited,
      inheritedFromObject: d.inherited_from_object,
      permissionLevel: d.permission_level,
    }));

export const unmarshalPasswordPermissionsSchema: z.ZodType<PasswordPermissions> =
  z
    .object({
      access_control_list: z
        .array(z.lazy(() => unmarshalPasswordAccessControlResponseSchema))
        .nullish()
        .transform(v => v ?? undefined),
      object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accessControlList: d.access_control_list,
      objectId: d.object_id,
      objectType: d.object_type,
    }));

export const unmarshalPasswordPermissionsDescriptionSchema: z.ZodType<PasswordPermissionsDescription> =
  z
    .object({
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      permission_level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      description: d.description,
      permissionLevel: d.permission_level,
    }));

export const unmarshalPasswordPermissionsRequestSchema: z.ZodType<PasswordPermissionsRequest> =
  z
    .object({
      access_control_list: z
        .array(z.lazy(() => unmarshalPasswordAccessControlRequestSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accessControlList: d.access_control_list,
    }));

export const unmarshalPatchSchema: z.ZodType<Patch> = z
  .object({
    op: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: jsonValueSchema.optional(),
  })
  .transform(d => ({
    op: d.op,
    path: d.path,
    value: d.value,
  }));

export const unmarshalPatchAccountGroupRequestSchema: z.ZodType<PatchAccountGroupRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      Operations: z
        .array(z.lazy(() => unmarshalAccountPatchSchema))
        .nullish()
        .transform(v => v ?? undefined),
      schemas: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      operations: d.Operations,
      schemas: d.schemas,
      accountId: d.account_id,
    }));

export const unmarshalPatchAccountServicePrincipalRequestSchema: z.ZodType<PatchAccountServicePrincipalRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      Operations: z
        .array(z.lazy(() => unmarshalAccountPatchSchema))
        .nullish()
        .transform(v => v ?? undefined),
      schemas: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      operations: d.Operations,
      schemas: d.schemas,
      accountId: d.account_id,
    }));

export const unmarshalPatchAccountUserRequestSchema: z.ZodType<PatchAccountUserRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      Operations: z
        .array(z.lazy(() => unmarshalAccountPatchSchema))
        .nullish()
        .transform(v => v ?? undefined),
      schemas: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      operations: d.Operations,
      schemas: d.schemas,
      accountId: d.account_id,
    }));

export const unmarshalPatchGroupRequestSchema: z.ZodType<PatchGroupRequest> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    Operations: z
      .array(z.lazy(() => unmarshalPatchSchema))
      .nullish()
      .transform(v => v ?? undefined),
    schemas: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    operations: d.Operations,
    schemas: d.schemas,
  }));

export const unmarshalPatchServicePrincipalRequestSchema: z.ZodType<PatchServicePrincipalRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      Operations: z
        .array(z.lazy(() => unmarshalPatchSchema))
        .nullish()
        .transform(v => v ?? undefined),
      schemas: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      operations: d.Operations,
      schemas: d.schemas,
    }));

export const unmarshalPatchUserRequestSchema: z.ZodType<PatchUserRequest> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    Operations: z
      .array(z.lazy(() => unmarshalPatchSchema))
      .nullish()
      .transform(v => v ?? undefined),
    schemas: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    operations: d.Operations,
    schemas: d.schemas,
  }));

export const unmarshalResourceMetaSchema: z.ZodType<ResourceMeta> = z
  .object({
    resourceType: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    resourceType: d.resourceType,
  }));

export const unmarshalServicePrincipalSchema: z.ZodType<ServicePrincipal> = z
  .object({
    active: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    applicationId: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    displayName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entitlements: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    externalId: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    groups: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    roles: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    schemas: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    active: d.active,
    applicationId: d.applicationId,
    displayName: d.displayName,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    roles: d.roles,
    schemas: d.schemas,
  }));

export const unmarshalUpdateAccountGroupRequestSchema: z.ZodType<UpdateAccountGroupRequest> =
  z
    .object({
      displayName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      externalId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      members: z
        .array(z.lazy(() => unmarshalAccountComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      meta: z
        .lazy(() => unmarshalAccountResourceMetaSchema)
        .nullish()
        .transform(v => v ?? undefined),
      roles: z
        .array(z.lazy(() => unmarshalAccountComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      displayName: d.displayName,
      externalId: d.externalId,
      id: d.id,
      members: d.members,
      meta: d.meta,
      roles: d.roles,
      accountId: d.account_id,
    }));

export const unmarshalUpdateAccountServicePrincipalRequestSchema: z.ZodType<UpdateAccountServicePrincipalRequest> =
  z
    .object({
      active: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      applicationId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      displayName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      externalId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      roles: z
        .array(z.lazy(() => unmarshalAccountComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      active: d.active,
      applicationId: d.applicationId,
      displayName: d.displayName,
      externalId: d.externalId,
      id: d.id,
      roles: d.roles,
      accountId: d.account_id,
    }));

export const unmarshalUpdateAccountUserRequestSchema: z.ZodType<UpdateAccountUserRequest> =
  z
    .object({
      active: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      displayName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      emails: z
        .array(z.lazy(() => unmarshalAccountComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      externalId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .lazy(() => unmarshalAccountNameSchema)
        .nullish()
        .transform(v => v ?? undefined),
      roles: z
        .array(z.lazy(() => unmarshalAccountComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      userName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      active: d.active,
      displayName: d.displayName,
      emails: d.emails,
      externalId: d.externalId,
      id: d.id,
      name: d.name,
      roles: d.roles,
      userName: d.userName,
      accountId: d.account_id,
    }));

export const unmarshalUpdateGroupRequestSchema: z.ZodType<UpdateGroupRequest> =
  z
    .object({
      displayName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entitlements: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      externalId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      groups: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      members: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      meta: z
        .lazy(() => unmarshalResourceMetaSchema)
        .nullish()
        .transform(v => v ?? undefined),
      roles: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      schemas: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      displayName: d.displayName,
      entitlements: d.entitlements,
      externalId: d.externalId,
      groups: d.groups,
      id: d.id,
      members: d.members,
      meta: d.meta,
      roles: d.roles,
      schemas: d.schemas,
    }));

export const unmarshalUpdateServicePrincipalRequestSchema: z.ZodType<UpdateServicePrincipalRequest> =
  z
    .object({
      active: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      applicationId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      displayName: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entitlements: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      externalId: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      groups: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      roles: z
        .array(z.lazy(() => unmarshalComplexValueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      schemas: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      active: d.active,
      applicationId: d.applicationId,
      displayName: d.displayName,
      entitlements: d.entitlements,
      externalId: d.externalId,
      groups: d.groups,
      id: d.id,
      roles: d.roles,
      schemas: d.schemas,
    }));

export const unmarshalUpdateUserRequestSchema: z.ZodType<UpdateUserRequest> = z
  .object({
    active: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    displayName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    emails: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    entitlements: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    externalId: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    groups: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .lazy(() => unmarshalNameSchema)
      .nullish()
      .transform(v => v ?? undefined),
    roles: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    schemas: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    userName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    active: d.active,
    displayName: d.displayName,
    emails: d.emails,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    name: d.name,
    roles: d.roles,
    schemas: d.schemas,
    userName: d.userName,
  }));

export const unmarshalUserSchema: z.ZodType<User> = z
  .object({
    active: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    displayName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    emails: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    entitlements: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    externalId: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    groups: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .lazy(() => unmarshalNameSchema)
      .nullish()
      .transform(v => v ?? undefined),
    roles: z
      .array(z.lazy(() => unmarshalComplexValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    schemas: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    userName: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    active: d.active,
    displayName: d.displayName,
    emails: d.emails,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    name: d.name,
    roles: d.roles,
    schemas: d.schemas,
    userName: d.userName,
  }));

export const marshalAccountComplexValueSchema: z.ZodType = z
  .object({
    display: z.string().optional(),
    primary: z.boolean().optional(),
    ref: z.string().optional(),
    type: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    display: d.display,
    primary: d.primary,
    $ref: d.ref,
    type: d.type,
    value: d.value,
  }));

export const marshalAccountGetSortOrderSchema: z.ZodType = z.object({});

export const marshalAccountGroupSchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    externalId: z.string().optional(),
    id: z.string().optional(),
    members: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    meta: z.lazy(() => marshalAccountResourceMetaSchema).optional(),
    roles: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    displayName: d.displayName,
    externalId: d.externalId,
    id: d.id,
    members: d.members,
    meta: d.meta,
    roles: d.roles,
    account_id: d.accountId,
  }));

export const marshalAccountListSortSchema: z.ZodType = z.object({});

export const marshalAccountNameSchema: z.ZodType = z
  .object({
    familyName: z.string().optional(),
    givenName: z.string().optional(),
  })
  .transform(d => ({
    familyName: d.familyName,
    givenName: d.givenName,
  }));

export const marshalAccountPatchSchema: z.ZodType = z
  .object({
    op: z.string().optional(),
    path: z.string().optional(),
    value: jsonValueSchema.optional(),
  })
  .transform(d => ({
    op: d.op,
    path: d.path,
    value: d.value,
  }));

export const marshalAccountPatchOpSchema: z.ZodType = z.object({});

export const marshalAccountPatchSchemaSchema: z.ZodType = z.object({});

export const marshalAccountResourceMetaSchema: z.ZodType = z
  .object({
    resourceType: z.string().optional(),
  })
  .transform(d => ({
    resourceType: d.resourceType,
  }));

export const marshalAccountServicePrincipalSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    applicationId: z.string().optional(),
    displayName: z.string().optional(),
    externalId: z.string().optional(),
    id: z.string().optional(),
    roles: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    active: d.active,
    applicationId: d.applicationId,
    displayName: d.displayName,
    externalId: d.externalId,
    id: d.id,
    roles: d.roles,
    account_id: d.accountId,
  }));

export const marshalAccountUserSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    displayName: z.string().optional(),
    emails: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    id: z.string().optional(),
    name: z.lazy(() => marshalAccountNameSchema).optional(),
    roles: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    userName: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    active: d.active,
    displayName: d.displayName,
    emails: d.emails,
    externalId: d.externalId,
    id: d.id,
    name: d.name,
    roles: d.roles,
    userName: d.userName,
    account_id: d.accountId,
  }));

export const marshalComplexValueSchema: z.ZodType = z
  .object({
    display: z.string().optional(),
    primary: z.boolean().optional(),
    ref: z.string().optional(),
    type: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    display: d.display,
    primary: d.primary,
    $ref: d.ref,
    type: d.type,
    value: d.value,
  }));

export const marshalCreateAccountGroupRequestSchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    externalId: z.string().optional(),
    id: z.string().optional(),
    members: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    meta: z.lazy(() => marshalAccountResourceMetaSchema).optional(),
    roles: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    displayName: d.displayName,
    externalId: d.externalId,
    id: d.id,
    members: d.members,
    meta: d.meta,
    roles: d.roles,
    account_id: d.accountId,
  }));

export const marshalCreateAccountServicePrincipalRequestSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    applicationId: z.string().optional(),
    displayName: z.string().optional(),
    externalId: z.string().optional(),
    id: z.string().optional(),
    roles: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    active: d.active,
    applicationId: d.applicationId,
    displayName: d.displayName,
    externalId: d.externalId,
    id: d.id,
    roles: d.roles,
    account_id: d.accountId,
  }));

export const marshalCreateAccountUserRequestSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    displayName: z.string().optional(),
    emails: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    id: z.string().optional(),
    name: z.lazy(() => marshalAccountNameSchema).optional(),
    roles: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    userName: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    active: d.active,
    displayName: d.displayName,
    emails: d.emails,
    externalId: d.externalId,
    id: d.id,
    name: d.name,
    roles: d.roles,
    userName: d.userName,
    account_id: d.accountId,
  }));

export const marshalCreateGroupRequestSchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    entitlements: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    groups: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    id: z.string().optional(),
    members: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    meta: z.lazy(() => marshalResourceMetaSchema).optional(),
    roles: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    schemas: z.array(z.string()).optional(),
  })
  .transform(d => ({
    displayName: d.displayName,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    members: d.members,
    meta: d.meta,
    roles: d.roles,
    schemas: d.schemas,
  }));

export const marshalCreateServicePrincipalRequestSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    applicationId: z.string().optional(),
    displayName: z.string().optional(),
    entitlements: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    groups: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    id: z.string().optional(),
    roles: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    schemas: z.array(z.string()).optional(),
  })
  .transform(d => ({
    active: d.active,
    applicationId: d.applicationId,
    displayName: d.displayName,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    roles: d.roles,
    schemas: d.schemas,
  }));

export const marshalCreateUserRequestSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    displayName: z.string().optional(),
    emails: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    entitlements: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    groups: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    id: z.string().optional(),
    name: z.lazy(() => marshalNameSchema).optional(),
    roles: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    schemas: z.array(z.string()).optional(),
    userName: z.string().optional(),
  })
  .transform(d => ({
    active: d.active,
    displayName: d.displayName,
    emails: d.emails,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    name: d.name,
    roles: d.roles,
    schemas: d.schemas,
    userName: d.userName,
  }));

export const marshalDeleteAccountGroupRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    account_id: d.accountId,
  }));

export const marshalDeleteAccountServicePrincipalRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    account_id: d.accountId,
  }));

export const marshalDeleteAccountUserRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    account_id: d.accountId,
  }));

export const marshalDeleteGroupRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalDeleteServicePrincipalRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalDeleteUserRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalGetAccountGroupRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    account_id: d.accountId,
  }));

export const marshalGetAccountServicePrincipalRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    account_id: d.accountId,
  }));

export const marshalGetAccountUserRequestSchema: z.ZodType = z
  .object({
    attributes: z.string().optional(),
    count: z.number().int().optional(),
    excludedAttributes: z.string().optional(),
    filter: z.string().optional(),
    id: z.string().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.string().optional(),
    startIndex: z.number().int().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    attributes: d.attributes,
    count: d.count,
    excludedAttributes: d.excludedAttributes,
    filter: d.filter,
    id: d.id,
    sortBy: d.sortBy,
    sortOrder: d.sortOrder,
    startIndex: d.startIndex,
    account_id: d.accountId,
  }));

export const marshalGetGroupRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalGetPasswordPermissionLevelsRequestSchema: z.ZodType =
  z.object({});

export const marshalGetPasswordPermissionLevelsResponseSchema: z.ZodType = z
  .object({
    permissionLevels: z
      .array(z.lazy(() => marshalPasswordPermissionsDescriptionSchema))
      .optional(),
  })
  .transform(d => ({
    permission_levels: d.permissionLevels,
  }));

export const marshalGetPasswordPermissionsRequestSchema: z.ZodType = z.object(
  {}
);

export const marshalGetServicePrincipalRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalGetUserRequestSchema: z.ZodType = z
  .object({
    attributes: z.string().optional(),
    count: z.number().int().optional(),
    excludedAttributes: z.string().optional(),
    filter: z.string().optional(),
    id: z.string().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.string().optional(),
    startIndex: z.number().int().optional(),
  })
  .transform(d => ({
    attributes: d.attributes,
    count: d.count,
    excludedAttributes: d.excludedAttributes,
    filter: d.filter,
    id: d.id,
    sortBy: d.sortBy,
    sortOrder: d.sortOrder,
    startIndex: d.startIndex,
  }));

export const marshalGroupSchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    entitlements: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    groups: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    id: z.string().optional(),
    members: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    meta: z.lazy(() => marshalResourceMetaSchema).optional(),
    roles: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    schemas: z.array(z.string()).optional(),
  })
  .transform(d => ({
    displayName: d.displayName,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    members: d.members,
    meta: d.meta,
    roles: d.roles,
    schemas: d.schemas,
  }));

export const marshalListAccountGroupsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    filter: z.string().optional(),
    attributes: z.string().optional(),
    excludedAttributes: z.string().optional(),
    startIndex: z.bigint().optional(),
    count: z.bigint().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    filter: d.filter,
    attributes: d.attributes,
    excludedAttributes: d.excludedAttributes,
    startIndex: d.startIndex,
    count: d.count,
    sortBy: d.sortBy,
    sortOrder: d.sortOrder,
  }));

export const marshalListAccountGroupsResponseSchema: z.ZodType = z
  .object({
    itemsPerPage: z.number().int().optional(),
    resources: z.array(z.lazy(() => marshalAccountGroupSchema)).optional(),
    startIndex: z.bigint().optional(),
    totalResults: z.number().int().optional(),
  })
  .transform(d => ({
    itemsPerPage: d.itemsPerPage,
    Resources: d.resources,
    startIndex: d.startIndex,
    totalResults: d.totalResults,
  }));

export const marshalListAccountServicePrincipalsRequestSchema: z.ZodType = z
  .object({
    attributes: z.string().optional(),
    count: z.bigint().optional(),
    excludedAttributes: z.string().optional(),
    filter: z.string().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.string().optional(),
    startIndex: z.bigint().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    attributes: d.attributes,
    count: d.count,
    excludedAttributes: d.excludedAttributes,
    filter: d.filter,
    sortBy: d.sortBy,
    sortOrder: d.sortOrder,
    startIndex: d.startIndex,
    account_id: d.accountId,
  }));

export const marshalListAccountServicePrincipalsResponseSchema: z.ZodType = z
  .object({
    itemsPerPage: z.number().int().optional(),
    resources: z
      .array(z.lazy(() => marshalAccountServicePrincipalSchema))
      .optional(),
    startIndex: z.bigint().optional(),
    totalResults: z.number().int().optional(),
  })
  .transform(d => ({
    itemsPerPage: d.itemsPerPage,
    Resources: d.resources,
    startIndex: d.startIndex,
    totalResults: d.totalResults,
  }));

export const marshalListAccountUsersRequestSchema: z.ZodType = z
  .object({
    attributes: z.string().optional(),
    count: z.bigint().optional(),
    excludedAttributes: z.string().optional(),
    filter: z.string().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.string().optional(),
    startIndex: z.bigint().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    attributes: d.attributes,
    count: d.count,
    excludedAttributes: d.excludedAttributes,
    filter: d.filter,
    sortBy: d.sortBy,
    sortOrder: d.sortOrder,
    startIndex: d.startIndex,
    account_id: d.accountId,
  }));

export const marshalListAccountUsersResponseSchema: z.ZodType = z
  .object({
    itemsPerPage: z.number().int().optional(),
    resources: z.array(z.lazy(() => marshalAccountUserSchema)).optional(),
    startIndex: z.bigint().optional(),
    totalResults: z.number().int().optional(),
  })
  .transform(d => ({
    itemsPerPage: d.itemsPerPage,
    Resources: d.resources,
    startIndex: d.startIndex,
    totalResults: d.totalResults,
  }));

export const marshalListGroupsRequestSchema: z.ZodType = z
  .object({
    filter: z.string().optional(),
    attributes: z.string().optional(),
    excludedAttributes: z.string().optional(),
    startIndex: z.bigint().optional(),
    count: z.bigint().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.string().optional(),
  })
  .transform(d => ({
    filter: d.filter,
    attributes: d.attributes,
    excludedAttributes: d.excludedAttributes,
    startIndex: d.startIndex,
    count: d.count,
    sortBy: d.sortBy,
    sortOrder: d.sortOrder,
  }));

export const marshalListGroupsResponseSchema: z.ZodType = z
  .object({
    itemsPerPage: z.number().int().optional(),
    resources: z.array(z.lazy(() => marshalGroupSchema)).optional(),
    schemas: z.array(z.string()).optional(),
    startIndex: z.bigint().optional(),
    totalResults: z.number().int().optional(),
  })
  .transform(d => ({
    itemsPerPage: d.itemsPerPage,
    Resources: d.resources,
    schemas: d.schemas,
    startIndex: d.startIndex,
    totalResults: d.totalResults,
  }));

export const marshalListServicePrincipalResponseSchema: z.ZodType = z
  .object({
    itemsPerPage: z.number().int().optional(),
    resources: z.array(z.lazy(() => marshalServicePrincipalSchema)).optional(),
    schemas: z.array(z.string()).optional(),
    startIndex: z.bigint().optional(),
    totalResults: z.number().int().optional(),
  })
  .transform(d => ({
    itemsPerPage: d.itemsPerPage,
    Resources: d.resources,
    schemas: d.schemas,
    startIndex: d.startIndex,
    totalResults: d.totalResults,
  }));

export const marshalListServicePrincipalsRequestSchema: z.ZodType = z
  .object({
    attributes: z.string().optional(),
    count: z.bigint().optional(),
    excludedAttributes: z.string().optional(),
    filter: z.string().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.string().optional(),
    startIndex: z.bigint().optional(),
  })
  .transform(d => ({
    attributes: d.attributes,
    count: d.count,
    excludedAttributes: d.excludedAttributes,
    filter: d.filter,
    sortBy: d.sortBy,
    sortOrder: d.sortOrder,
    startIndex: d.startIndex,
  }));

export const marshalListSortSchema: z.ZodType = z.object({});

export const marshalListUsersRequestSchema: z.ZodType = z
  .object({
    attributes: z.string().optional(),
    count: z.bigint().optional(),
    excludedAttributes: z.string().optional(),
    filter: z.string().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.string().optional(),
    startIndex: z.bigint().optional(),
  })
  .transform(d => ({
    attributes: d.attributes,
    count: d.count,
    excludedAttributes: d.excludedAttributes,
    filter: d.filter,
    sortBy: d.sortBy,
    sortOrder: d.sortOrder,
    startIndex: d.startIndex,
  }));

export const marshalListUsersResponseSchema: z.ZodType = z
  .object({
    itemsPerPage: z.number().int().optional(),
    resources: z.array(z.lazy(() => marshalUserSchema)).optional(),
    schemas: z.array(z.string()).optional(),
    startIndex: z.bigint().optional(),
    totalResults: z.number().int().optional(),
  })
  .transform(d => ({
    itemsPerPage: d.itemsPerPage,
    Resources: d.resources,
    schemas: d.schemas,
    startIndex: d.startIndex,
    totalResults: d.totalResults,
  }));

export const marshalMeRequestSchema: z.ZodType = z
  .object({
    attributes: z.string().optional(),
    excludedAttributes: z.string().optional(),
  })
  .transform(d => ({
    attributes: d.attributes,
    excludedAttributes: d.excludedAttributes,
  }));

export const marshalNameSchema: z.ZodType = z
  .object({
    familyName: z.string().optional(),
    givenName: z.string().optional(),
  })
  .transform(d => ({
    familyName: d.familyName,
    givenName: d.givenName,
  }));

export const marshalPasswordAccessControlRequestSchema: z.ZodType = z
  .object({
    groupName: z.string().optional(),
    permissionLevel: z.string().optional(),
    servicePrincipalName: z.string().optional(),
    userName: z.string().optional(),
  })
  .transform(d => ({
    group_name: d.groupName,
    permission_level: d.permissionLevel,
    service_principal_name: d.servicePrincipalName,
    user_name: d.userName,
  }));

export const marshalPasswordAccessControlResponseSchema: z.ZodType = z
  .object({
    allPermissions: z
      .array(z.lazy(() => marshalPasswordPermissionSchema))
      .optional(),
    displayName: z.string().optional(),
    groupName: z.string().optional(),
    servicePrincipalName: z.string().optional(),
    userName: z.string().optional(),
  })
  .transform(d => ({
    all_permissions: d.allPermissions,
    display_name: d.displayName,
    group_name: d.groupName,
    service_principal_name: d.servicePrincipalName,
    user_name: d.userName,
  }));

export const marshalPasswordPermissionSchema: z.ZodType = z
  .object({
    inherited: z.boolean().optional(),
    inheritedFromObject: z.array(z.string()).optional(),
    permissionLevel: z.string().optional(),
  })
  .transform(d => ({
    inherited: d.inherited,
    inherited_from_object: d.inheritedFromObject,
    permission_level: d.permissionLevel,
  }));

export const marshalPasswordPermissionsSchema: z.ZodType = z
  .object({
    accessControlList: z
      .array(z.lazy(() => marshalPasswordAccessControlResponseSchema))
      .optional(),
    objectId: z.string().optional(),
    objectType: z.string().optional(),
  })
  .transform(d => ({
    access_control_list: d.accessControlList,
    object_id: d.objectId,
    object_type: d.objectType,
  }));

export const marshalPasswordPermissionsDescriptionSchema: z.ZodType = z
  .object({
    description: z.string().optional(),
    permissionLevel: z.string().optional(),
  })
  .transform(d => ({
    description: d.description,
    permission_level: d.permissionLevel,
  }));

export const marshalPasswordPermissionsRequestSchema: z.ZodType = z
  .object({
    accessControlList: z
      .array(z.lazy(() => marshalPasswordAccessControlRequestSchema))
      .optional(),
  })
  .transform(d => ({
    access_control_list: d.accessControlList,
  }));

export const marshalPatchSchema: z.ZodType = z
  .object({
    op: z.string().optional(),
    path: z.string().optional(),
    value: jsonValueSchema.optional(),
  })
  .transform(d => ({
    op: d.op,
    path: d.path,
    value: d.value,
  }));

export const marshalPatchAccountGroupRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    operations: z.array(z.lazy(() => marshalAccountPatchSchema)).optional(),
    schemas: z.array(z.string()).optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    Operations: d.operations,
    schemas: d.schemas,
    account_id: d.accountId,
  }));

export const marshalPatchAccountServicePrincipalRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    operations: z.array(z.lazy(() => marshalAccountPatchSchema)).optional(),
    schemas: z.array(z.string()).optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    Operations: d.operations,
    schemas: d.schemas,
    account_id: d.accountId,
  }));

export const marshalPatchAccountUserRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    operations: z.array(z.lazy(() => marshalAccountPatchSchema)).optional(),
    schemas: z.array(z.string()).optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    Operations: d.operations,
    schemas: d.schemas,
    account_id: d.accountId,
  }));

export const marshalPatchGroupRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    operations: z.array(z.lazy(() => marshalPatchSchema)).optional(),
    schemas: z.array(z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    Operations: d.operations,
    schemas: d.schemas,
  }));

export const marshalPatchServicePrincipalRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    operations: z.array(z.lazy(() => marshalPatchSchema)).optional(),
    schemas: z.array(z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    Operations: d.operations,
    schemas: d.schemas,
  }));

export const marshalPatchUserRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    operations: z.array(z.lazy(() => marshalPatchSchema)).optional(),
    schemas: z.array(z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    Operations: d.operations,
    schemas: d.schemas,
  }));

export const marshalResourceMetaSchema: z.ZodType = z
  .object({
    resourceType: z.string().optional(),
  })
  .transform(d => ({
    resourceType: d.resourceType,
  }));

export const marshalServicePrincipalSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    applicationId: z.string().optional(),
    displayName: z.string().optional(),
    entitlements: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    groups: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    id: z.string().optional(),
    roles: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    schemas: z.array(z.string()).optional(),
  })
  .transform(d => ({
    active: d.active,
    applicationId: d.applicationId,
    displayName: d.displayName,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    roles: d.roles,
    schemas: d.schemas,
  }));

export const marshalUpdateAccountGroupRequestSchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    externalId: z.string().optional(),
    id: z.string().optional(),
    members: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    meta: z.lazy(() => marshalAccountResourceMetaSchema).optional(),
    roles: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    displayName: d.displayName,
    externalId: d.externalId,
    id: d.id,
    members: d.members,
    meta: d.meta,
    roles: d.roles,
    account_id: d.accountId,
  }));

export const marshalUpdateAccountServicePrincipalRequestSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    applicationId: z.string().optional(),
    displayName: z.string().optional(),
    externalId: z.string().optional(),
    id: z.string().optional(),
    roles: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    active: d.active,
    applicationId: d.applicationId,
    displayName: d.displayName,
    externalId: d.externalId,
    id: d.id,
    roles: d.roles,
    account_id: d.accountId,
  }));

export const marshalUpdateAccountUserRequestSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    displayName: z.string().optional(),
    emails: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    id: z.string().optional(),
    name: z.lazy(() => marshalAccountNameSchema).optional(),
    roles: z.array(z.lazy(() => marshalAccountComplexValueSchema)).optional(),
    userName: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    active: d.active,
    displayName: d.displayName,
    emails: d.emails,
    externalId: d.externalId,
    id: d.id,
    name: d.name,
    roles: d.roles,
    userName: d.userName,
    account_id: d.accountId,
  }));

export const marshalUpdateGroupRequestSchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    entitlements: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    groups: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    id: z.string().optional(),
    members: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    meta: z.lazy(() => marshalResourceMetaSchema).optional(),
    roles: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    schemas: z.array(z.string()).optional(),
  })
  .transform(d => ({
    displayName: d.displayName,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    members: d.members,
    meta: d.meta,
    roles: d.roles,
    schemas: d.schemas,
  }));

export const marshalUpdateServicePrincipalRequestSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    applicationId: z.string().optional(),
    displayName: z.string().optional(),
    entitlements: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    groups: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    id: z.string().optional(),
    roles: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    schemas: z.array(z.string()).optional(),
  })
  .transform(d => ({
    active: d.active,
    applicationId: d.applicationId,
    displayName: d.displayName,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    roles: d.roles,
    schemas: d.schemas,
  }));

export const marshalUpdateUserRequestSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    displayName: z.string().optional(),
    emails: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    entitlements: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    groups: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    id: z.string().optional(),
    name: z.lazy(() => marshalNameSchema).optional(),
    roles: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    schemas: z.array(z.string()).optional(),
    userName: z.string().optional(),
  })
  .transform(d => ({
    active: d.active,
    displayName: d.displayName,
    emails: d.emails,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    name: d.name,
    roles: d.roles,
    schemas: d.schemas,
    userName: d.userName,
  }));

export const marshalUserSchema: z.ZodType = z
  .object({
    active: z.boolean().optional(),
    displayName: z.string().optional(),
    emails: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    entitlements: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    externalId: z.string().optional(),
    groups: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    id: z.string().optional(),
    name: z.lazy(() => marshalNameSchema).optional(),
    roles: z.array(z.lazy(() => marshalComplexValueSchema)).optional(),
    schemas: z.array(z.string()).optional(),
    userName: z.string().optional(),
  })
  .transform(d => ({
    active: d.active,
    displayName: d.displayName,
    emails: d.emails,
    entitlements: d.entitlements,
    externalId: d.externalId,
    groups: d.groups,
    id: d.id,
    name: d.name,
    roles: d.roles,
    schemas: d.schemas,
    userName: d.userName,
  }));

/** Converts AccountComplexValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountComplexValue = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountComplexValue): string =>
    jsonBigint.stringify(marshalAccountComplexValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountComplexValue =>
    unmarshalAccountComplexValueSchema.parse(parseJson(json)),
};

/** Converts AccountGetSortOrder messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountGetSortOrder = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountGetSortOrder): string =>
    jsonBigint.stringify(marshalAccountGetSortOrderSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountGetSortOrder =>
    unmarshalAccountGetSortOrderSchema.parse(parseJson(json)),
};

/** Converts AccountGroup messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountGroup = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountGroup): string =>
    jsonBigint.stringify(marshalAccountGroupSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountGroup =>
    unmarshalAccountGroupSchema.parse(parseJson(json)),
};

/** Converts AccountListSort messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountListSort = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountListSort): string =>
    jsonBigint.stringify(marshalAccountListSortSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountListSort =>
    unmarshalAccountListSortSchema.parse(parseJson(json)),
};

/** Converts AccountName messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountName = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountName): string =>
    jsonBigint.stringify(marshalAccountNameSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountName =>
    unmarshalAccountNameSchema.parse(parseJson(json)),
};

/** Converts AccountPatch messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountPatch = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountPatch): string =>
    jsonBigint.stringify(marshalAccountPatchSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountPatch =>
    unmarshalAccountPatchSchema.parse(parseJson(json)),
};

/** Converts AccountPatchOp messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountPatchOp = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountPatchOp): string =>
    jsonBigint.stringify(marshalAccountPatchOpSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountPatchOp =>
    unmarshalAccountPatchOpSchema.parse(parseJson(json)),
};

/** Converts AccountPatchSchema messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountPatchSchema = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountPatchSchema): string =>
    jsonBigint.stringify(marshalAccountPatchSchemaSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountPatchSchema =>
    unmarshalAccountPatchSchemaSchema.parse(parseJson(json)),
};

/** Converts AccountResourceMeta messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountResourceMeta = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountResourceMeta): string =>
    jsonBigint.stringify(marshalAccountResourceMetaSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountResourceMeta =>
    unmarshalAccountResourceMetaSchema.parse(parseJson(json)),
};

/** Converts AccountServicePrincipal messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountServicePrincipal = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountServicePrincipal): string =>
    jsonBigint.stringify(marshalAccountServicePrincipalSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountServicePrincipal =>
    unmarshalAccountServicePrincipalSchema.parse(parseJson(json)),
};

/** Converts AccountUser messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountUser = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountUser): string =>
    jsonBigint.stringify(marshalAccountUserSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountUser =>
    unmarshalAccountUserSchema.parse(parseJson(json)),
};

/** Converts ComplexValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ComplexValue = {
  /** Returns the JSON of the message. */
  toJson: (message: ComplexValue): string =>
    jsonBigint.stringify(marshalComplexValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ComplexValue =>
    unmarshalComplexValueSchema.parse(parseJson(json)),
};

/** Converts CreateAccountGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAccountGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAccountGroupRequest): string =>
    jsonBigint.stringify(marshalCreateAccountGroupRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAccountGroupRequest =>
    unmarshalCreateAccountGroupRequestSchema.parse(parseJson(json)),
};

/** Converts CreateAccountServicePrincipalRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAccountServicePrincipalRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAccountServicePrincipalRequest): string =>
    jsonBigint.stringify(
      marshalCreateAccountServicePrincipalRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAccountServicePrincipalRequest =>
    unmarshalCreateAccountServicePrincipalRequestSchema.parse(parseJson(json)),
};

/** Converts CreateAccountUserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAccountUserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAccountUserRequest): string =>
    jsonBigint.stringify(marshalCreateAccountUserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAccountUserRequest =>
    unmarshalCreateAccountUserRequestSchema.parse(parseJson(json)),
};

/** Converts CreateGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateGroupRequest): string =>
    jsonBigint.stringify(marshalCreateGroupRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateGroupRequest =>
    unmarshalCreateGroupRequestSchema.parse(parseJson(json)),
};

/** Converts CreateServicePrincipalRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateServicePrincipalRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateServicePrincipalRequest): string =>
    jsonBigint.stringify(
      marshalCreateServicePrincipalRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateServicePrincipalRequest =>
    unmarshalCreateServicePrincipalRequestSchema.parse(parseJson(json)),
};

/** Converts CreateUserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateUserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateUserRequest): string =>
    jsonBigint.stringify(marshalCreateUserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateUserRequest =>
    unmarshalCreateUserRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteAccountGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteAccountGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteAccountGroupRequest): string =>
    jsonBigint.stringify(marshalDeleteAccountGroupRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteAccountGroupRequest =>
    unmarshalDeleteAccountGroupRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteAccountServicePrincipalRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteAccountServicePrincipalRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteAccountServicePrincipalRequest): string =>
    jsonBigint.stringify(
      marshalDeleteAccountServicePrincipalRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteAccountServicePrincipalRequest =>
    unmarshalDeleteAccountServicePrincipalRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteAccountUserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteAccountUserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteAccountUserRequest): string =>
    jsonBigint.stringify(marshalDeleteAccountUserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteAccountUserRequest =>
    unmarshalDeleteAccountUserRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteGroupRequest): string =>
    jsonBigint.stringify(marshalDeleteGroupRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteGroupRequest =>
    unmarshalDeleteGroupRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteServicePrincipalRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteServicePrincipalRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteServicePrincipalRequest): string =>
    jsonBigint.stringify(
      marshalDeleteServicePrincipalRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteServicePrincipalRequest =>
    unmarshalDeleteServicePrincipalRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteUserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteUserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteUserRequest): string =>
    jsonBigint.stringify(marshalDeleteUserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteUserRequest =>
    unmarshalDeleteUserRequestSchema.parse(parseJson(json)),
};

/** Converts GetAccountGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAccountGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAccountGroupRequest): string =>
    jsonBigint.stringify(marshalGetAccountGroupRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAccountGroupRequest =>
    unmarshalGetAccountGroupRequestSchema.parse(parseJson(json)),
};

/** Converts GetAccountServicePrincipalRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAccountServicePrincipalRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAccountServicePrincipalRequest): string =>
    jsonBigint.stringify(
      marshalGetAccountServicePrincipalRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAccountServicePrincipalRequest =>
    unmarshalGetAccountServicePrincipalRequestSchema.parse(parseJson(json)),
};

/** Converts GetAccountUserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAccountUserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAccountUserRequest): string =>
    jsonBigint.stringify(marshalGetAccountUserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAccountUserRequest =>
    unmarshalGetAccountUserRequestSchema.parse(parseJson(json)),
};

/** Converts GetGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetGroupRequest): string =>
    jsonBigint.stringify(marshalGetGroupRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetGroupRequest =>
    unmarshalGetGroupRequestSchema.parse(parseJson(json)),
};

/** Converts GetPasswordPermissionLevelsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPasswordPermissionLevelsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPasswordPermissionLevelsRequest): string =>
    jsonBigint.stringify(
      marshalGetPasswordPermissionLevelsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPasswordPermissionLevelsRequest =>
    unmarshalGetPasswordPermissionLevelsRequestSchema.parse(parseJson(json)),
};

/** Converts GetPasswordPermissionLevelsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPasswordPermissionLevelsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPasswordPermissionLevelsResponse): string =>
    jsonBigint.stringify(
      marshalGetPasswordPermissionLevelsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPasswordPermissionLevelsResponse =>
    unmarshalGetPasswordPermissionLevelsResponseSchema.parse(parseJson(json)),
};

/** Converts GetPasswordPermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPasswordPermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPasswordPermissionsRequest): string =>
    jsonBigint.stringify(
      marshalGetPasswordPermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPasswordPermissionsRequest =>
    unmarshalGetPasswordPermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts GetServicePrincipalRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetServicePrincipalRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetServicePrincipalRequest): string =>
    jsonBigint.stringify(
      marshalGetServicePrincipalRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetServicePrincipalRequest =>
    unmarshalGetServicePrincipalRequestSchema.parse(parseJson(json)),
};

/** Converts GetUserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetUserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetUserRequest): string =>
    jsonBigint.stringify(marshalGetUserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetUserRequest =>
    unmarshalGetUserRequestSchema.parse(parseJson(json)),
};

/** Converts Group messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Group = {
  /** Returns the JSON of the message. */
  toJson: (message: Group): string =>
    jsonBigint.stringify(marshalGroupSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Group =>
    unmarshalGroupSchema.parse(parseJson(json)),
};

/** Converts ListAccountGroupsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAccountGroupsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAccountGroupsRequest): string =>
    jsonBigint.stringify(marshalListAccountGroupsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAccountGroupsRequest =>
    unmarshalListAccountGroupsRequestSchema.parse(parseJson(json)),
};

/** Converts ListAccountGroupsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAccountGroupsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAccountGroupsResponse): string =>
    jsonBigint.stringify(marshalListAccountGroupsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAccountGroupsResponse =>
    unmarshalListAccountGroupsResponseSchema.parse(parseJson(json)),
};

/** Converts ListAccountServicePrincipalsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAccountServicePrincipalsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAccountServicePrincipalsRequest): string =>
    jsonBigint.stringify(
      marshalListAccountServicePrincipalsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAccountServicePrincipalsRequest =>
    unmarshalListAccountServicePrincipalsRequestSchema.parse(parseJson(json)),
};

/** Converts ListAccountServicePrincipalsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAccountServicePrincipalsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAccountServicePrincipalsResponse): string =>
    jsonBigint.stringify(
      marshalListAccountServicePrincipalsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAccountServicePrincipalsResponse =>
    unmarshalListAccountServicePrincipalsResponseSchema.parse(parseJson(json)),
};

/** Converts ListAccountUsersRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAccountUsersRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAccountUsersRequest): string =>
    jsonBigint.stringify(marshalListAccountUsersRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAccountUsersRequest =>
    unmarshalListAccountUsersRequestSchema.parse(parseJson(json)),
};

/** Converts ListAccountUsersResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAccountUsersResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAccountUsersResponse): string =>
    jsonBigint.stringify(marshalListAccountUsersResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAccountUsersResponse =>
    unmarshalListAccountUsersResponseSchema.parse(parseJson(json)),
};

/** Converts ListGroupsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListGroupsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListGroupsRequest): string =>
    jsonBigint.stringify(marshalListGroupsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListGroupsRequest =>
    unmarshalListGroupsRequestSchema.parse(parseJson(json)),
};

/** Converts ListGroupsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListGroupsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListGroupsResponse): string =>
    jsonBigint.stringify(marshalListGroupsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListGroupsResponse =>
    unmarshalListGroupsResponseSchema.parse(parseJson(json)),
};

/** Converts ListServicePrincipalResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListServicePrincipalResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListServicePrincipalResponse): string =>
    jsonBigint.stringify(
      marshalListServicePrincipalResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListServicePrincipalResponse =>
    unmarshalListServicePrincipalResponseSchema.parse(parseJson(json)),
};

/** Converts ListServicePrincipalsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListServicePrincipalsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListServicePrincipalsRequest): string =>
    jsonBigint.stringify(
      marshalListServicePrincipalsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListServicePrincipalsRequest =>
    unmarshalListServicePrincipalsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSort messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSort = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSort): string =>
    jsonBigint.stringify(marshalListSortSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSort =>
    unmarshalListSortSchema.parse(parseJson(json)),
};

/** Converts ListUsersRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListUsersRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListUsersRequest): string =>
    jsonBigint.stringify(marshalListUsersRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListUsersRequest =>
    unmarshalListUsersRequestSchema.parse(parseJson(json)),
};

/** Converts ListUsersResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListUsersResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListUsersResponse): string =>
    jsonBigint.stringify(marshalListUsersResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListUsersResponse =>
    unmarshalListUsersResponseSchema.parse(parseJson(json)),
};

/** Converts MeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: MeRequest): string =>
    jsonBigint.stringify(marshalMeRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MeRequest =>
    unmarshalMeRequestSchema.parse(parseJson(json)),
};

/** Converts Name messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Name = {
  /** Returns the JSON of the message. */
  toJson: (message: Name): string =>
    jsonBigint.stringify(marshalNameSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Name => unmarshalNameSchema.parse(parseJson(json)),
};

/** Converts PasswordAccessControlRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PasswordAccessControlRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PasswordAccessControlRequest): string =>
    jsonBigint.stringify(
      marshalPasswordAccessControlRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PasswordAccessControlRequest =>
    unmarshalPasswordAccessControlRequestSchema.parse(parseJson(json)),
};

/** Converts PasswordAccessControlResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PasswordAccessControlResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: PasswordAccessControlResponse): string =>
    jsonBigint.stringify(
      marshalPasswordAccessControlResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PasswordAccessControlResponse =>
    unmarshalPasswordAccessControlResponseSchema.parse(parseJson(json)),
};

/** Converts PasswordPermission messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PasswordPermission = {
  /** Returns the JSON of the message. */
  toJson: (message: PasswordPermission): string =>
    jsonBigint.stringify(marshalPasswordPermissionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PasswordPermission =>
    unmarshalPasswordPermissionSchema.parse(parseJson(json)),
};

/** Converts PasswordPermissions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PasswordPermissions = {
  /** Returns the JSON of the message. */
  toJson: (message: PasswordPermissions): string =>
    jsonBigint.stringify(marshalPasswordPermissionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PasswordPermissions =>
    unmarshalPasswordPermissionsSchema.parse(parseJson(json)),
};

/** Converts PasswordPermissionsDescription messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PasswordPermissionsDescription = {
  /** Returns the JSON of the message. */
  toJson: (message: PasswordPermissionsDescription): string =>
    jsonBigint.stringify(
      marshalPasswordPermissionsDescriptionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PasswordPermissionsDescription =>
    unmarshalPasswordPermissionsDescriptionSchema.parse(parseJson(json)),
};

/** Converts PasswordPermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PasswordPermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PasswordPermissionsRequest): string =>
    jsonBigint.stringify(
      marshalPasswordPermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PasswordPermissionsRequest =>
    unmarshalPasswordPermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts Patch messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Patch = {
  /** Returns the JSON of the message. */
  toJson: (message: Patch): string =>
    jsonBigint.stringify(marshalPatchSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Patch =>
    unmarshalPatchSchema.parse(parseJson(json)),
};

/** Converts PatchAccountGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PatchAccountGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PatchAccountGroupRequest): string =>
    jsonBigint.stringify(marshalPatchAccountGroupRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PatchAccountGroupRequest =>
    unmarshalPatchAccountGroupRequestSchema.parse(parseJson(json)),
};

/** Converts PatchAccountServicePrincipalRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PatchAccountServicePrincipalRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PatchAccountServicePrincipalRequest): string =>
    jsonBigint.stringify(
      marshalPatchAccountServicePrincipalRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PatchAccountServicePrincipalRequest =>
    unmarshalPatchAccountServicePrincipalRequestSchema.parse(parseJson(json)),
};

/** Converts PatchAccountUserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PatchAccountUserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PatchAccountUserRequest): string =>
    jsonBigint.stringify(marshalPatchAccountUserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PatchAccountUserRequest =>
    unmarshalPatchAccountUserRequestSchema.parse(parseJson(json)),
};

/** Converts PatchGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PatchGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PatchGroupRequest): string =>
    jsonBigint.stringify(marshalPatchGroupRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PatchGroupRequest =>
    unmarshalPatchGroupRequestSchema.parse(parseJson(json)),
};

/** Converts PatchServicePrincipalRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PatchServicePrincipalRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PatchServicePrincipalRequest): string =>
    jsonBigint.stringify(
      marshalPatchServicePrincipalRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PatchServicePrincipalRequest =>
    unmarshalPatchServicePrincipalRequestSchema.parse(parseJson(json)),
};

/** Converts PatchUserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PatchUserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PatchUserRequest): string =>
    jsonBigint.stringify(marshalPatchUserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PatchUserRequest =>
    unmarshalPatchUserRequestSchema.parse(parseJson(json)),
};

/** Converts ResourceMeta messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResourceMeta = {
  /** Returns the JSON of the message. */
  toJson: (message: ResourceMeta): string =>
    jsonBigint.stringify(marshalResourceMetaSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResourceMeta =>
    unmarshalResourceMetaSchema.parse(parseJson(json)),
};

/** Converts ServicePrincipal messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServicePrincipal = {
  /** Returns the JSON of the message. */
  toJson: (message: ServicePrincipal): string =>
    jsonBigint.stringify(marshalServicePrincipalSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServicePrincipal =>
    unmarshalServicePrincipalSchema.parse(parseJson(json)),
};

/** Converts UpdateAccountGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAccountGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAccountGroupRequest): string =>
    jsonBigint.stringify(marshalUpdateAccountGroupRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAccountGroupRequest =>
    unmarshalUpdateAccountGroupRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateAccountServicePrincipalRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAccountServicePrincipalRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAccountServicePrincipalRequest): string =>
    jsonBigint.stringify(
      marshalUpdateAccountServicePrincipalRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAccountServicePrincipalRequest =>
    unmarshalUpdateAccountServicePrincipalRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateAccountUserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAccountUserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAccountUserRequest): string =>
    jsonBigint.stringify(marshalUpdateAccountUserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAccountUserRequest =>
    unmarshalUpdateAccountUserRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateGroupRequest): string =>
    jsonBigint.stringify(marshalUpdateGroupRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateGroupRequest =>
    unmarshalUpdateGroupRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateServicePrincipalRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateServicePrincipalRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateServicePrincipalRequest): string =>
    jsonBigint.stringify(
      marshalUpdateServicePrincipalRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateServicePrincipalRequest =>
    unmarshalUpdateServicePrincipalRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateUserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateUserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateUserRequest): string =>
    jsonBigint.stringify(marshalUpdateUserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateUserRequest =>
    unmarshalUpdateUserRequestSchema.parse(parseJson(json)),
};

/** Converts User messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const User = {
  /** Returns the JSON of the message. */
  toJson: (message: User): string =>
    jsonBigint.stringify(marshalUserSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): User => unmarshalUserSchema.parse(parseJson(json)),
};
