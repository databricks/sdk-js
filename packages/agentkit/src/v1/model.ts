// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {Temporal} from '@js-temporal/polyfill';
import {FieldMask} from '@databricks/sdk-core/wkt';
import type {FieldMaskSchema, JsonValue} from '@databricks/sdk-core/wkt';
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

/** Identifies the source that created a memory entry. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ManagedMemoryEntrySourceType = {
  /** The memory entry was created by an agent during a live conversation. */
  MANAGED_MEMORY_ENTRY_SOURCE_TYPE_AGENT:
    'MANAGED_MEMORY_ENTRY_SOURCE_TYPE_AGENT',
  /** The memory entry was distilled from prior sessions by the dreamer pipeline. */
  MANAGED_MEMORY_ENTRY_SOURCE_TYPE_DREAMER:
    'MANAGED_MEMORY_ENTRY_SOURCE_TYPE_DREAMER',
} as const;
export type ManagedMemoryEntrySourceType =
  | (typeof ManagedMemoryEntrySourceType)[keyof typeof ManagedMemoryEntrySourceType]
  | (string & {});

/** Controls how much memory entry data is returned. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ManagedMemoryEntryView = {
  /** Default view. Returns all entry fields, including `content`. */
  MANAGED_MEMORY_ENTRY_VIEW_UNSPECIFIED:
    'MANAGED_MEMORY_ENTRY_VIEW_UNSPECIFIED',
  /** Returns entry metadata without `content`. */
  MANAGED_MEMORY_ENTRY_VIEW_BASIC: 'MANAGED_MEMORY_ENTRY_VIEW_BASIC',
  /** Returns all entry fields, including `content`. */
  MANAGED_MEMORY_ENTRY_VIEW_FULL: 'MANAGED_MEMORY_ENTRY_VIEW_FULL',
} as const;
export type ManagedMemoryEntryView =
  | (typeof ManagedMemoryEntryView)[keyof typeof ManagedMemoryEntryView]
  | (string & {});

/** Permission level granted on a store. WRITE is a superset of READ. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PermissionLevel = {
  PERMISSION_LEVEL_UNSPECIFIED: 'PERMISSION_LEVEL_UNSPECIFIED',
  READ: 'READ',
  WRITE: 'WRITE',
} as const;
export type PermissionLevel =
  | (typeof PermissionLevel)[keyof typeof PermissionLevel]
  | (string & {});

/** The kind of Databricks principal a store permission is granted to. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PrincipalType = {
  /** Default; an unset principal type is rejected. */
  PRINCIPAL_TYPE_UNSPECIFIED: 'PRINCIPAL_TYPE_UNSPECIFIED',
  /** A Databricks user, identified by email. */
  USER: 'USER',
  /** A Databricks service principal, identified by its application (client) id. */
  SERVICE_PRINCIPAL: 'SERVICE_PRINCIPAL',
} as const;
export type PrincipalType =
  | (typeof PrincipalType)[keyof typeof PrincipalType]
  | (string & {});

/** Type of service-managed storage backing a memory store. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const StorageBackendType = {
  /** Default value. Returned when the storage backend type is not set. */
  STORAGE_BACKEND_TYPE_UNSPECIFIED: 'STORAGE_BACKEND_TYPE_UNSPECIFIED',
  /** Lakebase-managed storage backing the memory store. */
  STORAGE_BACKEND_TYPE_LAKEBASE: 'STORAGE_BACKEND_TYPE_LAKEBASE',
} as const;
export type StorageBackendType =
  | (typeof StorageBackendType)[keyof typeof StorageBackendType]
  | (string & {});

/** Request to append items to a session. */
export interface AppendSessionItemsRequest {
  /**
   * Items to append atomically in request order. Concurrent append requests are serialized into one
   * committed order without exposing a numeric sequence in the public contract.
   */
  items?: SessionItem[] | undefined;
  /**
   * Resource name of the containing session, in the form
   * `session-stores/{session_store_id}/sessions/{session_id}`.
   */
  parent?: string | undefined;
}

/** Response containing appended items. */
export interface AppendSessionItemsResponse {
  /** Persisted session items with service-assigned fields. */
  sessionItems?: SessionItem[] | undefined;
}

/** Request to clear all items from a session. */
export interface ClearSessionItemsRequest {
  /**
   * Resource name of the containing session, in the form
   * `session-stores/{session_store_id}/sessions/{session_id}`.
   */
  parent?: string | undefined;
}

/** Response from clearing items from a session. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ClearSessionItemsResponse {}

/** Request to create a memory entry. */
export interface CreateManagedMemoryEntryRequest {
  /**
   * Memory store that will contain the entry, in the form
   * `memory-stores/{managed_memory_store_id}`.
   */
  parent?: string | undefined;
  /** The memory entry to create. */
  managedMemoryEntry?: ManagedMemoryEntry | undefined;
  /**
   * Caller-selected memory entry ID. It must contain 1-255 letters, digits, hyphens, or
   * underscores, and it becomes the last segment of the entry's `name`. The service generates a
   * UUID when it is omitted.
   */
  managedMemoryEntryId?: string | undefined;
}

/** Request to create a memory store. */
export interface CreateManagedMemoryStoreRequest {
  /** The memory store to create. */
  managedMemoryStore?: ManagedMemoryStore | undefined;
  /**
   * Caller-provided, workspace-unique memory store ID. It must be 3-56 characters, begin
   * with a lowercase letter, contain only lowercase letters, digits, and hyphens, and end with a
   * letter or digit. It becomes the last segment of the store's `name` and cannot be changed
   * after creation.
   */
  managedMemoryStoreId?: string | undefined;
}

/** Request to create a session. */
export interface CreateSessionRequest {
  /**
   * The session to create. `actor_id` is required. A session with `parent_session_id` is a child and
   * must use its parent's `actor_id`. Independent forks are created only through `ForkSession`.
   */
  session?: Session | undefined;
  /**
   * Optional caller-selected session ID. The service generates a UUID when this field is omitted.
   * The ID must be unique; a collision returns `ALREADY_EXISTS`.
   */
  sessionId?: string | undefined;
  /**
   * Resource name of the containing session store, in the form
   * `session-stores/{session_store_id}`.
   */
  parent?: string | undefined;
}

/** Request to create a session store. */
export interface CreateSessionStoreRequest {
  /** The session store to create. */
  sessionStore?: SessionStore | undefined;
  /**
   * Caller-provided, workspace-unique session store ID. It must be 3-55 characters, begin with a
   * lowercase letter, and contain only lowercase letters, digits, and hyphens.
   */
  sessionStoreId?: string | undefined;
}

/** Request to delete a memory entry by resource name. */
export interface DeleteManagedMemoryEntryRequest {
  /**
   * Resource name in the form
   * `memory-stores/{managed_memory_store_id}/entries/{managed_memory_entry_id}`.
   */
  name?: string | undefined;
}

/** Request to delete a memory store by resource name. */
export interface DeleteManagedMemoryStoreRequest {
  /** Resource name in the form `memory-stores/{managed_memory_store_id}`. */
  name?: string | undefined;
}

/** Request to delete a session. */
export interface DeleteSessionRequest {
  /**
   * Resource name in the form
   * `session-stores/{session_store_id}/sessions/{session_id}`.
   */
  name?: string | undefined;
}

/** Request to delete a session store. */
export interface DeleteSessionStoreRequest {
  /** Resource name in the form `session-stores/{session_store_id}`. */
  name?: string | undefined;
}

/** Request to synchronously extract memories from a single session. */
export interface ExtractMemoriesRequest {
  /**
   * Memory store the extracted entries are written to, in the form
   * `memory-stores/{managed_memory_store_id}`.
   */
  memoryStore?: string | undefined;
  /** Session store containing the session, in the form `session-stores/{session_store_id}`. */
  sessionStore?: string | undefined;
  /** Identifier of the session whose transcript is distilled into memories. */
  sessionId?: string | undefined;
  /**
   * Instructions steering what is extracted from the session. The value can be at most 10,000
   * characters long.
   */
  instructions?: string | undefined;
  /**
   * When true, extract and return the entries without writing them to the memory store. Defaults
   * to false, which persists the extracted entries and returns them.
   */
  dryRun?: boolean | undefined;
}

/** Result of a single-session memory extraction. */
export interface ExtractMemoriesResponse {
  /** Correlation identifier for this extraction, for logging and tracing. Not a fetchable resource. */
  name?: string | undefined;
  /** The memory entries written by this extraction. */
  entries?: ManagedMemoryEntry[] | undefined;
}

/** Request to fork a session. */
export interface ForkSessionRequest {
  /** ID of the session to copy. */
  sourceSessionId?: string | undefined;
  /**
   * Optional last item ID to copy through, inclusively. When omitted, the fork atomically copies
   * all items committed before the fork operation begins.
   */
  upToItemId?: string | undefined;
  /** Optional unique ID for the forked session. A collision returns `ALREADY_EXISTS`. */
  sessionId?: string | undefined;
  /** Opaque caller-provided identifier for the application actor associated with the forked session. */
  actorId?: string | undefined;
  /** Optional metadata for the fork. */
  metadata?: Record<string, string> | undefined;
  /**
   * Resource name of the containing session store, in the form
   * `session-stores/{session_store_id}`.
   */
  parent?: string | undefined;
}

/** Response from forking a session. */
export interface ForkSessionResponse {
  /** The newly-created independent top-level session. */
  session?: Session | undefined;
}

/** Request to retrieve a memory entry by resource name. */
export interface GetManagedMemoryEntryRequest {
  /**
   * Resource name in the form
   * `memory-stores/{managed_memory_store_id}/entries/{managed_memory_entry_id}`.
   */
  name?: string | undefined;
  /** Controls whether the response includes memory content. Defaults to `FULL`. */
  view?: ManagedMemoryEntryView | undefined;
}

/** Request to retrieve a memory store by resource name. */
export interface GetManagedMemoryStoreRequest {
  /** Resource name in the form `memory-stores/{managed_memory_store_id}`. */
  name?: string | undefined;
}

