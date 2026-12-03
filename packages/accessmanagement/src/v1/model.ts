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

/** Permission level */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PermissionLevel = {
  CAN_MANAGE: 'CAN_MANAGE',
  CAN_RESTART: 'CAN_RESTART',
  CAN_ATTACH_TO: 'CAN_ATTACH_TO',
  IS_OWNER: 'IS_OWNER',
  CAN_MANAGE_RUN: 'CAN_MANAGE_RUN',
  CAN_VIEW: 'CAN_VIEW',
  CAN_READ: 'CAN_READ',
  CAN_RUN: 'CAN_RUN',
  CAN_EDIT: 'CAN_EDIT',
  CAN_USE: 'CAN_USE',
  CAN_MANAGE_STAGING_VERSIONS: 'CAN_MANAGE_STAGING_VERSIONS',
  CAN_MANAGE_PRODUCTION_VERSIONS: 'CAN_MANAGE_PRODUCTION_VERSIONS',
  CAN_EDIT_METADATA: 'CAN_EDIT_METADATA',
  CAN_VIEW_METADATA: 'CAN_VIEW_METADATA',
  CAN_BIND: 'CAN_BIND',
  CAN_QUERY: 'CAN_QUERY',
  CAN_MONITOR: 'CAN_MONITOR',
  CAN_CREATE: 'CAN_CREATE',
  CAN_MONITOR_ONLY: 'CAN_MONITOR_ONLY',
  CAN_CREATE_APP: 'CAN_CREATE_APP',
} as const;
export type PermissionLevel =
  | (typeof PermissionLevel)[keyof typeof PermissionLevel]
  | (string & {});

/**
 * Defines the identity to be used for authZ of the request on the server side. See one pager for
 * for more information: http://go/acl/service-identity
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RequestAuthzIdentity = {
  REQUEST_AUTHZ_IDENTITY_UNSPECIFIED: 'REQUEST_AUTHZ_IDENTITY_UNSPECIFIED',
  REQUEST_AUTHZ_IDENTITY_USER_CONTEXT: 'REQUEST_AUTHZ_IDENTITY_USER_CONTEXT',
  REQUEST_AUTHZ_IDENTITY_SERVICE_IDENTITY:
    'REQUEST_AUTHZ_IDENTITY_SERVICE_IDENTITY',
} as const;
export type RequestAuthzIdentity =
  | (typeof RequestAuthzIdentity)[keyof typeof RequestAuthzIdentity]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const WorkspacePermission = {
  UNKNOWN: 'UNKNOWN',
  /** The most basic workspace permission */
  USER: 'USER',
  ADMIN: 'ADMIN',
} as const;
export type WorkspacePermission =
  | (typeof WorkspacePermission)[keyof typeof WorkspacePermission]
  | (string & {});

export interface AccessControlRequest {
  principalName?:
    | {
        $case: 'userName';
        /** Username of the user, which is the user's email address. */
        userName: string;
      }
    | {
        $case: 'groupName';
        /** Display name of the group. */
        groupName: string;
      }
    | {
        $case: 'servicePrincipalName';
        /** Application ID of the service principal. */
        servicePrincipalName: string;
      }
    | undefined;
  /** Permission level to grant to the principal. */
  permissionLevel?: PermissionLevel | undefined;
}

export interface AccessControlResponse {
  principalName?:
    | {
        $case: 'userName';
        /** Username of the user, which is the user's email address. */
        userName: string;
      }
    | {
        $case: 'groupName';
        /** Display name of the group. */
        groupName: string;
      }
    | {
        $case: 'servicePrincipalName';
        /** Application ID of the service principal. */
        servicePrincipalName: string;
      }
    | undefined;
  /** Display name of the user or service principal. */
  displayName?: string | undefined;
  /** Permission levels the principal holds on the object, both granted directly and inherited. */
  allPermissions?: Permission[] | undefined;
}

/**
 * represents an identity trying to access a resource - user or a service principal
 * group can be a principal of a permission set assignment but an actor is always a user or a service principal
 */
export interface Actor {
  kind?: {$case: 'actorId'; actorId: bigint} | undefined;
}

export interface CheckPolicyRequest {
  actor?: Actor | undefined;
  permission?: string | undefined;
  /**
   * Ex: (servicePrincipal/use, accounts/<account-id>/servicePrincipals/<sp-id>)
   * Ex: (servicePrincipal.ruleSet/update, accounts/<account-id>/servicePrincipals/<sp-id>/ruleSets/default)
   */
  resource?: string | undefined;
  consistencyToken?: ConsistencyToken | undefined;
  authzIdentity?: RequestAuthzIdentity | undefined;
  resourceInfo?: ResourceInfo | undefined;
}

export interface CheckPolicyResponse {
  isPermitted?: boolean | undefined;
  consistencyToken?: ConsistencyToken | undefined;
}

export interface ConsistencyToken {
  value?: string | undefined;
}

/** Request to add a group to the workspace's restrict sharing list. */
export interface CreateRestrictedSharingGroupRequest {
  /**
   * The numeric id of the group to restrict. The group must belong to the
   * caller's account and can't be a system group.
   */
  restrictedSharingGroupId?: string | undefined;
  /**
   * The restricted sharing group to create. It has no client-set fields; the
   * group is identified by restricted_sharing_group_id.
   */
  restrictedSharingGroup?: RestrictedSharingGroup | undefined;
}

/** Request to remove a group from the workspace's restricted list. */
export interface DeleteRestrictedSharingGroupRequest {
  /**
   * The name of the restricted sharing group to delete.
   * Format: `restricted-sharing-groups/{restricted_sharing_group_id}`
   */
  name?: string | undefined;
}

