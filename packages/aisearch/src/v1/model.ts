// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {Temporal} from '@js-temporal/polyfill';
import {FieldMask} from '@databricks/sdk-core/wkt';
import type {
  FieldMaskSchema,
  JsonValue,
  JsonObject,
} from '@databricks/sdk-core/wkt';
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
const jsonObjectSchema: z.ZodType<JsonObject> = z.record(
  z.string(),
  jsonValueSchema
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

/**
 * Overall outcome of a data-plane upsert or delete. Mirrors the legacy
 * `databricks.brickindexscheduler.UpsertDeleteDataStatus` value-for-value.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DataModificationStatus = {
  /** All rows in the request were processed successfully. */
  SUCCESS: 'SUCCESS',
  /** Some rows were processed and some failed; see `failed_primary_keys`. */
  PARTIAL_SUCCESS: 'PARTIAL_SUCCESS',
  /** The operation failed. */
  FAILURE: 'FAILURE',
} as const;
export type DataModificationStatus =
  | (typeof DataModificationStatus)[keyof typeof DataModificationStatus]
  | (string & {});

/** Type of endpoint. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EndpointType = {
  /** Storage Optimized endpoint backed by Orion. Lower per-query cost; higher tail latency. */
  STORAGE_OPTIMIZED: 'STORAGE_OPTIMIZED',
  /** Standard endpoint backed by OpenSearch. Lower latency; standard cost. */
  STANDARD: 'STANDARD',
} as const;
export type EndpointType =
  | (typeof EndpointType)[keyof typeof EndpointType]
  | (string & {});

/** Type of guidance that can apply to an endpoint. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GuidanceType = {
  /** Default value; no guidance type. */
  GUIDANCE_TYPE_UNSPECIFIED: 'GUIDANCE_TYPE_UNSPECIFIED',
  /** Introduces the Target QPS setting. */
  EDUCATION: 'EDUCATION',
  /** Query traffic close to the per-workspace route rate limit. */
  WORKSPACE_ROUTE_LIMIT: 'WORKSPACE_ROUTE_LIMIT',
  /** Query traffic authenticated with a personal access token. */
  PAT_AUTH: 'PAT_AUTH',
  /** Hybrid queries or queries returning more than 10 results. */
  EXPENSIVE_QUERY_SHAPE: 'EXPENSIVE_QUERY_SHAPE',
  /** Embedding generation limiting query throughput. */
  EMBEDDING_BOTTLENECK: 'EMBEDDING_BOTTLENECK',
  /** Target QPS is unset, and queries were throttled or there is enough query traffic history. */
  TARGET_QPS_NOT_SET: 'TARGET_QPS_NOT_SET',
  /** Throttled queries while Target QPS is set. */
  RAISE_TARGET_QPS: 'RAISE_TARGET_QPS',
  /** Target QPS higher than the endpoint's recent peak traffic needs. */
  REDUCE_TARGET_QPS: 'REDUCE_TARGET_QPS',
  /** Query traffic close to the endpoint's Target QPS. */
  NEAR_TARGET_QPS: 'NEAR_TARGET_QPS',
} as const;
export type GuidanceType =
  | (typeof GuidanceType)[keyof typeof GuidanceType]
  | (string & {});

/**
 * The subtype of the AI Search index, determining the indexing and retrieval strategy.
 * - `VECTOR`: Not a supported create value — do not select it. Use `HYBRID` (vector + hybrid
 * search) or `FULL_TEXT` (full-text only). It is the proto2 default (`= 0`) solely to mirror
 * the legacy `index_v2.proto` enum value-for-value; it is not an offered index subtype.
 * - `FULL_TEXT`: An index that uses full-text search without vector embeddings.
 * - `HYBRID`: An index that uses vector embeddings for similarity search and hybrid search.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IndexSubtype = {
  VECTOR: 'VECTOR',
  FULL_TEXT: 'FULL_TEXT',
  HYBRID: 'HYBRID',
} as const;
export type IndexSubtype =
  | (typeof IndexSubtype)[keyof typeof IndexSubtype]
  | (string & {});

/**
 * There are 2 types of AI Search indexes:
 * - `DELTA_SYNC`: An index that automatically syncs with a source Delta Table,
 * automatically and incrementally updating the index as the underlying data in
 * the Delta Table changes.
 * - `DIRECT_ACCESS`: An index that supports direct read and write of vectors and
 * metadata through our REST and SDK APIs. With this model, the user manages
 * index updates.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IndexType = {
  DELTA_SYNC: 'DELTA_SYNC',
  DIRECT_ACCESS: 'DIRECT_ACCESS',
} as const;
export type IndexType =
  | (typeof IndexType)[keyof typeof IndexType]
  | (string & {});

/**
 * Pipeline execution mode for a Delta Sync index. Required on create for Delta Sync
 * indexes; the legacy backend rejects an unset value with INVALID_PARAMETER_VALUE.
 * - `TRIGGERED`: the pipeline stops after refreshing the source table once, using the
 * data available when the update started.
 * - `CONTINUOUS`: the pipeline processes new data as it arrives in the source table to
 * keep the index fresh.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PipelineType = {
  /**
   * Default value; unset. Rejected by the backend on create — callers must pick
   * TRIGGERED or CONTINUOUS. Distinct from the legacy enum's `TRIGGERED = 0` default so
   * an unset wire value is not silently coerced to TRIGGERED.
   */
  PIPELINE_TYPE_UNSPECIFIED: 'PIPELINE_TYPE_UNSPECIFIED',
  /** The pipeline runs once per trigger, refreshing the source table a single time. */
  TRIGGERED: 'TRIGGERED',
  /** The pipeline processes new source-table data continuously to keep the index fresh. */
  CONTINUOUS: 'CONTINUOUS',
} as const;
export type PipelineType =
  | (typeof PipelineType)[keyof typeof PipelineType]
  | (string & {});

/** State of the most recent scaling change request for a Standard endpoint. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ScalingChangeState = {
  /** Default value; the endpoint has no recorded scaling state. */
  SCALING_CHANGE_UNSPECIFIED: 'SCALING_CHANGE_UNSPECIFIED',
  /** The most recent scaling change request has been fully applied. */
  SCALING_CHANGE_APPLIED: 'SCALING_CHANGE_APPLIED',
  /** A scaling change request is currently being applied by the system. */
  SCALING_CHANGE_IN_PROGRESS: 'SCALING_CHANGE_IN_PROGRESS',
} as const;
export type ScalingChangeState =
  | (typeof ScalingChangeState)[keyof typeof ScalingChangeState]
  | (string & {});

/**
 * State of the most recent throughput change request issued against a Storage Optimized
 * endpoint. Surfaced on `EndpointThroughputInfo.change_request_state`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ThroughputChangeRequestState = {
  /** The change request was successfully applied. */
  CHANGE_SUCCESS: 'CHANGE_SUCCESS',
  /** The change request failed. */
  CHANGE_FAILED: 'CHANGE_FAILED',
  /** The endpoint is already at the minimum allowed concurrency. */
  CHANGE_REACHED_MINIMUM: 'CHANGE_REACHED_MINIMUM',
  /** The endpoint is already at the maximum allowed concurrency. */
  CHANGE_REACHED_MAXIMUM: 'CHANGE_REACHED_MAXIMUM',
  /** The change request is being processed. */
  CHANGE_IN_PROGRESS: 'CHANGE_IN_PROGRESS',
  /** The change request was accepted but adjusted to fit within limits. */
  CHANGE_ADJUSTED: 'CHANGE_ADJUSTED',
} as const;
export type ThroughputChangeRequestState =
  | (typeof ThroughputChangeRequestState)[keyof typeof ThroughputChangeRequestState]
  | (string & {});

/** Status code categorizing an advisory warning surfaced on an AI Search endpoint. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const WarningStatusCode = {
  /** Default value; no specific warning status. */
  WARNING_STATUS_CODE_UNSPECIFIED: 'WARNING_STATUS_CODE_UNSPECIFIED',
  /**
   * At least one index on the endpoint is a Delta Sync index whose embeddings are computed by a
   * model serving endpoint.
   */
  ENDPOINT_HAS_MANAGED_INDEX: 'ENDPOINT_HAS_MANAGED_INDEX',
  /**
   * At least one index on the endpoint cannot be queried through the network-optimized route, so
   * its queries take a route with lower throughput.
   */
  ENDPOINT_HAS_INDEX_WITHOUT_OPTIMIZED_ROUTE:
    'ENDPOINT_HAS_INDEX_WITHOUT_OPTIMIZED_ROUTE',
} as const;
export type WarningStatusCode =
  | (typeof WarningStatusCode)[keyof typeof WarningStatusCode]
  | (string & {});

/** Reason an in-progress scaling change is delayed. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EndpointScalingInfo_DelayReason = {
  /** The delay reason is not specified. */
  DELAY_REASON_UNSPECIFIED: 'DELAY_REASON_UNSPECIFIED',
  /** The additional capacity required for the change is not currently available. */
  CAPACITY_UNAVAILABLE: 'CAPACITY_UNAVAILABLE',
  /** The endpoint cannot be scaled down safely right now, so it remains at its current size. */
  SCALE_DOWN_BLOCKED: 'SCALE_DOWN_BLOCKED',
  /** The change is taking longer than expected. */
  TAKING_LONGER_THAN_EXPECTED: 'TAKING_LONGER_THAN_EXPECTED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EndpointScalingInfo_DelayReason =
  | (typeof EndpointScalingInfo_DelayReason)[keyof typeof EndpointScalingInfo_DelayReason]
  | (string & {});

/** Phase of an in-progress scaling change. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EndpointScalingInfo_Phase = {
  /** The phase is not specified. */
  PHASE_UNSPECIFIED: 'PHASE_UNSPECIFIED',
  /** Capacity is being added to or removed from the endpoint. */
  ADJUSTING_CAPACITY: 'ADJUSTING_CAPACITY',
  /** The new capacity is in place and index replicas are being initialized on it. */
  INITIALIZING_INDEX: 'INITIALIZING_INDEX',
  /** The completion time is being estimated, for example just after the change is requested or updated. */
  ESTIMATING: 'ESTIMATING',
  /** The new capacity and index replicas are in place, and the change is being finalized. */
  FINALIZING: 'FINALIZING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EndpointScalingInfo_Phase =
  | (typeof EndpointScalingInfo_Phase)[keyof typeof EndpointScalingInfo_Phase]
  | (string & {});

/** Lifecycle state of an AI Search endpoint, used by both Standard and Storage Optimized SKUs. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EndpointStatus_State = {
  /** The endpoint is being provisioned. This is the initial state after creation. */
  PROVISIONING: 'PROVISIONING',
  /** The endpoint is fully operational and serving queries. */
  ONLINE: 'ONLINE',
  /** The endpoint has been shut down and is not serving queries. */
  OFFLINE: 'OFFLINE',
  /**
   * The endpoint is unhealthy and needs to be investigated. After the endpoint
   * is ready, it can be in one of: RED_STATE (unhealthy), YELLOW_STATE
   * (degraded; needs monitoring), or ONLINE (healthy).
   */
  RED_STATE: 'RED_STATE',
  /** The endpoint is healthy but needs to be monitored. */
  YELLOW_STATE: 'YELLOW_STATE',
  /**
   * The endpoint is being deleted or has been deleted. Associated resources
   * are being cleaned up; once cleanup completes the endpoint will no longer
   * be retrievable.
   */
  DELETED: 'DELETED',
  /** Serving compute is being removed. Indexes and their data are retained. */
  STOPPING: 'STOPPING',
  /** The endpoint has no serving compute. Start it to serve queries again. */
  STOPPED: 'STOPPED',
  /** Serving compute is being restored; the endpoint becomes ONLINE when ready. */
  STARTING: 'STARTING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EndpointStatus_State =
  | (typeof EndpointStatus_State)[keyof typeof EndpointStatus_State]
  | (string & {});

/** Detailed lifecycle state of the index. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IndexStatus_State = {
  /** Default Provisioning state, returned on create before the sync pipeline triggers. */
  PROVISIONING: 'PROVISIONING',
  /** Provisioning the serving endpoint. */
  PROVISIONING_ENDPOINT: 'PROVISIONING_ENDPOINT',
  /** Setting up a direct access index. */
  PROVISIONING_INDEX: 'PROVISIONING_INDEX',
  /** Setting up the Spark cluster for the sync pipeline. */
  PROVISIONING_PIPELINE_RESOURCES: 'PROVISIONING_PIPELINE_RESOURCES',
  /** Syncing the initial snapshot of a Delta Sync source table. */
  PROVISIONING_INITIAL_SNAPSHOT: 'PROVISIONING_INITIAL_SNAPSHOT',
  /** Default Online state, if a more detailed state cannot be determined. */
  ONLINE: 'ONLINE',
  /** Index is ready and the sync pipeline is running in continuous mode. */
  ONLINE_CONTINUOUS_UPDATE: 'ONLINE_CONTINUOUS_UPDATE',
  /** Index is ready and the sync pipeline is running in triggered mode with an active update. */
  ONLINE_TRIGGERED_UPDATE: 'ONLINE_TRIGGERED_UPDATE',
  /** Index is ready and the sync pipeline is running in triggered mode with no active update. */
  ONLINE_NO_PENDING_UPDATE: 'ONLINE_NO_PENDING_UPDATE',
  /** Index is ready for direct access; no sync pipeline status details are needed. */
  ONLINE_DIRECT_ACCESS: 'ONLINE_DIRECT_ACCESS',
  /** Index is offline. */
  OFFLINE: 'OFFLINE',
  /** Index is offline because of a failure. */
  OFFLINE_FAILED: 'OFFLINE_FAILED',
  /** The latest pipeline update failed, but the index can still serve previously indexed data. */
  ONLINE_PIPELINE_FAILED: 'ONLINE_PIPELINE_FAILED',
  /** Index is online, but the pipeline is restarting and acquiring resources. */
  ONLINE_UPDATING_PIPELINE_RESOURCES: 'ONLINE_UPDATING_PIPELINE_RESOURCES',
  /** Downloading index data onto serving compute. */
  DOWNLOADING: 'DOWNLOADING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type IndexStatus_State =
  | (typeof IndexStatus_State)[keyof typeof IndexStatus_State]
  | (string & {});

