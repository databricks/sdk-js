// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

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

/** The granularity for aggregating data into time windows based on their timestamp. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AggregationGranularity = {
  AGGREGATION_GRANULARITY_UNSPECIFIED: 'AGGREGATION_GRANULARITY_UNSPECIFIED',
  /** 5 minutes. */
  AGGREGATION_GRANULARITY_5_MINUTES: 'AGGREGATION_GRANULARITY_5_MINUTES',
  /** 30 minutes. */
  AGGREGATION_GRANULARITY_30_MINUTES: 'AGGREGATION_GRANULARITY_30_MINUTES',
  /** 1 hour. */
  AGGREGATION_GRANULARITY_1_HOUR: 'AGGREGATION_GRANULARITY_1_HOUR',
  /** 1 day. */
  AGGREGATION_GRANULARITY_1_DAY: 'AGGREGATION_GRANULARITY_1_DAY',
  /** 1 week. */
  AGGREGATION_GRANULARITY_1_WEEK: 'AGGREGATION_GRANULARITY_1_WEEK',
  /** 2 weeks. */
  AGGREGATION_GRANULARITY_2_WEEKS: 'AGGREGATION_GRANULARITY_2_WEEKS',
  /** 3 weeks. */
  AGGREGATION_GRANULARITY_3_WEEKS: 'AGGREGATION_GRANULARITY_3_WEEKS',
  /** 4 weeks. */
  AGGREGATION_GRANULARITY_4_WEEKS: 'AGGREGATION_GRANULARITY_4_WEEKS',
  /** 1 month. */
  AGGREGATION_GRANULARITY_1_MONTH: 'AGGREGATION_GRANULARITY_1_MONTH',
  /** 1 year. */
  AGGREGATION_GRANULARITY_1_YEAR: 'AGGREGATION_GRANULARITY_1_YEAR',
} as const;
export type AggregationGranularity =
  | (typeof AggregationGranularity)[keyof typeof AggregationGranularity]
  | (string & {});

/** The data quality monitoring workflow cron schedule pause status. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CronSchedulePauseStatus = {
  CRON_SCHEDULE_PAUSE_STATUS_UNSPECIFIED:
    'CRON_SCHEDULE_PAUSE_STATUS_UNSPECIFIED',
  /** The cron schedule is not paused. */
  CRON_SCHEDULE_PAUSE_STATUS_UNPAUSED: 'CRON_SCHEDULE_PAUSE_STATUS_UNPAUSED',
  /** The cron schedule is paused. */
  CRON_SCHEDULE_PAUSE_STATUS_PAUSED: 'CRON_SCHEDULE_PAUSE_STATUS_PAUSED',
} as const;
export type CronSchedulePauseStatus =
  | (typeof CronSchedulePauseStatus)[keyof typeof CronSchedulePauseStatus]
  | (string & {});

/** The custom metric type. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DataProfilingCustomMetricType = {
  DATA_PROFILING_CUSTOM_METRIC_TYPE_UNSPECIFIED:
    'DATA_PROFILING_CUSTOM_METRIC_TYPE_UNSPECIFIED',
  /** Only depend on the existing columns in the table. */
  DATA_PROFILING_CUSTOM_METRIC_TYPE_AGGREGATE:
    'DATA_PROFILING_CUSTOM_METRIC_TYPE_AGGREGATE',
  /** Only depend on previously computed aggregate metrics. */
  DATA_PROFILING_CUSTOM_METRIC_TYPE_DERIVED:
    'DATA_PROFILING_CUSTOM_METRIC_TYPE_DERIVED',
  /** Depend on previously computed aggregate or derived metrics. */
  DATA_PROFILING_CUSTOM_METRIC_TYPE_DRIFT:
    'DATA_PROFILING_CUSTOM_METRIC_TYPE_DRIFT',
} as const;
export type DataProfilingCustomMetricType =
  | (typeof DataProfilingCustomMetricType)[keyof typeof DataProfilingCustomMetricType]
  | (string & {});

/** The status of the data profiling monitor. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DataProfilingStatus = {
  DATA_PROFILING_STATUS_UNSPECIFIED: 'DATA_PROFILING_STATUS_UNSPECIFIED',
  DATA_PROFILING_STATUS_ACTIVE: 'DATA_PROFILING_STATUS_ACTIVE',
  DATA_PROFILING_STATUS_PENDING: 'DATA_PROFILING_STATUS_PENDING',
  DATA_PROFILING_STATUS_DELETE_PENDING: 'DATA_PROFILING_STATUS_DELETE_PENDING',
  DATA_PROFILING_STATUS_ERROR: 'DATA_PROFILING_STATUS_ERROR',
  DATA_PROFILING_STATUS_FAILED: 'DATA_PROFILING_STATUS_FAILED',
} as const;
export type DataProfilingStatus =
  | (typeof DataProfilingStatus)[keyof typeof DataProfilingStatus]
  | (string & {});

/** Inference problem type the model aims to solve. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const InferenceProblemType = {
  INFERENCE_PROBLEM_TYPE_UNSPECIFIED: 'INFERENCE_PROBLEM_TYPE_UNSPECIFIED',
  /** Classification inference problem. */
  INFERENCE_PROBLEM_TYPE_CLASSIFICATION:
    'INFERENCE_PROBLEM_TYPE_CLASSIFICATION',
  /** Regression inference problem. */
  INFERENCE_PROBLEM_TYPE_REGRESSION: 'INFERENCE_PROBLEM_TYPE_REGRESSION',
} as const;
export type InferenceProblemType =
  | (typeof InferenceProblemType)[keyof typeof InferenceProblemType]
  | (string & {});

/** The state of the refresh. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RefreshState = {
  MONITOR_REFRESH_STATE_UNKNOWN: 'MONITOR_REFRESH_STATE_UNKNOWN',
  /** The refresh is pending. */
  MONITOR_REFRESH_STATE_PENDING: 'MONITOR_REFRESH_STATE_PENDING',
  /** The refresh is running. */
  MONITOR_REFRESH_STATE_RUNNING: 'MONITOR_REFRESH_STATE_RUNNING',
  /** The refresh is successful. */
  MONITOR_REFRESH_STATE_SUCCESS: 'MONITOR_REFRESH_STATE_SUCCESS',
  /** The refresh has failed. */
  MONITOR_REFRESH_STATE_FAILED: 'MONITOR_REFRESH_STATE_FAILED',
  /** The refresh is cancelled. */
  MONITOR_REFRESH_STATE_CANCELED: 'MONITOR_REFRESH_STATE_CANCELED',
} as const;
export type RefreshState =
  | (typeof RefreshState)[keyof typeof RefreshState]
  | (string & {});

/** The trigger of the refresh. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RefreshTrigger = {
  MONITOR_REFRESH_TRIGGER_UNKNOWN: 'MONITOR_REFRESH_TRIGGER_UNKNOWN',
  /** The refresh has been triggered manually. */
  MONITOR_REFRESH_TRIGGER_MANUAL: 'MONITOR_REFRESH_TRIGGER_MANUAL',
  /** The refresh has been triggered from a schedule. */
  MONITOR_REFRESH_TRIGGER_SCHEDULE: 'MONITOR_REFRESH_TRIGGER_SCHEDULE',
  /** The refresh has been triggered from a data change. */
  MONITOR_REFRESH_TRIGGER_DATA_CHANGE: 'MONITOR_REFRESH_TRIGGER_DATA_CHANGE',
} as const;
export type RefreshTrigger =
  | (typeof RefreshTrigger)[keyof typeof RefreshTrigger]
  | (string & {});