/** Removes all permission assignments for a workspace given a principal. */
export interface DeleteWorkspacePermissionAssignmentRequest {
  /** The account ID. */
  accountId?: string | undefined;
  /** The workspace ID for the account. */
  workspaceId?: bigint | undefined;
  /** The ID of the user, service principal, or group. */
  principalId?: bigint | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteWorkspacePermissionAssignmentResponse {}

export interface GetObjectPermissionsRequest {
  /** The type of the request object. Can be one of the following: alerts, alertsv2, authorization, clusters, cluster-policies, dashboards, database-projects, dbsql-dashboards, directories, experiments, files, genie, instance-pools, jobs, knowledge-assistants, notebooks, pipelines, queries, registered-models, repos, serving-endpoints, supervisor-agents, vector-search-endpoints, or warehouses. */
  requestObjectType?: string | undefined;
  /**
   * The id of the object. It is the id that the object's own API uses, for example the cluster id for
   * clusters, the job id for jobs, and the workspace object id for notebooks and directories. For the
   * `authorization` object type, use `tokens` to manage token permissions.
   */
  requestObjectId?: string | undefined;
}

/** Request to get a restricted sharing group in the caller's workspace. */
export interface GetRestrictedSharingGroupRequest {
  /**
   * The name of the restricted sharing group to get.
   * Format: `restricted-sharing-groups/{restricted_sharing_group_id}`
   */
  name?: string | undefined;
}

export interface GetRuleSetRequest {
  /** <Databricks> account ID. */
  accountId?: string | undefined;
  /**
   * The ruleset name associated with the request.
   *
   * Examples | Summary
   * :--- | :---
   * `name=accounts/<ACCOUNT_ID>/ruleSets/default` | A name for a rule set on the account.
   * `name=accounts/<ACCOUNT_ID>/groups/<GROUP_ID>/ruleSets/default` | A name for a rule set on the group.
   * `name=accounts/<ACCOUNT_ID>/servicePrincipals/<SERVICE_PRINCIPAL_APPLICATION_ID>/ruleSets/default` | A name for a rule set on the service principal.
   * `name=accounts/<ACCOUNT_ID>/tagPolicies/<TAG_POLICY_ID>/ruleSets/default` | A name for a rule set on the tag policy.
   */
  name?: string | undefined;
  /**
   * Etag used for versioning. The response is at least as fresh as the eTag provided. Etag is used for optimistic
   * concurrency control as a way to help prevent simultaneous updates of a rule set from overwriting each other. It is
   * strongly suggested that systems make use of the etag in the read -> modify -> write pattern to perform rule set
   * updates in order to avoid race conditions that is get an etag from a GET rule set request, and pass it with the
   * PUT update request to identify the rule set version you are updating.
   *
   * Examples | Summary
   * :--- | :---
   * `etag=` | An empty etag can only be used in GET to indicate no freshness requirements.
   * `etag=RENUAAABhSweA4NvVmmUYdiU717H3Tgy0UJdor3gE4a+mq/oj9NjAf8ZsQ==` | An etag encoded a specific version of the rule set to get or to be updated.
   */
  etag?: string | undefined;
}

export interface GrantRule {
  /**
   * Principals this grant rule applies to.
   * A principal can be a user (for end users), a service principal (for applications and
   * compute workloads), or an account group. Each principal has its own identifier format:
   * * users/<USERNAME>
   * * groups/<GROUP_NAME>
   * * servicePrincipals/<SERVICE_PRINCIPAL_APPLICATION_ID>
   */
  principals?: string[] | undefined;
  /** Role that is assigned to the list of principals. */
  role?: string | undefined;
}

export interface ListAssignableRolesForResourceRequest {
  /** <Databricks> account ID. */
  accountId?: string | undefined;
  /**
   * The resource name for which assignable roles will be listed.
   *
   * Examples | Summary
   * :--- | :---
   * `resource=accounts/<ACCOUNT_ID>` | A resource name for the account.
   * `resource=accounts/<ACCOUNT_ID>/groups/<GROUP_ID>` | A resource name for the group.
   * `resource=accounts/<ACCOUNT_ID>/servicePrincipals/<SP_ID>` | A resource name for the service principal.
   * `resource=accounts/<ACCOUNT_ID>/tagPolicies/<TAG_POLICY_ID>` | A resource name for the tag policy.
   */
  resource?: string | undefined;
}

export interface ListAssignableRolesForResourceResponse {
  roles?: Role[] | undefined;
}

export interface ListPermissionLevelsRequest {
  /** The type of the request object. Can be one of the following: alerts, alertsv2, authorization, clusters, cluster-policies, dashboards, database-projects, dbsql-dashboards, directories, experiments, files, genie, instance-pools, jobs, knowledge-assistants, notebooks, pipelines, queries, registered-models, repos, serving-endpoints, supervisor-agents, vector-search-endpoints, or warehouses. */
  requestObjectType?: string | undefined;
  /**
   * The id of the object. It is the id that the object's own API uses, for example the cluster id for
   * clusters, the job id for jobs, and the workspace object id for notebooks and directories. For the
   * `authorization` object type, use `tokens` to manage token permissions.
   */
  requestObjectId?: string | undefined;
}

export interface ListPermissionLevelsResponse {
  /** Permission levels that can be granted on objects of the requested type. */
  permissionLevels?: PermissionsDescription[] | undefined;
}

/** Request to list the restricted sharing groups in the caller's workspace. */
export interface ListRestrictedSharingGroupsRequest {
  /**
   * The maximum number of groups to return. The service may return fewer.
   * If unspecified or 0, at most 100 groups are returned. Values above 100 are
   * coerced to 100. Negative values are rejected.
   */
  pageSize?: number | undefined;
  /**
   * A page token from a previous ListRestrictedSharingGroups call. Provide
   * this to retrieve the subsequent page.
   */
  pageToken?: string | undefined;
}

/** A page of restricted sharing groups in the caller's workspace. */
export interface ListRestrictedSharingGroupsResponse {
  /**
   * The restricted sharing groups in the workspace. Only groups that still
   * belong to the caller's account are returned.
   */
  restrictedSharingGroups?: RestrictedSharingGroup[] | undefined;
  /**
   * A token that can be sent as page_token to retrieve the next page. If this
   * field is omitted, there are no subsequent pages.
   */
  nextPageToken?: string | undefined;
}

/** Gets all the permission assignments for a workspace, given an account and a workspace. */
export interface ListWorkspacePermissionAssignmentsRequest {
  /** The account ID. */
  accountId?: string | undefined;
  /** The workspace ID for the account. */
  workspaceId?: bigint | undefined;
}

export interface ListWorkspacePermissionAssignmentsResponse {
  /** Array of permissions assignments defined for a workspace. */
  permissionAssignments?: WorkspacePermissionAssignmentOutput[] | undefined;
}

/** List permissions for a workspace, given an account and a workspace. */
export interface ListWorkspacePermissionsRequest {
  /** The account ID. */
  accountId?: string | undefined;
  /** The workspace ID. */
  workspaceId?: bigint | undefined;
}

export interface ListWorkspacePermissionsResponse {
  /** Array of permissions defined for a workspace. */
  permissions?: PermissionOutput[] | undefined;
}

export interface MigratePermissionsRequest {
  /** WorkspaceId of the associated workspace where the permission migration will occur. */
  workspaceId?: bigint | undefined;
  /** The name of the workspace group that permissions will be migrated from. */
  fromWorkspaceGroupName?: string | undefined;
  /** The name of the account group that permissions will be migrated to. */
  toAccountGroupName?: string | undefined;
  /** The maximum number of permissions that will be migrated. */
  size?: number | undefined;
}

export interface MigratePermissionsResponse {
  /** Number of permissions migrated. */
  permissionsMigrated?: number | undefined;
}

export interface Permission {
  /** Permission level the principal holds on the object. */
  permissionLevel?: PermissionLevel | undefined;
  /**
   * Whether the permission is inherited from a parent object or the root object instead of being
   * granted directly on the object.
   */
  inherited?: boolean | undefined;
  /** Paths of the objects the permission is inherited from. It is only set when `inherited` is true. */
  inheritedFromObject?: string[] | undefined;
}

export interface PermissionOutput {
  permissionLevel?: WorkspacePermission | undefined;
  /** The results of a permissions query. */
  description?: string | undefined;
}

export interface PermissionsDescription {
  /** Permission level that can be granted on the object. */
  permissionLevel?: PermissionLevel | undefined;
  /** Human-readable description of the permission level. */
  description?: string | undefined;
}

/** The permissions set on an object, with one entry per principal that holds a permission on it. */
export interface PermissionsResponse {
  /**
   * Path that identifies the object in the access control list, built from the object type and the
   * object id.
   */
  objectId?: string | undefined;
  /**
   * Type of the object, as recorded in the access control list. It can differ from the
   * `request_object_type` path segment, for example a request for `clusters` returns `cluster`.
   */
  objectType?: string | undefined;
  /**
   * Permissions on the object, with one entry per principal. Each entry lists the principal's direct
   * and inherited permission levels.
   */
  accessControlList?: AccessControlResponse[] | undefined;
}

/** Information about the principal assigned to the workspace. */
export interface PrincipalOutput {
  principalName?:
    | {
        $case: 'userName';
        /** The username of the user. Present only if the principal is a user. */
        userName: string;
      }
    | {
        $case: 'groupName';
        /** The group name of the group. Present only if the principal is a group. */
        groupName: string;
      }
    | {
        $case: 'servicePrincipalName';
        /** The name of the service principal. Present only if the principal is a service principal. */
        servicePrincipalName: string;
      }
    | undefined;
  /** The unique, opaque id of the principal. */
  principalId?: bigint | undefined;
  /** The display name of the principal. */
  displayName?: string | undefined;
}

export interface ResourceInfo {
  /** Id of the current resource. */
  id?: string | undefined;
  /**
   * Deprecated: use `contributing_resources`.
   * Parent resource info for the current resource. The parent may have another parent.
   */
  parentResourceInfo?: ResourceInfo | undefined;
  /** The legacy acl path of the current resource. */
  legacyAclPath?: string | undefined;
}

/**
 * A RestrictedSharingGroup is a group on the workspace's restrict sharing list.
 * The group must belong to the caller's account. A user or service principal
 * acting as the group, or as a group nested under it, can't share workspace
 * assets owned by that group. Users and service principals acting as their own
 * identities aren't affected.
 */
export interface RestrictedSharingGroup {
  /**
   * The resource name of the restricted sharing group.
   * Format: `restricted-sharing-groups/{restricted_sharing_group_id}`
   * Example: `restricted-sharing-groups/123`
   */
  name?: string | undefined;
  /**
   * The numeric id of the restricted group. The group must belong to the
   * caller's account and can't be a system group.
   */
  restrictedSharingGroupId?: string | undefined;
  /** The display name of the restricted group. */
  groupDisplayName?: string | undefined;
}

export interface Role {
  /** Role to assign to a principal or a list of principals on a resource. */
  name?: string | undefined;
}

export interface RuleSet {
  /** Name of the rule set. */
  name?: string | undefined;
  /**
   * Identifies the version of the rule set returned.
   * Etag used for versioning. The response is at least as fresh as the eTag provided.
   * Etag is used for optimistic concurrency control as a way to help prevent simultaneous
   * updates of a rule set from overwriting each other. It is strongly suggested that systems
   * make use of the etag in the read -> modify -> write pattern to perform rule set updates in
   * order to avoid race conditions that is get an etag from a GET rule set request, and pass it
   * with the PUT update request to identify the rule set version you are updating.
   */
  etag?: string | undefined;
  grantRules?: GrantRule[] | undefined;
}

export interface RuleSetUpdateRequest {
  /** Name of the rule set. */
  name?: string | undefined;
  /**
   * Identifies the version of the rule set returned.
   * Etag used for versioning. The response is at least as fresh as the eTag provided.
   * Etag is used for optimistic concurrency control as a way to help prevent simultaneous
   * updates of a rule set from overwriting each other. It is strongly suggested that systems
   * make use of the etag in the read -> modify -> write pattern to perform rule set updates in
   * order to avoid race conditions that is get an etag from a GET rule set request, and pass it
   * with the PUT update request to identify the rule set version you are updating.
   */
  etag?: string | undefined;
  grantRules?: GrantRule[] | undefined;
}

export interface SetObjectPermissionsRequest {
  /** The type of the request object. Can be one of the following: alerts, alertsv2, authorization, clusters, cluster-policies, dashboards, database-projects, dbsql-dashboards, directories, experiments, files, genie, instance-pools, jobs, knowledge-assistants, notebooks, pipelines, queries, registered-models, repos, serving-endpoints, supervisor-agents, vector-search-endpoints, or warehouses. */
  requestObjectType?: string | undefined;
  /**
   * The id of the object. It is the id that the object's own API uses, for example the cluster id for
   * clusters, the job id for jobs, and the workspace object id for notebooks and directories. For the
   * `authorization` object type, use `tokens` to manage token permissions.
   */
  requestObjectId?: string | undefined;
  /**
   * Permissions to apply to the object, with one entry per principal. Each entry names exactly one
   * principal through `user_name`, `group_name` or `service_principal_name` and the
   * `permission_level` for that principal.
   */
  accessControlList?: AccessControlRequest[] | undefined;
}

export interface UpdateObjectPermissionsRequest {
  /** The type of the request object. Can be one of the following: alerts, alertsv2, authorization, clusters, cluster-policies, dashboards, database-projects, dbsql-dashboards, directories, experiments, files, genie, instance-pools, jobs, knowledge-assistants, notebooks, pipelines, queries, registered-models, repos, serving-endpoints, supervisor-agents, vector-search-endpoints, or warehouses. */
  requestObjectType?: string | undefined;
  /**
   * The id of the object. It is the id that the object's own API uses, for example the cluster id for
   * clusters, the job id for jobs, and the workspace object id for notebooks and directories. For the
   * `authorization` object type, use `tokens` to manage token permissions.
   */
  requestObjectId?: string | undefined;
  /**
   * Permissions to apply to the object, with one entry per principal. Each entry names exactly one
   * principal through `user_name`, `group_name` or `service_principal_name` and the
   * `permission_level` for that principal.
   */
  accessControlList?: AccessControlRequest[] | undefined;
}

export interface UpdateRuleSetRequest {
  /** <Databricks> account ID. */
  accountId?: string | undefined;
  /** Name of the rule set. */
  name?: string | undefined;
  ruleSet?: RuleSetUpdateRequest | undefined;
}

export interface UpdateWorkspacePermissionAssignmentRequest {
  /** The account ID. */
  accountId?: string | undefined;
  /** The workspace ID. */
  workspaceId?: bigint | undefined;
  /** The ID of the user, service principal, or group. */
  principalId?: bigint | undefined;
  /**
   * Array of permissions assignments to update on the workspace.
   * Valid values are "USER" and "ADMIN" (case-sensitive).
   * If both "USER" and "ADMIN" are provided, "ADMIN" takes precedence.
   * Other values will be ignored.
   * Note that excluding this field, or providing unsupported values, will have the same effect as providing an empty list, which will result in the deletion of all permissions for the principal.
   */
  permissions?: WorkspacePermission[] | undefined;
}

/**
 * The output format for existing workspace PermissionAssignment records, which contains some info for
 * user consumption.
 */
export interface WorkspacePermissionAssignmentOutput {
  /** Information about the principal assigned to the workspace. */
  principal?: PrincipalOutput | undefined;
  /** The permissions level of the principal. */
  permissions?: WorkspacePermission[] | undefined;
  /** Error response associated with a workspace permission assignment, if any. */
  error?: string | undefined;
}

export const unmarshalAccessControlRequestSchema: z.ZodType<AccessControlRequest> =
  z
    .object({
      user_name: z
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
      permission_level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.user_name, d.group_name, d.service_principal_name].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'AccessControlRequest.PrincipalName: multiple oneof members set',
      }
    )
    .transform(d => ({
      principalName:
        d.user_name !== undefined
          ? {$case: 'userName' as const, userName: d.user_name}
          : d.group_name !== undefined
            ? {$case: 'groupName' as const, groupName: d.group_name}
            : d.service_principal_name !== undefined
              ? {
                  $case: 'servicePrincipalName' as const,
                  servicePrincipalName: d.service_principal_name,
                }
              : undefined,
      permissionLevel: d.permission_level,
    }));