/** Request to retrieve the current caller's permission on a memory store. */
export interface GetMemoryStorePermissionRequest {
  /** Resource name in the form `memory-stores/{managed_memory_store_id}`. */
  name?: string | undefined;
}

/** Request to get a session. */
export interface GetSessionRequest {
  /**
   * Resource name in the form
   * `session-stores/{session_store_id}/sessions/{session_id}`.
   */
  name?: string | undefined;
}

/** Request to retrieve the current caller's permission on a session store. */
export interface GetSessionStorePermissionRequest {
  /** Resource name in the form `session-stores/{session_store_id}`. */
  name?: string | undefined;
}

/** Request to get a session store. */
export interface GetSessionStoreRequest {
  /** Resource name in the form `session-stores/{session_store_id}`. */
  name?: string | undefined;
}

/**
 * Request to grant a READ or WRITE permission on a memory store to a principal.
 * Only the store owner or a workspace admin may grant permissions.
 */
export interface GrantMemoryStorePermissionRequest {
  /** Resource name in the form `memory-stores/{managed_memory_store_id}`. */
  name?: string | undefined;
  /** Principal to grant the permission to. */
  principal?: StorePrincipal | undefined;
  /**
   * Permission level to grant. `WRITE` includes `READ`. Grants are additive: granting `READ` to a
   * principal that already holds `WRITE` does not lower its access. To downgrade a principal,
   * revoke its grants and grant again.
   */
  permission?: PermissionLevel | undefined;
}

/** Response from granting a permission on a memory store. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GrantMemoryStorePermissionResponse {}

/**
 * Request to grant a READ or WRITE permission on a session store to a principal.
 * Only the store owner or a workspace admin may grant permissions.
 */
export interface GrantSessionStorePermissionRequest {
  /** Resource name in the form `session-stores/{session_store_id}`. */
  name?: string | undefined;
  /** Principal to grant the permission to. */
  principal?: StorePrincipal | undefined;
  /** Permission level to grant. */
  permission?: PermissionLevel | undefined;
}

/** Response from granting a permission on a session store. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GrantSessionStorePermissionResponse {}

/**
 * Request to list memory entries for one actor, optionally restricted by path prefix and the
 * deprecated session filter, or matched by exact path regardless of session.
 */
export interface ListManagedMemoryEntriesRequest {
  /**
   * Memory store whose entries are listed, in the form
   * `memory-stores/{managed_memory_store_id}`.
   */
  parent?: string | undefined;
  /**
   * Maximum number of entries to return. The service may return fewer entries than requested.
   * Defaults to 10; must be between 1 and 100.
   */
  pageSize?: number | undefined;
  /**
   * Opaque pagination token, taken from the `next_page_token` of a previous response. The other
   * request parameters must match the request that returned the token.
   */
  pageToken?: string | undefined;
  /** Customer-provided identifier for the actor whose entries are listed. */
  actorId?: string | undefined;
  /** Optional path prefix used to restrict entries within the actor partition. */
  pathPrefix?: string | undefined;
  /**
   * Deprecated: ignored where the service ignores `session_id`. Otherwise, when set, only entries
   * with this exact `session_id` are returned, and omitted-session (cross-session) entries are not
   * included. Ignored when path is set.
   */
  sessionId?: string | undefined;
  /** Controls whether each returned entry includes memory content. Defaults to `FULL`. */
  view?: ManagedMemoryEntryView | undefined;
}

/** Response containing memory entries. */
export interface ListManagedMemoryEntriesResponse {
  /**
   * Memory entries matching the request and selected response view, ordered by creation time,
   * oldest first.
   */
  managedMemoryEntries?: ManagedMemoryEntry[] | undefined;
  /** Opaque pagination token. This field is omitted when there are no more results. */
  nextPageToken?: string | undefined;
}

/** Request to list memory stores in the caller's workspace. */
export interface ListManagedMemoryStoresRequest {
  /**
   * Maximum number of stores to return. The service may return fewer stores than requested.
   * Defaults to 10; must be between 1 and 100.
   */
  pageSize?: number | undefined;
  /** Opaque pagination token, taken from the `next_page_token` of a previous response. */
  pageToken?: string | undefined;
}

/** Response containing memory stores in the caller's workspace. */
export interface ListManagedMemoryStoresResponse {
  /** Memory stores in the caller's workspace. */
  managedMemoryStores?: ManagedMemoryStore[] | undefined;
  /** Opaque pagination token. This field is omitted when there are no more results. */
  nextPageToken?: string | undefined;
}

/** Request to list explicit grants on a memory store. Only the owner or a workspace admin may list permissions. */
export interface ListMemoryStorePermissionsRequest {
  /** Resource name of the store, in the form `memory-stores/{managed_memory_store_id}`. */
  parent?: string | undefined;
  /** Maximum number of permissions to return. Defaults to 100; maximum is 1000. */
  pageSize?: number | undefined;
  /** Continuation token from a previous response. */
  pageToken?: string | undefined;
}

/** A page of explicit memory store permissions. */
export interface ListMemoryStorePermissionsResponse {
  /** Explicit READ or WRITE grants. Implicit owner/admin access and inherited grants are excluded. */
  memoryStorePermissions?: MemoryStorePermission[] | undefined;
  /** Token for the next page, omitted when all permissions have been returned. */
  nextPageToken?: string | undefined;
}

/** Request to list items in a session. */
export interface ListSessionItemsRequest {
  /** Maximum number of items to return. Defaults to 10; must be between 1 and 100. */
  pageSize?: number | undefined;
  /** Token returned by a previous list request. */
  pageToken?: string | undefined;
  /**
   * Sort order. Supported values are `create_time asc` and `create_time desc`. The default is
   * `create_time desc`, which returns the most recently appended items first. Equal timestamps are
   * resolved by committed append order in the requested direction.
   */
  orderBy?: string | undefined;
  /**
   * Resource name of the containing session, in the form
   * `session-stores/{session_store_id}/sessions/{session_id}`.
   */
  parent?: string | undefined;
}

/** Response containing a page of session items. */
export interface ListSessionItemsResponse {
  /** Session items in the requested page. */
  sessionItems?: SessionItem[] | undefined;
  /** Token to retrieve the next page. */
  nextPageToken?: string | undefined;
}

/** Request to list explicit grants on a session store. Only the owner or a workspace admin may list permissions. */
export interface ListSessionStorePermissionsRequest {
  /** Resource name of the store, in the form `session-stores/{session_store_id}`. */
  parent?: string | undefined;
  /** Maximum number of permissions to return. Defaults to 100; maximum is 1000. */
  pageSize?: number | undefined;
  /** Continuation token from a previous response. */
  pageToken?: string | undefined;
}

/** A page of explicit session store permissions. */
export interface ListSessionStorePermissionsResponse {
  /** Explicit READ or WRITE grants. Implicit owner/admin access and inherited grants are excluded. */
  sessionStorePermissions?: SessionStorePermission[] | undefined;
  /** Token for the next page, omitted when all permissions have been returned. */
  nextPageToken?: string | undefined;
}

/** Request to list session stores. */
export interface ListSessionStoresRequest {
  /** Maximum number of session stores to return. Defaults to 10; must be between 1 and 100. */
  pageSize?: number | undefined;
  /** Token returned by a previous list request. */
  pageToken?: string | undefined;
}

/** Response containing a page of session stores. */
export interface ListSessionStoresResponse {
  /** Session stores in the requested page. */
  sessionStores?: SessionStore[] | undefined;
  /** Token to retrieve the next page. */
  nextPageToken?: string | undefined;
}

/** Request to list sessions. */
export interface ListSessionsRequest {
  /** Maximum number of sessions to return. Defaults to 10; must be between 1 and 100. */
  pageSize?: number | undefined;
  /** Token returned by a previous list request. */
  pageToken?: string | undefined;
  /**
   * Filter expression. The only supported expression is `actor_id` equality; for example,
   * `actor_id = "support-customer-123"`.
   */
  filter?: string | undefined;
  /**
   * Sort order. Defaults to `last_activity_time desc`. Page-token continuation is exactly-once when
   * ordering by `create_time` (immutable); ordering by `last_activity_time` is best-effort, because
   * that value changes as a session gains activity, so a session updated between page requests may
   * be repeated or skipped. To enumerate every session exactly once, order by `create_time`.
   */
  orderBy?: string | undefined;
  /**
   * Resource name of the containing session store, in the form
   * `session-stores/{session_store_id}`.
   */
  parent?: string | undefined;
}

/** Response containing a page of sessions. */
export interface ListSessionsResponse {
  /** Sessions in the requested page. */
  sessions?: Session[] | undefined;
  /** Token to retrieve the next page. */
  nextPageToken?: string | undefined;
}

/**
 * A workspace-scoped entry in a memory store. Each entry belongs to one actor and, optionally, one
 * session, and its `path` is unique within that actor and session.
 */
export interface ManagedMemoryEntry {
  /**
   * Resource name in the form
   * `memory-stores/{managed_memory_store_id}/entries/{managed_memory_entry_id}`.
   * Required for updates; assigned by the service on creation.
   */
  name?: string | undefined;
  /** Customer-provided identifier for the actor whose memory this entry represents. */
  actorId?: string | undefined;
  /**
   * Deprecated: memory entries are identified by `(actor_id, path)`. Where the service ignores this
   * field, writes store no session and responses omit it. Otherwise, an omitted value means the
   * entry applies across the actor's sessions.
   */
  sessionId?: string | undefined;
  /**
   * Absolute, case-sensitive path identifying the entry within its actor and, where the deprecated
   * `session_id` is not ignored, its optional session.
   * Paths must begin with `/` and must not contain empty, `.` or `..` segments.
   */
  path?: string | undefined;
  /** Optional free-form memory content. */
  content?: string | undefined;
  /** Human-readable description of the memory entry. */
  description?: string | undefined;
  /**
   * Which writer created this entry. Caller sets this on Create; immutable after creation.
   * The server may store an omitted or UNSPECIFIED value as AGENT.
   */
  sourceType?: ManagedMemoryEntrySourceType | undefined;
  /** Time when the entry was created. */
  createTime?: Temporal.Instant | undefined;
  /** Time when the entry was last updated. */
  updateTime?: Temporal.Instant | undefined;
}