/** How the `model` field is interpreted. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RerankerConfig_ModelType = {
  /** Treated as MODEL_TYPE_BASE. */
  MODEL_TYPE_UNSPECIFIED: 'MODEL_TYPE_UNSPECIFIED',
  /** `model` must be "databricks_reranker". */
  MODEL_TYPE_BASE: 'MODEL_TYPE_BASE',
  /** `model` is a Model Serving endpoint name in the caller's workspace. */
  MODEL_TYPE_FINETUNED: 'MODEL_TYPE_FINETUNED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type RerankerConfig_ModelType =
  | (typeof RerankerConfig_ModelType)[keyof typeof RerankerConfig_ModelType]
  | (string & {});

/** Why the suggestion stops short of the traffic, or why there is none. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TargetQpsIncreaseRecommendation_Limit = {
  /** No limit; the suggestion covers the traffic. An absent limit means the same. */
  LIMIT_UNSPECIFIED: 'LIMIT_UNSPECIFIED',
  /** The suggestion is the maximum Target QPS. */
  MAX_TARGET_QPS: 'MAX_TARGET_QPS',
  /** Target QPS is already the maximum; no suggestion. */
  AT_MAX_TARGET_QPS: 'AT_MAX_TARGET_QPS',
  /**
   * No Target QPS up to 4x the current value (or the max, if lower) was found to add capacity;
   * no suggestion.
   */
  CAPACITY_LIMIT: 'CAPACITY_LIMIT',
  /** The suggestion is capped for a single change; guidance is re-evaluated after it applies. */
  STEP_LIMIT: 'STEP_LIMIT',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type TargetQpsIncreaseRecommendation_Limit =
  | (typeof TargetQpsIncreaseRecommendation_Limit)[keyof typeof TargetQpsIncreaseRecommendation_Limit]
  | (string & {});

/** Severity of a Target QPS recommendation. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TargetQpsRecommendation_RecommendationLevel = {
  /** Default value; no level. */
  RECOMMENDATION_LEVEL_UNSPECIFIED: 'RECOMMENDATION_LEVEL_UNSPECIFIED',
  /** Informational recommendation. */
  INFO: 'INFO',
  /** Warning-level recommendation. */
  WARNING: 'WARNING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type TargetQpsRecommendation_RecommendationLevel =
  | (typeof TargetQpsRecommendation_RecommendationLevel)[keyof typeof TargetQpsRecommendation_RecommendationLevel]
  | (string & {});

/** Column information (name and data type) for an index column. Surfaced on `Index.column_info`. */
export interface ColumnInfo {
  /** Name of the column. */
  name?: string | undefined;
  /** Data type of the column (e.g., "string", "int", "array<float>"). */
  typeText?: string | undefined;
}

/**
 * AIP-133 conformant Create. The endpoint is nested under `endpoint`; `parent` carries the
 * workspace path; `endpoint_id` is the user-supplied short name. The server composes
 * `Endpoint.name` from `parent` and `endpoint_id`; any client-supplied `endpoint.name`
 * is ignored.
 */
export interface CreateEndpointRequest {
  /**
   * The Workspace where this Endpoint will be created.
   * Format: `workspaces/{workspace_id}`
   */
  parent?: string | undefined;
  /**
   * The Endpoint resource to create. Fields other than `endpoint.name` carry the desired
   * configuration; `endpoint.name` is server-assigned from `parent` and `endpoint_id`.
   */
  endpoint?: Endpoint | undefined;
  /**
   * Short name of the endpoint, which becomes the last segment of `name`. The server rejects
   * a request without it. The name can have at most 50 characters, can contain only lowercase
   * letters, digits, hyphens, periods, and underscores, and must start and end with a letter
   * or digit.
   */
  endpointId?: string | undefined;
}

/**
 * AIP-133 conformant Create. The index is nested under `index`; `parent` carries the
 * endpoint path; `index_id` is the user-supplied Unity Catalog table name. The server
 * composes `Index.name` from `parent` and `index_id`; any client-supplied `index.name`
 * is ignored.
 */
export interface CreateIndexRequest {
  /**
   * The Endpoint where this Index will be created.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}`
   */
  parent?: string | undefined;
  /**
   * The Index resource to create. Fields other than `index.name` carry the desired
   * configuration; `index.name` is server-assigned from `parent` and `index_id`.
   */
  index?: Index | undefined;
  /**
   * Three-level Unity Catalog table name for the new index, in the form `catalog.schema.name`.
   * The server composes the full `Index.name` as `{parent}/indexes/{index_id}` and rejects an
   * empty value.
   */
  indexId?: string | undefined;
}

/** User-defined key/value tag attached to an AI Search endpoint for cost attribution and access control. */
export interface CustomTag {
  /** Key field for an AI Search endpoint tag. */
  key?: string | undefined;
  /** [Optional] Value field for an AI Search endpoint tag. */
  value?: string | undefined;
}

/** Per-row outcome of a data-plane upsert or delete operation. */
export interface DataModificationResult {
  /** Count of rows processed successfully. */
  successRowCount?: bigint | undefined;
  /** Primary keys of rows that failed to process. */
  failedPrimaryKeys?: string[] | undefined;
}

/** Request to delete an AI Search endpoint by its full resource name. */
export interface DeleteEndpointRequest {
  /**
   * Full resource name of the endpoint to delete.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}`
   */
  name?: string | undefined;
}

/** Request to delete an AI Search index by its full resource name. */
export interface DeleteIndexRequest {
  /**
   * Full resource name of the index to delete.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}/indexes/{index_id}`
   */
  name?: string | undefined;
}

/** Specification for a Delta Sync index — the index is kept in sync with a source Delta table. */
export interface DeltaSyncIndexSpec {
  /** Three-level Unity Catalog name of the source Delta table, in the form `catalog.schema.table`. */
  sourceTable?: string | undefined;
  /**
   * Columns whose text Databricks embeds during sync, using the model endpoint named on each
   * column. Set either this field or `embedding_vector_columns`, not both.
   */
  embeddingSourceColumns?: EmbeddingSourceColumn[] | undefined;
  /**
   * Columns of the source table that already hold precomputed embedding vectors. Set either this
   * field or `embedding_source_columns`, not both.
   */
  embeddingVectorColumns?: EmbeddingVectorColumn[] | undefined;
  /**
   * Three-level name of a Delta table to write the synced rows and computed embeddings to. It
   * applies only when embeddings are computed from `embedding_source_columns`, and the table must
   * not already exist.
   */
  embeddingWritebackTable?: string | undefined;
  /**
   * Columns of the source table to include in the index. When empty, all columns are synced. The
   * primary key and the embedding source or vector column are always synced. Only synced columns
   * can be returned in query results or used in filters.
   */
  columnsToSync?: string[] | undefined;
  /** The ID of the pipeline that is used to sync the index. */
  pipelineId?: string | undefined;
  /**
   * Sync mode of the pipeline that keeps the index up to date. `TRIGGERED` syncs at creation and
   * then each time SyncIndex is called; `CONTINUOUS` processes source changes as they arrive.
   * Storage Optimized endpoints accept only `TRIGGERED`, and an unset value is rejected.
   */
  pipelineType?: PipelineType | undefined;
}

/** Specification for a Direct Access index — the customer manages vectors and metadata directly. */
export interface DirectAccessIndexSpec {
  /**
   * Columns that hold precomputed embedding vectors. A single vector column is supported, and it
   * cannot be the primary key.
   */
  embeddingVectorColumns?: EmbeddingVectorColumn[] | undefined;
  /**
   * The schema of the index in JSON format, mapping each column name to its type. Supported
   * types are `integer`, `long`, `float`, `double`, `boolean`, `string`, `date`, `timestamp`.
   * Supported types for vector columns: `array<float>`, `array<double>`. The schema must include
   * the primary key column and the embedding vector column.
   */
  schemaJson?: string | undefined;
  /**
   * Columns that contain the text to embed, each with the model endpoint that computes its
   * embeddings.
   */
  embeddingSourceColumns?: EmbeddingSourceColumn[] | undefined;
}

/** Name of an embedding source column and its associated embedding model endpoint. */
export interface EmbeddingSourceColumn {
  /** Name of the column whose text is embedded. */
  name?: string | undefined;
  /** Name of the embedding model endpoint, used by default for both ingestion and querying. */
  embeddingModelEndpoint?: string | undefined;
  /** Name of the embedding model endpoint which, if specified, is used for querying (not ingestion). */
  modelEndpointNameForQuery?: string | undefined;
}

/** Name and dimension of an embedding vector column. */
export interface EmbeddingVectorColumn {
  /** Name of the column that holds the precomputed embedding vectors. */
  name?: string | undefined;
  /** Number of elements in each embedding vector. It must be positive. */
  embeddingDimension?: number | undefined;
}

/**
 * An AI Search endpoint — compute infrastructure that hosts AI Search indexes
 * and serves queries against them. Customers create, query, and delete endpoints;
 * the system manages provisioning, scaling, and health status.
 */
export interface Endpoint {
  /**
   * Full resource name of the endpoint, in the form
   * `workspaces/{workspace_id}/endpoints/{endpoint_id}`. On create, the server composes it
   * from `parent` and `endpoint_id` and ignores any value supplied in the request body.
   */
  name?: string | undefined;
  /**
   * User name of the principal that created the endpoint. For a user, it is the user's email
   * address; for any other principal, it is the principal's unique name.
   */
  creator?: string | undefined;
  /** Time the endpoint was created. */
  createTime?: Temporal.Instant | undefined;
  /** Time the endpoint was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /** Type of endpoint. Required on create and immutable thereafter. */
  endpointType?: EndpointType | undefined;
  /** User name of the principal that last updated the endpoint, in the same format as `creator`. */
  lastUpdatedUser?: string | undefined;
  /** System-generated UUID that uniquely identifies the endpoint. */
  id?: string | undefined;
  /** Current lifecycle state of the endpoint, with an optional message that explains it. */
  endpointStatus?: EndpointStatus | undefined;
  /** Number of indexes on the endpoint */
  indexCount?: number | undefined;
  /**
   * ID of the serverless budget policy to apply to the endpoint. The caller must have
   * permission to use the policy. Set either this field or `usage_policy_id`, not both.
   * Responses do not echo this field; they report the applied policy in
   * `effective_budget_policy_id`.
   */
  budgetPolicyId?: string | undefined;
  /** ID of the budget policy that is currently applied to the endpoint. */
  effectiveBudgetPolicyId?: string | undefined;
  /**
   * Custom tags assigned to the endpoint. On update, the list replaces all of the endpoint's
   * existing tags.
   */
  customTags?: CustomTag[] | undefined;
  /** Throughput information for the endpoint */
  throughputInfo?: EndpointThroughputInfo | undefined;
  /** Scaling information for the endpoint */
  scalingInfo?: EndpointScalingInfo | undefined;
  /**
   * ID of the usage policy to apply to the endpoint. The server treats it as the same setting
   * as `budget_policy_id`, so set only one of the two.
   */
  usagePolicyId?: string | undefined;
  /**
   * Deprecated: use `target_qps` to size the endpoint by query throughput instead.
   * The client-supplied desired number of replicas for the endpoint, applied at
   * create/update time. Mutually exclusive with `target_qps`.
   */
  replicaCount?: number | undefined;
  /**
   * Target QPS for the endpoint. Mutually exclusive with `replica_count`. Best-effort;
   * the system does not guarantee this QPS will be achieved. Responses report the requested
   * value in `scaling_info.requested_target_qps`.
   */
  targetQps?: number | undefined;
  /**
   * Advisory warnings about the endpoint's indexes that can limit its query throughput, covering
   * only the indexes the caller can access. Returned only by `GetEndpoint` when the request sets
   * `include_warnings`, and only for a Standard endpoint with a Target QPS set. Can be empty.
   */
  warnings?: EndpointWarning[] | undefined;
  /**
   * Guidance for this endpoint: the guidance types that can apply to it, when Target QPS was last
   * changed and, when the `GetEndpoint` request sets `include_target_qps_recommendation`, Target
   * QPS recommendations. Returned by `GetEndpoint` and `UpdateEndpoint` when endpoint guidance is
   * available in the workspace; unset otherwise.
   */
  guidance?: EndpointGuidance | undefined;
}