/** Anomaly Detection Configurations. */
export interface AnomalyDetectionConfig {
  /** List of fully qualified table names to exclude from anomaly detection. Format: `catalog.schema.table_name`. */
  excludedTableFullNames?: string[] | undefined;
  /**
   * Who to alert when anomaly detection finds unhealthy tables in this schema. Applicable to
   * `schema` monitors only. This is the same schema alert you manage from **Manage alerts** in the
   * Data Quality Monitoring UI, so a change made in either place shows in both.
   *
   * Set the recipients in `on_unhealthy_table`; `on_failure` is not supported here. Only
   * `destination_ids` and `destination_user_ids` are supported.
   *
   * On update, an update mask of `*`, `anomaly_detection_config`, or
   * `anomaly_detection_config.notification_settings` replaces the alert's recipients with the ones
   * in the request; omitting the field, or leaving both recipient lists empty, removes the alert.
   * Other masks leave the alert unchanged.
   */
  notificationSettings?: NotificationSettings | undefined;
}

/** Request to cancel a refresh. */
export interface CancelRefreshRequest {
  /** The type of the monitored object. Can be one of the following: `schema` or `table`. */
  objectType?: string | undefined;
  /**
   * The UUID of the request object. It is `schema_id` for `schema`, and `table_id` for `table`.
   *
   * Find the `schema_id` from either:
   * 1. The [schema_id](https://docs.databricks.com/api/workspace/schemas/get#schema_id) of the `Schemas` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `schema` > go to the `Details` tab > the `Schema ID` field.
   *
   * Find the `table_id` from either:
   * 1. The [table_id](https://docs.databricks.com/api/workspace/tables/get#table_id) of the `Tables` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `table` > go to the `Details` tab > the `Table ID` field.
   */
  objectId?: string | undefined;
  /** Unique id of the refresh operation. */
  refreshId?: bigint | undefined;
}

/** Response to cancelling a refresh. */
export interface CancelRefreshResponse {
  /** The refresh to cancel. */
  refresh?: Refresh | undefined;
}

/** Request to create a Monitor. */
export interface CreateMonitorRequest {
  /** The monitor to create. */
  monitor?: Monitor | undefined;
}

/** Request to create a refresh. */
export interface CreateRefreshRequest {
  /** The refresh to create */
  refresh?: Refresh | undefined;
}

/** The data quality monitoring workflow cron schedule. */
export interface CronSchedule {
  /** The expression that determines when to run the monitor. See [examples](https://www.quartz-scheduler.org/documentation/quartz-2.3.0/tutorials/crontrigger.html). */
  quartzCronExpression?: string | undefined;
  /**
   * The Java timezone ID in which the cron expression is evaluated. See
   * [Java TimeZone](https://docs.oracle.com/javase/8/docs/api/java/util/TimeZone.html) for the supported IDs.
   */
  timezoneId?: string | undefined;
  /** Read only field that indicates whether the schedule is paused or not. */
  pauseStatus?: CronSchedulePauseStatus | undefined;
}

/** Data Profiling Configurations. */
export interface DataProfilingConfig {
  /**
   * The UUID of the Unity Catalog schema where the profile and drift metrics tables
   * are created.
   */
  outputSchemaId?: string | undefined;
  /**
   * The absolute workspace path of the directory where the monitor's assets, such as
   * the dashboard, are stored. The UI and the Python APIs normally prepopulate a default user location.
   */
  assetsDir?: string | undefined;
  /** (--[Create:REQ Update:REQ]--) Analysis config which is used to determine analysis logic. */
  analysisConfig?:
    | {
        $case: 'inferenceLog';
        /**
         * Profiles an inference log table, which stores the requests and predictions of a model. Metrics are
         * computed per time window and include model quality metrics.
         */
        inferenceLog: InferenceLogConfig;
      }
    | {
        $case: 'timeSeries';
        /**
         * Profiles a time series table. Metrics are computed per time window, as defined by `timestamp_column`
         * and `granularities`.
         */
        timeSeries: TimeSeriesConfig;
      }
    | {
        $case: 'snapshot';
        /** Profiles the full contents of the table. Metrics are computed over all rows at each refresh. */
        snapshot: SnapshotConfig;
      }
    | undefined;
  /**
   * List of column expressions to slice data with for targeted analysis. The data is grouped by
   * each expression independently, resulting in a separate slice for each predicate and its
   * complements. For example `slicing_exprs=["col_1", "col_2 > 10"]` will generate the following
   * slices: two slices for `col_2 > 10` (True and False), and one slice per unique value in
   * `col_1`. For high-cardinality columns, only the top 100 unique values by frequency will
   * generate slices.
   */
  slicingExprs?: string[] | undefined;
  /**
   * Custom metrics to compute in addition to the built-in ones. See
   * [custom metrics](https://docs.databricks.com/aws/en/data-governance/unity-catalog/data-quality-monitoring/data-profiling/custom-metrics).
   */
  customMetrics?: DataProfilingCustomMetric[] | undefined;
  /**
   * The fully qualified name of a baseline table. Format: `catalog.schema.table_name`.
   * Drift metrics compare the monitored table against the baseline data, so the two tables must have the same
   * schema.
   */
  baselineTableName?: string | undefined;
  /**
   * The schedule on which the monitor refreshes its metrics. Refreshes can also be
   * triggered on demand through the Refresh resource.
   */
  schedule?: CronSchedule | undefined;
  /**
   * Who to notify about this monitor's refreshes. Only `on_failure` with
   * `email_addresses` is supported here.
   */
  notificationSettings?: NotificationSettings | undefined;
  /** Whether to skip creating a default dashboard summarizing data quality metrics. */
  skipBuiltinDashboard?: boolean | undefined;
  /**
   * The ID of the SQL warehouse used to create the dashboard. If not specified, the first running warehouse the
   * caller can access is used.
   */
  warehouseId?: string | undefined;
  /** The fully qualified name of the monitored table. Format: `catalog.schema.table_name`. */
  monitoredTableName?: string | undefined;
  /**
   * The status of the monitor. `DATA_PROFILING_STATUS_PENDING` means the monitor's
   * assets are being created or updated. `DATA_PROFILING_STATUS_ACTIVE` means the monitor is ready and can be
   * refreshed. `DATA_PROFILING_STATUS_FAILED` and `DATA_PROFILING_STATUS_ERROR` mean the monitor is not
   * operational, and `latest_monitor_failure_message` describes the cause when one was recorded.
   * `DATA_PROFILING_STATUS_DELETE_PENDING` means the monitor is being deleted.
   */
  status?: DataProfilingStatus | undefined;
  /** The latest error message for a monitor failure. */
  latestMonitorFailureMessage?: string | undefined;
  /** Table that stores profile metrics data. Format: `catalog.schema.table_name`. */
  profileMetricsTableName?: string | undefined;
  /** Table that stores drift metrics data. Format: `catalog.schema.table_name`. */
  driftMetricsTableName?: string | undefined;
  /**
   * The ID of the dashboard that visualizes the computed metrics. It is empty while
   * the monitor is pending, when the dashboard was skipped with `skip_builtin_dashboard`, or when the caller is in
   * a different workspace from the one where the monitor was created.
   */
  dashboardId?: string | undefined;
  /**
   * Represents the current monitor configuration version in use. The version will be represented in a
   * numeric fashion (1,2,3...). The field has flexibility to take on negative values, which can indicate corrupted
   * monitor_version numbers.
   */
  monitorVersion?: bigint | undefined;
  /** The warehouse for dashboard creation */
  effectiveWarehouseId?: string | undefined;
}