/** One relevance-ranked memory search result. */
export interface ManagedMemoryEntrySearchResult {
  /** Memory entry matching the query. */
  managedMemoryEntry?: ManagedMemoryEntry | undefined;
  /** Relevance score for the result. Higher scores are more relevant. */
  score?: number | undefined;
}

/**
 * A workspace-scoped memory store backed by service-managed storage. A store is the container for
 * an agent's memory entries and the boundary at which access is granted; creating one provisions
 * its Lakebase storage automatically. See
 * https://docs.databricks.com/aws/en/agents/agent-memory/managed-memory for an overview.
 */
export interface ManagedMemoryStore {
  /** Resource name in the form `memory-stores/{managed_memory_store_id}`. */
  name?: string | undefined;
  /**
   * Deprecated compatibility alias for the caller-provided memory store ID. Canonical
   * clients provide the ID through `CreateMemoryStoreRequest.managed_memory_store_id` and use
   * `name` as the resource identifier.
   */
  displayName?: string | undefined;
  /** Workspace that owns the memory store. */
  workspaceId?: bigint | undefined;
  /** Service-managed storage backing this memory store. */
  storageBackend?: StorageBackend | undefined;
  /**
   * Deprecated alias for `creator_user_id`. This identifies the original creator, not a
   * transferable owner. Use `creator_user_id` instead.
   */
  ownerUserId?: string | undefined;
  /**
   * Workspace-local user ID of the authenticated principal that created the store. This is
   * immutable server-set attribution and does not grant access; authorization is evaluated from
   * the authenticated request context.
   */
  creatorUserId?: string | undefined;
  /** Human-readable description of the memory store. */
  description?: string | undefined;
  /** Time when the store was created. */
  createTime?: Temporal.Instant | undefined;
  /** Time when the store was last updated. */
  updateTime?: Temporal.Instant | undefined;
}

/** A principal's permission on a memory store. */
export interface MemoryStorePermission {
  /** The principal whose permission is reported. */
  principal?: StorePrincipal | undefined;
  /** The permission level. WRITE includes READ; PERMISSION_LEVEL_UNSPECIFIED means neither is available. */
  permission?: PermissionLevel | undefined;
}

/** Request to pop an item from a session. */
export interface PopSessionItemRequest {
  /**
   * Resource name of the containing session, in the form
   * `session-stores/{session_store_id}/sessions/{session_id}`.
   */
  parent?: string | undefined;
}

/** Response containing the popped item. */
export interface PopSessionItemResponse {
  /** Removed item, if any. Unset when the session has no items. */
  item?: SessionItem | undefined;
}

/** Request to revoke all explicit access to a memory store. Only the owner or a workspace admin may revoke permissions. */
export interface RevokeMemoryStorePermissionRequest {
  /** Resource name in the form `memory-stores/{managed_memory_store_id}`. */
  name?: string | undefined;
  /** Principal whose READ and WRITE grants will be removed. */
  principal?: StorePrincipal | undefined;
}

/** Response from revoking a memory store permission. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RevokeMemoryStorePermissionResponse {}

/** Request to revoke all explicit access to a session store. Only the owner or a workspace admin may revoke permissions. */
export interface RevokeSessionStorePermissionRequest {
  /** Resource name in the form `session-stores/{session_store_id}`. */
  name?: string | undefined;
  /** Principal whose READ and WRITE grants will be removed. */
  principal?: StorePrincipal | undefined;
}

/** Response from revoking a session store permission. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RevokeSessionStorePermissionResponse {}

/**
 * Request to search memory entries by text query for one actor.
 * Search returns a relevance-ranked top-N result set and does not currently paginate.
 */
export interface SearchManagedMemoryEntriesRequest {
  /**
   * Memory store whose entries are searched, in the form
   * `memory-stores/{managed_memory_store_id}`.
   */
  parent?: string | undefined;
  /** Customer-provided identifier for the actor whose entries are searched. */
  actorId?: string | undefined;
  /**
   * Free-form search query. Entries are ranked by how well their `content` and `description`
   * match it.
   */
  query?: string | undefined;
  /** Deprecated alias for `page_size`. When both fields are set, their values must match. */
  limit?: number | undefined;
  /**
   * Maximum number of relevance-ranked entries to return. Defaults to 10 and must be between 1 and
   * 100.
   */
  pageSize?: number | undefined;
  /**
   * Reserved for pagination compatibility. The server currently ignores this field because Search
   * returns a ranked top-N result set.
   */
  pageToken?: string | undefined;
  /**
   * Deprecated: ignored where the service ignores `session_id`. Otherwise, when set, only entries
   * with this exact `session_id` are searched, and omitted-session (cross-session) entries are not
   * included.
   */
  sessionId?: string | undefined;
  /**
   * Optional absolute, case-sensitive path prefix used to restrict searched entries within the
   * actor partition. The prefix must begin with `/` and must not contain empty, `.` or `..`
   * segments.
   */
  pathPrefix?: string | undefined;
  /**
   * Controls whether each returned entry includes memory content. Search scores are always
   * returned. Defaults to `FULL`.
   */
  view?: ManagedMemoryEntryView | undefined;
}

/** Response containing memory entries ranked by relevance. */
export interface SearchManagedMemoryEntriesResponse {
  /**
   * Deprecated compatibility alias for clients migrating to `results`. This contains the same
   * entries in the same order, but omits their relevance scores.
   */
  managedMemoryEntries?: ManagedMemoryEntry[] | undefined;
  /**
   * Opaque pagination token. Search currently returns an unpaginated ranked top-N result set, so
   * the server does not populate this field.
   */
  nextPageToken?: string | undefined;
  /** Canonical matching entries and relevance scores, ordered most relevant first. */
  results?: ManagedMemoryEntrySearchResult[] | undefined;
}

/**
 * A durable interaction with an agent, stored as an ordered history of items in a session store.
 * A session can be a root, a child of another session, or an independent fork.
 */
export interface Session {
  /**
   * Unique session ID. The service generates a UUID unless the caller supplies
   * `CreateSessionRequest.session_id`.
   */
  sessionId?: string | undefined;
  /**
   * Opaque caller-provided identifier for the application actor associated with the session.
   *
   * This is application data and has no <Databricks> authentication or authorization semantics.
   * Use the same value as the Managed Memory Entry `actor_id` when storing memories associated
   * with this actor. Every session must set it. A child session must use the same value as its parent.
   */
  actorId?: string | undefined;
  /**
   * Immediate parent session ID. Set only at creation for child sessions, immutable thereafter, and
   * restricted to the same store.
   */
  parentSessionId?: string | undefined;
  /**
   * Top-level session ID in the spawn tree. This equals `session_id` for a root or fork and is
   * inherited transitively by child sessions.
   */
  rootSessionId?: string | undefined;
  /** Mutable caller-defined string labels. */
  metadata?: Record<string, string> | undefined;
  /** Time when the session was created. */
  createTime?: Temporal.Instant | undefined;
  /** Time when session resource fields last changed. */
  updateTime?: Temporal.Instant | undefined;
  /** Time when the session's item history was last mutated. */
  lastActivityTime?: Temporal.Instant | undefined;
  /** Resource name in the form `session-stores/{session_store_id}/sessions/{session_id}`. */
  name?: string | undefined;
}

/** A transcript entry in a session's history. */
export interface SessionItem {
  /** Stable service-generated item ID. */
  itemId?: string | undefined;
  /**
   * Complete SDK-native, JSON-compatible item. The service stores and returns this value without
   * interpreting provider-specific fields such as `type`, `role`, or `content`.
   */
  data?: JsonValue | undefined;
  /**
   * Server-assigned time when the append commits. Values are nondecreasing within a session. Item
   * listing orders by this timestamp; equal timestamps are resolved by committed append order.
   */
  createTime?: Temporal.Instant | undefined;
}

/** A workspace-scoped session store. */
export interface SessionStore {
  /**
   * Workspace-local user ID of the authenticated principal that created the store. This is
   * immutable server-set attribution and does not grant access; authorization is evaluated from
   * the authenticated request context.
   */
  creatorUserId?: string | undefined;
  /** Time when the store was created. */
  createTime?: Temporal.Instant | undefined;
  /** Time when the store was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /** Human-readable description of the session store. */
  description?: string | undefined;
  /** Mutable caller-defined string labels. */
  metadata?: Record<string, string> | undefined;
  /** Resource name in the form `session-stores/{session_store_id}`. */
  name?: string | undefined;
}

/** A principal's permission on a session store. */
export interface SessionStorePermission {
  /** The principal whose permission is reported. */
  principal?: StorePrincipal | undefined;
  /** The permission level. WRITE includes READ; PERMISSION_LEVEL_UNSPECIFIED means neither is available. */
  permission?: PermissionLevel | undefined;
}

/** Service-managed storage backing a memory store. */
export interface StorageBackend {
  /** Type of the storage backend. */
  backendType?: StorageBackendType | undefined;
  /**
   * Backend-specific identifier. For Lakebase, this is the resource name of the database that
   * holds the store's entries, in the form
   * `projects/{project_id}/branches/{branch_id}/databases/{database_id}`.
   */
  backendId?: string | undefined;
}

/**
 * A principal a store permission is granted to. `name` is the principal's Lakebase
 * identifier: a user's email or a service principal's application (client) id.
 */
export interface StorePrincipal {
  /**
   * Identifier of the principal: the email address of a user, or the application (client) ID of
   * a service principal. Groups are not supported.
   */
  name?: string | undefined;
  /**
   * The kind of principal, which determines how `name` is interpreted. A principal without a
   * type is rejected.
   */
  principalType?: PrincipalType | undefined;
}

/** Request to update a memory entry. */
export interface UpdateManagedMemoryEntryRequest {
  /** The memory entry to update. */
  managedMemoryEntry?: ManagedMemoryEntry | undefined;
  /** Fields to update. Only `content` and `description` may be updated. */
  updateMask?: FieldMask<ManagedMemoryEntry> | undefined;
}

