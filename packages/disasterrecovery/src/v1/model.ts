// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {Temporal} from '@js-temporal/polyfill';
import {FieldMask} from '@databricks/sdk-core/wkt';
import type {FieldMaskSchema} from '@databricks/sdk-core/wkt';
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

/** The type of failover to perform. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const FailoverFailoverGroupRequest_FailoverType = {
  FAILOVER_TYPE_UNSPECIFIED: 'FAILOVER_TYPE_UNSPECIFIED',
  FORCED: 'FORCED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type FailoverFailoverGroupRequest_FailoverType =
  | (typeof FailoverFailoverGroupRequest_FailoverType)[keyof typeof FailoverFailoverGroupRequest_FailoverType]
  | (string & {});

/** The aggregate state of a FailoverGroup. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const FailoverGroup_State = {
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  /** FailoverGroup is being created, setup in progress. */
  CREATING: 'CREATING',
  /** FailoverGroup creation failed. */
  CREATION_FAILED: 'CREATION_FAILED',
  /** Initial replication is in progress (bootstrapping data). */
  INITIAL_REPLICATION: 'INITIAL_REPLICATION',
  /** Replication up-to-date, ready for failover. */
  ACTIVE: 'ACTIVE',
  /** Failover or failback in progress. */
  FAILING_OVER: 'FAILING_OVER',
  /** Deletion in progress. */
  DELETING: 'DELETING',
  /** Failover or failback failed. */
  FAILOVER_FAILED: 'FAILOVER_FAILED',
  /** Deletion failed. */
  DELETION_FAILED: 'DELETION_FAILED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type FailoverGroup_State =
  | (typeof FailoverGroup_State)[keyof typeof FailoverGroup_State]
  | (string & {});

/** Request to create a new failover group. */
export interface CreateFailoverGroupRequest {
  /** The parent resource. Format: accounts/{account_id}. */
  parent?: string | undefined;
  /** The failover group to create. */
  failoverGroup?: FailoverGroup | undefined;
  /** When true, validates the request without creating the failover group. */
  validateOnly?: boolean | undefined;
  /**
   * Client-provided identifier for the failover group. Used to construct the
   * resource name as {parent}/failover-groups/{failover_group_id}.
   */
  failoverGroupId?: string | undefined;
}

/** Request to create a new stable URL for failover-aware workspace access. */
export interface CreateStableUrlRequest {
  /** The parent resource. Format: accounts/{account_id}. */
  parent?: string | undefined;
  /** The stable URL to create. */
  stableUrl?: StableUrl | undefined;
  /**
   * When true, validates the request without creating the stable URL. The
   * response previews the stable URL that would be created; for Private Link
   * workspaces `url` is empty because the hostname is assigned only on creation.
   */
  validateOnly?: boolean | undefined;
  /**
   * Client-provided identifier for the stable URL. Used to construct the
   * resource name as {parent}/stable-urls/{stable_url_id}.
   */
  stableUrlId?: string | undefined;
}

/** Request to delete a failover group. */
export interface DeleteFailoverGroupRequest {
  /**
   * The fully qualified resource name of the failover group to delete.
   * Format: accounts/{account_id}/failover-groups/{failover_group_id}.
   */
  name?: string | undefined;
  /**
   * Opaque version string for optimistic locking. If provided, must match the
   * current etag. If omitted, the delete proceeds without an etag check.
   */
  etag?: string | undefined;
}

/** Request to delete a stable URL. */
export interface DeleteStableUrlRequest {
  /**
   * The fully qualified resource name.
   * Format: accounts/{account_id}/stable-urls/{stable_url_id}.
   */
  name?: string | undefined;
}

/** Request to failover a failover group to a new primary region. */
export interface FailoverFailoverGroupRequest {
  /**
   * The fully qualified resource name of the failover group to failover.
   * Format: accounts/{account_id}/failover-groups/{failover_group_id}.
   */
  name?: string | undefined;
  /**
   * The target primary region. Must be one of the participating regions and different
   * from the current effective_primary_region. Serves as an idempotency check.
   */
  targetPrimaryRegion?: string | undefined;
  /**
   * Opaque version string for optimistic locking. If provided, must match the
   * current etag. If omitted, the failover proceeds regardless of current state.
   */
  etag?: string | undefined;
  /** The type of failover to perform. FORCED is the only supported type. */
  failoverType?: FailoverFailoverGroupRequest_FailoverType | undefined;
}

/**
 * A failover group manages Databricks Managed Disaster Recovery for a pair of workspaces in
 * two regions. It continuously replicates the selected Unity Catalog catalogs and workspace
 * assets from the primary region to the secondary region and lets you fail over to the
 * secondary region; at least one of the two replication types must be enabled. See
 * https://docs.databricks.com/aws/en/admin/managed-disaster-recovery for the product
 * documentation.
 */