/** Custom metric definition. */
export interface DataProfilingCustomMetric {
  /** Name of the metric in the output tables. */
  name?: string | undefined;
  /** Jinja template for a SQL expression that specifies how to compute the metric. See [create metric definition](https://docs.databricks.com/en/lakehouse-monitoring/custom-metrics.html#create-definition). */
  definition?: string | undefined;
  /**
   * A list of column names in the input table the metric should be computed for.
   * Can use `":table"` to indicate that the metric needs information from multiple columns.
   */
  inputColumns?: string[] | undefined;
  /**
   * Specifies the Spark SQL data type of the metric value, either as a plain type name or as a JSON-encoded
   * StructField.
   */
  outputDataType?: string | undefined;
  /**
   * The type of the custom metric. `DATA_PROFILING_CUSTOM_METRIC_TYPE_AGGREGATE` metrics depend only on the
   * columns of the input table, `DATA_PROFILING_CUSTOM_METRIC_TYPE_DERIVED` metrics depend only on previously
   * computed aggregate metrics, and `DATA_PROFILING_CUSTOM_METRIC_TYPE_DRIFT` metrics depend on previously computed
   * aggregate or derived metrics.
   */
  type?: DataProfilingCustomMetricType | undefined;
}

/** Request to delete a Monitor. */
export interface DeleteMonitorRequest {
  /** The type of the monitored object. Can be one of the following: `schema` or `table`. */
  objectType?: string | undefined;
  /**
   * The UUID of the request object. It is `schema_id` for `schema`, and `table_id` for `table`.
   *
   * Find the `schema_id` from either:
   * 1. The [schema_id](https://docs.databricks.com/api/workspace/schemas/get#schema_id) of the `Schemas` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `schema` > go to the `Details` tab > the `Schema ID` field.
   *
   * Find the `table_id` from either:
   * 1. The [table_id](https://docs.databricks.com/api/workspace/tables/get#table_id) of the `Tables` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `table` > go to the `Details` tab > the `Table ID` field.
   */
  objectId?: string | undefined;
}

/** Request to delete a ronitor. */
export interface DeleteRefreshRequest {
  /** The type of the monitored object. Can be one of the following: `schema` or `table`. */
  objectType?: string | undefined;
  /**
   * The UUID of the request object. It is `schema_id` for `schema`, and `table_id` for `table`.
   *
   * Find the `schema_id` from either:
   * 1. The [schema_id](https://docs.databricks.com/api/workspace/schemas/get#schema_id) of the `Schemas` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `schema` > go to the `Details` tab > the `Schema ID` field.
   *
   * Find the `table_id` from either:
   * 1. The [table_id](https://docs.databricks.com/api/workspace/tables/get#table_id) of the `Tables` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `table` > go to the `Details` tab > the `Table ID` field.
   */
  objectId?: string | undefined;
  /** Unique id of the refresh operation. */
  refreshId?: bigint | undefined;
}

/** Request to get a Monitor. */
export interface GetMonitorRequest {
  /** The type of the monitored object. Can be one of the following: `schema` or `table`. */
  objectType?: string | undefined;
  /**
   * The UUID of the request object. It is `schema_id` for `schema`, and `table_id` for `table`.
   *
   * Find the `schema_id` from either:
   * 1. The [schema_id](https://docs.databricks.com/api/workspace/schemas/get#schema_id) of the `Schemas` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `schema` > go to the `Details` tab > the `Schema ID` field.
   *
   * Find the `table_id` from either:
   * 1. The [table_id](https://docs.databricks.com/api/workspace/tables/get#table_id) of the `Tables` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `table` > go to the `Details` tab > the `Table ID` field.
   */
  objectId?: string | undefined;
}

/** Request to get a refresh. */
export interface GetRefreshRequest {
  /** The type of the monitored object. Can be one of the following: `schema` or `table`. */
  objectType?: string | undefined;
  /**
   * The UUID of the request object. It is `schema_id` for `schema`, and `table_id` for `table`.
   *
   * Find the `schema_id` from either:
   * 1. The [schema_id](https://docs.databricks.com/api/workspace/schemas/get#schema_id) of the `Schemas` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `schema` > go to the `Details` tab > the `Schema ID` field.
   *
   * Find the `table_id` from either:
   * 1. The [table_id](https://docs.databricks.com/api/workspace/tables/get#table_id) of the `Tables` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `table` > go to the `Details` tab > the `Table ID` field.
   */
  objectId?: string | undefined;
  /** Unique id of the refresh operation. */
  refreshId?: bigint | undefined;
}

/** Inference log configuration. */
export interface InferenceLogConfig {
  /** The type of problem the model solves. It determines which model quality metrics are computed. */
  problemType?: InferenceProblemType | undefined;
  /**
   * Column containing the timestamp of each inference request. Its type must be TIMESTAMP or convertible to a
   * timestamp.
   */
  timestampColumn?: string | undefined;
  /** List of granularities to use when aggregating data into time windows based on their timestamp. */
  granularities?: AggregationGranularity[] | undefined;
  /** Column containing the model's predicted values. */
  predictionColumn?: string | undefined;
  /** Column containing the ground truth for the model's predictions. */
  labelColumn?: string | undefined;
  /**
   * Column containing the ID of the model that produced each prediction. A slice is created automatically for
   * each distinct model ID.
   */
  modelIdColumn?: string | undefined;
}

/** Request to list Monitors. */
export interface ListMonitorRequest {
  /** Pagination token from a previous response, used to fetch the next page. */
  pageToken?: string | undefined;
  /** The maximum number of monitors to return in one page. */
  pageSize?: number | undefined;
}

/** Response for listing Monitors. */
export interface ListMonitorResponse {
  /** The monitors on this page. */
  monitors?: Monitor[] | undefined;
  /** Pagination token to pass as `page_token` to fetch the next page. */
  nextPageToken?: string | undefined;
}