/** Request to update the description and metadata on a memory store. */
export interface UpdateManagedMemoryStoreRequest {
  /** The memory store to update. `name` is taken from the URL. */
  managedMemoryStore?: ManagedMemoryStore | undefined;
  /**
   * Only `description` and `metadata` may be updated. Selecting `description` while leaving it
   * unset clears it. Selecting `metadata` replaces the entire map.
   */
  updateMask?: FieldMask<ManagedMemoryStore> | undefined;
}

/** Request to update a session. */
export interface UpdateSessionRequest {
  /** Session to update. */
  session?: Session | undefined;
  /**
   * Fields to update. Only `metadata` is mutable; any other path returns
   * `INVALID_PARAMETER_VALUE`. The supplied `metadata` map replaces the session's labels; an
   * empty map clears them.
   */
  updateMask?: FieldMask<Session> | undefined;
}

/** Request to update a session store. */
export interface UpdateSessionStoreRequest {
  /** Session store to update. */
  sessionStore?: SessionStore | undefined;
  /**
   * Fields to update. Only `description` and `metadata` are mutable; any other
   * path returns `INVALID_PARAMETER_VALUE`.
   */
  updateMask?: FieldMask<SessionStore> | undefined;
}

export const unmarshalAppendSessionItemsRequestSchema: z.ZodType<AppendSessionItemsRequest> =
  z
    .object({
      items: z
        .array(z.lazy(() => unmarshalSessionItemSchema))
        .nullish()
        .transform(v => v ?? undefined),
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      items: d.items,
      parent: d.parent,
    }));

export const unmarshalAppendSessionItemsResponseSchema: z.ZodType<AppendSessionItemsResponse> =
  z
    .object({
      session_items: z
        .array(z.lazy(() => unmarshalSessionItemSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sessionItems: d.session_items,
    }));

export const unmarshalClearSessionItemsRequestSchema: z.ZodType<ClearSessionItemsRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
    }));

export const unmarshalClearSessionItemsResponseSchema: z.ZodType<ClearSessionItemsResponse> =
  z.object({});

export const unmarshalCreateManagedMemoryEntryRequestSchema: z.ZodType<CreateManagedMemoryEntryRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      managed_memory_entry: z
        .lazy(() => unmarshalManagedMemoryEntrySchema)
        .nullish()
        .transform(v => v ?? undefined),
      managed_memory_entry_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      managedMemoryEntry: d.managed_memory_entry,
      managedMemoryEntryId: d.managed_memory_entry_id,
    }));

export const unmarshalCreateManagedMemoryStoreRequestSchema: z.ZodType<CreateManagedMemoryStoreRequest> =
  z
    .object({
      managed_memory_store: z
        .lazy(() => unmarshalManagedMemoryStoreSchema)
        .nullish()
        .transform(v => v ?? undefined),
      managed_memory_store_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      managedMemoryStore: d.managed_memory_store,
      managedMemoryStoreId: d.managed_memory_store_id,
    }));

export const unmarshalCreateSessionRequestSchema: z.ZodType<CreateSessionRequest> =
  z
    .object({
      session: z
        .lazy(() => unmarshalSessionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      session_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      session: d.session,
      sessionId: d.session_id,
      parent: d.parent,
    }));

export const unmarshalCreateSessionStoreRequestSchema: z.ZodType<CreateSessionStoreRequest> =
  z
    .object({
      session_store: z
        .lazy(() => unmarshalSessionStoreSchema)
        .nullish()
        .transform(v => v ?? undefined),
      session_store_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sessionStore: d.session_store,
      sessionStoreId: d.session_store_id,
    }));

export const unmarshalDeleteManagedMemoryEntryRequestSchema: z.ZodType<DeleteManagedMemoryEntryRequest> =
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

export const unmarshalDeleteManagedMemoryStoreRequestSchema: z.ZodType<DeleteManagedMemoryStoreRequest> =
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

export const unmarshalDeleteSessionRequestSchema: z.ZodType<DeleteSessionRequest> =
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

export const unmarshalDeleteSessionStoreRequestSchema: z.ZodType<DeleteSessionStoreRequest> =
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

export const unmarshalExtractMemoriesRequestSchema: z.ZodType<ExtractMemoriesRequest> =
  z
    .object({
      memory_store: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      session_store: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      session_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instructions: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dry_run: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      memoryStore: d.memory_store,
      sessionStore: d.session_store,
      sessionId: d.session_id,
      instructions: d.instructions,
      dryRun: d.dry_run,
    }));

export const unmarshalExtractMemoriesResponseSchema: z.ZodType<ExtractMemoriesResponse> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entries: z
        .array(z.lazy(() => unmarshalManagedMemoryEntrySchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      entries: d.entries,
    }));

export const unmarshalForkSessionRequestSchema: z.ZodType<ForkSessionRequest> =
  z
    .object({
      source_session_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      up_to_item_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      session_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      actor_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metadata: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sourceSessionId: d.source_session_id,
      upToItemId: d.up_to_item_id,
      sessionId: d.session_id,
      actorId: d.actor_id,
      metadata: d.metadata,
      parent: d.parent,
    }));

export const unmarshalForkSessionResponseSchema: z.ZodType<ForkSessionResponse> =
  z
    .object({
      session: z
        .lazy(() => unmarshalSessionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      session: d.session,
    }));

export const unmarshalGetManagedMemoryEntryRequestSchema: z.ZodType<GetManagedMemoryEntryRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      view: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      view: d.view,
    }));

export const unmarshalGetManagedMemoryStoreRequestSchema: z.ZodType<GetManagedMemoryStoreRequest> =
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

export const unmarshalGetMemoryStorePermissionRequestSchema: z.ZodType<GetMemoryStorePermissionRequest> =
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

export const unmarshalGetSessionRequestSchema: z.ZodType<GetSessionRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalGetSessionStorePermissionRequestSchema: z.ZodType<GetSessionStorePermissionRequest> =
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

export const unmarshalGetSessionStoreRequestSchema: z.ZodType<GetSessionStoreRequest> =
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

export const unmarshalGrantMemoryStorePermissionRequestSchema: z.ZodType<GrantMemoryStorePermissionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal: z
        .lazy(() => unmarshalStorePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      principal: d.principal,
      permission: d.permission,
    }));

export const unmarshalGrantMemoryStorePermissionResponseSchema: z.ZodType<GrantMemoryStorePermissionResponse> =
  z.object({});

export const unmarshalGrantSessionStorePermissionRequestSchema: z.ZodType<GrantSessionStorePermissionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal: z
        .lazy(() => unmarshalStorePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      principal: d.principal,
      permission: d.permission,
    }));

export const unmarshalGrantSessionStorePermissionResponseSchema: z.ZodType<GrantSessionStorePermissionResponse> =
  z.object({});

export const unmarshalListManagedMemoryEntriesRequestSchema: z.ZodType<ListManagedMemoryEntriesRequest> =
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
      actor_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      path_prefix: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      session_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      view: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      pageSize: d.page_size,
      pageToken: d.page_token,
      actorId: d.actor_id,
      pathPrefix: d.path_prefix,
      sessionId: d.session_id,
      view: d.view,
    }));