/** Guidance that applies to an AI Search endpoint. */
export interface EndpointGuidance {
  /**
   * Guidance types that can apply to this endpoint's type. Empty for Storage Optimized endpoints.
   * When the endpoint's Target QPS can't be read, the Target QPS types (`TARGET_QPS_NOT_SET`,
   * `RAISE_TARGET_QPS`, `REDUCE_TARGET_QPS` and `NEAR_TARGET_QPS`) are left out.
   */
  applicableTypes?: GuidanceType[] | undefined;
  /**
   * When Target QPS was last changed. Unset when it has never been changed or the time is not
   * available.
   */
  targetQpsUpdateTime?: Temporal.Instant | undefined;
  /**
   * A lower Target QPS that would still serve the endpoint's recent peak query traffic. Set only
   * when the request sets `include_target_qps_recommendation`; best effort, so it can be unset
   * even then.
   */
  targetQpsRecommendation?: TargetQpsRecommendation | undefined;
  /**
   * A higher or starting Target QPS for the endpoint's recent query traffic. Set only when the
   * request sets `include_target_qps_recommendation`; best effort, so it can be unset even then.
   */
  targetQpsIncrease?: TargetQpsIncreaseRecommendation | undefined;
}

/** An endpoint metric, optionally narrowed by labels or a percentile. */
export interface EndpointMetric {
  /**
   * Metric name, such as `IndexRequestCount` or `IndexRequestLatency`. An unknown name fails the
   * request with an error that lists the available names. Not every metric is available on every
   * endpoint; requesting one that isn't fails the request.
   */
  name?: string | undefined;
  /**
   * Labels that restrict the metric to matching series and split it by their values. Endpoint-level
   * metrics, such as `EndpointHealthStatus`, and peak metrics accept no labels.
   */
  labels?: EndpointMetricLabel[] | undefined;
  /**
   * Percentile, required for the latency metrics `IndexRequestLatency` and
   * `IndexRequestPhaseLatency`. One of 0.5, 0.75, 0.9, 0.95, or 0.99.
   */
  percentile?: number | undefined;
}

/** A label that narrows and splits an endpoint metric. */
export interface EndpointMetricLabel {
  /**
   * Label name, such as `index_name`, `request_path`, `query_type` or `response_code`. Supported
   * labels depend on the metric.
   */
  name?: string | undefined;
  /**
   * In a request, an RE2 regular expression the label value must fully match. The label also
   * splits the result by its values, so `.+` returns one series per value. `operation` and
   * `reason` accept only `.+`, `.*`, or their values joined by `|`, such as `UPDATE|DELETE`. In a
   * response, the label value of the series.
   */
  value?: string | undefined;
}

/** One data point of an endpoint metric series. */
export interface EndpointMetricPoint {
  /** Time of the data point. */
  sampleTime?: Temporal.Instant | undefined;
  /** Value of the metric at `sample_time`. */
  value?: number | undefined;
}

/** One time series of an endpoint metric. */
export interface EndpointMetricSeries {
  /** The metric this series was computed for, with the label values that identify the series. */
  metric?: EndpointMetric | undefined;
  /** Data points of the series, in time order. */
  points?: EndpointMetricPoint[] | undefined;
}

/**
 * Scaling information for a Standard endpoint: the current scaling state, the requested QPS
 * target, and the progress of an in-progress scaling change.
 */
export interface EndpointScalingInfo {
  /** The current state of the scaling change request. */
  state?: ScalingChangeState | undefined;
  /**
   * The requested QPS target for the endpoint. Best-effort; the system does not
   * guarantee this QPS will be achieved.
   */
  requestedTargetQps?: bigint | undefined;
  /**
   * Estimated time at which the in-progress scaling change will complete. The estimate may
   * change as the scaling change progresses. Unset when no scaling change is in progress,
   * when no current estimate is available, or when the change is delayed (see `delayed_reason`).
   */
  estimatedCompletionTime?: Temporal.Instant | undefined;
  /**
   * Current phase of the in-progress scaling change. Unset when no scaling change is in
   * progress or the phase is not available.
   */
  phase?: EndpointScalingInfo_Phase | undefined;
  /**
   * Percentage of index initialization completed, from 0 to 100. Set only during the
   * `INITIALIZING_INDEX` phase; unset in other phases or when progress is not available.
   */
  indexInitializationPercentage?: number | undefined;
  /**
   * Reason the in-progress scaling change is delayed. When set, `estimated_completion_time` is
   * unset. Unset when the change is not delayed or no scaling change is in progress.
   */
  delayedReason?: EndpointScalingInfo_DelayReason | undefined;
  /**
   * Earliest time a new Target QPS change is accepted. Set only while a scaling change is in
   * progress, the change lock is on, and the endpoint has a recorded last throughput change; may
   * be in the past once the lock has expired.
   */
  targetQpsChangeAllowedAfterTime?: Temporal.Instant | undefined;
}

/**
 * Lifecycle and health state of an AI Search endpoint, along with any human-readable detail
 * about that state.
 */
export interface EndpointStatus {
  /** Current lifecycle state of the endpoint. See `State` for the meaning of each value. */
  state?: EndpointStatus_State | undefined;
  /** Human-readable detail about the endpoint's current state or the reason for a state transition. */
  message?: string | undefined;
}

/** Throughput information for an AI Search endpoint, including requested and current concurrency settings. */
export interface EndpointThroughputInfo {
  /** The requested concurrency (total CPU) for the endpoint */
  requestedConcurrency?: number | undefined;
  /** The current concurrency (total CPU) allocated to the endpoint */
  currentConcurrency?: number | undefined;
  /** The current utilization of concurrency as a percentage (0-100) */
  currentConcurrencyUtilizationPercentage?: number | undefined;
  /** The minimum concurrency allowed for this endpoint */
  minimalConcurrencyAllowed?: number | undefined;
  /** The maximum concurrency allowed for this endpoint */
  maximumConcurrencyAllowed?: number | undefined;
  /** The state of the most recent throughput change request */
  changeRequestState?: ThroughputChangeRequestState | undefined;
  /** Additional information about the throughput change request */
  changeRequestMessage?: string | undefined;
  /** The requested number of replicas for the endpoint */
  requestedNumReplicas?: number | undefined;
  /** The current number of replicas allocated to the endpoint */
  currentNumReplicas?: number | undefined;
}

/**
 * Advisory warning about an AI Search endpoint: a non-fatal condition that can limit the
 * endpoint's query throughput, such as an index that can't use the network-optimized query route.
 */
export interface EndpointWarning {
  /** Status code categorizing the warning. */
  statusCode?: WarningStatusCode | undefined;
  /** Human-readable detail about the warning, when available. */
  message?: string | undefined;
  /** Full names of the indexes the warning applies to, limited to indexes the caller can access. */
  indexNames?: string[] | undefined;
}

/** Facet aggregation rows returned by a query. */
export interface FacetResultData {
  /** Number of facet rows returned. */
  facetRowCount?: number | undefined;
  /** Facet rows; each row is `[facet_column_name, value_or_range, count]`. */
  facetArray?: JsonValue[][] | undefined;
}

/** Request to retrieve a single AI Search endpoint by its full resource name. */
export interface GetEndpointRequest {
  /**
   * Full resource name of the endpoint.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}`
   */
  name?: string | undefined;
  /**
   * Whether to compute and return the endpoint's `warnings`; see `Endpoint.warnings` for when they
   * are returned. Defaults to false because computing warnings adds work to the request.
   */
  includeWarnings?: boolean | undefined;
  /**
   * Whether to add Target QPS recommendations (`guidance.target_qps_recommendation` and
   * `guidance.target_qps_increase`) to the endpoint's guidance. Recommendations are computed only
   * for some Standard endpoints.
   */
  includeTargetQpsRecommendation?: boolean | undefined;
}

/** Request to retrieve a single AI Search index by its full resource name. */
export interface GetIndexRequest {
  /**
   * Full resource name of the index.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}/indexes/{index_id}`
   */
  name?: string | undefined;
}

/**
 * An AI Search index — a searchable collection of vectors and metadata hosted on an
 * AI Search endpoint. Indexes are children of endpoints; customers create, get, list,
 * and delete them. The `{index}` segment of the resource name is the index's Unity
 * Catalog table name.
 */
export interface Index {
  /**
   * Name of the AI Search index. Server-assigned full resource path
   * (`workspaces/{workspace}/endpoints/{endpoint}/indexes/{index}`) on output, where
   * `{index}` is the index's Unity Catalog table name. On create, the user-supplied UC
   * table name is conveyed via `CreateIndexRequest.index_id`; the server composes the
   * full `name` and returns it on the response.
   */
  name?: string | undefined;
  /**
   * Name of the endpoint associated with the index. Ignored on create — the endpoint is
   * taken from `CreateIndexRequest.parent`; populated only on output.
   */
  endpoint?: string | undefined;
  /**
   * Name of the column that uniquely identifies each row. It must exist in the source table
   * (Delta Sync) or in `schema_json` (Direct Access) and cannot be the embedding source or vector
   * column. Set on create and immutable thereafter.
   */
  primaryKey?: string | undefined;
  /**
   * Type of index. A `DELTA_SYNC` index is kept in sync with a source Delta table; a
   * `DIRECT_ACCESS` index holds rows that you write through UpsertData and RemoveData. Set on
   * create and immutable thereafter.
   */
  indexType?: IndexType | undefined;
  /**
   * Configuration of the index, dependent on `index_type`. Set on create and immutable
   * thereafter.
   */
  indexSpec?:
    | {
        $case: 'directAccessIndexSpec';
        /** Specification for a Direct Access index. Set when `index_type` is `DIRECT_ACCESS`. */
        directAccessIndexSpec: DirectAccessIndexSpec;
      }
    | {
        $case: 'deltaSyncIndexSpec';
        /** Specification for a Delta Sync index. Set when `index_type` is `DELTA_SYNC`. */
        deltaSyncIndexSpec: DeltaSyncIndexSpec;
      }
    | undefined;
  /** Current status of the index. */
  status?: IndexStatus | undefined;
  /** Creator of the index. */
  creator?: string | undefined;
  /**
   * Subtype of the index. Use `HYBRID` for vector and hybrid search, or `FULL_TEXT` for
   * keyword-only search without embeddings; `VECTOR` is not a supported create value. Set on
   * create and immutable thereafter.
   */
  indexSubtype?: IndexSubtype | undefined;
}

/**
 * Lifecycle and health state of an AI Search index, along with human-readable
 * detail about that state and basic indexing progress.
 */
export interface IndexStatus {
  /** Lifecycle and ingestion state. An online index can still have a failed update. */
  detailedState?: IndexStatus_State | undefined;
  /** Human-readable detail about the index's current state. */
  message?: string | undefined;
  /** Number of rows indexed. */
  indexedRowCount?: bigint | undefined;
  /**
   * Whether the index can serve queries. After CreateIndex, poll GetIndex until true; message describes progress.
   * This does not guarantee freshness or update success; check detailed_state for update failures.
   */
  ready?: boolean | undefined;
  /** Index API URL used to perform operations on the index. */
  indexUrl?: string | undefined;
}

/** Request to list AI Search endpoints in a workspace, with optional pagination. */
export interface ListEndpointsRequest {
  /**
   * The Workspace that owns this collection of endpoints.
   * Format: `workspaces/{workspace_id}`
   */
  parent?: string | undefined;
  /**
   * Maximum number of endpoints to return in one page. The server applies its own page size
   * limit, so a page can hold fewer endpoints than `page_size` even when more remain.
   */
  pageSize?: number | undefined;
  /** Page token from a previous response. If not provided, returns the first page. */
  pageToken?: string | undefined;
}

/** Response for ListEndpoints carrying the page of endpoints and an optional continuation token. */
export interface ListEndpointsResponse {
  /** The endpoints in the workspace. */
  endpoints?: Endpoint[] | undefined;
  /** A token that can be used to get the next page of results. Empty when there are no more results. */
  nextPageToken?: string | undefined;
}

/** Request to list AI Search indexes on an endpoint, with optional pagination. */
export interface ListIndexesRequest {
  /**
   * The Endpoint that owns this collection of indexes.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}`
   */
  parent?: string | undefined;
  /** Maximum number of indexes to return. When unset, every index on the endpoint is returned. */
  pageSize?: number | undefined;
  /** Page token from a previous response. If not provided, returns the first page. */
  pageToken?: string | undefined;
}

/** Response for ListIndexes carrying the page of indexes and an optional continuation token. */
export interface ListIndexesResponse {
  /**
   * The indexes on the endpoint. The field is named `indexes` (not the irregular plural
   * `indices`) to satisfy core::0132, which derives the response field name from the
   * ListIndexes method. core::0158::response-plural-first-field independently computes the
   * resource plural as `indices` and is satisfied via a scoped field exception below.
   */
  indexes?: Index[] | undefined;
  /** A token that can be used to get the next page of results. Empty when there are no more results. */
  nextPageToken?: string | undefined;
}