export interface FailoverGroup {
  /**
   * Fully qualified resource name in the format
   * accounts/{account_id}/failover-groups/{failover_group_id}.
   */
  name?: string | undefined;
  /**
   * Current effective primary region. Replication flows FROM workspaces in this region.
   * Changes after a successful failover.
   */
  effectivePrimaryRegion?: string | undefined;
  /**
   * The two cloud regions that participate in this failover group, the primary and the
   * secondary. Each workspace set contains one workspace in each region.
   */
  regions?: string[] | undefined;
  /**
   * Workspace sets, each containing workspaces that replicate to each other. A failover group
   * currently supports exactly one workspace set.
   */
  workspaceSets?: WorkspaceSet[] | undefined;
  /**
   * Unity Catalog replication configuration: the catalogs to replicate and the storage
   * location mappings for their data. Omit it to replicate workspace assets only.
   */
  unityCatalogAssets?: UcReplicationConfig | undefined;
  /**
   * Aggregate state of the failover group across Unity Catalog and workspace asset
   * replication. The group is INITIAL_REPLICATION until it has a replication point, ACTIVE
   * while replication is in steady state and failover is available, and FAILING_OVER while a
   * failover is in progress; the `*_FAILED` values mean that the last operation did not
   * complete. Not populated in ListFailoverGroups responses.
   */
  state?: FailoverGroup_State | undefined;
  /** Opaque version string for optimistic locking. Server-generated and returned in responses. */
  etag?: string | undefined;
  /** Time at which this failover group was created. */
  createTime?: Temporal.Instant | undefined;
  /** Time at which this failover group was last modified. */
  updateTime?: Temporal.Instant | undefined;
  /**
   * The most recent point in time up to which all in-scope assets have been replicated to the
   * secondary region. Data written after this point might not exist in the secondary yet and
   * can be lost in an unplanned failover. When both Unity Catalog and workspace assets are
   * replicated, this is the older of the two replication points. Not populated until the
   * first replication point exists, and not populated in ListFailoverGroups responses.
   */
  replicationPoint?: Temporal.Instant | undefined;
  /**
   * Initial primary region. Used only in Create requests to set the starting
   * primary region, and must be one of the regions in `regions`. Not returned in responses.
   */
  initialPrimaryRegion?: string | undefined;
  /** Initial replication progress of all in-scope assets. Set only when the FailoverGroup is in INITIAL_REPLICATION state. */
  initialReplicationProgress?: InitialReplicationProgress | undefined;
  /**
   * True when replication errors are preventing the replication point from advancing.
   * Populated only while the failover group is INITIAL_REPLICATION or ACTIVE; the blocking
   * errors are listed in the system.replication.states system table.
   */
  hasReplicationPointBlockingErrors?: boolean | undefined;
}

/** Request to get a failover group. */
export interface GetFailoverGroupRequest {
  /**
   * The fully qualified resource name of the failover group.
   * Format: accounts/{account_id}/failover-groups/{failover_group_id}.
   */
  name?: string | undefined;
}

/** Request to get a stable URL. */
export interface GetStableUrlRequest {
  /**
   * The fully qualified resource name.
   * Format: accounts/{account_id}/stable-urls/{stable_url_id}.
   */
  name?: string | undefined;
}

/**
 * Progress of the initial replication of all in-scope assets (Unity Catalog and
 * workspace assets) of a FailoverGroup. Populated only while the FailoverGroup
 * is in INITIAL_REPLICATION.
 */
export interface InitialReplicationProgress {
  /**
   * Percentage of in-scope assets replicated so far, from 0 to 100. Stays below 100 while
   * errors block the first replication point.
   */
  completed?: number | undefined;
}

/** Request to list failover groups for an account. */
export interface ListFailoverGroupsRequest {
  /** The parent resource. Format: accounts/{account_id}. */
  parent?: string | undefined;
  /**
   * Maximum number of failover groups to return per page:
   * - when set to a value greater than 0, the page length is the minimum of this value
   * and a server configured value;
   * - when set to 0 or unset, the page length is set to a server configured value
   * (recommended);
   * - when set to a value less than 0, an invalid parameter error is returned.
   */
  pageSize?: number | undefined;
  /**
   * Page token received from a previous ListFailoverGroups call.
   * Provide this to retrieve the subsequent page.
   */
  pageToken?: string | undefined;
}

/** Response for listing failover groups. */
export interface ListFailoverGroupsResponse {
  /** The failover groups for this account. */
  failoverGroups?: FailoverGroup[] | undefined;
  /**
   * A token that can be sent as page_token to retrieve the next page.
   * If omitted, there are no subsequent pages.
   */
  nextPageToken?: string | undefined;
}