export const unmarshalListManagedMemoryEntriesResponseSchema: z.ZodType<ListManagedMemoryEntriesResponse> =
  z
    .object({
      managed_memory_entries: z
        .array(z.lazy(() => unmarshalManagedMemoryEntrySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      managedMemoryEntries: d.managed_memory_entries,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListManagedMemoryStoresRequestSchema: z.ZodType<ListManagedMemoryStoresRequest> =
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

export const unmarshalListManagedMemoryStoresResponseSchema: z.ZodType<ListManagedMemoryStoresResponse> =
  z
    .object({
      managed_memory_stores: z
        .array(z.lazy(() => unmarshalManagedMemoryStoreSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      managedMemoryStores: d.managed_memory_stores,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListMemoryStorePermissionsRequestSchema: z.ZodType<ListMemoryStorePermissionsRequest> =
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

export const unmarshalListMemoryStorePermissionsResponseSchema: z.ZodType<ListMemoryStorePermissionsResponse> =
  z
    .object({
      memory_store_permissions: z
        .array(z.lazy(() => unmarshalMemoryStorePermissionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      memoryStorePermissions: d.memory_store_permissions,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSessionItemsRequestSchema: z.ZodType<ListSessionItemsRequest> =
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
      order_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageSize: d.page_size,
      pageToken: d.page_token,
      orderBy: d.order_by,
      parent: d.parent,
    }));

export const unmarshalListSessionItemsResponseSchema: z.ZodType<ListSessionItemsResponse> =
  z
    .object({
      session_items: z
        .array(z.lazy(() => unmarshalSessionItemSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sessionItems: d.session_items,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSessionStorePermissionsRequestSchema: z.ZodType<ListSessionStorePermissionsRequest> =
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

export const unmarshalListSessionStorePermissionsResponseSchema: z.ZodType<ListSessionStorePermissionsResponse> =
  z
    .object({
      session_store_permissions: z
        .array(z.lazy(() => unmarshalSessionStorePermissionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sessionStorePermissions: d.session_store_permissions,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSessionStoresRequestSchema: z.ZodType<ListSessionStoresRequest> =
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

export const unmarshalListSessionStoresResponseSchema: z.ZodType<ListSessionStoresResponse> =
  z
    .object({
      session_stores: z
        .array(z.lazy(() => unmarshalSessionStoreSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sessionStores: d.session_stores,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSessionsRequestSchema: z.ZodType<ListSessionsRequest> =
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
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      order_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageSize: d.page_size,
      pageToken: d.page_token,
      filter: d.filter,
      orderBy: d.order_by,
      parent: d.parent,
    }));

export const unmarshalListSessionsResponseSchema: z.ZodType<ListSessionsResponse> =
  z
    .object({
      sessions: z
        .array(z.lazy(() => unmarshalSessionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sessions: d.sessions,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalManagedMemoryEntrySchema: z.ZodType<ManagedMemoryEntry> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      actor_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      session_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      content: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source_type: z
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
    })
    .transform(d => ({
      name: d.name,
      actorId: d.actor_id,
      sessionId: d.session_id,
      path: d.path,
      content: d.content,
      description: d.description,
      sourceType: d.source_type,
      createTime: d.create_time,
      updateTime: d.update_time,
    }));

export const unmarshalManagedMemoryEntrySearchResultSchema: z.ZodType<ManagedMemoryEntrySearchResult> =
  z
    .object({
      managed_memory_entry: z
        .lazy(() => unmarshalManagedMemoryEntrySchema)
        .nullish()
        .transform(v => v ?? undefined),
      score: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      managedMemoryEntry: d.managed_memory_entry,
      score: d.score,
    }));

export const unmarshalManagedMemoryStoreSchema: z.ZodType<ManagedMemoryStore> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      storage_backend: z
        .lazy(() => unmarshalStorageBackendSchema)
        .nullish()
        .transform(v => v ?? undefined),
      owner_user_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      creator_user_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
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
    })
    .transform(d => ({
      name: d.name,
      displayName: d.display_name,
      workspaceId: d.workspace_id,
      storageBackend: d.storage_backend,
      ownerUserId: d.owner_user_id,
      creatorUserId: d.creator_user_id,
      description: d.description,
      createTime: d.create_time,
      updateTime: d.update_time,
    }));

export const unmarshalMemoryStorePermissionSchema: z.ZodType<MemoryStorePermission> =
  z
    .object({
      principal: z
        .lazy(() => unmarshalStorePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      principal: d.principal,
      permission: d.permission,
    }));

export const unmarshalPopSessionItemRequestSchema: z.ZodType<PopSessionItemRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
    }));

export const unmarshalPopSessionItemResponseSchema: z.ZodType<PopSessionItemResponse> =
  z
    .object({
      item: z
        .lazy(() => unmarshalSessionItemSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      item: d.item,
    }));

export const unmarshalRevokeMemoryStorePermissionRequestSchema: z.ZodType<RevokeMemoryStorePermissionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal: z
        .lazy(() => unmarshalStorePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      principal: d.principal,
    }));

export const unmarshalRevokeMemoryStorePermissionResponseSchema: z.ZodType<RevokeMemoryStorePermissionResponse> =
  z.object({});

export const unmarshalRevokeSessionStorePermissionRequestSchema: z.ZodType<RevokeSessionStorePermissionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal: z
        .lazy(() => unmarshalStorePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      principal: d.principal,
    }));

export const unmarshalRevokeSessionStorePermissionResponseSchema: z.ZodType<RevokeSessionStorePermissionResponse> =
  z.object({});

export const unmarshalSearchManagedMemoryEntriesRequestSchema: z.ZodType<SearchManagedMemoryEntriesRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      actor_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      limit: z
        .number()
        .int()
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
      session_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      path_prefix: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      view: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      actorId: d.actor_id,
      query: d.query,
      limit: d.limit,
      pageSize: d.page_size,
      pageToken: d.page_token,
      sessionId: d.session_id,
      pathPrefix: d.path_prefix,
      view: d.view,
    }));

export const unmarshalSearchManagedMemoryEntriesResponseSchema: z.ZodType<SearchManagedMemoryEntriesResponse> =
  z
    .object({
      managed_memory_entries: z
        .array(z.lazy(() => unmarshalManagedMemoryEntrySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      results: z
        .array(z.lazy(() => unmarshalManagedMemoryEntrySearchResultSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      managedMemoryEntries: d.managed_memory_entries,
      nextPageToken: d.next_page_token,
      results: d.results,
    }));

export const unmarshalSessionSchema: z.ZodType<Session> = z
  .object({
    session_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    actor_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_session_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    root_session_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metadata: z
      .record(z.string(), z.string())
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
    last_activity_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    sessionId: d.session_id,
    actorId: d.actor_id,
    parentSessionId: d.parent_session_id,
    rootSessionId: d.root_session_id,
    metadata: d.metadata,
    createTime: d.create_time,
    updateTime: d.update_time,
    lastActivityTime: d.last_activity_time,
    name: d.name,
  }));

export const unmarshalSessionItemSchema: z.ZodType<SessionItem> = z
  .object({
    item_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    data: jsonValueSchema.optional(),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    itemId: d.item_id,
    data: d.data,
    createTime: d.create_time,
  }));

export const unmarshalSessionStoreSchema: z.ZodType<SessionStore> = z
  .object({
    creator_user_id: z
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
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metadata: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    creatorUserId: d.creator_user_id,
    createTime: d.create_time,
    updateTime: d.update_time,
    description: d.description,
    metadata: d.metadata,
    name: d.name,
  }));

export const unmarshalSessionStorePermissionSchema: z.ZodType<SessionStorePermission> =
  z
    .object({
      principal: z
        .lazy(() => unmarshalStorePrincipalSchema)
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      principal: d.principal,
      permission: d.permission,
    }));

export const unmarshalStorageBackendSchema: z.ZodType<StorageBackend> = z
  .object({
    backend_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    backend_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    backendType: d.backend_type,
    backendId: d.backend_id,
  }));

export const unmarshalStorePrincipalSchema: z.ZodType<StorePrincipal> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    principal_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    principalType: d.principal_type,
  }));

export const unmarshalUpdateManagedMemoryEntryRequestSchema: z.ZodType<UpdateManagedMemoryEntryRequest> =
  z
    .object({
      managed_memory_entry: z
        .lazy(() => unmarshalManagedMemoryEntrySchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<ManagedMemoryEntry>(
            s,
            managedMemoryEntryFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      managedMemoryEntry: d.managed_memory_entry,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateManagedMemoryStoreRequestSchema: z.ZodType<UpdateManagedMemoryStoreRequest> =
  z
    .object({
      managed_memory_store: z
        .lazy(() => unmarshalManagedMemoryStoreSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<ManagedMemoryStore>(
            s,
            managedMemoryStoreFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      managedMemoryStore: d.managed_memory_store,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateSessionRequestSchema: z.ZodType<UpdateSessionRequest> =
  z
    .object({
      session: z
        .lazy(() => unmarshalSessionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Session>(s, sessionFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      session: d.session,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateSessionStoreRequestSchema: z.ZodType<UpdateSessionStoreRequest> =
  z
    .object({
      session_store: z
        .lazy(() => unmarshalSessionStoreSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<SessionStore>(s, sessionStoreFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sessionStore: d.session_store,
      updateMask: d.update_mask,
    }));

export const marshalAppendSessionItemsRequestSchema: z.ZodType = z
  .object({
    items: z.array(z.lazy(() => marshalSessionItemSchema)).optional(),
    parent: z.string().optional(),
  })
  .transform(d => ({
    items: d.items,
    parent: d.parent,
  }));

export const marshalAppendSessionItemsResponseSchema: z.ZodType = z
  .object({
    sessionItems: z.array(z.lazy(() => marshalSessionItemSchema)).optional(),
  })
  .transform(d => ({
    session_items: d.sessionItems,
  }));

export const marshalClearSessionItemsRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
  }));

export const marshalClearSessionItemsResponseSchema: z.ZodType = z.object({});

export const marshalCreateManagedMemoryEntryRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    managedMemoryEntry: z
      .lazy(() => marshalManagedMemoryEntrySchema)
      .optional(),
    managedMemoryEntryId: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    managed_memory_entry: d.managedMemoryEntry,
    managed_memory_entry_id: d.managedMemoryEntryId,
  }));

export const marshalCreateManagedMemoryStoreRequestSchema: z.ZodType = z
  .object({
    managedMemoryStore: z
      .lazy(() => marshalManagedMemoryStoreSchema)
      .optional(),
    managedMemoryStoreId: z.string().optional(),
  })
  .transform(d => ({
    managed_memory_store: d.managedMemoryStore,
    managed_memory_store_id: d.managedMemoryStoreId,
  }));

export const marshalCreateSessionRequestSchema: z.ZodType = z
  .object({
    session: z.lazy(() => marshalSessionSchema).optional(),
    sessionId: z.string().optional(),
    parent: z.string().optional(),
  })
  .transform(d => ({
    session: d.session,
    session_id: d.sessionId,
    parent: d.parent,
  }));

export const marshalCreateSessionStoreRequestSchema: z.ZodType = z
  .object({
    sessionStore: z.lazy(() => marshalSessionStoreSchema).optional(),
    sessionStoreId: z.string().optional(),
  })
  .transform(d => ({
    session_store: d.sessionStore,
    session_store_id: d.sessionStoreId,
  }));

export const marshalDeleteManagedMemoryEntryRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteManagedMemoryStoreRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteSessionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteSessionStoreRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalExtractMemoriesRequestSchema: z.ZodType = z
  .object({
    memoryStore: z.string().optional(),
    sessionStore: z.string().optional(),
    sessionId: z.string().optional(),
    instructions: z.string().optional(),
    dryRun: z.boolean().optional(),
  })
  .transform(d => ({
    memory_store: d.memoryStore,
    session_store: d.sessionStore,
    session_id: d.sessionId,
    instructions: d.instructions,
    dry_run: d.dryRun,
  }));

export const marshalExtractMemoriesResponseSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    entries: z.array(z.lazy(() => marshalManagedMemoryEntrySchema)).optional(),
  })
  .transform(d => ({
    name: d.name,
    entries: d.entries,
  }));

export const marshalForkSessionRequestSchema: z.ZodType = z
  .object({
    sourceSessionId: z.string().optional(),
    upToItemId: z.string().optional(),
    sessionId: z.string().optional(),
    actorId: z.string().optional(),
    metadata: z.record(z.string(), z.string()).optional(),
    parent: z.string().optional(),
  })
  .transform(d => ({
    source_session_id: d.sourceSessionId,
    up_to_item_id: d.upToItemId,
    session_id: d.sessionId,
    actor_id: d.actorId,
    metadata: d.metadata,
    parent: d.parent,
  }));

export const marshalForkSessionResponseSchema: z.ZodType = z
  .object({
    session: z.lazy(() => marshalSessionSchema).optional(),
  })
  .transform(d => ({
    session: d.session,
  }));

export const marshalGetManagedMemoryEntryRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    view: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    view: d.view,
  }));

export const marshalGetManagedMemoryStoreRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetMemoryStorePermissionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetSessionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetSessionStorePermissionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetSessionStoreRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGrantMemoryStorePermissionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    principal: z.lazy(() => marshalStorePrincipalSchema).optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    principal: d.principal,
    permission: d.permission,
  }));

export const marshalGrantMemoryStorePermissionResponseSchema: z.ZodType =
  z.object({});

export const marshalGrantSessionStorePermissionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    principal: z.lazy(() => marshalStorePrincipalSchema).optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    principal: d.principal,
    permission: d.permission,
  }));