/** Request to read the metrics of an AI Search endpoint over a time range. */
export interface MetricsEndpointRequest {
  /**
   * Full resource name of the endpoint.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}`
   */
  name?: string | undefined;
  /** Start of the time range, rounded down to the minute. Must be within the last 169 hours. */
  startTime?: Temporal.Instant | undefined;
  /**
   * End of the time range, rounded down to the minute. Defaults to the current time. Must be later
   * than `start_time`.
   */
  endTime?: Temporal.Instant | undefined;
  /**
   * Requested interval between data points, in whole seconds. Defaults to 60 seconds, which is also
   * the minimum. The server may return a finer or coarser interval, such as one point per hour for
   * peak metrics; read the interval from the returned points.
   */
  granularity?: Temporal.Duration | undefined;
  /**
   * Metrics to read. Must not be empty. Each entry names a metric and optionally narrows it with
   * labels or a percentile.
   */
  metrics?: EndpointMetric[] | undefined;
  /**
   * Maximum number of series to return in one page. Must not be negative. Defaults to 100; values
   * above 10000 are reduced to 10000.
   */
  pageSize?: number | undefined;
  /**
   * Page token from a previous response. If not provided, returns the first page. All other
   * request fields except `page_size` must match the request that returned the token. Later pages
   * keep the end time of the first page, so a read without `end_time` covers one time range across
   * pages.
   */
  pageToken?: string | undefined;
}

/** The metric series read for an AI Search endpoint over the requested time range. */
export interface MetricsEndpointResponse {
  /** One series for each requested metric and each combination of label values it was split by. */
  series?: EndpointMetricSeries[] | undefined;
  /** A token that can be used to get the next page of results. Empty when there are no more results. */
  nextPageToken?: string | undefined;
}

/**
 * Request to query (search) an AI Search index. The legacy `num_results` count is exposed as
 * `max_results`; v1 returns up to `max_results` rows in a single response (no cursor pagination
 * — see the note on `max_results` below).
 */
export interface QueryIndexRequest {
  /**
   * Full resource name of the index to query.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}/indexes/{index_id}`
   */
  name?: string | undefined;
  /**
   * Columns to include in each result row. Only columns that are part of the index can be
   * returned.
   */
  columns?: string[] | undefined;
  /**
   * Query vector. Required for Direct Access indexes and Delta Sync indexes with self-managed
   * vectors.
   */
  queryVector?: number[] | undefined;
  /**
   * Query text. Required for Delta Sync indexes that compute embeddings from a model endpoint, and
   * for `HYBRID` and `FULL_TEXT` queries.
   */
  queryText?: string | undefined;
  /**
   * JSON object of filters to apply, serialized as a string. Each key is a column name with an
   * optional operator suffix such as `<`, `>=`, `NOT`, or `OR`, and each value is the value to
   * compare against. Only columns that are part of the index can be filtered. See
   * https://docs.databricks.com/aws/en/ai-search/query-ai-search#filters for the supported
   * operators.
   */
  filtersJson?: string | undefined;
  /**
   * Score threshold for the approximate nearest-neighbor search; results that score below it are
   * not returned. Defaults to 0.0.
   */
  scoreThreshold?: number | undefined;
  /**
   * Query type: `ANN` for vector similarity search, `HYBRID` for combined vector and keyword
   * search, or `FULL_TEXT` for keyword search without embeddings. Defaults to `ANN`.
   */
  queryType?: string | undefined;
  /** Columns whose values are sent to the reranker. */
  columnsToRerank?: string[] | undefined;
  /**
   * If set, results are reranked before being returned. See
   * https://docs.databricks.com/aws/en/ai-search/query-ai-search#rerank for details.
   */
  reranker?: RerankerConfig | undefined;
  /** Text columns to search for `query_text`. When empty, all text columns are searched. */
  queryColumns?: string[] | undefined;
  /** Sort clauses, e.g. `["rating DESC", "price ASC"]`. Overrides relevance ordering. */
  sortColumns?: string[] | undefined;
  /** Facets to compute over the matched results (e.g. `"category TOP 5"`). */
  facets?: string[] | undefined;
  /**
   * Maximum number of results to return. Defaults to 10. It corresponds to `num_results` in the
   * Vector Search API.
   */
  maxResults?: number | undefined;
}

/** Response for QueryIndex carrying the matched rows and their column metadata. */
export interface QueryIndexResponse {
  /** Metadata describing the result columns. */
  manifest?: ResultManifest | undefined;
  /** The matched result rows. */
  result?: ResultData | undefined;
  /** Facet aggregation rows, when facets were requested. */
  facetResult?: FacetResultData | undefined;
}

/**
 * Request to remove rows by primary key from a Direct Access AI Search index.
 * Named RemoveData (not DeleteData) so the linter does not classify it as a standard
 * AIP-135 Delete method — it deletes rows within an index, not the index resource.
 */
export interface RemoveDataRequest {
  /**
   * Full resource name of the index. Must be a Direct Access index.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}/indexes/{index_id}`
   */
  name?: string | undefined;
  /** Primary keys of the rows to remove. */
  primaryKeys?: string[] | undefined;
}

/** Response for RemoveData. */
export interface RemoveDataResponse {
  /**
   * Overall status of the delete: `SUCCESS` when every row was removed, `PARTIAL_SUCCESS` when
   * some rows failed (see `result.failed_primary_keys`), or `FAILURE` when the operation failed.
   */
  status?: DataModificationStatus | undefined;
  /** Per-row outcome of the delete. */
  result?: DataModificationResult | undefined;
}

/** Configuration for reranking query results with a reranker model. */
export interface RerankerConfig {
  /**
   * Reranker identifier: "databricks_reranker" for the base model, or a Model Serving
   * endpoint name when `model_type` is MODEL_TYPE_FINETUNED.
   */
  model?: string | undefined;
  /** Parameters controlling reranking. */
  parameters?: RerankerConfig_RerankerParameters | undefined;
  /** Discriminator for how `model` is interpreted. */
  modelType?: RerankerConfig_ModelType | undefined;
}

/** Parameters controlling how the reranker processes results. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface RerankerConfig_RerankerParameters {
  /** Columns whose values are concatenated and sent to the reranker. */
  columnsToRerank?: string[] | undefined;
}

/** The rows of a query result set. */
export interface ResultData {
  /** Number of rows in the result set. */
  rowCount?: number | undefined;
  /** Result rows; each row is a list of column values aligned with the manifest columns. */
  dataArray?: JsonValue[][] | undefined;
}

/** Metadata describing the columns of a query result set. */
export interface ResultManifest {
  /** Number of columns in the result set. */
  columnCount?: number | undefined;
  /** Information about each column in the result set. */
  columns?: ColumnInfo[] | undefined;
  /** Number of columns in the facet result. */
  facetColumnCount?: number | undefined;
  /** Information about each facet column. */
  facetColumns?: ColumnInfo[] | undefined;
}

/**
 * Request to scan (paginate over) the rows of an AI Search index. Models the legacy
 * `num_results` / `last_primary_key` cursor as AIP-158 `page_size` / `page_token`.
 */
export interface ScanIndexRequest {
  /**
   * Full resource name of the index to scan.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}/indexes/{index_id}`
   */
  name?: string | undefined;
  /** Maximum number of rows to return in this page. Defaults to 10. */
  pageSize?: number | undefined;
  /** Page token from a previous response; if unset, scanning starts from the beginning. */
  pageToken?: string | undefined;
}

/** Response for ScanIndex carrying a page of rows and an optional continuation token. */
export interface ScanIndexResponse {
  /**
   * Rows in this page, ordered by primary key. Each row is a JSON object that maps column names to
   * values.
   */
  data?: JsonObject[] | undefined;
  /** Token for the next page; empty when the scan is exhausted. */
  nextPageToken?: string | undefined;
}

/** Request to synchronize a Delta Sync AI Search index with its source Delta table. */
export interface SyncIndexRequest {
  /**
   * Full resource name of the index to synchronize. Must be a Delta Sync index.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}/indexes/{index_id}`
   */
  name?: string | undefined;
}

/**
 * Response for SyncIndex. Empty today; reserved so future sync metadata (e.g. an
 * operation handle) can be added without breaking the wire contract.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface SyncIndexResponse {}

/**
 * A higher Target QPS for the endpoint's recent traffic, or a starting Target QPS when none is set.
 * Field observations cover the evaluation window: the last 7 days, or since Target QPS last
 * changed if that is later.
 */
export interface TargetQpsIncreaseRecommendation {
  /** Guidance type this recommendation backs. */
  guidanceType?: GuidanceType | undefined;
  /** Suggested Target QPS; unset for `AT_MAX_TARGET_QPS` and `CAPACITY_LIMIT`. */
  suggestedTargetQps?: bigint | undefined;
  /**
   * Highest hourly served plus capacity-rejected query rate in the evaluation window, in queries
   * per second. For `NEAR_TARGET_QPS`, the served query rate only.
   */
  peakDemandQps?: number | undefined;
  /** Capacity-rejected queries in the evaluation window. */
  rejectedQueryCount?: bigint | undefined;
  /** Highest hourly endpoint utilization percentage in the evaluation window. */
  peakUtilizationPercent?: number | undefined;
  /** Why the suggestion is limited. */
  limit?: TargetQpsIncreaseRecommendation_Limit | undefined;
}

/** A lower Target QPS that would still serve the endpoint's recent peak query traffic. */
export interface TargetQpsRecommendation {
  /** Suggested Target QPS. */
  suggestedTargetQps?: bigint | undefined;
  /** Highest hourly endpoint utilization percentage over the last 7 days. */
  peakUtilizationPercent?: number | undefined;
  /** Severity of this recommendation. */
  level?: TargetQpsRecommendation_RecommendationLevel | undefined;
  /** Highest hourly query rate over the last 7 days, in queries per second. */
  peakQps?: number | undefined;
}

/**
 * AIP-134 conformant Update. The endpoint is nested under `endpoint`; the resource is
 * identified by `endpoint.name` (the full resource path). `update_mask` selects which
 * fields to update. Multi-bucket masks (mixing fields that target different legacy
 * mutation handlers — e.g. `budget_policy_id` + `custom_tags`) are supported: the
 * server issues one legacy backend call per bucket, applied in deterministic order.
 * Per-bucket failures are not atomic; if a later bucket fails the earlier mutations
 * have already been applied. Callers wanting strict atomicity should issue separate
 * requests.
 */
export interface UpdateEndpointRequest {
  /** The Endpoint resource to update. `endpoint.name` carries the full resource path. */
  endpoint?: Endpoint | undefined;
  /**
   * Comma-separated list of `Endpoint` fields to update. The updatable fields are
   * `budget_policy_id`, `usage_policy_id`, `custom_tags`, `replica_count`, and `target_qps`.
   * `target_qps` cannot be updated together with `replica_count` or with `throughput_info` that
   * requests replicas. The server rejects nested paths and unknown fields.
   */
  updateMask?: FieldMask<Endpoint> | undefined;
}

/** Request to upsert rows into a Direct Access AI Search index. */
export interface UpsertDataRequest {
  /**
   * Full resource name of the index. Must be a Direct Access index.
   * Format: `workspaces/{workspace_id}/endpoints/{endpoint_id}/indexes/{index_id}`
   */
  name?: string | undefined;
  /**
   * JSON array of the rows to insert or update, serialized as a string. Each element is an object
   * that maps column names to values and must include the primary key column; vector columns are
   * given as arrays of numbers. A row whose primary key already exists is overwritten. The array
   * must not be empty.
   */
  inputsJson?: string | undefined;
}

/** Response for UpsertData. */
export interface UpsertDataResponse {
  /**
   * Overall status of the upsert: `SUCCESS` when every row was written, `PARTIAL_SUCCESS` when
   * some rows failed (see `result.failed_primary_keys`), or `FAILURE` when the operation failed.
   */
  status?: DataModificationStatus | undefined;
  /** Per-row outcome of the upsert. */
  result?: DataModificationResult | undefined;
}

export const unmarshalColumnInfoSchema: z.ZodType<ColumnInfo> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    type_text: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    typeText: d.type_text,
  }));

export const unmarshalCreateEndpointRequestSchema: z.ZodType<CreateEndpointRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint: z
        .lazy(() => unmarshalEndpointSchema)
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      endpoint: d.endpoint,
      endpointId: d.endpoint_id,
    }));

export const unmarshalCreateIndexRequestSchema: z.ZodType<CreateIndexRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      index: z
        .lazy(() => unmarshalIndexSchema)
        .nullish()
        .transform(v => v ?? undefined),
      index_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      index: d.index,
      indexId: d.index_id,
    }));

export const unmarshalCustomTagSchema: z.ZodType<CustomTag> = z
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

export const unmarshalDataModificationResultSchema: z.ZodType<DataModificationResult> =
  z
    .object({
      success_row_count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      failed_primary_keys: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      successRowCount: d.success_row_count,
      failedPrimaryKeys: d.failed_primary_keys,
    }));