/** Request to list refreshes. */
export interface ListRefreshRequest {
  /** The type of the monitored object. Can be one of the following: `schema` or `table`. */
  objectType?: string | undefined;
  /**
   * The UUID of the request object. It is `schema_id` for `schema`, and `table_id` for `table`.
   *
   * Find the `schema_id` from either:
   * 1. The [schema_id](https://docs.databricks.com/api/workspace/schemas/get#schema_id) of the `Schemas` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `schema` > go to the `Details` tab > the `Schema ID` field.
   *
   * Find the `table_id` from either:
   * 1. The [table_id](https://docs.databricks.com/api/workspace/tables/get#table_id) of the `Tables` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `table` > go to the `Details` tab > the `Table ID` field.
   */
  objectId?: string | undefined;
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

/** Response for listing refreshes. */
export interface ListRefreshResponse {
  refreshes?: Refresh[] | undefined;
  nextPageToken?: string | undefined;
}

/**
 * A data quality monitor on a Unity Catalog object. A `schema` monitor runs anomaly detection on the tables in the
 * schema and is configured through `anomaly_detection_config`. A `table` monitor profiles a single table and is
 * configured through `data_profiling_config`.
 */
export interface Monitor {
  /** The type of the monitored object. Can be one of the following: `schema` or `table`. */
  objectType?: string | undefined;
  /**
   * The UUID of the request object. It is `schema_id` for `schema`, and `table_id` for `table`.
   *
   * Find the `schema_id` from either:
   * 1. The [schema_id](https://docs.databricks.com/api/workspace/schemas/get#schema_id) of the `Schemas` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `schema` > go to the `Details` tab > the `Schema ID` field.
   *
   * Find the `table_id` from either:
   * 1. The [table_id](https://docs.databricks.com/api/workspace/tables/get#table_id) of the `Tables` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `table` > go to the `Details` tab > the `Table ID` field.
   */
  objectId?: string | undefined;
  /**
   * Anomaly detection settings. Required when `object_type` is `schema`. When reading a `table` monitor, this holds
   * the settings of the parent schema's monitor if the schema has one.
   */
  anomalyDetectionConfig?: AnomalyDetectionConfig | undefined;
  /**
   * Data profiling settings. Required when `object_type` is `table`. Exactly one of `inference_log`, `time_series`
   * or `snapshot` must be set.
   */
  dataProfilingConfig?: DataProfilingConfig | undefined;
}

/** Destination of the data quality monitoring notification. */
export interface NotificationDestination {
  /**
   * The list of email addresses to send the notification to. A maximum of 5 email addresses is supported.
   * Only supported on table monitors, via `data_profiling_config`; rejected on schema monitors.
   */
  emailAddresses?: string[] | undefined;
  /**
   * The notification-destination IDs (Slack / Teams / webhook / Asana / ServiceNow / AWS
   * EventBridge) to send the notification to. The destinations must already exist in the
   * workspace; a workspace admin creates them. A maximum of 25 destination IDs is supported.
   * Only supported on schema monitors, via `anomaly_detection_config`; rejected on table monitors.
   */
  destinationIds?: string[] | undefined;
  /**
   * The IDs of the workspace users to notify by email. A maximum of 25 user IDs is supported.
   * Only supported on schema monitors, via `anomaly_detection_config`; rejected on table monitors.
   */
  destinationUserIds?: bigint[] | undefined;
}

/** Settings for sending notifications on the data quality monitoring. */
export interface NotificationSettings {
  /**
   * Recipients to notify when a refresh of the monitor fails or times out. Only supported on table
   * monitors, via `data_profiling_config`, and only `email_addresses` is accepted there.
   */
  onFailure?: NotificationDestination | undefined;
  /**
   * Recipients to notify when anomaly detection finds unhealthy tables in the schema. Each
   * recipient gets one notification per important unhealthy table. Only supported on schema
   * monitors, via `anomaly_detection_config`.
   */
  onUnhealthyTable?: NotificationDestination | undefined;
}

/** The Refresh object gives information on a refresh of the data quality monitoring pipeline. */
export interface Refresh {
  /** The type of the monitored object. Can be one of the following: `schema` or `table`. */
  objectType?: string | undefined;
  /**
   * The UUID of the request object. It is `schema_id` for `schema`, and `table_id` for `table`.
   *
   * Find the `schema_id` from either:
   * 1. The [schema_id](https://docs.databricks.com/api/workspace/schemas/get#schema_id) of the `Schemas` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `schema` > go to the `Details` tab > the `Schema ID` field.
   *
   * Find the `table_id` from either:
   * 1. The [table_id](https://docs.databricks.com/api/workspace/tables/get#table_id) of the `Tables` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `table` > go to the `Details` tab > the `Table ID` field.
   */
  objectId?: string | undefined;
  /** Unique id of the refresh operation. */
  refreshId?: bigint | undefined;
  /** The current state of the refresh. */
  state?: RefreshState | undefined;
  /** An optional message to give insight into the current state of the refresh (e.g. FAILURE messages). */
  message?: string | undefined;
  /** Time when the refresh started (milliseconds since 1/1/1970 UTC). */
  startTimeMs?: bigint | undefined;
  /** Time when the refresh ended (milliseconds since 1/1/1970 UTC). */
  endTimeMs?: bigint | undefined;
  /** What triggered the refresh. */
  trigger?: RefreshTrigger | undefined;
}

/** Snapshot analysis configuration. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface SnapshotConfig {}

/** Time series analysis configuration. */
export interface TimeSeriesConfig {
  /** Column containing the timestamp of each row. Its type must be TIMESTAMP or convertible to a timestamp. */
  timestampColumn?: string | undefined;
  /** List of granularities to use when aggregating data into time windows based on their timestamp. */
  granularities?: AggregationGranularity[] | undefined;
}

/** Request to update a Monitor. */
export interface UpdateMonitorRequest {
  /** The type of the monitored object. Can be one of the following: `schema` or `table`. */
  objectType?: string | undefined;
  /**
   * The UUID of the request object. It is `schema_id` for `schema`, and `table_id` for `table`.
   *
   * Find the `schema_id` from either:
   * 1. The [schema_id](https://docs.databricks.com/api/workspace/schemas/get#schema_id) of the `Schemas` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `schema` > go to the `Details` tab > the `Schema ID` field.
   *
   * Find the `table_id` from either:
   * 1. The [table_id](https://docs.databricks.com/api/workspace/tables/get#table_id) of the `Tables` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `table` > go to the `Details` tab > the `Table ID` field.
   */
  objectId?: string | undefined;
  /** The new values for the monitor. Only the fields named in `update_mask` are applied. */
  monitor?: Monitor | undefined;
  /**
   * The field mask to specify which fields to update as a comma-separated list.
   * Example value: `data_profiling_config.custom_metrics,data_profiling_config.schedule.quartz_cron_expression`
   */
  updateMask?: FieldMask<Monitor> | undefined;
}

/** Request to update a refresh. */
export interface UpdateRefreshRequest {
  /** The type of the monitored object. Can be one of the following: `schema` or `table`. */
  objectType?: string | undefined;
  /**
   * The UUID of the request object. It is `schema_id` for `schema`, and `table_id` for `table`.
   *
   * Find the `schema_id` from either:
   * 1. The [schema_id](https://docs.databricks.com/api/workspace/schemas/get#schema_id) of the `Schemas` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `schema` > go to the `Details` tab > the `Schema ID` field.
   *
   * Find the `table_id` from either:
   * 1. The [table_id](https://docs.databricks.com/api/workspace/tables/get#table_id) of the `Tables` resource.
   * 2. In [Catalog Explorer](https://docs.databricks.com/aws/en/catalog-explorer/) > select the `table` > go to the `Details` tab > the `Table ID` field.
   */
  objectId?: string | undefined;
  /** Unique id of the refresh operation. */
  refreshId?: bigint | undefined;
  /** The refresh to update. */
  refresh?: Refresh | undefined;
  /** The field mask to specify which fields to update. */
  updateMask?: FieldMask<Refresh> | undefined;
}

export const unmarshalAnomalyDetectionConfigSchema: z.ZodType<AnomalyDetectionConfig> =
  z
    .object({
      excluded_table_full_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      notification_settings: z
        .lazy(() => unmarshalNotificationSettingsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      excludedTableFullNames: d.excluded_table_full_names,
      notificationSettings: d.notification_settings,
    }));

export const unmarshalCancelRefreshRequestSchema: z.ZodType<CancelRefreshRequest> =
  z
    .object({
      object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      refresh_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      objectType: d.object_type,
      objectId: d.object_id,
      refreshId: d.refresh_id,
    }));

export const unmarshalCancelRefreshResponseSchema: z.ZodType<CancelRefreshResponse> =
  z
    .object({
      refresh: z
        .lazy(() => unmarshalRefreshSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      refresh: d.refresh,
    }));