export const marshalGrantSessionStorePermissionResponseSchema: z.ZodType =
  z.object({});

export const marshalListManagedMemoryEntriesRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    actorId: z.string().optional(),
    pathPrefix: z.string().optional(),
    sessionId: z.string().optional(),
    view: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_size: d.pageSize,
    page_token: d.pageToken,
    actor_id: d.actorId,
    path_prefix: d.pathPrefix,
    session_id: d.sessionId,
    view: d.view,
  }));

export const marshalListManagedMemoryEntriesResponseSchema: z.ZodType = z
  .object({
    managedMemoryEntries: z
      .array(z.lazy(() => marshalManagedMemoryEntrySchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    managed_memory_entries: d.managedMemoryEntries,
    next_page_token: d.nextPageToken,
  }));

export const marshalListManagedMemoryStoresRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListManagedMemoryStoresResponseSchema: z.ZodType = z
  .object({
    managedMemoryStores: z
      .array(z.lazy(() => marshalManagedMemoryStoreSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    managed_memory_stores: d.managedMemoryStores,
    next_page_token: d.nextPageToken,
  }));

export const marshalListMemoryStorePermissionsRequestSchema: z.ZodType = z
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

export const marshalListMemoryStorePermissionsResponseSchema: z.ZodType = z
  .object({
    memoryStorePermissions: z
      .array(z.lazy(() => marshalMemoryStorePermissionSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    memory_store_permissions: d.memoryStorePermissions,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSessionItemsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    orderBy: z.string().optional(),
    parent: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
    order_by: d.orderBy,
    parent: d.parent,
  }));

export const marshalListSessionItemsResponseSchema: z.ZodType = z
  .object({
    sessionItems: z.array(z.lazy(() => marshalSessionItemSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    session_items: d.sessionItems,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSessionStorePermissionsRequestSchema: z.ZodType = z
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

export const marshalListSessionStorePermissionsResponseSchema: z.ZodType = z
  .object({
    sessionStorePermissions: z
      .array(z.lazy(() => marshalSessionStorePermissionSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    session_store_permissions: d.sessionStorePermissions,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSessionStoresRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListSessionStoresResponseSchema: z.ZodType = z
  .object({
    sessionStores: z.array(z.lazy(() => marshalSessionStoreSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    session_stores: d.sessionStores,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSessionsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    filter: z.string().optional(),
    orderBy: z.string().optional(),
    parent: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
    filter: d.filter,
    order_by: d.orderBy,
    parent: d.parent,
  }));

export const marshalListSessionsResponseSchema: z.ZodType = z
  .object({
    sessions: z.array(z.lazy(() => marshalSessionSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    sessions: d.sessions,
    next_page_token: d.nextPageToken,
  }));

export const marshalManagedMemoryEntrySchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    actorId: z.string().optional(),
    sessionId: z.string().optional(),
    path: z.string().optional(),
    content: z.string().optional(),
    description: z.string().optional(),
    sourceType: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    actor_id: d.actorId,
    session_id: d.sessionId,
    path: d.path,
    content: d.content,
    description: d.description,
    source_type: d.sourceType,
    create_time: d.createTime,
    update_time: d.updateTime,
  }));

export const marshalManagedMemoryEntrySearchResultSchema: z.ZodType = z
  .object({
    managedMemoryEntry: z
      .lazy(() => marshalManagedMemoryEntrySchema)
      .optional(),
    score: z.number().optional(),
  })
  .transform(d => ({
    managed_memory_entry: d.managedMemoryEntry,
    score: d.score,
  }));

export const marshalManagedMemoryStoreSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    displayName: z.string().optional(),
    workspaceId: z.bigint().optional(),
    storageBackend: z.lazy(() => marshalStorageBackendSchema).optional(),
    ownerUserId: z.string().optional(),
    creatorUserId: z.string().optional(),
    description: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    display_name: d.displayName,
    workspace_id: d.workspaceId,
    storage_backend: d.storageBackend,
    owner_user_id: d.ownerUserId,
    creator_user_id: d.creatorUserId,
    description: d.description,
    create_time: d.createTime,
    update_time: d.updateTime,
  }));

export const marshalMemoryStorePermissionSchema: z.ZodType = z
  .object({
    principal: z.lazy(() => marshalStorePrincipalSchema).optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    principal: d.principal,
    permission: d.permission,
  }));

export const marshalPopSessionItemRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
  }));

export const marshalPopSessionItemResponseSchema: z.ZodType = z
  .object({
    item: z.lazy(() => marshalSessionItemSchema).optional(),
  })
  .transform(d => ({
    item: d.item,
  }));

export const marshalRevokeMemoryStorePermissionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    principal: z.lazy(() => marshalStorePrincipalSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    principal: d.principal,
  }));

export const marshalRevokeMemoryStorePermissionResponseSchema: z.ZodType =
  z.object({});

export const marshalRevokeSessionStorePermissionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    principal: z.lazy(() => marshalStorePrincipalSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    principal: d.principal,
  }));

export const marshalRevokeSessionStorePermissionResponseSchema: z.ZodType =
  z.object({});

export const marshalSearchManagedMemoryEntriesRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    actorId: z.string().optional(),
    query: z.string().optional(),
    limit: z.number().int().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    sessionId: z.string().optional(),
    pathPrefix: z.string().optional(),
    view: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    actor_id: d.actorId,
    query: d.query,
    limit: d.limit,
    page_size: d.pageSize,
    page_token: d.pageToken,
    session_id: d.sessionId,
    path_prefix: d.pathPrefix,
    view: d.view,
  }));

export const marshalSearchManagedMemoryEntriesResponseSchema: z.ZodType = z
  .object({
    managedMemoryEntries: z
      .array(z.lazy(() => marshalManagedMemoryEntrySchema))
      .optional(),
    nextPageToken: z.string().optional(),
    results: z
      .array(z.lazy(() => marshalManagedMemoryEntrySearchResultSchema))
      .optional(),
  })
  .transform(d => ({
    managed_memory_entries: d.managedMemoryEntries,
    next_page_token: d.nextPageToken,
    results: d.results,
  }));

export const marshalSessionSchema: z.ZodType = z
  .object({
    sessionId: z.string().optional(),
    actorId: z.string().optional(),
    parentSessionId: z.string().optional(),
    rootSessionId: z.string().optional(),
    metadata: z.record(z.string(), z.string()).optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    lastActivityTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    session_id: d.sessionId,
    actor_id: d.actorId,
    parent_session_id: d.parentSessionId,
    root_session_id: d.rootSessionId,
    metadata: d.metadata,
    create_time: d.createTime,
    update_time: d.updateTime,
    last_activity_time: d.lastActivityTime,
    name: d.name,
  }));

export const marshalSessionItemSchema: z.ZodType = z
  .object({
    itemId: z.string().optional(),
    data: jsonValueSchema.optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    item_id: d.itemId,
    data: d.data,
    create_time: d.createTime,
  }));

export const marshalSessionStoreSchema: z.ZodType = z
  .object({
    creatorUserId: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    description: z.string().optional(),
    metadata: z.record(z.string(), z.string()).optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    creator_user_id: d.creatorUserId,
    create_time: d.createTime,
    update_time: d.updateTime,
    description: d.description,
    metadata: d.metadata,
    name: d.name,
  }));

export const marshalSessionStorePermissionSchema: z.ZodType = z
  .object({
    principal: z.lazy(() => marshalStorePrincipalSchema).optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    principal: d.principal,
    permission: d.permission,
  }));

export const marshalStorageBackendSchema: z.ZodType = z
  .object({
    backendType: z.string().optional(),
    backendId: z.string().optional(),
  })
  .transform(d => ({
    backend_type: d.backendType,
    backend_id: d.backendId,
  }));

export const marshalStorePrincipalSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    principalType: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    principal_type: d.principalType,
  }));

export const marshalUpdateManagedMemoryEntryRequestSchema: z.ZodType = z
  .object({
    managedMemoryEntry: z
      .lazy(() => marshalManagedMemoryEntrySchema)
      .optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    managed_memory_entry: d.managedMemoryEntry,
    update_mask: d.updateMask,
  }));

export const marshalUpdateManagedMemoryStoreRequestSchema: z.ZodType = z
  .object({
    managedMemoryStore: z
      .lazy(() => marshalManagedMemoryStoreSchema)
      .optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    managed_memory_store: d.managedMemoryStore,
    update_mask: d.updateMask,
  }));

export const marshalUpdateSessionRequestSchema: z.ZodType = z
  .object({
    session: z.lazy(() => marshalSessionSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    session: d.session,
    update_mask: d.updateMask,
  }));

export const marshalUpdateSessionStoreRequestSchema: z.ZodType = z
  .object({
    sessionStore: z.lazy(() => marshalSessionStoreSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    session_store: d.sessionStore,
    update_mask: d.updateMask,
  }));

const managedMemoryEntryFieldMaskSchema: FieldMaskSchema = {
  actorId: {wire: 'actor_id'},
  content: {wire: 'content'},
  createTime: {wire: 'create_time'},
  description: {wire: 'description'},
  name: {wire: 'name'},
  path: {wire: 'path'},
  sessionId: {wire: 'session_id'},
  sourceType: {wire: 'source_type'},
  updateTime: {wire: 'update_time'},
};

export function managedMemoryEntryFieldMask(
  ...paths: string[]
): FieldMask<ManagedMemoryEntry> {
  return FieldMask.build<ManagedMemoryEntry>(
    paths,
    managedMemoryEntryFieldMaskSchema
  );
}

const managedMemoryStoreFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  creatorUserId: {wire: 'creator_user_id'},
  description: {wire: 'description'},
  displayName: {wire: 'display_name'},
  name: {wire: 'name'},
  ownerUserId: {wire: 'owner_user_id'},
  storageBackend: {
    wire: 'storage_backend',
    children: () => storageBackendFieldMaskSchema,
  },
  updateTime: {wire: 'update_time'},
  workspaceId: {wire: 'workspace_id'},
};

export function managedMemoryStoreFieldMask(
  ...paths: string[]
): FieldMask<ManagedMemoryStore> {
  return FieldMask.build<ManagedMemoryStore>(
    paths,
    managedMemoryStoreFieldMaskSchema
  );
}

const sessionFieldMaskSchema: FieldMaskSchema = {
  actorId: {wire: 'actor_id'},
  createTime: {wire: 'create_time'},
  lastActivityTime: {wire: 'last_activity_time'},
  metadata: {wire: 'metadata'},
  name: {wire: 'name'},
  parentSessionId: {wire: 'parent_session_id'},
  rootSessionId: {wire: 'root_session_id'},
  sessionId: {wire: 'session_id'},
  updateTime: {wire: 'update_time'},
};

export function sessionFieldMask(...paths: string[]): FieldMask<Session> {
  return FieldMask.build<Session>(paths, sessionFieldMaskSchema);
}

const sessionStoreFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  creatorUserId: {wire: 'creator_user_id'},
  description: {wire: 'description'},
  metadata: {wire: 'metadata'},
  name: {wire: 'name'},
  updateTime: {wire: 'update_time'},
};

export function sessionStoreFieldMask(
  ...paths: string[]
): FieldMask<SessionStore> {
  return FieldMask.build<SessionStore>(paths, sessionStoreFieldMaskSchema);
}