export const unmarshalDeleteEndpointRequestSchema: z.ZodType<DeleteEndpointRequest> =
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

export const unmarshalDeleteIndexRequestSchema: z.ZodType<DeleteIndexRequest> =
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

export const unmarshalDeltaSyncIndexSpecSchema: z.ZodType<DeltaSyncIndexSpec> =
  z
    .object({
      source_table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      embedding_source_columns: z
        .array(z.lazy(() => unmarshalEmbeddingSourceColumnSchema))
        .nullish()
        .transform(v => v ?? undefined),
      embedding_vector_columns: z
        .array(z.lazy(() => unmarshalEmbeddingVectorColumnSchema))
        .nullish()
        .transform(v => v ?? undefined),
      embedding_writeback_table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      columns_to_sync: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      pipeline_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sourceTable: d.source_table,
      embeddingSourceColumns: d.embedding_source_columns,
      embeddingVectorColumns: d.embedding_vector_columns,
      embeddingWritebackTable: d.embedding_writeback_table,
      columnsToSync: d.columns_to_sync,
      pipelineId: d.pipeline_id,
      pipelineType: d.pipeline_type,
    }));

export const unmarshalDirectAccessIndexSpecSchema: z.ZodType<DirectAccessIndexSpec> =
  z
    .object({
      embedding_vector_columns: z
        .array(z.lazy(() => unmarshalEmbeddingVectorColumnSchema))
        .nullish()
        .transform(v => v ?? undefined),
      schema_json: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      embedding_source_columns: z
        .array(z.lazy(() => unmarshalEmbeddingSourceColumnSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      embeddingVectorColumns: d.embedding_vector_columns,
      schemaJson: d.schema_json,
      embeddingSourceColumns: d.embedding_source_columns,
    }));

export const unmarshalEmbeddingSourceColumnSchema: z.ZodType<EmbeddingSourceColumn> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      embedding_model_endpoint: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      model_endpoint_name_for_query: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      embeddingModelEndpoint: d.embedding_model_endpoint,
      modelEndpointNameForQuery: d.model_endpoint_name_for_query,
    }));

export const unmarshalEmbeddingVectorColumnSchema: z.ZodType<EmbeddingVectorColumn> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      embedding_dimension: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      embeddingDimension: d.embedding_dimension,
    }));

export const unmarshalEndpointSchema: z.ZodType<Endpoint> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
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
    endpoint_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    last_updated_user: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    endpoint_status: z
      .lazy(() => unmarshalEndpointStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    index_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    custom_tags: z
      .array(z.lazy(() => unmarshalCustomTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
    throughput_info: z
      .lazy(() => unmarshalEndpointThroughputInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    scaling_info: z
      .lazy(() => unmarshalEndpointScalingInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    replica_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    target_qps: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    warnings: z
      .array(z.lazy(() => unmarshalEndpointWarningSchema))
      .nullish()
      .transform(v => v ?? undefined),
    guidance: z
      .lazy(() => unmarshalEndpointGuidanceSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    creator: d.creator,
    createTime: d.create_time,
    updateTime: d.update_time,
    endpointType: d.endpoint_type,
    lastUpdatedUser: d.last_updated_user,
    id: d.id,
    endpointStatus: d.endpoint_status,
    indexCount: d.index_count,
    budgetPolicyId: d.budget_policy_id,
    effectiveBudgetPolicyId: d.effective_budget_policy_id,
    customTags: d.custom_tags,
    throughputInfo: d.throughput_info,
    scalingInfo: d.scaling_info,
    usagePolicyId: d.usage_policy_id,
    replicaCount: d.replica_count,
    targetQps: d.target_qps,
    warnings: d.warnings,
    guidance: d.guidance,
  }));

export const unmarshalEndpointGuidanceSchema: z.ZodType<EndpointGuidance> = z
  .object({
    applicable_types: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    target_qps_update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    target_qps_recommendation: z
      .lazy(() => unmarshalTargetQpsRecommendationSchema)
      .nullish()
      .transform(v => v ?? undefined),
    target_qps_increase: z
      .lazy(() => unmarshalTargetQpsIncreaseRecommendationSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    applicableTypes: d.applicable_types,
    targetQpsUpdateTime: d.target_qps_update_time,
    targetQpsRecommendation: d.target_qps_recommendation,
    targetQpsIncrease: d.target_qps_increase,
  }));

export const unmarshalEndpointMetricSchema: z.ZodType<EndpointMetric> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    labels: z
      .array(z.lazy(() => unmarshalEndpointMetricLabelSchema))
      .nullish()
      .transform(v => v ?? undefined),
    percentile: z
      .union([z.number(), z.bigint()])
      .transform(v => Number(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    labels: d.labels,
    percentile: d.percentile,
  }));

export const unmarshalEndpointMetricLabelSchema: z.ZodType<EndpointMetricLabel> =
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
    })
    .transform(d => ({
      name: d.name,
      value: d.value,
    }));

export const unmarshalEndpointMetricPointSchema: z.ZodType<EndpointMetricPoint> =
  z
    .object({
      sample_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      value: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sampleTime: d.sample_time,
      value: d.value,
    }));

export const unmarshalEndpointMetricSeriesSchema: z.ZodType<EndpointMetricSeries> =
  z
    .object({
      metric: z
        .lazy(() => unmarshalEndpointMetricSchema)
        .nullish()
        .transform(v => v ?? undefined),
      points: z
        .array(z.lazy(() => unmarshalEndpointMetricPointSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      metric: d.metric,
      points: d.points,
    }));

export const unmarshalEndpointScalingInfoSchema: z.ZodType<EndpointScalingInfo> =
  z
    .object({
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      requested_target_qps: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      estimated_completion_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      phase: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      index_initialization_percentage: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      delayed_reason: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      target_qps_change_allowed_after_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      state: d.state,
      requestedTargetQps: d.requested_target_qps,
      estimatedCompletionTime: d.estimated_completion_time,
      phase: d.phase,
      indexInitializationPercentage: d.index_initialization_percentage,
      delayedReason: d.delayed_reason,
      targetQpsChangeAllowedAfterTime: d.target_qps_change_allowed_after_time,
    }));

export const unmarshalEndpointStatusSchema: z.ZodType<EndpointStatus> = z
  .object({
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    state: d.state,
    message: d.message,
  }));

export const unmarshalEndpointThroughputInfoSchema: z.ZodType<EndpointThroughputInfo> =
  z
    .object({
      requested_concurrency: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      current_concurrency: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      current_concurrency_utilization_percentage: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      minimal_concurrency_allowed: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      maximum_concurrency_allowed: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      change_request_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      change_request_message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      requested_num_replicas: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      current_num_replicas: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      requestedConcurrency: d.requested_concurrency,
      currentConcurrency: d.current_concurrency,
      currentConcurrencyUtilizationPercentage:
        d.current_concurrency_utilization_percentage,
      minimalConcurrencyAllowed: d.minimal_concurrency_allowed,
      maximumConcurrencyAllowed: d.maximum_concurrency_allowed,
      changeRequestState: d.change_request_state,
      changeRequestMessage: d.change_request_message,
      requestedNumReplicas: d.requested_num_replicas,
      currentNumReplicas: d.current_num_replicas,
    }));

export const unmarshalEndpointWarningSchema: z.ZodType<EndpointWarning> = z
  .object({
    status_code: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    index_names: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    statusCode: d.status_code,
    message: d.message,
    indexNames: d.index_names,
  }));

export const unmarshalFacetResultDataSchema: z.ZodType<FacetResultData> = z
  .object({
    facet_row_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    facet_array: z
      .array(z.array(jsonValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    facetRowCount: d.facet_row_count,
    facetArray: d.facet_array,
  }));

export const unmarshalGetEndpointRequestSchema: z.ZodType<GetEndpointRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_warnings: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      include_target_qps_recommendation: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      includeWarnings: d.include_warnings,
      includeTargetQpsRecommendation: d.include_target_qps_recommendation,
    }));

export const unmarshalGetIndexRequestSchema: z.ZodType<GetIndexRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalIndexSchema: z.ZodType<Index> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    endpoint: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    primary_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    index_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    direct_access_index_spec: z
      .lazy(() => unmarshalDirectAccessIndexSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    delta_sync_index_spec: z
      .lazy(() => unmarshalDeltaSyncIndexSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalIndexStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    index_subtype: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.direct_access_index_spec, d.delta_sync_index_spec].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'Index.IndexSpec: multiple oneof members set'}
  )
  .transform(d => ({
    name: d.name,
    endpoint: d.endpoint,
    primaryKey: d.primary_key,
    indexType: d.index_type,
    indexSpec:
      d.direct_access_index_spec !== undefined
        ? {
            $case: 'directAccessIndexSpec' as const,
            directAccessIndexSpec: d.direct_access_index_spec,
          }
        : d.delta_sync_index_spec !== undefined
          ? {
              $case: 'deltaSyncIndexSpec' as const,
              deltaSyncIndexSpec: d.delta_sync_index_spec,
            }
          : undefined,
    status: d.status,
    creator: d.creator,
    indexSubtype: d.index_subtype,
  }));

export const unmarshalIndexStatusSchema: z.ZodType<IndexStatus> = z
  .object({
    detailed_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    indexed_row_count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    ready: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    index_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    detailedState: d.detailed_state,
    message: d.message,
    indexedRowCount: d.indexed_row_count,
    ready: d.ready,
    indexUrl: d.index_url,
  }));

export const unmarshalListEndpointsRequestSchema: z.ZodType<ListEndpointsRequest> =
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