export const unmarshalAccessControlResponseSchema: z.ZodType<AccessControlResponse> =
  z
    .object({
      user_name: z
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
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      all_permissions: z
        .array(z.lazy(() => unmarshalPermissionSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.user_name, d.group_name, d.service_principal_name].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'AccessControlResponse.PrincipalName: multiple oneof members set',
      }
    )
    .transform(d => ({
      principalName:
        d.user_name !== undefined
          ? {$case: 'userName' as const, userName: d.user_name}
          : d.group_name !== undefined
            ? {$case: 'groupName' as const, groupName: d.group_name}
            : d.service_principal_name !== undefined
              ? {
                  $case: 'servicePrincipalName' as const,
                  servicePrincipalName: d.service_principal_name,
                }
              : undefined,
      displayName: d.display_name,
      allPermissions: d.all_permissions,
    }));

export const unmarshalActorSchema: z.ZodType<Actor> = z
  .object({
    actor_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    kind:
      d.actor_id !== undefined
        ? {$case: 'actorId' as const, actorId: d.actor_id}
        : undefined,
  }));

export const unmarshalCheckPolicyRequestSchema: z.ZodType<CheckPolicyRequest> =
  z
    .object({
      actor: z
        .lazy(() => unmarshalActorSchema)
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      consistency_token: z
        .lazy(() => unmarshalConsistencyTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
      authz_identity: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource_info: z
        .lazy(() => unmarshalResourceInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      actor: d.actor,
      permission: d.permission,
      resource: d.resource,
      consistencyToken: d.consistency_token,
      authzIdentity: d.authz_identity,
      resourceInfo: d.resource_info,
    }));

export const unmarshalCheckPolicyResponseSchema: z.ZodType<CheckPolicyResponse> =
  z
    .object({
      is_permitted: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      consistency_token: z
        .lazy(() => unmarshalConsistencyTokenSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      isPermitted: d.is_permitted,
      consistencyToken: d.consistency_token,
    }));

export const unmarshalConsistencyTokenSchema: z.ZodType<ConsistencyToken> = z
  .object({
    value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    value: d.value,
  }));