/** Request to list stable URLs for an account. */
export interface ListStableUrlsRequest {
  /** The parent resource. Format: accounts/{account_id}. */
  parent?: string | undefined;
  /**
   * Maximum number of stable URLs to return per page:
   * - when set to a value greater than 0, the page length is the minimum of this value
   * and a server configured value;
   * - when set to 0 or unset, the page length is set to a server configured value
   * (recommended);
   * - when set to a value less than 0, an invalid parameter error is returned.
   */
  pageSize?: number | undefined;
  /**
   * Page token received from a previous ListStableUrls call.
   * Provide this to retrieve the subsequent page.
   */
  pageToken?: string | undefined;
}

/** Response for listing stable URLs. */
export interface ListStableUrlsResponse {
  /** The stable URLs for this account. */
  stableUrls?: StableUrl[] | undefined;
  /**
   * A token that can be sent as page_token to retrieve the next page.
   * If omitted, there are no subsequent pages.
   */
  nextPageToken?: string | undefined;
}

/**
 * A location mapping identified by a name, with URIs per region.
 * The system derives replication direction from effective_primary_region.
 */
export interface LocationMapping {
  /** Identifier of this location mapping, unique within the failover group. */
  name?: string | undefined;
  /**
   * The storage URI of this location in each region, with exactly one entry per region of the
   * failover group.
   */
  uriByRegion?: LocationMappingEntry[] | undefined;
}

/**
 * A single entry in a location mapping, mapping a region to a storage URI.
 * Used instead of map<string, string> for proto2 compatibility.
 */
export interface LocationMappingEntry {
  /** Cloud region this URI applies to. Must be one of the failover group's regions. */
  region?: string | undefined;
  /**
   * Cloud storage URI of the location in this region. End the URI with `/\*` to map every path
   * under it as a prefix; within one mapping, either all URIs or none carry the `/\*` suffix.
   */
  uri?: string | undefined;
}

/** Request to add the default asset types that a failover group doesn't have yet. */
export interface RefreshAssetReplicationConfigRequest {
  /**
   * The fully qualified resource name of the failover group to refresh.
   * Format: accounts/{account_id}/failover-groups/{failover_group_id}.
   */
  name?: string | undefined;
  /** When true, checks the request without applying the change. */
  validateOnly?: boolean | undefined;
}

/** The result of RefreshAssetReplicationConfig. */
export interface RefreshAssetReplicationConfigResponse {
  /** The failover group after the call. With validate_only, the group as it is now. */
  failoverGroup?: FailoverGroup | undefined;
}

/**
 * A stable URL provides a failover-aware endpoint for accessing a workspace.
 * Its lifecycle is independent of any failover group.
 */
export interface StableUrl {
  /**
   * Fully qualified resource name.
   * Format: accounts/{account_id}/stable-urls/{stable_url_id}.
   * The server builds the name from `stable_url_id` on create and ignores any
   * value set in the create request.
   */
  name?: string | undefined;
  /**
   * The stable URL endpoint. Generated on creation and
   * immutable thereafter. For non-Private-Link workspaces this is
   * `https://<spog_host>/?w=<connection_id>`. For Private-Link workspaces
   * this is the per-connection hostname.
   */
  url?: string | undefined;
  /**
   * The workspace this stable URL is initially bound to. Used only in Create
   * requests to associate the stable URL with a workspace. Not returned in
   * responses.
   */
  initialWorkspaceId?: string | undefined;
  /**
   * Fully qualified resource name of the FailoverGroup this stable URL is
   * currently linked to, in the format
   * `accounts/{account_id}/failover-groups/{failover_group_id}`. Empty when
   * the stable URL is not attached to any failover group.
   */
  failoverGroupName?: string | undefined;
  /**
   * The workspace this stable URL currently routes to. Set to
   * `initial_workspace_id` at creation, advanced to the failover group's primary
   * while attached (including across a failover), and preserved when the stable
   * URL is detached from its failover group. Read this to see where an unattached
   * stable URL points: after a failover followed by a detach it reflects the
   * post-failover primary, not `initial_workspace_id`.
   */
  effectiveWorkspaceId?: string | undefined;
  /**
   * The stable workspace ID for this stable URL. Generated on creation and
   * immutable thereafter; identifies the URL across failovers and is the same
   * value embedded in the `url` (as the `w=` query parameter for SPOG URLs,
   * or in the `conn-<id>` hostname for Private-Link URLs).
   */
  stableWorkspaceId?: string | undefined;
}

/** A Unity Catalog catalog to replicate. */
export interface UcCatalog {
  /** Name of the Unity Catalog catalog to replicate. */
  name?: string | undefined;
}