export const unmarshalListEndpointsResponseSchema: z.ZodType<ListEndpointsResponse> =
  z
    .object({
      endpoints: z
        .array(z.lazy(() => unmarshalEndpointSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      endpoints: d.endpoints,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListIndexesRequestSchema: z.ZodType<ListIndexesRequest> =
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

export const unmarshalListIndexesResponseSchema: z.ZodType<ListIndexesResponse> =
  z
    .object({
      indexes: z
        .array(z.lazy(() => unmarshalIndexSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      indexes: d.indexes,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalMetricsEndpointRequestSchema: z.ZodType<MetricsEndpointRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      start_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      end_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      granularity: z
        .string()
        .transform(s =>
          Temporal.Duration.from(
            s.startsWith('-')
              ? '-PT' + s.slice(1).toUpperCase()
              : 'PT' + s.toUpperCase()
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      metrics: z
        .array(z.lazy(() => unmarshalEndpointMetricSchema))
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
      name: d.name,
      startTime: d.start_time,
      endTime: d.end_time,
      granularity: d.granularity,
      metrics: d.metrics,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalMetricsEndpointResponseSchema: z.ZodType<MetricsEndpointResponse> =
  z
    .object({
      series: z
        .array(z.lazy(() => unmarshalEndpointMetricSeriesSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      series: d.series,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalQueryIndexRequestSchema: z.ZodType<QueryIndexRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    columns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    query_vector: z
      .array(z.union([z.number(), z.bigint()]).transform(v => Number(v)))
      .nullish()
      .transform(v => v ?? undefined),
    query_text: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filters_json: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    score_threshold: z
      .union([z.number(), z.bigint()])
      .transform(v => Number(v))
      .nullish()
      .transform(v => v ?? undefined),
    query_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    columns_to_rerank: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    reranker: z
      .lazy(() => unmarshalRerankerConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    query_columns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    sort_columns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    facets: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    max_results: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    columns: d.columns,
    queryVector: d.query_vector,
    queryText: d.query_text,
    filtersJson: d.filters_json,
    scoreThreshold: d.score_threshold,
    queryType: d.query_type,
    columnsToRerank: d.columns_to_rerank,
    reranker: d.reranker,
    queryColumns: d.query_columns,
    sortColumns: d.sort_columns,
    facets: d.facets,
    maxResults: d.max_results,
  }));

export const unmarshalQueryIndexResponseSchema: z.ZodType<QueryIndexResponse> =
  z
    .object({
      manifest: z
        .lazy(() => unmarshalResultManifestSchema)
        .nullish()
        .transform(v => v ?? undefined),
      result: z
        .lazy(() => unmarshalResultDataSchema)
        .nullish()
        .transform(v => v ?? undefined),
      facet_result: z
        .lazy(() => unmarshalFacetResultDataSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      manifest: d.manifest,
      result: d.result,
      facetResult: d.facet_result,
    }));

export const unmarshalRemoveDataRequestSchema: z.ZodType<RemoveDataRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    primary_keys: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    primaryKeys: d.primary_keys,
  }));

export const unmarshalRemoveDataResponseSchema: z.ZodType<RemoveDataResponse> =
  z
    .object({
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      result: z
        .lazy(() => unmarshalDataModificationResultSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      status: d.status,
      result: d.result,
    }));

export const unmarshalRerankerConfigSchema: z.ZodType<RerankerConfig> = z
  .object({
    model: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parameters: z
      .lazy(() => unmarshalRerankerConfig_RerankerParametersSchema)
      .nullish()
      .transform(v => v ?? undefined),
    model_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    model: d.model,
    parameters: d.parameters,
    modelType: d.model_type,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalRerankerConfig_RerankerParametersSchema: z.ZodType<RerankerConfig_RerankerParameters> =
  z
    .object({
      columns_to_rerank: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      columnsToRerank: d.columns_to_rerank,
    }));

export const unmarshalResultDataSchema: z.ZodType<ResultData> = z
  .object({
    row_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    data_array: z
      .array(z.array(jsonValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    rowCount: d.row_count,
    dataArray: d.data_array,
  }));

export const unmarshalResultManifestSchema: z.ZodType<ResultManifest> = z
  .object({
    column_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    columns: z
      .array(z.lazy(() => unmarshalColumnInfoSchema))
      .nullish()
      .transform(v => v ?? undefined),
    facet_column_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    facet_columns: z
      .array(z.lazy(() => unmarshalColumnInfoSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    columnCount: d.column_count,
    columns: d.columns,
    facetColumnCount: d.facet_column_count,
    facetColumns: d.facet_columns,
  }));

export const unmarshalScanIndexRequestSchema: z.ZodType<ScanIndexRequest> = z
  .object({
    name: z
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
    name: d.name,
    pageSize: d.page_size,
    pageToken: d.page_token,
  }));

export const unmarshalScanIndexResponseSchema: z.ZodType<ScanIndexResponse> = z
  .object({
    data: z
      .array(jsonObjectSchema)
      .nullish()
      .transform(v => v ?? undefined),
    next_page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    data: d.data,
    nextPageToken: d.next_page_token,
  }));

export const unmarshalSyncIndexRequestSchema: z.ZodType<SyncIndexRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalSyncIndexResponseSchema: z.ZodType<SyncIndexResponse> =
  z.object({});

export const unmarshalTargetQpsIncreaseRecommendationSchema: z.ZodType<TargetQpsIncreaseRecommendation> =
  z
    .object({
      guidance_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      suggested_target_qps: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      peak_demand_qps: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      rejected_query_count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      peak_utilization_percent: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      limit: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      guidanceType: d.guidance_type,
      suggestedTargetQps: d.suggested_target_qps,
      peakDemandQps: d.peak_demand_qps,
      rejectedQueryCount: d.rejected_query_count,
      peakUtilizationPercent: d.peak_utilization_percent,
      limit: d.limit,
    }));

export const unmarshalTargetQpsRecommendationSchema: z.ZodType<TargetQpsRecommendation> =
  z
    .object({
      suggested_target_qps: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      peak_utilization_percent: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      peak_qps: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      suggestedTargetQps: d.suggested_target_qps,
      peakUtilizationPercent: d.peak_utilization_percent,
      level: d.level,
      peakQps: d.peak_qps,
    }));

export const unmarshalUpdateEndpointRequestSchema: z.ZodType<UpdateEndpointRequest> =
  z
    .object({
      endpoint: z
        .lazy(() => unmarshalEndpointSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Endpoint>(s, endpointFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      endpoint: d.endpoint,
      updateMask: d.update_mask,
    }));

export const unmarshalUpsertDataRequestSchema: z.ZodType<UpsertDataRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    inputs_json: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    inputsJson: d.inputs_json,
  }));

export const unmarshalUpsertDataResponseSchema: z.ZodType<UpsertDataResponse> =
  z
    .object({
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      result: z
        .lazy(() => unmarshalDataModificationResultSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      status: d.status,
      result: d.result,
    }));

export const marshalColumnInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    typeText: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    type_text: d.typeText,
  }));

export const marshalCreateEndpointRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    endpoint: z.lazy(() => marshalEndpointSchema).optional(),
    endpointId: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    endpoint: d.endpoint,
    endpoint_id: d.endpointId,
  }));

export const marshalCreateIndexRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    index: z.lazy(() => marshalIndexSchema).optional(),
    indexId: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    index: d.index,
    index_id: d.indexId,
  }));

export const marshalCustomTagSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalDataModificationResultSchema: z.ZodType = z
  .object({
    successRowCount: z.bigint().optional(),
    failedPrimaryKeys: z.array(z.string()).optional(),
  })
  .transform(d => ({
    success_row_count: d.successRowCount,
    failed_primary_keys: d.failedPrimaryKeys,
  }));

export const marshalDeleteEndpointRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteIndexRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeltaSyncIndexSpecSchema: z.ZodType = z
  .object({
    sourceTable: z.string().optional(),
    embeddingSourceColumns: z
      .array(z.lazy(() => marshalEmbeddingSourceColumnSchema))
      .optional(),
    embeddingVectorColumns: z
      .array(z.lazy(() => marshalEmbeddingVectorColumnSchema))
      .optional(),
    embeddingWritebackTable: z.string().optional(),
    columnsToSync: z.array(z.string()).optional(),
    pipelineId: z.string().optional(),
    pipelineType: z.string().optional(),
  })
  .transform(d => ({
    source_table: d.sourceTable,
    embedding_source_columns: d.embeddingSourceColumns,
    embedding_vector_columns: d.embeddingVectorColumns,
    embedding_writeback_table: d.embeddingWritebackTable,
    columns_to_sync: d.columnsToSync,
    pipeline_id: d.pipelineId,
    pipeline_type: d.pipelineType,
  }));

export const marshalDirectAccessIndexSpecSchema: z.ZodType = z
  .object({
    embeddingVectorColumns: z
      .array(z.lazy(() => marshalEmbeddingVectorColumnSchema))
      .optional(),
    schemaJson: z.string().optional(),
    embeddingSourceColumns: z
      .array(z.lazy(() => marshalEmbeddingSourceColumnSchema))
      .optional(),
  })
  .transform(d => ({
    embedding_vector_columns: d.embeddingVectorColumns,
    schema_json: d.schemaJson,
    embedding_source_columns: d.embeddingSourceColumns,
  }));

export const marshalEmbeddingSourceColumnSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    embeddingModelEndpoint: z.string().optional(),
    modelEndpointNameForQuery: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    embedding_model_endpoint: d.embeddingModelEndpoint,
    model_endpoint_name_for_query: d.modelEndpointNameForQuery,
  }));

export const marshalEmbeddingVectorColumnSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    embeddingDimension: z.number().int().optional(),
  })
  .transform(d => ({
    name: d.name,
    embedding_dimension: d.embeddingDimension,
  }));

export const marshalEndpointSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    creator: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    endpointType: z.string().optional(),
    lastUpdatedUser: z.string().optional(),
    id: z.string().optional(),
    endpointStatus: z.lazy(() => marshalEndpointStatusSchema).optional(),
    indexCount: z.number().int().optional(),
    budgetPolicyId: z.string().optional(),
    effectiveBudgetPolicyId: z.string().optional(),
    customTags: z.array(z.lazy(() => marshalCustomTagSchema)).optional(),
    throughputInfo: z
      .lazy(() => marshalEndpointThroughputInfoSchema)
      .optional(),
    scalingInfo: z.lazy(() => marshalEndpointScalingInfoSchema).optional(),
    usagePolicyId: z.string().optional(),
    replicaCount: z.number().int().optional(),
    targetQps: z.number().int().optional(),
    warnings: z.array(z.lazy(() => marshalEndpointWarningSchema)).optional(),
    guidance: z.lazy(() => marshalEndpointGuidanceSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    creator: d.creator,
    create_time: d.createTime,
    update_time: d.updateTime,
    endpoint_type: d.endpointType,
    last_updated_user: d.lastUpdatedUser,
    id: d.id,
    endpoint_status: d.endpointStatus,
    index_count: d.indexCount,
    budget_policy_id: d.budgetPolicyId,
    effective_budget_policy_id: d.effectiveBudgetPolicyId,
    custom_tags: d.customTags,
    throughput_info: d.throughputInfo,
    scaling_info: d.scalingInfo,
    usage_policy_id: d.usagePolicyId,
    replica_count: d.replicaCount,
    target_qps: d.targetQps,
    warnings: d.warnings,
    guidance: d.guidance,
  }));

export const marshalEndpointGuidanceSchema: z.ZodType = z
  .object({
    applicableTypes: z.array(z.string()).optional(),
    targetQpsUpdateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    targetQpsRecommendation: z
      .lazy(() => marshalTargetQpsRecommendationSchema)
      .optional(),
    targetQpsIncrease: z
      .lazy(() => marshalTargetQpsIncreaseRecommendationSchema)
      .optional(),
  })
  .transform(d => ({
    applicable_types: d.applicableTypes,
    target_qps_update_time: d.targetQpsUpdateTime,
    target_qps_recommendation: d.targetQpsRecommendation,
    target_qps_increase: d.targetQpsIncrease,
  }));

export const marshalEndpointMetricSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    labels: z.array(z.lazy(() => marshalEndpointMetricLabelSchema)).optional(),
    percentile: z.number().optional(),
  })
  .transform(d => ({
    name: d.name,
    labels: d.labels,
    percentile: d.percentile,
  }));

export const marshalEndpointMetricLabelSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    value: d.value,
  }));

export const marshalEndpointMetricPointSchema: z.ZodType = z
  .object({
    sampleTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    value: z.number().optional(),
  })
  .transform(d => ({
    sample_time: d.sampleTime,
    value: d.value,
  }));

export const marshalEndpointMetricSeriesSchema: z.ZodType = z
  .object({
    metric: z.lazy(() => marshalEndpointMetricSchema).optional(),
    points: z.array(z.lazy(() => marshalEndpointMetricPointSchema)).optional(),
  })
  .transform(d => ({
    metric: d.metric,
    points: d.points,
  }));

export const marshalEndpointScalingInfoSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
    requestedTargetQps: z.bigint().optional(),
    estimatedCompletionTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    phase: z.string().optional(),
    indexInitializationPercentage: z.number().int().optional(),
    delayedReason: z.string().optional(),
    targetQpsChangeAllowedAfterTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    state: d.state,
    requested_target_qps: d.requestedTargetQps,
    estimated_completion_time: d.estimatedCompletionTime,
    phase: d.phase,
    index_initialization_percentage: d.indexInitializationPercentage,
    delayed_reason: d.delayedReason,
    target_qps_change_allowed_after_time: d.targetQpsChangeAllowedAfterTime,
  }));

export const marshalEndpointStatusSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
    message: z.string().optional(),
  })
  .transform(d => ({
    state: d.state,
    message: d.message,
  }));

export const marshalEndpointThroughputInfoSchema: z.ZodType = z
  .object({
    requestedConcurrency: z.number().optional(),
    currentConcurrency: z.number().optional(),
    currentConcurrencyUtilizationPercentage: z.number().optional(),
    minimalConcurrencyAllowed: z.number().optional(),
    maximumConcurrencyAllowed: z.number().optional(),
    changeRequestState: z.string().optional(),
    changeRequestMessage: z.string().optional(),
    requestedNumReplicas: z.number().int().optional(),
    currentNumReplicas: z.number().int().optional(),
  })
  .transform(d => ({
    requested_concurrency: d.requestedConcurrency,
    current_concurrency: d.currentConcurrency,
    current_concurrency_utilization_percentage:
      d.currentConcurrencyUtilizationPercentage,
    minimal_concurrency_allowed: d.minimalConcurrencyAllowed,
    maximum_concurrency_allowed: d.maximumConcurrencyAllowed,
    change_request_state: d.changeRequestState,
    change_request_message: d.changeRequestMessage,
    requested_num_replicas: d.requestedNumReplicas,
    current_num_replicas: d.currentNumReplicas,
  }));

export const marshalEndpointWarningSchema: z.ZodType = z
  .object({
    statusCode: z.string().optional(),
    message: z.string().optional(),
    indexNames: z.array(z.string()).optional(),
  })
  .transform(d => ({
    status_code: d.statusCode,
    message: d.message,
    index_names: d.indexNames,
  }));

export const marshalFacetResultDataSchema: z.ZodType = z
  .object({
    facetRowCount: z.number().int().optional(),
    facetArray: z.array(z.array(jsonValueSchema)).optional(),
  })
  .transform(d => ({
    facet_row_count: d.facetRowCount,
    facet_array: d.facetArray,
  }));

export const marshalGetEndpointRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    includeWarnings: z.boolean().optional(),
    includeTargetQpsRecommendation: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    include_warnings: d.includeWarnings,
    include_target_qps_recommendation: d.includeTargetQpsRecommendation,
  }));

export const marshalGetIndexRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalIndexSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    endpoint: z.string().optional(),
    primaryKey: z.string().optional(),
    indexType: z.string().optional(),
    indexSpec: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('directAccessIndexSpec'),
          directAccessIndexSpec: z.lazy(
            () => marshalDirectAccessIndexSpecSchema
          ),
        }),
        z.object({
          $case: z.literal('deltaSyncIndexSpec'),
          deltaSyncIndexSpec: z.lazy(() => marshalDeltaSyncIndexSpecSchema),
        }),
      ])
      .optional(),
    status: z.lazy(() => marshalIndexStatusSchema).optional(),
    creator: z.string().optional(),
    indexSubtype: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    endpoint: d.endpoint,
    primary_key: d.primaryKey,
    index_type: d.indexType,
    ...(d.indexSpec?.$case === 'directAccessIndexSpec' && {
      direct_access_index_spec: d.indexSpec.directAccessIndexSpec,
    }),
    ...(d.indexSpec?.$case === 'deltaSyncIndexSpec' && {
      delta_sync_index_spec: d.indexSpec.deltaSyncIndexSpec,
    }),
    status: d.status,
    creator: d.creator,
    index_subtype: d.indexSubtype,
  }));