export const unmarshalCreateMonitorRequestSchema: z.ZodType<CreateMonitorRequest> =
  z
    .object({
      monitor: z
        .lazy(() => unmarshalMonitorSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      monitor: d.monitor,
    }));

export const unmarshalCreateRefreshRequestSchema: z.ZodType<CreateRefreshRequest> =
  z
    .object({
      refresh: z
        .lazy(() => unmarshalRefreshSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      refresh: d.refresh,
    }));

export const unmarshalCronScheduleSchema: z.ZodType<CronSchedule> = z
  .object({
    quartz_cron_expression: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timezone_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pause_status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    quartzCronExpression: d.quartz_cron_expression,
    timezoneId: d.timezone_id,
    pauseStatus: d.pause_status,
  }));

export const unmarshalDataProfilingConfigSchema: z.ZodType<DataProfilingConfig> =
  z
    .object({
      output_schema_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      assets_dir: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      inference_log: z
        .lazy(() => unmarshalInferenceLogConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      time_series: z
        .lazy(() => unmarshalTimeSeriesConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      snapshot: z
        .lazy(() => unmarshalSnapshotConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      slicing_exprs: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      custom_metrics: z
        .array(z.lazy(() => unmarshalDataProfilingCustomMetricSchema))
        .nullish()
        .transform(v => v ?? undefined),
      baseline_table_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schedule: z
        .lazy(() => unmarshalCronScheduleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      notification_settings: z
        .lazy(() => unmarshalNotificationSettingsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      skip_builtin_dashboard: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      monitored_table_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      latest_monitor_failure_message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      profile_metrics_table_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      drift_metrics_table_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      monitor_version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      effective_warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.inference_log, d.time_series, d.snapshot].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'DataProfilingConfig.AnalysisConfig: multiple oneof members set',
      }
    )
    .transform(d => ({
      outputSchemaId: d.output_schema_id,
      assetsDir: d.assets_dir,
      analysisConfig:
        d.inference_log !== undefined
          ? {$case: 'inferenceLog' as const, inferenceLog: d.inference_log}
          : d.time_series !== undefined
            ? {$case: 'timeSeries' as const, timeSeries: d.time_series}
            : d.snapshot !== undefined
              ? {$case: 'snapshot' as const, snapshot: d.snapshot}
              : undefined,
      slicingExprs: d.slicing_exprs,
      customMetrics: d.custom_metrics,
      baselineTableName: d.baseline_table_name,
      schedule: d.schedule,
      notificationSettings: d.notification_settings,
      skipBuiltinDashboard: d.skip_builtin_dashboard,
      warehouseId: d.warehouse_id,
      monitoredTableName: d.monitored_table_name,
      status: d.status,
      latestMonitorFailureMessage: d.latest_monitor_failure_message,
      profileMetricsTableName: d.profile_metrics_table_name,
      driftMetricsTableName: d.drift_metrics_table_name,
      dashboardId: d.dashboard_id,
      monitorVersion: d.monitor_version,
      effectiveWarehouseId: d.effective_warehouse_id,
    }));

export const unmarshalDataProfilingCustomMetricSchema: z.ZodType<DataProfilingCustomMetric> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      definition: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      input_columns: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      output_data_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      definition: d.definition,
      inputColumns: d.input_columns,
      outputDataType: d.output_data_type,
      type: d.type,
    }));

export const unmarshalDeleteMonitorRequestSchema: z.ZodType<DeleteMonitorRequest> =
  z
    .object({
      object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      objectType: d.object_type,
      objectId: d.object_id,
    }));

export const unmarshalDeleteRefreshRequestSchema: z.ZodType<DeleteRefreshRequest> =
  z
    .object({
      object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      refresh_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      objectType: d.object_type,
      objectId: d.object_id,
      refreshId: d.refresh_id,
    }));

export const unmarshalGetMonitorRequestSchema: z.ZodType<GetMonitorRequest> = z
  .object({
    object_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    object_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    objectType: d.object_type,
    objectId: d.object_id,
  }));

export const unmarshalGetRefreshRequestSchema: z.ZodType<GetRefreshRequest> = z
  .object({
    object_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    object_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    refresh_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    objectType: d.object_type,
    objectId: d.object_id,
    refreshId: d.refresh_id,
  }));

export const unmarshalInferenceLogConfigSchema: z.ZodType<InferenceLogConfig> =
  z
    .object({
      problem_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      timestamp_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      granularities: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      prediction_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      label_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      model_id_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      problemType: d.problem_type,
      timestampColumn: d.timestamp_column,
      granularities: d.granularities,
      predictionColumn: d.prediction_column,
      labelColumn: d.label_column,
      modelIdColumn: d.model_id_column,
    }));