/** Unity Catalog replication configuration (top-level, not per-set). */
export interface UcReplicationConfig {
  /**
   * Storage location mappings. Each mapping pairs a storage path used by the replicated
   * catalogs in one region with the corresponding path in the other region, so that
   * replicated data is written to the matching storage in the secondary region.
   */
  locationMappings?: LocationMapping[] | undefined;
  /**
   * Unity Catalog catalogs to replicate, including their metadata and managed table data.
   * Adding a catalog to an existing failover group returns the group to INITIAL_REPLICATION
   * until the catalog has been replicated.
   */
  catalogs?: UcCatalog[] | undefined;
  /**
   * Name of the workspace set whose workspaces run the data replication for the catalogs'
   * underlying storage. Must match the name of a workspace set in this failover group.
   */
  dataReplicationWorkspaceSet?: string | undefined;
}

/** Request to update a failover group. */
export interface UpdateFailoverGroupRequest {
  /**
   * The failover group with updated fields. The name field identifies the resource
   * and is populated from the URL path.
   */
  failoverGroup?: FailoverGroup | undefined;
  /**
   * Comma-separated list of the fields to update. The supported paths are `workspace_sets`,
   * `unity_catalog_assets`, `unity_catalog_assets.catalogs` and
   * `unity_catalog_assets.location_mappings`; any other path is rejected.
   */
  updateMask?: FieldMask<FailoverGroup> | undefined;
  /**
   * Optional opaque version string for optimistic locking, obtained from a prior read of
   * the failover group. If provided, the update is rejected unless it matches the failover
   * group's current etag. If omitted, the update proceeds without an optimistic-lock check.
   */
  etag?: string | undefined;
}

/** A set of workspaces that replicate to each other across regions. */
export interface WorkspaceSet {
  /**
   * Identifier of the workspace set, unique within the failover group and referenced by
   * unity_catalog_assets.data_replication_workspace_set. Cannot be changed after creation.
   */
  name?: string | undefined;
  /**
   * IDs of the two workspaces in this set, one in each of the failover group's regions. The
   * system derives and validates each workspace's region. Both workspaces must belong to the
   * account and have the Mission Critical add-on enabled, and they cannot be changed after
   * creation.
   */
  workspaceIds?: string[] | undefined;
  /**
   * Whether to replicate workspace assets (notebooks, jobs, clusters, SQL warehouses and so
   * on) and their ACLs for this set. Defaults to false. Can be turned on or off with
   * UpdateFailoverGroup.
   */
  replicateWorkspaceAssets?: boolean | undefined;
  /**
   * Resource names of stable URLs associated with this workspace set.
   * Format: accounts/{account_id}/stable-urls/{stable_url_id}.
   * The referenced stable URLs must already exist (via CreateStableUrl), and the list can only
   * be set when replicate_workspace_assets is true. While workspace asset replication stays
   * enabled, an update can attach or detach one stable URL at a time.
   */
  stableUrlNames?: string[] | undefined;
}

export const unmarshalCreateFailoverGroupRequestSchema: z.ZodType<CreateFailoverGroupRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      failover_group: z
        .lazy(() => unmarshalFailoverGroupSchema)
        .nullish()
        .transform(v => v ?? undefined),
      validate_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      failover_group_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      failoverGroup: d.failover_group,
      validateOnly: d.validate_only,
      failoverGroupId: d.failover_group_id,
    }));

export const unmarshalCreateStableUrlRequestSchema: z.ZodType<CreateStableUrlRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      stable_url: z
        .lazy(() => unmarshalStableUrlSchema)
        .nullish()
        .transform(v => v ?? undefined),
      validate_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      stable_url_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      stableUrl: d.stable_url,
      validateOnly: d.validate_only,
      stableUrlId: d.stable_url_id,
    }));

export const unmarshalDeleteFailoverGroupRequestSchema: z.ZodType<DeleteFailoverGroupRequest> =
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
    })
    .transform(d => ({
      name: d.name,
      etag: d.etag,
    }));

export const unmarshalDeleteStableUrlRequestSchema: z.ZodType<DeleteStableUrlRequest> =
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

export const unmarshalFailoverFailoverGroupRequestSchema: z.ZodType<FailoverFailoverGroupRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      target_primary_region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      failover_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      targetPrimaryRegion: d.target_primary_region,
      etag: d.etag,
      failoverType: d.failover_type,
    }));

