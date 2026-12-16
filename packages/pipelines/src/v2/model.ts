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

/** Enum to specify which mode of clone to execute */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CloneMode = {
  /** Data and metadata are copied */
  MIGRATE_TO_UC: 'MIGRATE_TO_UC',
} as const;
export type CloneMode =
  | (typeof CloneMode)[keyof typeof CloneMode]
  | (string & {});

/**
 * For certain database sources LakeFlow Connect offers both query based and cdc
 * ingestion, ConnectorType can bse used to convey the type of ingestion.
 * If connection_name is provided for database sources, we default to Query Based ingestion
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ConnectorType = {
  CONNECTOR_TYPE_UNSPECIFIED: 'CONNECTOR_TYPE_UNSPECIFIED',
  /**
   * If connector_type = CDC and ingestion_gateway_id is provided then we use Ingestion Gateway pipeline with
   * Cdc Managed Ingestion Pipeline for ingestion, if connector_type = CDC and connection_name is provided
   * then we use Combined Cdc Managed Ingestion Pipeline.
   */
  CDC: 'CDC',
  QUERY_BASED: 'QUERY_BASED',
} as const;
export type ConnectorType =
  | (typeof ConnectorType)[keyof typeof ConnectorType]
  | (string & {});

/**
 * Days of week in which the window is allowed to happen.
 * If not specified all days of the week will be used.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DayOfWeek = {
  DAY_OF_WEEK_UNSPECIFIED: 'DAY_OF_WEEK_UNSPECIFIED',
  MONDAY: 'MONDAY',
  TUESDAY: 'TUESDAY',
  WEDNESDAY: 'WEDNESDAY',
  THURSDAY: 'THURSDAY',
  FRIDAY: 'FRIDAY',
  SATURDAY: 'SATURDAY',
  SUNDAY: 'SUNDAY',
} as const;
export type DayOfWeek =
  | (typeof DayOfWeek)[keyof typeof DayOfWeek]
  | (string & {});

/**
 * The deployment method that manages the pipeline:
 * - BUNDLE: The pipeline is managed by a Databricks Asset Bundle.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DeploymentKind = {
  /** Databricks Asset Bundle (DAB) */
  BUNDLE: 'BUNDLE',
} as const;
export type DeploymentKind =
  | (typeof DeploymentKind)[keyof typeof DeploymentKind]
  | (string & {});

/** The severity level of the event. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EventLevel = {
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR',
  METRICS: 'METRICS',
} as const;
export type EventLevel =
  | (typeof EventLevel)[keyof typeof EventLevel]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const FlowType = {
  /** Flow is incremental and reads only changes since the last update. */
  INCREMENTAL: 'INCREMENTAL',
  /** Flow writes to its destination in complete (streaming) mode. */
  COMPLETE: 'COMPLETE',
  /** Flow writes to its destination with a change flow (APPLY CHANGES INTO). */
  CHANGE: 'CHANGE',
  /** Flow writes to its destination with a snapshot change flow (APPLY CHANGES INTO ... FROM SNAPSHOT ...). */
  SNAPSHOT_CHANGE: 'SNAPSHOT_CHANGE',
  /** Flow writes to its destination in append (streaming) mode. */
  APPEND: 'APPEND',
  /** Flow writes to its destination in update (streaming) mode. */
  UPDATE: 'UPDATE',
  /** Flow writes to a materialized view. */
  MATERIALIZED_VIEW: 'MATERIALIZED_VIEW',
  /** Flow outputs to a view. */
  VIEW: 'VIEW',
  /**
   * Unknown flow type. Used, for example, when we can't determine the
   * output mode of a streaming flow.
   */
  UNKNOWN: 'UNKNOWN',
  /** A batch flow with a replaceWhere predicate. */
  REPLACE_WHERE: 'REPLACE_WHERE',
} as const;
export type FlowType = (typeof FlowType)[keyof typeof FlowType] | (string & {});

/** Type of source system that a managed ingestion pipeline reads from. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IngestionSourceType = {
  /** Default value. Returned when the ingestion source type is unknown or not set. */
  INGESTION_SOURCE_TYPE_UNSPECIFIED: 'INGESTION_SOURCE_TYPE_UNSPECIFIED',
  MYSQL: 'MYSQL',
  POSTGRESQL: 'POSTGRESQL',
  SQLSERVER: 'SQLSERVER',
  SALESFORCE: 'SALESFORCE',
  BIGQUERY: 'BIGQUERY',
  NETSUITE: 'NETSUITE',
  WORKDAY_RAAS: 'WORKDAY_RAAS',
  GA4_RAW_DATA: 'GA4_RAW_DATA',
  SERVICENOW: 'SERVICENOW',
  MANAGED_POSTGRESQL: 'MANAGED_POSTGRESQL',
  ORACLE: 'ORACLE',
  TERADATA: 'TERADATA',
  SHAREPOINT: 'SHAREPOINT',
  DYNAMICS365: 'DYNAMICS365',
  GOOGLE_DRIVE: 'GOOGLE_DRIVE',
  JIRA: 'JIRA',
  CONFLUENCE: 'CONFLUENCE',
  META_MARKETING: 'META_MARKETING',
  /** Google Ads advertising and reporting data, ingested through the Google Ads API. */
  GOOGLE_ADS: 'GOOGLE_ADS',
  TIKTOK_ADS: 'TIKTOK_ADS',
  ZENDESK: 'ZENDESK',
  OUTLOOK: 'OUTLOOK',
  SMARTSHEET: 'SMARTSHEET',
  RABBITMQ: 'RABBITMQ',
  ONEDRIVE: 'ONEDRIVE',
  ADOBE_ANALYTICS: 'ADOBE_ANALYTICS',
  FOREIGN_CATALOG: 'FOREIGN_CATALOG',
} as const;
export type IngestionSourceType =
  | (typeof IngestionSourceType)[keyof typeof IngestionSourceType]
  | (string & {});

/** Maturity level for EventDetails. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const MaturityLevel = {
  STABLE: 'STABLE',
  EVOLVING: 'EVOLVING',
  DEPRECATED: 'DEPRECATED',
} as const;
export type MaturityLevel =
  | (typeof MaturityLevel)[keyof typeof MaturityLevel]
  | (string & {});

/** Attachment behavior mode for Outlook ingestion */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const OutlookAttachmentMode = {
  OUTLOOK_ATTACHMENT_MODE_UNSPECIFIED: 'OUTLOOK_ATTACHMENT_MODE_UNSPECIFIED',
  /** Ingest all attachments (both inline and non-inline) */
  ALL: 'ALL',
  /** Ingest only non-inline attachments (recommended to avoid corporate signature images) */
  NON_INLINE_ONLY: 'NON_INLINE_ONLY',
  /** Ingest only inline attachments */
  INLINE_ONLY: 'INLINE_ONLY',
  /** Do not ingest any attachments */
  NONE: 'NONE',
} as const;
export type OutlookAttachmentMode =
  | (typeof OutlookAttachmentMode)[keyof typeof OutlookAttachmentMode]
  | (string & {});

/** Body format for Outlook email content */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const OutlookBodyFormat = {
  OUTLOOK_BODY_FORMAT_UNSPECIFIED: 'OUTLOOK_BODY_FORMAT_UNSPECIFIED',
  TEXT_HTML: 'TEXT_HTML',
  TEXT_PLAIN: 'TEXT_PLAIN',
} as const;
export type OutlookBodyFormat =
  | (typeof OutlookBodyFormat)[keyof typeof OutlookBodyFormat]
  | (string & {});

/** Determines how errors encountered while deserializing records are handled. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ParseMode = {
  /** Default value. Uses the service default parse mode when not explicitly set. */
  PARSE_MODE_UNSPECIFIED: 'PARSE_MODE_UNSPECIFIED',
  /** Fails the pipeline when a record cannot be deserialized. */
  FAILFAST: 'FAILFAST',
  /** Skips malformed records and continues processing remaining data. */
  PERMISSIVE: 'PERMISSIVE',
} as const;
export type ParseMode =
  | (typeof ParseMode)[keyof typeof ParseMode]
  | (string & {});

/** The health of a pipeline. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PipelineHealthStatus = {
  HEALTHY: 'HEALTHY',
  UNHEALTHY: 'UNHEALTHY',
} as const;
export type PipelineHealthStatus =
  | (typeof PipelineHealthStatus)[keyof typeof PipelineHealthStatus]
  | (string & {});

/** The set of AWS availability types supported when setting up nodes for a cluster. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PipelinesAwsAvailability = {
  /** Use spot instances. */
  SPOT: 'SPOT',
  /** Use on-demand instances. */
  ON_DEMAND: 'ON_DEMAND',
  /**
   * Preferably use spot instances, but fall back to on-demand instances if spot instances cannot
   * be acquired (e.g., if AWS spot prices are too high).
   */
  SPOT_WITH_FALLBACK: 'SPOT_WITH_FALLBACK',
} as const;
export type PipelinesAwsAvailability =
  | (typeof PipelinesAwsAvailability)[keyof typeof PipelinesAwsAvailability]
  | (string & {});

/** The set of Azure availability types supported when setting up nodes for a cluster. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PipelinesAzureAvailability = {
  /** Use spot instances. */
  SPOT_AZURE: 'SPOT_AZURE',
  /** Use on-demand instances. */
  ON_DEMAND_AZURE: 'ON_DEMAND_AZURE',
  /**
   * Preferably use spot instances, but fall back to on-demand instances if spot instances cannot
   * be acquired (e.g., if Azure is out of Quota).
   */
  SPOT_WITH_FALLBACK_AZURE: 'SPOT_WITH_FALLBACK_AZURE',
} as const;
export type PipelinesAzureAvailability =
  | (typeof PipelinesAzureAvailability)[keyof typeof PipelinesAzureAvailability]
  | (string & {});

/**
 * All EBS volume types that <Databricks> supports.
 * See https://aws.amazon.com/ebs/details/ for details.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PipelinesEbsVolumeType = {
  /** Provision extra storage using AWS gp2 EBS volumes. */
  GENERAL_PURPOSE_SSD: 'GENERAL_PURPOSE_SSD',
  /** Provision extra storage using AWS st1 volumes. */
  THROUGHPUT_OPTIMIZED_HDD: 'THROUGHPUT_OPTIMIZED_HDD',
} as const;
export type PipelinesEbsVolumeType =
  | (typeof PipelinesEbsVolumeType)[keyof typeof PipelinesEbsVolumeType]
  | (string & {});

/** The set of GCP availability types supported when setting up nodes for a cluster (configurable only for executors). */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PipelinesGcpAvailability = {
  PREEMPTIBLE_GCP: 'PREEMPTIBLE_GCP',
  ON_DEMAND_GCP: 'ON_DEMAND_GCP',
  PREEMPTIBLE_WITH_FALLBACK_GCP: 'PREEMPTIBLE_WITH_FALLBACK_GCP',
} as const;
export type PipelinesGcpAvailability =
  | (typeof PipelinesGcpAvailability)[keyof typeof PipelinesGcpAvailability]
  | (string & {});

/** Enum representing the publishing mode of a pipeline. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PublishingMode = {
  PUBLISHING_MODE_UNSPECIFIED: 'PUBLISHING_MODE_UNSPECIFIED',
  LEGACY_PUBLISHING_MODE: 'LEGACY_PUBLISHING_MODE',
  DEFAULT_PUBLISHING_MODE: 'DEFAULT_PUBLISHING_MODE',
} as const;
export type PublishingMode =
  | (typeof PublishingMode)[keyof typeof PublishingMode]
  | (string & {});

/** Action to be executed for repairing a broken destination table. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RepairAction = {
  /** Repair action unspecified. */
  REPAIR_ACTION_UNSPECIFIED: 'REPAIR_ACTION_UNSPECIFIED',
  /** Moves the CDC cursor to a new position chosen by RepositionCursorParams and resumes from there. */
  REPOSITION_CURSOR: 'REPOSITION_CURSOR',
  /**
   * Applies a complete snapshot to the destination without resetting it or moving the CDC cursor, for
   * example to fix data corruption.
   */
  RECONCILE_COMPLETE_SNAPSHOT: 'RECONCILE_COMPLETE_SNAPSHOT',
  /**
   * Like a full refresh, but without resetting the destination: applies a complete snapshot and moves the
   * CDC cursor to the position chosen by RepositionCursorParams, for example after CDC log truncation.
   */
  RECONCILE_COMPLETE_SNAPSHOT_AND_REPOSITION_CURSOR:
    'RECONCILE_COMPLETE_SNAPSHOT_AND_REPOSITION_CURSOR',
} as const;
export type RepairAction =
  | (typeof RepairAction)[keyof typeof RepairAction]
  | (string & {});

/** What triggered this update. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const UpdateCause = {
  /** Started through an API call. */
  API_CALL: 'API_CALL',
  /** Started as a retry for a failed update. */
  RETRY_ON_FAILURE: 'RETRY_ON_FAILURE',
  /** Started as a result of a service upgrade. */
  SERVICE_UPGRADE: 'SERVICE_UPGRADE',
  /** Started as a result of a schema change. */
  SCHEMA_CHANGE: 'SCHEMA_CHANGE',
  /** Started by the Jobs service. */
  JOB_TASK: 'JOB_TASK',
  /** Started by an action a user performed. */
  USER_ACTION: 'USER_ACTION',
  /** Started for infrastructure maintenance reason. */
  INFRASTRUCTURE_MAINTENANCE: 'INFRASTRUCTURE_MAINTENANCE',
} as const;
export type UpdateCause =
  | (typeof UpdateCause)[keyof typeof UpdateCause]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const UpdateMode = {
  /** default update mode, a.k.a. "triggered" mode */
  DEFAULT: 'DEFAULT',
  /**
   * continuous execution mode (regardless of whether the update was triggered
   * by a continuous job or by a legacy continuous pipeline)
   */
  CONTINUOUS: 'CONTINUOUS',
} as const;
export type UpdateMode =
  | (typeof UpdateMode)[keyof typeof UpdateMode]
  | (string & {});

/** The update state. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const UpdateState = {
  /** Update is waiting for previous update to finish. */
  QUEUED: 'QUEUED',
  /** Initial state of an update. */
  CREATED: 'CREATED',
  /** Update is waiting for clusters, jobs, or other resources. */
  WAITING_FOR_RESOURCES: 'WAITING_FOR_RESOURCES',
  /** Update is creating the dataflow graph. */
  INITIALIZING: 'INITIALIZING',
  /** Update is resetting datasets and checkpoints to the beginning. */
  RESETTING: 'RESETTING',
  /** If necessary, Update is creating tables or updating their schemas. */
  SETTING_UP_TABLES: 'SETTING_UP_TABLES',
  /** Update is currently executing queries. */
  RUNNING: 'RUNNING',
  /** Update is waiting for queries to shut down. */
  STOPPING: 'STOPPING',
  /** Update is complete and all necessary resources are cleaned up. */
  COMPLETED: 'COMPLETED',
  /** Update has run into an error that could not be recovered from. */
  FAILED: 'FAILED',
  /** Update was canceled while it was running or queued. */
  CANCELED: 'CANCELED',
} as const;
export type UpdateState =
  | (typeof UpdateState)[keyof typeof UpdateState]
  | (string & {});

/** The report's leading time dimension (aggregation grain). */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AdobeAnalyticsOptions_AdobeAnalyticsAggregationWindow = {
  ADOBE_ANALYTICS_AGGREGATION_WINDOW_UNSPECIFIED:
    'ADOBE_ANALYTICS_AGGREGATION_WINDOW_UNSPECIFIED',
  HOUR: 'HOUR',
  DAY: 'DAY',
  WEEK: 'WEEK',
  MONTH: 'MONTH',
  QUARTER: 'QUARTER',
  YEAR: 'YEAR',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AdobeAnalyticsOptions_AdobeAnalyticsAggregationWindow =
  | (typeof AdobeAnalyticsOptions_AdobeAnalyticsAggregationWindow)[keyof typeof AdobeAnalyticsOptions_AdobeAnalyticsAggregationWindow]
  | (string & {});

/** The type of a pipeline dataset. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DatasetType_DatasetType = {
  /** Not set. */
  DATASET_TYPE_UNSPECIFIED: 'DATASET_TYPE_UNSPECIFIED',
  /** Dataset is a view. */
  VIEW: 'VIEW',
  /** Deprecated: use MATERIALIZED_VIEW, STREAMING_TABLE or MANAGED_TABLE. */
  TABLE: 'TABLE',
  /** A materialized view. */
  MATERIALIZED_VIEW: 'MATERIALIZED_VIEW',
  /** A streaming table. */
  STREAMING_TABLE: 'STREAMING_TABLE',
  /**
   * The dataset type could not be determined, for example because an upstream dataset failed or
   * the dataset was not part of a selective refresh.
   */
  DATASET_TYPE_UNKNOWN: 'DATASET_TYPE_UNKNOWN',
  /**
   * Dataset is a managed Delta table (created via the
   * `CREATE TABLE ... FLOW` SQL syntax or the Python `dlt.create_table` API).
   */
  MANAGED_TABLE: 'MANAGED_TABLE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type DatasetType_DatasetType =
  | (typeof DatasetType_DatasetType)[keyof typeof DatasetType_DatasetType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const FileIngestionOptions_FileFormat = {
  FILE_FORMAT_UNSPECIFIED: 'FILE_FORMAT_UNSPECIFIED',
  BINARYFILE: 'BINARYFILE',
  JSON: 'JSON',
  CSV: 'CSV',
  XML: 'XML',
  EXCEL: 'EXCEL',
  PARQUET: 'PARQUET',
  AVRO: 'AVRO',
  ORC: 'ORC',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type FileIngestionOptions_FileFormat =
  | (typeof FileIngestionOptions_FileFormat)[keyof typeof FileIngestionOptions_FileFormat]
  | (string & {});

/** Based on https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema#how-does-auto-loader-schema-evolution-work */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const FileIngestionOptions_SchemaEvolutionMode = {
  SCHEMA_EVOLUTION_MODE_UNSPECIFIED: 'SCHEMA_EVOLUTION_MODE_UNSPECIFIED',
  ADD_NEW_COLUMNS_WITH_TYPE_WIDENING: 'ADD_NEW_COLUMNS_WITH_TYPE_WIDENING',
  ADD_NEW_COLUMNS: 'ADD_NEW_COLUMNS',
  RESCUE: 'RESCUE',
  FAIL_ON_NEW_COLUMNS: 'FAIL_ON_NEW_COLUMNS',
  NONE: 'NONE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type FileIngestionOptions_SchemaEvolutionMode =
  | (typeof FileIngestionOptions_SchemaEvolutionMode)[keyof typeof FileIngestionOptions_SchemaEvolutionMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GoogleDriveOptions_GoogleDriveEntityType = {
  GOOGLE_DRIVE_ENTITY_TYPE_UNSPECIFIED: 'GOOGLE_DRIVE_ENTITY_TYPE_UNSPECIFIED',
  FILE: 'FILE',
  FILE_METADATA: 'FILE_METADATA',
  PERMISSION: 'PERMISSION',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type GoogleDriveOptions_GoogleDriveEntityType =
  | (typeof GoogleDriveOptions_GoogleDriveEntityType)[keyof typeof GoogleDriveOptions_GoogleDriveEntityType]
  | (string & {});

/** Entity pivot to group by. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsEntityGranularity =
  {
    LINKED_IN_ADS_ENTITY_GRANULARITY_UNSPECIFIED:
      'LINKED_IN_ADS_ENTITY_GRANULARITY_UNSPECIFIED',
    CAMPAIGN: 'CAMPAIGN',
    CREATIVE: 'CREATIVE',
    CAMPAIGN_GROUP: 'CAMPAIGN_GROUP',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsEntityGranularity =

    | (typeof LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsEntityGranularity)[keyof typeof LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsEntityGranularity]
    | (string & {});

/**
 * adAnalytics finder. Determines call shape, valid pivots, and metric
 * requirements.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsFinder =
  {
    LINKED_IN_ADS_FINDER_UNSPECIFIED: 'LINKED_IN_ADS_FINDER_UNSPECIFIED',
    /** exactly 1 pivot, customer metrics ("analytics") */
    ANALYTICS: 'ANALYTICS',
    /** 1-3 pivots, customer metrics ("statistics") */
    STATISTICS: 'STATISTICS',
    /**
     * 1-2 pivots (CAMPAIGN/CAMPAIGN_GROUP only), full revenue-metric struct
     * ("attributedRevenueMetrics")
     */
    ATTRIBUTED_REVENUE_METRICS: 'ATTRIBUTED_REVENUE_METRICS',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsFinder =

    | (typeof LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsFinder)[keyof typeof LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsFinder]
    | (string & {});

/**
 * Time aggregation. Used by analytics/statistics; ignored for
 * attributedRevenueMetrics. Defaults to DAILY when unspecified.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsTimeGranularity =
  {
    LINKED_IN_ADS_TIME_GRANULARITY_UNSPECIFIED:
      'LINKED_IN_ADS_TIME_GRANULARITY_UNSPECIFIED',
    ALL: 'ALL',
    DAILY: 'DAILY',
    MONTHLY: 'MONTHLY',
    YEARLY: 'YEARLY',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsTimeGranularity =

    | (typeof LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsTimeGranularity)[keyof typeof LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsTimeGranularity]
    | (string & {});

/** The type of OneDrive entity to ingest. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const OneDriveOptions_OneDriveEntityType = {
  ONE_DRIVE_ENTITY_TYPE_UNSPECIFIED: 'ONE_DRIVE_ENTITY_TYPE_UNSPECIFIED',
  FILE: 'FILE',
  FILE_METADATA: 'FILE_METADATA',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type OneDriveOptions_OneDriveEntityType =
  | (typeof OneDriveOptions_OneDriveEntityType)[keyof typeof OneDriveOptions_OneDriveEntityType]
  | (string & {});

/** The pipeline state. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PipelineState_PipelineState = {
  /** Pipeline is being deployed and waiting for clusters, jobs, or other resources */
  DEPLOYING: 'DEPLOYING',
  /** Pipeline is deployed but waiting for streams to start and make progress */
  STARTING: 'STARTING',
  /** Pipeline is currently executing */
  RUNNING: 'RUNNING',
  /** Pipeline is waiting for streams to shut down */
  STOPPING: 'STOPPING',
  /** All clusters, jobs, and other resources associated with the pipeline have been cleaned up */
  DELETED: 'DELETED',
  /** Pipeline has run into an error, but the daemon is attempting to fix it */
  RECOVERING: 'RECOVERING',
  /** Pipeline has run into an error that could not be recovered from */
  FAILED: 'FAILED',
  /** Pipeline is currently being reset */
  RESETTING: 'RESETTING',
  /** Pipeline is stopped and is not processing data. Can be resumed by calling `run` */
  IDLE: 'IDLE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PipelineState_PipelineState =
  | (typeof PipelineState_PipelineState)[keyof typeof PipelineState_PipelineState]
  | (string & {});

/** Strategy for choosing the new CDC cursor position. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RepositionCursorParams_RepositionCursorStrategy = {
  /** Reposition cursor strategy unspecified. */
  REPOSITION_CURSOR_STRATEGY_UNSPECIFIED:
    'REPOSITION_CURSOR_STRATEGY_UNSPECIFIED',
  /** Repositions CDC to the latest available cursor. */
  LATEST_AVAILABLE: 'LATEST_AVAILABLE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type RepositionCursorParams_RepositionCursorStrategy =
  | (typeof RepositionCursorParams_RepositionCursorStrategy)[keyof typeof RepositionCursorParams_RepositionCursorStrategy]
  | (string & {});

/** The SCD type to use to ingest the table. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ScdType_ScdType = {
  SCD_TYPE_UNSPECIFIED: 'SCD_TYPE_UNSPECIFIED',
  SCD_TYPE_1: 'SCD_TYPE_1',
  SCD_TYPE_2: 'SCD_TYPE_2',
  /**
   * Source data will be appended to destination table rather than merged in
   * the absence of row key.
   */
  APPEND_ONLY: 'APPEND_ONLY',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ScdType_ScdType =
  | (typeof ScdType_ScdType)[keyof typeof ScdType_ScdType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SharepointOptions_SharepointEntityType = {
  SHAREPOINT_ENTITY_TYPE_UNSPECIFIED: 'SHAREPOINT_ENTITY_TYPE_UNSPECIFIED',
  FILE: 'FILE',
  FILE_METADATA: 'FILE_METADATA',
  PERMISSION: 'PERMISSION',
  LIST: 'LIST',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type SharepointOptions_SharepointEntityType =
  | (typeof SharepointOptions_SharepointEntityType)[keyof typeof SharepointOptions_SharepointEntityType]
  | (string & {});

/** Data level for TikTok Ads report aggregation. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TikTokAdsOptions_TikTokDataLevel = {
  TIK_TOK_DATA_LEVEL_UNSPECIFIED: 'TIK_TOK_DATA_LEVEL_UNSPECIFIED',
  AUCTION_ADVERTISER: 'AUCTION_ADVERTISER',
  AUCTION_CAMPAIGN: 'AUCTION_CAMPAIGN',
  AUCTION_ADGROUP: 'AUCTION_ADGROUP',
  AUCTION_AD: 'AUCTION_AD',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type TikTokAdsOptions_TikTokDataLevel =
  | (typeof TikTokAdsOptions_TikTokDataLevel)[keyof typeof TikTokAdsOptions_TikTokDataLevel]
  | (string & {});

/** Report type for TikTok Ads API. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TikTokAdsOptions_TikTokReportType = {
  TIK_TOK_REPORT_TYPE_UNSPECIFIED: 'TIK_TOK_REPORT_TYPE_UNSPECIFIED',
  BASIC: 'BASIC',
  AUDIENCE: 'AUDIENCE',
  PLAYABLE_AD: 'PLAYABLE_AD',
  DSA: 'DSA',
  BUSINESS_CENTER: 'BUSINESS_CENTER',
  GMV_MAX: 'GMV_MAX',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type TikTokAdsOptions_TikTokReportType =
  | (typeof TikTokAdsOptions_TikTokReportType)[keyof typeof TikTokAdsOptions_TikTokReportType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Transformer_Format = {
  FORMAT_UNSPECIFIED: 'FORMAT_UNSPECIFIED',
  STRING: 'STRING',
  JSON: 'JSON',
  AVRO: 'AVRO',
  PROTOBUF: 'PROTOBUF',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type Transformer_Format =
  | (typeof Transformer_Format)[keyof typeof Transformer_Format]
  | (string & {});

/**
 * Adobe Analytics connector options, set in each `custom_report` table object's
 * connector_options.adobe_analytics_options. aggregation_window, sync_start_date and
 * custom_report_options are read per table, not source-wide.
 */
export interface AdobeAnalyticsOptions {
  /** (Required) Aggregation window selecting the report's leading time dimension. */
  aggregationWindow?:
    | AdobeAnalyticsOptions_AdobeAnalyticsAggregationWindow
    | undefined;
  /** (Required) Start date for the initial sync in YYYY-MM-DD format. Must not be in the future. */
  syncStartDate?: string | undefined;
  /**
   * (Required) Custom report definition. Every Adobe Analytics table is a custom report built from
   * the report suites, metrics, calculated metrics, dimensions, and segments specified here.
   */
  customReportOptions?:
    | AdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptions
    | undefined;
}

/**
 * User-defined custom report for the Adobe Analytics connector. Only supported on
 * table-type objects, since a custom report requires a destination table.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptions {
  /**
   * (Required) Whether to run the report against every report suite the credential can access.
   * When false, include_specific_report_suites must be set.
   */
  includeAllReportSuites?: boolean | undefined;
  /**
   * (Optional) Report suites to fetch the report against (e.g. "myreportsuite"). Required
   * when include_all_report_suites is false.
   */
  includeSpecificReportSuites?: string[] | undefined;
  /**
   * (Optional) Metrics to fetch for the report (e.g. "metrics/occurrences"). At least one metric
   * or calculated metric is required.
   */
  metrics?: string[] | undefined;
  /** (Optional) Calculated metrics to fetch for the report (e.g. "cm<company_id>_<metric_id>"). */
  calculatedMetrics?: string[] | undefined;
  /** (Optional) Dimensions to break down the report (e.g. "variables/mobiledevicetype"). At most five. */
  dimensions?: string[] | undefined;
  /** (Optional) Segments to filter the data in the report (e.g. "s<company_id>_<segment_id>"). */
  segments?: string[] | undefined;
}

/** Top-level configuration for API Source connectors with arbitrary configuration. */
export interface ApiSourceConnectorConfig {
  /** Arbitrary key-value configuration values for the API Source connector. */
  configs?: Record<string, string> | undefined;
}

/** Options for API Source connectors with arbitrary configuration. */
export interface ApiSourceConnectorOptions {
  /** Arbitrary key-value configuration options for the API Source connector. */
  options?: Record<string, string> | undefined;
}

export interface ApplyEnvironmentRequest {
  /** The ID of the pipeline to apply the environment to. */
  pipelineId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ApplyEnvironmentResponse {}

/** Policy for auto full refresh. */
export interface AutoFullRefreshPolicy {
  /** (Required, Mutable) Whether to enable auto full refresh or not. */
  enabled?: boolean | undefined;
  /**
   * (Optional, Mutable) Specify the minimum interval in hours between the timestamp
   * at which a table was last full refreshed and the current timestamp for triggering auto full
   * If unspecified and autoFullRefresh is enabled then by default min_interval_hours is 24 hours.
   */
  minIntervalHours?: number | undefined;
}

export interface AvroTransformerOptions {
  /** Inline Avro JSON schema string. */
  schema?: string | undefined;
  /** Path to a schema file (.avsc). */
  schemaFilePath?: string | undefined;
  /**
   * (Optional) Parse mode for Avro data.
   * Valid values: FAILFAST, PERMISSIVE. Defaults to PERMISSIVE.
   */
  parseMode?: ParseMode | undefined;
  /**
   * (Optional) Schema registry to resolve the Avro schema at runtime instead of
   * providing it inline or via a file path.
   */
  schemaRegistry?: SchemaRegistryConfig | undefined;
}

export interface ClonePipelineRequest {
  /** Source pipeline to clone from */
  pipelineId?: string | undefined;
  /**
   * If present, the last-modified time of the pipeline settings before the clone.
   * If the settings were modified after that time, then the request will fail with
   * a conflict.
   */
  expectedLastModified?: bigint | undefined;
  /** If false, deployment will fail if name conflicts with that of another pipeline. */
  allowDuplicateNames?: boolean | undefined;
  /** Unique identifier for this pipeline. */
  id?: string | undefined;
  /** Friendly identifier for this pipeline. */
  name?: string | undefined;
  /** DBFS root directory for storing checkpoints and tables. */
  storage?: string | undefined;
  /** String-String configuration for this pipeline execution. */
  configuration?: Record<string, string> | undefined;
  /**
   * Cluster settings for this pipeline deployment. Applies to classic
   * (non-serverless) pipelines. Omit this field when `serverless` is `true`.
   */
  clusters?: PipelineCluster[] | undefined;
  /** Libraries or code needed by this deployment. */
  libraries?: PipelineLibrary[] | undefined;
  /** The configuration for a managed ingestion pipeline. These settings cannot be used with the 'libraries', 'schema', 'target', or 'catalog' settings. */
  ingestionDefinition?: IngestionPipelineDefinition | undefined;
  /** The definition of a gateway pipeline to support change data capture. */
  gatewayDefinition?: IngestionGatewayPipelineDefinition | undefined;
  /** Which pipeline trigger to use. Deprecated: Use `continuous` instead. */
  trigger?: PipelineTrigger | undefined;
  /** Target schema (database) to add tables in this pipeline to. Exactly one of `schema` or `target` must be specified. To publish to Unity Catalog, also specify `catalog`. This legacy field is deprecated for pipeline creation in favor of the `schema` field. */
  target?: string | undefined;
  /** The default schema (database) where tables are read from or published to. */
  schema?: string | undefined;
  /** Filters on which Pipeline packages to include in the deployed graph. */
  filters?: Filters | undefined;
  /**
   * Whether the pipeline is continuous or triggered. This replaces `trigger`.
   *
   * Deprecated: wrap the pipeline in a continuous job instead, which also lets you take advantage
   * of job-level settings such as performance mode. When the pipeline is started by a continuous
   * job, the job's setting takes precedence and this field is ignored.
   */
  continuous?: boolean | undefined;
  /**
   * Whether the pipeline is in Development mode. Defaults to false.
   *
   * Deprecated: set development mode for each update instead.
   */
  development?: boolean | undefined;
  /** Whether Photon is enabled for this pipeline. */
  photon?: boolean | undefined;
  /** Pipeline product edition: `CORE`, `PRO`, or `ADVANCED`. Serverless pipelines require `ADVANCED`. */
  edition?: string | undefined;
  /**
   * Release channel that selects the pipeline runtime version: `CURRENT` (the default) or `PREVIEW`,
   * which runs on the upcoming runtime release.
   */
  channel?: string | undefined;
  /**
   * A catalog in Unity Catalog to publish data from this pipeline to. Tables are published to the
   * schema set in `schema` (or the legacy `target`) inside this catalog, for example
   * `catalog`.`schema`.`table`; source code can also use fully qualified names to write to other
   * schemas and catalogs. If `catalog` is not specified, the pipeline uses the legacy Hive metastore.
   */
  catalog?: string | undefined;
  /** List of notification settings for this pipeline. */
  notifications?: Notifications[] | undefined;
  /**
   * Whether serverless compute is enabled for this pipeline. Serverless is the
   * recommended compute for new pipelines; set this to `true` to run the pipeline
   * on serverless. For notebook/file pipelines, omitting this field uses classic
   * compute configured through the `clusters` field. When `true`, omit `clusters`;
   * Photon is always enabled.
   */
  serverless?: boolean | undefined;
  /** Deployment type of this pipeline. */
  deployment?: PipelineDeployment | undefined;
  /** Restart window of this pipeline. */
  restartWindow?: RestartWindow | undefined;
  /**
   * ID (UUID) of the serverless budget policy applied to this pipeline. Only supported for serverless
   * pipelines.
   */
  budgetPolicyId?: string | undefined;
  /**
   * A map of tags associated with the pipeline.
   * These are forwarded to the cluster as cluster tags, and are therefore subject to the same limitations.
   * A maximum of 25 tags can be added to the pipeline.
   */
  tags?: Record<string, string> | undefined;
  /** Event log configuration for this pipeline */
  eventLog?: EventLogSpec | undefined;
  /**
   * Root path for this pipeline.
   * This is used as the root directory when editing the pipeline in the <Databricks> user interface and it is
   * added to sys.path when executing Python sources during pipeline execution.
   */
  rootPath?: string | undefined;
  /** Environment specification for this pipeline used to install dependencies. */
  environment?: PipelinesEnvironment | undefined;
  /**
   * Path of the pipeline parent folder in workspace file tree.
   *
   * If absent, the pipeline doesn't have a parent folder.
   *
   * Example: /Workspace/Projects/my_project
   */
  parentPath?: string | undefined;
  /** Usage policy of this pipeline. */
  usagePolicyId?: string | undefined;
  /**
   * Serverless compute ID specified by the user for serverless pipelines.
   * Use compute_policy_id instead. Only one of these fields may be set.
   */
  serverlessComputeId?: string | undefined;
  /** Test configuration for this pipeline. Used only by test-only updates. */
  testing?: PipelineTesting | undefined;
  /** The type of clone to perform. Currently, only deep copies are supported */
  cloneMode?: CloneMode | undefined;
}

export interface ClonePipelineResponse {
  /** The pipeline id of the cloned pipeline */
  pipelineId?: string | undefined;
}

/** Confluence specific options for ingestion */
export interface ConfluenceConnectorOptions {
  /** (Optional) Spaces to filter Confluence data on */
  includeConfluenceSpaces?: string[] | undefined;
}

export interface ConfluentSchemaRegistryOptions {
  /** Required: subject name to resolve in the registry. */
  subject?: string | undefined;
}

export interface ConnectionParameters {
  /**
   * Source catalog for initial connection.
   * This is necessary for schema exploration in some database systems like Oracle, and optional but nice-to-have
   * in some other database systems like Postgres.
   * For Oracle databases, this maps to a service name.
   */
  sourceCatalog?: string | undefined;
}

/** Wrapper message for source-specific options to support multiple connector types */
export interface ConnectorOptions {
  connectorOptions?:
    | {
        $case: 'googleAdsOptions';
        /**
         * Google Ads options for this object, such as the lookback window, sync start date and
         * custom report definition.
         */
        googleAdsOptions: GoogleAdsOptions;
      }
    | {$case: 'tiktokAdsOptions'; tiktokAdsOptions: TikTokAdsOptions}
    | {$case: 'sharepointOptions'; sharepointOptions: SharepointOptions}
    | {$case: 'gdriveOptions'; gdriveOptions: GoogleDriveOptions}
    | {$case: 'outlookOptions'; outlookOptions: OutlookOptions}
    | {$case: 'smartsheetOptions'; smartsheetOptions: SmartsheetOptions}
    | {$case: 'jiraOptions'; jiraOptions: JiraConnectorOptions}
    | {
        $case: 'confluenceOptions';
        confluenceOptions: ConfluenceConnectorOptions;
      }
    | {$case: 'metaAdsOptions'; metaAdsOptions: MetaMarketingOptions}
    | {
        $case: 'zendeskSupportOptions';
        zendeskSupportOptions: ZendeskSupportOptions;
      }
    | {$case: 'kafkaOptions'; kafkaOptions: KafkaOptions}
    | {$case: 'rabbitmqOptions'; rabbitmqOptions: RabbitmqOptions}
    | {$case: 'marketoOptions'; marketoOptions: MarketoOptions}
    | {$case: 'linkedinAdsOptions'; linkedinAdsOptions: LinkedInAdsOptions}
    | {$case: 'redditAdsOptions'; redditAdsOptions: RedditAdsOptions}
    | {
        $case: 'apiSourceConnectorOptions';
        /** Connector-specific options for API Source connectors. */
        apiSourceConnectorOptions: ApiSourceConnectorOptions;
      }
    | {$case: 'onedriveOptions'; onedriveOptions: OneDriveOptions}
    | {
        $case: 'adobeAnalyticsOptions';
        adobeAnalyticsOptions: AdobeAnalyticsOptions;
      }
    | undefined;
}

export interface CreatePipelineRequest {
  /**
   * If false, deployment will fail if name conflicts with that of another pipeline.
   *
   * Ignored when `parent_path` is set. A pipeline in a workspace folder must have a name that is
   * unique within that folder, and creation fails if the folder already contains an object with the
   * same name.
   */
  allowDuplicateNames?: boolean | undefined;
  /**
   * If true, no pipeline is created. The response contains the settings that would be applied, with
   * server defaults filled in, instead of a pipeline ID.
   */
  dryRun?: boolean | undefined;
  /**
   * The user or service principal that the pipeline runs as. If not specified, the pipeline runs as
   * the user who created the pipeline.
   */
  runAs?: PipelinesJobRunAs | undefined;
  /**
   * Key/value map of default parameters to use for pipeline execution.
   * Maximum total size: 10k characters (JSON format)
   */
  parameters?: Record<string, string> | undefined;
  /** Unique identifier for this pipeline. */
  id?: string | undefined;
  /** Friendly identifier for this pipeline. */
  name?: string | undefined;
  /** DBFS root directory for storing checkpoints and tables. */
  storage?: string | undefined;
  /** String-String configuration for this pipeline execution. */
  configuration?: Record<string, string> | undefined;
  /**
   * Cluster settings for this pipeline deployment. Applies to classic
   * (non-serverless) pipelines. Omit this field when `serverless` is `true`.
   */
  clusters?: PipelineCluster[] | undefined;
  /** Libraries or code needed by this deployment. */
  libraries?: PipelineLibrary[] | undefined;
  /** The configuration for a managed ingestion pipeline. These settings cannot be used with the 'libraries', 'schema', 'target', or 'catalog' settings. */
  ingestionDefinition?: IngestionPipelineDefinition | undefined;
  /** The definition of a gateway pipeline to support change data capture. */
  gatewayDefinition?: IngestionGatewayPipelineDefinition | undefined;
  /** Which pipeline trigger to use. Deprecated: Use `continuous` instead. */
  trigger?: PipelineTrigger | undefined;
  /** Target schema (database) to add tables in this pipeline to. Exactly one of `schema` or `target` must be specified. To publish to Unity Catalog, also specify `catalog`. This legacy field is deprecated for pipeline creation in favor of the `schema` field. */
  target?: string | undefined;
  /** The default schema (database) where tables are read from or published to. */
  schema?: string | undefined;
  /** Filters on which Pipeline packages to include in the deployed graph. */
  filters?: Filters | undefined;
  /**
   * Whether the pipeline is continuous or triggered. This replaces `trigger`.
   *
   * Deprecated: wrap the pipeline in a continuous job instead, which also lets you take advantage
   * of job-level settings such as performance mode. When the pipeline is started by a continuous
   * job, the job's setting takes precedence and this field is ignored.
   */
  continuous?: boolean | undefined;
  /**
   * Whether the pipeline is in Development mode. Defaults to false.
   *
   * Deprecated: set development mode for each update instead.
   */
  development?: boolean | undefined;
  /** Whether Photon is enabled for this pipeline. */
  photon?: boolean | undefined;
  /** Pipeline product edition: `CORE`, `PRO`, or `ADVANCED`. Serverless pipelines require `ADVANCED`. */
  edition?: string | undefined;
  /**
   * Release channel that selects the pipeline runtime version: `CURRENT` (the default) or `PREVIEW`,
   * which runs on the upcoming runtime release.
   */
  channel?: string | undefined;
  /**
   * A catalog in Unity Catalog to publish data from this pipeline to. Tables are published to the
   * schema set in `schema` (or the legacy `target`) inside this catalog, for example
   * `catalog`.`schema`.`table`; source code can also use fully qualified names to write to other
   * schemas and catalogs. If `catalog` is not specified, the pipeline uses the legacy Hive metastore.
   */
  catalog?: string | undefined;
  /** List of notification settings for this pipeline. */
  notifications?: Notifications[] | undefined;
  /**
   * Whether serverless compute is enabled for this pipeline. Serverless is the
   * recommended compute for new pipelines; set this to `true` to run the pipeline
   * on serverless. For notebook/file pipelines, omitting this field uses classic
   * compute configured through the `clusters` field. When `true`, omit `clusters`;
   * Photon is always enabled.
   */
  serverless?: boolean | undefined;
  /** Deployment type of this pipeline. */
  deployment?: PipelineDeployment | undefined;
  /** Restart window of this pipeline. */
  restartWindow?: RestartWindow | undefined;
  /**
   * ID (UUID) of the serverless budget policy applied to this pipeline. Only supported for serverless
   * pipelines.
   */
  budgetPolicyId?: string | undefined;
  /**
   * A map of tags associated with the pipeline.
   * These are forwarded to the cluster as cluster tags, and are therefore subject to the same limitations.
   * A maximum of 25 tags can be added to the pipeline.
   */
  tags?: Record<string, string> | undefined;
  /** Event log configuration for this pipeline */
  eventLog?: EventLogSpec | undefined;
  /**
   * Root path for this pipeline.
   * This is used as the root directory when editing the pipeline in the <Databricks> user interface and it is
   * added to sys.path when executing Python sources during pipeline execution.
   */
  rootPath?: string | undefined;
  /** Environment specification for this pipeline used to install dependencies. */
  environment?: PipelinesEnvironment | undefined;
  /**
   * Path of the pipeline parent folder in workspace file tree.
   *
   * If absent, the pipeline doesn't have a parent folder.
   *
   * Example: /Workspace/Projects/my_project
   */
  parentPath?: string | undefined;
  /** Usage policy of this pipeline. */
  usagePolicyId?: string | undefined;
  /**
   * Serverless compute ID specified by the user for serverless pipelines.
   * Use compute_policy_id instead. Only one of these fields may be set.
   */
  serverlessComputeId?: string | undefined;
  /** Test configuration for this pipeline. Used only by test-only updates. */
  testing?: PipelineTesting | undefined;
}

export interface CreatePipelineResponse {
  /** The unique identifier for the newly created pipeline. Only returned when dry_run is false. */
  pipelineId?: string | undefined;
  /** Only returned when dry_run is true. */
  effectiveSettings?: PipelineSpec | undefined;
}

export interface CronTrigger {
  quartzCronSchedule?: string | undefined;
  timezoneId?: string | undefined;
}

export interface DataPlaneId {
  /** The instance name of the data plane emitting an event. */
  instance?: string | undefined;
  /** A sequence number, unique and increasing within the data plane instance. */
  seqNo?: bigint | undefined;
}

/** Location of staged data storage */
export interface DataStagingOptions {
  /** (Required, Immutable) The name of the catalog for the connector's staging storage location. */
  catalogName?: string | undefined;
  /** (Required, Immutable) The name of the schema for the connector's staging storage location. */
  schemaName?: string | undefined;
  /**
   * (Optional) The Unity Catalog-compatible name for the storage location.
   * This is the volume to use for the data that is extracted by the connector.
   * Spark Declarative Pipelines system will automatically create the volume under the catalog and schema.
   * For Combined Cdc Managed Ingestion pipelines default name for the volume would be :
   * __databricks_ingestion_gateway_staging_data-$pipelineId
   */
  volumeName?: string | undefined;
}

/** A dataset defined by the pipeline. */
export interface Dataset {
  /** The type of the dataset. TABLE is deprecated and never returned. */
  datasetType?: DatasetType_DatasetType | undefined;
  /** Whether the dataset is private to the pipeline, i.e. not published to the catalog. */
  isPrivate?: boolean | undefined;
  /** The flows that write to this dataset. */
  inputFlows?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DatasetType {}

export interface DeletePipelineRequest {
  /** The ID of the pipeline to delete. */
  pipelineId?: string | undefined;
  /**
   * If true, deletion will proceed even if resource cleanup fails.
   * By default, deletion will fail if resources cleanup is required but fails.
   */
  force?: boolean | undefined;
  /**
   * If false, pipeline deletion will not cascade to its datasets (MVs, STs, Views).
   * By default, this parameter will be true and all tables will be deleted with the pipeline.
   */
  cascade?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeletePipelineResponse {}

export interface EditPipelineRequest {
  /** Unique identifier for this pipeline. */
  pipelineId?: string | undefined;
  /**
   * If false, deployment will fail if name has changed and conflicts with the name of another
   * pipeline.
   *
   * Ignored when the pipeline is in a workspace folder or the request sets `parent_path`.
   * Renaming or moving such a pipeline fails if the target folder already contains an object with
   * the same name.
   */
  allowDuplicateNames?: boolean | undefined;
  /**
   * If present, the last-modified time of the pipeline settings before the edit.
   * If the settings were modified after that time, then the request will fail with
   * a conflict.
   */
  expectedLastModified?: bigint | undefined;
  /** The user or service principal that the pipeline runs as. */
  runAs?: PipelinesJobRunAs | undefined;
  /**
   * Key/value map of default parameters to use for pipeline execution.
   * Maximum total size: 10k characters (JSON format)
   */
  parameters?: Record<string, string> | undefined;
  /** Unique identifier for this pipeline. */
  id?: string | undefined;
  /** Friendly identifier for this pipeline. */
  name?: string | undefined;
  /** DBFS root directory for storing checkpoints and tables. */
  storage?: string | undefined;
  /** String-String configuration for this pipeline execution. */
  configuration?: Record<string, string> | undefined;
  /**
   * Cluster settings for this pipeline deployment. Applies to classic
   * (non-serverless) pipelines. Omit this field when `serverless` is `true`.
   */
  clusters?: PipelineCluster[] | undefined;
  /** Libraries or code needed by this deployment. */
  libraries?: PipelineLibrary[] | undefined;
  /** The configuration for a managed ingestion pipeline. These settings cannot be used with the 'libraries', 'schema', 'target', or 'catalog' settings. */
  ingestionDefinition?: IngestionPipelineDefinition | undefined;
  /** The definition of a gateway pipeline to support change data capture. */
  gatewayDefinition?: IngestionGatewayPipelineDefinition | undefined;
  /** Which pipeline trigger to use. Deprecated: Use `continuous` instead. */
  trigger?: PipelineTrigger | undefined;
  /** Target schema (database) to add tables in this pipeline to. Exactly one of `schema` or `target` must be specified. To publish to Unity Catalog, also specify `catalog`. This legacy field is deprecated for pipeline creation in favor of the `schema` field. */
  target?: string | undefined;
  /** The default schema (database) where tables are read from or published to. */
  schema?: string | undefined;
  /** Filters on which Pipeline packages to include in the deployed graph. */
  filters?: Filters | undefined;
  /**
   * Whether the pipeline is continuous or triggered. This replaces `trigger`.
   *
   * Deprecated: wrap the pipeline in a continuous job instead, which also lets you take advantage
   * of job-level settings such as performance mode. When the pipeline is started by a continuous
   * job, the job's setting takes precedence and this field is ignored.
   */
  continuous?: boolean | undefined;
  /**
   * Whether the pipeline is in Development mode. Defaults to false.
   *
   * Deprecated: set development mode for each update instead.
   */
  development?: boolean | undefined;
  /** Whether Photon is enabled for this pipeline. */
  photon?: boolean | undefined;
  /** Pipeline product edition: `CORE`, `PRO`, or `ADVANCED`. Serverless pipelines require `ADVANCED`. */
  edition?: string | undefined;
  /**
   * Release channel that selects the pipeline runtime version: `CURRENT` (the default) or `PREVIEW`,
   * which runs on the upcoming runtime release.
   */
  channel?: string | undefined;
  /**
   * A catalog in Unity Catalog to publish data from this pipeline to. Tables are published to the
   * schema set in `schema` (or the legacy `target`) inside this catalog, for example
   * `catalog`.`schema`.`table`; source code can also use fully qualified names to write to other
   * schemas and catalogs. If `catalog` is not specified, the pipeline uses the legacy Hive metastore.
   */
  catalog?: string | undefined;
  /** List of notification settings for this pipeline. */
  notifications?: Notifications[] | undefined;
  /**
   * Whether serverless compute is enabled for this pipeline. Serverless is the
   * recommended compute for new pipelines; set this to `true` to run the pipeline
   * on serverless. For notebook/file pipelines, omitting this field uses classic
   * compute configured through the `clusters` field. When `true`, omit `clusters`;
   * Photon is always enabled.
   */
  serverless?: boolean | undefined;
  /** Deployment type of this pipeline. */
  deployment?: PipelineDeployment | undefined;
  /** Restart window of this pipeline. */
  restartWindow?: RestartWindow | undefined;
  /**
   * ID (UUID) of the serverless budget policy applied to this pipeline. Only supported for serverless
   * pipelines.
   */
  budgetPolicyId?: string | undefined;
  /**
   * A map of tags associated with the pipeline.
   * These are forwarded to the cluster as cluster tags, and are therefore subject to the same limitations.
   * A maximum of 25 tags can be added to the pipeline.
   */
  tags?: Record<string, string> | undefined;
  /** Event log configuration for this pipeline */
  eventLog?: EventLogSpec | undefined;
  /**
   * Root path for this pipeline.
   * This is used as the root directory when editing the pipeline in the <Databricks> user interface and it is
   * added to sys.path when executing Python sources during pipeline execution.
   */
  rootPath?: string | undefined;
  /** Environment specification for this pipeline used to install dependencies. */
  environment?: PipelinesEnvironment | undefined;
  /**
   * Path of the pipeline parent folder in workspace file tree.
   *
   * If absent, the pipeline doesn't have a parent folder.
   *
   * Example: /Workspace/Projects/my_project
   */
  parentPath?: string | undefined;
  /** Usage policy of this pipeline. */
  usagePolicyId?: string | undefined;
  /**
   * Serverless compute ID specified by the user for serverless pipelines.
   * Use compute_policy_id instead. Only one of these fields may be set.
   */
  serverlessComputeId?: string | undefined;
  /** Test configuration for this pipeline. Used only by test-only updates. */
  testing?: PipelineTesting | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface EditPipelineResponse {}

export interface ErrorDetail {
  /** The exception thrown for this error, with its chain of cause. */
  exceptions?: SerializedException[] | undefined;
  /** Whether this error is considered fatal, that is, unrecoverable. */
  fatal?: boolean | undefined;
}

/** Configurable event log parameters. */
export interface EventLogSpec {
  /** The name the event log is published to in UC. */
  name?: string | undefined;
  /** The UC schema the event log is published under. */
  schema?: string | undefined;
  /** The UC catalog the event log is published under. */
  catalog?: string | undefined;
}

export interface FileFilter {
  filter?:
    | {
        $case: 'pathFilter';
        /**
         * Include files with file names matching the pattern
         * Based on https://spark.apache.org/docs/latest/sql-data-sources-generic-options.html#path-glob-filter
         */
        pathFilter: string;
      }
    | {
        $case: 'modifiedBefore';
        /**
         * Include files with modification times occurring before the specified time.
         * Timestamp format: YYYY-MM-DDTHH:mm:ss (e.g. 2020-06-01T13:00:00)
         * Based on https://spark.apache.org/docs/latest/sql-data-sources-generic-options.html#modification-time-path-filters
         */
        modifiedBefore: string;
      }
    | {
        $case: 'modifiedAfter';
        /**
         * Include files with modification times occurring after the specified time.
         * Timestamp format: YYYY-MM-DDTHH:mm:ss (e.g. 2020-06-01T13:00:00)
         * Based on https://spark.apache.org/docs/latest/sql-data-sources-generic-options.html#modification-time-path-filters
         */
        modifiedAfter: string;
      }
    | undefined;
}

export interface FileIngestionOptions {
  /** required for TableSpec */
  format?: FileIngestionOptions_FileFormat | undefined;
  /** Generic options */
  fileFilters?: FileFilter[] | undefined;
  inferColumnTypes?: boolean | undefined;
  schemaEvolutionMode?: FileIngestionOptions_SchemaEvolutionMode | undefined;
  /**
   * Override inferred schema of specific columns
   * Based on https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema#override-schema-inference-with-schema-hints
   */
  schemaHints?: string | undefined;
  ignoreCorruptFiles?: boolean | undefined;
  corruptRecordColumn?: string | undefined;
  rescuedDataColumn?: string | undefined;
  singleVariantColumn?: string | undefined;
  /**
   * Column name case sensitivity
   * https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema#change-case-sensitive-behavior
   */
  readerCaseSensitive?: boolean | undefined;
  /**
   * Format-specific options
   * Based on https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/options#file-format-options
   */
  formatOptions?: Record<string, string> | undefined;
}

export interface Filters {
  /** Paths to include. */
  include?: string[] | undefined;
  /** Paths to exclude. */
  exclude?: string[] | undefined;
}

/** A flow defined by the pipeline. */
export interface Flow {
  /** The type of the flow. INCREMENTAL is deprecated and never returned. */
  flowType?: FlowType | undefined;
  /** The datasets of this pipeline this flow reads. Reads outside the pipeline are not represented. */
  inputDatasets?: string[] | undefined;
  /** The dataset this flow writes. */
  outputDataset?: string | undefined;
  /** The sink this flow writes. */
  outputSink?: string | undefined;
}

export interface GetPipelineRequest {
  /** The ID of the pipeline. */
  pipelineId?: string | undefined;
}

export interface GetPipelineResponse {
  /** The ID of the pipeline. */
  pipelineId?: string | undefined;
  /** The pipeline specification. This field is not returned when called by `ListPipelines`. */
  spec?: PipelineSpec | undefined;
  /** The pipeline state. */
  state?: PipelineState_PipelineState | undefined;
  /** An optional message detailing the cause of the pipeline state. */
  cause?: string | undefined;
  /** The ID of the cluster that the pipeline is running on. */
  clusterId?: string | undefined;
  /** A human friendly identifier for the pipeline, taken from the `spec`. */
  name?: string | undefined;
  /** The health of a pipeline. */
  health?: PipelineHealthStatus | undefined;
  /** The username of the pipeline creator. */
  creatorUserName?: string | undefined;
  /** Status of the latest updates for the pipeline. Ordered with the newest update first. */
  latestUpdates?: UpdateStateInfo[] | undefined;
  /** The last time the pipeline settings were modified or created. */
  lastModified?: bigint | undefined;
  /** Username of the user that the pipeline will run on behalf of. */
  runAsUserName?: string | undefined;
  /** Serverless budget policy ID of this pipeline. */
  effectiveBudgetPolicyId?: string | undefined;
  /** Publishing mode of the pipeline */
  effectivePublishingMode?: PublishingMode | undefined;
  /**
   * The user or service principal that the pipeline runs as, if specified in the request.
   * This field indicates the explicit configuration of `run_as` for the pipeline.
   * To find the value in all cases, explicit or implicit, use `run_as_user_name`.
   */
  runAs?: PipelinesJobRunAs | undefined;
  /**
   * Key/value map of default parameters to use for pipeline execution.
   * Maximum total size: 10k characters (JSON format)
   */
  parameters?: Record<string, string> | undefined;
  /**
   * Serverless compute ID resolved for the pipeline.
   * For the equivalent compute policy ID, use effective_compute_policy_id.
   */
  effectiveServerlessComputeId?: string | undefined;
}

export interface GetUpdateRequest {
  /** The ID of the pipeline. */
  pipelineId?: string | undefined;
  /** The ID of the update. */
  updateId?: string | undefined;
}

export interface GetUpdateResponse {
  /** The current update info. */
  update?: UpdateInfo | undefined;
}

export interface GoogleAdsConfig {
  /**
   * (Required) Manager Account ID (also called MCC Account ID) used to list and access
   * customer accounts under this manager account. This is required for fetching the list
   * of customer accounts during source selection.
   * If the same field is also set in the object-level GoogleAdsOptions (connector_options),
   * the object-level value takes precedence over this top-level config.
   */
  managerAccountId?: string | undefined;
}

/**
 * User-defined custom report for the Google Ads connector. Mirrors the
 * resource + fields + segments + metrics model that Google Ads GAQL exposes.
 * The customer account this report runs against is supplied by the source
 * schema (namespace), not by this message. The whole message is gated by
 * the parent GoogleAdsOptions.custom_report_options stage; per-field stage
 * annotations are intentionally omitted.
 * Only supported on table-type objects: a custom report requires a
 * destination table, so it cannot be specified at the schema/source level.
 */
export interface GoogleAdsCustomReportOptions {
  /**
   * (Required) Google Ads resource to query (e.g. "ad_group_ad",
   * "keyword_view", "search_term_view"). Must be a resource that has
   * metrics. Values are validated against Google Ads' field-service
   * catalog at pipeline plan time.
   */
  resource?: string | undefined;
  /**
   * (Optional) Resource fields to select, in fully-qualified GAQL form
   * (e.g. "ad_group_ad.ad.id", "ad_group_ad.status"). Multiple values are
   * joined into the GAQL SELECT clause.
   */
  resourceFields?: string[] | undefined;
  /**
   * (Optional) Segment fields to select (e.g. "segments.date",
   * "segments.device"). Must include at least one of segments.date,
   * segments.week, or segments.month — that segment is used as the
   * incremental cursor for the table.
   */
  segments?: string[] | undefined;
  /**
   * (Optional) Metric fields to select (e.g. "metrics.clicks",
   * "metrics.cost_micros"). Multiple values are joined into the GAQL
   * SELECT clause.
   */
  metrics?: string[] | undefined;
}

/**
 * Google Ads specific options for ingestion (object-level).
 * When set, these values override the corresponding fields in GoogleAdsConfig
 * (source_configurations).
 */
export interface GoogleAdsOptions {
  /**
   * (Optional at this level) Manager Account ID (also called MCC Account ID) used to list
   * and access customer accounts under this manager account.
   * Overrides GoogleAdsConfig.manager_account_id from source_configurations when set.
   */
  managerAccountId?: string | undefined;
  /**
   * (Optional) Number of days to look back for report tables to capture late-arriving data.
   * If not specified, defaults to 30 days.
   */
  lookbackWindowDays?: number | undefined;
  /**
   * (Optional) Start date for the initial sync of report tables in YYYY-MM-DD format.
   * This determines the earliest date from which to sync historical data.
   * If not specified, defaults to 2 years of historical data.
   */
  syncStartDate?: string | undefined;
  /**
   * (Optional) Custom report definition. When set, the table is treated as a
   * user-defined Google Ads custom report: the connector synthesizes a GAQL
   * query from the resource, fields, segments, and metrics specified here.
   * When unset, the table must match one of the connector's prebuilt sources.
   */
  customReportOptions?: GoogleAdsCustomReportOptions | undefined;
}

export interface GoogleDriveOptions {
  /** Google Drive URL. */
  url?: string | undefined;
  entityType?: GoogleDriveOptions_GoogleDriveEntityType | undefined;
  fileIngestionOptions?: FileIngestionOptions | undefined;
}

/** One element of a pipeline update's graph: a dataset, sink or flow. */
export interface GraphElement {
  /**
   * Always set. Fully qualified and unquoted, e.g. `main.sales.orders`, when the pipeline
   * qualifies the element. Unique among elements of the same kind.
   */
  identifier?: string | undefined;
  /**
   * Details specific to the element's kind. The set kind field is the element's kind. Later
   * versions may add kinds; clients should treat unknown kinds as unknown rather than fail.
   */
  kind?:
    | {
        $case: 'dataset';
        /** Set when the element is a dataset defined by the pipeline; see Dataset.dataset_type. */
        dataset: Dataset;
      }
    | {
        $case: 'sink';
        /**
         * Set when the element is a sink: an external destination written by the pipeline, such as a
         * Kafka topic or Delta table.
         */
        sink: Sink;
      }
    | {
        $case: 'flow';
        /**
         * Set when the element is a flow: a query that reads data and writes to one dataset or sink.
         * Every flow is returned as an element, including the flow that defines a materialized view or
         * view.
         */
        flow: Flow;
      }
    | undefined;
}

export interface IngestionGatewayPipelineDefinition {
  /** Immutable. The Unity Catalog connection that this gateway pipeline uses to communicate with the source. */
  connectionName?: string | undefined;
  /** [Deprecated, use connection_name instead] Immutable. The Unity Catalog connection that this gateway pipeline uses to communicate with the source. */
  connectionId?: string | undefined;
  /** Required, Immutable. The name of the catalog for the gateway pipeline's storage location. */
  gatewayStorageCatalog?: string | undefined;
  /** Required, Immutable. The name of the schema for the gateway pipelines's storage location. */
  gatewayStorageSchema?: string | undefined;
  /**
   * Optional. The Unity Catalog-compatible name for the gateway storage location.
   * This is the destination to use for the data that is extracted by the gateway.
   * Spark Declarative Pipelines system will automatically create the storage location under the catalog and schema.
   */
  gatewayStorageName?: string | undefined;
  /** Optional, Internal. Parameters required to establish an initial connection with the source. */
  connectionParameters?: ConnectionParameters | undefined;
}

export interface IngestionPipelineDefinition {
  /**
   * (Mutable) Identifies the data source for the Lakeflow Connect Ingestion pipeline.
   * Exactly one option must be specified, unless the objects ingest from cloud object storage
   * via `connector_options.cloud_files_options`, in which case none is specified.
   */
  source?:
    | {
        $case: 'connectionName';
        /**
         * The Unity Catalog connection that this ingestion pipeline uses to communicate with the source. This is used with
         * both connectors for applications like Salesforce, Workday, and so on, and also database connectors like Oracle,
         * (connector_type = QUERY_BASED OR connector_type = CDC).
         * If connection name corresponds to database connectors like Oracle, and connector_type is not provided then
         * connector_type defaults to QUERY_BASED. If connector_type is passed as CDC we use Combined Cdc Managed Ingestion
         * pipeline.
         * Under certain conditions, this can be replaced with ingestion_gateway_id to change the connector to Cdc Managed
         * Ingestion Pipeline with Gateway pipeline.
         */
        connectionName: string;
      }
    | {
        $case: 'ingestionGatewayId';
        /**
         * Identifier for the gateway that is used by this ingestion pipeline to communicate with the source database.
         * This is used with CDC connectors to databases like SQL Server using a gateway pipeline (connector_type = CDC).
         * Under certain conditions, this can be replaced with connection_name to change the connector to Combined Cdc
         * Managed Ingestion Pipeline.
         */
        ingestionGatewayId: string;
      }
    | {
        $case: 'ingestFromUcForeignCatalog';
        /**
         * Immutable. If set to true, the pipeline will ingest tables from the
         * UC foreign catalogs directly without the need to specify a UC connection or ingestion gateway.
         * The `source_catalog` fields in objects of IngestionConfig are interpreted as
         * the UC foreign catalogs to ingest from.
         */
        ingestFromUcForeignCatalog: boolean;
      }
    | undefined;
  /** Required. Settings specifying tables to replicate and the destination for the replicated tables. */
  objects?: IngestionPipelineDefinition_IngestionConfig[] | undefined;
  /**
   * The type of the foreign source.
   * The source type will be inferred from the source connection or ingestion gateway.
   * This field is output only and will be ignored if provided.
   */
  sourceType?: IngestionSourceType | undefined;
  /** Configuration settings to control the ingestion of tables. These settings are applied to all tables in the pipeline. */
  tableConfiguration?:
    | IngestionPipelineDefinition_TableSpecificConfig
    | undefined;
  /**
   * Netsuite only configuration. When the field is set for a netsuite connector,
   * the jar stored in the field will be validated and added to the classpath of
   * pipeline's cluster.
   */
  netsuiteJarPath?: string | undefined;
  /** Top-level source configurations */
  sourceConfigurations?: SourceConfig[] | undefined;
  /** (Optional) A window that specifies a set of time ranges for snapshot queries in CDC. */
  fullRefreshWindow?: OperationTimeWindow | undefined;
  /** (Optional) Connector Type for sources. Ex: CDC, Query Based. */
  connectorType?: ConnectorType | undefined;
  /**
   * (Optional) Location of staged data storage. This is required for migration from Cdc Managed Ingestion Pipeline
   * with Gateway pipeline to Combined Cdc Managed Ingestion Pipeline.
   * If not specified, the volume for staged data will be created in catalog and schema/target specified in the
   * top level pipeline definition.
   */
  dataStagingOptions?: DataStagingOptions | undefined;
}

/**
 * Fanout configuration for multi-table routing from streaming sources.
 * Routes each input record to a destination table based on a routing
 * key derived from the record. The key value becomes the table name
 * suffix: {destination_catalog}.{destination_schema}.{key_value}.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngestionPipelineDefinition_FanoutOptions {
  /**
   * Column path or SQL expression whose value determines the destination table.
   * Supports dotted paths (e.g. "value.event_name") and expressions
   * (e.g. "value:event_name::string").
   */
  fanoutBy?: string | undefined;
  /**
   * Optional transforms applied to each route's DataFrame before writing
   * to the destination table.
   */
  transforms?: Transformer[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngestionPipelineDefinition_IngestionConfig {
  sourceTables?:
    | {
        $case: 'schema';
        /** Select all tables from a specific source schema. */
        schema: IngestionPipelineDefinition_SchemaSpec;
      }
    | {
        $case: 'table';
        /** Select a specific source table. */
        table: IngestionPipelineDefinition_TableSpec;
      }
    | {
        $case: 'report';
        /** Select a specific source report. */
        report: IngestionPipelineDefinition_ReportSpec;
      }
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngestionPipelineDefinition_ReportSpec {
  /** Required. Report URL in the source system. */
  sourceUrl?: string | undefined;
  /** Required. Destination catalog to store table. */
  destinationCatalog?: string | undefined;
  /** Required. Destination schema to store table. */
  destinationSchema?: string | undefined;
  /** Required. Destination table name. The pipeline fails if a table with that name already exists. */
  destinationTable?: string | undefined;
  /** Configuration settings to control the ingestion of tables. These settings override the table_configuration defined in the IngestionPipelineDefinition object. */
  tableConfiguration?:
    | IngestionPipelineDefinition_TableSpecificConfig
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngestionPipelineDefinition_SchemaSpec {
  /** The source catalog name. Might be optional depending on the type of source. */
  sourceCatalog?: string | undefined;
  /**
   * Schema name in the source database. Optional: some source types (for example streaming or
   * message-bus connectors) do not use it, so it may be absent from a pipeline's definition.
   * Clients that assume it is always present should handle its absence.
   */
  sourceSchema?: string | undefined;
  /** Required. Destination catalog to store tables. */
  destinationCatalog?: string | undefined;
  /** Required. Destination schema to store tables in. Tables with the same name as the source tables are created in this destination schema. The pipeline fails if a table with the same name already exists. */
  destinationSchema?: string | undefined;
  /** Configuration settings to control the ingestion of tables. These settings are applied to all tables in this schema and override the table_configuration defined in the IngestionPipelineDefinition object. */
  tableConfiguration?:
    | IngestionPipelineDefinition_TableSpecificConfig
    | undefined;
  /** (Optional) Source Specific Connector Options */
  connectorOptions?: ConnectorOptions | undefined;
  /**
   * Fanout options for multi-table routing from streaming sources.
   * When set, records are routed to destination tables based on a
   * per-record routing key. The key value becomes the table name:
   * {destination_catalog}.{destination_schema}.{key_value}.
   */
  fanoutOptions?: IngestionPipelineDefinition_FanoutOptions | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngestionPipelineDefinition_TableSpec {
  /** Source catalog name. Might be optional depending on the type of source. */
  sourceCatalog?: string | undefined;
  /** Schema name in the source database. Might be optional depending on the type of source. */
  sourceSchema?: string | undefined;
  /**
   * Table name in the source database. Optional: some source types (for example streaming or
   * message-bus connectors) do not use it, so it may be absent from a pipeline's definition.
   * Clients that assume it is always present should handle its absence.
   */
  sourceTable?: string | undefined;
  /** Required. Destination catalog to store table. */
  destinationCatalog?: string | undefined;
  /** Required. Destination schema to store table. */
  destinationSchema?: string | undefined;
  /** Optional. Destination table name. The pipeline fails if a table with that name already exists. If not set, the source table name is used. */
  destinationTable?: string | undefined;
  /** Configuration settings to control the ingestion of tables. These settings override the table_configuration defined in the IngestionPipelineDefinition object and the SchemaSpec. */
  tableConfiguration?:
    | IngestionPipelineDefinition_TableSpecificConfig
    | undefined;
  /** (Optional) Source Specific Connector Options */
  connectorOptions?: ConnectorOptions | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngestionPipelineDefinition_TableSpecificConfig {
  scdType?: ScdType_ScdType | undefined;
  /** The primary key of the table used to apply changes. */
  primaryKeys?: string[] | undefined;
  /** The column names specifying the logical order of events in the source data. Spark Declarative Pipelines uses this sequencing to handle change events that arrive out of order. */
  sequenceBy?: string[] | undefined;
  /**
   * A list of column names to be included for the ingestion.
   * When not specified, all columns except ones in exclude_columns will be included. Future
   * columns will be automatically included.
   * When specified, all other future columns will be automatically excluded from ingestion.
   * This field in mutually exclusive with `exclude_columns`.
   */
  includeColumns?: string[] | undefined;
  /**
   * A list of column names to be excluded for the ingestion.
   * When not specified, include_columns fully controls what columns to be ingested.
   * When specified, all other columns including future ones will be automatically included for ingestion.
   * This field in mutually exclusive with `include_columns`.
   */
  excludeColumns?: string[] | undefined;
  /** If true, formula fields defined in the table are included in the ingestion. This setting is only valid for the Salesforce connector */
  salesforceIncludeFormulaFields?: boolean | undefined;
  /** (Optional) Additional custom parameters for Workday Report */
  workdayReportParameters?:
    | IngestionPipelineDefinition_WorkdayReportParameters
    | undefined;
  /**
   * (Optional, Immutable) The row filter condition to be applied to the table.
   * It must not contain the WHERE keyword, only the actual filter condition.
   * It must be in DBSQL format.
   */
  rowFilter?: string | undefined;
  queryBasedConnectorConfig?:
    | IngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfig
    | undefined;
  /**
   * (Optional, Mutable) Policy for auto full refresh, if enabled pipeline will automatically try
   * to fix issues by doing a full refresh on the table in the retry run. auto_full_refresh_policy
   * in table configuration will override the above level auto_full_refresh_policy.
   * For example,
   * {
   * "auto_full_refresh_policy": {
   * "enabled": true,
   * "min_interval_hours": 23,
   * }
   * }
   * If unspecified, auto full refresh is disabled.
   */
  autoFullRefreshPolicy?: AutoFullRefreshPolicy | undefined;
  /**
   * Table properties to set on the destination table.
   * These are key-value pairs that configure various Delta table behaviors or any user defined properties.
   * Example: {"delta.feature.variantType": "supported", "delta.enableTypeWidening": "true"}
   * Note: table_properties in table specific configuration will override the table_properties of the pipeline definition.
   */
  tableProperties?: Record<string, string> | undefined;
  /**
   * Whether to enable auto clustering on the destination table.
   * When enabled, Delta will automatically optimize the data layout
   * based on the clustering columns for improved query performance.
   * Note: enable_auto_clustering in table specific configuration will override the pipeline definition.
   * Note: we can only provide enable_auto_clustering or clustering_columns,
   * added as separate fields as we cannot have repeated field in oneof.
   */
  enableAutoClustering?: boolean | undefined;
  /**
   * List of column names to use for clustering the destination table.
   * When specified, the destination Delta table will be clustered by these columns.
   * This can improve query performance when filtering on these columns.
   * Note: clustering_columns in table specific configuration will override the pipeline definition.
   * Note: we can only provide enable_auto_clustering or clustering_columns,
   * added as separate fields as we cannot have repeated field in oneof.
   */
  clusteringColumns?: string[] | undefined;
  /**
   * (Optional) Name of the struct column added to each ingested record to hold per row source
   * metadata.
   */
  sourceMetadataColumn?: string | undefined;
}

/** Configurations that are only applicable for query-based ingestion connectors. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfig {
  /**
   * The names of the monotonically increasing columns in the source table that are used to enable
   * the table to be read and ingested incrementally through structured streaming.
   * The columns are allowed to have repeated values but have to be non-decreasing.
   * If the source data is merged into the destination (e.g., using SCD Type 1 or Type 2), these
   * columns will implicitly define the `sequence_by` behavior. You can still explicitly set
   * `sequence_by` to override this default.
   */
  cursorColumns?: string[] | undefined;
  /**
   * Specifies a SQL WHERE condition that specifies that the source row has been deleted.
   * This is sometimes referred to as "soft-deletes".
   * For example: "Operation = 'DELETE'" or "is_deleted = true".
   * This field is orthogonal to `hard_deletion_sync_interval_in_seconds`,
   * one for soft-deletes and the other for hard-deletes.
   * See also the hard_deletion_sync_min_interval_in_seconds field for
   * handling of "hard deletes" where the source rows are physically removed from the table.
   */
  deletionCondition?: string | undefined;
  /**
   * Specifies the minimum interval (in seconds) between snapshots on primary keys
   * for detecting and synchronizing hard deletions—i.e., rows that have been
   * physically removed from the source table.
   * This interval acts as a lower bound. If ingestion runs less frequently than
   * this value, hard deletion synchronization will align with the actual ingestion
   * frequency instead of happening more often.
   * If not set, hard deletion synchronization via snapshots is disabled.
   * This field is mutable and can be updated without triggering a full snapshot.
   */
  hardDeletionSyncMinIntervalInSeconds?: bigint | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngestionPipelineDefinition_WorkdayReportParameters {
  /**
   * (Optional) Marks the report as incremental.
   * This field is deprecated and should not be used. Use `parameters` instead. The incremental behavior is now
   * controlled by the `parameters` field.
   */
  incremental?: boolean | undefined;
  /**
   * (Optional) Additional custom parameters for Workday Report
   * This field is deprecated and should not be used. Use `parameters` instead.
   */
  reportParameters?:
    | IngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValue[]
    | undefined;
  /**
   * Parameters for the Workday report. Each key represents the parameter name (e.g., "start_date", "end_date"),
   * and the corresponding value is a SQL-like expression used to compute the parameter value at runtime.
   * Example:
   * {
   * "start_date": "{ coalesce(current_offset(), date(\"2025-02-01\")) }",
   * "end_date": "{ current_date() - INTERVAL 1 DAY }"
   * }
   */
  parameters?: Record<string, string> | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValue {
  /** Key for the report parameter, can be a column name or other metadata */
  key?: string | undefined;
  /**
   * Value for the report parameter.
   * Possible values it can take are these sql functions:
   * 1. coalesce(current_offset(), date("YYYY-MM-DD")) -> if current_offset() is null, then the passed date, else current_offset()
   * 2. current_date()
   * 3. date_sub(current_date(), x) -> subtract x (some non-negative integer) days from current date
   */
  value?: string | undefined;
}

/** Jira specific options for ingestion */
export interface JiraConnectorOptions {
  /** (Optional) Projects to filter Jira data on */
  includeJiraSpaces?: string[] | undefined;
}

export interface JsonTransformerOptions {
  /** Parse the entire value as a single Variant column. */
  asVariant?: boolean | undefined;
  /** Inline schema string for JSON parsing (Spark DDL format). */
  schema?: string | undefined;
  /** Path to a schema file (.ddl). */
  schemaFilePath?: string | undefined;
  /** (Optional) Schema evolution mode for schema inference. */
  schemaEvolutionMode?: FileIngestionOptions_SchemaEvolutionMode | undefined;
  /** (Optional) Schema hints as a comma-separated string of "column_name type" pairs. */
  schemaHints?: string | undefined;
}

export interface KafkaOptions {
  /**
   * Topics to subscribe to.
   * Only one of topics or topic_pattern must be specified.
   */
  topics?: string[] | undefined;
  /**
   * Java regex pattern to subscribe to matching topics.
   * Only one of topics or topic_pattern must be specified.
   */
  topicPattern?: string | undefined;
  /**
   * (Optional) Transformer for the message key.
   * If not specified, the key is left as raw bytes.
   */
  keyTransformer?: Transformer | undefined;
  /**
   * (Optional) Transformer for the message value.
   * If not specified, the value is left as raw bytes.
   */
  valueTransformer?: Transformer | undefined;
  /**
   * (Optional) Where to begin reading when no checkpoint exists.
   * Valid values: "latest" and "earliest". Defaults to "latest".
   */
  startingOffset?: string | undefined;
  /** Internal option to control the maximum number of offsets to process per trigger. */
  maxOffsetsPerTrigger?: bigint | undefined;
  /**
   * Undocumented backdoor mechanism for overriding parameters
   * to pass to the Kafka client.
   * This is not supported and may break at any time.
   */
  clientConfig?: Record<string, string> | undefined;
}

/**
 * LinkedIn Ads specific options for ingestion.
 * sync_start_date and lookback_window_days apply to both the prebuilt analytics
 * tables and custom reports. custom_report_options defines a custom (user-defined)
 * adAnalytics report and is only valid on a table object.
 */
export interface LinkedInAdsOptions {
  /**
   * (Optional) Start date for the initial sync of report tables, YYYY-MM-DD.
   * Earliest date from which to sync historical data; overrides the default
   * when set. For finder attributedRevenueMetrics, this must be between 30 and
   * 366 days before today.
   * If not specified, defaults to 1 year of history.
   */
  syncStartDate?: string | undefined;
  /**
   * (Optional) Days to look back during incremental sync for late-arriving data.
   * If not specified, defaults to 30 days.
   */
  lookbackWindowDays?: number | undefined;
  /**
   * (Optional) Custom report definition. Only valid on a table object. When set,
   * the table is synthesized from /rest/adAnalytics using the finder, pivots,
   * time granularity and metrics here. When unset, the table must match one of
   * the connector's prebuilt sources.
   */
  customReportOptions?:
    | LinkedInAdsOptions_LinkedInAdsCustomReportOptions
    | undefined;
}

/**
 * User-defined custom report for the LinkedIn Ads connector. The destination
 * table name comes from the enclosing TableSpec.destination_table, the start
 * date from the enclosing LinkedInAdsOptions.sync_start_date, and the account
 * it runs against from the source schema (namespace) -- none are repeated here.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface LinkedInAdsOptions_LinkedInAdsCustomReportOptions {
  /** (Required) adAnalytics finder. See LinkedInAdsFinder. */
  finder?:
    | LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsFinder
    | undefined;
  /** (Required) Entity pivots to group by; count/constraints depend on finder. */
  entityGranularity?:
    | LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsEntityGranularity[]
    | undefined;
  /**
   * (Optional) Time aggregation. Defaults to DAILY when unspecified. Used by
   * analytics/statistics; ignored for attributedRevenueMetrics.
   */
  timeGranularity?:
    | LinkedInAdsOptions_LinkedInAdsCustomReportOptions_LinkedInAdsTimeGranularity
    | undefined;
  /**
   * (Optional) LinkedIn metric names for the report. Open vocabulary (not an
   * enum): the valid set is large (~100) and evolves with the LinkedIn
   * adAnalytics API, so values are passed through verbatim. If empty, a
   * pivot-safe default core set is ingested: impressions, clicks,
   * costInLocalCurrency, externalWebsiteConversions (valid for every pivot).
   * Ignored for attributedRevenueMetrics (always returns the full
   * RevenueAttributionMetrics struct).
   */
  metrics?: string[] | undefined;
}

/** Request of ListGraphElements, served by the Pipelines API. */
export interface ListGraphElementsRequest {
  /** ID of the pipeline. */
  pipelineId?: string | undefined;
  /** ID of the pipeline update. The update must have completed. */
  updateId?: string | undefined;
  /**
   * Maximum number of elements to return in one page. The server picks a default when unset and
   * caps larger values.
   */
  pageSize?: number | undefined;
  /**
   * Page token from a previous response's next_page_token. pipeline_id and update_id must match
   * the request that returned the token.
   */
  pageToken?: string | undefined;
}

/** Response of ListGraphElements. */
export interface ListGraphElementsResponse {
  /**
   * The graph elements. Across the pages of one request, each element is returned exactly once.
   * An element's inputs can reference elements on any page.
   */
  graphElements?: GraphElement[] | undefined;
  /** Token to retrieve the next page of elements. Unset on the last page. */
  nextPageToken?: string | undefined;
}

/**
 * The request/response messages for the ListPipelines API. The default behavior is to return
 * the 25 newest events in timestamp descending order for the given pipeline.
 */
export interface ListPipelineEventsRequest {
  /** The pipeline to return events for. */
  pipelineId?: string | undefined;
  /**
   * Page token returned by previous call. This field is mutually
   * exclusive with all fields in this request except max_results. An error is
   * returned if any fields other than max_results are set when this field is set.
   */
  pageToken?: string | undefined;
  /**
   * Max number of entries to return in a single page. The system may return
   * fewer than max_results events in a response, even if there are more events
   * available.
   */
  maxResults?: number | undefined;
  /**
   * A string indicating a sort order by timestamp for the results, for example, ["timestamp asc"].
   * The sort order can be ascending or descending. By default, events are returned
   * in descending order by timestamp.
   */
  orderBy?: string[] | undefined;
  /**
   * Criteria to select a subset of results, expressed using a SQL-like syntax.
   * The supported filters are:
   * 1. level='INFO' (or WARN or ERROR)
   * 2. level in ('INFO', 'WARN')
   * 3. id='[event-id]'
   * 4. timestamp > 'TIMESTAMP' (or >=,<,<=,=)
   *
   * Composite expressions are supported, for example: level in ('ERROR', 'WARN')
   * AND timestamp> '2021-07-22T06:37:33.083Z'
   */
  filter?: string | undefined;
}

export interface ListPipelineEventsResponse {
  /** The list of events matching the request criteria. */
  events?: PipelineEvent[] | undefined;
  /** If present, a token to fetch the next page of events. */
  nextPageToken?: string | undefined;
  /** If present, a token to fetch the previous page of events. */
  prevPageToken?: string | undefined;
}

/**
 * The request/response messages for the ListPipelines API. The default behavior is to return
 * the 25 first pipelines in ascending order of pipeline id.
 */
export interface ListPipelinesRequest {
  /** Page token returned by previous call */
  pageToken?: string | undefined;
  /**
   * The maximum number of entries to return in a single page. The system may
   * return fewer than max_results pipelines in a response, even if there are
   * more pipelines available. This field is optional. The default value is 25.
   * The maximum value is 100. An error is returned if the value of max_results
   * is greater than 100.
   */
  maxResults?: number | undefined;
  /**
   * A list of strings specifying the order of results.
   * The supported order_by field is id. The default is id asc.
   * This field is optional.
   */
  orderBy?: string[] | undefined;
  /**
   * Select a subset of results based on the specified criteria.
   * The supported filters are:
   *
   * * `notebook='<path>'` to select pipelines that reference the provided notebook path.
   * * `name LIKE '[pattern]'` to select pipelines with a name that matches pattern.
   * Wildcards are supported, for example: `name LIKE '%shopping%'`
   *
   * Composite filters are not supported. This field is optional.
   */
  filter?: string | undefined;
}

export interface ListPipelinesResponse {
  /** The list of pipelines matching the request criteria. */
  statuses?: PipelineStateInfo[] | undefined;
  /** If present, a token to fetch the next page of pipelines. */
  nextPageToken?: string | undefined;
}

/**
 * The request/response messages for the ListUpdates API. The default behavior is to return
 * the 25 most recent updates in timestamp descending order for the given pipeline. No custom
 * sorting or filtering is supported.
 */
export interface ListUpdatesRequest {
  /** The pipeline to return updates for. */
  pipelineId?: string | undefined;
  /** Page token returned by previous call */
  pageToken?: string | undefined;
  /** Max number of entries to return in a single page. */
  maxResults?: number | undefined;
  /** If present, returns updates until and including this update_id. */
  untilUpdateId?: string | undefined;
}

export interface ListUpdatesResponse {
  /** The updates for the pipeline, ordered with the newest update first. */
  updates?: UpdateInfo[] | undefined;
  /**
   * If present, then there are more results, and this a token to be used in a subsequent request
   * to fetch the next page.
   */
  nextPageToken?: string | undefined;
  /** If present, then this token can be used in a subsequent request to fetch the previous page. */
  prevPageToken?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ManualTrigger {}

/** Marketo specific options for ingestion */
export interface MarketoOptions {
  /**
   * (Optional) Start date for the initial sync in YYYY-MM-DD format.
   * This determines the earliest date from which to sync historical data.
   * If not specified, complete history is ingested.
   */
  syncStartDate?: string | undefined;
}

/** Meta Marketing (Meta Ads) specific options for ingestion */
export interface MetaMarketingOptions {
  /**
   * (Optional, DEPRECATED — use custom_report_options.level) Granularity of data to pull
   * (account, ad, adset, campaign)
   */
  level?: string | undefined;
  /** (Optional, DEPRECATED — use custom_report_options.breakdowns) Breakdowns to configure */
  breakdowns?: string[] | undefined;
  /** (Optional, DEPRECATED — use custom_report_options.action_breakdowns) Action breakdowns */
  actionBreakdowns?: string[] | undefined;
  /**
   * (Optional, DEPRECATED — use custom_report_options.action_report_time) Timing used to report
   * action statistics (impression, conversion, mixed, or lifetime)
   */
  actionReportTime?: string | undefined;
  /**
   * (Optional) Start date in yyyy-MM-dd format (e.g. 2025-01-15). Data added
   * after this date will be ingested, shared by prebuilt and custom reports.
   */
  startDate?: string | undefined;
  /**
   * (Optional) Window in days to revisit data during sync to capture
   * updated conversion data from the API, shared by prebuilt and custom reports.
   */
  customInsightsLookbackWindow?: number | undefined;
  /**
   * (Optional, DEPRECATED — use custom_report_options.time_increment) Value in string by which to
   * aggregate statistics (can take all_days, monthly or number of days)
   */
  timeIncrement?: string | undefined;
  /**
   * (Optional, DEPRECATED — use custom_report_options.action_attribution_windows) Action attribution
   * windows for insights reporting (e.g. "28d_click", "1d_view")
   */
  actionAttributionWindows?: string[] | undefined;
  /**
   * (Optional) Per-table custom report definition. When set, defines the shape of the insights
   * call for this table (level/fields/breakdowns/action_breakdowns/etc.). Supersedes the deprecated
   * flat report-shape fields above.
   */
  customReportOptions?:
    | MetaMarketingOptions_MetaMarketingCustomReportOptions
    | undefined;
}

/**
 * Defines the shape of a single Meta Ads custom report (one /insights call shape).
 * start_date, custom_insights_lookback_window live on MetaMarketingOptions, not here.
 * Metrics are not customer-selectable; the connector returns a fixed standard metric set.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface MetaMarketingOptions_MetaMarketingCustomReportOptions {
  /** (Optional) Granularity of data to pull (account, ad, adset, campaign) */
  level?: string | undefined;
  /** (Optional) Breakdowns to configure for data aggregation */
  breakdowns?: string[] | undefined;
  /** (Optional) Action breakdowns to configure for data aggregation */
  actionBreakdowns?: string[] | undefined;
  /** (Optional) Timing used to report action statistics (impression, conversion, mixed, or lifetime) */
  actionReportTime?: string | undefined;
  /** (Optional) Value in string by which to aggregate statistics (all_days, monthly or number of days) */
  timeIncrement?: string | undefined;
  /** (Optional) Action attribution windows for insights reporting (e.g. "28d_click", "1d_view") */
  actionAttributionWindows?: string[] | undefined;
}

export interface NotebookLibrary {
  /** The absolute path of the source code. */
  path?: string | undefined;
}

export interface Notifications {
  /** A list of email addresses notified when a configured alert is triggered. */
  emailRecipients?: string[] | undefined;
  /**
   * A list of alerts that trigger the sending of notifications to the configured
   * destinations. The supported alerts are:
   *
   * * `on-update-success`: A pipeline update completes successfully.
   * * `on-update-failure`: Each time a pipeline update fails.
   * * `on-update-fatal-failure`: A pipeline update fails with a non-retryable (fatal) error.
   * * `on-flow-failure`: A single data flow fails.
   */
  alerts?: string[] | undefined;
}

export interface OneDriveOptions {
  /** Required. The OneDrive URL. */
  url?: string | undefined;
  /**
   * (Optional) The type of OneDrive entity to ingest.
   * If not specified, defaults to FILE.
   */
  entityType?: OneDriveOptions_OneDriveEntityType | undefined;
  /** (Optional) File ingestion options for processing files. */
  fileIngestionOptions?: FileIngestionOptions | undefined;
}

/** Proto representing a window */
export interface OperationTimeWindow {
  /** An integer between 0 and 23 denoting the start hour for the window in the 24-hour day. */
  startHour?: number | undefined;
  /**
   * Days of week in which the window is allowed to happen
   * If not specified all days of the week will be used.
   */
  daysOfWeek?: DayOfWeek[] | undefined;
  /**
   * Time zone id of window. See https://docs.databricks.com/sql/language-manual/sql-ref-syntax-aux-conf-mgmt-set-timezone.html for details.
   * If not specified, UTC will be used.
   */
  timeZoneId?: string | undefined;
}

export interface Origin {
  /** The cloud provider, e.g., AWS or Azure. */
  cloud?: string | undefined;
  /** The cloud region. */
  region?: string | undefined;
  /** The org id of the user. Unique within a cloud. */
  orgId?: bigint | undefined;
  /** The id of the pipeline. Globally unique. */
  pipelineId?: string | undefined;
  /** The name of the pipeline. Not unique. */
  pipelineName?: string | undefined;
  /** The id of the cluster where an execution happens. Unique within a region. */
  clusterId?: string | undefined;
  /** The id of an execution. Globally unique. */
  updateId?: string | undefined;
  /** The id of a maintenance run. Globally unique. */
  maintenanceId?: string | undefined;
  /** The id of a (delta) table. Globally unique. */
  tableId?: string | undefined;
  /** The name of a dataset. Unique within a pipeline. */
  datasetName?: string | undefined;
  /**
   * The id of the flow. Globally unique. Incremental queries will generally
   * reuse the same id while complete queries will have a new id per update.
   */
  flowId?: string | undefined;
  /** The name of the flow. Not unique. */
  flowName?: string | undefined;
  /** The id of a batch. Unique within a flow. */
  batchId?: bigint | undefined;
  /** The id of the request that caused an update. */
  requestId?: string | undefined;
  /** The Unity Catalog id of the MV or ST being updated. */
  ucResourceId?: string | undefined;
  /** The optional host name where the event was triggered */
  host?: string | undefined;
  /** Materialization name. */
  materializationName?: string | undefined;
  /** The name of the source UC connection (if known) from whose data ingestion is described by this event. */
  ingestionSourceConnectionName?: string | undefined;
  /** The name of the source catalog name (if known) from whose data ingestion is described by this event. */
  ingestionSourceCatalogName?: string | undefined;
  /** The name of the source schema name (if known) from whose data ingestion is described by this event. */
  ingestionSourceSchemaName?: string | undefined;
  /** The name of the source table name (if known) from whose data ingestion is described by this event. */
  ingestionSourceTableName?: string | undefined;
  /** An optional implementation-defined source table version of a dataset being (re)ingested. */
  ingestionSourceTableVersion?: string | undefined;
}

/** Outlook specific options for ingestion */
export interface OutlookOptions {
  /** Deprecated. Use include_folders instead. */
  folderFilter?: string[] | undefined;
  /** Deprecated. Use include_senders instead. */
  senderFilter?: string[] | undefined;
  /** Deprecated. Use include_subjects instead. */
  subjectFilter?: string[] | undefined;
  /**
   * (Optional) Start date for the initial sync in YYYY-MM-DD format.
   * Format: YYYY-MM-DD (e.g., 2024-01-01)
   * This determines the earliest date from which to sync historical data.
   * If not specified, complete history is ingested.
   */
  startDate?: string | undefined;
  /**
   * (Optional) Defines how the body_content column is populated.
   * TEXT_HTML: Preserves full formatting, links, and styling.
   * TEXT_PLAIN: Converts body to plain text. Recommended for AI/RAG pipelines to reduce token usage and noise.
   */
  bodyFormat?: OutlookBodyFormat | undefined;
  /**
   * (Optional) Controls which attachments to ingest.
   * If not specified, defaults to ALL.
   */
  attachmentMode?: OutlookAttachmentMode | undefined;
  /**
   * (Optional) List of mailboxes to sync (e.g. mailbox email addresses or identifiers).
   * If not specified, all accessible mailboxes are ingested.
   * Filter semantics: OR between different mailboxes.
   */
  includeMailboxes?: string[] | undefined;
  /**
   * (Optional) Filter mail folders to include in the sync.
   * If not specified, all folders will be synced.
   * Examples: Inbox, Sent Items, Custom_Folder
   * Filter semantics: OR between different folders.
   */
  includeFolders?: string[] | undefined;
  /**
   * (Optional) Filter emails by sender address. Uses exact email match.
   * Examples: user@vendor.com, alerts@system.io, noreply@company.com
   * If not specified, emails from all senders will be synced.
   * Filter semantics: OR between different senders.
   */
  includeSenders?: string[] | undefined;
  /**
   * (Optional) Filter emails by subject line. Values ending with "*" use prefix match (subject starts with
   * the part before "*"); otherwise substring match (subject contains the value).
   * Examples: "Invoice" (substring), "Re:*" (prefix), "Support Ticket", "URGENT*"
   * If not specified, emails with all subjects will be synced.
   * Filter semantics: OR between different subjects.
   */
  includeSubjects?: string[] | undefined;
}

export interface PathPattern {
  /** The source code to include for pipelines */
  include?: string | undefined;
}

export interface PipelineCluster {
  /** A label for the cluster specification, either `default` to configure the default cluster settings applied to both the update and maintenance clusters, `updates` to configure the update cluster, or `maintenance` to configure the maintenance cluster. This field is optional. The default value is `default`. */
  label?: string | undefined;
  /** Note: This field won't be persisted. Only API users will check this field. */
  applyPolicyDefaultValues?: boolean | undefined;
  /**
   * An object containing a set of optional, user-specified Spark configuration key-value pairs.
   * See :method:clusters/create for more details.
   */
  sparkConf?: Record<string, string> | undefined;
  /**
   * Attributes related to clusters running on Amazon Web Services.
   * If not specified at cluster creation, a set of default values will be used.
   */
  awsAttributes?: PipelinesAwsAttributes | undefined;
  /**
   * Attributes related to clusters running on Microsoft Azure.
   * If not specified at cluster creation, a set of default values will be used.
   */
  azureAttributes?: PipelinesAzureAttributes | undefined;
  /**
   * Attributes related to clusters running on Google Cloud Platform.
   * If not specified at cluster creation, a set of default values will be used.
   */
  gcpAttributes?: PipelinesGcpAttributes | undefined;
  /**
   * This field encodes, through a single value, the resources available to each of
   * the Spark nodes in this cluster. For example, the Spark nodes can be provisioned
   * and optimized for memory or compute intensive workloads. A list of available node
   * types can be retrieved by using the :method:clusters/listNodeTypes API call.
   */
  nodeTypeId?: string | undefined;
  /**
   * The node type of the Spark driver.
   * Note that this field is optional; if unset, the driver node type will be set as the same value
   * as `node_type_id` defined above.
   */
  driverNodeTypeId?: string | undefined;
  /**
   * SSH public key contents that will be added to each Spark node in this cluster. The
   * corresponding private keys can be used to login with the user name `ubuntu` on port `2200`.
   * Up to 10 keys can be specified.
   */
  sshPublicKeys?: string[] | undefined;
  /**
   * Additional tags for cluster resources. <Databricks> will tag all cluster resources (e.g., AWS
   * instances and EBS volumes) with these tags in addition to `default_tags`. Notes:
   *
   * - Currently, <Databricks> allows at most 45 custom tags
   *
   * - Clusters can only reuse cloud resources if the resources' tags are a subset of the cluster tags
   */
  customTags?: Record<string, string> | undefined;
  /**
   * The configuration for delivering spark logs to a long-term storage destination.
   * Only dbfs destinations are supported. Only one destination can be specified
   * for one cluster. If the conf is given, the logs will be delivered to the destination every
   * `5 mins`. The destination of driver logs is `$destination/$clusterId/driver`, while
   * the destination of executor logs is `$destination/$clusterId/executor`.
   */
  clusterLogConf?: PipelinesClusterLogConf | undefined;
  /**
   * An object containing a set of optional, user-specified environment variable key-value pairs.
   * Please note that key-value pair of the form (X,Y) will be exported as is (i.e.,
   * `export X='Y'`) while launching the driver and workers.
   *
   * In order to specify an additional set of `SPARK_DAEMON_JAVA_OPTS`, we recommend appending
   * them to `$SPARK_DAEMON_JAVA_OPTS` as shown in the example below. This ensures that all
   * default databricks managed environmental variables are included as well.
   *
   * Example Spark environment variables:
   * `{"SPARK_WORKER_MEMORY": "28000m", "SPARK_LOCAL_DIRS": "/local_disk0"}` or
   * `{"SPARK_DAEMON_JAVA_OPTS": "$SPARK_DAEMON_JAVA_OPTS -Dspark.shuffle.service.enabled=true"}`
   */
  sparkEnvVars?: Record<string, string> | undefined;
  /** The configuration for storing init scripts. Any number of destinations can be specified. The scripts are executed sequentially in the order provided. If `cluster_log_conf` is specified, init script logs are sent to `<destination>/<cluster-ID>/init_scripts`. */
  initScripts?: PipelinesInitScriptInfo[] | undefined;
  /** The optional ID of the instance pool to which the cluster belongs. */
  instancePoolId?: string | undefined;
  /** The ID of the cluster policy used to create the cluster if applicable. */
  policyId?: string | undefined;
  /** Whether to enable local disk encryption for the cluster. */
  enableLocalDiskEncryption?: boolean | undefined;
  /**
   * The optional ID of the instance pool for the driver of the cluster belongs.
   * The pool cluster uses the instance pool with id (instance_pool_id) if the driver pool is not
   * assigned.
   */
  driverInstancePoolId?: string | undefined;
  size?:
    | {
        $case: 'numWorkers';
        /**
         * Number of worker nodes that this cluster should have. A cluster has one Spark Driver
         * and `num_workers` Executors for a total of `num_workers` + 1 Spark nodes.
         *
         * Note: When reading the properties of a cluster, this field reflects the desired number
         * of workers rather than the actual current number of workers. For instance, if a cluster
         * is resized from 5 to 10 workers, this field will immediately be updated to reflect
         * the target size of 10 workers, whereas the workers listed in `spark_info` will gradually
         * increase from 5 to 10 as the new nodes are provisioned.
         */
        numWorkers: number;
      }
    | {
        $case: 'autoscale';
        /**
         * Parameters needed in order to automatically scale clusters up and down based on load.
         * Note: autoscaling works best with DB runtime versions 3.0 or later.
         */
        autoscale: PipelinesAutoScale;
      }
    | undefined;
}

export interface PipelineDeployment {
  /** The deployment method that manages the pipeline. */
  kind?: DeploymentKind | undefined;
  /** The path to the file containing metadata about the deployment. */
  metadataFilePath?: string | undefined;
  /**
   * ID of the deployment that manages this pipeline. Only set when `kind` is
   * `BUNDLE`. Used to look up deployment metadata from the Deployment
   * Metadata service.
   */
  deploymentId?: string | undefined;
  /**
   * ID of the version of the deployment that produced this pipeline. Only
   * set when `kind` is `BUNDLE`. Identifies a specific snapshot of the
   * deployment in the Deployment Metadata service.
   */
  versionId?: string | undefined;
}

export interface PipelineEvent {
  /** A time-based, globally unique id. */
  id?: string | undefined;
  /** A sequencing object to identify and order events. */
  sequence?: Sequencing | undefined;
  /** Describes where the event originates from. */
  origin?: Origin | undefined;
  /** The time of the event. */
  timestamp?: string | undefined;
  /** The display message associated with the event. */
  message?: string | undefined;
  /** The severity level of the event. */
  level?: EventLevel | undefined;
  /** Information about an error captured by the event. */
  error?: ErrorDetail | undefined;
  /** The event type. Should always correspond to the details */
  eventType?: string | undefined;
  /** Maturity level for event_type. */
  maturityLevel?: MaturityLevel | undefined;
  /**
   * Information about which fields were truncated from this event due to size constraints.
   * If empty or absent, no truncation occurred.
   * See https://docs.databricks.com/en/ldp/monitor-event-logs for information on
   * retrieving complete event data.
   */
  truncation?: Truncation | undefined;
}

export interface PipelineLibrary {
  lib?:
    | {
        $case: 'jar';
        /** URI of the jar to be installed. Currently only DBFS is supported. */
        jar: string;
      }
    | {
        $case: 'maven';
        /** Specification of a maven library to be installed. */
        maven: PipelinesMavenLibrary;
      }
    | {
        $case: 'whl';
        /** URI of the whl to be installed. */
        whl: string;
      }
    | {
        $case: 'notebook';
        /** The path to a notebook that defines a pipeline and is stored in the <Databricks> workspace. */
        notebook: NotebookLibrary;
      }
    | {
        $case: 'file';
        /** The path to a file that defines a pipeline and is stored in the Databricks Repos. */
        file: NotebookLibrary;
      }
    | {
        $case: 'glob';
        /**
         * The unified field to include source codes.
         * Each entry can be a notebook path, a file path, or a folder path that ends `/\**`.
         * This field cannot be used together with `notebook` or `file`.
         */
        glob: PathPattern;
      }
    | undefined;
}

export interface PipelineSpec {
  /** Unique identifier for this pipeline. */
  id?: string | undefined;
  /** Friendly identifier for this pipeline. */
  name?: string | undefined;
  /** DBFS root directory for storing checkpoints and tables. */
  storage?: string | undefined;
  /** String-String configuration for this pipeline execution. */
  configuration?: Record<string, string> | undefined;
  /**
   * Cluster settings for this pipeline deployment. Applies to classic
   * (non-serverless) pipelines. Omit this field when `serverless` is `true`.
   */
  clusters?: PipelineCluster[] | undefined;
  /** Libraries or code needed by this deployment. */
  libraries?: PipelineLibrary[] | undefined;
  /** The configuration for a managed ingestion pipeline. These settings cannot be used with the 'libraries', 'schema', 'target', or 'catalog' settings. */
  ingestionDefinition?: IngestionPipelineDefinition | undefined;
  /** The definition of a gateway pipeline to support change data capture. */
  gatewayDefinition?: IngestionGatewayPipelineDefinition | undefined;
  /** Which pipeline trigger to use. Deprecated: Use `continuous` instead. */
  trigger?: PipelineTrigger | undefined;
  /** Target schema (database) to add tables in this pipeline to. Exactly one of `schema` or `target` must be specified. To publish to Unity Catalog, also specify `catalog`. This legacy field is deprecated for pipeline creation in favor of the `schema` field. */
  target?: string | undefined;
  /** The default schema (database) where tables are read from or published to. */
  schema?: string | undefined;
  /** Filters on which Pipeline packages to include in the deployed graph. */
  filters?: Filters | undefined;
  /**
   * Whether the pipeline is continuous or triggered. This replaces `trigger`.
   *
   * Deprecated: wrap the pipeline in a continuous job instead, which also lets you take advantage
   * of job-level settings such as performance mode. When the pipeline is started by a continuous
   * job, the job's setting takes precedence and this field is ignored.
   */
  continuous?: boolean | undefined;
  /**
   * Whether the pipeline is in Development mode. Defaults to false.
   *
   * Deprecated: set development mode for each update instead.
   */
  development?: boolean | undefined;
  /** Whether Photon is enabled for this pipeline. */
  photon?: boolean | undefined;
  /** Pipeline product edition: `CORE`, `PRO`, or `ADVANCED`. Serverless pipelines require `ADVANCED`. */
  edition?: string | undefined;
  /**
   * Release channel that selects the pipeline runtime version: `CURRENT` (the default) or `PREVIEW`,
   * which runs on the upcoming runtime release.
   */
  channel?: string | undefined;
  /**
   * A catalog in Unity Catalog to publish data from this pipeline to. Tables are published to the
   * schema set in `schema` (or the legacy `target`) inside this catalog, for example
   * `catalog`.`schema`.`table`; source code can also use fully qualified names to write to other
   * schemas and catalogs. If `catalog` is not specified, the pipeline uses the legacy Hive metastore.
   */
  catalog?: string | undefined;
  /** List of notification settings for this pipeline. */
  notifications?: Notifications[] | undefined;
  /**
   * Whether serverless compute is enabled for this pipeline. Serverless is the
   * recommended compute for new pipelines; set this to `true` to run the pipeline
   * on serverless. For notebook/file pipelines, omitting this field uses classic
   * compute configured through the `clusters` field. When `true`, omit `clusters`;
   * Photon is always enabled.
   */
  serverless?: boolean | undefined;
  /** Deployment type of this pipeline. */
  deployment?: PipelineDeployment | undefined;
  /** Restart window of this pipeline. */
  restartWindow?: RestartWindow | undefined;
  /**
   * ID (UUID) of the serverless budget policy applied to this pipeline. Only supported for serverless
   * pipelines.
   */
  budgetPolicyId?: string | undefined;
  /**
   * A map of tags associated with the pipeline.
   * These are forwarded to the cluster as cluster tags, and are therefore subject to the same limitations.
   * A maximum of 25 tags can be added to the pipeline.
   */
  tags?: Record<string, string> | undefined;
  /** Event log configuration for this pipeline */
  eventLog?: EventLogSpec | undefined;
  /**
   * Root path for this pipeline.
   * This is used as the root directory when editing the pipeline in the <Databricks> user interface and it is
   * added to sys.path when executing Python sources during pipeline execution.
   */
  rootPath?: string | undefined;
  /** Environment specification for this pipeline used to install dependencies. */
  environment?: PipelinesEnvironment | undefined;
  /**
   * Path of the pipeline parent folder in workspace file tree.
   *
   * If absent, the pipeline doesn't have a parent folder.
   *
   * Example: /Workspace/Projects/my_project
   */
  parentPath?: string | undefined;
  /** Usage policy of this pipeline. */
  usagePolicyId?: string | undefined;
  /**
   * Serverless compute ID specified by the user for serverless pipelines.
   * Use compute_policy_id instead. Only one of these fields may be set.
   */
  serverlessComputeId?: string | undefined;
  /** Test configuration for this pipeline. Used only by test-only updates. */
  testing?: PipelineTesting | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface PipelineState {}

export interface PipelineStateInfo {
  /** The unique identifier of the pipeline. */
  pipelineId?: string | undefined;
  /** The current state of the pipeline. */
  state?: PipelineState_PipelineState | undefined;
  /** The unique identifier of the cluster running the pipeline. */
  clusterId?: string | undefined;
  /** The user-friendly name of the pipeline. */
  name?: string | undefined;
  /** Status of the latest updates for the pipeline. Ordered with the newest update first. */
  latestUpdates?: UpdateStateInfo[] | undefined;
  /** The username of the pipeline creator. */
  creatorUserName?: string | undefined;
  /** The username that the pipeline runs as. This is a read only value derived from the pipeline owner. */
  runAsUserName?: string | undefined;
  /** The health of a pipeline. */
  health?: PipelineHealthStatus | undefined;
}

/** The packages that a pipeline's tests need in addition to the pipeline's environment. */
export interface PipelineTestEnvironment {
  /**
   * A list of files that declare the packages the tests need, each an absolute path that starts
   * with `/Workspace/` or `/Volumes/`: a project folder, a wheel, or a requirements file after
   * `-r`, for example `-r /Workspace/Users/someone@example.com/orders/requirements-test.txt`. A
   * project folder can take `--editable` and an extra, for example
   * `--editable /Workspace/Users/someone@example.com/orders[test]`. Package names, such as
   * `faker==33.0`, URLs, and other pip options are rejected.
   */
  dependencies?: string[] | undefined;
}

/** Options for selecting the tests that a test-only update runs. */
export interface PipelineTestOptions {
  /**
   * A list of test files or folders to run, as absolute workspace paths inside the pipeline's test
   * sources. A path outside the test sources is rejected. To run one test, append `::` and the test
   * name to a file path, for example `/Workspace/orders/tests/test_orders.py::test_backfill`. When
   * empty, pytest collects tests from all declared test sources (still filtered by `pytest_args` if
   * set). The list supports at most 200 entries, each up to 4096 characters.
   */
  testSelection?: string[] | undefined;
  /**
   * A list of arguments to pass to pytest, for example `["-k", "backfill"]`. Only `-k` and `-m` are
   * accepted, each followed by its value. Other arguments are rejected.
   */
  pytestArgs?: string[] | undefined;
}

/** A workspace location that holds pipeline tests. */
export interface PipelineTestSource {
  source?:
    | {
        $case: 'glob';
        /** An absolute workspace path to a `.py` test file, or to a folder followed by `/\**`. */
        glob: PathPattern;
      }
    | undefined;
}

/** Test configuration for a pipeline. */
export interface PipelineTesting {
  /**
   * The workspace files and folders that hold the pipeline's tests. They must not overlap the
   * pipeline's `libraries`.
   */
  sources?: PipelineTestSource[] | undefined;
  /**
   * Packages that only the tests need. Test-only updates install them in addition to the
   * pipeline's `environment`. Other updates do not.
   */
  environment?: PipelineTestEnvironment | undefined;
}

export interface PipelineTrigger {
  trigger?:
    | {$case: 'manual'; manual: ManualTrigger}
    | {$case: 'cron'; cron: CronTrigger}
    | undefined;
}

export interface PipelinesAutoScale {
  /**
   * The minimum number of workers the cluster can scale down to when underutilized.
   * It is also the initial number of workers the cluster will have after creation.
   */
  minWorkers?: number | undefined;
  /** The maximum number of workers to which the cluster can scale up when overloaded. `max_workers` must be strictly greater than `min_workers`. */
  maxWorkers?: number | undefined;
  /**
   * Databricks Enhanced Autoscaling optimizes cluster utilization by automatically
   * allocating cluster resources based on workload volume, with minimal impact to
   * the data processing latency of your pipelines. Enhanced Autoscaling is available
   * for `updates` clusters only. The legacy autoscaling feature is used for `maintenance`
   * clusters.
   */
  mode?: string | undefined;
}

/** Attributes set during cluster creation which are related to Amazon Web Services. */
export interface PipelinesAwsAttributes {
  /**
   * The first ``first_on_demand`` nodes of the cluster will be placed on on-demand instances.
   * If this value is greater than 0, the cluster driver node in particular will be placed on an
   * on-demand instance. If this value is greater than or equal to the current cluster size, all
   * nodes will be placed on on-demand instances. If this value is less than the current cluster
   * size, ``first_on_demand`` nodes will be placed on on-demand instances and the remainder will
   * be placed on ``availability`` instances. Note that this value does not affect
   * cluster size and cannot currently be mutated over the lifetime of a cluster.
   */
  firstOnDemand?: number | undefined;
  /**
   * Availability type used for all subsequent nodes past the ``first_on_demand`` ones.
   * Note: If ``first_on_demand`` is zero, this availability type will be used for the entire cluster.
   */
  availability?: PipelinesAwsAvailability | undefined;
  /**
   * Identifier for the availability zone/datacenter in which the cluster resides.
   * This string will be of a form like "us-west-2a". The provided availability
   * zone must be in the same region as the <Databricks> deployment. For example, "us-west-2a"
   * is not a valid zone id if the <Databricks> deployment resides in the "us-east-1" region.
   * This is an optional field at cluster creation, and if not specified, a default zone will be used.
   * If the zone specified is "auto", will try to place cluster in a zone with high availability,
   * and will retry placement in a different AZ if there is not enough capacity.
   *
   * The list of available zones as well as the default value can be found by using the
   * `List Zones` method.
   */
  zoneId?: string | undefined;
  /**
   * Nodes for this cluster will only be placed on AWS instances with this instance profile. If
   * omitted, nodes will be placed on instances without an IAM instance profile. The instance
   * profile must have previously been added to the <Databricks> environment by an account
   * administrator.
   *
   * This feature may only be available to certain customer plans.
   */
  instanceProfileArn?: string | undefined;
  /**
   * The bid price for AWS spot instances, as a percentage of the corresponding instance type's
   * on-demand price.
   * For example, if this field is set to 50, and the cluster needs a new ``r3.xlarge`` spot
   * instance, then the bid price is half of the price of
   * on-demand ``r3.xlarge`` instances. Similarly, if this field is set to 200, the bid price is twice
   * the price of on-demand ``r3.xlarge`` instances. If not specified, the default value is 100.
   * When spot instances are requested for this cluster, only spot instances whose bid price
   * percentage matches this field will be considered.
   * Note that, for safety, we enforce this field to be no more than 10000.
   */
  spotBidPricePercent?: number | undefined;
  /** The type of EBS volumes that will be launched with this cluster. */
  ebsVolumeType?: PipelinesEbsVolumeType | undefined;
  /**
   * The number of volumes launched for each instance. Users can choose up to 10 volumes.
   * This feature is only enabled for supported node types. Legacy node types cannot specify
   * custom EBS volumes.
   * For node types with no instance store, at least one EBS volume needs to be specified;
   * otherwise, cluster creation will fail.
   *
   * These EBS volumes will be mounted at ``/ebs0``, ``/ebs1``, and etc.
   * Instance store volumes will be mounted at ``/local_disk0``, ``/local_disk1``, and etc.
   *
   * If EBS volumes are attached, <Databricks> will configure Spark to use only the EBS volumes for
   * scratch storage because heterogeneously sized scratch devices can lead to inefficient disk
   * utilization. If no EBS volumes are attached, <Databricks> will configure Spark to use instance
   * store volumes.
   *
   * Please note that if EBS volumes are specified, then the Spark configuration ``spark.local.dir``
   * will be overridden.
   */
  ebsVolumeCount?: number | undefined;
  /**
   * The size of each EBS volume (in GiB) launched for each instance. For general purpose
   * SSD, this value must be within the range 100 - 4096. For throughput optimized HDD,
   * this value must be within the range 500 - 4096.
   */
  ebsVolumeSize?: number | undefined;
  ebsVolumeIops?: number | undefined;
  ebsVolumeThroughput?: number | undefined;
}

/** Attributes set during cluster creation which are related to Azure. */
export interface PipelinesAzureAttributes {
  /**
   * The first ``first_on_demand`` nodes of the cluster will be placed on on-demand instances.
   * This value should be greater than 0, to make sure the cluster driver node is placed on an
   * on-demand instance. If this value is greater than or equal to the current cluster size, all
   * nodes will be placed on on-demand instances. If this value is less than the current cluster
   * size, ``first_on_demand`` nodes will be placed on on-demand instances and the remainder will
   * be placed on ``availability`` instances. Note that this value does not affect
   * cluster size and cannot currently be mutated over the lifetime of a cluster.
   */
  firstOnDemand?: number | undefined;
  /**
   * Availability type used for all subsequent nodes past the ``first_on_demand`` ones.
   * Note: If ``first_on_demand`` is zero (which only happens on pool clusters), this availability
   * type will be used for the entire cluster.
   */
  availability?: PipelinesAzureAvailability | undefined;
  /**
   * The max bid price to be used for Azure spot instances.
   * The Max price for the bid cannot be higher than the on-demand price of the instance.
   * If not specified, the default value is -1, which specifies that the instance cannot be evicted
   * on the basis of price, and only on the basis of availability. Further, the value should > 0 or -1.
   */
  spotBidMaxPrice?: number | undefined;
}

/** Cluster log delivery config */
export interface PipelinesClusterLogConf {
  storageInfo?:
    | {
        $case: 'dbfs';
        /**
         * destination needs to be provided. e.g.
         * ``{ "dbfs" : { "destination" : "dbfs:/home/cluster_log" } }``
         */
        dbfs: PipelinesDbfsStorageInfo;
      }
    | undefined;
}

/** A storage location in DBFS */
export interface PipelinesDbfsStorageInfo {
  /** dbfs destination, e.g. ``dbfs:/my/path`` */
  destination?: string | undefined;
}

/**
 * The environment entity used to preserve serverless environment side panel, jobs' environment for non-notebook task, and SDP's environment for classic and serverless pipelines.
 * In this minimal environment spec, only pip dependencies are supported.
 */
export interface PipelinesEnvironment {
  /**
   * List of pip dependencies, as supported by the version of pip in this environment.
   * Each dependency is a pip requirement file line https://pip.pypa.io/en/stable/reference/requirements-file-format/
   * Allowed dependency could be <requirement specifier>, <archive url/path>, <local project path>(WSFS or Volumes in <Databricks>), <vcs project url>
   */
  dependencies?: string[] | undefined;
  /**
   * The environment version of the serverless Python environment used to execute
   * customer Python code. Each environment version includes a specific Python
   * version and a curated set of pre-installed libraries with defined versions,
   * providing a stable and reproducible execution environment.
   *
   * <Databricks> supports a three-year lifecycle for each environment version.
   * For available versions and their included packages, see
   * https://docs.databricks.com/aws/en/release-notes/serverless/environment-version/
   *
   * The value should be a string representing the environment version number, for example: `"4"`.
   */
  environmentVersion?: string | undefined;
}

/** Attributes set during cluster creation which are related to Gcp. */
export interface PipelinesGcpAttributes {
  /**
   * If provided, the cluster will impersonate the google service account when accessing
   * gcloud services (like GCS). The google service account
   * must have previously been added to the <Databricks> environment by an account
   * administrator.
   */
  googleServiceAccount?: string | undefined;
  /** boot disk size in GB */
  bootDiskSize?: number | undefined;
  /**
   * This field determines whether the spark executors will be scheduled to run on preemptible
   * VMs, on-demand VMs, or preemptible VMs with a fallback to on-demand VMs if the former is unavailable.
   */
  availability?: PipelinesGcpAvailability | undefined;
  /**
   * Identifier for the availability zone in which the cluster resides.
   * This can be one of the following:
   * - "HA" => High availability, spread nodes across availability zones for a
   * <Databricks> deployment region [default].
   * - "AUTO" => <Databricks> picks an availability zone to schedule the cluster on.
   * - A GCP availability zone => Pick One of the available zones for (machine type + region) from
   * https://cloud.google.com/compute/docs/regions-zones.
   */
  zoneId?: string | undefined;
  /**
   * The number of local SSDs to attach to each worker and driver for this cluster. If left unspecified,
   * the default number of local SSDs for the node type will be used.
   *
   * NOTE: Each instance type can only support a certain number of attached local SSDs. The value
   * specified in local_ssd_count must be valid for BOTH the driver and worker instance type. See
   * GCP docs here:
   * https://cloud.google.com/compute/docs/disks#local_ssd_machine_type_restrictions
   *
   * Validation is performed at the RPC layer and the RPC will be rejected if the specified
   * local_ssd_count is invalid.
   */
  localSsdCount?: number | undefined;
}

/** Config for an individual init script */
export interface PipelinesInitScriptInfo {
  storageInfo?:
    | {
        $case: 'dbfs';
        /**
         * destination needs to be provided. e.g.
         * ``{ "dbfs" : { "destination" : "dbfs:/init-scripts/my_script.sh" } }``
         */
        dbfs: PipelinesDbfsStorageInfo;
      }
    | {
        $case: 's3';
        /**
         * destination and either region or endpoint should also be provided. e.g.
         * ``{ "s3": { "destination" : "s3://init-scripts/my_script.sh", "region" : "us-west-2" } }``
         * Cluster iam role is used to access s3, please make sure the cluster iam role in
         * ``instance_profile_arn`` has permission to write data to the s3 destination.
         */
        s3: PipelinesS3StorageInfo;
      }
    | undefined;
}

/**
 * Write-only setting, available only in Create/Update calls. Specifies the user or service principal that the pipeline runs as. If not specified, the pipeline runs as the user who created the pipeline.
 *
 * Only `user_name` or `service_principal_name` can be specified. If both are specified, an error is thrown.
 */
export interface PipelinesJobRunAs {
  identity?:
    | {
        $case: 'userName';
        /** The email of an active workspace user. Users can only set this field to their own email. */
        userName: string;
      }
    | {
        $case: 'servicePrincipalName';
        /** Application ID of an active service principal. Setting this field requires the `servicePrincipal/user` role. */
        servicePrincipalName: string;
      }
    | {
        $case: 'groupName';
        /** Group name of an account group assigned to the workspace. When set, the pipeline runs as the group and the group's permissions are used for data access. Setting this field requires being a member of the group, or having the `Assume` permission on the group. */
        groupName: string;
      }
    | undefined;
}

export interface PipelinesMavenLibrary {
  /** Gradle-style maven coordinates. For example: "org.jsoup:jsoup:1.7.2". */
  coordinates?: string | undefined;
  /**
   * Maven repo to install the Maven package from. If omitted, both Maven Central Repository
   * and Spark Packages are searched.
   */
  repo?: string | undefined;
  /**
   * List of dependencies to exclude. For example: `["slf4j:slf4j", "*:hadoop-client"]`.
   *
   * Maven dependency exclusions:
   * https://maven.apache.org/guides/introduction/introduction-to-optional-and-excludes-dependencies.html.
   */
  exclusions?: string[] | undefined;
}

/** A storage location in Amazon S3 */
export interface PipelinesS3StorageInfo {
  /**
   * S3 destination, e.g. ``s3://my-bucket/some-prefix`` Note that logs will be delivered using
   * cluster iam role, please make sure you set cluster iam role and the role has write access to the
   * destination. Please also note that you cannot use AWS keys to deliver logs.
   */
  destination?: string | undefined;
  /**
   * S3 region, e.g. ``us-west-2``. Either region or endpoint needs to be set. If both are set,
   * endpoint will be used.
   */
  region?: string | undefined;
  /**
   * S3 endpoint, e.g. ``https://s3-us-west-2.amazonaws.com``. Either region or endpoint needs to be set.
   * If both are set, endpoint will be used.
   */
  endpoint?: string | undefined;
  /** Flag to enable server side encryption, ``false`` by default. */
  enableEncryption?: boolean | undefined;
  /**
   * The encryption type, it could be ``sse-s3`` or ``sse-kms``. It will be used only when
   * encryption is enabled and the default type is ``sse-s3``.
   */
  encryptionType?: string | undefined;
  /** Kms key which will be used if encryption is enabled and encryption type is set to ``sse-kms``. */
  kmsKey?: string | undefined;
  /**
   * Set canned access control list for the logs, e.g. ``bucket-owner-full-control``.
   * If ``canned_cal`` is set, please make sure the cluster iam role has ``s3:PutObjectAcl`` permission on
   * the destination bucket and prefix. The full list of possible canned acl can be found at
   * http://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl.
   * Please also note that by default only the object owner gets full controls. If you are using cross account
   * role for writing data, you may want to set ``bucket-owner-full-control`` to make bucket owner able to
   * read the logs.
   */
  cannedAcl?: string | undefined;
}

/** PG-specific catalog-level configuration parameters */
export interface PostgresCatalogConfig {
  /** Optional. The Postgres slot configuration to use for logical replication */
  slotConfig?: PostgresSlotConfig | undefined;
}

/** PostgresSlotConfig contains the configuration for a Postgres logical replication slot */
export interface PostgresSlotConfig {
  /** The name of the logical replication slot to use for the Postgres source */
  slotName?: string | undefined;
  /** The name of the publication to use for the Postgres source */
  publicationName?: string | undefined;
}

export interface ProtobufTransformerOptions {
  /** Required: path to the .desc file (dbfs:/... or /Volumes/...). */
  descFilePath?: string | undefined;
  /** Required: fully-qualified message type name. */
  messageName?: string | undefined;
  /**
   * (Optional) Maximum expansion depth for recursive protobuf fields.
   * Spark SQL does not natively support recursive types, so recursive
   * fields are expanded up to this depth and truncated beyond it.
   * Valid values: -1 (disallow recursive fields), 0 (drop), 1-10.
   */
  recursiveFieldsMaxDepth?: number | undefined;
  /**
   * (Optional) Parse mode for Protobuf data.
   * Valid values: FAILFAST, PERMISSIVE. Defaults to PERMISSIVE.
   */
  parseMode?: ParseMode | undefined;
  /**
   * (Optional) Schema registry to resolve the Protobuf schema at runtime instead
   * of providing it via desc_file_path.
   */
  schemaRegistry?: SchemaRegistryConfig | undefined;
}

/**
 * RabbitMQ specific options for ingestion.
 * Performance tuning options (consumers_per_task, max_messages_per_fetch, etc.)
 * are intentionally not exposed in the public API. The managed connector uses
 * sensible defaults internally. These can be added later if user demand arises.
 */
export interface RabbitmqOptions {
  /** (Required) RabbitMQ queue name to consume from. */
  queue?: string | undefined;
}

/** Reddit Ads specific options for ingestion */
export interface RedditAdsOptions {
  /**
   * (Optional) Start date for the initial sync of report tables in YYYY-MM-DD format.
   * This determines the earliest date from which to sync historical data.
   * If not specified, defaults to 2 years ago.
   */
  syncStartDate?: string | undefined;
  /**
   * (Optional) Number of days to look back for report tables during incremental sync
   * to capture late-arriving conversions and attribution data.
   * If not specified, defaults to 30 days.
   */
  lookbackWindowDays?: number | undefined;
  /**
   * (Optional) Custom report definition. When set, the table is treated as a
   * user-defined Reddit Ads custom report. When unset, the table must match
   * one of the connector's prebuilt sources.
   */
  customReportOptions?:
    | RedditAdsOptions_RedditAdsCustomReportOptions
    | undefined;
}

/**
 * User-defined custom report for the Reddit Ads connector.
 * Applies only to the custom_report table — prebuilt tables ignore this.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface RedditAdsOptions_RedditAdsCustomReportOptions {
  /**
   * (Optional) Fields to include in the report (maps to the Reddit Ads API `fields` parameter).
   * Examples: IMPRESSIONS, CLICKS, SPEND, CPC, CTR.
   */
  fields?: string[] | undefined;
  /**
   * (Optional) Breakdown dimensions to group report data by.
   * Examples: CAMPAIGN_ID, DATE, COUNTRY, REGION, AD_ID.
   * Must include at least one time dimension (DATE or HOUR).
   */
  breakdowns?: string[] | undefined;
}

/**
 * A repair request where every destination table in tables_to_repair is repaired using the same action
 * defined by action and params.
 */
export interface RepairRequest {
  /**
   * List of destination tables for repair, must be non-empty. Use the "*" wildcard to repair all tables.
   * Use the same format as refresh_selection.
   */
  tablesToRepair?: string[] | undefined;
  /** Action to be executed for repairing a broken destination table. */
  action?: RepairAction | undefined;
  /** Action-specific parameters for the repair action. */
  actionSpecificParams?:
    | {
        $case: 'repositionCursorParams';
        /** Params for the REPOSITION_CURSOR or RECONCILE_COMPLETE_SNAPSHOT_AND_REPOSITION_CURSOR action. */
        repositionCursorParams: RepositionCursorParams;
      }
    | undefined;
}

/** Specifies a replace_where predicate override for a replace where flow. */
export interface ReplaceWhereOverride {
  /** Name of the flow to apply this override to. */
  flowName?: string | undefined;
  /**
   * SQL predicate string to use as replace_where condition.
   * Example: `date = '2024-10-10' AND city = 'xyz'`
   */
  predicateOverride?: string | undefined;
}

/** Params required for the REPOSITION_CURSOR and RECONCILE_COMPLETE_SNAPSHOT_AND_REPOSITION_CURSOR action. */
export interface RepositionCursorParams {
  /** Strategy for choosing new CDC cursor after reposition. */
  strategy?: RepositionCursorParams_RepositionCursorStrategy | undefined;
}

export interface RestartWindow {
  /**
   * An integer between 0 and 23 denoting the start hour for the restart window in the 24-hour day.
   * Continuous pipeline restart is triggered only within a five-hour window starting at this hour.
   */
  startHour?: number | undefined;
  /**
   * Days of week in which the restart is allowed to happen (within a five-hour window starting at start_hour).
   * If not specified all days of the week will be used.
   */
  daysOfWeek?: DayOfWeek[] | undefined;
  /**
   * Time zone id of restart window. See https://docs.databricks.com/sql/language-manual/sql-ref-syntax-aux-conf-mgmt-set-timezone.html for details.
   * If not specified, UTC will be used.
   */
  timeZoneId?: string | undefined;
}

/** Configuration for rewinding a specific dataset. */
export interface RewindDatasetSpec {
  /** The identifier of the dataset (e.g., "main.foo.tbl1"). */
  identifier?: string | undefined;
  /** Whether to cascade the rewind to dependent datasets. Must be specified. */
  cascade?: boolean | undefined;
  /** Whether to reset checkpoints for this dataset. */
  resetCheckpoints?: boolean | undefined;
}

/** Information about a rewind being requested for this pipeline or some of the datasets in it. */
export interface RewindSpec {
  /**
   * The base timestamp to rewind to. Exactly one of rewind_timestamp or rewind_point_id must be
   * specified.
   */
  rewindTimestamp?: string | undefined;
  /** If true, this is a dry run and we should emit the RewindSummary but not perform the rewind. */
  dryRun?: boolean | undefined;
  /**
   * List of datasets to rewind with specific configuration for each. When not specified,
   * all datasets will be rewound with cascade = true and reset_checkpoints = true.
   */
  datasets?: RewindDatasetSpec[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ScdType {}

export interface SchemaRegistryConfig {
  /** Required: Confluent-compatible schema registry options. */
  confluentOptions?: ConfluentSchemaRegistryOptions | undefined;
  /**
   * (Optional, Protobuf only) Selects a specific message from a schema that
   * defines multiple Protobuf messages. Simple ("Location") or fully-qualified
   * ("com.example.protos.Location"). Defaults to the first message.
   */
  protobufMessageName?: string | undefined;
  /**
   * (Optional) UC connection for registry authentication.
   * Specify if different from the top-level source connection.
   */
  connectionName?: string | undefined;
}

export interface Sequencing {
  /** the ID assigned by the data plane. */
  dataPlaneId?: DataPlaneId | undefined;
  /** A sequence number, unique and increasing per pipeline. */
  controlPlaneSeqNo?: bigint | undefined;
}

export interface SerializedException {
  /** Runtime class of the exception */
  className?: string | undefined;
  /** Exception message */
  message?: string | undefined;
  /** Stack trace consisting of a list of stack frames */
  stack?: StackFrame[] | undefined;
}

export interface SharepointOptions {
  /** Required. The SharePoint URL. */
  url?: string | undefined;
  /**
   * (Optional) The type of SharePoint entity to ingest.
   * If not specified, defaults to FILE.
   */
  entityType?: SharepointOptions_SharepointEntityType | undefined;
  /** (Optional) File ingestion options for processing files. */
  fileIngestionOptions?: FileIngestionOptions | undefined;
}

/** A sink defined by the pipeline. */
export interface Sink {
  /** The format of the sink, e.g. "delta" or "kafka". */
  format?: string | undefined;
  /** The flows that write to this sink. */
  inputFlows?: string[] | undefined;
}

/** Smartsheet specific options for ingestion */
export interface SmartsheetOptions {
  /**
   * (Optional) When true, maps each column to its Smartsheet-declared type (Text/Number/Date/
   * Checkbox/etc.). Cells that do not conform to the declared type are set to NULL.
   * When false, all columns land as STRING. Use false for sheets with irregular data or columns
   * that frequently violate their own declared type.
   * If not specified, defaults to true.
   */
  enforceSchema?: boolean | undefined;
}

/** SourceCatalogConfig contains catalog-level custom configuration parameters for each source */
export interface SourceCatalogConfig {
  /** Source catalog name */
  sourceCatalog?: string | undefined;
  /** Configuration options for the source catalog */
  options?:
    | {
        $case: 'postgres';
        /** Postgres-specific catalog-level configuration parameters */
        postgres: PostgresCatalogConfig;
      }
    | undefined;
}

export interface SourceConfig {
  /** Catalog-level source configuration parameters */
  catalog?: SourceCatalogConfig | undefined;
  /**
   * Connector-specific top-level configuration. Values here act as defaults and
   * can be overridden by the same field in the object-level connector_options.
   */
  connectorConfig?:
    | {
        $case: 'googleAdsConfig';
        /**
         * Pipeline-level Google Ads configuration, such as the manager account used to list
         * customer accounts during source selection. Object-level google_ads_options override it.
         */
        googleAdsConfig: GoogleAdsConfig;
      }
    | {
        $case: 'apiSourceConnectorConfig';
        /** Connector-specific top-level configuration for API Source connectors. */
        apiSourceConnectorConfig: ApiSourceConnectorConfig;
      }
    | undefined;
}

export interface StackFrame {
  /** Class from which the method call originated */
  declaringClass?: string | undefined;
  /** Name of the method which was called */
  methodName?: string | undefined;
  /** File where the method is defined */
  fileName?: string | undefined;
  /** Line from which the method was called */
  lineNumber?: number | undefined;
}

export interface StartUpdateRequest {
  /** The ID of the pipeline to start an update for. */
  pipelineId?: string | undefined;
  /** If true, this update will reset all tables before running. */
  fullRefresh?: boolean | undefined;
  /** What triggered this update, as recorded in the update's `cause`. Defaults to `API_CALL`. */
  cause?: UpdateCause | undefined;
  /**
   * A list of tables to update without fullRefresh. If both refresh_selection and
   * full_refresh_selection are empty, this is a full graph update. Full Refresh on a table means
   * that the states of the table will be reset before the refresh.
   */
  refreshSelection?: string[] | undefined;
  /**
   * A list of tables to update with fullRefresh. If both refresh_selection and
   * full_refresh_selection are empty, this is a full graph update. Full Refresh on a table means
   * that the states of the table will be reset before the refresh.
   */
  fullRefreshSelection?: string[] | undefined;
  /** A list of file paths that identify the tables to update. */
  refreshSelectionByPath?: string[] | undefined;
  /** A list of file paths that identify the tables to update with a full refresh. */
  fullRefreshSelectionByPath?: string[] | undefined;
  /**
   * A list of flows for which this update should reset the streaming checkpoint. This selection will not clear
   * the data in the flow's target table. Flows in this list may also appear in refresh_selection and full_refresh_selection.
   */
  resetCheckpointSelection?: string[] | undefined;
  /** If true, this update only validates the correctness of pipeline source code but does not materialize or publish any datasets. */
  validateOnly?: boolean | undefined;
  /**
   * If true, this is a test-only update: it runs the pipeline's tests and does not update the
   * pipeline's datasets. Requires a triggered pipeline with `testing.sources` declared. A failing
   * test does not stop the other tests. The update is `COMPLETED` if at least one test is collected
   * and no test fails or errors (skipped tests count as collected). Otherwise the update is
   * `FAILED`, including when no tests are collected. Cannot be combined with `full_refresh`,
   * `refresh_selection`, `full_refresh_selection`, `validate_only`, or `explore_only`. Use
   * `test_options.test_selection` to select tests rather than pipeline tables.
   */
  testOnly?: boolean | undefined;
  /**
   * Options for selecting the tests that this test-only update runs. Requires `test_only`. When
   * absent, every test in the pipeline's test sources runs.
   */
  testOptions?: PipelineTestOptions | undefined;
  /**
   * Whether the update is started in the development mode.
   * This is recommended for interactive development and testing.
   * Reuses compute for faster iteration and disables automatic retries.
   * Not recommended for production.
   */
  development?: boolean | undefined;
  /**
   * The information about the requested rewind operation.
   * If specified this is a rewind mode update.
   */
  rewindSpec?: RewindSpec | undefined;
  /** Key/value map of parameters to pass to the pipeline execution */
  parameters?: Record<string, string> | undefined;
  /**
   * A list of predicate overrides for replace_where flows in this update.
   * Only replace_where flows may be specified. Flows not listed use their original predicate.
   */
  replaceWhereOverrides?: ReplaceWhereOverride[] | undefined;
  /**
   * A list of repair requests to fix broken destination tables in a CDC managed ingestion pipeline.
   * Each request specifies a repair action and the tables it applies to.
   * When repair requests are specified, `full_refresh` must be false and `full_refresh_selection`
   * must be empty. `refresh_selection` can name tables to refresh or use `"*"` to refresh all tables.
   * Other selection fields must be empty. A table listed in both `refresh_selection` and
   * `tables_to_repair` receives the requested repair.
   */
  repairRequests?: RepairRequest[] | undefined;
}

export interface StartUpdateResponse {
  /** The ID of the update that was started. */
  updateId?: string | undefined;
}

export interface StopPipelineRequest {
  /** The ID of the pipeline to stop. */
  pipelineId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface StopPipelineResponse {}

/** TikTok Ads specific options for ingestion */
export interface TikTokAdsOptions {
  /**
   * (Optional) Number of days to look back for report tables during incremental sync
   * to capture late-arriving conversions and attribution data.
   */
  lookbackWindowDays?: number | undefined;
  /**
   * (Optional) Start date for the initial sync of report tables in YYYY-MM-DD format.
   * This determines the earliest date from which to sync historical data.
   */
  syncStartDate?: string | undefined;
  /** Deprecated. Use custom_report_options.dimensions instead. */
  dimensions?: string[] | undefined;
  /** Deprecated. Use custom_report_options.metrics instead. */
  metrics?: string[] | undefined;
  /** Deprecated. Use custom_report_options.report_type instead. */
  reportType?: TikTokAdsOptions_TikTokReportType | undefined;
  /** Deprecated. Use custom_report_options.data_level instead. */
  dataLevel?: TikTokAdsOptions_TikTokDataLevel | undefined;
  /** Deprecated. Use custom_report_options.query_lifetime instead. */
  queryLifetime?: boolean | undefined;
  /**
   * (Optional) Custom report definition. When set, the table is treated as a
   * user-defined TikTok Ads custom report: the connector synthesizes a report
   * request from the dimensions, metrics, report type, and data level specified
   * here. Supersedes the deprecated top-level dimensions/metrics/report_type/
   * data_level/query_lifetime fields above.
   */
  customReportOptions?:
    | TikTokAdsOptions_TikTokAdsCustomReportOptions
    | undefined;
}

/**
 * User-defined custom report for the TikTok Ads connector. Groups the
 * dimensions + metrics + report type + data level that define a TikTok Ads
 * custom report request.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface TikTokAdsOptions_TikTokAdsCustomReportOptions {
  /**
   * (Optional) Dimensions to include in the report (e.g. "campaign_id",
   * "adgroup_id", "ad_id", "stat_time_day", "stat_time_hour").
   */
  dimensions?: string[] | undefined;
  /**
   * (Optional) Metrics to include in the report (e.g. "spend", "impressions",
   * "clicks", "conversion", "cpc").
   */
  metrics?: string[] | undefined;
  /**
   * (Optional) Report type for the TikTok Ads API.
   * If not specified, defaults to BASIC.
   */
  reportType?: TikTokAdsOptions_TikTokReportType | undefined;
  /**
   * (Optional) Data level for the report.
   * If not specified, defaults to AUCTION_CAMPAIGN.
   */
  dataLevel?: TikTokAdsOptions_TikTokDataLevel | undefined;
  /**
   * (Optional) Whether to request lifetime metrics (all-time aggregated data).
   * When true, the report returns all-time data.
   * If not specified, defaults to false.
   */
  queryLifetime?: boolean | undefined;
}

/**
 * One step that transforms a column: either decodes data into structured data (`format`) or
 * reshapes an already-decoded column (`operation`).
 */
export interface Transformer {
  /** The format to decode the input column from. */
  format?: Transformer_Format | undefined;
  /**
   * Format-specific configuration. Only required for JSON, Avro, and Protobuf.
   * STRING format requires no additional config. Only valid with `format`.
   */
  config?:
    | {$case: 'jsonOptions'; jsonOptions: JsonTransformerOptions}
    | {$case: 'avroOptions'; avroOptions: AvroTransformerOptions}
    | {$case: 'protobufOptions'; protobufOptions: ProtobufTransformerOptions}
    | undefined;
  /**
   * Optional input column to transform. When set, the transformer reads
   * from this column instead of the default source column.
   */
  inputColumn?: string | undefined;
  /**
   * Optional output column name. When set, the transformed result is
   * written to this column instead of replacing the input column.
   */
  outputColumn?: string | undefined;
}

/** Information about truncations applied to this event. */
export interface Truncation {
  /**
   * List of fields that were truncated from this event. If empty or absent,
   * no truncation occurred.
   */
  truncatedFields?: Truncation_TruncationDetail[] | undefined;
}

/** Details about a specific field that was truncated. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Truncation_TruncationDetail {
  /**
   * The name of the truncated field (e.g., "error").
   * Corresponds to field names in PipelineEvent.
   */
  fieldName?: string | undefined;
}

export interface UpdateInfo {
  /** The ID of the pipeline. */
  pipelineId?: string | undefined;
  /** The ID of this update. */
  updateId?: string | undefined;
  /**
   * The pipeline configuration with system defaults applied where unspecified by the user.
   * Not returned by ListUpdates.
   */
  config?: PipelineSpec | undefined;
  /** What triggered this update. */
  cause?: UpdateCause | undefined;
  /** The update state. */
  state?: UpdateState | undefined;
  /** The ID of the cluster that the update is running on. */
  clusterId?: string | undefined;
  /** The time when this update was created. */
  creationTime?: bigint | undefined;
  /** If true, this update will reset all tables before running. */
  fullRefresh?: boolean | undefined;
  /**
   * A list of tables to update without fullRefresh. If both refresh_selection and
   * full_refresh_selection are empty, this is a full graph update. Full Refresh on a table means
   * that the states of the table will be reset before the refresh.
   */
  refreshSelection?: string[] | undefined;
  /**
   * A list of tables to update with fullRefresh. If both refresh_selection and
   * full_refresh_selection are empty, this is a full graph update. Full Refresh on a table means
   * that the states of the table will be reset before the refresh.
   */
  fullRefreshSelection?: string[] | undefined;
  /** A list of file paths that identify the tables to update. */
  refreshSelectionByPath?: string[] | undefined;
  /** A list of file paths that identify the tables to update with a full refresh. */
  fullRefreshSelectionByPath?: string[] | undefined;
  /** If true, this update only validates the correctness of pipeline source code but does not materialize or publish any datasets. */
  validateOnly?: boolean | undefined;
  /**
   * Indicates whether the update is either part of a continuous job run, or running in legacy continuous pipeline mode.
   * Returned only for GetUpdate; not populated in ListUpdates responses.
   */
  mode?: UpdateMode | undefined;
  /** Key/value map of parameters used to initiate the update */
  parameters?: Record<string, string> | undefined;
  /** If true, this update is a test-only update. False or absent for other updates. */
  testOnly?: boolean | undefined;
}

export interface UpdateStateInfo {
  /** The ID of the update. */
  updateId?: string | undefined;
  /** The state of the update. */
  state?: UpdateState | undefined;
  /** The time when the update was created, in ISO 8601 format. */
  creationTime?: string | undefined;
}

/** Zendesk Support specific options for ingestion */
export interface ZendeskSupportOptions {
  /**
   * (Optional) Start date in YYYY-MM-DD format for the initial sync.
   * This determines the earliest date from which to sync historical data.
   */
  startDate?: string | undefined;
}

export const unmarshalAdobeAnalyticsOptionsSchema: z.ZodType<AdobeAnalyticsOptions> =
  z
    .object({
      aggregation_window: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sync_start_date: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_report_options: z
        .lazy(
          () =>
            unmarshalAdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptionsSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      aggregationWindow: d.aggregation_window,
      syncStartDate: d.sync_start_date,
      customReportOptions: d.custom_report_options,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptionsSchema: z.ZodType<AdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptions> =
  z
    .object({
      include_all_report_suites: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      include_specific_report_suites: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      metrics: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      calculated_metrics: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      dimensions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      segments: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      includeAllReportSuites: d.include_all_report_suites,
      includeSpecificReportSuites: d.include_specific_report_suites,
      metrics: d.metrics,
      calculatedMetrics: d.calculated_metrics,
      dimensions: d.dimensions,
      segments: d.segments,
    }));

export const unmarshalApiSourceConnectorConfigSchema: z.ZodType<ApiSourceConnectorConfig> =
  z
    .object({
      configs: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      configs: d.configs,
    }));

export const unmarshalApiSourceConnectorOptionsSchema: z.ZodType<ApiSourceConnectorOptions> =
  z
    .object({
      options: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      options: d.options,
    }));

export const unmarshalApplyEnvironmentRequestSchema: z.ZodType<ApplyEnvironmentRequest> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
    }));

export const unmarshalApplyEnvironmentResponseSchema: z.ZodType<ApplyEnvironmentResponse> =
  z.object({});

export const unmarshalAutoFullRefreshPolicySchema: z.ZodType<AutoFullRefreshPolicy> =
  z
    .object({
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      min_interval_hours: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      enabled: d.enabled,
      minIntervalHours: d.min_interval_hours,
    }));

export const unmarshalAvroTransformerOptionsSchema: z.ZodType<AvroTransformerOptions> =
  z
    .object({
      schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_file_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parse_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_registry: z
        .lazy(() => unmarshalSchemaRegistryConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      schema: d.schema,
      schemaFilePath: d.schema_file_path,
      parseMode: d.parse_mode,
      schemaRegistry: d.schema_registry,
    }));

export const unmarshalClonePipelineRequestSchema: z.ZodType<ClonePipelineRequest> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      expected_last_modified: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      allow_duplicate_names: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      configuration: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      clusters: z
        .array(z.lazy(() => unmarshalPipelineClusterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      libraries: z
        .array(z.lazy(() => unmarshalPipelineLibrarySchema))
        .nullish()
        .transform(v => v ?? undefined),
      ingestion_definition: z
        .lazy(() => unmarshalIngestionPipelineDefinitionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gateway_definition: z
        .lazy(() => unmarshalIngestionGatewayPipelineDefinitionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      trigger: z
        .lazy(() => unmarshalPipelineTriggerSchema)
        .nullish()
        .transform(v => v ?? undefined),
      target: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      filters: z
        .lazy(() => unmarshalFiltersSchema)
        .nullish()
        .transform(v => v ?? undefined),
      continuous: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      development: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      photon: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      edition: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      channel: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      notifications: z
        .array(z.lazy(() => unmarshalNotificationsSchema))
        .nullish()
        .transform(v => v ?? undefined),
      serverless: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      deployment: z
        .lazy(() => unmarshalPipelineDeploymentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      restart_window: z
        .lazy(() => unmarshalRestartWindowSchema)
        .nullish()
        .transform(v => v ?? undefined),
      budget_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      event_log: z
        .lazy(() => unmarshalEventLogSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      root_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      environment: z
        .lazy(() => unmarshalPipelinesEnvironmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      parent_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      usage_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      serverless_compute_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      testing: z
        .lazy(() => unmarshalPipelineTestingSchema)
        .nullish()
        .transform(v => v ?? undefined),
      clone_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
      expectedLastModified: d.expected_last_modified,
      allowDuplicateNames: d.allow_duplicate_names,
      id: d.id,
      name: d.name,
      storage: d.storage,
      configuration: d.configuration,
      clusters: d.clusters,
      libraries: d.libraries,
      ingestionDefinition: d.ingestion_definition,
      gatewayDefinition: d.gateway_definition,
      trigger: d.trigger,
      target: d.target,
      schema: d.schema,
      filters: d.filters,
      continuous: d.continuous,
      development: d.development,
      photon: d.photon,
      edition: d.edition,
      channel: d.channel,
      catalog: d.catalog,
      notifications: d.notifications,
      serverless: d.serverless,
      deployment: d.deployment,
      restartWindow: d.restart_window,
      budgetPolicyId: d.budget_policy_id,
      tags: d.tags,
      eventLog: d.event_log,
      rootPath: d.root_path,
      environment: d.environment,
      parentPath: d.parent_path,
      usagePolicyId: d.usage_policy_id,
      serverlessComputeId: d.serverless_compute_id,
      testing: d.testing,
      cloneMode: d.clone_mode,
    }));

export const unmarshalClonePipelineResponseSchema: z.ZodType<ClonePipelineResponse> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
    }));

export const unmarshalConfluenceConnectorOptionsSchema: z.ZodType<ConfluenceConnectorOptions> =
  z
    .object({
      include_confluence_spaces: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      includeConfluenceSpaces: d.include_confluence_spaces,
    }));

export const unmarshalConfluentSchemaRegistryOptionsSchema: z.ZodType<ConfluentSchemaRegistryOptions> =
  z
    .object({
      subject: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      subject: d.subject,
    }));

export const unmarshalConnectionParametersSchema: z.ZodType<ConnectionParameters> =
  z
    .object({
      source_catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sourceCatalog: d.source_catalog,
    }));

export const unmarshalConnectorOptionsSchema: z.ZodType<ConnectorOptions> = z
  .object({
    google_ads_options: z
      .lazy(() => unmarshalGoogleAdsOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    tiktok_ads_options: z
      .lazy(() => unmarshalTikTokAdsOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sharepoint_options: z
      .lazy(() => unmarshalSharepointOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    gdrive_options: z
      .lazy(() => unmarshalGoogleDriveOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    outlook_options: z
      .lazy(() => unmarshalOutlookOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    smartsheet_options: z
      .lazy(() => unmarshalSmartsheetOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    jira_options: z
      .lazy(() => unmarshalJiraConnectorOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    confluence_options: z
      .lazy(() => unmarshalConfluenceConnectorOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    meta_ads_options: z
      .lazy(() => unmarshalMetaMarketingOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    zendesk_support_options: z
      .lazy(() => unmarshalZendeskSupportOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    kafka_options: z
      .lazy(() => unmarshalKafkaOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    rabbitmq_options: z
      .lazy(() => unmarshalRabbitmqOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    marketo_options: z
      .lazy(() => unmarshalMarketoOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    linkedin_ads_options: z
      .lazy(() => unmarshalLinkedInAdsOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    reddit_ads_options: z
      .lazy(() => unmarshalRedditAdsOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    api_source_connector_options: z
      .lazy(() => unmarshalApiSourceConnectorOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    onedrive_options: z
      .lazy(() => unmarshalOneDriveOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    adobe_analytics_options: z
      .lazy(() => unmarshalAdobeAnalyticsOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.google_ads_options,
        d.tiktok_ads_options,
        d.sharepoint_options,
        d.gdrive_options,
        d.outlook_options,
        d.smartsheet_options,
        d.jira_options,
        d.confluence_options,
        d.meta_ads_options,
        d.zendesk_support_options,
        d.kafka_options,
        d.rabbitmq_options,
        d.marketo_options,
        d.linkedin_ads_options,
        d.reddit_ads_options,
        d.api_source_connector_options,
        d.onedrive_options,
        d.adobe_analytics_options,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'ConnectorOptions.ConnectorOptions: multiple oneof members set'}
  )
  .transform(d => ({
    connectorOptions:
      d.google_ads_options !== undefined
        ? {
            $case: 'googleAdsOptions' as const,
            googleAdsOptions: d.google_ads_options,
          }
        : d.tiktok_ads_options !== undefined
          ? {
              $case: 'tiktokAdsOptions' as const,
              tiktokAdsOptions: d.tiktok_ads_options,
            }
          : d.sharepoint_options !== undefined
            ? {
                $case: 'sharepointOptions' as const,
                sharepointOptions: d.sharepoint_options,
              }
            : d.gdrive_options !== undefined
              ? {
                  $case: 'gdriveOptions' as const,
                  gdriveOptions: d.gdrive_options,
                }
              : d.outlook_options !== undefined
                ? {
                    $case: 'outlookOptions' as const,
                    outlookOptions: d.outlook_options,
                  }
                : d.smartsheet_options !== undefined
                  ? {
                      $case: 'smartsheetOptions' as const,
                      smartsheetOptions: d.smartsheet_options,
                    }
                  : d.jira_options !== undefined
                    ? {
                        $case: 'jiraOptions' as const,
                        jiraOptions: d.jira_options,
                      }
                    : d.confluence_options !== undefined
                      ? {
                          $case: 'confluenceOptions' as const,
                          confluenceOptions: d.confluence_options,
                        }
                      : d.meta_ads_options !== undefined
                        ? {
                            $case: 'metaAdsOptions' as const,
                            metaAdsOptions: d.meta_ads_options,
                          }
                        : d.zendesk_support_options !== undefined
                          ? {
                              $case: 'zendeskSupportOptions' as const,
                              zendeskSupportOptions: d.zendesk_support_options,
                            }
                          : d.kafka_options !== undefined
                            ? {
                                $case: 'kafkaOptions' as const,
                                kafkaOptions: d.kafka_options,
                              }
                            : d.rabbitmq_options !== undefined
                              ? {
                                  $case: 'rabbitmqOptions' as const,
                                  rabbitmqOptions: d.rabbitmq_options,
                                }
                              : d.marketo_options !== undefined
                                ? {
                                    $case: 'marketoOptions' as const,
                                    marketoOptions: d.marketo_options,
                                  }
                                : d.linkedin_ads_options !== undefined
                                  ? {
                                      $case: 'linkedinAdsOptions' as const,
                                      linkedinAdsOptions:
                                        d.linkedin_ads_options,
                                    }
                                  : d.reddit_ads_options !== undefined
                                    ? {
                                        $case: 'redditAdsOptions' as const,
                                        redditAdsOptions: d.reddit_ads_options,
                                      }
                                    : d.api_source_connector_options !==
                                        undefined
                                      ? {
                                          $case:
                                            'apiSourceConnectorOptions' as const,
                                          apiSourceConnectorOptions:
                                            d.api_source_connector_options,
                                        }
                                      : d.onedrive_options !== undefined
                                        ? {
                                            $case: 'onedriveOptions' as const,
                                            onedriveOptions: d.onedrive_options,
                                          }
                                        : d.adobe_analytics_options !==
                                            undefined
                                          ? {
                                              $case:
                                                'adobeAnalyticsOptions' as const,
                                              adobeAnalyticsOptions:
                                                d.adobe_analytics_options,
                                            }
                                          : undefined,
  }));

export const unmarshalCreatePipelineRequestSchema: z.ZodType<CreatePipelineRequest> =
  z
    .object({
      allow_duplicate_names: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      dry_run: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      run_as: z
        .lazy(() => unmarshalPipelinesJobRunAsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      configuration: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      clusters: z
        .array(z.lazy(() => unmarshalPipelineClusterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      libraries: z
        .array(z.lazy(() => unmarshalPipelineLibrarySchema))
        .nullish()
        .transform(v => v ?? undefined),
      ingestion_definition: z
        .lazy(() => unmarshalIngestionPipelineDefinitionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gateway_definition: z
        .lazy(() => unmarshalIngestionGatewayPipelineDefinitionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      trigger: z
        .lazy(() => unmarshalPipelineTriggerSchema)
        .nullish()
        .transform(v => v ?? undefined),
      target: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      filters: z
        .lazy(() => unmarshalFiltersSchema)
        .nullish()
        .transform(v => v ?? undefined),
      continuous: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      development: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      photon: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      edition: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      channel: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      notifications: z
        .array(z.lazy(() => unmarshalNotificationsSchema))
        .nullish()
        .transform(v => v ?? undefined),
      serverless: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      deployment: z
        .lazy(() => unmarshalPipelineDeploymentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      restart_window: z
        .lazy(() => unmarshalRestartWindowSchema)
        .nullish()
        .transform(v => v ?? undefined),
      budget_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      event_log: z
        .lazy(() => unmarshalEventLogSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      root_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      environment: z
        .lazy(() => unmarshalPipelinesEnvironmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      parent_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      usage_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      serverless_compute_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      testing: z
        .lazy(() => unmarshalPipelineTestingSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      allowDuplicateNames: d.allow_duplicate_names,
      dryRun: d.dry_run,
      runAs: d.run_as,
      parameters: d.parameters,
      id: d.id,
      name: d.name,
      storage: d.storage,
      configuration: d.configuration,
      clusters: d.clusters,
      libraries: d.libraries,
      ingestionDefinition: d.ingestion_definition,
      gatewayDefinition: d.gateway_definition,
      trigger: d.trigger,
      target: d.target,
      schema: d.schema,
      filters: d.filters,
      continuous: d.continuous,
      development: d.development,
      photon: d.photon,
      edition: d.edition,
      channel: d.channel,
      catalog: d.catalog,
      notifications: d.notifications,
      serverless: d.serverless,
      deployment: d.deployment,
      restartWindow: d.restart_window,
      budgetPolicyId: d.budget_policy_id,
      tags: d.tags,
      eventLog: d.event_log,
      rootPath: d.root_path,
      environment: d.environment,
      parentPath: d.parent_path,
      usagePolicyId: d.usage_policy_id,
      serverlessComputeId: d.serverless_compute_id,
      testing: d.testing,
    }));

export const unmarshalCreatePipelineResponseSchema: z.ZodType<CreatePipelineResponse> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      effective_settings: z
        .lazy(() => unmarshalPipelineSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
      effectiveSettings: d.effective_settings,
    }));

export const unmarshalCronTriggerSchema: z.ZodType<CronTrigger> = z
  .object({
    quartz_cron_schedule: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timezone_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    quartzCronSchedule: d.quartz_cron_schedule,
    timezoneId: d.timezone_id,
  }));

export const unmarshalDataPlaneIdSchema: z.ZodType<DataPlaneId> = z
  .object({
    instance: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    seq_no: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    instance: d.instance,
    seqNo: d.seq_no,
  }));

export const unmarshalDataStagingOptionsSchema: z.ZodType<DataStagingOptions> =
  z
    .object({
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      volume_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      volumeName: d.volume_name,
    }));

export const unmarshalDatasetSchema: z.ZodType<Dataset> = z
  .object({
    dataset_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    is_private: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    input_flows: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    datasetType: d.dataset_type,
    isPrivate: d.is_private,
    inputFlows: d.input_flows,
  }));

export const unmarshalDatasetTypeSchema: z.ZodType<DatasetType> = z.object({});

export const unmarshalDeletePipelineRequestSchema: z.ZodType<DeletePipelineRequest> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      cascade: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
      force: d.force,
      cascade: d.cascade,
    }));

export const unmarshalDeletePipelineResponseSchema: z.ZodType<DeletePipelineResponse> =
  z.object({});

export const unmarshalEditPipelineRequestSchema: z.ZodType<EditPipelineRequest> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      allow_duplicate_names: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      expected_last_modified: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      run_as: z
        .lazy(() => unmarshalPipelinesJobRunAsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      configuration: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      clusters: z
        .array(z.lazy(() => unmarshalPipelineClusterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      libraries: z
        .array(z.lazy(() => unmarshalPipelineLibrarySchema))
        .nullish()
        .transform(v => v ?? undefined),
      ingestion_definition: z
        .lazy(() => unmarshalIngestionPipelineDefinitionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gateway_definition: z
        .lazy(() => unmarshalIngestionGatewayPipelineDefinitionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      trigger: z
        .lazy(() => unmarshalPipelineTriggerSchema)
        .nullish()
        .transform(v => v ?? undefined),
      target: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      filters: z
        .lazy(() => unmarshalFiltersSchema)
        .nullish()
        .transform(v => v ?? undefined),
      continuous: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      development: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      photon: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      edition: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      channel: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      notifications: z
        .array(z.lazy(() => unmarshalNotificationsSchema))
        .nullish()
        .transform(v => v ?? undefined),
      serverless: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      deployment: z
        .lazy(() => unmarshalPipelineDeploymentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      restart_window: z
        .lazy(() => unmarshalRestartWindowSchema)
        .nullish()
        .transform(v => v ?? undefined),
      budget_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      event_log: z
        .lazy(() => unmarshalEventLogSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      root_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      environment: z
        .lazy(() => unmarshalPipelinesEnvironmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      parent_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      usage_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      serverless_compute_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      testing: z
        .lazy(() => unmarshalPipelineTestingSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
      allowDuplicateNames: d.allow_duplicate_names,
      expectedLastModified: d.expected_last_modified,
      runAs: d.run_as,
      parameters: d.parameters,
      id: d.id,
      name: d.name,
      storage: d.storage,
      configuration: d.configuration,
      clusters: d.clusters,
      libraries: d.libraries,
      ingestionDefinition: d.ingestion_definition,
      gatewayDefinition: d.gateway_definition,
      trigger: d.trigger,
      target: d.target,
      schema: d.schema,
      filters: d.filters,
      continuous: d.continuous,
      development: d.development,
      photon: d.photon,
      edition: d.edition,
      channel: d.channel,
      catalog: d.catalog,
      notifications: d.notifications,
      serverless: d.serverless,
      deployment: d.deployment,
      restartWindow: d.restart_window,
      budgetPolicyId: d.budget_policy_id,
      tags: d.tags,
      eventLog: d.event_log,
      rootPath: d.root_path,
      environment: d.environment,
      parentPath: d.parent_path,
      usagePolicyId: d.usage_policy_id,
      serverlessComputeId: d.serverless_compute_id,
      testing: d.testing,
    }));

export const unmarshalEditPipelineResponseSchema: z.ZodType<EditPipelineResponse> =
  z.object({});

export const unmarshalErrorDetailSchema: z.ZodType<ErrorDetail> = z
  .object({
    exceptions: z
      .array(z.lazy(() => unmarshalSerializedExceptionSchema))
      .nullish()
      .transform(v => v ?? undefined),
    fatal: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    exceptions: d.exceptions,
    fatal: d.fatal,
  }));

export const unmarshalEventLogSpecSchema: z.ZodType<EventLogSpec> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    catalog: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    schema: d.schema,
    catalog: d.catalog,
  }));

export const unmarshalFileFilterSchema: z.ZodType<FileFilter> = z
  .object({
    path_filter: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    modified_before: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    modified_after: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.path_filter, d.modified_before, d.modified_after].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'FileFilter.Filter: multiple oneof members set'}
  )
  .transform(d => ({
    filter:
      d.path_filter !== undefined
        ? {$case: 'pathFilter' as const, pathFilter: d.path_filter}
        : d.modified_before !== undefined
          ? {
              $case: 'modifiedBefore' as const,
              modifiedBefore: d.modified_before,
            }
          : d.modified_after !== undefined
            ? {$case: 'modifiedAfter' as const, modifiedAfter: d.modified_after}
            : undefined,
  }));

export const unmarshalFileIngestionOptionsSchema: z.ZodType<FileIngestionOptions> =
  z
    .object({
      format: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      file_filters: z
        .array(z.lazy(() => unmarshalFileFilterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      infer_column_types: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      schema_evolution_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_hints: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ignore_corrupt_files: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      corrupt_record_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      rescued_data_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      single_variant_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      reader_case_sensitive: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      format_options: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      format: d.format,
      fileFilters: d.file_filters,
      inferColumnTypes: d.infer_column_types,
      schemaEvolutionMode: d.schema_evolution_mode,
      schemaHints: d.schema_hints,
      ignoreCorruptFiles: d.ignore_corrupt_files,
      corruptRecordColumn: d.corrupt_record_column,
      rescuedDataColumn: d.rescued_data_column,
      singleVariantColumn: d.single_variant_column,
      readerCaseSensitive: d.reader_case_sensitive,
      formatOptions: d.format_options,
    }));

export const unmarshalFiltersSchema: z.ZodType<Filters> = z
  .object({
    include: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    exclude: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    include: d.include,
    exclude: d.exclude,
  }));

export const unmarshalFlowSchema: z.ZodType<Flow> = z
  .object({
    flow_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    input_datasets: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    output_dataset: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    output_sink: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    flowType: d.flow_type,
    inputDatasets: d.input_datasets,
    outputDataset: d.output_dataset,
    outputSink: d.output_sink,
  }));

export const unmarshalGetPipelineRequestSchema: z.ZodType<GetPipelineRequest> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
    }));

export const unmarshalGetPipelineResponseSchema: z.ZodType<GetPipelineResponse> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      spec: z
        .lazy(() => unmarshalPipelineSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      cause: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      cluster_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      health: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      creator_user_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      latest_updates: z
        .array(z.lazy(() => unmarshalUpdateStateInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      last_modified: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      run_as_user_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      effective_budget_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      effective_publishing_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      run_as: z
        .lazy(() => unmarshalPipelinesJobRunAsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      effective_serverless_compute_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
      spec: d.spec,
      state: d.state,
      cause: d.cause,
      clusterId: d.cluster_id,
      name: d.name,
      health: d.health,
      creatorUserName: d.creator_user_name,
      latestUpdates: d.latest_updates,
      lastModified: d.last_modified,
      runAsUserName: d.run_as_user_name,
      effectiveBudgetPolicyId: d.effective_budget_policy_id,
      effectivePublishingMode: d.effective_publishing_mode,
      runAs: d.run_as,
      parameters: d.parameters,
      effectiveServerlessComputeId: d.effective_serverless_compute_id,
    }));

export const unmarshalGetUpdateRequestSchema: z.ZodType<GetUpdateRequest> = z
  .object({
    pipeline_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    pipelineId: d.pipeline_id,
    updateId: d.update_id,
  }));

export const unmarshalGetUpdateResponseSchema: z.ZodType<GetUpdateResponse> = z
  .object({
    update: z
      .lazy(() => unmarshalUpdateInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    update: d.update,
  }));

export const unmarshalGoogleAdsConfigSchema: z.ZodType<GoogleAdsConfig> = z
  .object({
    manager_account_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    managerAccountId: d.manager_account_id,
  }));

export const unmarshalGoogleAdsCustomReportOptionsSchema: z.ZodType<GoogleAdsCustomReportOptions> =
  z
    .object({
      resource: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource_fields: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      segments: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      metrics: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      resource: d.resource,
      resourceFields: d.resource_fields,
      segments: d.segments,
      metrics: d.metrics,
    }));

export const unmarshalGoogleAdsOptionsSchema: z.ZodType<GoogleAdsOptions> = z
  .object({
    manager_account_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    lookback_window_days: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    sync_start_date: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    custom_report_options: z
      .lazy(() => unmarshalGoogleAdsCustomReportOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    managerAccountId: d.manager_account_id,
    lookbackWindowDays: d.lookback_window_days,
    syncStartDate: d.sync_start_date,
    customReportOptions: d.custom_report_options,
  }));

export const unmarshalGoogleDriveOptionsSchema: z.ZodType<GoogleDriveOptions> =
  z
    .object({
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      file_ingestion_options: z
        .lazy(() => unmarshalFileIngestionOptionsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      url: d.url,
      entityType: d.entity_type,
      fileIngestionOptions: d.file_ingestion_options,
    }));

export const unmarshalGraphElementSchema: z.ZodType<GraphElement> = z
  .object({
    identifier: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dataset: z
      .lazy(() => unmarshalDatasetSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sink: z
      .lazy(() => unmarshalSinkSchema)
      .nullish()
      .transform(v => v ?? undefined),
    flow: z
      .lazy(() => unmarshalFlowSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d => [d.dataset, d.sink, d.flow].filter(v => v !== undefined).length <= 1,
    {message: 'GraphElement.Kind: multiple oneof members set'}
  )
  .transform(d => ({
    identifier: d.identifier,
    kind:
      d.dataset !== undefined
        ? {$case: 'dataset' as const, dataset: d.dataset}
        : d.sink !== undefined
          ? {$case: 'sink' as const, sink: d.sink}
          : d.flow !== undefined
            ? {$case: 'flow' as const, flow: d.flow}
            : undefined,
  }));

export const unmarshalIngestionGatewayPipelineDefinitionSchema: z.ZodType<IngestionGatewayPipelineDefinition> =
  z
    .object({
      connection_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      gateway_storage_catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      gateway_storage_schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      gateway_storage_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_parameters: z
        .lazy(() => unmarshalConnectionParametersSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      connectionName: d.connection_name,
      connectionId: d.connection_id,
      gatewayStorageCatalog: d.gateway_storage_catalog,
      gatewayStorageSchema: d.gateway_storage_schema,
      gatewayStorageName: d.gateway_storage_name,
      connectionParameters: d.connection_parameters,
    }));

export const unmarshalIngestionPipelineDefinitionSchema: z.ZodType<IngestionPipelineDefinition> =
  z
    .object({
      connection_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ingestion_gateway_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ingest_from_uc_foreign_catalog: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      objects: z
        .array(
          z.lazy(
            () => unmarshalIngestionPipelineDefinition_IngestionConfigSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      source_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      table_configuration: z
        .lazy(
          () => unmarshalIngestionPipelineDefinition_TableSpecificConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      netsuite_jar_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source_configurations: z
        .array(z.lazy(() => unmarshalSourceConfigSchema))
        .nullish()
        .transform(v => v ?? undefined),
      full_refresh_window: z
        .lazy(() => unmarshalOperationTimeWindowSchema)
        .nullish()
        .transform(v => v ?? undefined),
      connector_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      data_staging_options: z
        .lazy(() => unmarshalDataStagingOptionsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.connection_name,
          d.ingestion_gateway_id,
          d.ingest_from_uc_foreign_catalog,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'IngestionPipelineDefinition.Source: multiple oneof members set',
      }
    )
    .transform(d => ({
      source:
        d.connection_name !== undefined
          ? {
              $case: 'connectionName' as const,
              connectionName: d.connection_name,
            }
          : d.ingestion_gateway_id !== undefined
            ? {
                $case: 'ingestionGatewayId' as const,
                ingestionGatewayId: d.ingestion_gateway_id,
              }
            : d.ingest_from_uc_foreign_catalog !== undefined
              ? {
                  $case: 'ingestFromUcForeignCatalog' as const,
                  ingestFromUcForeignCatalog: d.ingest_from_uc_foreign_catalog,
                }
              : undefined,
      objects: d.objects,
      sourceType: d.source_type,
      tableConfiguration: d.table_configuration,
      netsuiteJarPath: d.netsuite_jar_path,
      sourceConfigurations: d.source_configurations,
      fullRefreshWindow: d.full_refresh_window,
      connectorType: d.connector_type,
      dataStagingOptions: d.data_staging_options,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngestionPipelineDefinition_FanoutOptionsSchema: z.ZodType<IngestionPipelineDefinition_FanoutOptions> =
  z
    .object({
      fanout_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      transforms: z
        .array(z.lazy(() => unmarshalTransformerSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fanoutBy: d.fanout_by,
      transforms: d.transforms,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngestionPipelineDefinition_IngestionConfigSchema: z.ZodType<IngestionPipelineDefinition_IngestionConfig> =
  z
    .object({
      schema: z
        .lazy(() => unmarshalIngestionPipelineDefinition_SchemaSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      table: z
        .lazy(() => unmarshalIngestionPipelineDefinition_TableSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      report: z
        .lazy(() => unmarshalIngestionPipelineDefinition_ReportSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.schema, d.table, d.report].filter(v => v !== undefined).length <= 1,
      {
        message:
          'IngestionPipelineDefinition_IngestionConfig.SourceTables: multiple oneof members set',
      }
    )
    .transform(d => ({
      sourceTables:
        d.schema !== undefined
          ? {$case: 'schema' as const, schema: d.schema}
          : d.table !== undefined
            ? {$case: 'table' as const, table: d.table}
            : d.report !== undefined
              ? {$case: 'report' as const, report: d.report}
              : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngestionPipelineDefinition_ReportSpecSchema: z.ZodType<IngestionPipelineDefinition_ReportSpec> =
  z
    .object({
      source_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      table_configuration: z
        .lazy(
          () => unmarshalIngestionPipelineDefinition_TableSpecificConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sourceUrl: d.source_url,
      destinationCatalog: d.destination_catalog,
      destinationSchema: d.destination_schema,
      destinationTable: d.destination_table,
      tableConfiguration: d.table_configuration,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngestionPipelineDefinition_SchemaSpecSchema: z.ZodType<IngestionPipelineDefinition_SchemaSpec> =
  z
    .object({
      source_catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source_schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      table_configuration: z
        .lazy(
          () => unmarshalIngestionPipelineDefinition_TableSpecificConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      connector_options: z
        .lazy(() => unmarshalConnectorOptionsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      fanout_options: z
        .lazy(() => unmarshalIngestionPipelineDefinition_FanoutOptionsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sourceCatalog: d.source_catalog,
      sourceSchema: d.source_schema,
      destinationCatalog: d.destination_catalog,
      destinationSchema: d.destination_schema,
      tableConfiguration: d.table_configuration,
      connectorOptions: d.connector_options,
      fanoutOptions: d.fanout_options,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngestionPipelineDefinition_TableSpecSchema: z.ZodType<IngestionPipelineDefinition_TableSpec> =
  z
    .object({
      source_catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source_schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source_table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      table_configuration: z
        .lazy(
          () => unmarshalIngestionPipelineDefinition_TableSpecificConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      connector_options: z
        .lazy(() => unmarshalConnectorOptionsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sourceCatalog: d.source_catalog,
      sourceSchema: d.source_schema,
      sourceTable: d.source_table,
      destinationCatalog: d.destination_catalog,
      destinationSchema: d.destination_schema,
      destinationTable: d.destination_table,
      tableConfiguration: d.table_configuration,
      connectorOptions: d.connector_options,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngestionPipelineDefinition_TableSpecificConfigSchema: z.ZodType<IngestionPipelineDefinition_TableSpecificConfig> =
  z
    .object({
      scd_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      primary_keys: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      sequence_by: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      include_columns: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      exclude_columns: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      salesforce_include_formula_fields: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      workday_report_parameters: z
        .lazy(
          () =>
            unmarshalIngestionPipelineDefinition_WorkdayReportParametersSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      row_filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query_based_connector_config: z
        .lazy(
          () =>
            unmarshalIngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      auto_full_refresh_policy: z
        .lazy(() => unmarshalAutoFullRefreshPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      table_properties: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      enable_auto_clustering: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      clustering_columns: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      source_metadata_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scdType: d.scd_type,
      primaryKeys: d.primary_keys,
      sequenceBy: d.sequence_by,
      includeColumns: d.include_columns,
      excludeColumns: d.exclude_columns,
      salesforceIncludeFormulaFields: d.salesforce_include_formula_fields,
      workdayReportParameters: d.workday_report_parameters,
      rowFilter: d.row_filter,
      queryBasedConnectorConfig: d.query_based_connector_config,
      autoFullRefreshPolicy: d.auto_full_refresh_policy,
      tableProperties: d.table_properties,
      enableAutoClustering: d.enable_auto_clustering,
      clusteringColumns: d.clustering_columns,
      sourceMetadataColumn: d.source_metadata_column,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfigSchema: z.ZodType<IngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfig> =
  z
    .object({
      cursor_columns: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      deletion_condition: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      hard_deletion_sync_min_interval_in_seconds: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cursorColumns: d.cursor_columns,
      deletionCondition: d.deletion_condition,
      hardDeletionSyncMinIntervalInSeconds:
        d.hard_deletion_sync_min_interval_in_seconds,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngestionPipelineDefinition_WorkdayReportParametersSchema: z.ZodType<IngestionPipelineDefinition_WorkdayReportParameters> =
  z
    .object({
      incremental: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      report_parameters: z
        .array(
          z.lazy(
            () =>
              unmarshalIngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValueSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      incremental: d.incremental,
      reportParameters: d.report_parameters,
      parameters: d.parameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValueSchema: z.ZodType<IngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValue> =
  z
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

export const unmarshalJiraConnectorOptionsSchema: z.ZodType<JiraConnectorOptions> =
  z
    .object({
      include_jira_spaces: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      includeJiraSpaces: d.include_jira_spaces,
    }));

export const unmarshalJsonTransformerOptionsSchema: z.ZodType<JsonTransformerOptions> =
  z
    .object({
      as_variant: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_file_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_evolution_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_hints: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      asVariant: d.as_variant,
      schema: d.schema,
      schemaFilePath: d.schema_file_path,
      schemaEvolutionMode: d.schema_evolution_mode,
      schemaHints: d.schema_hints,
    }));

export const unmarshalKafkaOptionsSchema: z.ZodType<KafkaOptions> = z
  .object({
    topics: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    topic_pattern: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key_transformer: z
      .lazy(() => unmarshalTransformerSchema)
      .nullish()
      .transform(v => v ?? undefined),
    value_transformer: z
      .lazy(() => unmarshalTransformerSchema)
      .nullish()
      .transform(v => v ?? undefined),
    starting_offset: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    max_offsets_per_trigger: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    client_config: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    topics: d.topics,
    topicPattern: d.topic_pattern,
    keyTransformer: d.key_transformer,
    valueTransformer: d.value_transformer,
    startingOffset: d.starting_offset,
    maxOffsetsPerTrigger: d.max_offsets_per_trigger,
    clientConfig: d.client_config,
  }));

export const unmarshalLinkedInAdsOptionsSchema: z.ZodType<LinkedInAdsOptions> =
  z
    .object({
      sync_start_date: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      lookback_window_days: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      custom_report_options: z
        .lazy(
          () => unmarshalLinkedInAdsOptions_LinkedInAdsCustomReportOptionsSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      syncStartDate: d.sync_start_date,
      lookbackWindowDays: d.lookback_window_days,
      customReportOptions: d.custom_report_options,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalLinkedInAdsOptions_LinkedInAdsCustomReportOptionsSchema: z.ZodType<LinkedInAdsOptions_LinkedInAdsCustomReportOptions> =
  z
    .object({
      finder: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entity_granularity: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      time_granularity: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metrics: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      finder: d.finder,
      entityGranularity: d.entity_granularity,
      timeGranularity: d.time_granularity,
      metrics: d.metrics,
    }));

export const unmarshalListGraphElementsRequestSchema: z.ZodType<ListGraphElementsRequest> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      update_id: z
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
      pipelineId: d.pipeline_id,
      updateId: d.update_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListGraphElementsResponseSchema: z.ZodType<ListGraphElementsResponse> =
  z
    .object({
      graph_elements: z
        .array(z.lazy(() => unmarshalGraphElementSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      graphElements: d.graph_elements,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListPipelineEventsRequestSchema: z.ZodType<ListPipelineEventsRequest> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      order_by: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
      pageToken: d.page_token,
      maxResults: d.max_results,
      orderBy: d.order_by,
      filter: d.filter,
    }));

export const unmarshalListPipelineEventsResponseSchema: z.ZodType<ListPipelineEventsResponse> =
  z
    .object({
      events: z
        .array(z.lazy(() => unmarshalPipelineEventSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      prev_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      events: d.events,
      nextPageToken: d.next_page_token,
      prevPageToken: d.prev_page_token,
    }));

export const unmarshalListPipelinesRequestSchema: z.ZodType<ListPipelinesRequest> =
  z
    .object({
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      order_by: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageToken: d.page_token,
      maxResults: d.max_results,
      orderBy: d.order_by,
      filter: d.filter,
    }));

export const unmarshalListPipelinesResponseSchema: z.ZodType<ListPipelinesResponse> =
  z
    .object({
      statuses: z
        .array(z.lazy(() => unmarshalPipelineStateInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      statuses: d.statuses,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListUpdatesRequestSchema: z.ZodType<ListUpdatesRequest> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      until_update_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
      pageToken: d.page_token,
      maxResults: d.max_results,
      untilUpdateId: d.until_update_id,
    }));

export const unmarshalListUpdatesResponseSchema: z.ZodType<ListUpdatesResponse> =
  z
    .object({
      updates: z
        .array(z.lazy(() => unmarshalUpdateInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      prev_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      updates: d.updates,
      nextPageToken: d.next_page_token,
      prevPageToken: d.prev_page_token,
    }));

export const unmarshalManualTriggerSchema: z.ZodType<ManualTrigger> = z.object(
  {}
);

export const unmarshalMarketoOptionsSchema: z.ZodType<MarketoOptions> = z
  .object({
    sync_start_date: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    syncStartDate: d.sync_start_date,
  }));

export const unmarshalMetaMarketingOptionsSchema: z.ZodType<MetaMarketingOptions> =
  z
    .object({
      level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      breakdowns: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      action_breakdowns: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      action_report_time: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      start_date: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_insights_lookback_window: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      time_increment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      action_attribution_windows: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      custom_report_options: z
        .lazy(
          () =>
            unmarshalMetaMarketingOptions_MetaMarketingCustomReportOptionsSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      level: d.level,
      breakdowns: d.breakdowns,
      actionBreakdowns: d.action_breakdowns,
      actionReportTime: d.action_report_time,
      startDate: d.start_date,
      customInsightsLookbackWindow: d.custom_insights_lookback_window,
      timeIncrement: d.time_increment,
      actionAttributionWindows: d.action_attribution_windows,
      customReportOptions: d.custom_report_options,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalMetaMarketingOptions_MetaMarketingCustomReportOptionsSchema: z.ZodType<MetaMarketingOptions_MetaMarketingCustomReportOptions> =
  z
    .object({
      level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      breakdowns: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      action_breakdowns: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      action_report_time: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      time_increment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      action_attribution_windows: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      level: d.level,
      breakdowns: d.breakdowns,
      actionBreakdowns: d.action_breakdowns,
      actionReportTime: d.action_report_time,
      timeIncrement: d.time_increment,
      actionAttributionWindows: d.action_attribution_windows,
    }));

export const unmarshalNotebookLibrarySchema: z.ZodType<NotebookLibrary> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
  }));

export const unmarshalNotificationsSchema: z.ZodType<Notifications> = z
  .object({
    email_recipients: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    alerts: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    emailRecipients: d.email_recipients,
    alerts: d.alerts,
  }));

export const unmarshalOneDriveOptionsSchema: z.ZodType<OneDriveOptions> = z
  .object({
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entity_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    file_ingestion_options: z
      .lazy(() => unmarshalFileIngestionOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    url: d.url,
    entityType: d.entity_type,
    fileIngestionOptions: d.file_ingestion_options,
  }));

export const unmarshalOperationTimeWindowSchema: z.ZodType<OperationTimeWindow> =
  z
    .object({
      start_hour: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      days_of_week: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      time_zone_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      startHour: d.start_hour,
      daysOfWeek: d.days_of_week,
      timeZoneId: d.time_zone_id,
    }));

export const unmarshalOriginSchema: z.ZodType<Origin> = z
  .object({
    cloud: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    region: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    org_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cluster_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    maintenance_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    table_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dataset_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    flow_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    flow_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    batch_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    request_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    uc_resource_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    host: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    materialization_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ingestion_source_connection_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ingestion_source_catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ingestion_source_schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ingestion_source_table_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ingestion_source_table_version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    cloud: d.cloud,
    region: d.region,
    orgId: d.org_id,
    pipelineId: d.pipeline_id,
    pipelineName: d.pipeline_name,
    clusterId: d.cluster_id,
    updateId: d.update_id,
    maintenanceId: d.maintenance_id,
    tableId: d.table_id,
    datasetName: d.dataset_name,
    flowId: d.flow_id,
    flowName: d.flow_name,
    batchId: d.batch_id,
    requestId: d.request_id,
    ucResourceId: d.uc_resource_id,
    host: d.host,
    materializationName: d.materialization_name,
    ingestionSourceConnectionName: d.ingestion_source_connection_name,
    ingestionSourceCatalogName: d.ingestion_source_catalog_name,
    ingestionSourceSchemaName: d.ingestion_source_schema_name,
    ingestionSourceTableName: d.ingestion_source_table_name,
    ingestionSourceTableVersion: d.ingestion_source_table_version,
  }));

export const unmarshalOutlookOptionsSchema: z.ZodType<OutlookOptions> = z
  .object({
    folder_filter: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    sender_filter: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    subject_filter: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    start_date: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    body_format: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    attachment_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    include_mailboxes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    include_folders: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    include_senders: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    include_subjects: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    folderFilter: d.folder_filter,
    senderFilter: d.sender_filter,
    subjectFilter: d.subject_filter,
    startDate: d.start_date,
    bodyFormat: d.body_format,
    attachmentMode: d.attachment_mode,
    includeMailboxes: d.include_mailboxes,
    includeFolders: d.include_folders,
    includeSenders: d.include_senders,
    includeSubjects: d.include_subjects,
  }));

export const unmarshalPathPatternSchema: z.ZodType<PathPattern> = z
  .object({
    include: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    include: d.include,
  }));

export const unmarshalPipelineClusterSchema: z.ZodType<PipelineCluster> = z
  .object({
    label: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    apply_policy_default_values: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    spark_conf: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    aws_attributes: z
      .lazy(() => unmarshalPipelinesAwsAttributesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    azure_attributes: z
      .lazy(() => unmarshalPipelinesAzureAttributesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    gcp_attributes: z
      .lazy(() => unmarshalPipelinesGcpAttributesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    node_type_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    driver_node_type_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ssh_public_keys: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    custom_tags: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    cluster_log_conf: z
      .lazy(() => unmarshalPipelinesClusterLogConfSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_env_vars: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    init_scripts: z
      .array(z.lazy(() => unmarshalPipelinesInitScriptInfoSchema))
      .nullish()
      .transform(v => v ?? undefined),
    instance_pool_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    enable_local_disk_encryption: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    driver_instance_pool_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    num_workers: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    autoscale: z
      .lazy(() => unmarshalPipelinesAutoScaleSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d => [d.num_workers, d.autoscale].filter(v => v !== undefined).length <= 1,
    {message: 'PipelineCluster.Size: multiple oneof members set'}
  )
  .transform(d => ({
    label: d.label,
    applyPolicyDefaultValues: d.apply_policy_default_values,
    sparkConf: d.spark_conf,
    awsAttributes: d.aws_attributes,
    azureAttributes: d.azure_attributes,
    gcpAttributes: d.gcp_attributes,
    nodeTypeId: d.node_type_id,
    driverNodeTypeId: d.driver_node_type_id,
    sshPublicKeys: d.ssh_public_keys,
    customTags: d.custom_tags,
    clusterLogConf: d.cluster_log_conf,
    sparkEnvVars: d.spark_env_vars,
    initScripts: d.init_scripts,
    instancePoolId: d.instance_pool_id,
    policyId: d.policy_id,
    enableLocalDiskEncryption: d.enable_local_disk_encryption,
    driverInstancePoolId: d.driver_instance_pool_id,
    size:
      d.num_workers !== undefined
        ? {$case: 'numWorkers' as const, numWorkers: d.num_workers}
        : d.autoscale !== undefined
          ? {$case: 'autoscale' as const, autoscale: d.autoscale}
          : undefined,
  }));

export const unmarshalPipelineDeploymentSchema: z.ZodType<PipelineDeployment> =
  z
    .object({
      kind: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metadata_file_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      deployment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      kind: d.kind,
      metadataFilePath: d.metadata_file_path,
      deploymentId: d.deployment_id,
      versionId: d.version_id,
    }));

export const unmarshalPipelineEventSchema: z.ZodType<PipelineEvent> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    sequence: z
      .lazy(() => unmarshalSequencingSchema)
      .nullish()
      .transform(v => v ?? undefined),
    origin: z
      .lazy(() => unmarshalOriginSchema)
      .nullish()
      .transform(v => v ?? undefined),
    timestamp: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    level: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    error: z
      .lazy(() => unmarshalErrorDetailSchema)
      .nullish()
      .transform(v => v ?? undefined),
    event_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    maturity_level: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    truncation: z
      .lazy(() => unmarshalTruncationSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    sequence: d.sequence,
    origin: d.origin,
    timestamp: d.timestamp,
    message: d.message,
    level: d.level,
    error: d.error,
    eventType: d.event_type,
    maturityLevel: d.maturity_level,
    truncation: d.truncation,
  }));

export const unmarshalPipelineLibrarySchema: z.ZodType<PipelineLibrary> = z
  .object({
    jar: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    maven: z
      .lazy(() => unmarshalPipelinesMavenLibrarySchema)
      .nullish()
      .transform(v => v ?? undefined),
    whl: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    notebook: z
      .lazy(() => unmarshalNotebookLibrarySchema)
      .nullish()
      .transform(v => v ?? undefined),
    file: z
      .lazy(() => unmarshalNotebookLibrarySchema)
      .nullish()
      .transform(v => v ?? undefined),
    glob: z
      .lazy(() => unmarshalPathPatternSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.jar, d.maven, d.whl, d.notebook, d.file, d.glob].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'PipelineLibrary.Lib: multiple oneof members set'}
  )
  .transform(d => ({
    lib:
      d.jar !== undefined
        ? {$case: 'jar' as const, jar: d.jar}
        : d.maven !== undefined
          ? {$case: 'maven' as const, maven: d.maven}
          : d.whl !== undefined
            ? {$case: 'whl' as const, whl: d.whl}
            : d.notebook !== undefined
              ? {$case: 'notebook' as const, notebook: d.notebook}
              : d.file !== undefined
                ? {$case: 'file' as const, file: d.file}
                : d.glob !== undefined
                  ? {$case: 'glob' as const, glob: d.glob}
                  : undefined,
  }));

export const unmarshalPipelineSpecSchema: z.ZodType<PipelineSpec> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    storage: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    configuration: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    clusters: z
      .array(z.lazy(() => unmarshalPipelineClusterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    libraries: z
      .array(z.lazy(() => unmarshalPipelineLibrarySchema))
      .nullish()
      .transform(v => v ?? undefined),
    ingestion_definition: z
      .lazy(() => unmarshalIngestionPipelineDefinitionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    gateway_definition: z
      .lazy(() => unmarshalIngestionGatewayPipelineDefinitionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    trigger: z
      .lazy(() => unmarshalPipelineTriggerSchema)
      .nullish()
      .transform(v => v ?? undefined),
    target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filters: z
      .lazy(() => unmarshalFiltersSchema)
      .nullish()
      .transform(v => v ?? undefined),
    continuous: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    development: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    photon: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    edition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    channel: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    catalog: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    notifications: z
      .array(z.lazy(() => unmarshalNotificationsSchema))
      .nullish()
      .transform(v => v ?? undefined),
    serverless: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    deployment: z
      .lazy(() => unmarshalPipelineDeploymentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    restart_window: z
      .lazy(() => unmarshalRestartWindowSchema)
      .nullish()
      .transform(v => v ?? undefined),
    budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    event_log: z
      .lazy(() => unmarshalEventLogSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    root_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    environment: z
      .lazy(() => unmarshalPipelinesEnvironmentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    parent_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    serverless_compute_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    testing: z
      .lazy(() => unmarshalPipelineTestingSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    name: d.name,
    storage: d.storage,
    configuration: d.configuration,
    clusters: d.clusters,
    libraries: d.libraries,
    ingestionDefinition: d.ingestion_definition,
    gatewayDefinition: d.gateway_definition,
    trigger: d.trigger,
    target: d.target,
    schema: d.schema,
    filters: d.filters,
    continuous: d.continuous,
    development: d.development,
    photon: d.photon,
    edition: d.edition,
    channel: d.channel,
    catalog: d.catalog,
    notifications: d.notifications,
    serverless: d.serverless,
    deployment: d.deployment,
    restartWindow: d.restart_window,
    budgetPolicyId: d.budget_policy_id,
    tags: d.tags,
    eventLog: d.event_log,
    rootPath: d.root_path,
    environment: d.environment,
    parentPath: d.parent_path,
    usagePolicyId: d.usage_policy_id,
    serverlessComputeId: d.serverless_compute_id,
    testing: d.testing,
  }));

export const unmarshalPipelineStateSchema: z.ZodType<PipelineState> = z.object(
  {}
);

export const unmarshalPipelineStateInfoSchema: z.ZodType<PipelineStateInfo> = z
  .object({
    pipeline_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cluster_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    latest_updates: z
      .array(z.lazy(() => unmarshalUpdateStateInfoSchema))
      .nullish()
      .transform(v => v ?? undefined),
    creator_user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_as_user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    health: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    pipelineId: d.pipeline_id,
    state: d.state,
    clusterId: d.cluster_id,
    name: d.name,
    latestUpdates: d.latest_updates,
    creatorUserName: d.creator_user_name,
    runAsUserName: d.run_as_user_name,
    health: d.health,
  }));

export const unmarshalPipelineTestEnvironmentSchema: z.ZodType<PipelineTestEnvironment> =
  z
    .object({
      dependencies: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dependencies: d.dependencies,
    }));

export const unmarshalPipelineTestOptionsSchema: z.ZodType<PipelineTestOptions> =
  z
    .object({
      test_selection: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      pytest_args: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      testSelection: d.test_selection,
      pytestArgs: d.pytest_args,
    }));

export const unmarshalPipelineTestSourceSchema: z.ZodType<PipelineTestSource> =
  z
    .object({
      glob: z
        .lazy(() => unmarshalPathPatternSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      source:
        d.glob !== undefined
          ? {$case: 'glob' as const, glob: d.glob}
          : undefined,
    }));

export const unmarshalPipelineTestingSchema: z.ZodType<PipelineTesting> = z
  .object({
    sources: z
      .array(z.lazy(() => unmarshalPipelineTestSourceSchema))
      .nullish()
      .transform(v => v ?? undefined),
    environment: z
      .lazy(() => unmarshalPipelineTestEnvironmentSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    sources: d.sources,
    environment: d.environment,
  }));

export const unmarshalPipelineTriggerSchema: z.ZodType<PipelineTrigger> = z
  .object({
    manual: z
      .lazy(() => unmarshalManualTriggerSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cron: z
      .lazy(() => unmarshalCronTriggerSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(d => [d.manual, d.cron].filter(v => v !== undefined).length <= 1, {
    message: 'PipelineTrigger.Trigger: multiple oneof members set',
  })
  .transform(d => ({
    trigger:
      d.manual !== undefined
        ? {$case: 'manual' as const, manual: d.manual}
        : d.cron !== undefined
          ? {$case: 'cron' as const, cron: d.cron}
          : undefined,
  }));

export const unmarshalPipelinesAutoScaleSchema: z.ZodType<PipelinesAutoScale> =
  z
    .object({
      min_workers: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      max_workers: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      minWorkers: d.min_workers,
      maxWorkers: d.max_workers,
      mode: d.mode,
    }));

export const unmarshalPipelinesAwsAttributesSchema: z.ZodType<PipelinesAwsAttributes> =
  z
    .object({
      first_on_demand: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      availability: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      zone_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instance_profile_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      spot_bid_price_percent: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      ebs_volume_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ebs_volume_count: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      ebs_volume_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      ebs_volume_iops: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      ebs_volume_throughput: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      firstOnDemand: d.first_on_demand,
      availability: d.availability,
      zoneId: d.zone_id,
      instanceProfileArn: d.instance_profile_arn,
      spotBidPricePercent: d.spot_bid_price_percent,
      ebsVolumeType: d.ebs_volume_type,
      ebsVolumeCount: d.ebs_volume_count,
      ebsVolumeSize: d.ebs_volume_size,
      ebsVolumeIops: d.ebs_volume_iops,
      ebsVolumeThroughput: d.ebs_volume_throughput,
    }));

export const unmarshalPipelinesAzureAttributesSchema: z.ZodType<PipelinesAzureAttributes> =
  z
    .object({
      first_on_demand: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      availability: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      spot_bid_max_price: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      firstOnDemand: d.first_on_demand,
      availability: d.availability,
      spotBidMaxPrice: d.spot_bid_max_price,
    }));

export const unmarshalPipelinesClusterLogConfSchema: z.ZodType<PipelinesClusterLogConf> =
  z
    .object({
      dbfs: z
        .lazy(() => unmarshalPipelinesDbfsStorageInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      storageInfo:
        d.dbfs !== undefined
          ? {$case: 'dbfs' as const, dbfs: d.dbfs}
          : undefined,
    }));

export const unmarshalPipelinesDbfsStorageInfoSchema: z.ZodType<PipelinesDbfsStorageInfo> =
  z
    .object({
      destination: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      destination: d.destination,
    }));

export const unmarshalPipelinesEnvironmentSchema: z.ZodType<PipelinesEnvironment> =
  z
    .object({
      dependencies: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      environment_version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dependencies: d.dependencies,
      environmentVersion: d.environment_version,
    }));

export const unmarshalPipelinesGcpAttributesSchema: z.ZodType<PipelinesGcpAttributes> =
  z
    .object({
      google_service_account: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      boot_disk_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      availability: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      zone_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      local_ssd_count: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      googleServiceAccount: d.google_service_account,
      bootDiskSize: d.boot_disk_size,
      availability: d.availability,
      zoneId: d.zone_id,
      localSsdCount: d.local_ssd_count,
    }));

export const unmarshalPipelinesInitScriptInfoSchema: z.ZodType<PipelinesInitScriptInfo> =
  z
    .object({
      dbfs: z
        .lazy(() => unmarshalPipelinesDbfsStorageInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      s3: z
        .lazy(() => unmarshalPipelinesS3StorageInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(d => [d.dbfs, d.s3].filter(v => v !== undefined).length <= 1, {
      message:
        'PipelinesInitScriptInfo.StorageInfo: multiple oneof members set',
    })
    .transform(d => ({
      storageInfo:
        d.dbfs !== undefined
          ? {$case: 'dbfs' as const, dbfs: d.dbfs}
          : d.s3 !== undefined
            ? {$case: 's3' as const, s3: d.s3}
            : undefined,
    }));

export const unmarshalPipelinesJobRunAsSchema: z.ZodType<PipelinesJobRunAs> = z
  .object({
    user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    service_principal_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    group_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.user_name, d.service_principal_name, d.group_name].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'PipelinesJobRunAs.Identity: multiple oneof members set'}
  )
  .transform(d => ({
    identity:
      d.user_name !== undefined
        ? {$case: 'userName' as const, userName: d.user_name}
        : d.service_principal_name !== undefined
          ? {
              $case: 'servicePrincipalName' as const,
              servicePrincipalName: d.service_principal_name,
            }
          : d.group_name !== undefined
            ? {$case: 'groupName' as const, groupName: d.group_name}
            : undefined,
  }));

export const unmarshalPipelinesMavenLibrarySchema: z.ZodType<PipelinesMavenLibrary> =
  z
    .object({
      coordinates: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      repo: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      exclusions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      coordinates: d.coordinates,
      repo: d.repo,
      exclusions: d.exclusions,
    }));

export const unmarshalPipelinesS3StorageInfoSchema: z.ZodType<PipelinesS3StorageInfo> =
  z
    .object({
      destination: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enable_encryption: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      encryption_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      kms_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      canned_acl: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      destination: d.destination,
      region: d.region,
      endpoint: d.endpoint,
      enableEncryption: d.enable_encryption,
      encryptionType: d.encryption_type,
      kmsKey: d.kms_key,
      cannedAcl: d.canned_acl,
    }));

export const unmarshalPostgresCatalogConfigSchema: z.ZodType<PostgresCatalogConfig> =
  z
    .object({
      slot_config: z
        .lazy(() => unmarshalPostgresSlotConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      slotConfig: d.slot_config,
    }));

export const unmarshalPostgresSlotConfigSchema: z.ZodType<PostgresSlotConfig> =
  z
    .object({
      slot_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      publication_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      slotName: d.slot_name,
      publicationName: d.publication_name,
    }));

export const unmarshalProtobufTransformerOptionsSchema: z.ZodType<ProtobufTransformerOptions> =
  z
    .object({
      desc_file_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      recursive_fields_max_depth: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      parse_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_registry: z
        .lazy(() => unmarshalSchemaRegistryConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      descFilePath: d.desc_file_path,
      messageName: d.message_name,
      recursiveFieldsMaxDepth: d.recursive_fields_max_depth,
      parseMode: d.parse_mode,
      schemaRegistry: d.schema_registry,
    }));

export const unmarshalRabbitmqOptionsSchema: z.ZodType<RabbitmqOptions> = z
  .object({
    queue: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    queue: d.queue,
  }));

export const unmarshalRedditAdsOptionsSchema: z.ZodType<RedditAdsOptions> = z
  .object({
    sync_start_date: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    lookback_window_days: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    custom_report_options: z
      .lazy(() => unmarshalRedditAdsOptions_RedditAdsCustomReportOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    syncStartDate: d.sync_start_date,
    lookbackWindowDays: d.lookback_window_days,
    customReportOptions: d.custom_report_options,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalRedditAdsOptions_RedditAdsCustomReportOptionsSchema: z.ZodType<RedditAdsOptions_RedditAdsCustomReportOptions> =
  z
    .object({
      fields: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      breakdowns: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fields: d.fields,
      breakdowns: d.breakdowns,
    }));

export const unmarshalRepairRequestSchema: z.ZodType<RepairRequest> = z
  .object({
    tables_to_repair: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    action: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    reposition_cursor_params: z
      .lazy(() => unmarshalRepositionCursorParamsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tablesToRepair: d.tables_to_repair,
    action: d.action,
    actionSpecificParams:
      d.reposition_cursor_params !== undefined
        ? {
            $case: 'repositionCursorParams' as const,
            repositionCursorParams: d.reposition_cursor_params,
          }
        : undefined,
  }));

export const unmarshalReplaceWhereOverrideSchema: z.ZodType<ReplaceWhereOverride> =
  z
    .object({
      flow_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      predicate_override: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      flowName: d.flow_name,
      predicateOverride: d.predicate_override,
    }));

export const unmarshalRepositionCursorParamsSchema: z.ZodType<RepositionCursorParams> =
  z
    .object({
      strategy: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      strategy: d.strategy,
    }));

export const unmarshalRestartWindowSchema: z.ZodType<RestartWindow> = z
  .object({
    start_hour: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    days_of_week: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    time_zone_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    startHour: d.start_hour,
    daysOfWeek: d.days_of_week,
    timeZoneId: d.time_zone_id,
  }));

export const unmarshalRewindDatasetSpecSchema: z.ZodType<RewindDatasetSpec> = z
  .object({
    identifier: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cascade: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    reset_checkpoints: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    identifier: d.identifier,
    cascade: d.cascade,
    resetCheckpoints: d.reset_checkpoints,
  }));

export const unmarshalRewindSpecSchema: z.ZodType<RewindSpec> = z
  .object({
    rewind_timestamp: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dry_run: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    datasets: z
      .array(z.lazy(() => unmarshalRewindDatasetSpecSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    rewindTimestamp: d.rewind_timestamp,
    dryRun: d.dry_run,
    datasets: d.datasets,
  }));

export const unmarshalScdTypeSchema: z.ZodType<ScdType> = z.object({});

export const unmarshalSchemaRegistryConfigSchema: z.ZodType<SchemaRegistryConfig> =
  z
    .object({
      confluent_options: z
        .lazy(() => unmarshalConfluentSchemaRegistryOptionsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      protobuf_message_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      confluentOptions: d.confluent_options,
      protobufMessageName: d.protobuf_message_name,
      connectionName: d.connection_name,
    }));

export const unmarshalSequencingSchema: z.ZodType<Sequencing> = z
  .object({
    data_plane_id: z
      .lazy(() => unmarshalDataPlaneIdSchema)
      .nullish()
      .transform(v => v ?? undefined),
    control_plane_seq_no: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    dataPlaneId: d.data_plane_id,
    controlPlaneSeqNo: d.control_plane_seq_no,
  }));

export const unmarshalSerializedExceptionSchema: z.ZodType<SerializedException> =
  z
    .object({
      class_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      stack: z
        .array(z.lazy(() => unmarshalStackFrameSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      className: d.class_name,
      message: d.message,
      stack: d.stack,
    }));

export const unmarshalSharepointOptionsSchema: z.ZodType<SharepointOptions> = z
  .object({
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entity_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    file_ingestion_options: z
      .lazy(() => unmarshalFileIngestionOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    url: d.url,
    entityType: d.entity_type,
    fileIngestionOptions: d.file_ingestion_options,
  }));

export const unmarshalSinkSchema: z.ZodType<Sink> = z
  .object({
    format: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    input_flows: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    format: d.format,
    inputFlows: d.input_flows,
  }));

export const unmarshalSmartsheetOptionsSchema: z.ZodType<SmartsheetOptions> = z
  .object({
    enforce_schema: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    enforceSchema: d.enforce_schema,
  }));

export const unmarshalSourceCatalogConfigSchema: z.ZodType<SourceCatalogConfig> =
  z
    .object({
      source_catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      postgres: z
        .lazy(() => unmarshalPostgresCatalogConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sourceCatalog: d.source_catalog,
      options:
        d.postgres !== undefined
          ? {$case: 'postgres' as const, postgres: d.postgres}
          : undefined,
    }));

export const unmarshalSourceConfigSchema: z.ZodType<SourceConfig> = z
  .object({
    catalog: z
      .lazy(() => unmarshalSourceCatalogConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    google_ads_config: z
      .lazy(() => unmarshalGoogleAdsConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    api_source_connector_config: z
      .lazy(() => unmarshalApiSourceConnectorConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.google_ads_config, d.api_source_connector_config].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'SourceConfig.ConnectorConfig: multiple oneof members set'}
  )
  .transform(d => ({
    catalog: d.catalog,
    connectorConfig:
      d.google_ads_config !== undefined
        ? {
            $case: 'googleAdsConfig' as const,
            googleAdsConfig: d.google_ads_config,
          }
        : d.api_source_connector_config !== undefined
          ? {
              $case: 'apiSourceConnectorConfig' as const,
              apiSourceConnectorConfig: d.api_source_connector_config,
            }
          : undefined,
  }));

export const unmarshalStackFrameSchema: z.ZodType<StackFrame> = z
  .object({
    declaring_class: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    method_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    file_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    line_number: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    declaringClass: d.declaring_class,
    methodName: d.method_name,
    fileName: d.file_name,
    lineNumber: d.line_number,
  }));

export const unmarshalStartUpdateRequestSchema: z.ZodType<StartUpdateRequest> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      full_refresh: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      cause: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      refresh_selection: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      full_refresh_selection: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      refresh_selection_by_path: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      full_refresh_selection_by_path: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      reset_checkpoint_selection: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      validate_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      test_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      test_options: z
        .lazy(() => unmarshalPipelineTestOptionsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      development: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      rewind_spec: z
        .lazy(() => unmarshalRewindSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      replace_where_overrides: z
        .array(z.lazy(() => unmarshalReplaceWhereOverrideSchema))
        .nullish()
        .transform(v => v ?? undefined),
      repair_requests: z
        .array(z.lazy(() => unmarshalRepairRequestSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
      fullRefresh: d.full_refresh,
      cause: d.cause,
      refreshSelection: d.refresh_selection,
      fullRefreshSelection: d.full_refresh_selection,
      refreshSelectionByPath: d.refresh_selection_by_path,
      fullRefreshSelectionByPath: d.full_refresh_selection_by_path,
      resetCheckpointSelection: d.reset_checkpoint_selection,
      validateOnly: d.validate_only,
      testOnly: d.test_only,
      testOptions: d.test_options,
      development: d.development,
      rewindSpec: d.rewind_spec,
      parameters: d.parameters,
      replaceWhereOverrides: d.replace_where_overrides,
      repairRequests: d.repair_requests,
    }));

export const unmarshalStartUpdateResponseSchema: z.ZodType<StartUpdateResponse> =
  z
    .object({
      update_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      updateId: d.update_id,
    }));

export const unmarshalStopPipelineRequestSchema: z.ZodType<StopPipelineRequest> =
  z
    .object({
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineId: d.pipeline_id,
    }));

export const unmarshalStopPipelineResponseSchema: z.ZodType<StopPipelineResponse> =
  z.object({});

export const unmarshalTikTokAdsOptionsSchema: z.ZodType<TikTokAdsOptions> = z
  .object({
    lookback_window_days: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    sync_start_date: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dimensions: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    metrics: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    report_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    data_level: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    query_lifetime: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    custom_report_options: z
      .lazy(() => unmarshalTikTokAdsOptions_TikTokAdsCustomReportOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    lookbackWindowDays: d.lookback_window_days,
    syncStartDate: d.sync_start_date,
    dimensions: d.dimensions,
    metrics: d.metrics,
    reportType: d.report_type,
    dataLevel: d.data_level,
    queryLifetime: d.query_lifetime,
    customReportOptions: d.custom_report_options,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalTikTokAdsOptions_TikTokAdsCustomReportOptionsSchema: z.ZodType<TikTokAdsOptions_TikTokAdsCustomReportOptions> =
  z
    .object({
      dimensions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      metrics: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      report_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      data_level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query_lifetime: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dimensions: d.dimensions,
      metrics: d.metrics,
      reportType: d.report_type,
      dataLevel: d.data_level,
      queryLifetime: d.query_lifetime,
    }));

export const unmarshalTransformerSchema: z.ZodType<Transformer> = z
  .object({
    format: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    json_options: z
      .lazy(() => unmarshalJsonTransformerOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    avro_options: z
      .lazy(() => unmarshalAvroTransformerOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    protobuf_options: z
      .lazy(() => unmarshalProtobufTransformerOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    input_column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    output_column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.json_options, d.avro_options, d.protobuf_options].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'Transformer.Config: multiple oneof members set'}
  )
  .transform(d => ({
    format: d.format,
    config:
      d.json_options !== undefined
        ? {$case: 'jsonOptions' as const, jsonOptions: d.json_options}
        : d.avro_options !== undefined
          ? {$case: 'avroOptions' as const, avroOptions: d.avro_options}
          : d.protobuf_options !== undefined
            ? {
                $case: 'protobufOptions' as const,
                protobufOptions: d.protobuf_options,
              }
            : undefined,
    inputColumn: d.input_column,
    outputColumn: d.output_column,
  }));

export const unmarshalTruncationSchema: z.ZodType<Truncation> = z
  .object({
    truncated_fields: z
      .array(z.lazy(() => unmarshalTruncation_TruncationDetailSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    truncatedFields: d.truncated_fields,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalTruncation_TruncationDetailSchema: z.ZodType<Truncation_TruncationDetail> =
  z
    .object({
      field_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fieldName: d.field_name,
    }));

export const unmarshalUpdateInfoSchema: z.ZodType<UpdateInfo> = z
  .object({
    pipeline_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    config: z
      .lazy(() => unmarshalPipelineSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cause: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cluster_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creation_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    full_refresh: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    refresh_selection: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    full_refresh_selection: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    refresh_selection_by_path: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    full_refresh_selection_by_path: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    validate_only: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parameters: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    test_only: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    pipelineId: d.pipeline_id,
    updateId: d.update_id,
    config: d.config,
    cause: d.cause,
    state: d.state,
    clusterId: d.cluster_id,
    creationTime: d.creation_time,
    fullRefresh: d.full_refresh,
    refreshSelection: d.refresh_selection,
    fullRefreshSelection: d.full_refresh_selection,
    refreshSelectionByPath: d.refresh_selection_by_path,
    fullRefreshSelectionByPath: d.full_refresh_selection_by_path,
    validateOnly: d.validate_only,
    mode: d.mode,
    parameters: d.parameters,
    testOnly: d.test_only,
  }));

export const unmarshalUpdateStateInfoSchema: z.ZodType<UpdateStateInfo> = z
  .object({
    update_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creation_time: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    updateId: d.update_id,
    state: d.state,
    creationTime: d.creation_time,
  }));

export const unmarshalZendeskSupportOptionsSchema: z.ZodType<ZendeskSupportOptions> =
  z
    .object({
      start_date: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      startDate: d.start_date,
    }));

export const marshalAdobeAnalyticsOptionsSchema: z.ZodType = z
  .object({
    aggregationWindow: z.string().optional(),
    syncStartDate: z.string().optional(),
    customReportOptions: z
      .lazy(
        () =>
          marshalAdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptionsSchema
      )
      .optional(),
  })
  .transform(d => ({
    aggregation_window: d.aggregationWindow,
    sync_start_date: d.syncStartDate,
    custom_report_options: d.customReportOptions,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptionsSchema: z.ZodType =
  z
    .object({
      includeAllReportSuites: z.boolean().optional(),
      includeSpecificReportSuites: z.array(z.string()).optional(),
      metrics: z.array(z.string()).optional(),
      calculatedMetrics: z.array(z.string()).optional(),
      dimensions: z.array(z.string()).optional(),
      segments: z.array(z.string()).optional(),
    })
    .transform(d => ({
      include_all_report_suites: d.includeAllReportSuites,
      include_specific_report_suites: d.includeSpecificReportSuites,
      metrics: d.metrics,
      calculated_metrics: d.calculatedMetrics,
      dimensions: d.dimensions,
      segments: d.segments,
    }));

export const marshalApiSourceConnectorConfigSchema: z.ZodType = z
  .object({
    configs: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    configs: d.configs,
  }));

export const marshalApiSourceConnectorOptionsSchema: z.ZodType = z
  .object({
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    options: d.options,
  }));

export const marshalApplyEnvironmentRequestSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
  }));

export const marshalApplyEnvironmentResponseSchema: z.ZodType = z.object({});

export const marshalAutoFullRefreshPolicySchema: z.ZodType = z
  .object({
    enabled: z.boolean().optional(),
    minIntervalHours: z.number().int().optional(),
  })
  .transform(d => ({
    enabled: d.enabled,
    min_interval_hours: d.minIntervalHours,
  }));

export const marshalAvroTransformerOptionsSchema: z.ZodType = z
  .object({
    schema: z.string().optional(),
    schemaFilePath: z.string().optional(),
    parseMode: z.string().optional(),
    schemaRegistry: z.lazy(() => marshalSchemaRegistryConfigSchema).optional(),
  })
  .transform(d => ({
    schema: d.schema,
    schema_file_path: d.schemaFilePath,
    parse_mode: d.parseMode,
    schema_registry: d.schemaRegistry,
  }));

export const marshalClonePipelineRequestSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    expectedLastModified: z.bigint().optional(),
    allowDuplicateNames: z.boolean().optional(),
    id: z.string().optional(),
    name: z.string().optional(),
    storage: z.string().optional(),
    configuration: z.record(z.string(), z.string()).optional(),
    clusters: z.array(z.lazy(() => marshalPipelineClusterSchema)).optional(),
    libraries: z.array(z.lazy(() => marshalPipelineLibrarySchema)).optional(),
    ingestionDefinition: z
      .lazy(() => marshalIngestionPipelineDefinitionSchema)
      .optional(),
    gatewayDefinition: z
      .lazy(() => marshalIngestionGatewayPipelineDefinitionSchema)
      .optional(),
    trigger: z.lazy(() => marshalPipelineTriggerSchema).optional(),
    target: z.string().optional(),
    schema: z.string().optional(),
    filters: z.lazy(() => marshalFiltersSchema).optional(),
    continuous: z.boolean().optional(),
    development: z.boolean().optional(),
    photon: z.boolean().optional(),
    edition: z.string().optional(),
    channel: z.string().optional(),
    catalog: z.string().optional(),
    notifications: z.array(z.lazy(() => marshalNotificationsSchema)).optional(),
    serverless: z.boolean().optional(),
    deployment: z.lazy(() => marshalPipelineDeploymentSchema).optional(),
    restartWindow: z.lazy(() => marshalRestartWindowSchema).optional(),
    budgetPolicyId: z.string().optional(),
    tags: z.record(z.string(), z.string()).optional(),
    eventLog: z.lazy(() => marshalEventLogSpecSchema).optional(),
    rootPath: z.string().optional(),
    environment: z.lazy(() => marshalPipelinesEnvironmentSchema).optional(),
    parentPath: z.string().optional(),
    usagePolicyId: z.string().optional(),
    serverlessComputeId: z.string().optional(),
    testing: z.lazy(() => marshalPipelineTestingSchema).optional(),
    cloneMode: z.string().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    expected_last_modified: d.expectedLastModified,
    allow_duplicate_names: d.allowDuplicateNames,
    id: d.id,
    name: d.name,
    storage: d.storage,
    configuration: d.configuration,
    clusters: d.clusters,
    libraries: d.libraries,
    ingestion_definition: d.ingestionDefinition,
    gateway_definition: d.gatewayDefinition,
    trigger: d.trigger,
    target: d.target,
    schema: d.schema,
    filters: d.filters,
    continuous: d.continuous,
    development: d.development,
    photon: d.photon,
    edition: d.edition,
    channel: d.channel,
    catalog: d.catalog,
    notifications: d.notifications,
    serverless: d.serverless,
    deployment: d.deployment,
    restart_window: d.restartWindow,
    budget_policy_id: d.budgetPolicyId,
    tags: d.tags,
    event_log: d.eventLog,
    root_path: d.rootPath,
    environment: d.environment,
    parent_path: d.parentPath,
    usage_policy_id: d.usagePolicyId,
    serverless_compute_id: d.serverlessComputeId,
    testing: d.testing,
    clone_mode: d.cloneMode,
  }));

export const marshalClonePipelineResponseSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
  }));

export const marshalConfluenceConnectorOptionsSchema: z.ZodType = z
  .object({
    includeConfluenceSpaces: z.array(z.string()).optional(),
  })
  .transform(d => ({
    include_confluence_spaces: d.includeConfluenceSpaces,
  }));

export const marshalConfluentSchemaRegistryOptionsSchema: z.ZodType = z
  .object({
    subject: z.string().optional(),
  })
  .transform(d => ({
    subject: d.subject,
  }));

export const marshalConnectionParametersSchema: z.ZodType = z
  .object({
    sourceCatalog: z.string().optional(),
  })
  .transform(d => ({
    source_catalog: d.sourceCatalog,
  }));

export const marshalConnectorOptionsSchema: z.ZodType = z
  .object({
    connectorOptions: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('googleAdsOptions'),
          googleAdsOptions: z.lazy(() => marshalGoogleAdsOptionsSchema),
        }),
        z.object({
          $case: z.literal('tiktokAdsOptions'),
          tiktokAdsOptions: z.lazy(() => marshalTikTokAdsOptionsSchema),
        }),
        z.object({
          $case: z.literal('sharepointOptions'),
          sharepointOptions: z.lazy(() => marshalSharepointOptionsSchema),
        }),
        z.object({
          $case: z.literal('gdriveOptions'),
          gdriveOptions: z.lazy(() => marshalGoogleDriveOptionsSchema),
        }),
        z.object({
          $case: z.literal('outlookOptions'),
          outlookOptions: z.lazy(() => marshalOutlookOptionsSchema),
        }),
        z.object({
          $case: z.literal('smartsheetOptions'),
          smartsheetOptions: z.lazy(() => marshalSmartsheetOptionsSchema),
        }),
        z.object({
          $case: z.literal('jiraOptions'),
          jiraOptions: z.lazy(() => marshalJiraConnectorOptionsSchema),
        }),
        z.object({
          $case: z.literal('confluenceOptions'),
          confluenceOptions: z.lazy(
            () => marshalConfluenceConnectorOptionsSchema
          ),
        }),
        z.object({
          $case: z.literal('metaAdsOptions'),
          metaAdsOptions: z.lazy(() => marshalMetaMarketingOptionsSchema),
        }),
        z.object({
          $case: z.literal('zendeskSupportOptions'),
          zendeskSupportOptions: z.lazy(
            () => marshalZendeskSupportOptionsSchema
          ),
        }),
        z.object({
          $case: z.literal('kafkaOptions'),
          kafkaOptions: z.lazy(() => marshalKafkaOptionsSchema),
        }),
        z.object({
          $case: z.literal('rabbitmqOptions'),
          rabbitmqOptions: z.lazy(() => marshalRabbitmqOptionsSchema),
        }),
        z.object({
          $case: z.literal('marketoOptions'),
          marketoOptions: z.lazy(() => marshalMarketoOptionsSchema),
        }),
        z.object({
          $case: z.literal('linkedinAdsOptions'),
          linkedinAdsOptions: z.lazy(() => marshalLinkedInAdsOptionsSchema),
        }),
        z.object({
          $case: z.literal('redditAdsOptions'),
          redditAdsOptions: z.lazy(() => marshalRedditAdsOptionsSchema),
        }),
        z.object({
          $case: z.literal('apiSourceConnectorOptions'),
          apiSourceConnectorOptions: z.lazy(
            () => marshalApiSourceConnectorOptionsSchema
          ),
        }),
        z.object({
          $case: z.literal('onedriveOptions'),
          onedriveOptions: z.lazy(() => marshalOneDriveOptionsSchema),
        }),
        z.object({
          $case: z.literal('adobeAnalyticsOptions'),
          adobeAnalyticsOptions: z.lazy(
            () => marshalAdobeAnalyticsOptionsSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.connectorOptions?.$case === 'googleAdsOptions' && {
      google_ads_options: d.connectorOptions.googleAdsOptions,
    }),
    ...(d.connectorOptions?.$case === 'tiktokAdsOptions' && {
      tiktok_ads_options: d.connectorOptions.tiktokAdsOptions,
    }),
    ...(d.connectorOptions?.$case === 'sharepointOptions' && {
      sharepoint_options: d.connectorOptions.sharepointOptions,
    }),
    ...(d.connectorOptions?.$case === 'gdriveOptions' && {
      gdrive_options: d.connectorOptions.gdriveOptions,
    }),
    ...(d.connectorOptions?.$case === 'outlookOptions' && {
      outlook_options: d.connectorOptions.outlookOptions,
    }),
    ...(d.connectorOptions?.$case === 'smartsheetOptions' && {
      smartsheet_options: d.connectorOptions.smartsheetOptions,
    }),
    ...(d.connectorOptions?.$case === 'jiraOptions' && {
      jira_options: d.connectorOptions.jiraOptions,
    }),
    ...(d.connectorOptions?.$case === 'confluenceOptions' && {
      confluence_options: d.connectorOptions.confluenceOptions,
    }),
    ...(d.connectorOptions?.$case === 'metaAdsOptions' && {
      meta_ads_options: d.connectorOptions.metaAdsOptions,
    }),
    ...(d.connectorOptions?.$case === 'zendeskSupportOptions' && {
      zendesk_support_options: d.connectorOptions.zendeskSupportOptions,
    }),
    ...(d.connectorOptions?.$case === 'kafkaOptions' && {
      kafka_options: d.connectorOptions.kafkaOptions,
    }),
    ...(d.connectorOptions?.$case === 'rabbitmqOptions' && {
      rabbitmq_options: d.connectorOptions.rabbitmqOptions,
    }),
    ...(d.connectorOptions?.$case === 'marketoOptions' && {
      marketo_options: d.connectorOptions.marketoOptions,
    }),
    ...(d.connectorOptions?.$case === 'linkedinAdsOptions' && {
      linkedin_ads_options: d.connectorOptions.linkedinAdsOptions,
    }),
    ...(d.connectorOptions?.$case === 'redditAdsOptions' && {
      reddit_ads_options: d.connectorOptions.redditAdsOptions,
    }),
    ...(d.connectorOptions?.$case === 'apiSourceConnectorOptions' && {
      api_source_connector_options:
        d.connectorOptions.apiSourceConnectorOptions,
    }),
    ...(d.connectorOptions?.$case === 'onedriveOptions' && {
      onedrive_options: d.connectorOptions.onedriveOptions,
    }),
    ...(d.connectorOptions?.$case === 'adobeAnalyticsOptions' && {
      adobe_analytics_options: d.connectorOptions.adobeAnalyticsOptions,
    }),
  }));

export const marshalCreatePipelineRequestSchema: z.ZodType = z
  .object({
    allowDuplicateNames: z.boolean().optional(),
    dryRun: z.boolean().optional(),
    runAs: z.lazy(() => marshalPipelinesJobRunAsSchema).optional(),
    parameters: z.record(z.string(), z.string()).optional(),
    id: z.string().optional(),
    name: z.string().optional(),
    storage: z.string().optional(),
    configuration: z.record(z.string(), z.string()).optional(),
    clusters: z.array(z.lazy(() => marshalPipelineClusterSchema)).optional(),
    libraries: z.array(z.lazy(() => marshalPipelineLibrarySchema)).optional(),
    ingestionDefinition: z
      .lazy(() => marshalIngestionPipelineDefinitionSchema)
      .optional(),
    gatewayDefinition: z
      .lazy(() => marshalIngestionGatewayPipelineDefinitionSchema)
      .optional(),
    trigger: z.lazy(() => marshalPipelineTriggerSchema).optional(),
    target: z.string().optional(),
    schema: z.string().optional(),
    filters: z.lazy(() => marshalFiltersSchema).optional(),
    continuous: z.boolean().optional(),
    development: z.boolean().optional(),
    photon: z.boolean().optional(),
    edition: z.string().optional(),
    channel: z.string().optional(),
    catalog: z.string().optional(),
    notifications: z.array(z.lazy(() => marshalNotificationsSchema)).optional(),
    serverless: z.boolean().optional(),
    deployment: z.lazy(() => marshalPipelineDeploymentSchema).optional(),
    restartWindow: z.lazy(() => marshalRestartWindowSchema).optional(),
    budgetPolicyId: z.string().optional(),
    tags: z.record(z.string(), z.string()).optional(),
    eventLog: z.lazy(() => marshalEventLogSpecSchema).optional(),
    rootPath: z.string().optional(),
    environment: z.lazy(() => marshalPipelinesEnvironmentSchema).optional(),
    parentPath: z.string().optional(),
    usagePolicyId: z.string().optional(),
    serverlessComputeId: z.string().optional(),
    testing: z.lazy(() => marshalPipelineTestingSchema).optional(),
  })
  .transform(d => ({
    allow_duplicate_names: d.allowDuplicateNames,
    dry_run: d.dryRun,
    run_as: d.runAs,
    parameters: d.parameters,
    id: d.id,
    name: d.name,
    storage: d.storage,
    configuration: d.configuration,
    clusters: d.clusters,
    libraries: d.libraries,
    ingestion_definition: d.ingestionDefinition,
    gateway_definition: d.gatewayDefinition,
    trigger: d.trigger,
    target: d.target,
    schema: d.schema,
    filters: d.filters,
    continuous: d.continuous,
    development: d.development,
    photon: d.photon,
    edition: d.edition,
    channel: d.channel,
    catalog: d.catalog,
    notifications: d.notifications,
    serverless: d.serverless,
    deployment: d.deployment,
    restart_window: d.restartWindow,
    budget_policy_id: d.budgetPolicyId,
    tags: d.tags,
    event_log: d.eventLog,
    root_path: d.rootPath,
    environment: d.environment,
    parent_path: d.parentPath,
    usage_policy_id: d.usagePolicyId,
    serverless_compute_id: d.serverlessComputeId,
    testing: d.testing,
  }));

export const marshalCreatePipelineResponseSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    effectiveSettings: z.lazy(() => marshalPipelineSpecSchema).optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    effective_settings: d.effectiveSettings,
  }));

export const marshalCronTriggerSchema: z.ZodType = z
  .object({
    quartzCronSchedule: z.string().optional(),
    timezoneId: z.string().optional(),
  })
  .transform(d => ({
    quartz_cron_schedule: d.quartzCronSchedule,
    timezone_id: d.timezoneId,
  }));

export const marshalDataPlaneIdSchema: z.ZodType = z
  .object({
    instance: z.string().optional(),
    seqNo: z.bigint().optional(),
  })
  .transform(d => ({
    instance: d.instance,
    seq_no: d.seqNo,
  }));

export const marshalDataStagingOptionsSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    volumeName: z.string().optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    volume_name: d.volumeName,
  }));

export const marshalDatasetSchema: z.ZodType = z
  .object({
    datasetType: z.string().optional(),
    isPrivate: z.boolean().optional(),
    inputFlows: z.array(z.string()).optional(),
  })
  .transform(d => ({
    dataset_type: d.datasetType,
    is_private: d.isPrivate,
    input_flows: d.inputFlows,
  }));

export const marshalDatasetTypeSchema: z.ZodType = z.object({});

export const marshalDeletePipelineRequestSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    force: z.boolean().optional(),
    cascade: z.boolean().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    force: d.force,
    cascade: d.cascade,
  }));

export const marshalDeletePipelineResponseSchema: z.ZodType = z.object({});

export const marshalEditPipelineRequestSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    allowDuplicateNames: z.boolean().optional(),
    expectedLastModified: z.bigint().optional(),
    runAs: z.lazy(() => marshalPipelinesJobRunAsSchema).optional(),
    parameters: z.record(z.string(), z.string()).optional(),
    id: z.string().optional(),
    name: z.string().optional(),
    storage: z.string().optional(),
    configuration: z.record(z.string(), z.string()).optional(),
    clusters: z.array(z.lazy(() => marshalPipelineClusterSchema)).optional(),
    libraries: z.array(z.lazy(() => marshalPipelineLibrarySchema)).optional(),
    ingestionDefinition: z
      .lazy(() => marshalIngestionPipelineDefinitionSchema)
      .optional(),
    gatewayDefinition: z
      .lazy(() => marshalIngestionGatewayPipelineDefinitionSchema)
      .optional(),
    trigger: z.lazy(() => marshalPipelineTriggerSchema).optional(),
    target: z.string().optional(),
    schema: z.string().optional(),
    filters: z.lazy(() => marshalFiltersSchema).optional(),
    continuous: z.boolean().optional(),
    development: z.boolean().optional(),
    photon: z.boolean().optional(),
    edition: z.string().optional(),
    channel: z.string().optional(),
    catalog: z.string().optional(),
    notifications: z.array(z.lazy(() => marshalNotificationsSchema)).optional(),
    serverless: z.boolean().optional(),
    deployment: z.lazy(() => marshalPipelineDeploymentSchema).optional(),
    restartWindow: z.lazy(() => marshalRestartWindowSchema).optional(),
    budgetPolicyId: z.string().optional(),
    tags: z.record(z.string(), z.string()).optional(),
    eventLog: z.lazy(() => marshalEventLogSpecSchema).optional(),
    rootPath: z.string().optional(),
    environment: z.lazy(() => marshalPipelinesEnvironmentSchema).optional(),
    parentPath: z.string().optional(),
    usagePolicyId: z.string().optional(),
    serverlessComputeId: z.string().optional(),
    testing: z.lazy(() => marshalPipelineTestingSchema).optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    allow_duplicate_names: d.allowDuplicateNames,
    expected_last_modified: d.expectedLastModified,
    run_as: d.runAs,
    parameters: d.parameters,
    id: d.id,
    name: d.name,
    storage: d.storage,
    configuration: d.configuration,
    clusters: d.clusters,
    libraries: d.libraries,
    ingestion_definition: d.ingestionDefinition,
    gateway_definition: d.gatewayDefinition,
    trigger: d.trigger,
    target: d.target,
    schema: d.schema,
    filters: d.filters,
    continuous: d.continuous,
    development: d.development,
    photon: d.photon,
    edition: d.edition,
    channel: d.channel,
    catalog: d.catalog,
    notifications: d.notifications,
    serverless: d.serverless,
    deployment: d.deployment,
    restart_window: d.restartWindow,
    budget_policy_id: d.budgetPolicyId,
    tags: d.tags,
    event_log: d.eventLog,
    root_path: d.rootPath,
    environment: d.environment,
    parent_path: d.parentPath,
    usage_policy_id: d.usagePolicyId,
    serverless_compute_id: d.serverlessComputeId,
    testing: d.testing,
  }));

export const marshalEditPipelineResponseSchema: z.ZodType = z.object({});

export const marshalErrorDetailSchema: z.ZodType = z
  .object({
    exceptions: z
      .array(z.lazy(() => marshalSerializedExceptionSchema))
      .optional(),
    fatal: z.boolean().optional(),
  })
  .transform(d => ({
    exceptions: d.exceptions,
    fatal: d.fatal,
  }));

export const marshalEventLogSpecSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    schema: z.string().optional(),
    catalog: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    schema: d.schema,
    catalog: d.catalog,
  }));

export const marshalFileFilterSchema: z.ZodType = z
  .object({
    filter: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('pathFilter'), pathFilter: z.string()}),
        z.object({
          $case: z.literal('modifiedBefore'),
          modifiedBefore: z.string(),
        }),
        z.object({
          $case: z.literal('modifiedAfter'),
          modifiedAfter: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.filter?.$case === 'pathFilter' && {path_filter: d.filter.pathFilter}),
    ...(d.filter?.$case === 'modifiedBefore' && {
      modified_before: d.filter.modifiedBefore,
    }),
    ...(d.filter?.$case === 'modifiedAfter' && {
      modified_after: d.filter.modifiedAfter,
    }),
  }));

export const marshalFileIngestionOptionsSchema: z.ZodType = z
  .object({
    format: z.string().optional(),
    fileFilters: z.array(z.lazy(() => marshalFileFilterSchema)).optional(),
    inferColumnTypes: z.boolean().optional(),
    schemaEvolutionMode: z.string().optional(),
    schemaHints: z.string().optional(),
    ignoreCorruptFiles: z.boolean().optional(),
    corruptRecordColumn: z.string().optional(),
    rescuedDataColumn: z.string().optional(),
    singleVariantColumn: z.string().optional(),
    readerCaseSensitive: z.boolean().optional(),
    formatOptions: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    format: d.format,
    file_filters: d.fileFilters,
    infer_column_types: d.inferColumnTypes,
    schema_evolution_mode: d.schemaEvolutionMode,
    schema_hints: d.schemaHints,
    ignore_corrupt_files: d.ignoreCorruptFiles,
    corrupt_record_column: d.corruptRecordColumn,
    rescued_data_column: d.rescuedDataColumn,
    single_variant_column: d.singleVariantColumn,
    reader_case_sensitive: d.readerCaseSensitive,
    format_options: d.formatOptions,
  }));

export const marshalFiltersSchema: z.ZodType = z
  .object({
    include: z.array(z.string()).optional(),
    exclude: z.array(z.string()).optional(),
  })
  .transform(d => ({
    include: d.include,
    exclude: d.exclude,
  }));

export const marshalFlowSchema: z.ZodType = z
  .object({
    flowType: z.string().optional(),
    inputDatasets: z.array(z.string()).optional(),
    outputDataset: z.string().optional(),
    outputSink: z.string().optional(),
  })
  .transform(d => ({
    flow_type: d.flowType,
    input_datasets: d.inputDatasets,
    output_dataset: d.outputDataset,
    output_sink: d.outputSink,
  }));

export const marshalGetPipelineRequestSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
  }));

export const marshalGetPipelineResponseSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    spec: z.lazy(() => marshalPipelineSpecSchema).optional(),
    state: z.string().optional(),
    cause: z.string().optional(),
    clusterId: z.string().optional(),
    name: z.string().optional(),
    health: z.string().optional(),
    creatorUserName: z.string().optional(),
    latestUpdates: z
      .array(z.lazy(() => marshalUpdateStateInfoSchema))
      .optional(),
    lastModified: z.bigint().optional(),
    runAsUserName: z.string().optional(),
    effectiveBudgetPolicyId: z.string().optional(),
    effectivePublishingMode: z.string().optional(),
    runAs: z.lazy(() => marshalPipelinesJobRunAsSchema).optional(),
    parameters: z.record(z.string(), z.string()).optional(),
    effectiveServerlessComputeId: z.string().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    spec: d.spec,
    state: d.state,
    cause: d.cause,
    cluster_id: d.clusterId,
    name: d.name,
    health: d.health,
    creator_user_name: d.creatorUserName,
    latest_updates: d.latestUpdates,
    last_modified: d.lastModified,
    run_as_user_name: d.runAsUserName,
    effective_budget_policy_id: d.effectiveBudgetPolicyId,
    effective_publishing_mode: d.effectivePublishingMode,
    run_as: d.runAs,
    parameters: d.parameters,
    effective_serverless_compute_id: d.effectiveServerlessComputeId,
  }));

export const marshalGetUpdateRequestSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    updateId: z.string().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    update_id: d.updateId,
  }));

export const marshalGetUpdateResponseSchema: z.ZodType = z
  .object({
    update: z.lazy(() => marshalUpdateInfoSchema).optional(),
  })
  .transform(d => ({
    update: d.update,
  }));

export const marshalGoogleAdsConfigSchema: z.ZodType = z
  .object({
    managerAccountId: z.string().optional(),
  })
  .transform(d => ({
    manager_account_id: d.managerAccountId,
  }));

export const marshalGoogleAdsCustomReportOptionsSchema: z.ZodType = z
  .object({
    resource: z.string().optional(),
    resourceFields: z.array(z.string()).optional(),
    segments: z.array(z.string()).optional(),
    metrics: z.array(z.string()).optional(),
  })
  .transform(d => ({
    resource: d.resource,
    resource_fields: d.resourceFields,
    segments: d.segments,
    metrics: d.metrics,
  }));

export const marshalGoogleAdsOptionsSchema: z.ZodType = z
  .object({
    managerAccountId: z.string().optional(),
    lookbackWindowDays: z.number().int().optional(),
    syncStartDate: z.string().optional(),
    customReportOptions: z
      .lazy(() => marshalGoogleAdsCustomReportOptionsSchema)
      .optional(),
  })
  .transform(d => ({
    manager_account_id: d.managerAccountId,
    lookback_window_days: d.lookbackWindowDays,
    sync_start_date: d.syncStartDate,
    custom_report_options: d.customReportOptions,
  }));

export const marshalGoogleDriveOptionsSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    entityType: z.string().optional(),
    fileIngestionOptions: z
      .lazy(() => marshalFileIngestionOptionsSchema)
      .optional(),
  })
  .transform(d => ({
    url: d.url,
    entity_type: d.entityType,
    file_ingestion_options: d.fileIngestionOptions,
  }));

export const marshalGraphElementSchema: z.ZodType = z
  .object({
    identifier: z.string().optional(),
    kind: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('dataset'),
          dataset: z.lazy(() => marshalDatasetSchema),
        }),
        z.object({
          $case: z.literal('sink'),
          sink: z.lazy(() => marshalSinkSchema),
        }),
        z.object({
          $case: z.literal('flow'),
          flow: z.lazy(() => marshalFlowSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    identifier: d.identifier,
    ...(d.kind?.$case === 'dataset' && {dataset: d.kind.dataset}),
    ...(d.kind?.$case === 'sink' && {sink: d.kind.sink}),
    ...(d.kind?.$case === 'flow' && {flow: d.kind.flow}),
  }));

export const marshalIngestionGatewayPipelineDefinitionSchema: z.ZodType = z
  .object({
    connectionName: z.string().optional(),
    connectionId: z.string().optional(),
    gatewayStorageCatalog: z.string().optional(),
    gatewayStorageSchema: z.string().optional(),
    gatewayStorageName: z.string().optional(),
    connectionParameters: z
      .lazy(() => marshalConnectionParametersSchema)
      .optional(),
  })
  .transform(d => ({
    connection_name: d.connectionName,
    connection_id: d.connectionId,
    gateway_storage_catalog: d.gatewayStorageCatalog,
    gateway_storage_schema: d.gatewayStorageSchema,
    gateway_storage_name: d.gatewayStorageName,
    connection_parameters: d.connectionParameters,
  }));

export const marshalIngestionPipelineDefinitionSchema: z.ZodType = z
  .object({
    source: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('connectionName'),
          connectionName: z.string(),
        }),
        z.object({
          $case: z.literal('ingestionGatewayId'),
          ingestionGatewayId: z.string(),
        }),
        z.object({
          $case: z.literal('ingestFromUcForeignCatalog'),
          ingestFromUcForeignCatalog: z.boolean(),
        }),
      ])
      .optional(),
    objects: z
      .array(
        z.lazy(() => marshalIngestionPipelineDefinition_IngestionConfigSchema)
      )
      .optional(),
    sourceType: z.string().optional(),
    tableConfiguration: z
      .lazy(() => marshalIngestionPipelineDefinition_TableSpecificConfigSchema)
      .optional(),
    netsuiteJarPath: z.string().optional(),
    sourceConfigurations: z
      .array(z.lazy(() => marshalSourceConfigSchema))
      .optional(),
    fullRefreshWindow: z
      .lazy(() => marshalOperationTimeWindowSchema)
      .optional(),
    connectorType: z.string().optional(),
    dataStagingOptions: z
      .lazy(() => marshalDataStagingOptionsSchema)
      .optional(),
  })
  .transform(d => ({
    ...(d.source?.$case === 'connectionName' && {
      connection_name: d.source.connectionName,
    }),
    ...(d.source?.$case === 'ingestionGatewayId' && {
      ingestion_gateway_id: d.source.ingestionGatewayId,
    }),
    ...(d.source?.$case === 'ingestFromUcForeignCatalog' && {
      ingest_from_uc_foreign_catalog: d.source.ingestFromUcForeignCatalog,
    }),
    objects: d.objects,
    source_type: d.sourceType,
    table_configuration: d.tableConfiguration,
    netsuite_jar_path: d.netsuiteJarPath,
    source_configurations: d.sourceConfigurations,
    full_refresh_window: d.fullRefreshWindow,
    connector_type: d.connectorType,
    data_staging_options: d.dataStagingOptions,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngestionPipelineDefinition_FanoutOptionsSchema: z.ZodType =
  z
    .object({
      fanoutBy: z.string().optional(),
      transforms: z.array(z.lazy(() => marshalTransformerSchema)).optional(),
    })
    .transform(d => ({
      fanout_by: d.fanoutBy,
      transforms: d.transforms,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngestionPipelineDefinition_IngestionConfigSchema: z.ZodType =
  z
    .object({
      sourceTables: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('schema'),
            schema: z.lazy(
              () => marshalIngestionPipelineDefinition_SchemaSpecSchema
            ),
          }),
          z.object({
            $case: z.literal('table'),
            table: z.lazy(
              () => marshalIngestionPipelineDefinition_TableSpecSchema
            ),
          }),
          z.object({
            $case: z.literal('report'),
            report: z.lazy(
              () => marshalIngestionPipelineDefinition_ReportSpecSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.sourceTables?.$case === 'schema' && {
        schema: d.sourceTables.schema,
      }),
      ...(d.sourceTables?.$case === 'table' && {table: d.sourceTables.table}),
      ...(d.sourceTables?.$case === 'report' && {
        report: d.sourceTables.report,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngestionPipelineDefinition_ReportSpecSchema: z.ZodType = z
  .object({
    sourceUrl: z.string().optional(),
    destinationCatalog: z.string().optional(),
    destinationSchema: z.string().optional(),
    destinationTable: z.string().optional(),
    tableConfiguration: z
      .lazy(() => marshalIngestionPipelineDefinition_TableSpecificConfigSchema)
      .optional(),
  })
  .transform(d => ({
    source_url: d.sourceUrl,
    destination_catalog: d.destinationCatalog,
    destination_schema: d.destinationSchema,
    destination_table: d.destinationTable,
    table_configuration: d.tableConfiguration,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngestionPipelineDefinition_SchemaSpecSchema: z.ZodType = z
  .object({
    sourceCatalog: z.string().optional(),
    sourceSchema: z.string().optional(),
    destinationCatalog: z.string().optional(),
    destinationSchema: z.string().optional(),
    tableConfiguration: z
      .lazy(() => marshalIngestionPipelineDefinition_TableSpecificConfigSchema)
      .optional(),
    connectorOptions: z.lazy(() => marshalConnectorOptionsSchema).optional(),
    fanoutOptions: z
      .lazy(() => marshalIngestionPipelineDefinition_FanoutOptionsSchema)
      .optional(),
  })
  .transform(d => ({
    source_catalog: d.sourceCatalog,
    source_schema: d.sourceSchema,
    destination_catalog: d.destinationCatalog,
    destination_schema: d.destinationSchema,
    table_configuration: d.tableConfiguration,
    connector_options: d.connectorOptions,
    fanout_options: d.fanoutOptions,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngestionPipelineDefinition_TableSpecSchema: z.ZodType = z
  .object({
    sourceCatalog: z.string().optional(),
    sourceSchema: z.string().optional(),
    sourceTable: z.string().optional(),
    destinationCatalog: z.string().optional(),
    destinationSchema: z.string().optional(),
    destinationTable: z.string().optional(),
    tableConfiguration: z
      .lazy(() => marshalIngestionPipelineDefinition_TableSpecificConfigSchema)
      .optional(),
    connectorOptions: z.lazy(() => marshalConnectorOptionsSchema).optional(),
  })
  .transform(d => ({
    source_catalog: d.sourceCatalog,
    source_schema: d.sourceSchema,
    source_table: d.sourceTable,
    destination_catalog: d.destinationCatalog,
    destination_schema: d.destinationSchema,
    destination_table: d.destinationTable,
    table_configuration: d.tableConfiguration,
    connector_options: d.connectorOptions,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngestionPipelineDefinition_TableSpecificConfigSchema: z.ZodType =
  z
    .object({
      scdType: z.string().optional(),
      primaryKeys: z.array(z.string()).optional(),
      sequenceBy: z.array(z.string()).optional(),
      includeColumns: z.array(z.string()).optional(),
      excludeColumns: z.array(z.string()).optional(),
      salesforceIncludeFormulaFields: z.boolean().optional(),
      workdayReportParameters: z
        .lazy(
          () => marshalIngestionPipelineDefinition_WorkdayReportParametersSchema
        )
        .optional(),
      rowFilter: z.string().optional(),
      queryBasedConnectorConfig: z
        .lazy(
          () =>
            marshalIngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfigSchema
        )
        .optional(),
      autoFullRefreshPolicy: z
        .lazy(() => marshalAutoFullRefreshPolicySchema)
        .optional(),
      tableProperties: z.record(z.string(), z.string()).optional(),
      enableAutoClustering: z.boolean().optional(),
      clusteringColumns: z.array(z.string()).optional(),
      sourceMetadataColumn: z.string().optional(),
    })
    .transform(d => ({
      scd_type: d.scdType,
      primary_keys: d.primaryKeys,
      sequence_by: d.sequenceBy,
      include_columns: d.includeColumns,
      exclude_columns: d.excludeColumns,
      salesforce_include_formula_fields: d.salesforceIncludeFormulaFields,
      workday_report_parameters: d.workdayReportParameters,
      row_filter: d.rowFilter,
      query_based_connector_config: d.queryBasedConnectorConfig,
      auto_full_refresh_policy: d.autoFullRefreshPolicy,
      table_properties: d.tableProperties,
      enable_auto_clustering: d.enableAutoClustering,
      clustering_columns: d.clusteringColumns,
      source_metadata_column: d.sourceMetadataColumn,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfigSchema: z.ZodType =
  z
    .object({
      cursorColumns: z.array(z.string()).optional(),
      deletionCondition: z.string().optional(),
      hardDeletionSyncMinIntervalInSeconds: z.bigint().optional(),
    })
    .transform(d => ({
      cursor_columns: d.cursorColumns,
      deletion_condition: d.deletionCondition,
      hard_deletion_sync_min_interval_in_seconds:
        d.hardDeletionSyncMinIntervalInSeconds,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngestionPipelineDefinition_WorkdayReportParametersSchema: z.ZodType =
  z
    .object({
      incremental: z.boolean().optional(),
      reportParameters: z
        .array(
          z.lazy(
            () =>
              marshalIngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValueSchema
          )
        )
        .optional(),
      parameters: z.record(z.string(), z.string()).optional(),
    })
    .transform(d => ({
      incremental: d.incremental,
      report_parameters: d.reportParameters,
      parameters: d.parameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValueSchema: z.ZodType =
  z
    .object({
      key: z.string().optional(),
      value: z.string().optional(),
    })
    .transform(d => ({
      key: d.key,
      value: d.value,
    }));

export const marshalJiraConnectorOptionsSchema: z.ZodType = z
  .object({
    includeJiraSpaces: z.array(z.string()).optional(),
  })
  .transform(d => ({
    include_jira_spaces: d.includeJiraSpaces,
  }));

export const marshalJsonTransformerOptionsSchema: z.ZodType = z
  .object({
    asVariant: z.boolean().optional(),
    schema: z.string().optional(),
    schemaFilePath: z.string().optional(),
    schemaEvolutionMode: z.string().optional(),
    schemaHints: z.string().optional(),
  })
  .transform(d => ({
    as_variant: d.asVariant,
    schema: d.schema,
    schema_file_path: d.schemaFilePath,
    schema_evolution_mode: d.schemaEvolutionMode,
    schema_hints: d.schemaHints,
  }));

export const marshalKafkaOptionsSchema: z.ZodType = z
  .object({
    topics: z.array(z.string()).optional(),
    topicPattern: z.string().optional(),
    keyTransformer: z.lazy(() => marshalTransformerSchema).optional(),
    valueTransformer: z.lazy(() => marshalTransformerSchema).optional(),
    startingOffset: z.string().optional(),
    maxOffsetsPerTrigger: z.bigint().optional(),
    clientConfig: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    topics: d.topics,
    topic_pattern: d.topicPattern,
    key_transformer: d.keyTransformer,
    value_transformer: d.valueTransformer,
    starting_offset: d.startingOffset,
    max_offsets_per_trigger: d.maxOffsetsPerTrigger,
    client_config: d.clientConfig,
  }));

export const marshalLinkedInAdsOptionsSchema: z.ZodType = z
  .object({
    syncStartDate: z.string().optional(),
    lookbackWindowDays: z.number().int().optional(),
    customReportOptions: z
      .lazy(
        () => marshalLinkedInAdsOptions_LinkedInAdsCustomReportOptionsSchema
      )
      .optional(),
  })
  .transform(d => ({
    sync_start_date: d.syncStartDate,
    lookback_window_days: d.lookbackWindowDays,
    custom_report_options: d.customReportOptions,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalLinkedInAdsOptions_LinkedInAdsCustomReportOptionsSchema: z.ZodType =
  z
    .object({
      finder: z.string().optional(),
      entityGranularity: z.array(z.string()).optional(),
      timeGranularity: z.string().optional(),
      metrics: z.array(z.string()).optional(),
    })
    .transform(d => ({
      finder: d.finder,
      entity_granularity: d.entityGranularity,
      time_granularity: d.timeGranularity,
      metrics: d.metrics,
    }));

export const marshalListGraphElementsRequestSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    updateId: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    update_id: d.updateId,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListGraphElementsResponseSchema: z.ZodType = z
  .object({
    graphElements: z.array(z.lazy(() => marshalGraphElementSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    graph_elements: d.graphElements,
    next_page_token: d.nextPageToken,
  }));

export const marshalListPipelineEventsRequestSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    pageToken: z.string().optional(),
    maxResults: z.number().int().optional(),
    orderBy: z.array(z.string()).optional(),
    filter: z.string().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    page_token: d.pageToken,
    max_results: d.maxResults,
    order_by: d.orderBy,
    filter: d.filter,
  }));

export const marshalListPipelineEventsResponseSchema: z.ZodType = z
  .object({
    events: z.array(z.lazy(() => marshalPipelineEventSchema)).optional(),
    nextPageToken: z.string().optional(),
    prevPageToken: z.string().optional(),
  })
  .transform(d => ({
    events: d.events,
    next_page_token: d.nextPageToken,
    prev_page_token: d.prevPageToken,
  }));

export const marshalListPipelinesRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    maxResults: z.number().int().optional(),
    orderBy: z.array(z.string()).optional(),
    filter: z.string().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    max_results: d.maxResults,
    order_by: d.orderBy,
    filter: d.filter,
  }));

export const marshalListPipelinesResponseSchema: z.ZodType = z
  .object({
    statuses: z.array(z.lazy(() => marshalPipelineStateInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    statuses: d.statuses,
    next_page_token: d.nextPageToken,
  }));

export const marshalListUpdatesRequestSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    pageToken: z.string().optional(),
    maxResults: z.number().int().optional(),
    untilUpdateId: z.string().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    page_token: d.pageToken,
    max_results: d.maxResults,
    until_update_id: d.untilUpdateId,
  }));

export const marshalListUpdatesResponseSchema: z.ZodType = z
  .object({
    updates: z.array(z.lazy(() => marshalUpdateInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
    prevPageToken: z.string().optional(),
  })
  .transform(d => ({
    updates: d.updates,
    next_page_token: d.nextPageToken,
    prev_page_token: d.prevPageToken,
  }));

export const marshalManualTriggerSchema: z.ZodType = z.object({});

export const marshalMarketoOptionsSchema: z.ZodType = z
  .object({
    syncStartDate: z.string().optional(),
  })
  .transform(d => ({
    sync_start_date: d.syncStartDate,
  }));

export const marshalMetaMarketingOptionsSchema: z.ZodType = z
  .object({
    level: z.string().optional(),
    breakdowns: z.array(z.string()).optional(),
    actionBreakdowns: z.array(z.string()).optional(),
    actionReportTime: z.string().optional(),
    startDate: z.string().optional(),
    customInsightsLookbackWindow: z.number().int().optional(),
    timeIncrement: z.string().optional(),
    actionAttributionWindows: z.array(z.string()).optional(),
    customReportOptions: z
      .lazy(
        () => marshalMetaMarketingOptions_MetaMarketingCustomReportOptionsSchema
      )
      .optional(),
  })
  .transform(d => ({
    level: d.level,
    breakdowns: d.breakdowns,
    action_breakdowns: d.actionBreakdowns,
    action_report_time: d.actionReportTime,
    start_date: d.startDate,
    custom_insights_lookback_window: d.customInsightsLookbackWindow,
    time_increment: d.timeIncrement,
    action_attribution_windows: d.actionAttributionWindows,
    custom_report_options: d.customReportOptions,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalMetaMarketingOptions_MetaMarketingCustomReportOptionsSchema: z.ZodType =
  z
    .object({
      level: z.string().optional(),
      breakdowns: z.array(z.string()).optional(),
      actionBreakdowns: z.array(z.string()).optional(),
      actionReportTime: z.string().optional(),
      timeIncrement: z.string().optional(),
      actionAttributionWindows: z.array(z.string()).optional(),
    })
    .transform(d => ({
      level: d.level,
      breakdowns: d.breakdowns,
      action_breakdowns: d.actionBreakdowns,
      action_report_time: d.actionReportTime,
      time_increment: d.timeIncrement,
      action_attribution_windows: d.actionAttributionWindows,
    }));

export const marshalNotebookLibrarySchema: z.ZodType = z
  .object({
    path: z.string().optional(),
  })
  .transform(d => ({
    path: d.path,
  }));

export const marshalNotificationsSchema: z.ZodType = z
  .object({
    emailRecipients: z.array(z.string()).optional(),
    alerts: z.array(z.string()).optional(),
  })
  .transform(d => ({
    email_recipients: d.emailRecipients,
    alerts: d.alerts,
  }));

export const marshalOneDriveOptionsSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    entityType: z.string().optional(),
    fileIngestionOptions: z
      .lazy(() => marshalFileIngestionOptionsSchema)
      .optional(),
  })
  .transform(d => ({
    url: d.url,
    entity_type: d.entityType,
    file_ingestion_options: d.fileIngestionOptions,
  }));

export const marshalOperationTimeWindowSchema: z.ZodType = z
  .object({
    startHour: z.number().int().optional(),
    daysOfWeek: z.array(z.string()).optional(),
    timeZoneId: z.string().optional(),
  })
  .transform(d => ({
    start_hour: d.startHour,
    days_of_week: d.daysOfWeek,
    time_zone_id: d.timeZoneId,
  }));

export const marshalOriginSchema: z.ZodType = z
  .object({
    cloud: z.string().optional(),
    region: z.string().optional(),
    orgId: z.bigint().optional(),
    pipelineId: z.string().optional(),
    pipelineName: z.string().optional(),
    clusterId: z.string().optional(),
    updateId: z.string().optional(),
    maintenanceId: z.string().optional(),
    tableId: z.string().optional(),
    datasetName: z.string().optional(),
    flowId: z.string().optional(),
    flowName: z.string().optional(),
    batchId: z.bigint().optional(),
    requestId: z.string().optional(),
    ucResourceId: z.string().optional(),
    host: z.string().optional(),
    materializationName: z.string().optional(),
    ingestionSourceConnectionName: z.string().optional(),
    ingestionSourceCatalogName: z.string().optional(),
    ingestionSourceSchemaName: z.string().optional(),
    ingestionSourceTableName: z.string().optional(),
    ingestionSourceTableVersion: z.string().optional(),
  })
  .transform(d => ({
    cloud: d.cloud,
    region: d.region,
    org_id: d.orgId,
    pipeline_id: d.pipelineId,
    pipeline_name: d.pipelineName,
    cluster_id: d.clusterId,
    update_id: d.updateId,
    maintenance_id: d.maintenanceId,
    table_id: d.tableId,
    dataset_name: d.datasetName,
    flow_id: d.flowId,
    flow_name: d.flowName,
    batch_id: d.batchId,
    request_id: d.requestId,
    uc_resource_id: d.ucResourceId,
    host: d.host,
    materialization_name: d.materializationName,
    ingestion_source_connection_name: d.ingestionSourceConnectionName,
    ingestion_source_catalog_name: d.ingestionSourceCatalogName,
    ingestion_source_schema_name: d.ingestionSourceSchemaName,
    ingestion_source_table_name: d.ingestionSourceTableName,
    ingestion_source_table_version: d.ingestionSourceTableVersion,
  }));

export const marshalOutlookOptionsSchema: z.ZodType = z
  .object({
    folderFilter: z.array(z.string()).optional(),
    senderFilter: z.array(z.string()).optional(),
    subjectFilter: z.array(z.string()).optional(),
    startDate: z.string().optional(),
    bodyFormat: z.string().optional(),
    attachmentMode: z.string().optional(),
    includeMailboxes: z.array(z.string()).optional(),
    includeFolders: z.array(z.string()).optional(),
    includeSenders: z.array(z.string()).optional(),
    includeSubjects: z.array(z.string()).optional(),
  })
  .transform(d => ({
    folder_filter: d.folderFilter,
    sender_filter: d.senderFilter,
    subject_filter: d.subjectFilter,
    start_date: d.startDate,
    body_format: d.bodyFormat,
    attachment_mode: d.attachmentMode,
    include_mailboxes: d.includeMailboxes,
    include_folders: d.includeFolders,
    include_senders: d.includeSenders,
    include_subjects: d.includeSubjects,
  }));

export const marshalPathPatternSchema: z.ZodType = z
  .object({
    include: z.string().optional(),
  })
  .transform(d => ({
    include: d.include,
  }));

export const marshalPipelineClusterSchema: z.ZodType = z
  .object({
    label: z.string().optional(),
    applyPolicyDefaultValues: z.boolean().optional(),
    sparkConf: z.record(z.string(), z.string()).optional(),
    awsAttributes: z.lazy(() => marshalPipelinesAwsAttributesSchema).optional(),
    azureAttributes: z
      .lazy(() => marshalPipelinesAzureAttributesSchema)
      .optional(),
    gcpAttributes: z.lazy(() => marshalPipelinesGcpAttributesSchema).optional(),
    nodeTypeId: z.string().optional(),
    driverNodeTypeId: z.string().optional(),
    sshPublicKeys: z.array(z.string()).optional(),
    customTags: z.record(z.string(), z.string()).optional(),
    clusterLogConf: z
      .lazy(() => marshalPipelinesClusterLogConfSchema)
      .optional(),
    sparkEnvVars: z.record(z.string(), z.string()).optional(),
    initScripts: z
      .array(z.lazy(() => marshalPipelinesInitScriptInfoSchema))
      .optional(),
    instancePoolId: z.string().optional(),
    policyId: z.string().optional(),
    enableLocalDiskEncryption: z.boolean().optional(),
    driverInstancePoolId: z.string().optional(),
    size: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('numWorkers'),
          numWorkers: z.number().int(),
        }),
        z.object({
          $case: z.literal('autoscale'),
          autoscale: z.lazy(() => marshalPipelinesAutoScaleSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    label: d.label,
    apply_policy_default_values: d.applyPolicyDefaultValues,
    spark_conf: d.sparkConf,
    aws_attributes: d.awsAttributes,
    azure_attributes: d.azureAttributes,
    gcp_attributes: d.gcpAttributes,
    node_type_id: d.nodeTypeId,
    driver_node_type_id: d.driverNodeTypeId,
    ssh_public_keys: d.sshPublicKeys,
    custom_tags: d.customTags,
    cluster_log_conf: d.clusterLogConf,
    spark_env_vars: d.sparkEnvVars,
    init_scripts: d.initScripts,
    instance_pool_id: d.instancePoolId,
    policy_id: d.policyId,
    enable_local_disk_encryption: d.enableLocalDiskEncryption,
    driver_instance_pool_id: d.driverInstancePoolId,
    ...(d.size?.$case === 'numWorkers' && {num_workers: d.size.numWorkers}),
    ...(d.size?.$case === 'autoscale' && {autoscale: d.size.autoscale}),
  }));

export const marshalPipelineDeploymentSchema: z.ZodType = z
  .object({
    kind: z.string().optional(),
    metadataFilePath: z.string().optional(),
    deploymentId: z.string().optional(),
    versionId: z.string().optional(),
  })
  .transform(d => ({
    kind: d.kind,
    metadata_file_path: d.metadataFilePath,
    deployment_id: d.deploymentId,
    version_id: d.versionId,
  }));

export const marshalPipelineEventSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    sequence: z.lazy(() => marshalSequencingSchema).optional(),
    origin: z.lazy(() => marshalOriginSchema).optional(),
    timestamp: z.string().optional(),
    message: z.string().optional(),
    level: z.string().optional(),
    error: z.lazy(() => marshalErrorDetailSchema).optional(),
    eventType: z.string().optional(),
    maturityLevel: z.string().optional(),
    truncation: z.lazy(() => marshalTruncationSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    sequence: d.sequence,
    origin: d.origin,
    timestamp: d.timestamp,
    message: d.message,
    level: d.level,
    error: d.error,
    event_type: d.eventType,
    maturity_level: d.maturityLevel,
    truncation: d.truncation,
  }));

export const marshalPipelineLibrarySchema: z.ZodType = z
  .object({
    lib: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('jar'), jar: z.string()}),
        z.object({
          $case: z.literal('maven'),
          maven: z.lazy(() => marshalPipelinesMavenLibrarySchema),
        }),
        z.object({$case: z.literal('whl'), whl: z.string()}),
        z.object({
          $case: z.literal('notebook'),
          notebook: z.lazy(() => marshalNotebookLibrarySchema),
        }),
        z.object({
          $case: z.literal('file'),
          file: z.lazy(() => marshalNotebookLibrarySchema),
        }),
        z.object({
          $case: z.literal('glob'),
          glob: z.lazy(() => marshalPathPatternSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.lib?.$case === 'jar' && {jar: d.lib.jar}),
    ...(d.lib?.$case === 'maven' && {maven: d.lib.maven}),
    ...(d.lib?.$case === 'whl' && {whl: d.lib.whl}),
    ...(d.lib?.$case === 'notebook' && {notebook: d.lib.notebook}),
    ...(d.lib?.$case === 'file' && {file: d.lib.file}),
    ...(d.lib?.$case === 'glob' && {glob: d.lib.glob}),
  }));

export const marshalPipelineSpecSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    name: z.string().optional(),
    storage: z.string().optional(),
    configuration: z.record(z.string(), z.string()).optional(),
    clusters: z.array(z.lazy(() => marshalPipelineClusterSchema)).optional(),
    libraries: z.array(z.lazy(() => marshalPipelineLibrarySchema)).optional(),
    ingestionDefinition: z
      .lazy(() => marshalIngestionPipelineDefinitionSchema)
      .optional(),
    gatewayDefinition: z
      .lazy(() => marshalIngestionGatewayPipelineDefinitionSchema)
      .optional(),
    trigger: z.lazy(() => marshalPipelineTriggerSchema).optional(),
    target: z.string().optional(),
    schema: z.string().optional(),
    filters: z.lazy(() => marshalFiltersSchema).optional(),
    continuous: z.boolean().optional(),
    development: z.boolean().optional(),
    photon: z.boolean().optional(),
    edition: z.string().optional(),
    channel: z.string().optional(),
    catalog: z.string().optional(),
    notifications: z.array(z.lazy(() => marshalNotificationsSchema)).optional(),
    serverless: z.boolean().optional(),
    deployment: z.lazy(() => marshalPipelineDeploymentSchema).optional(),
    restartWindow: z.lazy(() => marshalRestartWindowSchema).optional(),
    budgetPolicyId: z.string().optional(),
    tags: z.record(z.string(), z.string()).optional(),
    eventLog: z.lazy(() => marshalEventLogSpecSchema).optional(),
    rootPath: z.string().optional(),
    environment: z.lazy(() => marshalPipelinesEnvironmentSchema).optional(),
    parentPath: z.string().optional(),
    usagePolicyId: z.string().optional(),
    serverlessComputeId: z.string().optional(),
    testing: z.lazy(() => marshalPipelineTestingSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    name: d.name,
    storage: d.storage,
    configuration: d.configuration,
    clusters: d.clusters,
    libraries: d.libraries,
    ingestion_definition: d.ingestionDefinition,
    gateway_definition: d.gatewayDefinition,
    trigger: d.trigger,
    target: d.target,
    schema: d.schema,
    filters: d.filters,
    continuous: d.continuous,
    development: d.development,
    photon: d.photon,
    edition: d.edition,
    channel: d.channel,
    catalog: d.catalog,
    notifications: d.notifications,
    serverless: d.serverless,
    deployment: d.deployment,
    restart_window: d.restartWindow,
    budget_policy_id: d.budgetPolicyId,
    tags: d.tags,
    event_log: d.eventLog,
    root_path: d.rootPath,
    environment: d.environment,
    parent_path: d.parentPath,
    usage_policy_id: d.usagePolicyId,
    serverless_compute_id: d.serverlessComputeId,
    testing: d.testing,
  }));

export const marshalPipelineStateSchema: z.ZodType = z.object({});

export const marshalPipelineStateInfoSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    state: z.string().optional(),
    clusterId: z.string().optional(),
    name: z.string().optional(),
    latestUpdates: z
      .array(z.lazy(() => marshalUpdateStateInfoSchema))
      .optional(),
    creatorUserName: z.string().optional(),
    runAsUserName: z.string().optional(),
    health: z.string().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    state: d.state,
    cluster_id: d.clusterId,
    name: d.name,
    latest_updates: d.latestUpdates,
    creator_user_name: d.creatorUserName,
    run_as_user_name: d.runAsUserName,
    health: d.health,
  }));

export const marshalPipelineTestEnvironmentSchema: z.ZodType = z
  .object({
    dependencies: z.array(z.string()).optional(),
  })
  .transform(d => ({
    dependencies: d.dependencies,
  }));

export const marshalPipelineTestOptionsSchema: z.ZodType = z
  .object({
    testSelection: z.array(z.string()).optional(),
    pytestArgs: z.array(z.string()).optional(),
  })
  .transform(d => ({
    test_selection: d.testSelection,
    pytest_args: d.pytestArgs,
  }));

export const marshalPipelineTestSourceSchema: z.ZodType = z
  .object({
    source: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('glob'),
          glob: z.lazy(() => marshalPathPatternSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.source?.$case === 'glob' && {glob: d.source.glob}),
  }));

export const marshalPipelineTestingSchema: z.ZodType = z
  .object({
    sources: z.array(z.lazy(() => marshalPipelineTestSourceSchema)).optional(),
    environment: z.lazy(() => marshalPipelineTestEnvironmentSchema).optional(),
  })
  .transform(d => ({
    sources: d.sources,
    environment: d.environment,
  }));

export const marshalPipelineTriggerSchema: z.ZodType = z
  .object({
    trigger: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('manual'),
          manual: z.lazy(() => marshalManualTriggerSchema),
        }),
        z.object({
          $case: z.literal('cron'),
          cron: z.lazy(() => marshalCronTriggerSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.trigger?.$case === 'manual' && {manual: d.trigger.manual}),
    ...(d.trigger?.$case === 'cron' && {cron: d.trigger.cron}),
  }));

export const marshalPipelinesAutoScaleSchema: z.ZodType = z
  .object({
    minWorkers: z.number().int().optional(),
    maxWorkers: z.number().int().optional(),
    mode: z.string().optional(),
  })
  .transform(d => ({
    min_workers: d.minWorkers,
    max_workers: d.maxWorkers,
    mode: d.mode,
  }));

export const marshalPipelinesAwsAttributesSchema: z.ZodType = z
  .object({
    firstOnDemand: z.number().int().optional(),
    availability: z.string().optional(),
    zoneId: z.string().optional(),
    instanceProfileArn: z.string().optional(),
    spotBidPricePercent: z.number().int().optional(),
    ebsVolumeType: z.string().optional(),
    ebsVolumeCount: z.number().int().optional(),
    ebsVolumeSize: z.number().int().optional(),
    ebsVolumeIops: z.number().int().optional(),
    ebsVolumeThroughput: z.number().int().optional(),
  })
  .transform(d => ({
    first_on_demand: d.firstOnDemand,
    availability: d.availability,
    zone_id: d.zoneId,
    instance_profile_arn: d.instanceProfileArn,
    spot_bid_price_percent: d.spotBidPricePercent,
    ebs_volume_type: d.ebsVolumeType,
    ebs_volume_count: d.ebsVolumeCount,
    ebs_volume_size: d.ebsVolumeSize,
    ebs_volume_iops: d.ebsVolumeIops,
    ebs_volume_throughput: d.ebsVolumeThroughput,
  }));

export const marshalPipelinesAzureAttributesSchema: z.ZodType = z
  .object({
    firstOnDemand: z.number().int().optional(),
    availability: z.string().optional(),
    spotBidMaxPrice: z.number().optional(),
  })
  .transform(d => ({
    first_on_demand: d.firstOnDemand,
    availability: d.availability,
    spot_bid_max_price: d.spotBidMaxPrice,
  }));

export const marshalPipelinesClusterLogConfSchema: z.ZodType = z
  .object({
    storageInfo: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('dbfs'),
          dbfs: z.lazy(() => marshalPipelinesDbfsStorageInfoSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.storageInfo?.$case === 'dbfs' && {dbfs: d.storageInfo.dbfs}),
  }));

export const marshalPipelinesDbfsStorageInfoSchema: z.ZodType = z
  .object({
    destination: z.string().optional(),
  })
  .transform(d => ({
    destination: d.destination,
  }));

export const marshalPipelinesEnvironmentSchema: z.ZodType = z
  .object({
    dependencies: z.array(z.string()).optional(),
    environmentVersion: z.string().optional(),
  })
  .transform(d => ({
    dependencies: d.dependencies,
    environment_version: d.environmentVersion,
  }));

export const marshalPipelinesGcpAttributesSchema: z.ZodType = z
  .object({
    googleServiceAccount: z.string().optional(),
    bootDiskSize: z.number().int().optional(),
    availability: z.string().optional(),
    zoneId: z.string().optional(),
    localSsdCount: z.number().int().optional(),
  })
  .transform(d => ({
    google_service_account: d.googleServiceAccount,
    boot_disk_size: d.bootDiskSize,
    availability: d.availability,
    zone_id: d.zoneId,
    local_ssd_count: d.localSsdCount,
  }));

export const marshalPipelinesInitScriptInfoSchema: z.ZodType = z
  .object({
    storageInfo: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('dbfs'),
          dbfs: z.lazy(() => marshalPipelinesDbfsStorageInfoSchema),
        }),
        z.object({
          $case: z.literal('s3'),
          s3: z.lazy(() => marshalPipelinesS3StorageInfoSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.storageInfo?.$case === 'dbfs' && {dbfs: d.storageInfo.dbfs}),
    ...(d.storageInfo?.$case === 's3' && {s3: d.storageInfo.s3}),
  }));

export const marshalPipelinesJobRunAsSchema: z.ZodType = z
  .object({
    identity: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('userName'), userName: z.string()}),
        z.object({
          $case: z.literal('servicePrincipalName'),
          servicePrincipalName: z.string(),
        }),
        z.object({$case: z.literal('groupName'), groupName: z.string()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.identity?.$case === 'userName' && {user_name: d.identity.userName}),
    ...(d.identity?.$case === 'servicePrincipalName' && {
      service_principal_name: d.identity.servicePrincipalName,
    }),
    ...(d.identity?.$case === 'groupName' && {
      group_name: d.identity.groupName,
    }),
  }));

export const marshalPipelinesMavenLibrarySchema: z.ZodType = z
  .object({
    coordinates: z.string().optional(),
    repo: z.string().optional(),
    exclusions: z.array(z.string()).optional(),
  })
  .transform(d => ({
    coordinates: d.coordinates,
    repo: d.repo,
    exclusions: d.exclusions,
  }));

export const marshalPipelinesS3StorageInfoSchema: z.ZodType = z
  .object({
    destination: z.string().optional(),
    region: z.string().optional(),
    endpoint: z.string().optional(),
    enableEncryption: z.boolean().optional(),
    encryptionType: z.string().optional(),
    kmsKey: z.string().optional(),
    cannedAcl: z.string().optional(),
  })
  .transform(d => ({
    destination: d.destination,
    region: d.region,
    endpoint: d.endpoint,
    enable_encryption: d.enableEncryption,
    encryption_type: d.encryptionType,
    kms_key: d.kmsKey,
    canned_acl: d.cannedAcl,
  }));

export const marshalPostgresCatalogConfigSchema: z.ZodType = z
  .object({
    slotConfig: z.lazy(() => marshalPostgresSlotConfigSchema).optional(),
  })
  .transform(d => ({
    slot_config: d.slotConfig,
  }));

export const marshalPostgresSlotConfigSchema: z.ZodType = z
  .object({
    slotName: z.string().optional(),
    publicationName: z.string().optional(),
  })
  .transform(d => ({
    slot_name: d.slotName,
    publication_name: d.publicationName,
  }));

export const marshalProtobufTransformerOptionsSchema: z.ZodType = z
  .object({
    descFilePath: z.string().optional(),
    messageName: z.string().optional(),
    recursiveFieldsMaxDepth: z.number().int().optional(),
    parseMode: z.string().optional(),
    schemaRegistry: z.lazy(() => marshalSchemaRegistryConfigSchema).optional(),
  })
  .transform(d => ({
    desc_file_path: d.descFilePath,
    message_name: d.messageName,
    recursive_fields_max_depth: d.recursiveFieldsMaxDepth,
    parse_mode: d.parseMode,
    schema_registry: d.schemaRegistry,
  }));

export const marshalRabbitmqOptionsSchema: z.ZodType = z
  .object({
    queue: z.string().optional(),
  })
  .transform(d => ({
    queue: d.queue,
  }));

export const marshalRedditAdsOptionsSchema: z.ZodType = z
  .object({
    syncStartDate: z.string().optional(),
    lookbackWindowDays: z.number().int().optional(),
    customReportOptions: z
      .lazy(() => marshalRedditAdsOptions_RedditAdsCustomReportOptionsSchema)
      .optional(),
  })
  .transform(d => ({
    sync_start_date: d.syncStartDate,
    lookback_window_days: d.lookbackWindowDays,
    custom_report_options: d.customReportOptions,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalRedditAdsOptions_RedditAdsCustomReportOptionsSchema: z.ZodType =
  z
    .object({
      fields: z.array(z.string()).optional(),
      breakdowns: z.array(z.string()).optional(),
    })
    .transform(d => ({
      fields: d.fields,
      breakdowns: d.breakdowns,
    }));

export const marshalRepairRequestSchema: z.ZodType = z
  .object({
    tablesToRepair: z.array(z.string()).optional(),
    action: z.string().optional(),
    actionSpecificParams: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('repositionCursorParams'),
          repositionCursorParams: z.lazy(
            () => marshalRepositionCursorParamsSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    tables_to_repair: d.tablesToRepair,
    action: d.action,
    ...(d.actionSpecificParams?.$case === 'repositionCursorParams' && {
      reposition_cursor_params: d.actionSpecificParams.repositionCursorParams,
    }),
  }));

export const marshalReplaceWhereOverrideSchema: z.ZodType = z
  .object({
    flowName: z.string().optional(),
    predicateOverride: z.string().optional(),
  })
  .transform(d => ({
    flow_name: d.flowName,
    predicate_override: d.predicateOverride,
  }));

export const marshalRepositionCursorParamsSchema: z.ZodType = z
  .object({
    strategy: z.string().optional(),
  })
  .transform(d => ({
    strategy: d.strategy,
  }));

export const marshalRestartWindowSchema: z.ZodType = z
  .object({
    startHour: z.number().int().optional(),
    daysOfWeek: z.array(z.string()).optional(),
    timeZoneId: z.string().optional(),
  })
  .transform(d => ({
    start_hour: d.startHour,
    days_of_week: d.daysOfWeek,
    time_zone_id: d.timeZoneId,
  }));

export const marshalRewindDatasetSpecSchema: z.ZodType = z
  .object({
    identifier: z.string().optional(),
    cascade: z.boolean().optional(),
    resetCheckpoints: z.boolean().optional(),
  })
  .transform(d => ({
    identifier: d.identifier,
    cascade: d.cascade,
    reset_checkpoints: d.resetCheckpoints,
  }));

export const marshalRewindSpecSchema: z.ZodType = z
  .object({
    rewindTimestamp: z.string().optional(),
    dryRun: z.boolean().optional(),
    datasets: z.array(z.lazy(() => marshalRewindDatasetSpecSchema)).optional(),
  })
  .transform(d => ({
    rewind_timestamp: d.rewindTimestamp,
    dry_run: d.dryRun,
    datasets: d.datasets,
  }));

export const marshalScdTypeSchema: z.ZodType = z.object({});

export const marshalSchemaRegistryConfigSchema: z.ZodType = z
  .object({
    confluentOptions: z
      .lazy(() => marshalConfluentSchemaRegistryOptionsSchema)
      .optional(),
    protobufMessageName: z.string().optional(),
    connectionName: z.string().optional(),
  })
  .transform(d => ({
    confluent_options: d.confluentOptions,
    protobuf_message_name: d.protobufMessageName,
    connection_name: d.connectionName,
  }));

export const marshalSequencingSchema: z.ZodType = z
  .object({
    dataPlaneId: z.lazy(() => marshalDataPlaneIdSchema).optional(),
    controlPlaneSeqNo: z.bigint().optional(),
  })
  .transform(d => ({
    data_plane_id: d.dataPlaneId,
    control_plane_seq_no: d.controlPlaneSeqNo,
  }));

export const marshalSerializedExceptionSchema: z.ZodType = z
  .object({
    className: z.string().optional(),
    message: z.string().optional(),
    stack: z.array(z.lazy(() => marshalStackFrameSchema)).optional(),
  })
  .transform(d => ({
    class_name: d.className,
    message: d.message,
    stack: d.stack,
  }));

export const marshalSharepointOptionsSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    entityType: z.string().optional(),
    fileIngestionOptions: z
      .lazy(() => marshalFileIngestionOptionsSchema)
      .optional(),
  })
  .transform(d => ({
    url: d.url,
    entity_type: d.entityType,
    file_ingestion_options: d.fileIngestionOptions,
  }));

export const marshalSinkSchema: z.ZodType = z
  .object({
    format: z.string().optional(),
    inputFlows: z.array(z.string()).optional(),
  })
  .transform(d => ({
    format: d.format,
    input_flows: d.inputFlows,
  }));

export const marshalSmartsheetOptionsSchema: z.ZodType = z
  .object({
    enforceSchema: z.boolean().optional(),
  })
  .transform(d => ({
    enforce_schema: d.enforceSchema,
  }));

export const marshalSourceCatalogConfigSchema: z.ZodType = z
  .object({
    sourceCatalog: z.string().optional(),
    options: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('postgres'),
          postgres: z.lazy(() => marshalPostgresCatalogConfigSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    source_catalog: d.sourceCatalog,
    ...(d.options?.$case === 'postgres' && {postgres: d.options.postgres}),
  }));

export const marshalSourceConfigSchema: z.ZodType = z
  .object({
    catalog: z.lazy(() => marshalSourceCatalogConfigSchema).optional(),
    connectorConfig: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('googleAdsConfig'),
          googleAdsConfig: z.lazy(() => marshalGoogleAdsConfigSchema),
        }),
        z.object({
          $case: z.literal('apiSourceConnectorConfig'),
          apiSourceConnectorConfig: z.lazy(
            () => marshalApiSourceConnectorConfigSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    catalog: d.catalog,
    ...(d.connectorConfig?.$case === 'googleAdsConfig' && {
      google_ads_config: d.connectorConfig.googleAdsConfig,
    }),
    ...(d.connectorConfig?.$case === 'apiSourceConnectorConfig' && {
      api_source_connector_config: d.connectorConfig.apiSourceConnectorConfig,
    }),
  }));

export const marshalStackFrameSchema: z.ZodType = z
  .object({
    declaringClass: z.string().optional(),
    methodName: z.string().optional(),
    fileName: z.string().optional(),
    lineNumber: z.number().int().optional(),
  })
  .transform(d => ({
    declaring_class: d.declaringClass,
    method_name: d.methodName,
    file_name: d.fileName,
    line_number: d.lineNumber,
  }));

export const marshalStartUpdateRequestSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    fullRefresh: z.boolean().optional(),
    cause: z.string().optional(),
    refreshSelection: z.array(z.string()).optional(),
    fullRefreshSelection: z.array(z.string()).optional(),
    refreshSelectionByPath: z.array(z.string()).optional(),
    fullRefreshSelectionByPath: z.array(z.string()).optional(),
    resetCheckpointSelection: z.array(z.string()).optional(),
    validateOnly: z.boolean().optional(),
    testOnly: z.boolean().optional(),
    testOptions: z.lazy(() => marshalPipelineTestOptionsSchema).optional(),
    development: z.boolean().optional(),
    rewindSpec: z.lazy(() => marshalRewindSpecSchema).optional(),
    parameters: z.record(z.string(), z.string()).optional(),
    replaceWhereOverrides: z
      .array(z.lazy(() => marshalReplaceWhereOverrideSchema))
      .optional(),
    repairRequests: z
      .array(z.lazy(() => marshalRepairRequestSchema))
      .optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    full_refresh: d.fullRefresh,
    cause: d.cause,
    refresh_selection: d.refreshSelection,
    full_refresh_selection: d.fullRefreshSelection,
    refresh_selection_by_path: d.refreshSelectionByPath,
    full_refresh_selection_by_path: d.fullRefreshSelectionByPath,
    reset_checkpoint_selection: d.resetCheckpointSelection,
    validate_only: d.validateOnly,
    test_only: d.testOnly,
    test_options: d.testOptions,
    development: d.development,
    rewind_spec: d.rewindSpec,
    parameters: d.parameters,
    replace_where_overrides: d.replaceWhereOverrides,
    repair_requests: d.repairRequests,
  }));

export const marshalStartUpdateResponseSchema: z.ZodType = z
  .object({
    updateId: z.string().optional(),
  })
  .transform(d => ({
    update_id: d.updateId,
  }));

export const marshalStopPipelineRequestSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
  }));

export const marshalStopPipelineResponseSchema: z.ZodType = z.object({});

export const marshalTikTokAdsOptionsSchema: z.ZodType = z
  .object({
    lookbackWindowDays: z.number().int().optional(),
    syncStartDate: z.string().optional(),
    dimensions: z.array(z.string()).optional(),
    metrics: z.array(z.string()).optional(),
    reportType: z.string().optional(),
    dataLevel: z.string().optional(),
    queryLifetime: z.boolean().optional(),
    customReportOptions: z
      .lazy(() => marshalTikTokAdsOptions_TikTokAdsCustomReportOptionsSchema)
      .optional(),
  })
  .transform(d => ({
    lookback_window_days: d.lookbackWindowDays,
    sync_start_date: d.syncStartDate,
    dimensions: d.dimensions,
    metrics: d.metrics,
    report_type: d.reportType,
    data_level: d.dataLevel,
    query_lifetime: d.queryLifetime,
    custom_report_options: d.customReportOptions,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalTikTokAdsOptions_TikTokAdsCustomReportOptionsSchema: z.ZodType =
  z
    .object({
      dimensions: z.array(z.string()).optional(),
      metrics: z.array(z.string()).optional(),
      reportType: z.string().optional(),
      dataLevel: z.string().optional(),
      queryLifetime: z.boolean().optional(),
    })
    .transform(d => ({
      dimensions: d.dimensions,
      metrics: d.metrics,
      report_type: d.reportType,
      data_level: d.dataLevel,
      query_lifetime: d.queryLifetime,
    }));

export const marshalTransformerSchema: z.ZodType = z
  .object({
    format: z.string().optional(),
    config: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('jsonOptions'),
          jsonOptions: z.lazy(() => marshalJsonTransformerOptionsSchema),
        }),
        z.object({
          $case: z.literal('avroOptions'),
          avroOptions: z.lazy(() => marshalAvroTransformerOptionsSchema),
        }),
        z.object({
          $case: z.literal('protobufOptions'),
          protobufOptions: z.lazy(
            () => marshalProtobufTransformerOptionsSchema
          ),
        }),
      ])
      .optional(),
    inputColumn: z.string().optional(),
    outputColumn: z.string().optional(),
  })
  .transform(d => ({
    format: d.format,
    ...(d.config?.$case === 'jsonOptions' && {
      json_options: d.config.jsonOptions,
    }),
    ...(d.config?.$case === 'avroOptions' && {
      avro_options: d.config.avroOptions,
    }),
    ...(d.config?.$case === 'protobufOptions' && {
      protobuf_options: d.config.protobufOptions,
    }),
    input_column: d.inputColumn,
    output_column: d.outputColumn,
  }));

export const marshalTruncationSchema: z.ZodType = z
  .object({
    truncatedFields: z
      .array(z.lazy(() => marshalTruncation_TruncationDetailSchema))
      .optional(),
  })
  .transform(d => ({
    truncated_fields: d.truncatedFields,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalTruncation_TruncationDetailSchema: z.ZodType = z
  .object({
    fieldName: z.string().optional(),
  })
  .transform(d => ({
    field_name: d.fieldName,
  }));

export const marshalUpdateInfoSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    updateId: z.string().optional(),
    config: z.lazy(() => marshalPipelineSpecSchema).optional(),
    cause: z.string().optional(),
    state: z.string().optional(),
    clusterId: z.string().optional(),
    creationTime: z.bigint().optional(),
    fullRefresh: z.boolean().optional(),
    refreshSelection: z.array(z.string()).optional(),
    fullRefreshSelection: z.array(z.string()).optional(),
    refreshSelectionByPath: z.array(z.string()).optional(),
    fullRefreshSelectionByPath: z.array(z.string()).optional(),
    validateOnly: z.boolean().optional(),
    mode: z.string().optional(),
    parameters: z.record(z.string(), z.string()).optional(),
    testOnly: z.boolean().optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    update_id: d.updateId,
    config: d.config,
    cause: d.cause,
    state: d.state,
    cluster_id: d.clusterId,
    creation_time: d.creationTime,
    full_refresh: d.fullRefresh,
    refresh_selection: d.refreshSelection,
    full_refresh_selection: d.fullRefreshSelection,
    refresh_selection_by_path: d.refreshSelectionByPath,
    full_refresh_selection_by_path: d.fullRefreshSelectionByPath,
    validate_only: d.validateOnly,
    mode: d.mode,
    parameters: d.parameters,
    test_only: d.testOnly,
  }));

export const marshalUpdateStateInfoSchema: z.ZodType = z
  .object({
    updateId: z.string().optional(),
    state: z.string().optional(),
    creationTime: z.string().optional(),
  })
  .transform(d => ({
    update_id: d.updateId,
    state: d.state,
    creation_time: d.creationTime,
  }));

export const marshalZendeskSupportOptionsSchema: z.ZodType = z
  .object({
    startDate: z.string().optional(),
  })
  .transform(d => ({
    start_date: d.startDate,
  }));

/** Converts AdobeAnalyticsOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AdobeAnalyticsOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: AdobeAnalyticsOptions): string =>
    jsonBigint.stringify(marshalAdobeAnalyticsOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AdobeAnalyticsOptions =>
    unmarshalAdobeAnalyticsOptionsSchema.parse(parseJson(json)),
};

/** Converts AdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptions = {
  /** Returns the JSON of the message. */
  toJson: (
    message: AdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptions
  ): string =>
    jsonBigint.stringify(
      marshalAdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptionsSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): AdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptions =>
    unmarshalAdobeAnalyticsOptions_AdobeAnalyticsCustomReportOptionsSchema.parse(
      parseJson(json)
    ),
};

/** Converts ApiSourceConnectorConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ApiSourceConnectorConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ApiSourceConnectorConfig): string =>
    jsonBigint.stringify(marshalApiSourceConnectorConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ApiSourceConnectorConfig =>
    unmarshalApiSourceConnectorConfigSchema.parse(parseJson(json)),
};

/** Converts ApiSourceConnectorOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ApiSourceConnectorOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: ApiSourceConnectorOptions): string =>
    jsonBigint.stringify(marshalApiSourceConnectorOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ApiSourceConnectorOptions =>
    unmarshalApiSourceConnectorOptionsSchema.parse(parseJson(json)),
};

/** Converts ApplyEnvironmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ApplyEnvironmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ApplyEnvironmentRequest): string =>
    jsonBigint.stringify(marshalApplyEnvironmentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ApplyEnvironmentRequest =>
    unmarshalApplyEnvironmentRequestSchema.parse(parseJson(json)),
};

/** Converts ApplyEnvironmentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ApplyEnvironmentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ApplyEnvironmentResponse): string =>
    jsonBigint.stringify(marshalApplyEnvironmentResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ApplyEnvironmentResponse =>
    unmarshalApplyEnvironmentResponseSchema.parse(parseJson(json)),
};

/** Converts AutoFullRefreshPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AutoFullRefreshPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: AutoFullRefreshPolicy): string =>
    jsonBigint.stringify(marshalAutoFullRefreshPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AutoFullRefreshPolicy =>
    unmarshalAutoFullRefreshPolicySchema.parse(parseJson(json)),
};

/** Converts AvroTransformerOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AvroTransformerOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: AvroTransformerOptions): string =>
    jsonBigint.stringify(marshalAvroTransformerOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AvroTransformerOptions =>
    unmarshalAvroTransformerOptionsSchema.parse(parseJson(json)),
};

/** Converts ClonePipelineRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ClonePipelineRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ClonePipelineRequest): string =>
    jsonBigint.stringify(marshalClonePipelineRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ClonePipelineRequest =>
    unmarshalClonePipelineRequestSchema.parse(parseJson(json)),
};

/** Converts ClonePipelineResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ClonePipelineResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ClonePipelineResponse): string =>
    jsonBigint.stringify(marshalClonePipelineResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ClonePipelineResponse =>
    unmarshalClonePipelineResponseSchema.parse(parseJson(json)),
};

/** Converts ConfluenceConnectorOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ConfluenceConnectorOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: ConfluenceConnectorOptions): string =>
    jsonBigint.stringify(
      marshalConfluenceConnectorOptionsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ConfluenceConnectorOptions =>
    unmarshalConfluenceConnectorOptionsSchema.parse(parseJson(json)),
};

/** Converts ConfluentSchemaRegistryOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ConfluentSchemaRegistryOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: ConfluentSchemaRegistryOptions): string =>
    jsonBigint.stringify(
      marshalConfluentSchemaRegistryOptionsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ConfluentSchemaRegistryOptions =>
    unmarshalConfluentSchemaRegistryOptionsSchema.parse(parseJson(json)),
};

/** Converts ConnectionParameters messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ConnectionParameters = {
  /** Returns the JSON of the message. */
  toJson: (message: ConnectionParameters): string =>
    jsonBigint.stringify(marshalConnectionParametersSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ConnectionParameters =>
    unmarshalConnectionParametersSchema.parse(parseJson(json)),
};

/** Converts ConnectorOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ConnectorOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: ConnectorOptions): string =>
    jsonBigint.stringify(marshalConnectorOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ConnectorOptions =>
    unmarshalConnectorOptionsSchema.parse(parseJson(json)),
};

/** Converts CreatePipelineRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePipelineRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePipelineRequest): string =>
    jsonBigint.stringify(marshalCreatePipelineRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePipelineRequest =>
    unmarshalCreatePipelineRequestSchema.parse(parseJson(json)),
};

/** Converts CreatePipelineResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePipelineResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePipelineResponse): string =>
    jsonBigint.stringify(marshalCreatePipelineResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePipelineResponse =>
    unmarshalCreatePipelineResponseSchema.parse(parseJson(json)),
};

/** Converts CronTrigger messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CronTrigger = {
  /** Returns the JSON of the message. */
  toJson: (message: CronTrigger): string =>
    jsonBigint.stringify(marshalCronTriggerSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CronTrigger =>
    unmarshalCronTriggerSchema.parse(parseJson(json)),
};

/** Converts DataPlaneId messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DataPlaneId = {
  /** Returns the JSON of the message. */
  toJson: (message: DataPlaneId): string =>
    jsonBigint.stringify(marshalDataPlaneIdSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DataPlaneId =>
    unmarshalDataPlaneIdSchema.parse(parseJson(json)),
};

/** Converts DataStagingOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DataStagingOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: DataStagingOptions): string =>
    jsonBigint.stringify(marshalDataStagingOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DataStagingOptions =>
    unmarshalDataStagingOptionsSchema.parse(parseJson(json)),
};

/** Converts Dataset messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Dataset = {
  /** Returns the JSON of the message. */
  toJson: (message: Dataset): string =>
    jsonBigint.stringify(marshalDatasetSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Dataset =>
    unmarshalDatasetSchema.parse(parseJson(json)),
};

/** Converts DatasetType messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatasetType = {
  /** Returns the JSON of the message. */
  toJson: (message: DatasetType): string =>
    jsonBigint.stringify(marshalDatasetTypeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatasetType =>
    unmarshalDatasetTypeSchema.parse(parseJson(json)),
};

/** Converts DeletePipelineRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePipelineRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePipelineRequest): string =>
    jsonBigint.stringify(marshalDeletePipelineRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeletePipelineRequest =>
    unmarshalDeletePipelineRequestSchema.parse(parseJson(json)),
};

/** Converts DeletePipelineResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePipelineResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePipelineResponse): string =>
    jsonBigint.stringify(marshalDeletePipelineResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeletePipelineResponse =>
    unmarshalDeletePipelineResponseSchema.parse(parseJson(json)),
};

/** Converts EditPipelineRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EditPipelineRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: EditPipelineRequest): string =>
    jsonBigint.stringify(marshalEditPipelineRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EditPipelineRequest =>
    unmarshalEditPipelineRequestSchema.parse(parseJson(json)),
};

/** Converts EditPipelineResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EditPipelineResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: EditPipelineResponse): string =>
    jsonBigint.stringify(marshalEditPipelineResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EditPipelineResponse =>
    unmarshalEditPipelineResponseSchema.parse(parseJson(json)),
};

/** Converts ErrorDetail messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ErrorDetail = {
  /** Returns the JSON of the message. */
  toJson: (message: ErrorDetail): string =>
    jsonBigint.stringify(marshalErrorDetailSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ErrorDetail =>
    unmarshalErrorDetailSchema.parse(parseJson(json)),
};

/** Converts EventLogSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EventLogSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: EventLogSpec): string =>
    jsonBigint.stringify(marshalEventLogSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EventLogSpec =>
    unmarshalEventLogSpecSchema.parse(parseJson(json)),
};

/** Converts FileFilter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FileFilter = {
  /** Returns the JSON of the message. */
  toJson: (message: FileFilter): string =>
    jsonBigint.stringify(marshalFileFilterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FileFilter =>
    unmarshalFileFilterSchema.parse(parseJson(json)),
};

/** Converts FileIngestionOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FileIngestionOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: FileIngestionOptions): string =>
    jsonBigint.stringify(marshalFileIngestionOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FileIngestionOptions =>
    unmarshalFileIngestionOptionsSchema.parse(parseJson(json)),
};

/** Converts Filters messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Filters = {
  /** Returns the JSON of the message. */
  toJson: (message: Filters): string =>
    jsonBigint.stringify(marshalFiltersSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Filters =>
    unmarshalFiltersSchema.parse(parseJson(json)),
};

/** Converts Flow messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Flow = {
  /** Returns the JSON of the message. */
  toJson: (message: Flow): string =>
    jsonBigint.stringify(marshalFlowSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Flow => unmarshalFlowSchema.parse(parseJson(json)),
};

/** Converts GetPipelineRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPipelineRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPipelineRequest): string =>
    jsonBigint.stringify(marshalGetPipelineRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPipelineRequest =>
    unmarshalGetPipelineRequestSchema.parse(parseJson(json)),
};

/** Converts GetPipelineResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPipelineResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPipelineResponse): string =>
    jsonBigint.stringify(marshalGetPipelineResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPipelineResponse =>
    unmarshalGetPipelineResponseSchema.parse(parseJson(json)),
};

/** Converts GetUpdateRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetUpdateRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetUpdateRequest): string =>
    jsonBigint.stringify(marshalGetUpdateRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetUpdateRequest =>
    unmarshalGetUpdateRequestSchema.parse(parseJson(json)),
};

/** Converts GetUpdateResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetUpdateResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetUpdateResponse): string =>
    jsonBigint.stringify(marshalGetUpdateResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetUpdateResponse =>
    unmarshalGetUpdateResponseSchema.parse(parseJson(json)),
};

/** Converts GoogleAdsConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GoogleAdsConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: GoogleAdsConfig): string =>
    jsonBigint.stringify(marshalGoogleAdsConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GoogleAdsConfig =>
    unmarshalGoogleAdsConfigSchema.parse(parseJson(json)),
};

/** Converts GoogleAdsCustomReportOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GoogleAdsCustomReportOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: GoogleAdsCustomReportOptions): string =>
    jsonBigint.stringify(
      marshalGoogleAdsCustomReportOptionsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GoogleAdsCustomReportOptions =>
    unmarshalGoogleAdsCustomReportOptionsSchema.parse(parseJson(json)),
};

/** Converts GoogleAdsOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GoogleAdsOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: GoogleAdsOptions): string =>
    jsonBigint.stringify(marshalGoogleAdsOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GoogleAdsOptions =>
    unmarshalGoogleAdsOptionsSchema.parse(parseJson(json)),
};

/** Converts GoogleDriveOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GoogleDriveOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: GoogleDriveOptions): string =>
    jsonBigint.stringify(marshalGoogleDriveOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GoogleDriveOptions =>
    unmarshalGoogleDriveOptionsSchema.parse(parseJson(json)),
};

/** Converts GraphElement messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GraphElement = {
  /** Returns the JSON of the message. */
  toJson: (message: GraphElement): string =>
    jsonBigint.stringify(marshalGraphElementSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GraphElement =>
    unmarshalGraphElementSchema.parse(parseJson(json)),
};

/** Converts IngestionGatewayPipelineDefinition messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionGatewayPipelineDefinition = {
  /** Returns the JSON of the message. */
  toJson: (message: IngestionGatewayPipelineDefinition): string =>
    jsonBigint.stringify(
      marshalIngestionGatewayPipelineDefinitionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngestionGatewayPipelineDefinition =>
    unmarshalIngestionGatewayPipelineDefinitionSchema.parse(parseJson(json)),
};

/** Converts IngestionPipelineDefinition messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionPipelineDefinition = {
  /** Returns the JSON of the message. */
  toJson: (message: IngestionPipelineDefinition): string =>
    jsonBigint.stringify(
      marshalIngestionPipelineDefinitionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngestionPipelineDefinition =>
    unmarshalIngestionPipelineDefinitionSchema.parse(parseJson(json)),
};

/** Converts IngestionPipelineDefinition_FanoutOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionPipelineDefinition_FanoutOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: IngestionPipelineDefinition_FanoutOptions): string =>
    jsonBigint.stringify(
      marshalIngestionPipelineDefinition_FanoutOptionsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngestionPipelineDefinition_FanoutOptions =>
    unmarshalIngestionPipelineDefinition_FanoutOptionsSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngestionPipelineDefinition_IngestionConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionPipelineDefinition_IngestionConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: IngestionPipelineDefinition_IngestionConfig): string =>
    jsonBigint.stringify(
      marshalIngestionPipelineDefinition_IngestionConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngestionPipelineDefinition_IngestionConfig =>
    unmarshalIngestionPipelineDefinition_IngestionConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngestionPipelineDefinition_ReportSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionPipelineDefinition_ReportSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: IngestionPipelineDefinition_ReportSpec): string =>
    jsonBigint.stringify(
      marshalIngestionPipelineDefinition_ReportSpecSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngestionPipelineDefinition_ReportSpec =>
    unmarshalIngestionPipelineDefinition_ReportSpecSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngestionPipelineDefinition_SchemaSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionPipelineDefinition_SchemaSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: IngestionPipelineDefinition_SchemaSpec): string =>
    jsonBigint.stringify(
      marshalIngestionPipelineDefinition_SchemaSpecSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngestionPipelineDefinition_SchemaSpec =>
    unmarshalIngestionPipelineDefinition_SchemaSpecSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngestionPipelineDefinition_TableSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionPipelineDefinition_TableSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: IngestionPipelineDefinition_TableSpec): string =>
    jsonBigint.stringify(
      marshalIngestionPipelineDefinition_TableSpecSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngestionPipelineDefinition_TableSpec =>
    unmarshalIngestionPipelineDefinition_TableSpecSchema.parse(parseJson(json)),
};

/** Converts IngestionPipelineDefinition_TableSpecificConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionPipelineDefinition_TableSpecificConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: IngestionPipelineDefinition_TableSpecificConfig): string =>
    jsonBigint.stringify(
      marshalIngestionPipelineDefinition_TableSpecificConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngestionPipelineDefinition_TableSpecificConfig =>
    unmarshalIngestionPipelineDefinition_TableSpecificConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfig =
  {
    /** Returns the JSON of the message. */
    toJson: (
      message: IngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfig
    ): string =>
      jsonBigint.stringify(
        marshalIngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfigSchema.parse(
          message
        )
      ),
    /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
    fromJson: (
      json: string
    ): IngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfig =>
      unmarshalIngestionPipelineDefinition_TableSpecificConfig_QueryBasedConnectorConfigSchema.parse(
        parseJson(json)
      ),
  };

/** Converts IngestionPipelineDefinition_WorkdayReportParameters messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionPipelineDefinition_WorkdayReportParameters = {
  /** Returns the JSON of the message. */
  toJson: (
    message: IngestionPipelineDefinition_WorkdayReportParameters
  ): string =>
    jsonBigint.stringify(
      marshalIngestionPipelineDefinition_WorkdayReportParametersSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): IngestionPipelineDefinition_WorkdayReportParameters =>
    unmarshalIngestionPipelineDefinition_WorkdayReportParametersSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValue =
  {
    /** Returns the JSON of the message. */
    toJson: (
      message: IngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValue
    ): string =>
      jsonBigint.stringify(
        marshalIngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValueSchema.parse(
          message
        )
      ),
    /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
    fromJson: (
      json: string
    ): IngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValue =>
      unmarshalIngestionPipelineDefinition_WorkdayReportParameters_QueryKeyValueSchema.parse(
        parseJson(json)
      ),
  };

/** Converts JiraConnectorOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JiraConnectorOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: JiraConnectorOptions): string =>
    jsonBigint.stringify(marshalJiraConnectorOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JiraConnectorOptions =>
    unmarshalJiraConnectorOptionsSchema.parse(parseJson(json)),
};

/** Converts JsonTransformerOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JsonTransformerOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: JsonTransformerOptions): string =>
    jsonBigint.stringify(marshalJsonTransformerOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JsonTransformerOptions =>
    unmarshalJsonTransformerOptionsSchema.parse(parseJson(json)),
};

/** Converts KafkaOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const KafkaOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: KafkaOptions): string =>
    jsonBigint.stringify(marshalKafkaOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): KafkaOptions =>
    unmarshalKafkaOptionsSchema.parse(parseJson(json)),
};

/** Converts LinkedInAdsOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LinkedInAdsOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: LinkedInAdsOptions): string =>
    jsonBigint.stringify(marshalLinkedInAdsOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LinkedInAdsOptions =>
    unmarshalLinkedInAdsOptionsSchema.parse(parseJson(json)),
};

/** Converts LinkedInAdsOptions_LinkedInAdsCustomReportOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LinkedInAdsOptions_LinkedInAdsCustomReportOptions = {
  /** Returns the JSON of the message. */
  toJson: (
    message: LinkedInAdsOptions_LinkedInAdsCustomReportOptions
  ): string =>
    jsonBigint.stringify(
      marshalLinkedInAdsOptions_LinkedInAdsCustomReportOptionsSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LinkedInAdsOptions_LinkedInAdsCustomReportOptions =>
    unmarshalLinkedInAdsOptions_LinkedInAdsCustomReportOptionsSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListGraphElementsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListGraphElementsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListGraphElementsRequest): string =>
    jsonBigint.stringify(marshalListGraphElementsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListGraphElementsRequest =>
    unmarshalListGraphElementsRequestSchema.parse(parseJson(json)),
};

/** Converts ListGraphElementsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListGraphElementsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListGraphElementsResponse): string =>
    jsonBigint.stringify(marshalListGraphElementsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListGraphElementsResponse =>
    unmarshalListGraphElementsResponseSchema.parse(parseJson(json)),
};

/** Converts ListPipelineEventsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPipelineEventsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPipelineEventsRequest): string =>
    jsonBigint.stringify(marshalListPipelineEventsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPipelineEventsRequest =>
    unmarshalListPipelineEventsRequestSchema.parse(parseJson(json)),
};

/** Converts ListPipelineEventsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPipelineEventsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPipelineEventsResponse): string =>
    jsonBigint.stringify(
      marshalListPipelineEventsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPipelineEventsResponse =>
    unmarshalListPipelineEventsResponseSchema.parse(parseJson(json)),
};

/** Converts ListPipelinesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPipelinesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPipelinesRequest): string =>
    jsonBigint.stringify(marshalListPipelinesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPipelinesRequest =>
    unmarshalListPipelinesRequestSchema.parse(parseJson(json)),
};

/** Converts ListPipelinesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPipelinesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPipelinesResponse): string =>
    jsonBigint.stringify(marshalListPipelinesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPipelinesResponse =>
    unmarshalListPipelinesResponseSchema.parse(parseJson(json)),
};

/** Converts ListUpdatesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListUpdatesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListUpdatesRequest): string =>
    jsonBigint.stringify(marshalListUpdatesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListUpdatesRequest =>
    unmarshalListUpdatesRequestSchema.parse(parseJson(json)),
};

/** Converts ListUpdatesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListUpdatesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListUpdatesResponse): string =>
    jsonBigint.stringify(marshalListUpdatesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListUpdatesResponse =>
    unmarshalListUpdatesResponseSchema.parse(parseJson(json)),
};

/** Converts ManualTrigger messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ManualTrigger = {
  /** Returns the JSON of the message. */
  toJson: (message: ManualTrigger): string =>
    jsonBigint.stringify(marshalManualTriggerSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ManualTrigger =>
    unmarshalManualTriggerSchema.parse(parseJson(json)),
};

/** Converts MarketoOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MarketoOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: MarketoOptions): string =>
    jsonBigint.stringify(marshalMarketoOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MarketoOptions =>
    unmarshalMarketoOptionsSchema.parse(parseJson(json)),
};

/** Converts MetaMarketingOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MetaMarketingOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: MetaMarketingOptions): string =>
    jsonBigint.stringify(marshalMetaMarketingOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MetaMarketingOptions =>
    unmarshalMetaMarketingOptionsSchema.parse(parseJson(json)),
};

/** Converts MetaMarketingOptions_MetaMarketingCustomReportOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MetaMarketingOptions_MetaMarketingCustomReportOptions = {
  /** Returns the JSON of the message. */
  toJson: (
    message: MetaMarketingOptions_MetaMarketingCustomReportOptions
  ): string =>
    jsonBigint.stringify(
      marshalMetaMarketingOptions_MetaMarketingCustomReportOptionsSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): MetaMarketingOptions_MetaMarketingCustomReportOptions =>
    unmarshalMetaMarketingOptions_MetaMarketingCustomReportOptionsSchema.parse(
      parseJson(json)
    ),
};

/** Converts NotebookLibrary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NotebookLibrary = {
  /** Returns the JSON of the message. */
  toJson: (message: NotebookLibrary): string =>
    jsonBigint.stringify(marshalNotebookLibrarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NotebookLibrary =>
    unmarshalNotebookLibrarySchema.parse(parseJson(json)),
};

/** Converts Notifications messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Notifications = {
  /** Returns the JSON of the message. */
  toJson: (message: Notifications): string =>
    jsonBigint.stringify(marshalNotificationsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Notifications =>
    unmarshalNotificationsSchema.parse(parseJson(json)),
};

/** Converts OneDriveOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OneDriveOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: OneDriveOptions): string =>
    jsonBigint.stringify(marshalOneDriveOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OneDriveOptions =>
    unmarshalOneDriveOptionsSchema.parse(parseJson(json)),
};

/** Converts OperationTimeWindow messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OperationTimeWindow = {
  /** Returns the JSON of the message. */
  toJson: (message: OperationTimeWindow): string =>
    jsonBigint.stringify(marshalOperationTimeWindowSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OperationTimeWindow =>
    unmarshalOperationTimeWindowSchema.parse(parseJson(json)),
};

/** Converts Origin messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Origin = {
  /** Returns the JSON of the message. */
  toJson: (message: Origin): string =>
    jsonBigint.stringify(marshalOriginSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Origin =>
    unmarshalOriginSchema.parse(parseJson(json)),
};

/** Converts OutlookOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OutlookOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: OutlookOptions): string =>
    jsonBigint.stringify(marshalOutlookOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OutlookOptions =>
    unmarshalOutlookOptionsSchema.parse(parseJson(json)),
};

/** Converts PathPattern messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PathPattern = {
  /** Returns the JSON of the message. */
  toJson: (message: PathPattern): string =>
    jsonBigint.stringify(marshalPathPatternSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PathPattern =>
    unmarshalPathPatternSchema.parse(parseJson(json)),
};

/** Converts PipelineCluster messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineCluster = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineCluster): string =>
    jsonBigint.stringify(marshalPipelineClusterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineCluster =>
    unmarshalPipelineClusterSchema.parse(parseJson(json)),
};

/** Converts PipelineDeployment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineDeployment = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineDeployment): string =>
    jsonBigint.stringify(marshalPipelineDeploymentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineDeployment =>
    unmarshalPipelineDeploymentSchema.parse(parseJson(json)),
};

/** Converts PipelineEvent messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineEvent = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineEvent): string =>
    jsonBigint.stringify(marshalPipelineEventSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineEvent =>
    unmarshalPipelineEventSchema.parse(parseJson(json)),
};

/** Converts PipelineLibrary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineLibrary = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineLibrary): string =>
    jsonBigint.stringify(marshalPipelineLibrarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineLibrary =>
    unmarshalPipelineLibrarySchema.parse(parseJson(json)),
};

/** Converts PipelineSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineSpec): string =>
    jsonBigint.stringify(marshalPipelineSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineSpec =>
    unmarshalPipelineSpecSchema.parse(parseJson(json)),
};

/** Converts PipelineState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineState = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineState): string =>
    jsonBigint.stringify(marshalPipelineStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineState =>
    unmarshalPipelineStateSchema.parse(parseJson(json)),
};

/** Converts PipelineStateInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineStateInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineStateInfo): string =>
    jsonBigint.stringify(marshalPipelineStateInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineStateInfo =>
    unmarshalPipelineStateInfoSchema.parse(parseJson(json)),
};

/** Converts PipelineTestEnvironment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineTestEnvironment = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineTestEnvironment): string =>
    jsonBigint.stringify(marshalPipelineTestEnvironmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineTestEnvironment =>
    unmarshalPipelineTestEnvironmentSchema.parse(parseJson(json)),
};

/** Converts PipelineTestOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineTestOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineTestOptions): string =>
    jsonBigint.stringify(marshalPipelineTestOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineTestOptions =>
    unmarshalPipelineTestOptionsSchema.parse(parseJson(json)),
};

/** Converts PipelineTestSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineTestSource = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineTestSource): string =>
    jsonBigint.stringify(marshalPipelineTestSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineTestSource =>
    unmarshalPipelineTestSourceSchema.parse(parseJson(json)),
};

/** Converts PipelineTesting messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineTesting = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineTesting): string =>
    jsonBigint.stringify(marshalPipelineTestingSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineTesting =>
    unmarshalPipelineTestingSchema.parse(parseJson(json)),
};

/** Converts PipelineTrigger messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineTrigger = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineTrigger): string =>
    jsonBigint.stringify(marshalPipelineTriggerSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineTrigger =>
    unmarshalPipelineTriggerSchema.parse(parseJson(json)),
};

/** Converts PipelinesAutoScale messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelinesAutoScale = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelinesAutoScale): string =>
    jsonBigint.stringify(marshalPipelinesAutoScaleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelinesAutoScale =>
    unmarshalPipelinesAutoScaleSchema.parse(parseJson(json)),
};

/** Converts PipelinesAwsAttributes messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelinesAwsAttributes = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelinesAwsAttributes): string =>
    jsonBigint.stringify(marshalPipelinesAwsAttributesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelinesAwsAttributes =>
    unmarshalPipelinesAwsAttributesSchema.parse(parseJson(json)),
};

/** Converts PipelinesAzureAttributes messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelinesAzureAttributes = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelinesAzureAttributes): string =>
    jsonBigint.stringify(marshalPipelinesAzureAttributesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelinesAzureAttributes =>
    unmarshalPipelinesAzureAttributesSchema.parse(parseJson(json)),
};

/** Converts PipelinesClusterLogConf messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelinesClusterLogConf = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelinesClusterLogConf): string =>
    jsonBigint.stringify(marshalPipelinesClusterLogConfSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelinesClusterLogConf =>
    unmarshalPipelinesClusterLogConfSchema.parse(parseJson(json)),
};

/** Converts PipelinesDbfsStorageInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelinesDbfsStorageInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelinesDbfsStorageInfo): string =>
    jsonBigint.stringify(marshalPipelinesDbfsStorageInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelinesDbfsStorageInfo =>
    unmarshalPipelinesDbfsStorageInfoSchema.parse(parseJson(json)),
};

/** Converts PipelinesEnvironment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelinesEnvironment = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelinesEnvironment): string =>
    jsonBigint.stringify(marshalPipelinesEnvironmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelinesEnvironment =>
    unmarshalPipelinesEnvironmentSchema.parse(parseJson(json)),
};

/** Converts PipelinesGcpAttributes messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelinesGcpAttributes = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelinesGcpAttributes): string =>
    jsonBigint.stringify(marshalPipelinesGcpAttributesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelinesGcpAttributes =>
    unmarshalPipelinesGcpAttributesSchema.parse(parseJson(json)),
};

/** Converts PipelinesInitScriptInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelinesInitScriptInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelinesInitScriptInfo): string =>
    jsonBigint.stringify(marshalPipelinesInitScriptInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelinesInitScriptInfo =>
    unmarshalPipelinesInitScriptInfoSchema.parse(parseJson(json)),
};

/** Converts PipelinesJobRunAs messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelinesJobRunAs = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelinesJobRunAs): string =>
    jsonBigint.stringify(marshalPipelinesJobRunAsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelinesJobRunAs =>
    unmarshalPipelinesJobRunAsSchema.parse(parseJson(json)),
};

/** Converts PipelinesMavenLibrary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelinesMavenLibrary = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelinesMavenLibrary): string =>
    jsonBigint.stringify(marshalPipelinesMavenLibrarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelinesMavenLibrary =>
    unmarshalPipelinesMavenLibrarySchema.parse(parseJson(json)),
};

/** Converts PipelinesS3StorageInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelinesS3StorageInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelinesS3StorageInfo): string =>
    jsonBigint.stringify(marshalPipelinesS3StorageInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelinesS3StorageInfo =>
    unmarshalPipelinesS3StorageInfoSchema.parse(parseJson(json)),
};

/** Converts PostgresCatalogConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PostgresCatalogConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: PostgresCatalogConfig): string =>
    jsonBigint.stringify(marshalPostgresCatalogConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PostgresCatalogConfig =>
    unmarshalPostgresCatalogConfigSchema.parse(parseJson(json)),
};

/** Converts PostgresSlotConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PostgresSlotConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: PostgresSlotConfig): string =>
    jsonBigint.stringify(marshalPostgresSlotConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PostgresSlotConfig =>
    unmarshalPostgresSlotConfigSchema.parse(parseJson(json)),
};

/** Converts ProtobufTransformerOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ProtobufTransformerOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: ProtobufTransformerOptions): string =>
    jsonBigint.stringify(
      marshalProtobufTransformerOptionsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ProtobufTransformerOptions =>
    unmarshalProtobufTransformerOptionsSchema.parse(parseJson(json)),
};

/** Converts RabbitmqOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RabbitmqOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: RabbitmqOptions): string =>
    jsonBigint.stringify(marshalRabbitmqOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RabbitmqOptions =>
    unmarshalRabbitmqOptionsSchema.parse(parseJson(json)),
};

/** Converts RedditAdsOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RedditAdsOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: RedditAdsOptions): string =>
    jsonBigint.stringify(marshalRedditAdsOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RedditAdsOptions =>
    unmarshalRedditAdsOptionsSchema.parse(parseJson(json)),
};

/** Converts RedditAdsOptions_RedditAdsCustomReportOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RedditAdsOptions_RedditAdsCustomReportOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: RedditAdsOptions_RedditAdsCustomReportOptions): string =>
    jsonBigint.stringify(
      marshalRedditAdsOptions_RedditAdsCustomReportOptionsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RedditAdsOptions_RedditAdsCustomReportOptions =>
    unmarshalRedditAdsOptions_RedditAdsCustomReportOptionsSchema.parse(
      parseJson(json)
    ),
};

/** Converts RepairRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RepairRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RepairRequest): string =>
    jsonBigint.stringify(marshalRepairRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RepairRequest =>
    unmarshalRepairRequestSchema.parse(parseJson(json)),
};

/** Converts ReplaceWhereOverride messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ReplaceWhereOverride = {
  /** Returns the JSON of the message. */
  toJson: (message: ReplaceWhereOverride): string =>
    jsonBigint.stringify(marshalReplaceWhereOverrideSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ReplaceWhereOverride =>
    unmarshalReplaceWhereOverrideSchema.parse(parseJson(json)),
};

/** Converts RepositionCursorParams messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RepositionCursorParams = {
  /** Returns the JSON of the message. */
  toJson: (message: RepositionCursorParams): string =>
    jsonBigint.stringify(marshalRepositionCursorParamsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RepositionCursorParams =>
    unmarshalRepositionCursorParamsSchema.parse(parseJson(json)),
};

/** Converts RestartWindow messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RestartWindow = {
  /** Returns the JSON of the message. */
  toJson: (message: RestartWindow): string =>
    jsonBigint.stringify(marshalRestartWindowSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RestartWindow =>
    unmarshalRestartWindowSchema.parse(parseJson(json)),
};

/** Converts RewindDatasetSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RewindDatasetSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: RewindDatasetSpec): string =>
    jsonBigint.stringify(marshalRewindDatasetSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RewindDatasetSpec =>
    unmarshalRewindDatasetSpecSchema.parse(parseJson(json)),
};

/** Converts RewindSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RewindSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: RewindSpec): string =>
    jsonBigint.stringify(marshalRewindSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RewindSpec =>
    unmarshalRewindSpecSchema.parse(parseJson(json)),
};

/** Converts ScdType messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ScdType = {
  /** Returns the JSON of the message. */
  toJson: (message: ScdType): string =>
    jsonBigint.stringify(marshalScdTypeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ScdType =>
    unmarshalScdTypeSchema.parse(parseJson(json)),
};

/** Converts SchemaRegistryConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SchemaRegistryConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: SchemaRegistryConfig): string =>
    jsonBigint.stringify(marshalSchemaRegistryConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SchemaRegistryConfig =>
    unmarshalSchemaRegistryConfigSchema.parse(parseJson(json)),
};

/** Converts Sequencing messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Sequencing = {
  /** Returns the JSON of the message. */
  toJson: (message: Sequencing): string =>
    jsonBigint.stringify(marshalSequencingSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Sequencing =>
    unmarshalSequencingSchema.parse(parseJson(json)),
};

/** Converts SerializedException messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SerializedException = {
  /** Returns the JSON of the message. */
  toJson: (message: SerializedException): string =>
    jsonBigint.stringify(marshalSerializedExceptionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SerializedException =>
    unmarshalSerializedExceptionSchema.parse(parseJson(json)),
};

/** Converts SharepointOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SharepointOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: SharepointOptions): string =>
    jsonBigint.stringify(marshalSharepointOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SharepointOptions =>
    unmarshalSharepointOptionsSchema.parse(parseJson(json)),
};

/** Converts Sink messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Sink = {
  /** Returns the JSON of the message. */
  toJson: (message: Sink): string =>
    jsonBigint.stringify(marshalSinkSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Sink => unmarshalSinkSchema.parse(parseJson(json)),
};

/** Converts SmartsheetOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SmartsheetOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: SmartsheetOptions): string =>
    jsonBigint.stringify(marshalSmartsheetOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SmartsheetOptions =>
    unmarshalSmartsheetOptionsSchema.parse(parseJson(json)),
};

/** Converts SourceCatalogConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SourceCatalogConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: SourceCatalogConfig): string =>
    jsonBigint.stringify(marshalSourceCatalogConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SourceCatalogConfig =>
    unmarshalSourceCatalogConfigSchema.parse(parseJson(json)),
};

/** Converts SourceConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SourceConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: SourceConfig): string =>
    jsonBigint.stringify(marshalSourceConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SourceConfig =>
    unmarshalSourceConfigSchema.parse(parseJson(json)),
};

/** Converts StackFrame messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StackFrame = {
  /** Returns the JSON of the message. */
  toJson: (message: StackFrame): string =>
    jsonBigint.stringify(marshalStackFrameSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StackFrame =>
    unmarshalStackFrameSchema.parse(parseJson(json)),
};

/** Converts StartUpdateRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StartUpdateRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: StartUpdateRequest): string =>
    jsonBigint.stringify(marshalStartUpdateRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StartUpdateRequest =>
    unmarshalStartUpdateRequestSchema.parse(parseJson(json)),
};

/** Converts StartUpdateResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StartUpdateResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: StartUpdateResponse): string =>
    jsonBigint.stringify(marshalStartUpdateResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StartUpdateResponse =>
    unmarshalStartUpdateResponseSchema.parse(parseJson(json)),
};

/** Converts StopPipelineRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StopPipelineRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: StopPipelineRequest): string =>
    jsonBigint.stringify(marshalStopPipelineRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StopPipelineRequest =>
    unmarshalStopPipelineRequestSchema.parse(parseJson(json)),
};

/** Converts StopPipelineResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StopPipelineResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: StopPipelineResponse): string =>
    jsonBigint.stringify(marshalStopPipelineResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StopPipelineResponse =>
    unmarshalStopPipelineResponseSchema.parse(parseJson(json)),
};

/** Converts TikTokAdsOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TikTokAdsOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: TikTokAdsOptions): string =>
    jsonBigint.stringify(marshalTikTokAdsOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TikTokAdsOptions =>
    unmarshalTikTokAdsOptionsSchema.parse(parseJson(json)),
};

/** Converts TikTokAdsOptions_TikTokAdsCustomReportOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TikTokAdsOptions_TikTokAdsCustomReportOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: TikTokAdsOptions_TikTokAdsCustomReportOptions): string =>
    jsonBigint.stringify(
      marshalTikTokAdsOptions_TikTokAdsCustomReportOptionsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TikTokAdsOptions_TikTokAdsCustomReportOptions =>
    unmarshalTikTokAdsOptions_TikTokAdsCustomReportOptionsSchema.parse(
      parseJson(json)
    ),
};

/** Converts Transformer messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Transformer = {
  /** Returns the JSON of the message. */
  toJson: (message: Transformer): string =>
    jsonBigint.stringify(marshalTransformerSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Transformer =>
    unmarshalTransformerSchema.parse(parseJson(json)),
};

/** Converts Truncation messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Truncation = {
  /** Returns the JSON of the message. */
  toJson: (message: Truncation): string =>
    jsonBigint.stringify(marshalTruncationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Truncation =>
    unmarshalTruncationSchema.parse(parseJson(json)),
};

/** Converts Truncation_TruncationDetail messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Truncation_TruncationDetail = {
  /** Returns the JSON of the message. */
  toJson: (message: Truncation_TruncationDetail): string =>
    jsonBigint.stringify(
      marshalTruncation_TruncationDetailSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Truncation_TruncationDetail =>
    unmarshalTruncation_TruncationDetailSchema.parse(parseJson(json)),
};

/** Converts UpdateInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateInfo): string =>
    jsonBigint.stringify(marshalUpdateInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateInfo =>
    unmarshalUpdateInfoSchema.parse(parseJson(json)),
};

/** Converts UpdateStateInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateStateInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateStateInfo): string =>
    jsonBigint.stringify(marshalUpdateStateInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateStateInfo =>
    unmarshalUpdateStateInfoSchema.parse(parseJson(json)),
};

/** Converts ZendeskSupportOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ZendeskSupportOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: ZendeskSupportOptions): string =>
    jsonBigint.stringify(marshalZendeskSupportOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ZendeskSupportOptions =>
    unmarshalZendeskSupportOptionsSchema.parse(parseJson(json)),
};