export const unmarshalCreateRestrictedSharingGroupRequestSchema: z.ZodType<CreateRestrictedSharingGroupRequest> =
  z
    .object({
      restricted_sharing_group_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      restricted_sharing_group: z
        .lazy(() => unmarshalRestrictedSharingGroupSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      restrictedSharingGroupId: d.restricted_sharing_group_id,
      restrictedSharingGroup: d.restricted_sharing_group,
    }));

export const unmarshalDeleteRestrictedSharingGroupRequestSchema: z.ZodType<DeleteRestrictedSharingGroupRequest> =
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

export const unmarshalDeleteWorkspacePermissionAssignmentRequestSchema: z.ZodType<DeleteWorkspacePermissionAssignmentRequest> =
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
      principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      workspaceId: d.workspace_id,
      principalId: d.principal_id,
    }));

export const unmarshalDeleteWorkspacePermissionAssignmentResponseSchema: z.ZodType<DeleteWorkspacePermissionAssignmentResponse> =
  z.object({});

export const unmarshalGetObjectPermissionsRequestSchema: z.ZodType<GetObjectPermissionsRequest> =
  z
    .object({
      request_object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      request_object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      requestObjectType: d.request_object_type,
      requestObjectId: d.request_object_id,
    }));

export const unmarshalGetRestrictedSharingGroupRequestSchema: z.ZodType<GetRestrictedSharingGroupRequest> =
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

export const unmarshalGetRuleSetRequestSchema: z.ZodType<GetRuleSetRequest> = z
  .object({
    account_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    accountId: d.account_id,
    name: d.name,
    etag: d.etag,
  }));

export const unmarshalGrantRuleSchema: z.ZodType<GrantRule> = z
  .object({
    principals: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    role: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    principals: d.principals,
    role: d.role,
  }));

export const unmarshalListAssignableRolesForResourceRequestSchema: z.ZodType<ListAssignableRolesForResourceRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      resource: d.resource,
    }));

export const unmarshalListAssignableRolesForResourceResponseSchema: z.ZodType<ListAssignableRolesForResourceResponse> =
  z
    .object({
      roles: z
        .array(z.lazy(() => unmarshalRoleSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      roles: d.roles,
    }));

export const unmarshalListPermissionLevelsRequestSchema: z.ZodType<ListPermissionLevelsRequest> =
  z
    .object({
      request_object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      request_object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      requestObjectType: d.request_object_type,
      requestObjectId: d.request_object_id,
    }));