export const unmarshalFailoverGroupSchema: z.ZodType<FailoverGroup> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_primary_region: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    regions: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    workspace_sets: z
      .array(z.lazy(() => unmarshalWorkspaceSetSchema))
      .nullish()
      .transform(v => v ?? undefined),
    unity_catalog_assets: z
      .lazy(() => unmarshalUcReplicationConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    replication_point: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    initial_primary_region: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    initial_replication_progress: z
      .lazy(() => unmarshalInitialReplicationProgressSchema)
      .nullish()
      .transform(v => v ?? undefined),
    has_replication_point_blocking_errors: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    effectivePrimaryRegion: d.effective_primary_region,
    regions: d.regions,
    workspaceSets: d.workspace_sets,
    unityCatalogAssets: d.unity_catalog_assets,
    state: d.state,
    etag: d.etag,
    createTime: d.create_time,
    updateTime: d.update_time,
    replicationPoint: d.replication_point,
    initialPrimaryRegion: d.initial_primary_region,
    initialReplicationProgress: d.initial_replication_progress,
    hasReplicationPointBlockingErrors: d.has_replication_point_blocking_errors,
  }));

export const unmarshalGetFailoverGroupRequestSchema: z.ZodType<GetFailoverGroupRequest> =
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

export const unmarshalGetStableUrlRequestSchema: z.ZodType<GetStableUrlRequest> =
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

export const unmarshalInitialReplicationProgressSchema: z.ZodType<InitialReplicationProgress> =
  z
    .object({
      completed: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      completed: d.completed,
    }));

export const unmarshalListFailoverGroupsRequestSchema: z.ZodType<ListFailoverGroupsRequest> =
  z
    .object({
      parent: z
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
      parent: d.parent,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListFailoverGroupsResponseSchema: z.ZodType<ListFailoverGroupsResponse> =
  z
    .object({
      failover_groups: z
        .array(z.lazy(() => unmarshalFailoverGroupSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      failoverGroups: d.failover_groups,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListStableUrlsRequestSchema: z.ZodType<ListStableUrlsRequest> =
  z
    .object({
      parent: z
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
      parent: d.parent,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListStableUrlsResponseSchema: z.ZodType<ListStableUrlsResponse> =
  z
    .object({
      stable_urls: z
        .array(z.lazy(() => unmarshalStableUrlSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      stableUrls: d.stable_urls,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalLocationMappingSchema: z.ZodType<LocationMapping> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    uri_by_region: z
      .array(z.lazy(() => unmarshalLocationMappingEntrySchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    uriByRegion: d.uri_by_region,
  }));

export const unmarshalLocationMappingEntrySchema: z.ZodType<LocationMappingEntry> =
  z
    .object({
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      uri: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      region: d.region,
      uri: d.uri,
    }));

export const unmarshalRefreshAssetReplicationConfigRequestSchema: z.ZodType<RefreshAssetReplicationConfigRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      validate_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      validateOnly: d.validate_only,
    }));

export const unmarshalRefreshAssetReplicationConfigResponseSchema: z.ZodType<RefreshAssetReplicationConfigResponse> =
  z
    .object({
      failover_group: z
        .lazy(() => unmarshalFailoverGroupSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      failoverGroup: d.failover_group,
    }));

export const unmarshalStableUrlSchema: z.ZodType<StableUrl> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    initial_workspace_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    failover_group_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_workspace_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    stable_workspace_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    url: d.url,
    initialWorkspaceId: d.initial_workspace_id,
    failoverGroupName: d.failover_group_name,
    effectiveWorkspaceId: d.effective_workspace_id,
    stableWorkspaceId: d.stable_workspace_id,
  }));

export const unmarshalUcCatalogSchema: z.ZodType<UcCatalog> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalUcReplicationConfigSchema: z.ZodType<UcReplicationConfig> =
  z
    .object({
      location_mappings: z
        .array(z.lazy(() => unmarshalLocationMappingSchema))
        .nullish()
        .transform(v => v ?? undefined),
      catalogs: z
        .array(z.lazy(() => unmarshalUcCatalogSchema))
        .nullish()
        .transform(v => v ?? undefined),
      data_replication_workspace_set: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      locationMappings: d.location_mappings,
      catalogs: d.catalogs,
      dataReplicationWorkspaceSet: d.data_replication_workspace_set,
    }));

export const unmarshalUpdateFailoverGroupRequestSchema: z.ZodType<UpdateFailoverGroupRequest> =
  z
    .object({
      failover_group: z
        .lazy(() => unmarshalFailoverGroupSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<FailoverGroup>(s, failoverGroupFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      failoverGroup: d.failover_group,
      updateMask: d.update_mask,
      etag: d.etag,
    }));

export const unmarshalWorkspaceSetSchema: z.ZodType<WorkspaceSet> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    workspace_ids: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    replicate_workspace_assets: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    stable_url_names: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    workspaceIds: d.workspace_ids,
    replicateWorkspaceAssets: d.replicate_workspace_assets,
    stableUrlNames: d.stable_url_names,
  }));

export const marshalCreateFailoverGroupRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    failoverGroup: z.lazy(() => marshalFailoverGroupSchema).optional(),
    validateOnly: z.boolean().optional(),
    failoverGroupId: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    failover_group: d.failoverGroup,
    validate_only: d.validateOnly,
    failover_group_id: d.failoverGroupId,
  }));