const storageBackendFieldMaskSchema: FieldMaskSchema = {
  backendId: {wire: 'backend_id'},
  backendType: {wire: 'backend_type'},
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

/** Converts AppendSessionItemsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppendSessionItemsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AppendSessionItemsRequest): string =>
    jsonBigint.stringify(marshalAppendSessionItemsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppendSessionItemsRequest =>
    unmarshalAppendSessionItemsRequestSchema.parse(parseJson(json)),
};

/** Converts AppendSessionItemsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppendSessionItemsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AppendSessionItemsResponse): string =>
    jsonBigint.stringify(
      marshalAppendSessionItemsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppendSessionItemsResponse =>
    unmarshalAppendSessionItemsResponseSchema.parse(parseJson(json)),
};

/** Converts ClearSessionItemsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ClearSessionItemsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ClearSessionItemsRequest): string =>
    jsonBigint.stringify(marshalClearSessionItemsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ClearSessionItemsRequest =>
    unmarshalClearSessionItemsRequestSchema.parse(parseJson(json)),
};

/** Converts ClearSessionItemsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ClearSessionItemsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ClearSessionItemsResponse): string =>
    jsonBigint.stringify(marshalClearSessionItemsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ClearSessionItemsResponse =>
    unmarshalClearSessionItemsResponseSchema.parse(parseJson(json)),
};

/** Converts CreateManagedMemoryEntryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateManagedMemoryEntryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateManagedMemoryEntryRequest): string =>
    jsonBigint.stringify(
      marshalCreateManagedMemoryEntryRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateManagedMemoryEntryRequest =>
    unmarshalCreateManagedMemoryEntryRequestSchema.parse(parseJson(json)),
};

/** Converts CreateManagedMemoryStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateManagedMemoryStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateManagedMemoryStoreRequest): string =>
    jsonBigint.stringify(
      marshalCreateManagedMemoryStoreRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateManagedMemoryStoreRequest =>
    unmarshalCreateManagedMemoryStoreRequestSchema.parse(parseJson(json)),
};

/** Converts CreateSessionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateSessionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateSessionRequest): string =>
    jsonBigint.stringify(marshalCreateSessionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateSessionRequest =>
    unmarshalCreateSessionRequestSchema.parse(parseJson(json)),
};

/** Converts CreateSessionStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateSessionStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateSessionStoreRequest): string =>
    jsonBigint.stringify(marshalCreateSessionStoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateSessionStoreRequest =>
    unmarshalCreateSessionStoreRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteManagedMemoryEntryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteManagedMemoryEntryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteManagedMemoryEntryRequest): string =>
    jsonBigint.stringify(
      marshalDeleteManagedMemoryEntryRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteManagedMemoryEntryRequest =>
    unmarshalDeleteManagedMemoryEntryRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteManagedMemoryStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteManagedMemoryStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteManagedMemoryStoreRequest): string =>
    jsonBigint.stringify(
      marshalDeleteManagedMemoryStoreRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteManagedMemoryStoreRequest =>
    unmarshalDeleteManagedMemoryStoreRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSessionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSessionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSessionRequest): string =>
    jsonBigint.stringify(marshalDeleteSessionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSessionRequest =>
    unmarshalDeleteSessionRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSessionStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSessionStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSessionStoreRequest): string =>
    jsonBigint.stringify(marshalDeleteSessionStoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSessionStoreRequest =>
    unmarshalDeleteSessionStoreRequestSchema.parse(parseJson(json)),
};

/** Converts ExtractMemoriesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExtractMemoriesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ExtractMemoriesRequest): string =>
    jsonBigint.stringify(marshalExtractMemoriesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExtractMemoriesRequest =>
    unmarshalExtractMemoriesRequestSchema.parse(parseJson(json)),
};

/** Converts ExtractMemoriesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExtractMemoriesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ExtractMemoriesResponse): string =>
    jsonBigint.stringify(marshalExtractMemoriesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExtractMemoriesResponse =>
    unmarshalExtractMemoriesResponseSchema.parse(parseJson(json)),
};

/** Converts ForkSessionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ForkSessionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ForkSessionRequest): string =>
    jsonBigint.stringify(marshalForkSessionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ForkSessionRequest =>
    unmarshalForkSessionRequestSchema.parse(parseJson(json)),
};

/** Converts ForkSessionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ForkSessionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ForkSessionResponse): string =>
    jsonBigint.stringify(marshalForkSessionResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ForkSessionResponse =>
    unmarshalForkSessionResponseSchema.parse(parseJson(json)),
};

/** Converts GetManagedMemoryEntryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetManagedMemoryEntryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetManagedMemoryEntryRequest): string =>
    jsonBigint.stringify(
      marshalGetManagedMemoryEntryRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetManagedMemoryEntryRequest =>
    unmarshalGetManagedMemoryEntryRequestSchema.parse(parseJson(json)),
};

/** Converts GetManagedMemoryStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetManagedMemoryStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetManagedMemoryStoreRequest): string =>
    jsonBigint.stringify(
      marshalGetManagedMemoryStoreRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetManagedMemoryStoreRequest =>
    unmarshalGetManagedMemoryStoreRequestSchema.parse(parseJson(json)),
};

/** Converts GetMemoryStorePermissionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMemoryStorePermissionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMemoryStorePermissionRequest): string =>
    jsonBigint.stringify(
      marshalGetMemoryStorePermissionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMemoryStorePermissionRequest =>
    unmarshalGetMemoryStorePermissionRequestSchema.parse(parseJson(json)),
};

/** Converts GetSessionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSessionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSessionRequest): string =>
    jsonBigint.stringify(marshalGetSessionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSessionRequest =>
    unmarshalGetSessionRequestSchema.parse(parseJson(json)),
};

/** Converts GetSessionStorePermissionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSessionStorePermissionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSessionStorePermissionRequest): string =>
    jsonBigint.stringify(
      marshalGetSessionStorePermissionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSessionStorePermissionRequest =>
    unmarshalGetSessionStorePermissionRequestSchema.parse(parseJson(json)),
};

/** Converts GetSessionStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSessionStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSessionStoreRequest): string =>
    jsonBigint.stringify(marshalGetSessionStoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSessionStoreRequest =>
    unmarshalGetSessionStoreRequestSchema.parse(parseJson(json)),
};

/** Converts GrantMemoryStorePermissionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GrantMemoryStorePermissionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GrantMemoryStorePermissionRequest): string =>
    jsonBigint.stringify(
      marshalGrantMemoryStorePermissionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GrantMemoryStorePermissionRequest =>
    unmarshalGrantMemoryStorePermissionRequestSchema.parse(parseJson(json)),
};

/** Converts GrantMemoryStorePermissionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GrantMemoryStorePermissionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GrantMemoryStorePermissionResponse): string =>
    jsonBigint.stringify(
      marshalGrantMemoryStorePermissionResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GrantMemoryStorePermissionResponse =>
    unmarshalGrantMemoryStorePermissionResponseSchema.parse(parseJson(json)),
};

/** Converts GrantSessionStorePermissionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GrantSessionStorePermissionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GrantSessionStorePermissionRequest): string =>
    jsonBigint.stringify(
      marshalGrantSessionStorePermissionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GrantSessionStorePermissionRequest =>
    unmarshalGrantSessionStorePermissionRequestSchema.parse(parseJson(json)),
};

/** Converts GrantSessionStorePermissionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GrantSessionStorePermissionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GrantSessionStorePermissionResponse): string =>
    jsonBigint.stringify(
      marshalGrantSessionStorePermissionResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GrantSessionStorePermissionResponse =>
    unmarshalGrantSessionStorePermissionResponseSchema.parse(parseJson(json)),
};

/** Converts ListManagedMemoryEntriesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListManagedMemoryEntriesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListManagedMemoryEntriesRequest): string =>
    jsonBigint.stringify(
      marshalListManagedMemoryEntriesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListManagedMemoryEntriesRequest =>
    unmarshalListManagedMemoryEntriesRequestSchema.parse(parseJson(json)),
};

/** Converts ListManagedMemoryEntriesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListManagedMemoryEntriesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListManagedMemoryEntriesResponse): string =>
    jsonBigint.stringify(
      marshalListManagedMemoryEntriesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListManagedMemoryEntriesResponse =>
    unmarshalListManagedMemoryEntriesResponseSchema.parse(parseJson(json)),
};

/** Converts ListManagedMemoryStoresRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListManagedMemoryStoresRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListManagedMemoryStoresRequest): string =>
    jsonBigint.stringify(
      marshalListManagedMemoryStoresRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListManagedMemoryStoresRequest =>
    unmarshalListManagedMemoryStoresRequestSchema.parse(parseJson(json)),
};

/** Converts ListManagedMemoryStoresResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListManagedMemoryStoresResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListManagedMemoryStoresResponse): string =>
    jsonBigint.stringify(
      marshalListManagedMemoryStoresResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListManagedMemoryStoresResponse =>
    unmarshalListManagedMemoryStoresResponseSchema.parse(parseJson(json)),
};

/** Converts ListMemoryStorePermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListMemoryStorePermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListMemoryStorePermissionsRequest): string =>
    jsonBigint.stringify(
      marshalListMemoryStorePermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListMemoryStorePermissionsRequest =>
    unmarshalListMemoryStorePermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListMemoryStorePermissionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListMemoryStorePermissionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListMemoryStorePermissionsResponse): string =>
    jsonBigint.stringify(
      marshalListMemoryStorePermissionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListMemoryStorePermissionsResponse =>
    unmarshalListMemoryStorePermissionsResponseSchema.parse(parseJson(json)),
};

/** Converts ListSessionItemsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSessionItemsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSessionItemsRequest): string =>
    jsonBigint.stringify(marshalListSessionItemsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSessionItemsRequest =>
    unmarshalListSessionItemsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSessionItemsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSessionItemsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSessionItemsResponse): string =>
    jsonBigint.stringify(marshalListSessionItemsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSessionItemsResponse =>
    unmarshalListSessionItemsResponseSchema.parse(parseJson(json)),
};

/** Converts ListSessionStorePermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSessionStorePermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSessionStorePermissionsRequest): string =>
    jsonBigint.stringify(
      marshalListSessionStorePermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSessionStorePermissionsRequest =>
    unmarshalListSessionStorePermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSessionStorePermissionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSessionStorePermissionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSessionStorePermissionsResponse): string =>
    jsonBigint.stringify(
      marshalListSessionStorePermissionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSessionStorePermissionsResponse =>
    unmarshalListSessionStorePermissionsResponseSchema.parse(parseJson(json)),
};

/** Converts ListSessionStoresRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSessionStoresRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSessionStoresRequest): string =>
    jsonBigint.stringify(marshalListSessionStoresRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSessionStoresRequest =>
    unmarshalListSessionStoresRequestSchema.parse(parseJson(json)),
};

/** Converts ListSessionStoresResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSessionStoresResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSessionStoresResponse): string =>
    jsonBigint.stringify(marshalListSessionStoresResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSessionStoresResponse =>
    unmarshalListSessionStoresResponseSchema.parse(parseJson(json)),
};

/** Converts ListSessionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSessionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSessionsRequest): string =>
    jsonBigint.stringify(marshalListSessionsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSessionsRequest =>
    unmarshalListSessionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSessionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSessionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSessionsResponse): string =>
    jsonBigint.stringify(marshalListSessionsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSessionsResponse =>
    unmarshalListSessionsResponseSchema.parse(parseJson(json)),
};

/** Converts ManagedMemoryEntry messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ManagedMemoryEntry = {
  /** Returns the JSON of the message. */
  toJson: (message: ManagedMemoryEntry): string =>
    jsonBigint.stringify(marshalManagedMemoryEntrySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ManagedMemoryEntry =>
    unmarshalManagedMemoryEntrySchema.parse(parseJson(json)),
};

/** Converts ManagedMemoryEntrySearchResult messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ManagedMemoryEntrySearchResult = {
  /** Returns the JSON of the message. */
  toJson: (message: ManagedMemoryEntrySearchResult): string =>
    jsonBigint.stringify(
      marshalManagedMemoryEntrySearchResultSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ManagedMemoryEntrySearchResult =>
    unmarshalManagedMemoryEntrySearchResultSchema.parse(parseJson(json)),
};

/** Converts ManagedMemoryStore messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ManagedMemoryStore = {
  /** Returns the JSON of the message. */
  toJson: (message: ManagedMemoryStore): string =>
    jsonBigint.stringify(marshalManagedMemoryStoreSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ManagedMemoryStore =>
    unmarshalManagedMemoryStoreSchema.parse(parseJson(json)),
};

/** Converts MemoryStorePermission messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MemoryStorePermission = {
  /** Returns the JSON of the message. */
  toJson: (message: MemoryStorePermission): string =>
    jsonBigint.stringify(marshalMemoryStorePermissionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MemoryStorePermission =>
    unmarshalMemoryStorePermissionSchema.parse(parseJson(json)),
};

/** Converts PopSessionItemRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PopSessionItemRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PopSessionItemRequest): string =>
    jsonBigint.stringify(marshalPopSessionItemRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PopSessionItemRequest =>
    unmarshalPopSessionItemRequestSchema.parse(parseJson(json)),
};

/** Converts PopSessionItemResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PopSessionItemResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: PopSessionItemResponse): string =>
    jsonBigint.stringify(marshalPopSessionItemResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PopSessionItemResponse =>
    unmarshalPopSessionItemResponseSchema.parse(parseJson(json)),
};

/** Converts RevokeMemoryStorePermissionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RevokeMemoryStorePermissionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RevokeMemoryStorePermissionRequest): string =>
    jsonBigint.stringify(
      marshalRevokeMemoryStorePermissionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RevokeMemoryStorePermissionRequest =>
    unmarshalRevokeMemoryStorePermissionRequestSchema.parse(parseJson(json)),
};

/** Converts RevokeMemoryStorePermissionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RevokeMemoryStorePermissionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RevokeMemoryStorePermissionResponse): string =>
    jsonBigint.stringify(
      marshalRevokeMemoryStorePermissionResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RevokeMemoryStorePermissionResponse =>
    unmarshalRevokeMemoryStorePermissionResponseSchema.parse(parseJson(json)),
};

/** Converts RevokeSessionStorePermissionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RevokeSessionStorePermissionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RevokeSessionStorePermissionRequest): string =>
    jsonBigint.stringify(
      marshalRevokeSessionStorePermissionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RevokeSessionStorePermissionRequest =>
    unmarshalRevokeSessionStorePermissionRequestSchema.parse(parseJson(json)),
};

/** Converts RevokeSessionStorePermissionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RevokeSessionStorePermissionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RevokeSessionStorePermissionResponse): string =>
    jsonBigint.stringify(
      marshalRevokeSessionStorePermissionResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RevokeSessionStorePermissionResponse =>
    unmarshalRevokeSessionStorePermissionResponseSchema.parse(parseJson(json)),
};

/** Converts SearchManagedMemoryEntriesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchManagedMemoryEntriesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchManagedMemoryEntriesRequest): string =>
    jsonBigint.stringify(
      marshalSearchManagedMemoryEntriesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchManagedMemoryEntriesRequest =>
    unmarshalSearchManagedMemoryEntriesRequestSchema.parse(parseJson(json)),
};

/** Converts SearchManagedMemoryEntriesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchManagedMemoryEntriesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchManagedMemoryEntriesResponse): string =>
    jsonBigint.stringify(
      marshalSearchManagedMemoryEntriesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchManagedMemoryEntriesResponse =>
    unmarshalSearchManagedMemoryEntriesResponseSchema.parse(parseJson(json)),
};

/** Converts Session messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Session = {
  /** Returns the JSON of the message. */
  toJson: (message: Session): string =>
    jsonBigint.stringify(marshalSessionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Session =>
    unmarshalSessionSchema.parse(parseJson(json)),
};

/** Converts SessionItem messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SessionItem = {
  /** Returns the JSON of the message. */
  toJson: (message: SessionItem): string =>
    jsonBigint.stringify(marshalSessionItemSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SessionItem =>
    unmarshalSessionItemSchema.parse(parseJson(json)),
};

/** Converts SessionStore messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SessionStore = {
  /** Returns the JSON of the message. */
  toJson: (message: SessionStore): string =>
    jsonBigint.stringify(marshalSessionStoreSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SessionStore =>
    unmarshalSessionStoreSchema.parse(parseJson(json)),
};

/** Converts SessionStorePermission messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SessionStorePermission = {
  /** Returns the JSON of the message. */
  toJson: (message: SessionStorePermission): string =>
    jsonBigint.stringify(marshalSessionStorePermissionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SessionStorePermission =>
    unmarshalSessionStorePermissionSchema.parse(parseJson(json)),
};

/** Converts StorageBackend messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StorageBackend = {
  /** Returns the JSON of the message. */
  toJson: (message: StorageBackend): string =>
    jsonBigint.stringify(marshalStorageBackendSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StorageBackend =>
    unmarshalStorageBackendSchema.parse(parseJson(json)),
};

/** Converts StorePrincipal messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StorePrincipal = {
  /** Returns the JSON of the message. */
  toJson: (message: StorePrincipal): string =>
    jsonBigint.stringify(marshalStorePrincipalSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StorePrincipal =>
    unmarshalStorePrincipalSchema.parse(parseJson(json)),
};

/** Converts UpdateManagedMemoryEntryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateManagedMemoryEntryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateManagedMemoryEntryRequest): string =>
    jsonBigint.stringify(
      marshalUpdateManagedMemoryEntryRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateManagedMemoryEntryRequest =>
    unmarshalUpdateManagedMemoryEntryRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateManagedMemoryStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateManagedMemoryStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateManagedMemoryStoreRequest): string =>
    jsonBigint.stringify(
      marshalUpdateManagedMemoryStoreRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateManagedMemoryStoreRequest =>
    unmarshalUpdateManagedMemoryStoreRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateSessionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSessionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSessionRequest): string =>
    jsonBigint.stringify(marshalUpdateSessionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSessionRequest =>
    unmarshalUpdateSessionRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateSessionStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSessionStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSessionStoreRequest): string =>
    jsonBigint.stringify(marshalUpdateSessionStoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSessionStoreRequest =>
    unmarshalUpdateSessionStoreRequestSchema.parse(parseJson(json)),
};