export const unmarshalListPermissionLevelsResponseSchema: z.ZodType<ListPermissionLevelsResponse> =
  z
    .object({
      permission_levels: z
        .array(z.lazy(() => unmarshalPermissionsDescriptionSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permissionLevels: d.permission_levels,
    }));

export const unmarshalListRestrictedSharingGroupsRequestSchema: z.ZodType<ListRestrictedSharingGroupsRequest> =
  z
    .object({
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
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListRestrictedSharingGroupsResponseSchema: z.ZodType<ListRestrictedSharingGroupsResponse> =
  z
    .object({
      restricted_sharing_groups: z
        .array(z.lazy(() => unmarshalRestrictedSharingGroupSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      restrictedSharingGroups: d.restricted_sharing_groups,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListWorkspacePermissionAssignmentsRequestSchema: z.ZodType<ListWorkspacePermissionAssignmentsRequest> =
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

export const unmarshalListWorkspacePermissionAssignmentsResponseSchema: z.ZodType<ListWorkspacePermissionAssignmentsResponse> =
  z
    .object({
      permission_assignments: z
        .array(z.lazy(() => unmarshalWorkspacePermissionAssignmentOutputSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permissionAssignments: d.permission_assignments,
    }));

export const unmarshalListWorkspacePermissionsRequestSchema: z.ZodType<ListWorkspacePermissionsRequest> =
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

export const unmarshalListWorkspacePermissionsResponseSchema: z.ZodType<ListWorkspacePermissionsResponse> =
  z
    .object({
      permissions: z
        .array(z.lazy(() => unmarshalPermissionOutputSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permissions: d.permissions,
    }));

export const unmarshalMigratePermissionsRequestSchema: z.ZodType<MigratePermissionsRequest> =
  z
    .object({
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      from_workspace_group_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      to_account_group_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceId: d.workspace_id,
      fromWorkspaceGroupName: d.from_workspace_group_name,
      toAccountGroupName: d.to_account_group_name,
      size: d.size,
    }));

export const unmarshalMigratePermissionsResponseSchema: z.ZodType<MigratePermissionsResponse> =
  z
    .object({
      permissions_migrated: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permissionsMigrated: d.permissions_migrated,
    }));

export const unmarshalPermissionSchema: z.ZodType<Permission> = z
  .object({
    permission_level: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    inherited: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    inherited_from_object: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    permissionLevel: d.permission_level,
    inherited: d.inherited,
    inheritedFromObject: d.inherited_from_object,
  }));

export const unmarshalPermissionOutputSchema: z.ZodType<PermissionOutput> = z
  .object({
    permission_level: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    permissionLevel: d.permission_level,
    description: d.description,
  }));

export const unmarshalPermissionsDescriptionSchema: z.ZodType<PermissionsDescription> =
  z
    .object({
      permission_level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permissionLevel: d.permission_level,
      description: d.description,
    }));

export const unmarshalPermissionsResponseSchema: z.ZodType<PermissionsResponse> =
  z
    .object({
      object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      access_control_list: z
        .array(z.lazy(() => unmarshalAccessControlResponseSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      objectId: d.object_id,
      objectType: d.object_type,
      accessControlList: d.access_control_list,
    }));

export const unmarshalPrincipalOutputSchema: z.ZodType<PrincipalOutput> = z
  .object({
    user_name: z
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
    principal_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.user_name, d.group_name, d.service_principal_name].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'PrincipalOutput.PrincipalName: multiple oneof members set'}
  )
  .transform(d => ({
    principalName:
      d.user_name !== undefined
        ? {$case: 'userName' as const, userName: d.user_name}
        : d.group_name !== undefined
          ? {$case: 'groupName' as const, groupName: d.group_name}
          : d.service_principal_name !== undefined
            ? {
                $case: 'servicePrincipalName' as const,
                servicePrincipalName: d.service_principal_name,
              }
            : undefined,
    principalId: d.principal_id,
    displayName: d.display_name,
  }));

export const unmarshalResourceInfoSchema: z.ZodType<ResourceInfo> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_resource_info: z
      .lazy(() => unmarshalResourceInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    legacy_acl_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    parentResourceInfo: d.parent_resource_info,
    legacyAclPath: d.legacy_acl_path,
  }));

export const unmarshalRestrictedSharingGroupSchema: z.ZodType<RestrictedSharingGroup> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      restricted_sharing_group_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      group_display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      restrictedSharingGroupId: d.restricted_sharing_group_id,
      groupDisplayName: d.group_display_name,
    }));

export const unmarshalRoleSchema: z.ZodType<Role> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalRuleSetSchema: z.ZodType<RuleSet> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    grant_rules: z
      .array(z.lazy(() => unmarshalGrantRuleSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    etag: d.etag,
    grantRules: d.grant_rules,
  }));

export const unmarshalRuleSetUpdateRequestSchema: z.ZodType<RuleSetUpdateRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      grant_rules: z
        .array(z.lazy(() => unmarshalGrantRuleSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      etag: d.etag,
      grantRules: d.grant_rules,
    }));

export const unmarshalSetObjectPermissionsRequestSchema: z.ZodType<SetObjectPermissionsRequest> =
  z
    .object({
      request_object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      request_object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      access_control_list: z
        .array(z.lazy(() => unmarshalAccessControlRequestSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      requestObjectType: d.request_object_type,
      requestObjectId: d.request_object_id,
      accessControlList: d.access_control_list,
    }));

export const unmarshalUpdateObjectPermissionsRequestSchema: z.ZodType<UpdateObjectPermissionsRequest> =
  z
    .object({
      request_object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      request_object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      access_control_list: z
        .array(z.lazy(() => unmarshalAccessControlRequestSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      requestObjectType: d.request_object_type,
      requestObjectId: d.request_object_id,
      accessControlList: d.access_control_list,
    }));

export const unmarshalUpdateRuleSetRequestSchema: z.ZodType<UpdateRuleSetRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      rule_set: z
        .lazy(() => unmarshalRuleSetUpdateRequestSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      name: d.name,
      ruleSet: d.rule_set,
    }));

export const unmarshalUpdateWorkspacePermissionAssignmentRequestSchema: z.ZodType<UpdateWorkspacePermissionAssignmentRequest> =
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
      principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      permissions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      workspaceId: d.workspace_id,
      principalId: d.principal_id,
      permissions: d.permissions,
    }));

export const unmarshalWorkspacePermissionAssignmentOutputSchema: z.ZodType<WorkspacePermissionAssignmentOutput> =
  z
    .object({
      principal: z
        .lazy(() => unmarshalPrincipalOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      permissions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      error: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      principal: d.principal,
      permissions: d.permissions,
      error: d.error,
    }));

export const marshalAccessControlRequestSchema: z.ZodType = z
  .object({
    principalName: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('userName'), userName: z.string()}),
        z.object({$case: z.literal('groupName'), groupName: z.string()}),
        z.object({
          $case: z.literal('servicePrincipalName'),
          servicePrincipalName: z.string(),
        }),
      ])
      .optional(),
    permissionLevel: z.string().optional(),
  })
  .transform(d => ({
    ...(d.principalName?.$case === 'userName' && {
      user_name: d.principalName.userName,
    }),
    ...(d.principalName?.$case === 'groupName' && {
      group_name: d.principalName.groupName,
    }),
    ...(d.principalName?.$case === 'servicePrincipalName' && {
      service_principal_name: d.principalName.servicePrincipalName,
    }),
    permission_level: d.permissionLevel,
  }));

export const marshalAccessControlResponseSchema: z.ZodType = z
  .object({
    principalName: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('userName'), userName: z.string()}),
        z.object({$case: z.literal('groupName'), groupName: z.string()}),
        z.object({
          $case: z.literal('servicePrincipalName'),
          servicePrincipalName: z.string(),
        }),
      ])
      .optional(),
    displayName: z.string().optional(),
    allPermissions: z.array(z.lazy(() => marshalPermissionSchema)).optional(),
  })
  .transform(d => ({
    ...(d.principalName?.$case === 'userName' && {
      user_name: d.principalName.userName,
    }),
    ...(d.principalName?.$case === 'groupName' && {
      group_name: d.principalName.groupName,
    }),
    ...(d.principalName?.$case === 'servicePrincipalName' && {
      service_principal_name: d.principalName.servicePrincipalName,
    }),
    display_name: d.displayName,
    all_permissions: d.allPermissions,
  }));

export const marshalActorSchema: z.ZodType = z
  .object({
    kind: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('actorId'), actorId: z.bigint()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.kind?.$case === 'actorId' && {actor_id: d.kind.actorId}),
  }));

export const marshalCheckPolicyRequestSchema: z.ZodType = z
  .object({
    actor: z.lazy(() => marshalActorSchema).optional(),
    permission: z.string().optional(),
    resource: z.string().optional(),
    consistencyToken: z.lazy(() => marshalConsistencyTokenSchema).optional(),
    authzIdentity: z.string().optional(),
    resourceInfo: z.lazy(() => marshalResourceInfoSchema).optional(),
  })
  .transform(d => ({
    actor: d.actor,
    permission: d.permission,
    resource: d.resource,
    consistency_token: d.consistencyToken,
    authz_identity: d.authzIdentity,
    resource_info: d.resourceInfo,
  }));