export const marshalCreateStableUrlRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    stableUrl: z.lazy(() => marshalStableUrlSchema).optional(),
    validateOnly: z.boolean().optional(),
    stableUrlId: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    stable_url: d.stableUrl,
    validate_only: d.validateOnly,
    stable_url_id: d.stableUrlId,
  }));

export const marshalDeleteFailoverGroupRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    etag: d.etag,
  }));

export const marshalDeleteStableUrlRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalFailoverFailoverGroupRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    targetPrimaryRegion: z.string().optional(),
    etag: z.string().optional(),
    failoverType: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    target_primary_region: d.targetPrimaryRegion,
    etag: d.etag,
    failover_type: d.failoverType,
  }));

export const marshalFailoverGroupSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    effectivePrimaryRegion: z.string().optional(),
    regions: z.array(z.string()).optional(),
    workspaceSets: z.array(z.lazy(() => marshalWorkspaceSetSchema)).optional(),
    unityCatalogAssets: z
      .lazy(() => marshalUcReplicationConfigSchema)
      .optional(),
    state: z.string().optional(),
    etag: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    replicationPoint: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    initialPrimaryRegion: z.string().optional(),
    initialReplicationProgress: z
      .lazy(() => marshalInitialReplicationProgressSchema)
      .optional(),
    hasReplicationPointBlockingErrors: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    effective_primary_region: d.effectivePrimaryRegion,
    regions: d.regions,
    workspace_sets: d.workspaceSets,
    unity_catalog_assets: d.unityCatalogAssets,
    state: d.state,
    etag: d.etag,
    create_time: d.createTime,
    update_time: d.updateTime,
    replication_point: d.replicationPoint,
    initial_primary_region: d.initialPrimaryRegion,
    initial_replication_progress: d.initialReplicationProgress,
    has_replication_point_blocking_errors: d.hasReplicationPointBlockingErrors,
  }));

export const marshalGetFailoverGroupRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetStableUrlRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalInitialReplicationProgressSchema: z.ZodType = z
  .object({
    completed: z.number().int().optional(),
  })
  .transform(d => ({
    completed: d.completed,
  }));

export const marshalListFailoverGroupsRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListFailoverGroupsResponseSchema: z.ZodType = z
  .object({
    failoverGroups: z
      .array(z.lazy(() => marshalFailoverGroupSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    failover_groups: d.failoverGroups,
    next_page_token: d.nextPageToken,
  }));

export const marshalListStableUrlsRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListStableUrlsResponseSchema: z.ZodType = z
  .object({
    stableUrls: z.array(z.lazy(() => marshalStableUrlSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    stable_urls: d.stableUrls,
    next_page_token: d.nextPageToken,
  }));

export const marshalLocationMappingSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    uriByRegion: z
      .array(z.lazy(() => marshalLocationMappingEntrySchema))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    uri_by_region: d.uriByRegion,
  }));

export const marshalLocationMappingEntrySchema: z.ZodType = z
  .object({
    region: z.string().optional(),
    uri: z.string().optional(),
  })
  .transform(d => ({
    region: d.region,
    uri: d.uri,
  }));

export const marshalRefreshAssetReplicationConfigRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    validateOnly: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    validate_only: d.validateOnly,
  }));

export const marshalRefreshAssetReplicationConfigResponseSchema: z.ZodType = z
  .object({
    failoverGroup: z.lazy(() => marshalFailoverGroupSchema).optional(),
  })
  .transform(d => ({
    failover_group: d.failoverGroup,
  }));

export const marshalStableUrlSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    url: z.string().optional(),
    initialWorkspaceId: z.string().optional(),
    failoverGroupName: z.string().optional(),
    effectiveWorkspaceId: z.string().optional(),
    stableWorkspaceId: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    url: d.url,
    initial_workspace_id: d.initialWorkspaceId,
    failover_group_name: d.failoverGroupName,
    effective_workspace_id: d.effectiveWorkspaceId,
    stable_workspace_id: d.stableWorkspaceId,
  }));

export const marshalUcCatalogSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalUcReplicationConfigSchema: z.ZodType = z
  .object({
    locationMappings: z
      .array(z.lazy(() => marshalLocationMappingSchema))
      .optional(),
    catalogs: z.array(z.lazy(() => marshalUcCatalogSchema)).optional(),
    dataReplicationWorkspaceSet: z.string().optional(),
  })
  .transform(d => ({
    location_mappings: d.locationMappings,
    catalogs: d.catalogs,
    data_replication_workspace_set: d.dataReplicationWorkspaceSet,
  }));