export const marshalIndexStatusSchema: z.ZodType = z
  .object({
    detailedState: z.string().optional(),
    message: z.string().optional(),
    indexedRowCount: z.bigint().optional(),
    ready: z.boolean().optional(),
    indexUrl: z.string().optional(),
  })
  .transform(d => ({
    detailed_state: d.detailedState,
    message: d.message,
    indexed_row_count: d.indexedRowCount,
    ready: d.ready,
    index_url: d.indexUrl,
  }));

export const marshalListEndpointsRequestSchema: z.ZodType = z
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

export const marshalListEndpointsResponseSchema: z.ZodType = z
  .object({
    endpoints: z.array(z.lazy(() => marshalEndpointSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    endpoints: d.endpoints,
    next_page_token: d.nextPageToken,
  }));

export const marshalListIndexesRequestSchema: z.ZodType = z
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

export const marshalListIndexesResponseSchema: z.ZodType = z
  .object({
    indexes: z.array(z.lazy(() => marshalIndexSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    indexes: d.indexes,
    next_page_token: d.nextPageToken,
  }));

export const marshalMetricsEndpointRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    startTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    endTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    granularity: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    metrics: z.array(z.lazy(() => marshalEndpointMetricSchema)).optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    start_time: d.startTime,
    end_time: d.endTime,
    granularity: d.granularity,
    metrics: d.metrics,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalMetricsEndpointResponseSchema: z.ZodType = z
  .object({
    series: z.array(z.lazy(() => marshalEndpointMetricSeriesSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    series: d.series,
    next_page_token: d.nextPageToken,
  }));

export const marshalQueryIndexRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    columns: z.array(z.string()).optional(),
    queryVector: z.array(z.number()).optional(),
    queryText: z.string().optional(),
    filtersJson: z.string().optional(),
    scoreThreshold: z.number().optional(),
    queryType: z.string().optional(),
    columnsToRerank: z.array(z.string()).optional(),
    reranker: z.lazy(() => marshalRerankerConfigSchema).optional(),
    queryColumns: z.array(z.string()).optional(),
    sortColumns: z.array(z.string()).optional(),
    facets: z.array(z.string()).optional(),
    maxResults: z.number().int().optional(),
  })
  .transform(d => ({
    name: d.name,
    columns: d.columns,
    query_vector: d.queryVector,
    query_text: d.queryText,
    filters_json: d.filtersJson,
    score_threshold: d.scoreThreshold,
    query_type: d.queryType,
    columns_to_rerank: d.columnsToRerank,
    reranker: d.reranker,
    query_columns: d.queryColumns,
    sort_columns: d.sortColumns,
    facets: d.facets,
    max_results: d.maxResults,
  }));

export const marshalQueryIndexResponseSchema: z.ZodType = z
  .object({
    manifest: z.lazy(() => marshalResultManifestSchema).optional(),
    result: z.lazy(() => marshalResultDataSchema).optional(),
    facetResult: z.lazy(() => marshalFacetResultDataSchema).optional(),
  })
  .transform(d => ({
    manifest: d.manifest,
    result: d.result,
    facet_result: d.facetResult,
  }));

export const marshalRemoveDataRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    primaryKeys: z.array(z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    primary_keys: d.primaryKeys,
  }));

export const marshalRemoveDataResponseSchema: z.ZodType = z
  .object({
    status: z.string().optional(),
    result: z.lazy(() => marshalDataModificationResultSchema).optional(),
  })
  .transform(d => ({
    status: d.status,
    result: d.result,
  }));

export const marshalRerankerConfigSchema: z.ZodType = z
  .object({
    model: z.string().optional(),
    parameters: z
      .lazy(() => marshalRerankerConfig_RerankerParametersSchema)
      .optional(),
    modelType: z.string().optional(),
  })
  .transform(d => ({
    model: d.model,
    parameters: d.parameters,
    model_type: d.modelType,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalRerankerConfig_RerankerParametersSchema: z.ZodType = z
  .object({
    columnsToRerank: z.array(z.string()).optional(),
  })
  .transform(d => ({
    columns_to_rerank: d.columnsToRerank,
  }));

export const marshalResultDataSchema: z.ZodType = z
  .object({
    rowCount: z.number().int().optional(),
    dataArray: z.array(z.array(jsonValueSchema)).optional(),
  })
  .transform(d => ({
    row_count: d.rowCount,
    data_array: d.dataArray,
  }));

export const marshalResultManifestSchema: z.ZodType = z
  .object({
    columnCount: z.number().int().optional(),
    columns: z.array(z.lazy(() => marshalColumnInfoSchema)).optional(),
    facetColumnCount: z.number().int().optional(),
    facetColumns: z.array(z.lazy(() => marshalColumnInfoSchema)).optional(),
  })
  .transform(d => ({
    column_count: d.columnCount,
    columns: d.columns,
    facet_column_count: d.facetColumnCount,
    facet_columns: d.facetColumns,
  }));

export const marshalScanIndexRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalScanIndexResponseSchema: z.ZodType = z
  .object({
    data: z.array(jsonObjectSchema).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    data: d.data,
    next_page_token: d.nextPageToken,
  }));

export const marshalSyncIndexRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalSyncIndexResponseSchema: z.ZodType = z.object({});

export const marshalTargetQpsIncreaseRecommendationSchema: z.ZodType = z
  .object({
    guidanceType: z.string().optional(),
    suggestedTargetQps: z.bigint().optional(),
    peakDemandQps: z.number().optional(),
    rejectedQueryCount: z.bigint().optional(),
    peakUtilizationPercent: z.number().optional(),
    limit: z.string().optional(),
  })
  .transform(d => ({
    guidance_type: d.guidanceType,
    suggested_target_qps: d.suggestedTargetQps,
    peak_demand_qps: d.peakDemandQps,
    rejected_query_count: d.rejectedQueryCount,
    peak_utilization_percent: d.peakUtilizationPercent,
    limit: d.limit,
  }));

export const marshalTargetQpsRecommendationSchema: z.ZodType = z
  .object({
    suggestedTargetQps: z.bigint().optional(),
    peakUtilizationPercent: z.number().optional(),
    level: z.string().optional(),
    peakQps: z.number().optional(),
  })
  .transform(d => ({
    suggested_target_qps: d.suggestedTargetQps,
    peak_utilization_percent: d.peakUtilizationPercent,
    level: d.level,
    peak_qps: d.peakQps,
  }));

export const marshalUpdateEndpointRequestSchema: z.ZodType = z
  .object({
    endpoint: z.lazy(() => marshalEndpointSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    endpoint: d.endpoint,
    update_mask: d.updateMask,
  }));

export const marshalUpsertDataRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    inputsJson: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    inputs_json: d.inputsJson,
  }));

export const marshalUpsertDataResponseSchema: z.ZodType = z
  .object({
    status: z.string().optional(),
    result: z.lazy(() => marshalDataModificationResultSchema).optional(),
  })
  .transform(d => ({
    status: d.status,
    result: d.result,
  }));

const endpointFieldMaskSchema: FieldMaskSchema = {
  budgetPolicyId: {wire: 'budget_policy_id'},
  createTime: {wire: 'create_time'},
  creator: {wire: 'creator'},
  customTags: {wire: 'custom_tags'},
  effectiveBudgetPolicyId: {wire: 'effective_budget_policy_id'},
  endpointStatus: {
    wire: 'endpoint_status',
    children: () => endpointStatusFieldMaskSchema,
  },
  endpointType: {wire: 'endpoint_type'},
  guidance: {wire: 'guidance', children: () => endpointGuidanceFieldMaskSchema},
  id: {wire: 'id'},
  indexCount: {wire: 'index_count'},
  lastUpdatedUser: {wire: 'last_updated_user'},
  name: {wire: 'name'},
  replicaCount: {wire: 'replica_count'},
  scalingInfo: {
    wire: 'scaling_info',
    children: () => endpointScalingInfoFieldMaskSchema,
  },
  targetQps: {wire: 'target_qps'},
  throughputInfo: {
    wire: 'throughput_info',
    children: () => endpointThroughputInfoFieldMaskSchema,
  },
  updateTime: {wire: 'update_time'},
  usagePolicyId: {wire: 'usage_policy_id'},
  warnings: {wire: 'warnings'},
};

export function endpointFieldMask(...paths: string[]): FieldMask<Endpoint> {
  return FieldMask.build<Endpoint>(paths, endpointFieldMaskSchema);
}

const endpointGuidanceFieldMaskSchema: FieldMaskSchema = {
  applicableTypes: {wire: 'applicable_types'},
  targetQpsIncrease: {
    wire: 'target_qps_increase',
    children: () => targetQpsIncreaseRecommendationFieldMaskSchema,
  },
  targetQpsRecommendation: {
    wire: 'target_qps_recommendation',
    children: () => targetQpsRecommendationFieldMaskSchema,
  },
  targetQpsUpdateTime: {wire: 'target_qps_update_time'},
};

const endpointScalingInfoFieldMaskSchema: FieldMaskSchema = {
  delayedReason: {wire: 'delayed_reason'},
  estimatedCompletionTime: {wire: 'estimated_completion_time'},
  indexInitializationPercentage: {wire: 'index_initialization_percentage'},
  phase: {wire: 'phase'},
  requestedTargetQps: {wire: 'requested_target_qps'},
  state: {wire: 'state'},
  targetQpsChangeAllowedAfterTime: {
    wire: 'target_qps_change_allowed_after_time',
  },
};

const endpointStatusFieldMaskSchema: FieldMaskSchema = {
  message: {wire: 'message'},
  state: {wire: 'state'},
};

const endpointThroughputInfoFieldMaskSchema: FieldMaskSchema = {
  changeRequestMessage: {wire: 'change_request_message'},
  changeRequestState: {wire: 'change_request_state'},
  currentConcurrency: {wire: 'current_concurrency'},
  currentConcurrencyUtilizationPercentage: {
    wire: 'current_concurrency_utilization_percentage',
  },
  currentNumReplicas: {wire: 'current_num_replicas'},
  maximumConcurrencyAllowed: {wire: 'maximum_concurrency_allowed'},
  minimalConcurrencyAllowed: {wire: 'minimal_concurrency_allowed'},
  requestedConcurrency: {wire: 'requested_concurrency'},
  requestedNumReplicas: {wire: 'requested_num_replicas'},
};

const targetQpsIncreaseRecommendationFieldMaskSchema: FieldMaskSchema = {
  guidanceType: {wire: 'guidance_type'},
  limit: {wire: 'limit'},
  peakDemandQps: {wire: 'peak_demand_qps'},
  peakUtilizationPercent: {wire: 'peak_utilization_percent'},
  rejectedQueryCount: {wire: 'rejected_query_count'},
  suggestedTargetQps: {wire: 'suggested_target_qps'},
};