export const marshalCheckPolicyResponseSchema: z.ZodType = z
  .object({
    isPermitted: z.boolean().optional(),
    consistencyToken: z.lazy(() => marshalConsistencyTokenSchema).optional(),
  })
  .transform(d => ({
    is_permitted: d.isPermitted,
    consistency_token: d.consistencyToken,
  }));

export const marshalConsistencyTokenSchema: z.ZodType = z
  .object({
    value: z.string().optional(),
  })
  .transform(d => ({
    value: d.value,
  }));

export const marshalCreateRestrictedSharingGroupRequestSchema: z.ZodType = z
  .object({
    restrictedSharingGroupId: z.string().optional(),
    restrictedSharingGroup: z
      .lazy(() => marshalRestrictedSharingGroupSchema)
      .optional(),
  })
  .transform(d => ({
    restricted_sharing_group_id: d.restrictedSharingGroupId,
    restricted_sharing_group: d.restrictedSharingGroup,
  }));

export const marshalDeleteRestrictedSharingGroupRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteWorkspacePermissionAssignmentRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      workspaceId: z.bigint().optional(),
      principalId: z.bigint().optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      workspace_id: d.workspaceId,
      principal_id: d.principalId,
    }));

export const marshalDeleteWorkspacePermissionAssignmentResponseSchema: z.ZodType =
  z.object({});

export const marshalGetObjectPermissionsRequestSchema: z.ZodType = z
  .object({
    requestObjectType: z.string().optional(),
    requestObjectId: z.string().optional(),
  })
  .transform(d => ({
    request_object_type: d.requestObjectType,
    request_object_id: d.requestObjectId,
  }));

export const marshalGetRestrictedSharingGroupRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetRuleSetRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    name: z.string().optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    name: d.name,
    etag: d.etag,
  }));

export const marshalGrantRuleSchema: z.ZodType = z
  .object({
    principals: z.array(z.string()).optional(),
    role: z.string().optional(),
  })
  .transform(d => ({
    principals: d.principals,
    role: d.role,
  }));

export const marshalListAssignableRolesForResourceRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    resource: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    resource: d.resource,
  }));

export const marshalListAssignableRolesForResourceResponseSchema: z.ZodType = z
  .object({
    roles: z.array(z.lazy(() => marshalRoleSchema)).optional(),
  })
  .transform(d => ({
    roles: d.roles,
  }));

export const marshalListPermissionLevelsRequestSchema: z.ZodType = z
  .object({
    requestObjectType: z.string().optional(),
    requestObjectId: z.string().optional(),
  })
  .transform(d => ({
    request_object_type: d.requestObjectType,
    request_object_id: d.requestObjectId,
  }));

export const marshalListPermissionLevelsResponseSchema: z.ZodType = z
  .object({
    permissionLevels: z
      .array(z.lazy(() => marshalPermissionsDescriptionSchema))
      .optional(),
  })
  .transform(d => ({
    permission_levels: d.permissionLevels,
  }));

export const marshalListRestrictedSharingGroupsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListRestrictedSharingGroupsResponseSchema: z.ZodType = z
  .object({
    restrictedSharingGroups: z
      .array(z.lazy(() => marshalRestrictedSharingGroupSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    restricted_sharing_groups: d.restrictedSharingGroups,
    next_page_token: d.nextPageToken,
  }));

export const marshalListWorkspacePermissionAssignmentsRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      workspaceId: z.bigint().optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      workspace_id: d.workspaceId,
    }));

export const marshalListWorkspacePermissionAssignmentsResponseSchema: z.ZodType =
  z
    .object({
      permissionAssignments: z
        .array(z.lazy(() => marshalWorkspacePermissionAssignmentOutputSchema))
        .optional(),
    })
    .transform(d => ({
      permission_assignments: d.permissionAssignments,
    }));

export const marshalListWorkspacePermissionsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    workspaceId: z.bigint().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    workspace_id: d.workspaceId,
  }));

export const marshalListWorkspacePermissionsResponseSchema: z.ZodType = z
  .object({
    permissions: z
      .array(z.lazy(() => marshalPermissionOutputSchema))
      .optional(),
  })
  .transform(d => ({
    permissions: d.permissions,
  }));

export const marshalMigratePermissionsRequestSchema: z.ZodType = z
  .object({
    workspaceId: z.bigint().optional(),
    fromWorkspaceGroupName: z.string().optional(),
    toAccountGroupName: z.string().optional(),
    size: z.number().int().optional(),
  })
  .transform(d => ({
    workspace_id: d.workspaceId,
    from_workspace_group_name: d.fromWorkspaceGroupName,
    to_account_group_name: d.toAccountGroupName,
    size: d.size,
  }));

export const marshalMigratePermissionsResponseSchema: z.ZodType = z
  .object({
    permissionsMigrated: z.number().int().optional(),
  })
  .transform(d => ({
    permissions_migrated: d.permissionsMigrated,
  }));

export const marshalPermissionSchema: z.ZodType = z
  .object({
    permissionLevel: z.string().optional(),
    inherited: z.boolean().optional(),
    inheritedFromObject: z.array(z.string()).optional(),
  })
  .transform(d => ({
    permission_level: d.permissionLevel,
    inherited: d.inherited,
    inherited_from_object: d.inheritedFromObject,
  }));

export const marshalPermissionOutputSchema: z.ZodType = z
  .object({
    permissionLevel: z.string().optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    permission_level: d.permissionLevel,
    description: d.description,
  }));

export const marshalPermissionsDescriptionSchema: z.ZodType = z
  .object({
    permissionLevel: z.string().optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    permission_level: d.permissionLevel,
    description: d.description,
  }));

export const marshalPermissionsResponseSchema: z.ZodType = z
  .object({
    objectId: z.string().optional(),
    objectType: z.string().optional(),
    accessControlList: z
      .array(z.lazy(() => marshalAccessControlResponseSchema))
      .optional(),
  })
  .transform(d => ({
    object_id: d.objectId,
    object_type: d.objectType,
    access_control_list: d.accessControlList,
  }));

export const marshalPrincipalOutputSchema: z.ZodType = z
  .object({
    principalName: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('userName'), userName: z.string()}),
        z.object({$case: z.literal('groupName'), groupName: z.string()}),
        z.object({
          $case: z.literal('servicePrincipalName'),
          servicePrincipalName: z.string(),
        }),
      ])
      .optional(),
    principalId: z.bigint().optional(),
    displayName: z.string().optional(),
  })
  .transform(d => ({
    ...(d.principalName?.$case === 'userName' && {
      user_name: d.principalName.userName,
    }),
    ...(d.principalName?.$case === 'groupName' && {
      group_name: d.principalName.groupName,
    }),
    ...(d.principalName?.$case === 'servicePrincipalName' && {
      service_principal_name: d.principalName.servicePrincipalName,
    }),
    principal_id: d.principalId,
    display_name: d.displayName,
  }));