export const marshalUpdateFailoverGroupRequestSchema: z.ZodType = z
  .object({
    failoverGroup: z.lazy(() => marshalFailoverGroupSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    failover_group: d.failoverGroup,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

export const marshalWorkspaceSetSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    workspaceIds: z.array(z.string()).optional(),
    replicateWorkspaceAssets: z.boolean().optional(),
    stableUrlNames: z.array(z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    workspace_ids: d.workspaceIds,
    replicate_workspace_assets: d.replicateWorkspaceAssets,
    stable_url_names: d.stableUrlNames,
  }));

const failoverGroupFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  effectivePrimaryRegion: {wire: 'effective_primary_region'},
  etag: {wire: 'etag'},
  hasReplicationPointBlockingErrors: {
    wire: 'has_replication_point_blocking_errors',
  },
  initialPrimaryRegion: {wire: 'initial_primary_region'},
  initialReplicationProgress: {
    wire: 'initial_replication_progress',
    children: () => initialReplicationProgressFieldMaskSchema,
  },
  name: {wire: 'name'},
  regions: {wire: 'regions'},
  replicationPoint: {wire: 'replication_point'},
  state: {wire: 'state'},
  unityCatalogAssets: {
    wire: 'unity_catalog_assets',
    children: () => ucReplicationConfigFieldMaskSchema,
  },
  updateTime: {wire: 'update_time'},
  workspaceSets: {wire: 'workspace_sets'},
};

export function failoverGroupFieldMask(
  ...paths: string[]
): FieldMask<FailoverGroup> {
  return FieldMask.build<FailoverGroup>(paths, failoverGroupFieldMaskSchema);
}

const initialReplicationProgressFieldMaskSchema: FieldMaskSchema = {
  completed: {wire: 'completed'},
};

const ucReplicationConfigFieldMaskSchema: FieldMaskSchema = {
  catalogs: {wire: 'catalogs'},
  dataReplicationWorkspaceSet: {wire: 'data_replication_workspace_set'},
  locationMappings: {wire: 'location_mappings'},
};

// Reads a FieldMask from its wire form, whose paths name wire fields, and throws on a
// path that names no field. The path * replaces the whole message.
function fieldMaskFromWire<T>(
  wire: string,
  schema: FieldMaskSchema
): FieldMask<T> {
  const paths: string[] = [];
  for (const wirePath of wire === '' ? [] : wire.split(',')) {
    if (wirePath === '*') {
      paths.push(wirePath);
      continue;
    }
    const names: string[] = [];
    let current: FieldMaskSchema = schema;
    for (const segment of wirePath.split('.')) {
      const entry = Object.entries(current).find(
        ([, field]) => field.wire === segment
      );
      if (entry === undefined) {
        throw new Error(`Unknown field path "${wirePath}"`);
      }
      names.push(entry[0]);
      current = entry[1].children?.() ?? {};
    }
    paths.push(names.join('.'));
  }
  return FieldMask.build<T>(paths, schema);
}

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

/** Converts CreateFailoverGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateFailoverGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateFailoverGroupRequest): string =>
    jsonBigint.stringify(
      marshalCreateFailoverGroupRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateFailoverGroupRequest =>
    unmarshalCreateFailoverGroupRequestSchema.parse(parseJson(json)),
};

/** Converts CreateStableUrlRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateStableUrlRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateStableUrlRequest): string =>
    jsonBigint.stringify(marshalCreateStableUrlRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateStableUrlRequest =>
    unmarshalCreateStableUrlRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteFailoverGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteFailoverGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteFailoverGroupRequest): string =>
    jsonBigint.stringify(
      marshalDeleteFailoverGroupRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteFailoverGroupRequest =>
    unmarshalDeleteFailoverGroupRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteStableUrlRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteStableUrlRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteStableUrlRequest): string =>
    jsonBigint.stringify(marshalDeleteStableUrlRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteStableUrlRequest =>
    unmarshalDeleteStableUrlRequestSchema.parse(parseJson(json)),
};

/** Converts FailoverFailoverGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FailoverFailoverGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: FailoverFailoverGroupRequest): string =>
    jsonBigint.stringify(
      marshalFailoverFailoverGroupRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FailoverFailoverGroupRequest =>
    unmarshalFailoverFailoverGroupRequestSchema.parse(parseJson(json)),
};

/** Converts FailoverGroup messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FailoverGroup = {
  /** Returns the JSON of the message. */
  toJson: (message: FailoverGroup): string =>
    jsonBigint.stringify(marshalFailoverGroupSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FailoverGroup =>
    unmarshalFailoverGroupSchema.parse(parseJson(json)),
};