const targetQpsRecommendationFieldMaskSchema: FieldMaskSchema = {
  level: {wire: 'level'},
  peakQps: {wire: 'peak_qps'},
  peakUtilizationPercent: {wire: 'peak_utilization_percent'},
  suggestedTargetQps: {wire: 'suggested_target_qps'},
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

// Returns a duration's total nanoseconds. A day counts as 24 hours, as in Temporal without
// a reference date. Throws a RangeError on years, months, or weeks, and on more seconds
// than a ProtoJSON duration holds.
export function checkDuration(d: Temporal.Duration): bigint {
  if (d.years !== 0 || d.months !== 0 || d.weeks !== 0) {
    throw new RangeError(
      `Duration ${d.toString()} has years, months, or weeks, which a JSON duration cannot hold`
    );
  }
  const nanos =
    (((BigInt(d.days) * 24n + BigInt(d.hours)) * 60n + BigInt(d.minutes)) *
      60n +
      BigInt(d.seconds)) *
      1_000_000_000n +
    BigInt(d.milliseconds) * 1_000_000n +
    BigInt(d.microseconds) * 1_000n +
    BigInt(d.nanoseconds);
  if ((nanos < 0n ? -nanos : nanos) / 1_000_000_000n > 315_576_000_000n) {
    throw new RangeError(
      `Duration ${d.toString()} is longer than the 315576000000 seconds of a JSON duration`
    );
  }
  return nanos;
}

// Writes a duration as ProtoJSON does: its total seconds, with 0, 3, 6, or 9 fractional
// digits.
function durationToWire(d: Temporal.Duration): string {
  const nanos = checkDuration(d);
  const abs = nanos < 0n ? -nanos : nanos;
  const seconds = abs / 1_000_000_000n;
  const fraction = (abs % 1_000_000_000n).toString().padStart(9, '0');
  let text = seconds.toString();
  if (fraction !== '000000000') {
    text +=
      '.' +
      fraction.slice(
        0,
        fraction.endsWith('000000') ? 3 : fraction.endsWith('000') ? 6 : 9
      );
  }
  return (nanos < 0n ? '-' : '') + text + 's';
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

/** Converts ColumnInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ColumnInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ColumnInfo): string =>
    jsonBigint.stringify(marshalColumnInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ColumnInfo =>
    unmarshalColumnInfoSchema.parse(parseJson(json)),
};

/** Converts CreateEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateEndpointRequest): string =>
    jsonBigint.stringify(marshalCreateEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateEndpointRequest =>
    unmarshalCreateEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts CreateIndexRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateIndexRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateIndexRequest): string =>
    jsonBigint.stringify(marshalCreateIndexRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateIndexRequest =>
    unmarshalCreateIndexRequestSchema.parse(parseJson(json)),
};

/** Converts CustomTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CustomTag = {
  /** Returns the JSON of the message. */
  toJson: (message: CustomTag): string =>
    jsonBigint.stringify(marshalCustomTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CustomTag =>
    unmarshalCustomTagSchema.parse(parseJson(json)),
};

/** Converts DataModificationResult messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DataModificationResult = {
  /** Returns the JSON of the message. */
  toJson: (message: DataModificationResult): string =>
    jsonBigint.stringify(marshalDataModificationResultSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DataModificationResult =>
    unmarshalDataModificationResultSchema.parse(parseJson(json)),
};

/** Converts DeleteEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteEndpointRequest): string =>
    jsonBigint.stringify(marshalDeleteEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteEndpointRequest =>
    unmarshalDeleteEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteIndexRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteIndexRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteIndexRequest): string =>
    jsonBigint.stringify(marshalDeleteIndexRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteIndexRequest =>
    unmarshalDeleteIndexRequestSchema.parse(parseJson(json)),
};

/** Converts DeltaSyncIndexSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeltaSyncIndexSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: DeltaSyncIndexSpec): string =>
    jsonBigint.stringify(marshalDeltaSyncIndexSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeltaSyncIndexSpec =>
    unmarshalDeltaSyncIndexSpecSchema.parse(parseJson(json)),
};

/** Converts DirectAccessIndexSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DirectAccessIndexSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: DirectAccessIndexSpec): string =>
    jsonBigint.stringify(marshalDirectAccessIndexSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DirectAccessIndexSpec =>
    unmarshalDirectAccessIndexSpecSchema.parse(parseJson(json)),
};

/** Converts EmbeddingSourceColumn messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EmbeddingSourceColumn = {
  /** Returns the JSON of the message. */
  toJson: (message: EmbeddingSourceColumn): string =>
    jsonBigint.stringify(marshalEmbeddingSourceColumnSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EmbeddingSourceColumn =>
    unmarshalEmbeddingSourceColumnSchema.parse(parseJson(json)),
};

/** Converts EmbeddingVectorColumn messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EmbeddingVectorColumn = {
  /** Returns the JSON of the message. */
  toJson: (message: EmbeddingVectorColumn): string =>
    jsonBigint.stringify(marshalEmbeddingVectorColumnSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EmbeddingVectorColumn =>
    unmarshalEmbeddingVectorColumnSchema.parse(parseJson(json)),
};

/** Converts Endpoint messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Endpoint = {
  /** Returns the JSON of the message. */
  toJson: (message: Endpoint): string =>
    jsonBigint.stringify(marshalEndpointSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Endpoint =>
    unmarshalEndpointSchema.parse(parseJson(json)),
};

/** Converts EndpointGuidance messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointGuidance = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointGuidance): string =>
    jsonBigint.stringify(marshalEndpointGuidanceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointGuidance =>
    unmarshalEndpointGuidanceSchema.parse(parseJson(json)),
};

/** Converts EndpointMetric messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointMetric = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointMetric): string =>
    jsonBigint.stringify(marshalEndpointMetricSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointMetric =>
    unmarshalEndpointMetricSchema.parse(parseJson(json)),
};

/** Converts EndpointMetricLabel messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointMetricLabel = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointMetricLabel): string =>
    jsonBigint.stringify(marshalEndpointMetricLabelSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointMetricLabel =>
    unmarshalEndpointMetricLabelSchema.parse(parseJson(json)),
};

/** Converts EndpointMetricPoint messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointMetricPoint = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointMetricPoint): string =>
    jsonBigint.stringify(marshalEndpointMetricPointSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointMetricPoint =>
    unmarshalEndpointMetricPointSchema.parse(parseJson(json)),
};

/** Converts EndpointMetricSeries messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointMetricSeries = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointMetricSeries): string =>
    jsonBigint.stringify(marshalEndpointMetricSeriesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointMetricSeries =>
    unmarshalEndpointMetricSeriesSchema.parse(parseJson(json)),
};

/** Converts EndpointScalingInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointScalingInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointScalingInfo): string =>
    jsonBigint.stringify(marshalEndpointScalingInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointScalingInfo =>
    unmarshalEndpointScalingInfoSchema.parse(parseJson(json)),
};

/** Converts EndpointStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointStatus): string =>
    jsonBigint.stringify(marshalEndpointStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointStatus =>
    unmarshalEndpointStatusSchema.parse(parseJson(json)),
};

/** Converts EndpointThroughputInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointThroughputInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointThroughputInfo): string =>
    jsonBigint.stringify(marshalEndpointThroughputInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointThroughputInfo =>
    unmarshalEndpointThroughputInfoSchema.parse(parseJson(json)),
};

/** Converts EndpointWarning messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointWarning = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointWarning): string =>
    jsonBigint.stringify(marshalEndpointWarningSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointWarning =>
    unmarshalEndpointWarningSchema.parse(parseJson(json)),
};

/** Converts FacetResultData messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FacetResultData = {
  /** Returns the JSON of the message. */
  toJson: (message: FacetResultData): string =>
    jsonBigint.stringify(marshalFacetResultDataSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FacetResultData =>
    unmarshalFacetResultDataSchema.parse(parseJson(json)),
};

/** Converts GetEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetEndpointRequest): string =>
    jsonBigint.stringify(marshalGetEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetEndpointRequest =>
    unmarshalGetEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts GetIndexRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetIndexRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetIndexRequest): string =>
    jsonBigint.stringify(marshalGetIndexRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetIndexRequest =>
    unmarshalGetIndexRequestSchema.parse(parseJson(json)),
};

/** Converts Index messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Index = {
  /** Returns the JSON of the message. */
  toJson: (message: Index): string =>
    jsonBigint.stringify(marshalIndexSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Index =>
    unmarshalIndexSchema.parse(parseJson(json)),
};

/** Converts IndexStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IndexStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: IndexStatus): string =>
    jsonBigint.stringify(marshalIndexStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IndexStatus =>
    unmarshalIndexStatusSchema.parse(parseJson(json)),
};

/** Converts ListEndpointsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListEndpointsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListEndpointsRequest): string =>
    jsonBigint.stringify(marshalListEndpointsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListEndpointsRequest =>
    unmarshalListEndpointsRequestSchema.parse(parseJson(json)),
};

/** Converts ListEndpointsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListEndpointsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListEndpointsResponse): string =>
    jsonBigint.stringify(marshalListEndpointsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListEndpointsResponse =>
    unmarshalListEndpointsResponseSchema.parse(parseJson(json)),
};

/** Converts ListIndexesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListIndexesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListIndexesRequest): string =>
    jsonBigint.stringify(marshalListIndexesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListIndexesRequest =>
    unmarshalListIndexesRequestSchema.parse(parseJson(json)),
};

/** Converts ListIndexesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListIndexesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListIndexesResponse): string =>
    jsonBigint.stringify(marshalListIndexesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListIndexesResponse =>
    unmarshalListIndexesResponseSchema.parse(parseJson(json)),
};

/** Converts MetricsEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MetricsEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: MetricsEndpointRequest): string =>
    jsonBigint.stringify(marshalMetricsEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MetricsEndpointRequest =>
    unmarshalMetricsEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts MetricsEndpointResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MetricsEndpointResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: MetricsEndpointResponse): string =>
    jsonBigint.stringify(marshalMetricsEndpointResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MetricsEndpointResponse =>
    unmarshalMetricsEndpointResponseSchema.parse(parseJson(json)),
};

/** Converts QueryIndexRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const QueryIndexRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: QueryIndexRequest): string =>
    jsonBigint.stringify(marshalQueryIndexRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): QueryIndexRequest =>
    unmarshalQueryIndexRequestSchema.parse(parseJson(json)),
};

/** Converts QueryIndexResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const QueryIndexResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: QueryIndexResponse): string =>
    jsonBigint.stringify(marshalQueryIndexResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): QueryIndexResponse =>
    unmarshalQueryIndexResponseSchema.parse(parseJson(json)),
};

/** Converts RemoveDataRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RemoveDataRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RemoveDataRequest): string =>
    jsonBigint.stringify(marshalRemoveDataRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RemoveDataRequest =>
    unmarshalRemoveDataRequestSchema.parse(parseJson(json)),
};

/** Converts RemoveDataResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RemoveDataResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RemoveDataResponse): string =>
    jsonBigint.stringify(marshalRemoveDataResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RemoveDataResponse =>
    unmarshalRemoveDataResponseSchema.parse(parseJson(json)),
};

/** Converts RerankerConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RerankerConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: RerankerConfig): string =>
    jsonBigint.stringify(marshalRerankerConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RerankerConfig =>
    unmarshalRerankerConfigSchema.parse(parseJson(json)),
};

/** Converts RerankerConfig_RerankerParameters messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RerankerConfig_RerankerParameters = {
  /** Returns the JSON of the message. */
  toJson: (message: RerankerConfig_RerankerParameters): string =>
    jsonBigint.stringify(
      marshalRerankerConfig_RerankerParametersSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RerankerConfig_RerankerParameters =>
    unmarshalRerankerConfig_RerankerParametersSchema.parse(parseJson(json)),
};

/** Converts ResultData messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResultData = {
  /** Returns the JSON of the message. */
  toJson: (message: ResultData): string =>
    jsonBigint.stringify(marshalResultDataSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResultData =>
    unmarshalResultDataSchema.parse(parseJson(json)),
};

/** Converts ResultManifest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResultManifest = {
  /** Returns the JSON of the message. */
  toJson: (message: ResultManifest): string =>
    jsonBigint.stringify(marshalResultManifestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResultManifest =>
    unmarshalResultManifestSchema.parse(parseJson(json)),
};

/** Converts ScanIndexRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ScanIndexRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ScanIndexRequest): string =>
    jsonBigint.stringify(marshalScanIndexRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ScanIndexRequest =>
    unmarshalScanIndexRequestSchema.parse(parseJson(json)),
};

/** Converts ScanIndexResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ScanIndexResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ScanIndexResponse): string =>
    jsonBigint.stringify(marshalScanIndexResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ScanIndexResponse =>
    unmarshalScanIndexResponseSchema.parse(parseJson(json)),
};

/** Converts SyncIndexRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncIndexRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncIndexRequest): string =>
    jsonBigint.stringify(marshalSyncIndexRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncIndexRequest =>
    unmarshalSyncIndexRequestSchema.parse(parseJson(json)),
};

/** Converts SyncIndexResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncIndexResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncIndexResponse): string =>
    jsonBigint.stringify(marshalSyncIndexResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncIndexResponse =>
    unmarshalSyncIndexResponseSchema.parse(parseJson(json)),
};

/** Converts TargetQpsIncreaseRecommendation messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TargetQpsIncreaseRecommendation = {
  /** Returns the JSON of the message. */
  toJson: (message: TargetQpsIncreaseRecommendation): string =>
    jsonBigint.stringify(
      marshalTargetQpsIncreaseRecommendationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TargetQpsIncreaseRecommendation =>
    unmarshalTargetQpsIncreaseRecommendationSchema.parse(parseJson(json)),
};

/** Converts TargetQpsRecommendation messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TargetQpsRecommendation = {
  /** Returns the JSON of the message. */
  toJson: (message: TargetQpsRecommendation): string =>
    jsonBigint.stringify(marshalTargetQpsRecommendationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TargetQpsRecommendation =>
    unmarshalTargetQpsRecommendationSchema.parse(parseJson(json)),
};

/** Converts UpdateEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateEndpointRequest): string =>
    jsonBigint.stringify(marshalUpdateEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateEndpointRequest =>
    unmarshalUpdateEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts UpsertDataRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpsertDataRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpsertDataRequest): string =>
    jsonBigint.stringify(marshalUpsertDataRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpsertDataRequest =>
    unmarshalUpsertDataRequestSchema.parse(parseJson(json)),
};

/** Converts UpsertDataResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpsertDataResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpsertDataResponse): string =>
    jsonBigint.stringify(marshalUpsertDataResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpsertDataResponse =>
    unmarshalUpsertDataResponseSchema.parse(parseJson(json)),
};