export const marshalResourceInfoSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    parentResourceInfo: z.lazy(() => marshalResourceInfoSchema).optional(),
    legacyAclPath: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    parent_resource_info: d.parentResourceInfo,
    legacy_acl_path: d.legacyAclPath,
  }));

export const marshalRestrictedSharingGroupSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    restrictedSharingGroupId: z.string().optional(),
    groupDisplayName: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    restricted_sharing_group_id: d.restrictedSharingGroupId,
    group_display_name: d.groupDisplayName,
  }));

export const marshalRoleSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalRuleSetSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    etag: z.string().optional(),
    grantRules: z.array(z.lazy(() => marshalGrantRuleSchema)).optional(),
  })
  .transform(d => ({
    name: d.name,
    etag: d.etag,
    grant_rules: d.grantRules,
  }));

export const marshalRuleSetUpdateRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    etag: z.string().optional(),
    grantRules: z.array(z.lazy(() => marshalGrantRuleSchema)).optional(),
  })
  .transform(d => ({
    name: d.name,
    etag: d.etag,
    grant_rules: d.grantRules,
  }));

export const marshalSetObjectPermissionsRequestSchema: z.ZodType = z
  .object({
    requestObjectType: z.string().optional(),
    requestObjectId: z.string().optional(),
    accessControlList: z
      .array(z.lazy(() => marshalAccessControlRequestSchema))
      .optional(),
  })
  .transform(d => ({
    request_object_type: d.requestObjectType,
    request_object_id: d.requestObjectId,
    access_control_list: d.accessControlList,
  }));

export const marshalUpdateObjectPermissionsRequestSchema: z.ZodType = z
  .object({
    requestObjectType: z.string().optional(),
    requestObjectId: z.string().optional(),
    accessControlList: z
      .array(z.lazy(() => marshalAccessControlRequestSchema))
      .optional(),
  })
  .transform(d => ({
    request_object_type: d.requestObjectType,
    request_object_id: d.requestObjectId,
    access_control_list: d.accessControlList,
  }));

export const marshalUpdateRuleSetRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    name: z.string().optional(),
    ruleSet: z.lazy(() => marshalRuleSetUpdateRequestSchema).optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    name: d.name,
    rule_set: d.ruleSet,
  }));

export const marshalUpdateWorkspacePermissionAssignmentRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      workspaceId: z.bigint().optional(),
      principalId: z.bigint().optional(),
      permissions: z.array(z.string()).optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      workspace_id: d.workspaceId,
      principal_id: d.principalId,
      permissions: d.permissions,
    }));

export const marshalWorkspacePermissionAssignmentOutputSchema: z.ZodType = z
  .object({
    principal: z.lazy(() => marshalPrincipalOutputSchema).optional(),
    permissions: z.array(z.string()).optional(),
    error: z.string().optional(),
  })
  .transform(d => ({
    principal: d.principal,
    permissions: d.permissions,
    error: d.error,
  }));

/** Converts AccessControlRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccessControlRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AccessControlRequest): string =>
    jsonBigint.stringify(marshalAccessControlRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccessControlRequest =>
    unmarshalAccessControlRequestSchema.parse(parseJson(json)),
};

/** Converts AccessControlResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccessControlResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AccessControlResponse): string =>
    jsonBigint.stringify(marshalAccessControlResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccessControlResponse =>
    unmarshalAccessControlResponseSchema.parse(parseJson(json)),
};

/** Converts Actor messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Actor = {
  /** Returns the JSON of the message. */
  toJson: (message: Actor): string =>
    jsonBigint.stringify(marshalActorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Actor =>
    unmarshalActorSchema.parse(parseJson(json)),
};

/** Converts CheckPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CheckPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CheckPolicyRequest): string =>
    jsonBigint.stringify(marshalCheckPolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CheckPolicyRequest =>
    unmarshalCheckPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts CheckPolicyResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CheckPolicyResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CheckPolicyResponse): string =>
    jsonBigint.stringify(marshalCheckPolicyResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CheckPolicyResponse =>
    unmarshalCheckPolicyResponseSchema.parse(parseJson(json)),
};

/** Converts ConsistencyToken messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ConsistencyToken = {
  /** Returns the JSON of the message. */
  toJson: (message: ConsistencyToken): string =>
    jsonBigint.stringify(marshalConsistencyTokenSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ConsistencyToken =>
    unmarshalConsistencyTokenSchema.parse(parseJson(json)),
};

/** Converts CreateRestrictedSharingGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRestrictedSharingGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRestrictedSharingGroupRequest): string =>
    jsonBigint.stringify(
      marshalCreateRestrictedSharingGroupRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRestrictedSharingGroupRequest =>
    unmarshalCreateRestrictedSharingGroupRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteRestrictedSharingGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRestrictedSharingGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRestrictedSharingGroupRequest): string =>
    jsonBigint.stringify(
      marshalDeleteRestrictedSharingGroupRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRestrictedSharingGroupRequest =>
    unmarshalDeleteRestrictedSharingGroupRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteWorkspacePermissionAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteWorkspacePermissionAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteWorkspacePermissionAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalDeleteWorkspacePermissionAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteWorkspacePermissionAssignmentRequest =>
    unmarshalDeleteWorkspacePermissionAssignmentRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts DeleteWorkspacePermissionAssignmentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteWorkspacePermissionAssignmentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteWorkspacePermissionAssignmentResponse): string =>
    jsonBigint.stringify(
      marshalDeleteWorkspacePermissionAssignmentResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteWorkspacePermissionAssignmentResponse =>
    unmarshalDeleteWorkspacePermissionAssignmentResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetObjectPermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetObjectPermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetObjectPermissionsRequest): string =>
    jsonBigint.stringify(
      marshalGetObjectPermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetObjectPermissionsRequest =>
    unmarshalGetObjectPermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts GetRestrictedSharingGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRestrictedSharingGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRestrictedSharingGroupRequest): string =>
    jsonBigint.stringify(
      marshalGetRestrictedSharingGroupRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRestrictedSharingGroupRequest =>
    unmarshalGetRestrictedSharingGroupRequestSchema.parse(parseJson(json)),
};

/** Converts GetRuleSetRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRuleSetRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRuleSetRequest): string =>
    jsonBigint.stringify(marshalGetRuleSetRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRuleSetRequest =>
    unmarshalGetRuleSetRequestSchema.parse(parseJson(json)),
};

/** Converts GrantRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GrantRule = {
  /** Returns the JSON of the message. */
  toJson: (message: GrantRule): string =>
    jsonBigint.stringify(marshalGrantRuleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GrantRule =>
    unmarshalGrantRuleSchema.parse(parseJson(json)),
};

/** Converts ListAssignableRolesForResourceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAssignableRolesForResourceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAssignableRolesForResourceRequest): string =>
    jsonBigint.stringify(
      marshalListAssignableRolesForResourceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAssignableRolesForResourceRequest =>
    unmarshalListAssignableRolesForResourceRequestSchema.parse(parseJson(json)),
};

/** Converts ListAssignableRolesForResourceResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAssignableRolesForResourceResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAssignableRolesForResourceResponse): string =>
    jsonBigint.stringify(
      marshalListAssignableRolesForResourceResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAssignableRolesForResourceResponse =>
    unmarshalListAssignableRolesForResourceResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListPermissionLevelsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPermissionLevelsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPermissionLevelsRequest): string =>
    jsonBigint.stringify(
      marshalListPermissionLevelsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPermissionLevelsRequest =>
    unmarshalListPermissionLevelsRequestSchema.parse(parseJson(json)),
};

/** Converts ListPermissionLevelsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPermissionLevelsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPermissionLevelsResponse): string =>
    jsonBigint.stringify(
      marshalListPermissionLevelsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPermissionLevelsResponse =>
    unmarshalListPermissionLevelsResponseSchema.parse(parseJson(json)),
};

/** Converts ListRestrictedSharingGroupsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRestrictedSharingGroupsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRestrictedSharingGroupsRequest): string =>
    jsonBigint.stringify(
      marshalListRestrictedSharingGroupsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRestrictedSharingGroupsRequest =>
    unmarshalListRestrictedSharingGroupsRequestSchema.parse(parseJson(json)),
};

/** Converts ListRestrictedSharingGroupsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRestrictedSharingGroupsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRestrictedSharingGroupsResponse): string =>
    jsonBigint.stringify(
      marshalListRestrictedSharingGroupsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRestrictedSharingGroupsResponse =>
    unmarshalListRestrictedSharingGroupsResponseSchema.parse(parseJson(json)),
};

/** Converts ListWorkspacePermissionAssignmentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListWorkspacePermissionAssignmentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListWorkspacePermissionAssignmentsRequest): string =>
    jsonBigint.stringify(
      marshalListWorkspacePermissionAssignmentsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListWorkspacePermissionAssignmentsRequest =>
    unmarshalListWorkspacePermissionAssignmentsRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListWorkspacePermissionAssignmentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListWorkspacePermissionAssignmentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListWorkspacePermissionAssignmentsResponse): string =>
    jsonBigint.stringify(
      marshalListWorkspacePermissionAssignmentsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListWorkspacePermissionAssignmentsResponse =>
    unmarshalListWorkspacePermissionAssignmentsResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListWorkspacePermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListWorkspacePermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListWorkspacePermissionsRequest): string =>
    jsonBigint.stringify(
      marshalListWorkspacePermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListWorkspacePermissionsRequest =>
    unmarshalListWorkspacePermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListWorkspacePermissionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListWorkspacePermissionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListWorkspacePermissionsResponse): string =>
    jsonBigint.stringify(
      marshalListWorkspacePermissionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListWorkspacePermissionsResponse =>
    unmarshalListWorkspacePermissionsResponseSchema.parse(parseJson(json)),
};

/** Converts MigratePermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MigratePermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: MigratePermissionsRequest): string =>
    jsonBigint.stringify(marshalMigratePermissionsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MigratePermissionsRequest =>
    unmarshalMigratePermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts MigratePermissionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MigratePermissionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: MigratePermissionsResponse): string =>
    jsonBigint.stringify(
      marshalMigratePermissionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MigratePermissionsResponse =>
    unmarshalMigratePermissionsResponseSchema.parse(parseJson(json)),
};

/** Converts Permission messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Permission = {
  /** Returns the JSON of the message. */
  toJson: (message: Permission): string =>
    jsonBigint.stringify(marshalPermissionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Permission =>
    unmarshalPermissionSchema.parse(parseJson(json)),
};

/** Converts PermissionOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PermissionOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: PermissionOutput): string =>
    jsonBigint.stringify(marshalPermissionOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PermissionOutput =>
    unmarshalPermissionOutputSchema.parse(parseJson(json)),
};

/** Converts PermissionsDescription messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PermissionsDescription = {
  /** Returns the JSON of the message. */
  toJson: (message: PermissionsDescription): string =>
    jsonBigint.stringify(marshalPermissionsDescriptionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PermissionsDescription =>
    unmarshalPermissionsDescriptionSchema.parse(parseJson(json)),
};

/** Converts PermissionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PermissionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: PermissionsResponse): string =>
    jsonBigint.stringify(marshalPermissionsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PermissionsResponse =>
    unmarshalPermissionsResponseSchema.parse(parseJson(json)),
};

/** Converts PrincipalOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrincipalOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: PrincipalOutput): string =>
    jsonBigint.stringify(marshalPrincipalOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PrincipalOutput =>
    unmarshalPrincipalOutputSchema.parse(parseJson(json)),
};

/** Converts ResourceInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResourceInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ResourceInfo): string =>
    jsonBigint.stringify(marshalResourceInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResourceInfo =>
    unmarshalResourceInfoSchema.parse(parseJson(json)),
};

/** Converts RestrictedSharingGroup messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RestrictedSharingGroup = {
  /** Returns the JSON of the message. */
  toJson: (message: RestrictedSharingGroup): string =>
    jsonBigint.stringify(marshalRestrictedSharingGroupSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RestrictedSharingGroup =>
    unmarshalRestrictedSharingGroupSchema.parse(parseJson(json)),
};

/** Converts Role messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Role = {
  /** Returns the JSON of the message. */
  toJson: (message: Role): string =>
    jsonBigint.stringify(marshalRoleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Role => unmarshalRoleSchema.parse(parseJson(json)),
};

/** Converts RuleSet messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RuleSet = {
  /** Returns the JSON of the message. */
  toJson: (message: RuleSet): string =>
    jsonBigint.stringify(marshalRuleSetSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RuleSet =>
    unmarshalRuleSetSchema.parse(parseJson(json)),
};

/** Converts RuleSetUpdateRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RuleSetUpdateRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RuleSetUpdateRequest): string =>
    jsonBigint.stringify(marshalRuleSetUpdateRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RuleSetUpdateRequest =>
    unmarshalRuleSetUpdateRequestSchema.parse(parseJson(json)),
};

/** Converts SetObjectPermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetObjectPermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SetObjectPermissionsRequest): string =>
    jsonBigint.stringify(
      marshalSetObjectPermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetObjectPermissionsRequest =>
    unmarshalSetObjectPermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateObjectPermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateObjectPermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateObjectPermissionsRequest): string =>
    jsonBigint.stringify(
      marshalUpdateObjectPermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateObjectPermissionsRequest =>
    unmarshalUpdateObjectPermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateRuleSetRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRuleSetRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRuleSetRequest): string =>
    jsonBigint.stringify(marshalUpdateRuleSetRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRuleSetRequest =>
    unmarshalUpdateRuleSetRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateWorkspacePermissionAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateWorkspacePermissionAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateWorkspacePermissionAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalUpdateWorkspacePermissionAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateWorkspacePermissionAssignmentRequest =>
    unmarshalUpdateWorkspacePermissionAssignmentRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts WorkspacePermissionAssignmentOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WorkspacePermissionAssignmentOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: WorkspacePermissionAssignmentOutput): string =>
    jsonBigint.stringify(
      marshalWorkspacePermissionAssignmentOutputSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WorkspacePermissionAssignmentOutput =>
    unmarshalWorkspacePermissionAssignmentOutputSchema.parse(parseJson(json)),
};