/** Converts GetFailoverGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetFailoverGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetFailoverGroupRequest): string =>
    jsonBigint.stringify(marshalGetFailoverGroupRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetFailoverGroupRequest =>
    unmarshalGetFailoverGroupRequestSchema.parse(parseJson(json)),
};

/** Converts GetStableUrlRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetStableUrlRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetStableUrlRequest): string =>
    jsonBigint.stringify(marshalGetStableUrlRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetStableUrlRequest =>
    unmarshalGetStableUrlRequestSchema.parse(parseJson(json)),
};

/** Converts InitialReplicationProgress messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InitialReplicationProgress = {
  /** Returns the JSON of the message. */
  toJson: (message: InitialReplicationProgress): string =>
    jsonBigint.stringify(
      marshalInitialReplicationProgressSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InitialReplicationProgress =>
    unmarshalInitialReplicationProgressSchema.parse(parseJson(json)),
};

/** Converts ListFailoverGroupsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListFailoverGroupsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListFailoverGroupsRequest): string =>
    jsonBigint.stringify(marshalListFailoverGroupsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListFailoverGroupsRequest =>
    unmarshalListFailoverGroupsRequestSchema.parse(parseJson(json)),
};

/** Converts ListFailoverGroupsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListFailoverGroupsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListFailoverGroupsResponse): string =>
    jsonBigint.stringify(
      marshalListFailoverGroupsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListFailoverGroupsResponse =>
    unmarshalListFailoverGroupsResponseSchema.parse(parseJson(json)),
};

/** Converts ListStableUrlsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListStableUrlsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListStableUrlsRequest): string =>
    jsonBigint.stringify(marshalListStableUrlsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListStableUrlsRequest =>
    unmarshalListStableUrlsRequestSchema.parse(parseJson(json)),
};

/** Converts ListStableUrlsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListStableUrlsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListStableUrlsResponse): string =>
    jsonBigint.stringify(marshalListStableUrlsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListStableUrlsResponse =>
    unmarshalListStableUrlsResponseSchema.parse(parseJson(json)),
};

/** Converts LocationMapping messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LocationMapping = {
  /** Returns the JSON of the message. */
  toJson: (message: LocationMapping): string =>
    jsonBigint.stringify(marshalLocationMappingSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LocationMapping =>
    unmarshalLocationMappingSchema.parse(parseJson(json)),
};

/** Converts LocationMappingEntry messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LocationMappingEntry = {
  /** Returns the JSON of the message. */
  toJson: (message: LocationMappingEntry): string =>
    jsonBigint.stringify(marshalLocationMappingEntrySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LocationMappingEntry =>
    unmarshalLocationMappingEntrySchema.parse(parseJson(json)),
};

/** Converts RefreshAssetReplicationConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RefreshAssetReplicationConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RefreshAssetReplicationConfigRequest): string =>
    jsonBigint.stringify(
      marshalRefreshAssetReplicationConfigRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RefreshAssetReplicationConfigRequest =>
    unmarshalRefreshAssetReplicationConfigRequestSchema.parse(parseJson(json)),
};

/** Converts RefreshAssetReplicationConfigResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RefreshAssetReplicationConfigResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RefreshAssetReplicationConfigResponse): string =>
    jsonBigint.stringify(
      marshalRefreshAssetReplicationConfigResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RefreshAssetReplicationConfigResponse =>
    unmarshalRefreshAssetReplicationConfigResponseSchema.parse(parseJson(json)),
};

/** Converts StableUrl messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StableUrl = {
  /** Returns the JSON of the message. */
  toJson: (message: StableUrl): string =>
    jsonBigint.stringify(marshalStableUrlSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StableUrl =>
    unmarshalStableUrlSchema.parse(parseJson(json)),
};

/** Converts UcCatalog messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UcCatalog = {
  /** Returns the JSON of the message. */
  toJson: (message: UcCatalog): string =>
    jsonBigint.stringify(marshalUcCatalogSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UcCatalog =>
    unmarshalUcCatalogSchema.parse(parseJson(json)),
};

/** Converts UcReplicationConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UcReplicationConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: UcReplicationConfig): string =>
    jsonBigint.stringify(marshalUcReplicationConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UcReplicationConfig =>
    unmarshalUcReplicationConfigSchema.parse(parseJson(json)),
};

/** Converts UpdateFailoverGroupRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateFailoverGroupRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateFailoverGroupRequest): string =>
    jsonBigint.stringify(
      marshalUpdateFailoverGroupRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateFailoverGroupRequest =>
    unmarshalUpdateFailoverGroupRequestSchema.parse(parseJson(json)),
};

/** Converts WorkspaceSet messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WorkspaceSet = {
  /** Returns the JSON of the message. */
  toJson: (message: WorkspaceSet): string =>
    jsonBigint.stringify(marshalWorkspaceSetSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WorkspaceSet =>
    unmarshalWorkspaceSetSchema.parse(parseJson(json)),
};