export const unmarshalListMonitorRequestSchema: z.ZodType<ListMonitorRequest> =
  z
    .object({
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListMonitorResponseSchema: z.ZodType<ListMonitorResponse> =
  z
    .object({
      monitors: z
        .array(z.lazy(() => unmarshalMonitorSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      monitors: d.monitors,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListRefreshRequestSchema: z.ZodType<ListRefreshRequest> =
  z
    .object({
      object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      objectType: d.object_type,
      objectId: d.object_id,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListRefreshResponseSchema: z.ZodType<ListRefreshResponse> =
  z
    .object({
      refreshes: z
        .array(z.lazy(() => unmarshalRefreshSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      refreshes: d.refreshes,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalMonitorSchema: z.ZodType<Monitor> = z
  .object({
    object_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    object_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    anomaly_detection_config: z
      .lazy(() => unmarshalAnomalyDetectionConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    data_profiling_config: z
      .lazy(() => unmarshalDataProfilingConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    objectType: d.object_type,
    objectId: d.object_id,
    anomalyDetectionConfig: d.anomaly_detection_config,
    dataProfilingConfig: d.data_profiling_config,
  }));

export const unmarshalNotificationDestinationSchema: z.ZodType<NotificationDestination> =
  z
    .object({
      email_addresses: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      destination_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      destination_user_ids: z
        .array(
          z
            .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
            .transform(v => BigInt(v))
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      emailAddresses: d.email_addresses,
      destinationIds: d.destination_ids,
      destinationUserIds: d.destination_user_ids,
    }));

export const unmarshalNotificationSettingsSchema: z.ZodType<NotificationSettings> =
  z
    .object({
      on_failure: z
        .lazy(() => unmarshalNotificationDestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      on_unhealthy_table: z
        .lazy(() => unmarshalNotificationDestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onFailure: d.on_failure,
      onUnhealthyTable: d.on_unhealthy_table,
    }));

export const unmarshalRefreshSchema: z.ZodType<Refresh> = z
  .object({
    object_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    object_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    refresh_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    start_time_ms: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    end_time_ms: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    trigger: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    objectType: d.object_type,
    objectId: d.object_id,
    refreshId: d.refresh_id,
    state: d.state,
    message: d.message,
    startTimeMs: d.start_time_ms,
    endTimeMs: d.end_time_ms,
    trigger: d.trigger,
  }));

export const unmarshalSnapshotConfigSchema: z.ZodType<SnapshotConfig> =
  z.object({});

export const unmarshalTimeSeriesConfigSchema: z.ZodType<TimeSeriesConfig> = z
  .object({
    timestamp_column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    granularities: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    timestampColumn: d.timestamp_column,
    granularities: d.granularities,
  }));

export const unmarshalUpdateMonitorRequestSchema: z.ZodType<UpdateMonitorRequest> =
  z
    .object({
      object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      monitor: z
        .lazy(() => unmarshalMonitorSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Monitor>(s, monitorFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      objectType: d.object_type,
      objectId: d.object_id,
      monitor: d.monitor,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateRefreshRequestSchema: z.ZodType<UpdateRefreshRequest> =
  z
    .object({
      object_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      object_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      refresh_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      refresh: z
        .lazy(() => unmarshalRefreshSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Refresh>(s, refreshFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      objectType: d.object_type,
      objectId: d.object_id,
      refreshId: d.refresh_id,
      refresh: d.refresh,
      updateMask: d.update_mask,
    }));

export const marshalAnomalyDetectionConfigSchema: z.ZodType = z
  .object({
    excludedTableFullNames: z.array(z.string()).optional(),
    notificationSettings: z
      .lazy(() => marshalNotificationSettingsSchema)
      .optional(),
  })
  .transform(d => ({
    excluded_table_full_names: d.excludedTableFullNames,
    notification_settings: d.notificationSettings,
  }));

export const marshalCancelRefreshRequestSchema: z.ZodType = z
  .object({
    objectType: z.string().optional(),
    objectId: z.string().optional(),
    refreshId: z.bigint().optional(),
  })
  .transform(d => ({
    object_type: d.objectType,
    object_id: d.objectId,
    refresh_id: d.refreshId,
  }));

export const marshalCancelRefreshResponseSchema: z.ZodType = z
  .object({
    refresh: z.lazy(() => marshalRefreshSchema).optional(),
  })
  .transform(d => ({
    refresh: d.refresh,
  }));

export const marshalCreateMonitorRequestSchema: z.ZodType = z
  .object({
    monitor: z.lazy(() => marshalMonitorSchema).optional(),
  })
  .transform(d => ({
    monitor: d.monitor,
  }));

export const marshalCreateRefreshRequestSchema: z.ZodType = z
  .object({
    refresh: z.lazy(() => marshalRefreshSchema).optional(),
  })
  .transform(d => ({
    refresh: d.refresh,
  }));

export const marshalCronScheduleSchema: z.ZodType = z
  .object({
    quartzCronExpression: z.string().optional(),
    timezoneId: z.string().optional(),
    pauseStatus: z.string().optional(),
  })
  .transform(d => ({
    quartz_cron_expression: d.quartzCronExpression,
    timezone_id: d.timezoneId,
    pause_status: d.pauseStatus,
  }));

export const marshalDataProfilingConfigSchema: z.ZodType = z
  .object({
    outputSchemaId: z.string().optional(),
    assetsDir: z.string().optional(),
    analysisConfig: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('inferenceLog'),
          inferenceLog: z.lazy(() => marshalInferenceLogConfigSchema),
        }),
        z.object({
          $case: z.literal('timeSeries'),
          timeSeries: z.lazy(() => marshalTimeSeriesConfigSchema),
        }),
        z.object({
          $case: z.literal('snapshot'),
          snapshot: z.lazy(() => marshalSnapshotConfigSchema),
        }),
      ])
      .optional(),
    slicingExprs: z.array(z.string()).optional(),
    customMetrics: z
      .array(z.lazy(() => marshalDataProfilingCustomMetricSchema))
      .optional(),
    baselineTableName: z.string().optional(),
    schedule: z.lazy(() => marshalCronScheduleSchema).optional(),
    notificationSettings: z
      .lazy(() => marshalNotificationSettingsSchema)
      .optional(),
    skipBuiltinDashboard: z.boolean().optional(),
    warehouseId: z.string().optional(),
    monitoredTableName: z.string().optional(),
    status: z.string().optional(),
    latestMonitorFailureMessage: z.string().optional(),
    profileMetricsTableName: z.string().optional(),
    driftMetricsTableName: z.string().optional(),
    dashboardId: z.string().optional(),
    monitorVersion: z.bigint().optional(),
    effectiveWarehouseId: z.string().optional(),
  })
  .transform(d => ({
    output_schema_id: d.outputSchemaId,
    assets_dir: d.assetsDir,
    ...(d.analysisConfig?.$case === 'inferenceLog' && {
      inference_log: d.analysisConfig.inferenceLog,
    }),
    ...(d.analysisConfig?.$case === 'timeSeries' && {
      time_series: d.analysisConfig.timeSeries,
    }),
    ...(d.analysisConfig?.$case === 'snapshot' && {
      snapshot: d.analysisConfig.snapshot,
    }),
    slicing_exprs: d.slicingExprs,
    custom_metrics: d.customMetrics,
    baseline_table_name: d.baselineTableName,
    schedule: d.schedule,
    notification_settings: d.notificationSettings,
    skip_builtin_dashboard: d.skipBuiltinDashboard,
    warehouse_id: d.warehouseId,
    monitored_table_name: d.monitoredTableName,
    status: d.status,
    latest_monitor_failure_message: d.latestMonitorFailureMessage,
    profile_metrics_table_name: d.profileMetricsTableName,
    drift_metrics_table_name: d.driftMetricsTableName,
    dashboard_id: d.dashboardId,
    monitor_version: d.monitorVersion,
    effective_warehouse_id: d.effectiveWarehouseId,
  }));

export const marshalDataProfilingCustomMetricSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    definition: z.string().optional(),
    inputColumns: z.array(z.string()).optional(),
    outputDataType: z.string().optional(),
    type: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    definition: d.definition,
    input_columns: d.inputColumns,
    output_data_type: d.outputDataType,
    type: d.type,
  }));

export const marshalDeleteMonitorRequestSchema: z.ZodType = z
  .object({
    objectType: z.string().optional(),
    objectId: z.string().optional(),
  })
  .transform(d => ({
    object_type: d.objectType,
    object_id: d.objectId,
  }));

export const marshalDeleteRefreshRequestSchema: z.ZodType = z
  .object({
    objectType: z.string().optional(),
    objectId: z.string().optional(),
    refreshId: z.bigint().optional(),
  })
  .transform(d => ({
    object_type: d.objectType,
    object_id: d.objectId,
    refresh_id: d.refreshId,
  }));

export const marshalGetMonitorRequestSchema: z.ZodType = z
  .object({
    objectType: z.string().optional(),
    objectId: z.string().optional(),
  })
  .transform(d => ({
    object_type: d.objectType,
    object_id: d.objectId,
  }));

export const marshalGetRefreshRequestSchema: z.ZodType = z
  .object({
    objectType: z.string().optional(),
    objectId: z.string().optional(),
    refreshId: z.bigint().optional(),
  })
  .transform(d => ({
    object_type: d.objectType,
    object_id: d.objectId,
    refresh_id: d.refreshId,
  }));

export const marshalInferenceLogConfigSchema: z.ZodType = z
  .object({
    problemType: z.string().optional(),
    timestampColumn: z.string().optional(),
    granularities: z.array(z.string()).optional(),
    predictionColumn: z.string().optional(),
    labelColumn: z.string().optional(),
    modelIdColumn: z.string().optional(),
  })
  .transform(d => ({
    problem_type: d.problemType,
    timestamp_column: d.timestampColumn,
    granularities: d.granularities,
    prediction_column: d.predictionColumn,
    label_column: d.labelColumn,
    model_id_column: d.modelIdColumn,
  }));

export const marshalListMonitorRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListMonitorResponseSchema: z.ZodType = z
  .object({
    monitors: z.array(z.lazy(() => marshalMonitorSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    monitors: d.monitors,
    next_page_token: d.nextPageToken,
  }));

export const marshalListRefreshRequestSchema: z.ZodType = z
  .object({
    objectType: z.string().optional(),
    objectId: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    object_type: d.objectType,
    object_id: d.objectId,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListRefreshResponseSchema: z.ZodType = z
  .object({
    refreshes: z.array(z.lazy(() => marshalRefreshSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    refreshes: d.refreshes,
    next_page_token: d.nextPageToken,
  }));

export const marshalMonitorSchema: z.ZodType = z
  .object({
    objectType: z.string().optional(),
    objectId: z.string().optional(),
    anomalyDetectionConfig: z
      .lazy(() => marshalAnomalyDetectionConfigSchema)
      .optional(),
    dataProfilingConfig: z
      .lazy(() => marshalDataProfilingConfigSchema)
      .optional(),
  })
  .transform(d => ({
    object_type: d.objectType,
    object_id: d.objectId,
    anomaly_detection_config: d.anomalyDetectionConfig,
    data_profiling_config: d.dataProfilingConfig,
  }));

export const marshalNotificationDestinationSchema: z.ZodType = z
  .object({
    emailAddresses: z.array(z.string()).optional(),
    destinationIds: z.array(z.string()).optional(),
    destinationUserIds: z.array(z.bigint()).optional(),
  })
  .transform(d => ({
    email_addresses: d.emailAddresses,
    destination_ids: d.destinationIds,
    destination_user_ids: d.destinationUserIds,
  }));

export const marshalNotificationSettingsSchema: z.ZodType = z
  .object({
    onFailure: z.lazy(() => marshalNotificationDestinationSchema).optional(),
    onUnhealthyTable: z
      .lazy(() => marshalNotificationDestinationSchema)
      .optional(),
  })
  .transform(d => ({
    on_failure: d.onFailure,
    on_unhealthy_table: d.onUnhealthyTable,
  }));

export const marshalRefreshSchema: z.ZodType = z
  .object({
    objectType: z.string().optional(),
    objectId: z.string().optional(),
    refreshId: z.bigint().optional(),
    state: z.string().optional(),
    message: z.string().optional(),
    startTimeMs: z.bigint().optional(),
    endTimeMs: z.bigint().optional(),
    trigger: z.string().optional(),
  })
  .transform(d => ({
    object_type: d.objectType,
    object_id: d.objectId,
    refresh_id: d.refreshId,
    state: d.state,
    message: d.message,
    start_time_ms: d.startTimeMs,
    end_time_ms: d.endTimeMs,
    trigger: d.trigger,
  }));

export const marshalSnapshotConfigSchema: z.ZodType = z.object({});

export const marshalTimeSeriesConfigSchema: z.ZodType = z
  .object({
    timestampColumn: z.string().optional(),
    granularities: z.array(z.string()).optional(),
  })
  .transform(d => ({
    timestamp_column: d.timestampColumn,
    granularities: d.granularities,
  }));

export const marshalUpdateMonitorRequestSchema: z.ZodType = z
  .object({
    objectType: z.string().optional(),
    objectId: z.string().optional(),
    monitor: z.lazy(() => marshalMonitorSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    object_type: d.objectType,
    object_id: d.objectId,
    monitor: d.monitor,
    update_mask: d.updateMask,
  }));

export const marshalUpdateRefreshRequestSchema: z.ZodType = z
  .object({
    objectType: z.string().optional(),
    objectId: z.string().optional(),
    refreshId: z.bigint().optional(),
    refresh: z.lazy(() => marshalRefreshSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    object_type: d.objectType,
    object_id: d.objectId,
    refresh_id: d.refreshId,
    refresh: d.refresh,
    update_mask: d.updateMask,
  }));

const anomalyDetectionConfigFieldMaskSchema: FieldMaskSchema = {
  excludedTableFullNames: {wire: 'excluded_table_full_names'},
  notificationSettings: {
    wire: 'notification_settings',
    children: () => notificationSettingsFieldMaskSchema,
  },
};

const cronScheduleFieldMaskSchema: FieldMaskSchema = {
  pauseStatus: {wire: 'pause_status'},
  quartzCronExpression: {wire: 'quartz_cron_expression'},
  timezoneId: {wire: 'timezone_id'},
};

const dataProfilingConfigFieldMaskSchema: FieldMaskSchema = {
  assetsDir: {wire: 'assets_dir'},
  baselineTableName: {wire: 'baseline_table_name'},
  customMetrics: {wire: 'custom_metrics'},
  dashboardId: {wire: 'dashboard_id'},
  driftMetricsTableName: {wire: 'drift_metrics_table_name'},
  effectiveWarehouseId: {wire: 'effective_warehouse_id'},
  inferenceLog: {
    wire: 'inference_log',
    children: () => inferenceLogConfigFieldMaskSchema,
  },
  latestMonitorFailureMessage: {wire: 'latest_monitor_failure_message'},
  monitorVersion: {wire: 'monitor_version'},
  monitoredTableName: {wire: 'monitored_table_name'},
  notificationSettings: {
    wire: 'notification_settings',
    children: () => notificationSettingsFieldMaskSchema,
  },
  outputSchemaId: {wire: 'output_schema_id'},
  profileMetricsTableName: {wire: 'profile_metrics_table_name'},
  schedule: {wire: 'schedule', children: () => cronScheduleFieldMaskSchema},
  skipBuiltinDashboard: {wire: 'skip_builtin_dashboard'},
  slicingExprs: {wire: 'slicing_exprs'},
  snapshot: {wire: 'snapshot', children: () => snapshotConfigFieldMaskSchema},
  status: {wire: 'status'},
  timeSeries: {
    wire: 'time_series',
    children: () => timeSeriesConfigFieldMaskSchema,
  },
  warehouseId: {wire: 'warehouse_id'},
};

const inferenceLogConfigFieldMaskSchema: FieldMaskSchema = {
  granularities: {wire: 'granularities'},
  labelColumn: {wire: 'label_column'},
  modelIdColumn: {wire: 'model_id_column'},
  predictionColumn: {wire: 'prediction_column'},
  problemType: {wire: 'problem_type'},
  timestampColumn: {wire: 'timestamp_column'},
};

const monitorFieldMaskSchema: FieldMaskSchema = {
  anomalyDetectionConfig: {
    wire: 'anomaly_detection_config',
    children: () => anomalyDetectionConfigFieldMaskSchema,
  },
  dataProfilingConfig: {
    wire: 'data_profiling_config',
    children: () => dataProfilingConfigFieldMaskSchema,
  },
  objectId: {wire: 'object_id'},
  objectType: {wire: 'object_type'},
};

export function monitorFieldMask(...paths: string[]): FieldMask<Monitor> {
  return FieldMask.build<Monitor>(paths, monitorFieldMaskSchema);
}

const notificationDestinationFieldMaskSchema: FieldMaskSchema = {
  destinationIds: {wire: 'destination_ids'},
  destinationUserIds: {wire: 'destination_user_ids'},
  emailAddresses: {wire: 'email_addresses'},
};

const notificationSettingsFieldMaskSchema: FieldMaskSchema = {
  onFailure: {
    wire: 'on_failure',
    children: () => notificationDestinationFieldMaskSchema,
  },
  onUnhealthyTable: {
    wire: 'on_unhealthy_table',
    children: () => notificationDestinationFieldMaskSchema,
  },
};

const refreshFieldMaskSchema: FieldMaskSchema = {
  endTimeMs: {wire: 'end_time_ms'},
  message: {wire: 'message'},
  objectId: {wire: 'object_id'},
  objectType: {wire: 'object_type'},
  refreshId: {wire: 'refresh_id'},
  startTimeMs: {wire: 'start_time_ms'},
  state: {wire: 'state'},
  trigger: {wire: 'trigger'},
};

export function refreshFieldMask(...paths: string[]): FieldMask<Refresh> {
  return FieldMask.build<Refresh>(paths, refreshFieldMaskSchema);
}

const snapshotConfigFieldMaskSchema: FieldMaskSchema = {};

const timeSeriesConfigFieldMaskSchema: FieldMaskSchema = {
  granularities: {wire: 'granularities'},
  timestampColumn: {wire: 'timestamp_column'},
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

/** Converts AnomalyDetectionConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AnomalyDetectionConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: AnomalyDetectionConfig): string =>
    jsonBigint.stringify(marshalAnomalyDetectionConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AnomalyDetectionConfig =>
    unmarshalAnomalyDetectionConfigSchema.parse(parseJson(json)),
};

/** Converts CancelRefreshRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelRefreshRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelRefreshRequest): string =>
    jsonBigint.stringify(marshalCancelRefreshRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelRefreshRequest =>
    unmarshalCancelRefreshRequestSchema.parse(parseJson(json)),
};

/** Converts CancelRefreshResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelRefreshResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelRefreshResponse): string =>
    jsonBigint.stringify(marshalCancelRefreshResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelRefreshResponse =>
    unmarshalCancelRefreshResponseSchema.parse(parseJson(json)),
};

/** Converts CreateMonitorRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateMonitorRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateMonitorRequest): string =>
    jsonBigint.stringify(marshalCreateMonitorRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateMonitorRequest =>
    unmarshalCreateMonitorRequestSchema.parse(parseJson(json)),
};

/** Converts CreateRefreshRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRefreshRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRefreshRequest): string =>
    jsonBigint.stringify(marshalCreateRefreshRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRefreshRequest =>
    unmarshalCreateRefreshRequestSchema.parse(parseJson(json)),
};

/** Converts CronSchedule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CronSchedule = {
  /** Returns the JSON of the message. */
  toJson: (message: CronSchedule): string =>
    jsonBigint.stringify(marshalCronScheduleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CronSchedule =>
    unmarshalCronScheduleSchema.parse(parseJson(json)),
};

/** Converts DataProfilingConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DataProfilingConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: DataProfilingConfig): string =>
    jsonBigint.stringify(marshalDataProfilingConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DataProfilingConfig =>
    unmarshalDataProfilingConfigSchema.parse(parseJson(json)),
};

/** Converts DataProfilingCustomMetric messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DataProfilingCustomMetric = {
  /** Returns the JSON of the message. */
  toJson: (message: DataProfilingCustomMetric): string =>
    jsonBigint.stringify(marshalDataProfilingCustomMetricSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DataProfilingCustomMetric =>
    unmarshalDataProfilingCustomMetricSchema.parse(parseJson(json)),
};

/** Converts DeleteMonitorRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteMonitorRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteMonitorRequest): string =>
    jsonBigint.stringify(marshalDeleteMonitorRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteMonitorRequest =>
    unmarshalDeleteMonitorRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteRefreshRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRefreshRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRefreshRequest): string =>
    jsonBigint.stringify(marshalDeleteRefreshRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRefreshRequest =>
    unmarshalDeleteRefreshRequestSchema.parse(parseJson(json)),
};

/** Converts GetMonitorRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMonitorRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMonitorRequest): string =>
    jsonBigint.stringify(marshalGetMonitorRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMonitorRequest =>
    unmarshalGetMonitorRequestSchema.parse(parseJson(json)),
};

/** Converts GetRefreshRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRefreshRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRefreshRequest): string =>
    jsonBigint.stringify(marshalGetRefreshRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRefreshRequest =>
    unmarshalGetRefreshRequestSchema.parse(parseJson(json)),
};

/** Converts InferenceLogConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InferenceLogConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: InferenceLogConfig): string =>
    jsonBigint.stringify(marshalInferenceLogConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InferenceLogConfig =>
    unmarshalInferenceLogConfigSchema.parse(parseJson(json)),
};

/** Converts ListMonitorRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListMonitorRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListMonitorRequest): string =>
    jsonBigint.stringify(marshalListMonitorRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListMonitorRequest =>
    unmarshalListMonitorRequestSchema.parse(parseJson(json)),
};

/** Converts ListMonitorResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListMonitorResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListMonitorResponse): string =>
    jsonBigint.stringify(marshalListMonitorResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListMonitorResponse =>
    unmarshalListMonitorResponseSchema.parse(parseJson(json)),
};

/** Converts ListRefreshRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRefreshRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRefreshRequest): string =>
    jsonBigint.stringify(marshalListRefreshRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRefreshRequest =>
    unmarshalListRefreshRequestSchema.parse(parseJson(json)),
};

/** Converts ListRefreshResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRefreshResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRefreshResponse): string =>
    jsonBigint.stringify(marshalListRefreshResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRefreshResponse =>
    unmarshalListRefreshResponseSchema.parse(parseJson(json)),
};

/** Converts Monitor messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Monitor = {
  /** Returns the JSON of the message. */
  toJson: (message: Monitor): string =>
    jsonBigint.stringify(marshalMonitorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Monitor =>
    unmarshalMonitorSchema.parse(parseJson(json)),
};

/** Converts NotificationDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NotificationDestination = {
  /** Returns the JSON of the message. */
  toJson: (message: NotificationDestination): string =>
    jsonBigint.stringify(marshalNotificationDestinationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NotificationDestination =>
    unmarshalNotificationDestinationSchema.parse(parseJson(json)),
};

/** Converts NotificationSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NotificationSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: NotificationSettings): string =>
    jsonBigint.stringify(marshalNotificationSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NotificationSettings =>
    unmarshalNotificationSettingsSchema.parse(parseJson(json)),
};

/** Converts Refresh messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Refresh = {
  /** Returns the JSON of the message. */
  toJson: (message: Refresh): string =>
    jsonBigint.stringify(marshalRefreshSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Refresh =>
    unmarshalRefreshSchema.parse(parseJson(json)),
};

/** Converts SnapshotConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SnapshotConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: SnapshotConfig): string =>
    jsonBigint.stringify(marshalSnapshotConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SnapshotConfig =>
    unmarshalSnapshotConfigSchema.parse(parseJson(json)),
};

/** Converts TimeSeriesConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TimeSeriesConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: TimeSeriesConfig): string =>
    jsonBigint.stringify(marshalTimeSeriesConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TimeSeriesConfig =>
    unmarshalTimeSeriesConfigSchema.parse(parseJson(json)),
};

/** Converts UpdateMonitorRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateMonitorRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateMonitorRequest): string =>
    jsonBigint.stringify(marshalUpdateMonitorRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateMonitorRequest =>
    unmarshalUpdateMonitorRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateRefreshRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRefreshRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRefreshRequest): string =>
    jsonBigint.stringify(marshalUpdateRefreshRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRefreshRequest =>
    unmarshalUpdateRefreshRequestSchema.parse(parseJson(json)),
};
