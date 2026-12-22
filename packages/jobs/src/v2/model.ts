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

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AuthenticationMethod = {
  OAUTH: 'OAUTH',
  PAT: 'PAT',
} as const;
export type AuthenticationMethod =
  | (typeof AuthenticationMethod)[keyof typeof AuthenticationMethod]
  | (string & {});

/**
 * Availability type used for all subsequent nodes past the `first_on_demand` ones.
 *
 * Note: If `first_on_demand` is zero, this availability type will be used for the entire cluster.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AwsAvailability = {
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
export type AwsAvailability =
  | (typeof AwsAvailability)[keyof typeof AwsAvailability]
  | (string & {});

/**
 * Availability type used for all subsequent nodes past the `first_on_demand` ones.
 * Note: If `first_on_demand` is zero, this availability type will be used for the entire cluster.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AzureAvailability = {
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
export type AzureAvailability =
  | (typeof AzureAvailability)[keyof typeof AzureAvailability]
  | (string & {});

/**
 * The kind of compute described by this compute specification.
 *
 * Depending on `kind`, different validations and default values will be applied.
 *
 * Clusters with `kind = CLASSIC_PREVIEW` support the following fields, whereas clusters with no specified `kind` do not.
 * * [is_single_node](/api/workspace/clusters/create#is_single_node)
 * * [use_ml_runtime](/api/workspace/clusters/create#use_ml_runtime)
 *
 * By using the [simple form](https://docs.databricks.com/compute/simple-form.html), your clusters are automatically using `kind = CLASSIC_PREVIEW`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ComputeKind = {
  COMPUTE_KIND_UNSPECIFIED: 'COMPUTE_KIND_UNSPECIFIED',
  CLASSIC_PREVIEW: 'CLASSIC_PREVIEW',
} as const;
export type ComputeKind =
  | (typeof ComputeKind)[keyof typeof ComputeKind]
  | (string & {});

/**
 * Confidential computing technology for GCP instances.
 * Aligns with gcloud's --confidential-compute-type flag and the REST API's
 * confidentialInstanceConfig.confidentialInstanceType field.
 * See: https://cloud.google.com/confidential-computing/confidential-vm/docs/create-a-confidential-vm-instance
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ConfidentialComputeType = {
  CONFIDENTIAL_COMPUTE_TYPE_UNSPECIFIED:
    'CONFIDENTIAL_COMPUTE_TYPE_UNSPECIFIED',
  CONFIDENTIAL_COMPUTE_TYPE_NONE: 'CONFIDENTIAL_COMPUTE_TYPE_NONE',
  SEV_SNP: 'SEV_SNP',
} as const;
export type ConfidentialComputeType =
  | (typeof ConfidentialComputeType)[keyof typeof ConfidentialComputeType]
  | (string & {});

/**
 * Data security mode decides what data governance model to use when accessing data
 * from a cluster.
 *
 * * `DATA_SECURITY_MODE_AUTO`: <Databricks> will choose the most appropriate access mode depending on your compute configuration.
 * * `DATA_SECURITY_MODE_STANDARD`: A secure cluster that can be shared by multiple users. Cluster users are fully isolated so that they cannot see each other’s data and credentials. Most data governance features are supported in this mode. But programming languages and cluster features might be limited.
 * * `DATA_SECURITY_MODE_DEDICATED`: A secure cluster that can only be exclusively used by a single user specified in `single_user_name`. Most programming languages, cluster features and data governance features are available in this mode.
 *
 * The following modes are legacy aliases for the above modes:
 *
 * * `USER_ISOLATION`: Legacy alias for `DATA_SECURITY_MODE_STANDARD`.
 * * `SINGLE_USER`: Legacy alias for `DATA_SECURITY_MODE_DEDICATED`.
 *
 * The following modes are deprecated starting with Databricks Runtime 15.0 and
 * will be removed for future Databricks Runtime versions:
 *
 * * `LEGACY_TABLE_ACL`: This mode is for users migrating from legacy Table ACL clusters.
 * * `LEGACY_PASSTHROUGH`: This mode is for users migrating from legacy Passthrough on high concurrency clusters.
 * * `LEGACY_SINGLE_USER`: This mode is for users migrating from legacy Passthrough on standard clusters.
 * * `LEGACY_SINGLE_USER_STANDARD`: This mode provides a way that doesn’t have UC nor passthrough enabled.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DataSecurityMode = {
  /**
   * No security isolation for multiple users sharing the cluster. Data governance features
   * are not available in this mode.
   */
  NONE: 'NONE',
  /** Legacy alias for `DATA_SECURITY_MODE_DEDICATED`. */
  SINGLE_USER: 'SINGLE_USER',
  /** Legacy alias for `DATA_SECURITY_MODE_STANDARD`. */
  USER_ISOLATION: 'USER_ISOLATION',
  /** This mode is for users migrating from legacy Table ACL clusters. */
  LEGACY_TABLE_ACL: 'LEGACY_TABLE_ACL',
  /** This mode is for users migrating from legacy Passthrough on high concurrency clusters. */
  LEGACY_PASSTHROUGH: 'LEGACY_PASSTHROUGH',
  /** This mode is for users migrating from legacy Passthrough on standard clusters. */
  LEGACY_SINGLE_USER: 'LEGACY_SINGLE_USER',
  /** This is mode where single user is enforced but no actual security feature enabled. */
  LEGACY_SINGLE_USER_STANDARD: 'LEGACY_SINGLE_USER_STANDARD',
  /**
   * A secure cluster that can be shared by multiple users. Cluster users are fully isolated
   * so that they cannot see each other's data and credentials. Most data governance features
   * are supported in this mode. But programming languages and cluster features might be limited.
   */
  DATA_SECURITY_MODE_STANDARD: 'DATA_SECURITY_MODE_STANDARD',
  /**
   * A secure cluster that can only be exclusively used by a single user specified in
   * `single_user_name`. Most programming languages, cluster features and data governance
   * features are available in this mode.
   */
  DATA_SECURITY_MODE_DEDICATED: 'DATA_SECURITY_MODE_DEDICATED',
  /**
   * Databricks will choose `DATA_SECURITY_MODE_STANDARD` or `DATA_SECURITY_MODE_DEDICATED`
   * depending on the compute configuration.
   */
  DATA_SECURITY_MODE_AUTO: 'DATA_SECURITY_MODE_AUTO',
} as const;
export type DataSecurityMode =
  | (typeof DataSecurityMode)[keyof typeof DataSecurityMode]
  | (string & {});

/** Days of week that can be referenced by Jobs scheduling settings. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DayOfWeek = {
  /** No specific day of week is specified. */
  DAY_OF_WEEK_UNSPECIFIED: 'DAY_OF_WEEK_UNSPECIFIED',
  /** The day of week is Monday. */
  MONDAY: 'MONDAY',
  /** The day of week is Tuesday. */
  TUESDAY: 'TUESDAY',
  /** The day of week is Wednesday. */
  WEDNESDAY: 'WEDNESDAY',
  /** The day of week is Thursday. */
  THURSDAY: 'THURSDAY',
  /** The day of week is Friday. */
  FRIDAY: 'FRIDAY',
  /** The day of week is Saturday. */
  SATURDAY: 'SATURDAY',
  /** The day of week is Sunday. */
  SUNDAY: 'SUNDAY',
} as const;
export type DayOfWeek =
  | (typeof DayOfWeek)[keyof typeof DayOfWeek]
  | (string & {});

/** Response enumeration from calling the dbt platform API, for inclusion in output */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DbtPlatformRunStatus = {
  DBT_PLATFORM_RUN_STATUS_UNSPECIFIED: 'DBT_PLATFORM_RUN_STATUS_UNSPECIFIED',
  QUEUED: 'QUEUED',
  STARTING: 'STARTING',
  RUNNING: 'RUNNING',
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR',
  CANCELLED: 'CANCELLED',
} as const;
export type DbtPlatformRunStatus =
  | (typeof DbtPlatformRunStatus)[keyof typeof DbtPlatformRunStatus]
  | (string & {});

/**
 * Controls dependency configuration for the cluster.
 *
 * * `DEPENDENCY_MODE_AUTO`: <Databricks> will choose the most appropriate dependency mode based on your compute configuration.
 * * `DEPENDENCY_MODE_ENVIRONMENTS`: Enables a unified dependency management experience across classic and serverless, resulting in increased stability and performance. Supported only on DBR 19+ in Standard access mode.
 * * `DEPENDENCY_MODE_CLUSTER_LIBRARIES`: Legacy mode: dependencies come from cluster libraries and init scripts.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DependencyMode = {
  DEPENDENCY_MODE_UNSPECIFIED: 'DEPENDENCY_MODE_UNSPECIFIED',
  DEPENDENCY_MODE_ENVIRONMENTS: 'DEPENDENCY_MODE_ENVIRONMENTS',
  DEPENDENCY_MODE_CLUSTER_LIBRARIES: 'DEPENDENCY_MODE_CLUSTER_LIBRARIES',
  DEPENDENCY_MODE_AUTO: 'DEPENDENCY_MODE_AUTO',
} as const;
export type DependencyMode =
  | (typeof DependencyMode)[keyof typeof DependencyMode]
  | (string & {});

/**
 * All EBS volume types that <Databricks> supports.
 * See https://aws.amazon.com/ebs/details/ for details.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EbsVolumeType = {
  /** Provision extra storage using AWS gp2 EBS volumes. */
  GENERAL_PURPOSE_SSD: 'GENERAL_PURPOSE_SSD',
  /** Provision extra storage using AWS st1 volumes. */
  THROUGHPUT_OPTIMIZED_HDD: 'THROUGHPUT_OPTIMIZED_HDD',
} as const;
export type EbsVolumeType =
  | (typeof EbsVolumeType)[keyof typeof EbsVolumeType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Format = {
  SINGLE_TASK: 'SINGLE_TASK',
  MULTI_TASK: 'MULTI_TASK',
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

/**
 * This field determines whether the instance pool will contain preemptible
 * VMs, on-demand VMs, or preemptible VMs with a fallback to on-demand VMs if the former is unavailable.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GcpAvailability = {
  PREEMPTIBLE_GCP: 'PREEMPTIBLE_GCP',
  ON_DEMAND_GCP: 'ON_DEMAND_GCP',
  PREEMPTIBLE_WITH_FALLBACK_GCP: 'PREEMPTIBLE_WITH_FALLBACK_GCP',
} as const;
export type GcpAvailability =
  | (typeof GcpAvailability)[keyof typeof GcpAvailability]
  | (string & {});

/**
 * HardwareAcceleratorType: The type of hardware accelerator to use for compute workloads.
 * NOTE: This enum is referenced and is intended to be used by other <Databricks> services
 * that need to specify hardware accelerator requirements for AI compute workloads.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const HardwareAcceleratorType = {
  /** GPU_1xA10: Single A10 GPU configuration. */
  GPU_1X_A10: 'GPU_1xA10',
  /** GPU_8xH100: 8x H100 GPU configuration. */
  GPU_8X_H100: 'GPU_8xH100',
  /** GPU_1xH100: Single H100 GPU configuration. */
  GPU_1X_H100: 'GPU_1xH100',
  /** GPU_8xB300: 8x B300 GPU configuration. */
  GPU_8X_B300: 'GPU_8xB300',
} as const;
export type HardwareAcceleratorType =
  | (typeof HardwareAcceleratorType)[keyof typeof HardwareAcceleratorType]
  | (string & {});

/**
 * Edit mode of the job.
 *
 * * `UI_LOCKED`: The job is in a locked UI state and cannot be modified.
 * * `EDITABLE`: The job is in an editable state and can be modified.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const JobEditMode = {
  UI_LOCKED: 'UI_LOCKED',
  EDITABLE: 'EDITABLE',
} as const;
export type JobEditMode =
  | (typeof JobEditMode)[keyof typeof JobEditMode]
  | (string & {});

/**
 * Specifies the health metric that is being evaluated for a particular health rule.
 *
 * * `RUN_DURATION_SECONDS`: Expected total time for a run in seconds.
 * * `STREAMING_BACKLOG_BYTES`: An estimate of the maximum bytes of data waiting to be consumed across all streams. This metric is in Public Preview.
 * * `STREAMING_BACKLOG_RECORDS`: An estimate of the maximum offset lag across all streams. This metric is in Public Preview.
 * * `STREAMING_BACKLOG_SECONDS`: An estimate of the maximum consumer delay across all streams. This metric is in Public Preview.
 * * `STREAMING_BACKLOG_FILES`: An estimate of the maximum number of outstanding files across all streams. This metric is in Public Preview.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const JobsHealthMetric = {
  RUN_DURATION_SECONDS: 'RUN_DURATION_SECONDS',
  STREAMING_BACKLOG_BYTES: 'STREAMING_BACKLOG_BYTES',
  STREAMING_BACKLOG_RECORDS: 'STREAMING_BACKLOG_RECORDS',
  STREAMING_BACKLOG_SECONDS: 'STREAMING_BACKLOG_SECONDS',
  STREAMING_BACKLOG_FILES: 'STREAMING_BACKLOG_FILES',
} as const;
export type JobsHealthMetric =
  | (typeof JobsHealthMetric)[keyof typeof JobsHealthMetric]
  | (string & {});

/** Specifies the operator used to compare the health metric value with the specified threshold. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const JobsHealthOperator = {
  GREATER_THAN: 'GREATER_THAN',
} as const;
export type JobsHealthOperator =
  | (typeof JobsHealthOperator)[keyof typeof JobsHealthOperator]
  | (string & {});

/** Granularity for incremental refresh windows. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RefreshGranularity = {
  REFRESH_GRANULARITY_UNSPECIFIED: 'REFRESH_GRANULARITY_UNSPECIFIED',
  /** Uses day-based refresh windows. */
  REFRESH_GRANULARITY_DAY: 'REFRESH_GRANULARITY_DAY',
  /** Uses month-based refresh windows. */
  REFRESH_GRANULARITY_MONTH: 'REFRESH_GRANULARITY_MONTH',
  /** Uses quarter-based refresh windows. */
  REFRESH_GRANULARITY_QUARTER: 'REFRESH_GRANULARITY_QUARTER',
  /** Uses year-based refresh windows. */
  REFRESH_GRANULARITY_YEAR: 'REFRESH_GRANULARITY_YEAR',
} as const;
export type RefreshGranularity =
  | (typeof RefreshGranularity)[keyof typeof RefreshGranularity]
  | (string & {});

/** The refresh policy mode for incremental refresh. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RefreshPolicyMode = {
  REFRESH_POLICY_MODE_UNSPECIFIED: 'REFRESH_POLICY_MODE_UNSPECIFIED',
  /** Uses DirectQuery for data within the refresh window and Import for archived data. */
  REFRESH_POLICY_MODE_HYBRID: 'REFRESH_POLICY_MODE_HYBRID',
  /** Uses Import mode for all partitions; no DirectQuery overlay. */
  REFRESH_POLICY_MODE_IMPORT_ONLY: 'REFRESH_POLICY_MODE_IMPORT_ONLY',
} as const;
export type RefreshPolicyMode =
  | (typeof RefreshPolicyMode)[keyof typeof RefreshPolicyMode]
  | (string & {});

/**
 * The repair history item type. Indicates whether a run is the original run or
 * a repair run.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RepairType = {
  ORIGINAL: 'ORIGINAL',
  REPAIR: 'REPAIR',
} as const;
export type RepairType =
  | (typeof RepairType)[keyof typeof RepairType]
  | (string & {});

/**
 * The type of a run.
 * * `JOB_RUN`: Normal job run. A run created with :method:jobs/runNow.
 * * `WORKFLOW_RUN`: Workflow run. A run created with [dbutils.notebook.run](/dev-tools/databricks-utils.html#dbutils-workflow).
 * * `SUBMIT_RUN`: Submit run. A run created with :method:jobs/submit.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RunType = {
  JOB_RUN: 'JOB_RUN',
  WORKFLOW_RUN: 'WORKFLOW_RUN',
  SUBMIT_RUN: 'SUBMIT_RUN',
} as const;
export type RunType = (typeof RunType)[keyof typeof RunType] | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RuntimeEngine = {
  /**
   * Default value. In this case, ignore the RUNTIME_ENGINE
   * parameter and do a spark version lookup entirely on the sparkVersion string.
   */
  NULL: 'NULL',
  /** Use standard engine */
  STANDARD: 'STANDARD',
  /** Use Photon engine */
  PHOTON: 'PHOTON',
} as const;
export type RuntimeEngine =
  | (typeof RuntimeEngine)[keyof typeof RuntimeEngine]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SchedulePauseStatus = {
  UNPAUSED: 'UNPAUSED',
  PAUSED: 'PAUSED',
} as const;
export type SchedulePauseStatus =
  | (typeof SchedulePauseStatus)[keyof typeof SchedulePauseStatus]
  | (string & {});

/**
 * Optional location type of the SQL file. When set to `WORKSPACE`, the SQL file will be retrieved\
 * from the local <Databricks> workspace. When set to `GIT`, the SQL file will be retrieved from a Git repository
 * defined in `git_source`. If the value is empty, the task will use `GIT` if `git_source` is defined and `WORKSPACE` otherwise.
 *
 * * `WORKSPACE`: SQL file is located in <Databricks> workspace.
 * * `GIT`: SQL file is located in cloud Git provider.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Source = {
  WORKSPACE: 'WORKSPACE',
  GIT: 'GIT',
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

/**
 * The strategy used to evaluate a SQL condition trigger against a query result set.
 *
 * * `SQL_CONDITION_TRIGGER_MODE_UNSPECIFIED`: Sentinel zero-value. Not a valid input — the
 * validator rejects this when sent explicitly. Internally treated as `QUERY_RETURNS_ROWS`
 * when reading legacy data that predates this field.
 * * `QUERY_RETURNS_ROWS`: Fires whenever the result set has at least one row. Zero rows means
 * the condition is not met. This is the original SQL condition behavior.
 * * `RESULT_VALUE_CHANGES`: Fires whenever the query's single result value differs from the
 * previous evaluation. The first evaluation stores the result as a baseline and does not
 * fire. Queries must return exactly one cell (one row, one column).
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SqlConditionTriggerMode = {
  SQL_CONDITION_TRIGGER_MODE_UNSPECIFIED:
    'SQL_CONDITION_TRIGGER_MODE_UNSPECIFIED',
  QUERY_RETURNS_ROWS: 'QUERY_RETURNS_ROWS',
  RESULT_VALUE_CHANGES: 'RESULT_VALUE_CHANGES',
} as const;
export type SqlConditionTriggerMode =
  | (typeof SqlConditionTriggerMode)[keyof typeof SqlConditionTriggerMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const StorageMode = {
  DIRECT_QUERY: 'DIRECT_QUERY',
  IMPORT: 'IMPORT',
  DUAL: 'DUAL',
} as const;
export type StorageMode =
  | (typeof StorageMode)[keyof typeof StorageMode]
  | (string & {});

/**
 * An optional value indicating the condition that determines whether the task should be run once its dependencies have been completed. When omitted, defaults to `ALL_SUCCESS`.
 *
 * Possible values are:
 * * `ALL_SUCCESS`: All dependencies have executed and succeeded
 * * `AT_LEAST_ONE_SUCCESS`: At least one dependency has succeeded
 * * `NONE_FAILED`: None of the dependencies have failed and at least one was executed
 * * `ALL_DONE`: All dependencies have been completed
 * * `AT_LEAST_ONE_FAILED`: At least one dependency failed
 * * `ALL_FAILED`: ALl dependencies have failed
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TaskDependencyType = {
  ALL_SUCCESS: 'ALL_SUCCESS',
  ALL_DONE: 'ALL_DONE',
  NONE_FAILED: 'NONE_FAILED',
  AT_LEAST_ONE_SUCCESS: 'AT_LEAST_ONE_SUCCESS',
  ALL_FAILED: 'ALL_FAILED',
  AT_LEAST_ONE_FAILED: 'AT_LEAST_ONE_FAILED',
} as const;
export type TaskDependencyType =
  | (typeof TaskDependencyType)[keyof typeof TaskDependencyType]
  | (string & {});

/**
 * task retry mode of the continuous job
 * * NEVER: The failed task will not be retried.
 * * ON_FAILURE: Retry a failed task if at least one other task in the job is still running its first attempt.
 * When this condition is no longer met or the retry limit is reached, the job run is cancelled and a new run is started.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TaskRetryMode = {
  NEVER: 'NEVER',
  ON_FAILURE: 'ON_FAILURE',
} as const;
export type TaskRetryMode =
  | (typeof TaskRetryMode)[keyof typeof TaskRetryMode]
  | (string & {});

/**
 * The type of trigger that fired this run.
 *
 * * `PERIODIC`: Schedules that periodically trigger runs, such as a cron scheduler.
 * * `ONE_TIME`: One time triggers that fire a single run. This occurs you triggered a single run on demand through the UI or the API.
 * * `RETRY`: Indicates a run that is triggered as a retry of a previously failed run. This occurs when you request to re-run the job in case of failures.
 * * `RUN_JOB_TASK`: Indicates a run that is triggered using a Run Job task.
 * * `FILE_ARRIVAL`: Indicates a run that is triggered by a file arrival.
 * * `CONTINUOUS`: Indicates a run that is triggered by a continuous job.
 * * `TABLE`: Indicates a run that is triggered by a table update.
 * * `CONTINUOUS_RESTART`: Indicates a run created by user to manually restart a continuous job run.
 * * `MODEL`: Indicates a run that is triggered by a model update.
 * * `JOB_COMPLETION`: Indicates a run that is triggered by an upstream job completion.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TriggerType = {
  PERIODIC: 'PERIODIC',
  ONE_TIME: 'ONE_TIME',
  RETRY: 'RETRY',
  RUN_JOB_TASK: 'RUN_JOB_TASK',
  FILE_ARRIVAL: 'FILE_ARRIVAL',
  CONTINUOUS: 'CONTINUOUS',
  TABLE: 'TABLE',
  CONTINUOUS_RESTART: 'CONTINUOUS_RESTART',
  JOB_COMPLETION: 'JOB_COMPLETION',
} as const;
export type TriggerType =
  | (typeof TriggerType)[keyof typeof TriggerType]
  | (string & {});

/**
 * * `NOTEBOOK`: Notebook view item.
 * * `DASHBOARD`: Dashboard view item.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ViewType = {
  NOTEBOOK: 'NOTEBOOK',
  DASHBOARD: 'DASHBOARD',
} as const;
export type ViewType = (typeof ViewType)[keyof typeof ViewType] | (string & {});

/**
 * * `CODE`: Code view of the notebook.
 * * `DASHBOARDS`: All dashboard views of the notebook.
 * * `ALL`: All views of the notebook.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ViewsToExport = {
  CODE: 'CODE',
  DASHBOARDS: 'DASHBOARDS',
  ALL: 'ALL',
} as const;
export type ViewsToExport =
  | (typeof ViewsToExport)[keyof typeof ViewsToExport]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AccessControlRequest_JobPermission = {
  CAN_VIEW: 'CAN_VIEW',
  CAN_MANAGE_RUN: 'CAN_MANAGE_RUN',
  IS_OWNER: 'IS_OWNER',
  CAN_MANAGE: 'CAN_MANAGE',
  /** Edit the asset configuration; does not grant delete, move, or manage-permissions. */
  CAN_EDIT: 'CAN_EDIT',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AccessControlRequest_JobPermission =
  | (typeof AccessControlRequest_JobPermission)[keyof typeof AccessControlRequest_JobPermission]
  | (string & {});

/** The extraction mode. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AiExtractFunction_Mode = {
  /** Standard extraction. Selected when the mode is left unspecified. */
  MODE_UNSPECIFIED: 'MODE_UNSPECIFIED',
  /**
   * More powerful extraction for complex schemas, long documents, and
   * reasoning-heavy extractions.
   */
  MODE_PRECISION: 'MODE_PRECISION',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AiExtractFunction_Mode =
  | (typeof AiExtractFunction_Mode)[keyof typeof AiExtractFunction_Mode]
  | (string & {});

/** An element type that AI descriptions can be generated for. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AiParseDocumentFunction_DescriptionElementType = {
  DESCRIPTION_ELEMENT_TYPE_UNSPECIFIED: 'DESCRIPTION_ELEMENT_TYPE_UNSPECIFIED',
  /** All supported element types. */
  DESCRIPTION_ELEMENT_TYPE_ALL: 'DESCRIPTION_ELEMENT_TYPE_ALL',
  /** Figures. */
  DESCRIPTION_ELEMENT_TYPE_FIGURE: 'DESCRIPTION_ELEMENT_TYPE_FIGURE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AiParseDocumentFunction_DescriptionElementType =
  | (typeof AiParseDocumentFunction_DescriptionElementType)[keyof typeof AiParseDocumentFunction_DescriptionElementType]
  | (string & {});

/**
 * Scheduling priority class for a workload — its priority and preemptability
 * when the scheduler ranks pending work.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AiRuntimeTask_PriorityClass = {
  /** Medium priority; not preemptable. */
  NORMAL: 'NORMAL',
  /** Highest priority; not preemptable. */
  HIGH: 'HIGH',
  /** Lowest priority; preemptable by higher-priority workloads. */
  PREEMPTABLE: 'PREEMPTABLE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AiRuntimeTask_PriorityClass =
  | (typeof AiRuntimeTask_PriorityClass)[keyof typeof AiRuntimeTask_PriorityClass]
  | (string & {});

/** Same alert evaluation state as in redash-v2/api/proto/alertsv2/alerts.proto */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AlertEvaluationState_AlertEvaluationState = {
  ALERT_EVALUATION_STATE_UNSPECIFIED: 'ALERT_EVALUATION_STATE_UNSPECIFIED',
  UNKNOWN: 'UNKNOWN',
  TRIGGERED: 'TRIGGERED',
  OK: 'OK',
  ERROR: 'ERROR',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AlertEvaluationState_AlertEvaluationState =
  | (typeof AlertEvaluationState_AlertEvaluationState)[keyof typeof AlertEvaluationState_AlertEvaluationState]
  | (string & {});

/**
 * Copied from elastic-spark-common/api/messages/runs.proto.
 * Using the original definition to remove coupling with jobs API definition
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomTaskRunLifeCycleState_CleanRoomTaskRunLifeCycleState = {
  RUN_LIFE_CYCLE_STATE_UNSPECIFIED: 'RUN_LIFE_CYCLE_STATE_UNSPECIFIED',
  PENDING: 'PENDING',
  RUNNING: 'RUNNING',
  TERMINATING: 'TERMINATING',
  TERMINATED: 'TERMINATED',
  SKIPPED: 'SKIPPED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  BLOCKED: 'BLOCKED',
  WAITING_FOR_RETRY: 'WAITING_FOR_RETRY',
  QUEUED: 'QUEUED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoomTaskRunLifeCycleState_CleanRoomTaskRunLifeCycleState =
  | (typeof CleanRoomTaskRunLifeCycleState_CleanRoomTaskRunLifeCycleState)[keyof typeof CleanRoomTaskRunLifeCycleState_CleanRoomTaskRunLifeCycleState]
  | (string & {});

/**
 * Copied from elastic-spark-common/api/messages/runs.proto.
 * Using the original definition to avoid cyclic dependency.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomTaskRunResultState_CleanRoomTaskRunResultState = {
  RUN_RESULT_STATE_UNSPECIFIED: 'RUN_RESULT_STATE_UNSPECIFIED',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
  TIMEDOUT: 'TIMEDOUT',
  CANCELED: 'CANCELED',
  MAXIMUM_CONCURRENT_RUNS_REACHED: 'MAXIMUM_CONCURRENT_RUNS_REACHED',
  UPSTREAM_CANCELED: 'UPSTREAM_CANCELED',
  UPSTREAM_FAILED: 'UPSTREAM_FAILED',
  EXCLUDED: 'EXCLUDED',
  EVICTED: 'EVICTED',
  SUCCESS_WITH_FAILURES: 'SUCCESS_WITH_FAILURES',
  UPSTREAM_EVICTED: 'UPSTREAM_EVICTED',
  /** 12 is reserved for previously used SUCCESS_WITH_SKIPPED_CELLS */
  DISABLED: 'DISABLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoomTaskRunResultState_CleanRoomTaskRunResultState =
  | (typeof CleanRoomTaskRunResultState_CleanRoomTaskRunResultState)[keyof typeof CleanRoomTaskRunResultState_CleanRoomTaskRunResultState]
  | (string & {});

/**
 * Hardware accelerator type for the AiRuntime workload. Per-node
 * accelerator count is encoded in the value name (e.g. `GPU_8xH100` means
 * 8 H100s per node).
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ComputeSpec_AcceleratorType = {
  /** Single A10 GPU per node. Good for development and small workloads. */
  GPU_1X_A10: 'GPU_1xA10',
  /** Single H100 GPU per node. */
  GPU_1X_H100: 'GPU_1xH100',
  /** Eight H100 GPUs per node. Typical for distributed training. */
  GPU_8X_H100: 'GPU_8xH100',
  /** Eight B300 GPUs per node. */
  GPU_8X_B300: 'GPU_8xB300',
  /** NVIDIA RTX PRO 6000 Blackwell GPU. */
  GPU_1X_RTX6000: 'GPU_1xRTX6000',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ComputeSpec_AcceleratorType =
  | (typeof ComputeSpec_AcceleratorType)[keyof typeof ComputeSpec_AcceleratorType]
  | (string & {});

/**
 * * `EQUAL_TO`, `NOT_EQUAL` operators perform string comparison of their operands. This means that `“12.0” == “12”` will evaluate to `false`.
 * * `GREATER_THAN`, `GREATER_THAN_OR_EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL` operators perform numeric comparison of their operands. `“12.0” >= “12”` will evaluate to `true`, `“10.0” >= “12”` will evaluate to `false`.
 *
 * The boolean comparison to task values can be implemented with operators `EQUAL_TO`, `NOT_EQUAL`. If a task value was set to a boolean value, it will be serialized to `“true”` or `“false”` for the comparison.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ConditionTask_ConditionTaskOperator = {
  EQUAL_TO: 'EQUAL_TO',
  GREATER_THAN: 'GREATER_THAN',
  GREATER_THAN_OR_EQUAL: 'GREATER_THAN_OR_EQUAL',
  LESS_THAN: 'LESS_THAN',
  LESS_THAN_OR_EQUAL: 'LESS_THAN_OR_EQUAL',
  NOT_EQUAL: 'NOT_EQUAL',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ConditionTask_ConditionTaskOperator =
  | (typeof ConditionTask_ConditionTaskOperator)[keyof typeof ConditionTask_ConditionTaskOperator]
  | (string & {});

/** The status that all upstream jobs must have before a job completion trigger fires. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const JobCompletionTriggerConfiguration_IfStatus = {
  /**
   * All upstream jobs completed successfully. A run is considered successful when its termination code is
   * `SUCCESS` or `SUCCESS_WITH_FAILURES`.
   */
  SUCCESS: 'SUCCESS',
  /**
   * All upstream jobs completed unsuccessfully. A run is considered unsuccessful when its termination code is
   * neither `SUCCESS` nor `SUCCESS_WITH_FAILURES`.
   */
  FAILED: 'FAILED',
  /** All upstream jobs completed, regardless of their termination codes. */
  DONE: 'DONE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type JobCompletionTriggerConfiguration_IfStatus =
  | (typeof JobCompletionTriggerConfiguration_IfStatus)[keyof typeof JobCompletionTriggerConfiguration_IfStatus]
  | (string & {});

/**
 * * `BUNDLE`: The job is managed by Databricks Asset Bundle.
 * * `SYSTEM_MANAGED`: The job is managed by <Databricks> and is read-only.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const JobDeployment_DeploymentKind = {
  BUNDLE: 'BUNDLE',
  SYSTEM_MANAGED: 'SYSTEM_MANAGED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type JobDeployment_DeploymentKind =
  | (typeof JobDeployment_DeploymentKind)[keyof typeof JobDeployment_DeploymentKind]
  | (string & {});

/**
 * Dirty state indicates the job is not fully synced with the job specification
 * in the remote repository.
 *
 * Possible values are:
 * * `NOT_SYNCED`: The job is not yet synced with the remote job specification. Import the remote job specification from UI to make the job fully synced.
 * * `DISCONNECTED`: The job is temporary disconnected from the remote job specification and is allowed for live edit. Import the remote job specification again from UI to make the job fully synced.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const JobSource_DirtyState = {
  NOT_SYNCED: 'NOT_SYNCED',
  DISCONNECTED: 'DISCONNECTED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type JobSource_DirtyState =
  | (typeof JobSource_DirtyState)[keyof typeof JobSource_DirtyState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ModelTriggerConfiguration_ModelTriggerCondition = {
  CONDITION_UNSPECIFIED: 'CONDITION_UNSPECIFIED',
  MODEL_CREATED: 'MODEL_CREATED',
  MODEL_VERSION_READY: 'MODEL_VERSION_READY',
  MODEL_ALIAS_SET: 'MODEL_ALIAS_SET',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ModelTriggerConfiguration_ModelTriggerCondition =
  | (typeof ModelTriggerConfiguration_ModelTriggerCondition)[keyof typeof ModelTriggerConfiguration_ModelTriggerCondition]
  | (string & {});

/**
 * PerformanceTarget defines how performant (lower latency) or cost efficient the execution of run on serverless compute should be.
 * The performance mode on the job or pipeline should map to a performance setting that is passed to Cluster Manager
 * (see cluster-common PerformanceTarget).
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PerformanceTarget_PerformanceTarget = {
  PERFORMANCE_TARGET_UNSPECIFIED: 'PERFORMANCE_TARGET_UNSPECIFIED',
  /** Prioritizes fast compute startup and execution times. */
  PERFORMANCE_OPTIMIZED: 'PERFORMANCE_OPTIMIZED',
  /** Prioritizes the lowest cost. Startup and execution times are longer and can vary. */
  COST_OPTIMIZED: 'COST_OPTIMIZED',
  /** Starts in a few minutes with standard execution times. */
  STANDARD: 'STANDARD',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PerformanceTarget_PerformanceTarget =
  | (typeof PerformanceTarget_PerformanceTarget)[keyof typeof PerformanceTarget_PerformanceTarget]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PeriodicTriggerConfiguration_TimeUnit = {
  TIME_UNIT_UNSPECIFIED: 'TIME_UNIT_UNSPECIFIED',
  HOURS: 'HOURS',
  DAYS: 'DAYS',
  WEEKS: 'WEEKS',
  /** Run the job every N minutes. */
  MINUTES: 'MINUTES',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PeriodicTriggerConfiguration_TimeUnit =
  | (typeof PeriodicTriggerConfiguration_TimeUnit)[keyof typeof PeriodicTriggerConfiguration_TimeUnit]
  | (string & {});

/**
 * The reason for queuing the run.
 * * `ACTIVE_RUNS_LIMIT_REACHED`: The run was queued due to reaching the workspace limit of active task runs.
 * * `MAX_CONCURRENT_RUNS_REACHED`: The run was queued due to reaching the per-job limit of concurrent job runs.
 * * `ACTIVE_RUN_JOB_TASKS_LIMIT_REACHED`: The run was queued due to reaching the workspace limit of active run job tasks.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const QueueDetailsCode_Code = {
  ACTIVE_RUNS_LIMIT_REACHED: 'ACTIVE_RUNS_LIMIT_REACHED',
  MAX_CONCURRENT_RUNS_REACHED: 'MAX_CONCURRENT_RUNS_REACHED',
  ACTIVE_RUN_JOB_TASKS_LIMIT_REACHED: 'ACTIVE_RUN_JOB_TASKS_LIMIT_REACHED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type QueueDetailsCode_Code =
  | (typeof QueueDetailsCode_Code)[keyof typeof QueueDetailsCode_Code]
  | (string & {});

/**
 * A value indicating the run's lifecycle state. The possible values are:
 * * `QUEUED`: The run is queued.
 * * `PENDING`: The run is waiting to be executed while the cluster and execution context are being prepared.
 * * `RUNNING`: The task of this run is being executed.
 * * `TERMINATING`: The task of this run has completed, and the cluster and execution context are being cleaned up.
 * * `TERMINATED`: The task of this run has completed, and the cluster and execution context have been cleaned up. This state is terminal.
 * * `SKIPPED`: This run was aborted because a previous run of the same job was already active. This state is terminal.
 * * `INTERNAL_ERROR`: An exceptional state that indicates a failure in the Jobs service, such as network failure over a long period. If a run on a new cluster ends in the `INTERNAL_ERROR` state, the Jobs service terminates the cluster as soon as possible. This state is terminal.
 * * `BLOCKED`: The run is blocked on an upstream dependency.
 * * `WAITING_FOR_RETRY`: The run is waiting for a retry.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RunLifeCycleState_RunLifeCycleState = {
  PENDING: 'PENDING',
  RUNNING: 'RUNNING',
  TERMINATING: 'TERMINATING',
  TERMINATED: 'TERMINATED',
  SKIPPED: 'SKIPPED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  BLOCKED: 'BLOCKED',
  WAITING_FOR_RETRY: 'WAITING_FOR_RETRY',
  QUEUED: 'QUEUED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type RunLifeCycleState_RunLifeCycleState =
  | (typeof RunLifeCycleState_RunLifeCycleState)[keyof typeof RunLifeCycleState_RunLifeCycleState]
  | (string & {});

/** The current state of the run. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RunLifecycleStateV2_State = {
  BLOCKED: 'BLOCKED',
  PENDING: 'PENDING',
  QUEUED: 'QUEUED',
  RUNNING: 'RUNNING',
  TERMINATING: 'TERMINATING',
  TERMINATED: 'TERMINATED',
  /**
   * Runs in the Waiting state (e.g. cost-optimized runs) are intentionally delayed until an
   * optimal compute scheduling time
   */
  WAITING: 'WAITING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type RunLifecycleStateV2_State =
  | (typeof RunLifecycleStateV2_State)[keyof typeof RunLifecycleStateV2_State]
  | (string & {});

/**
 * A value indicating the run's result. The possible values are:
 * * `SUCCESS`: The task completed successfully.
 * * `FAILED`: The task completed with an error.
 * * `TIMEDOUT`: The run was stopped after reaching the timeout.
 * * `CANCELED`: The run was canceled at user request.
 * * `MAXIMUM_CONCURRENT_RUNS_REACHED`: The run was skipped because the maximum concurrent runs were reached.
 * * `EXCLUDED`: The run was skipped because the necessary conditions were not met.
 * * `SUCCESS_WITH_FAILURES`: The job run completed successfully with some failures; leaf tasks were successful.
 * * `UPSTREAM_FAILED`: The run was skipped because of an upstream failure.
 * * `UPSTREAM_CANCELED`: The run was skipped because an upstream task was canceled.
 * * `DISABLED`: The run was skipped because it was disabled explicitly by the user.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RunResultState_RunResultState = {
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
  TIMEDOUT: 'TIMEDOUT',
  CANCELED: 'CANCELED',
  MAXIMUM_CONCURRENT_RUNS_REACHED: 'MAXIMUM_CONCURRENT_RUNS_REACHED',
  UPSTREAM_CANCELED: 'UPSTREAM_CANCELED',
  UPSTREAM_FAILED: 'UPSTREAM_FAILED',
  EXCLUDED: 'EXCLUDED',
  SUCCESS_WITH_FAILURES: 'SUCCESS_WITH_FAILURES',
  DISABLED: 'DISABLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type RunResultState_RunResultState =
  | (typeof RunResultState_RunResultState)[keyof typeof RunResultState_RunResultState]
  | (string & {});

/**
 * The state of the SQL alert.
 *
 * * UNKNOWN: alert yet to be evaluated
 * * OK: alert evaluated and did not fulfill trigger conditions
 * * TRIGGERED: alert evaluated and fulfilled trigger conditions
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SqlAlertState_SqlAlertState = {
  UNKNOWN: 'UNKNOWN',
  OK: 'OK',
  TRIGGERED: 'TRIGGERED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type SqlAlertState_SqlAlertState =
  | (typeof SqlAlertState_SqlAlertState)[keyof typeof SqlAlertState_SqlAlertState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SqlTask_SqlTaskQueryStatus = {
  PENDING: 'PENDING',
  RUNNING: 'RUNNING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
  CANCELLED: 'CANCELLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type SqlTask_SqlTaskQueryStatus =
  | (typeof SqlTask_SqlTaskQueryStatus)[keyof typeof SqlTask_SqlTaskQueryStatus]
  | (string & {});

/**
 * The output format of an exported tabular data file. Must be set to a value other than
 * `FILE_FORMAT_UNSPECIFIED`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Subscription_Attachment_DataAttachment_FileFormat = {
  /**
   * The file format is unspecified. This is not a valid selection; a concrete format
   * must be chosen.
   */
  FILE_FORMAT_UNSPECIFIED: 'FILE_FORMAT_UNSPECIFIED',
  /** Each widget's data is exported as a comma-separated values (CSV) file. */
  FILE_FORMAT_CSV: 'FILE_FORMAT_CSV',
  /** Each widget's data is exported as a tab-separated values (TSV) file. */
  FILE_FORMAT_TSV: 'FILE_FORMAT_TSV',
  /** Each widget's data is exported as a Microsoft Excel (.xlsx) file. */
  FILE_FORMAT_EXCEL: 'FILE_FORMAT_EXCEL',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type Subscription_Attachment_DataAttachment_FileFormat =
  | (typeof Subscription_Attachment_DataAttachment_FileFormat)[keyof typeof Subscription_Attachment_DataAttachment_FileFormat]
  | (string & {});

/** Determines which dashboard pages are attached to the notification. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Subscription_Attachment_PageAttachment_PageSelection = {
  /** Attaches only the first page of the dashboard. */
  PAGE_SELECTION_UNSPECIFIED: 'PAGE_SELECTION_UNSPECIFIED',
  /** Attaches every page of the dashboard. */
  PAGE_SELECTION_ALL: 'PAGE_SELECTION_ALL',
  /** Attaches only the pages listed in `page_ids`. */
  PAGE_SELECTION_SUBSET: 'PAGE_SELECTION_SUBSET',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type Subscription_Attachment_PageAttachment_PageSelection =
  | (typeof Subscription_Attachment_PageAttachment_PageSelection)[keyof typeof Subscription_Attachment_PageAttachment_PageSelection]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TableTriggerConfiguration_Condition = {
  ANY_UPDATED: 'ANY_UPDATED',
  ALL_UPDATED: 'ALL_UPDATED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type TableTriggerConfiguration_Condition =
  | (typeof TableTriggerConfiguration_Condition)[keyof typeof TableTriggerConfiguration_Condition]
  | (string & {});

/**
 * The code indicates why the run was terminated. Additional codes might be introduced in future releases.
 * * `SUCCESS`: The run was completed successfully.
 * * `SUCCESS_WITH_FAILURES`: The run was completed successfully but some child runs failed.
 * * `USER_CANCELED`: The run was successfully canceled during execution by a user.
 * * `CANCELED`: The run was canceled during execution by the <Databricks> platform; for example, if the maximum run duration was exceeded.
 * * `SKIPPED`: Run was never executed, for example, if the upstream task run failed, the dependency type condition was not met, or there were no material tasks to execute.
 * * `INTERNAL_ERROR`: The run encountered an unexpected error. Refer to the state message for further details.
 * * `DRIVER_ERROR`: The run encountered an error while communicating with the Spark Driver.
 * * `CLUSTER_ERROR`: The run failed due to a cluster error. Refer to the state message for further details.
 * * `REPOSITORY_CHECKOUT_FAILED`: Failed to complete the checkout due to an error when communicating with the third party service.
 * * `INVALID_CLUSTER_REQUEST`: The run failed because it issued an invalid request to start the cluster.
 * * `WORKSPACE_RUN_LIMIT_EXCEEDED`: The workspace has reached the quota for the maximum number of concurrent active runs. Consider scheduling the runs over a larger time frame.
 * * `FEATURE_DISABLED`: The run failed because it tried to access a feature unavailable for the workspace.
 * * `CLUSTER_REQUEST_LIMIT_EXCEEDED`: The number of cluster creation, start, and upsize requests have exceeded the allotted rate limit. Consider spreading the run execution over a larger time frame.
 * * `STORAGE_ACCESS_ERROR`: The run failed due to an error when accessing the customer blob storage. Refer to the state message for further details.
 * * `RUN_EXECUTION_ERROR`: The run was completed with task failures. For more details, refer to the state message or run output.
 * * `UNAUTHORIZED_ERROR`: The run failed due to a permission issue while accessing a resource. Refer to the state message for further details.
 * * `LIBRARY_INSTALLATION_ERROR`: The run failed while installing the user-requested library. Refer to the state message for further details. The causes might include, but are not limited to: The provided library is invalid, there are insufficient permissions to install the library, and so forth.
 * * `MAX_CONCURRENT_RUNS_EXCEEDED`: The scheduled run exceeds the limit of maximum concurrent runs set for the job.
 * * `MAX_SPARK_CONTEXTS_EXCEEDED`: The run is scheduled on a cluster that has already reached the maximum number of contexts it is configured to create. See: [Link](https://kb.databricks.com/en_US/notebooks/too-many-execution-contexts-are-open-right-now).
 * * `RESOURCE_NOT_FOUND`: A resource necessary for run execution does not exist. Refer to the state message for further details.
 * * `INVALID_RUN_CONFIGURATION`: The run failed due to an invalid configuration. Refer to the state message for further details.
 * * `CLOUD_FAILURE`: The run failed due to a cloud provider issue. Refer to the state message for further details.
 * * `MAX_JOB_QUEUE_SIZE_EXCEEDED`: The run was skipped due to reaching the job level queue size limit.
 * * `DISABLED`: The run was never executed because it was disabled explicitly by the user.
 * * `BREAKING_CHANGE`: Run failed because of an intentional breaking change in Spark, but it will be retried with a mitigation config.
 * * `CLUSTER_TERMINATED_BY_USER`: The run failed because the externally managed cluster entered an unusable state, likely due to the user terminating or restarting it outside the jobs service.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TerminationCode_Code = {
  SUCCESS: 'SUCCESS',
  CANCELED: 'CANCELED',
  /** DriverError represents failures when the driver restarted, or became unhealthy or unreachable during the run. */
  DRIVER_ERROR: 'DRIVER_ERROR',
  /**
   * ClusterError represents failures due to cluster issues. These include the failures that occur during
   * creation of a new cluster / starting up an existing cluster, cluster issues and timeouts during the job run
   */
  CLUSTER_ERROR: 'CLUSTER_ERROR',
  /** Returned if [[ProjectCheckoutInternalRepo]] RPC fails */
  REPOSITORY_CHECKOUT_FAILED: 'REPOSITORY_CHECKOUT_FAILED',
  /**
   * *
   * InvalidClusterRequest represents failures when the user provides invalid input for a cluster
   * configuration for the run. For example, providing invalid parameter Values in the request/
   * providing a bad request etc
   */
  INVALID_CLUSTER_REQUEST: 'INVALID_CLUSTER_REQUEST',
  /**
   * *
   * Returned if an org set a limit for number of their concurrent active runs and the run couldn't start
   * because it would exceed this limit.
   */
  WORKSPACE_RUN_LIMIT_EXCEEDED: 'WORKSPACE_RUN_LIMIT_EXCEEDED',
  FEATURE_DISABLED: 'FEATURE_DISABLED',
  /**
   * *
   * ClusterRequestLimitExceeded represents failures when cluster
   * creation, start, and upsize requests for a workspace exceeded the rate limit of
   * [[com.databricks.backend.cluster.ClusterSizeConf.upsizeRefillRatePerMinPerOrg]] nodes per min.
   */
  CLUSTER_REQUEST_LIMIT_EXCEEDED: 'CLUSTER_REQUEST_LIMIT_EXCEEDED',
  /**
   * *
   * StorageAccessError represents failures when the access to user's <Databricks> file system fails.
   * For example, misconfiguration on user's side like deleting AWS S3 bucket without cancelling the workspace,
   * their Azure account being disabled, the storage buckets not being found etc.
   */
  STORAGE_ACCESS_ERROR: 'STORAGE_ACCESS_ERROR',
  RUN_EXECUTION_ERROR: 'RUN_EXECUTION_ERROR',
  UNAUTHORIZED_ERROR: 'UNAUTHORIZED_ERROR',
  /**
   * *
   * LibraryInstallationError represents failures due to issues related library installation.
   * These include the failures that occur when the user provided invalid library or user not having
   * enough permissions to install the library or any cloud dependency/ infrastructure failures during
   * library installation etc
   */
  LIBRARY_INSTALLATION_ERROR: 'LIBRARY_INSTALLATION_ERROR',
  MAX_CONCURRENT_RUNS_EXCEEDED: 'MAX_CONCURRENT_RUNS_EXCEEDED',
  MAX_SPARK_CONTEXTS_EXCEEDED: 'MAX_SPARK_CONTEXTS_EXCEEDED',
  RESOURCE_NOT_FOUND: 'RESOURCE_NOT_FOUND',
  INVALID_RUN_CONFIGURATION: 'INVALID_RUN_CONFIGURATION',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  CLOUD_FAILURE: 'CLOUD_FAILURE',
  MAX_JOB_QUEUE_SIZE_EXCEEDED: 'MAX_JOB_QUEUE_SIZE_EXCEEDED',
  SKIPPED: 'SKIPPED',
  USER_CANCELED: 'USER_CANCELED',
  BUDGET_POLICY_LIMIT_EXCEEDED: 'BUDGET_POLICY_LIMIT_EXCEEDED',
  DISABLED: 'DISABLED',
  /**
   * SuccessWithFailures represents that some child runs failed
   * but the run was ultimately successful.
   */
  SUCCESS_WITH_FAILURES: 'SUCCESS_WITH_FAILURES',
  /** Run failed because of an intentional breaking change in Spark, but it will be retried with a mitigation config. */
  BREAKING_CHANGE: 'BREAKING_CHANGE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type TerminationCode_Code =
  | (typeof TerminationCode_Code)[keyof typeof TerminationCode_Code]
  | (string & {});

/**
 * * `SUCCESS`: The run terminated without any issues
 * * `INTERNAL_ERROR`: An error occurred in the <Databricks> platform. Please look at the [status page](https://status.databricks.com/) or contact support if the issue persists.
 * * `CLIENT_ERROR`: The run was terminated because of an error caused by user input or the job configuration.
 * * `CLOUD_FAILURE`: The run was terminated because of an issue with your cloud provider.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TerminationType_Type = {
  SUCCESS: 'SUCCESS',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  CLIENT_ERROR: 'CLIENT_ERROR',
  CLOUD_FAILURE: 'CLOUD_FAILURE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type TerminationType_Type =
  | (typeof TerminationType_Type)[keyof typeof TerminationType_Type]
  | (string & {});

export interface AccessControlRequest {
  principalName?:
    | {$case: 'userName'; userName: string}
    | {$case: 'groupName'; groupName: string}
    | {$case: 'servicePrincipalName'; servicePrincipalName: string}
    | undefined;
  permissionLevel?: AccessControlRequest_JobPermission | undefined;
}

/** A storage location in Adls Gen2 */
export interface Adlsgen2Info {
  /** abfss destination, e.g. `abfss://<container-name>@<storage-account-name>.dfs.core.windows.net/<directory-name>`. */
  destination?: string | undefined;
}

/**
 * Configuration for a task that runs the `ai_classify` function.
 *
 * The label set comes from exactly one of two places: `inline_labels`, which
 * holds up to 10 labels, or a Unity Catalog table named by `label_table`. Use
 * `label_table` for a larger label set.
 */
export interface AiClassifyFunction {
  /** Where the labels come from. Exactly one source must be set. */
  labelSource?:
    | {
        $case: 'inlineLabels';
        /** Labels listed inline, for a small label set. */
        inlineLabels: AiClassifyFunction_InlineLabels;
      }
    | undefined;
  /**
   * Global description of the task and domain, passed to the model to improve
   * classification quality.
   */
  instructions?: string | undefined;
  /** The ai_classify function version to invoke (for example, `2.1`). */
  version?: string | undefined;
  /** When true, more than one label can be returned for each input. */
  multilabel?: boolean | undefined;
  /** When true, includes a per-label confidence score in the response. */
  enableConfidenceScores?: boolean | undefined;
  /** When true, includes a rationale explaining each classification in the response. */
  enableRationales?: boolean | undefined;
}

/** A label set listed inline. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AiClassifyFunction_InlineLabels {
  /**
   * The labels an input can be classified as. At least two labels are required
   * unless `multilabel` is true, which also accepts a single label.
   */
  labels?: AiClassifyFunction_Label[] | undefined;
}

/** One label the input can be classified as. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AiClassifyFunction_Label {
  /** The name returned when an input is classified as this label. */
  name?: string | undefined;
  /** Guidance describing what belongs under this label. */
  description?: string | undefined;
}

/**
 * Configuration for a task that runs the `ai_extract` function.
 *
 * The fields to extract come from exactly one of two places: an existing AI
 * Extract agent, named by `agent_id`, or the inline `schema` and `instructions`.
 * Set `agent_id` or the inline fields, not both.
 */
export interface AiExtractFunction {
  /**
   * The extraction schema defining the fields to extract, as a JSON string.
   * Either an array of field names (e.g. ["company", "valuation"]) or an object
   * mapping each field name to a type and an optional description. Supported
   * types are string, integer, number, boolean, enum, object, and array; all
   * fields are optional.
   */
  schema?: string | undefined;
  /**
   * Global description of the task and domain, passed to the model to improve
   * extraction quality.
   */
  instructions?: string | undefined;
  /** The ai_extract function version to invoke (for example, `2.1`). */
  version?: string | undefined;
  /** The extraction mode. Defaults to standard extraction when unspecified. */
  mode?: AiExtractFunction_Mode | undefined;
  /**
   * When true, includes citation metadata locating each extracted value in the
   * source.
   */
  enableCitations?: boolean | undefined;
  /** When true, includes a per-field confidence score in the response. */
  enableConfidenceScores?: boolean | undefined;
}

/** A task that applies an AI function to a set of input documents or rows. */
export interface AiFunctionTask {
  /** The input the function is applied to. Exactly one source must be set. */
  source?:
    | {
        $case: 'deltaTable';
        /** A Unity Catalog Delta table. The function is applied to each row. */
        deltaTable: DeltaTableSource;
      }
    | {
        $case: 'volume';
        /** A Unity Catalog volume. The function is applied to each file. */
        volume: VolumeSource;
      }
    | undefined;
  /**
   * Output destination table. When `table` is unset the task generates a stable name from the
   * function and task identity so a downstream task can reference it.
   */
  output?: QualifiedName | undefined;
  /**
   * The AI function this task runs. Exactly one function must be set.
   * (-- Modelled as a oneof rather than an enum because each function carries
   * its own settings, which are added to these messages as they land. --)
   */
  function?:
    | {
        $case: 'aiParseDocument';
        /** Parses the input documents into structured text. */
        aiParseDocument: AiParseDocumentFunction;
      }
    | {
        $case: 'aiExtract';
        /** Extracts structured fields from the input documents or rows. */
        aiExtract: AiExtractFunction;
      }
    | {
        $case: 'aiClassify';
        /** Classifies each input document or row into one or more labels. */
        aiClassify: AiClassifyFunction;
      }
    | undefined;
}

/** The result of an AI function task run. Also reported mid-run, so the counts can be partial. */
export interface AiFunctionTaskOutput {
  /**
   * Inputs to process: rows for a Delta table source, files for a volume source. Stays well inside
   * 2^53, so a JavaScript client can hold it exactly.
   */
  totalRowCount?: bigint | undefined;
  /** Inputs with a result so far. Reported per batch, so it can lag mid-run. */
  succeededRowCount?: bigint | undefined;
  /**
   * Inputs permanently failed so far. Each lands in the output table as an error row, and does not
   * on its own fail the run.
   */
  failedRowCount?: bigint | undefined;
  /**
   * Coarse estimate of the time left to run the function over the inputs, from the throughput so
   * far. Covers that work only, not the merge into the output table that follows it.
   */
  estimatedTimeRemaining?: Temporal.Duration | undefined;
  /**
   * The table the run writes its results to. Reported even when `output.table` is unset and the
   * name is generated, so a client can read the table.
   */
  outputTable?: QualifiedName | undefined;
}

/** Configuration for a task that runs the `ai_parse_document` function. */
export interface AiParseDocumentFunction {
  /** The ai_parse_document output schema version to invoke (for example, `2.0`). */
  version?: string | undefined;
  /**
   * Element types to generate AI descriptions for. Leave empty to generate no
   * descriptions; use ALL for every supported type, or list specific types to
   * restrict generation to only those.
   */
  descriptionElementTypes?:
    | AiParseDocumentFunction_DescriptionElementType[]
    | undefined;
  /** Unity Catalog volume path where rendered page and element images are written. */
  imageOutputPath?: string | undefined;
  /**
   * Pages to parse (1-indexed), as a comma-separated list of page numbers or
   * ranges (e.g. "1,3,5-10").
   */
  pageRange?: string | undefined;
}

/**
 * AiRuntimeTask: multi-node GPU compute task definition for Databricks AI
 * Runtime workloads.
 *
 * Jobs-framework-level concepts (retries, per-task timeout, idempotency
 * token, usage/budget policy, permissions) live on the surrounding
 * TaskSettings / run-submit request and are intentionally NOT duplicated
 * here. Users compose `ai_runtime_task` with the standard Jobs/DABs task
 * wrapper to get those.
 */
export interface AiRuntimeTask {
  /**
   * MLflow experiment name for this run. If an experiment with this name
   * already exists under the calling user, the run is appended to it;
   * otherwise a new experiment is created. To target a specific MLflow
   * storage location (for example, when running as a service principal), set
   * `mlflow_experiment_directory`.
   */
  experiment?: string | undefined;
  /**
   * Deployment specs for this task. Exactly one deployment is currently
   * supported (a single entry where every node runs the same command); this
   * is a current-Preview constraint. Role-split workloads (driver + worker,
   * parameter server, separate eval node, etc.) with multiple entries are the
   * eventual intent but not yet supported.
   */
  deployments?: DeploymentSpec[] | undefined;
  /**
   * Workspace or UC volume path of the code-source archive, unpacked on
   * each node and exposed through `$CODE_SOURCE`. Set by first-party
   * tooling; not for direct callers.
   */
  codeSourcePath?: string | undefined;
  /**
   * Optional display name for the MLflow run created under `experiment`. If
   * omitted, MLflow generates a default name.
   */
  mlflowRun?: string | undefined;
  /**
   * Optional workspace directory under which the MLflow experiment named in
   * `experiment` is created. Must start with `/Workspace`. Set this when
   * running as a service principal that has no default user directory; for
   * regular users the experiment defaults to the user's home directory.
   */
  mlflowExperimentDirectory?: string | undefined;
  /**
   * Optional Docker image URL for a custom container image. When set,
   * the task runs on the specified container image instead of the default
   * <Databricks> client image. Format:
   * `{organization}/{repository}:{tag}`
   */
  dockerImageUrl?: string | undefined;
  /**
   * Optional root location for MLflow artifacts logged by the run.
   * If this field isn't specified the default artifact location will be in dbfs
   * i.e. `dbfs:/databricks/mlflow-tracking/<experiment_id>/...`
   * If dbfs access is restricted or UC is preferred this can be a custom location in UC:
   * `dbfs:/Volumes/<catalog>/<schema>/<volume>/...`
   * The location should be unique for each experiment.
   */
  mlflowArtifactLocation?: string | undefined;
  /**
   * Scheduling priority class for the workload. May only be set together with
   * a GPU Pool (a deployment's `compute.accelerator_pool_id` or legacy
   * `compute.provisioned_capacity_id`); it is rejected on a workload that runs
   * on on-demand capacity.
   */
  priorityClass?: AiRuntimeTask_PriorityClass | undefined;
  /**
   * Optional Unity Catalog path for a custom container image. When set,
   * the task runs on the specified container image instead of the default
   * <Databricks> client image. Format:
   * `{catalog}.{schema}.{image_name}:{tag}`
   */
  unityCatalogImagePath?: string | undefined;
}

/**
 * AiRuntimeTaskOutput: output identifiers for an AiRuntimeTask run — the
 * MLflow experiment and run IDs the task wrote to.
 *
 * Run lifecycle and termination status are not on this message; they live
 * on the surrounding `RunTask.status` field (see `runs.proto:RunTask.status`).
 */
export interface AiRuntimeTaskOutput {
  /**
   * MLflow experiment ID the run was logged to. Use it to look up the
   * experiment in MLflow APIs or the workspace MLflow UI.
   */
  mlflowExperimentId?: string | undefined;
  /**
   * MLflow run ID for this task execution. Use it to look up the run in
   * MLflow APIs or the workspace MLflow UI.
   */
  mlflowRunId?: string | undefined;
  /**
   * Human-readable status message for this run, suitable for display to the
   * user (for example, that the run is still waiting for GPU compute). Set by
   * the server only when there is something to surface; empty otherwise.
   */
  statusMessage?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AlertEvaluationState {}

export interface AlertTask {
  /** The alert_id is the canonical identifier of the alert. */
  alertId?: string | undefined;
  /** The warehouse_id identifies the warehouse settings used by the alert task. */
  warehouseId?: string | undefined;
  /**
   * The workspace_path is the path to the alert file in the workspace. The path:
   * * must start with "/Workspace"
   * * must be a normalized path.
   * User has to select only one of alert_id or workspace_path to identify the alert.
   */
  workspacePath?: string | undefined;
  /**
   * The subscribers receive alert evaluation result notifications after the alert task is completed.
   * The number of subscriptions is limited to 100.
   */
  subscribers?: AlertTaskSubscriber[] | undefined;
  /**
   * Per-run parameter overrides, keyed by parameter name, applied onto the alert's stored
   * query parameters before the query is executed. Only scalar values are supported. Values
   * may reference job parameters with `{{job.parameters.*}}`, which are resolved before the
   * task runs. An override whose key does not match a stored parameter fails the task run.
   * Limited to 10000 characters when serialized as JSON; keys must be 1-100 characters and
   * contain only letters, digits, underscores, dashes, and periods.
   */
  parameters?: Record<string, string> | undefined;
}

export interface AlertTaskOutput {
  alertState?: AlertEvaluationState_AlertEvaluationState | undefined;
}

/**
 * Represents a subscriber that will receive alert notifications.
 * A subscriber can be either a user (via email) or a notification destination (via destination_id).
 */
export interface AlertTaskSubscriber {
  subscriberType?:
    | {
        $case: 'userName';
        /** A valid workspace email address. */
        userName: string;
      }
    | {$case: 'destinationId'; destinationId: string}
    | undefined;
}

export interface AutoScale {
  /**
   * The minimum number of workers to which the cluster can scale down when underutilized.
   * It is also the initial number of workers the cluster will have after creation.
   */
  minWorkers?: number | undefined;
  /**
   * The maximum number of workers to which the cluster can scale up when overloaded.
   * Note that `max_workers` must be strictly greater than `min_workers`.
   */
  maxWorkers?: number | undefined;
}

/** Attributes set during cluster creation which are related to Amazon Web Services. */
export interface AwsAttributes {
  /**
   * The first `first_on_demand` nodes of the cluster will be placed on on-demand instances.
   * If this value is greater than 0, the cluster driver node in particular will be placed on an
   * on-demand instance. If this value is greater than or equal to the current cluster size, all
   * nodes will be placed on on-demand instances. If this value is less than the current cluster
   * size, `first_on_demand` nodes will be placed on on-demand instances and the remainder will
   * be placed on `availability` instances. Note that this value does not affect
   * cluster size and cannot currently be mutated over the lifetime of a cluster.
   */
  firstOnDemand?: number | undefined;
  /**
   * Availability type used for all subsequent nodes past the `first_on_demand` ones.
   *
   * Note: If `first_on_demand` is zero, this availability type will be used for the entire cluster.
   */
  availability?: AwsAvailability | undefined;
  /**
   * Identifier for the availability zone/datacenter in which the cluster resides.
   * This string will be of a form like "us-west-2a". The provided availability
   * zone must be in the same region as the <Databricks> deployment. For example, "us-west-2a"
   * is not a valid zone id if the <Databricks> deployment resides in the "us-east-1" region.
   * This is an optional field at cluster creation, and if not specified, the zone "auto" will be used.
   * If the zone specified is "auto", will try to place cluster in a zone with high availability,
   * and will retry placement in a different AZ if there is not enough capacity.
   *
   * The list of available zones as well as the default value can be found by using the
   * `List Zones` method.
   */
  zoneId?: string | undefined;
  /**
   * Nodes for this cluster will only be placed on AWS instances with this instance profile. If
   * ommitted, nodes will be placed on instances without an IAM instance profile. The instance
   * profile must have previously been added to the <Databricks> environment by an account
   * administrator.
   *
   * This feature may only be available to certain customer plans.
   */
  instanceProfileArn?: string | undefined;
  /**
   * The bid price for AWS spot instances, as a percentage of the corresponding instance type's
   * on-demand price.
   * For example, if this field is set to 50, and the cluster needs a new `r3.xlarge` spot
   * instance, then the bid price is half of the price of
   * on-demand `r3.xlarge` instances. Similarly, if this field is set to 200, the bid price is twice
   * the price of on-demand `r3.xlarge` instances. If not specified, the default value is 100.
   * When spot instances are requested for this cluster, only spot instances whose bid price
   * percentage matches this field will be considered.
   * Note that, for safety, we enforce this field to be no more than 10000.
   */
  spotBidPricePercent?: number | undefined;
  /** The type of EBS volumes that will be launched with this cluster. */
  ebsVolumeType?: EbsVolumeType | undefined;
  /**
   * The number of volumes launched for each instance. Users can choose up to 10 volumes.
   * This feature is only enabled for supported node types. Legacy node types cannot specify
   * custom EBS volumes.
   * For node types with no instance store, at least one EBS volume needs to be specified;
   * otherwise, cluster creation will fail.
   *
   * These EBS volumes will be mounted at `/ebs0`, `/ebs1`, and etc.
   * Instance store volumes will be mounted at `/local_disk0`, `/local_disk1`, and etc.
   *
   * If EBS volumes are attached, <Databricks> will configure Spark to use only the EBS volumes for
   * scratch storage because heterogenously sized scratch devices can lead to inefficient disk
   * utilization. If no EBS volumes are attached, <Databricks> will configure Spark to use instance
   * store volumes.
   *
   * Please note that if EBS volumes are specified, then the Spark configuration `spark.local.dir`
   * will be overridden.
   */
  ebsVolumeCount?: number | undefined;
  /**
   * The size of each EBS volume (in GiB) launched for each instance. For general purpose
   * SSD, this value must be within the range 100 - 4096. For throughput optimized HDD,
   * this value must be within the range 500 - 4096.
   */
  ebsVolumeSize?: number | undefined;
  /** If using gp3 volumes, what IOPS to use for the disk. If this is not set, the maximum performance of a gp2 volume with the same volume size will be used. */
  ebsVolumeIops?: number | undefined;
  /** If using gp3 volumes, what throughput to use for the disk. If this is not set, the maximum performance of a gp2 volume with the same volume size will be used. */
  ebsVolumeThroughput?: number | undefined;
}

/** Attributes set during cluster creation which are related to Microsoft Azure. */
export interface AzureAttributes {
  /**
   * Defines values necessary to configure and run Azure Log Analytics agent.
   * Both `log_analytics_workspace_id` and `log_analytics_primary_key` must be set, or neither.
   */
  logAnalyticsInfo?: LogAnalyticsInfo | undefined;
  /**
   * The first `first_on_demand` nodes of the cluster will be placed on on-demand instances.
   * This value should be greater than 0, to make sure the cluster driver node is placed on an
   * on-demand instance. If this value is greater than or equal to the current cluster size, all
   * nodes will be placed on on-demand instances. If this value is less than the current cluster
   * size, `first_on_demand` nodes will be placed on on-demand instances and the remainder will
   * be placed on `availability` instances. Note that this value does not affect
   * cluster size and cannot currently be mutated over the lifetime of a cluster.
   */
  firstOnDemand?: number | undefined;
  /**
   * Availability type used for all subsequent nodes past the `first_on_demand` ones.
   * Note: If `first_on_demand` is zero, this availability
   * type will be used for the entire cluster.
   */
  availability?: AzureAvailability | undefined;
  /**
   * The max bid price to be used for Azure spot instances.
   * The Max price for the bid cannot be higher than the on-demand price of the instance.
   * If not specified, the default value is -1, which specifies that the instance cannot be evicted
   * on the basis of price, and only on the basis of availability. Further, the value should > 0 or -1.
   */
  spotBidMaxPrice?: number | undefined;
  /**
   * The Azure capacity reservation group resource ID to use for launching VMs.
   * When specified, VMs will be launched using the provided capacity reservation.
   *
   * Capacity reservations can only be specified when the workspace uses injected vnet (i.e. customer defined vnet not
   * managed by databricks). Ensure the databricks-login-prod Enterprise Application is granted the following four permissions:
   * 1. Microsoft.Compute/capacityReservationGroups/read
   * 2. Microsoft.Compute/capacityReservationGroups/deploy/action
   * 3. Microsoft.Compute/capacityReservationGroups/capacityReservations/read
   * 4. Microsoft.Compute/capacityReservationGroups/capacityReservations/deploy/action
   *
   * Format: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/capacityReservationGroups/{capacityReservationGroupName}`
   */
  capacityReservationGroup?: string | undefined;
}

export interface BaseJob {
  /** The canonical identifier for this job. */
  jobId?: bigint | undefined;
  /** The creator user name. This field won’t be included in the response if the user has already been deleted. */
  creatorUserName?: string | undefined;
  /**
   * The email of an active workspace user or the application ID of a service principal that the job runs as. This value can be changed by setting the `run_as` field when creating or updating a job.
   *
   * By default, `run_as_user_name` is based on the current job settings and is set to the creator of the job if job access control is disabled or to the user with the `is_owner` permission if job access control is enabled.
   */
  runAsUserName?: string | undefined;
  /** Settings for this job and all of its runs. These settings can be updated using the `resetJob` method. */
  settings?: JobSettings | undefined;
  /** The time at which this job was created in epoch milliseconds (milliseconds since 1/1/1970 UTC). */
  createdTime?: bigint | undefined;
  /** State of the trigger associated with the job. */
  triggerState?: TriggerState | undefined;
  /**
   * Indicates if the job has more array properties (`tasks`, `job_clusters`) that are not shown. They can be accessed via :method:jobs/get endpoint.
   * It is only relevant for API 2.2 :method:jobs/list requests with `expand_tasks=true`.
   */
  hasMore?: boolean | undefined;
  /**
   * The id of the budget policy used by this job for cost attribution purposes.
   * This may be set through (in order of precedence):
   * 1. Budget admins through the account or workspace console
   * 2. Jobs UI in the job details page and Jobs API using `budget_policy_id`
   * 3. Inferred default based on accessible budget policies of the run_as identity on job creation or modification.
   */
  effectiveBudgetPolicyId?: string | undefined;
  /** The id of the usage policy used by this job for cost attribution purposes. */
  effectiveUsagePolicyId?: string | undefined;
  /**
   * Per-trigger runtime information for the multi-trigger surface. Same length
   * and order as `JobSettings.triggers`; `trigger_details[i]` corresponds to
   * `triggers[i]`. Sub-fields (`state`, `history`) are populated independently
   * based on the `GetJob.include_trigger_state` / `include_trigger_history` flags.
   */
  triggerDetails?: TriggerDetails[] | undefined;
}

export interface BaseRun {
  /** The canonical identifier of the job that contains this run. */
  jobId?: bigint | undefined;
  /** The canonical identifier of the run. This ID is unique across all runs of all jobs. */
  runId?: bigint | undefined;
  /** The creator user name. This field won’t be included in the response if the user has already been deleted. */
  creatorUserName?: string | undefined;
  /** A unique identifier for this job run. This is set to the same value as `run_id`. */
  numberInJob?: bigint | undefined;
  /** If this run is a retry of a prior run attempt, this field contains the run_id of the original attempt; otherwise, it is the same as the run_id. */
  originalAttemptRunId?: bigint | undefined;
  /** Deprecated. Please use the `status` field instead. */
  state?: RunState | undefined;
  /** The cron schedule that triggered this run if it was triggered by the periodic scheduler. */
  schedule?: CronSchedule | undefined;
  /** A snapshot of the job’s cluster specification when this run was created. */
  clusterSpec?: ClusterSpec | undefined;
  /** The cluster used for this run. If the run is specified to use a new cluster, this field is set once the Jobs service has requested a cluster for the run. For serverless runs, cluster and Spark context identifiers are not returned; `cluster_instance` may be absent or empty. */
  clusterInstance?: ClusterInstance | undefined;
  /** Job-level parameters used in the run. Each entry carries the parameter's name, its default, and the value used in this run. */
  jobParameters?: Run_JobLevelParameters[] | undefined;
  /** The parameters used for this run. */
  overridingParameters?: RunParameters | undefined;
  trigger?: TriggerType | undefined;
  /** Additional details about the trigger that fired the run. The fields that are populated depend on the value of `trigger`. */
  triggerInfo?: RunTriggerInfo | undefined;
  /** An optional name for the run. The maximum length is 4096 bytes in UTF-8 encoding. */
  runName?: string | undefined;
  /** The URL to the detail page of the run. */
  runPageUrl?: string | undefined;
  runType?: RunType | undefined;
  /**
   * The list of tasks performed by the run. Each task has its own `run_id` which you can use to call `JobsGetOutput` to retrieve the run results.
   * If more than 100 tasks are available, you can paginate through them using :method:jobs/getrun. Use the `next_page_token` field at the object root to determine if more results are available.
   */
  tasks?: RunTask[] | undefined;
  /** Description of the run */
  description?: string | undefined;
  /** The sequence number of this run attempt for a triggered job run. The initial attempt of a run has an attempt_number of 0. If the initial run attempt fails, and the job has a retry policy (`max_retries` > 0), subsequent runs are created with an `original_attempt_run_id` of the original attempt’s ID and an incrementing `attempt_number`. Runs are retried only until they succeed, and the maximum `attempt_number` is the same as the `max_retries` value for the job. */
  attemptNumber?: number | undefined;
  /**
   * A list of job cluster specifications that can be shared and reused by tasks of this job. Libraries cannot be declared in a shared job cluster. You must declare dependent libraries in task settings.
   * If more than 100 job clusters are available, you can paginate through them using :method:jobs/getrun.
   */
  jobClusters?: JobCluster[] | undefined;
  /**
   * An optional specification for a remote Git repository containing the source code used by tasks. Version-controlled source code is supported by notebook, dbt, Python script, and SQL File tasks.
   *
   * If `git_source` is set, these tasks retrieve the file from the remote repository by default. However, this behavior can be overridden by setting `source` to `WORKSPACE` on the task.
   *
   * Note: dbt and SQL File tasks support only version-controlled sources. If dbt or SQL File tasks are used, `git_source` must be defined on the job.
   */
  gitSource?: GitSource | undefined;
  /** The repair history of the run. */
  repairHistory?: Repair[] | undefined;
  /** The current status of the run. Use this field instead of the deprecated `state` field. */
  status?: RunStatus | undefined;
  /**
   * ID of the job run that this run belongs to.
   * For legacy and single-task job runs the field is populated with the job run ID.
   * For task runs, the field is populated with the ID of the job run that the task run belongs to.
   */
  jobRunId?: bigint | undefined;
  /**
   * Indicates if the run has more array properties (`tasks`, `job_clusters`) that are not shown. They can be accessed via :method:jobs/getrun endpoint.
   * It is only relevant for API 2.2 :method:jobs/listruns requests with `expand_tasks=true`.
   */
  hasMore?: boolean | undefined;
  /**
   * The actual performance target used by the serverless run during execution. This can differ from the client-set performance target on the request depending on whether the performance mode is supported by the job type.
   *
   * * `PERFORMANCE_OPTIMIZED`: Prioritizes fast compute startup and execution times.
   * * `STANDARD`: Starts in a few minutes with standard execution times.
   * * `COST_OPTIMIZED`: Prioritizes the lowest cost. Startup and execution times are longer and can vary.
   */
  effectivePerformanceTarget?: PerformanceTarget_PerformanceTarget | undefined;
  /**
   * The window the run aims to finish within, in hours, for a Cost-optimized serverless run.
   * Must be one of the supported values: `NO_FLEXIBILITY`, `4h`, `12h`, `24h`, `72h`.
   * `NO_FLEXIBILITY` means the run uses the default cost-optimized performance level without
   * additional cost-saving optimizations.
   */
  durationTarget?: string | undefined;
  /** The id of the usage policy used by this run for cost attribution purposes. */
  effectiveUsagePolicyId?: string | undefined;
  /**
   * Snapshot of `JobSettings.environment_variables` as it was at run
   * launch — the full list of named environment-variable entries the job
   * defined. To find which entry a given task ran with, look at
   * `RunTaskSettings.environment_variables_key`.
   */
  environmentVariables?: JobEnvironmentVariables[] | undefined;
  /**
   * ID of the deployment that produced the job when this run was created. Used to look up
   * deployment metadata from the Deployment Metadata service. Only set for job runs of jobs
   * with a `BUNDLE` deployment.
   */
  deploymentId?: string | undefined;
  /**
   * ID of the deployment version that produced the job when this run was created. Identifies
   * a specific snapshot of the deployment in the Deployment Metadata service. Only set for
   * job runs of jobs with a `BUNDLE` deployment.
   */
  versionId?: string | undefined;
  /** The time at which this run was started in epoch milliseconds (milliseconds since 1/1/1970 UTC). This may not be the time when the job task starts executing, for example, if the job is scheduled to run on a new cluster, this is the time the cluster creation call is issued. */
  startTime?: bigint | undefined;
  /** The time in milliseconds it took to set up the cluster. For runs that run on new clusters this is the cluster creation time, for runs that run on existing clusters this time should be very short. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the `cleanup_duration`. The `setup_duration` field is set to 0 for multitask job runs. The total duration of a multitask job run is the value of the `run_duration` field. */
  setupDuration?: bigint | undefined;
  /** The time in milliseconds it took to execute the commands in the JAR or notebook until they  completed, failed, timed out, were cancelled, or encountered an unexpected error. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the  `cleanup_duration`. The `execution_duration` field is set to 0 for multitask job runs. The total  duration of a multitask job run is the value of the `run_duration` field. */
  executionDuration?: bigint | undefined;
  /** The time in milliseconds it took to terminate the cluster and clean up any associated artifacts. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the `cleanup_duration`. The `cleanup_duration` field is set to 0 for multitask job runs. The total duration of a multitask job run is the value of the `run_duration` field. */
  cleanupDuration?: bigint | undefined;
  /** The time at which this run ended in epoch milliseconds (milliseconds since 1/1/1970 UTC). This field is set to 0 if the job is still running. */
  endTime?: bigint | undefined;
  /** The time in milliseconds it took the job run and all of its repairs to finish. */
  runDuration?: bigint | undefined;
  /** The time in milliseconds that the run has spent in the queue. */
  queueDuration?: bigint | undefined;
}

export interface CancelAllRunsRequest {
  /** The canonical identifier of the job to cancel all runs of. */
  jobId?: bigint | undefined;
  /** Optional boolean parameter to cancel all queued runs. If no job_id is provided, all queued runs in the workspace are canceled. */
  allQueuedRuns?: boolean | undefined;
}

/** All runs were cancelled successfully. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CancelAllRunsResponse {}

export interface CancelRunRequest {
  /** The canonical identifier of the run to cancel. */
  runId?: bigint | undefined;
}

/** Run was cancelled successfully. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CancelRunResponse {}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CleanRoomTaskRunLifeCycleState {}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CleanRoomTaskRunResultState {}

/** Stores the run state of the clean rooms notebook task. */
export interface CleanRoomTaskRunState {
  /** A value indicating the run's current lifecycle state. This field is always available in the response. Note: Additional states might be introduced in future releases. */
  lifeCycleState?:
    | CleanRoomTaskRunLifeCycleState_CleanRoomTaskRunLifeCycleState
    | undefined;
  /** A value indicating the run's result. This field is only available for terminal lifecycle states. Note: Additional states might be introduced in future releases. */
  resultState?:
    | CleanRoomTaskRunResultState_CleanRoomTaskRunResultState
    | undefined;
}

/**
 * Clean Rooms notebook task for V1 Clean Room service (GA).
 * Replaces the deprecated CleanRoomNotebookTask (defined above) which was for V0 service.
 */
export interface CleanRoomsNotebookTask {
  /** The clean room that the notebook belongs to. */
  cleanRoomName?: string | undefined;
  /** Name of the notebook being run. */
  notebookName?: string | undefined;
  /**
   * Checksum to validate the freshness of the notebook resource (i.e. the notebook being run is the latest version).
   * It can be fetched by calling the :method:cleanroomassets/get API.
   */
  etag?: string | undefined;
  /** Base parameters to be used for the clean room notebook job. */
  notebookBaseParameters?: Record<string, string> | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomsNotebookTask_CleanRoomsNotebookTaskOutput {
  /** The run state of the clean rooms notebook task. */
  cleanRoomJobRunState?: CleanRoomTaskRunState | undefined;
  /** The notebook output for the clean room run */
  notebookOutput?: NotebookTask_NotebookOutput | undefined;
  /** Information on how to access the output schema for the clean room run */
  outputSchemaInfo?: OutputSchemaInfo | undefined;
}

export interface ClusterInstance {
  /**
   * The canonical identifier for the cluster used by a run. This field is always available for runs on existing clusters. For runs on new clusters, it becomes available once the cluster is created. This value can be used to view logs by browsing to `/#setting/sparkui/$cluster_id/driver-logs`. The logs continue to be available after the run completes.
   *
   * The response won’t include this field if the identifier is not available yet. For serverless runs, the cluster identifier is not returned.
   */
  clusterId?: string | undefined;
  /**
   * The canonical identifier for the Spark context used by a run. This field is filled in once the run begins execution. This value can be used to view the Spark UI by browsing to `/#setting/sparkui/$cluster_id/$spark_context_id`. The Spark UI continues to be available after the run has completed.
   *
   * The response won’t include this field if the identifier is not available yet. For serverless runs, the Spark context identifier is not returned.
   */
  sparkContextId?: string | undefined;
}

/** Cluster log delivery config */
export interface ClusterLogConf {
  storageInfo?:
    | {
        $case: 'dbfs';
        /**
         * destination needs to be provided. e.g.
         * `{ "dbfs" : { "destination" : "dbfs:/home/cluster_log" } }`
         */
        dbfs: DbfsStorageInfo;
      }
    | {
        $case: 's3';
        /**
         * destination and either the region or endpoint need to be provided. e.g.
         * `{ "s3": { "destination" : "s3://cluster_log_bucket/prefix", "region" : "us-west-2" } }`
         * Cluster iam role is used to access s3, please make sure the cluster iam role in
         * `instance_profile_arn` has permission to write data to the s3 destination.
         */
        s3: S3StorageInfo;
      }
    | {
        $case: 'volumes';
        /**
         * destination needs to be provided, e.g.
         * `{ "volumes": { "destination": "/Volumes/catalog/schema/volume/cluster_log" } }`
         */
        volumes: VolumesStorageInfo;
      }
    | undefined;
}

export interface ClusterSpec {
  spec?:
    | {
        $case: 'existingClusterId';
        /**
         * If existing_cluster_id, the ID of an existing cluster that is used for all runs.
         * When running jobs or tasks on an existing cluster, you may need to manually restart
         * the cluster if it stops responding. We suggest running jobs and tasks on new clusters for
         * greater reliability
         */
        existingClusterId: string;
      }
    | {
        $case: 'newCluster';
        /** If new_cluster, a description of a new cluster that is created for each run. */
        newCluster: ClusterSpec_NewCluster;
      }
    | {
        $case: 'jobClusterKey';
        /** If job_cluster_key, this task is executed reusing the cluster specified in `job.settings.job_clusters`. */
        jobClusterKey: string;
      }
    | undefined;
  /**
   * An optional list of libraries to be installed on the cluster.
   * The default value is an empty list.
   */
  libraries?: Library[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ClusterSpec_NewCluster {
  applyPolicyDefaultValues?: boolean | undefined;
  /**
   * Cluster name requested by the user. This doesn't have to be unique.
   * If not specified at creation, the cluster name will be an empty string.
   * For job clusters, the cluster name is automatically set based on the job and job run IDs.
   */
  clusterName?: string | undefined;
  /**
   * The Spark version of the cluster, e.g. `3.3.x-scala2.11`.
   * A list of available Spark versions can be retrieved by using
   * the [clusters/sparkVersions](https://docs.databricks.com/api/workspace/clusters/sparkversions) API call.
   */
  sparkVersion?: string | undefined;
  /**
   * An object containing a set of optional, user-specified Spark configuration key-value pairs.
   * Users can also pass in a string of extra JVM options to the driver and the executors via
   * `spark.driver.extraJavaOptions` and `spark.executor.extraJavaOptions` respectively.
   */
  sparkConf?: Record<string, string> | undefined;
  /**
   * Attributes related to clusters running on Amazon Web Services.
   * If not specified at cluster creation, a set of default values will be used.
   */
  awsAttributes?: AwsAttributes | undefined;
  /**
   * Attributes related to clusters running on Microsoft Azure.
   * If not specified at cluster creation, a set of default values will be used.
   */
  azureAttributes?: AzureAttributes | undefined;
  /**
   * Attributes related to clusters running on Google Cloud Platform.
   * If not specified at cluster creation, a set of default values will be used.
   */
  gcpAttributes?: GcpAttributes | undefined;
  /**
   * This field encodes, through a single value, the resources available to each of
   * the Spark nodes in this cluster. For example, the Spark nodes can be provisioned
   * and optimized for memory or compute intensive workloads. A list of available node
   * types can be retrieved by using the [clusters/listNodeTypes](https://docs.databricks.com/api/workspace/clusters/listnodetypes) API call.
   */
  nodeTypeId?: string | undefined;
  /**
   * The node type of the Spark driver.
   * Note that this field is optional; if unset, the driver node type will be set as the same value
   * as `node_type_id` defined above.
   */
  driverNodeTypeId?: string | undefined;
  /** Flexible node type configuration for worker nodes. */
  workerNodeTypeFlexibility?: NodeTypeFlexibility | undefined;
  /** Flexible node type configuration for the driver node. */
  driverNodeTypeFlexibility?: NodeTypeFlexibility | undefined;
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
   * Three kinds of destinations (DBFS, S3 and Unity Catalog volumes) are supported. Only one destination can be specified
   * for one cluster. If the conf is given, the logs will be delivered to the destination every
   * `5 mins`. The destination of driver logs is `$destination/$clusterId/driver`, while
   * the destination of executor logs is `$destination/$clusterId/executor`.
   */
  clusterLogConf?: ClusterLogConf | undefined;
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
  /**
   * Automatically terminates the cluster after it is inactive for this time in minutes. If not set,
   * this cluster will not be automatically terminated. If specified, the threshold must be between
   * 10 and 43200 minutes (30 days).
   * Users can also set this value to 0 to explicitly disable automatic termination.
   */
  autoterminationMinutes?: number | undefined;
  /**
   * Autoscaling Local Storage: when enabled, this cluster will dynamically acquire additional disk
   * space when its Spark workers are running low on disk space.
   */
  enableElasticDisk?: boolean | undefined;
  /**
   * The configuration for storing init scripts. Any number of destinations can be specified.
   * The scripts are executed sequentially in the order provided.
   * If `cluster_log_conf` is specified, init script logs are sent to `<destination>/<cluster-ID>/init_scripts`.
   */
  initScripts?: InitScriptInfo[] | undefined;
  /**
   * Custom Docker image for the cluster's nodes, used with
   * [Databricks Container Services](https://docs.databricks.com/compute/custom-containers.html).
   */
  dockerImage?: DockerImage | undefined;
  /** The optional ID of the instance pool to which the cluster belongs. */
  instancePoolId?: string | undefined;
  /** Single user name if data_security_mode is `SINGLE_USER` */
  singleUserName?: string | undefined;
  /** The ID of the cluster policy used to create the cluster if applicable. */
  policyId?: string | undefined;
  /** Whether to enable LUKS on cluster VMs' local disks */
  enableLocalDiskEncryption?: boolean | undefined;
  /**
   * The optional ID of the instance pool for the driver of the cluster belongs.
   * The pool cluster uses the instance pool with id (instance_pool_id) if the driver pool is not
   * assigned.
   */
  driverInstancePoolId?: string | undefined;
  /**
   * Types of workloads that can use the cluster, such as notebooks or jobs.
   * If omitted, the cluster can be used for both notebooks and jobs.
   */
  workloadType?: WorkloadType | undefined;
  /**
   * Data security mode decides what data governance model to use when accessing data
   * from a cluster.
   *
   * * `DATA_SECURITY_MODE_AUTO`: <Databricks> will choose the most appropriate access mode depending on your compute configuration.
   * * `DATA_SECURITY_MODE_STANDARD`: A secure cluster that can be shared by multiple users. Cluster users are fully isolated so that they cannot see each other's data and credentials. Most data governance features are supported in this mode. But programming languages and cluster features might be limited.
   * * `DATA_SECURITY_MODE_DEDICATED`: A secure cluster that can only be exclusively used by a single user specified in `single_user_name`. Most programming languages, cluster features and data governance features are available in this mode.
   * * `NONE`: No security isolation for multiple users sharing the cluster. Data governance features are not available in this mode.
   *
   * The following modes are legacy aliases for the above modes:
   *
   * * `USER_ISOLATION`: Legacy alias for `DATA_SECURITY_MODE_STANDARD`.
   * * `SINGLE_USER`: Legacy alias for `DATA_SECURITY_MODE_DEDICATED`.
   *
   * The following modes are deprecated starting with Databricks Runtime 15.0 and
   * will be removed for future Databricks Runtime versions:
   *
   * * `LEGACY_TABLE_ACL`: This mode is for users migrating from legacy Table ACL clusters.
   * * `LEGACY_PASSTHROUGH`: This mode is for users migrating from legacy Passthrough on high concurrency clusters.
   * * `LEGACY_SINGLE_USER`: This mode is for users migrating from legacy Passthrough on standard clusters.
   * * `LEGACY_SINGLE_USER_STANDARD`: This mode provides a way that doesn't have UC or passthrough enabled.
   */
  dataSecurityMode?: DataSecurityMode | undefined;
  /**
   * Determines the cluster's runtime engine, either standard or Photon.
   *
   * This field is not compatible with legacy `spark_version` values that contain `-photon-`.
   * Remove `-photon-` from the `spark_version` and set `runtime_engine` to `PHOTON`.
   *
   * If left unspecified, the runtime engine defaults to standard unless the spark_version
   * contains -photon-, in which case Photon will be used.
   */
  runtimeEngine?: RuntimeEngine | undefined;
  /**
   * The kind of compute described by this compute specification.
   *
   * Depending on `kind`, different validations and default values will be applied.
   *
   * Clusters with `kind = CLASSIC_PREVIEW` support the following fields, whereas clusters with no specified `kind` do not.
   * * [is_single_node](https://docs.databricks.com/api/workspace/clusters/create#is_single_node)
   * * [use_ml_runtime](https://docs.databricks.com/api/workspace/clusters/create#use_ml_runtime)
   *
   * By using the [simple form](https://docs.databricks.com/compute/simple-form.html), your clusters are automatically using `kind = CLASSIC_PREVIEW`.
   */
  kind?: ComputeKind | undefined;
  /**
   * This field can only be used when `kind = CLASSIC_PREVIEW`.
   *
   * `effective_spark_version` is determined by `spark_version` (DBR release), this field `use_ml_runtime`, and whether `node_type_id` is gpu node or not.
   */
  useMlRuntime?: boolean | undefined;
  /**
   * This field can only be used when `kind = CLASSIC_PREVIEW`.
   *
   * When set to true, <Databricks> will automatically set single node related `custom_tags`, `spark_conf`, and `num_workers`
   */
  isSingleNode?: boolean | undefined;
  /** If set, what the configurable throughput (in Mb/s) for the remote disk is. Currently only supported for GCP HYPERDISK_BALANCED disks. */
  remoteDiskThroughput?: number | undefined;
  /** If set, what the total initial volume size (in GB) of the remote disks should be. Supported for GCP. */
  totalInitialRemoteDiskSize?: number | undefined;
  /** Controls dependency configuration for the cluster. */
  dependencyMode?: DependencyMode | undefined;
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
        autoscale: AutoScale;
      }
    | undefined;
}

/** A single upstream completion that contributed to triggering the run, captured at trigger time */
export interface CompletedJob {
  /** The ID of the workspace containing the upstream job */
  workspaceId?: string | undefined;
  /** The ID of the upstream job */
  jobId?: string | undefined;
  /** The ID of the upstream run whose completion contributed to the trigger */
  runId?: string | undefined;
  /** The termination code of the upstream run */
  terminationCode?: TerminationCode_Code | undefined;
  /** The completion time of the upstream run */
  completionTime?: Temporal.Instant | undefined;
}

export interface Compute {
  /** Hardware accelerator configuration for Serverless GPU workloads. */
  hardwareAccelerator?: HardwareAcceleratorType | undefined;
}

export interface ComputeConfig {
  /** Number of GPUs. */
  numGpus?: number | undefined;
  /** IDof the GPU pool to use. */
  gpuNodePoolId?: string | undefined;
  /** GPU type. */
  gpuType?: string | undefined;
}

/**
 * ComputeSpec: compute configuration — accelerator type and total
 * accelerator count across all nodes.
 */
export interface ComputeSpec {
  /**
   * Hardware accelerator type (for example, `GPU_1xA10` or `GPU_8xH100`).
   * The number of accelerators per node is encoded in the enum value —
   * `GPU_8xH100` means 8 H100 GPUs per node.
   */
  acceleratorType?: ComputeSpec_AcceleratorType | undefined;
  /**
   * Total number of accelerators across all nodes. Must be a positive
   * multiple of the per-node accelerator count encoded in `accelerator_type`.
   * For example, `GPU_8xH100` with `accelerator_count: 16` allocates 2 nodes
   * (8 GPUs per node).
   */
  acceleratorCount?: number | undefined;
  /**
   * Legacy alias for `accelerator_pool_id`. Use `accelerator_pool_id` for new
   * configurations. If both fields are set, they must contain the same ID.
   */
  provisionedCapacityId?: string | undefined;
  /**
   * ID of the GPU Pool to use for this deployment. The pool must be accessible
   * in the workspace and support the requested accelerator type. An invalid or
   * inaccessible pool is rejected and the workload will not fall back to on-demand
   * capacity.
   * When omitted, the workspace's default capacity selection applies.
   */
  acceleratorPoolId?: string | undefined;
}

export interface ConditionTask {
  /**
   * * `EQUAL_TO`, `NOT_EQUAL` operators perform string comparison of their operands. This means that `“12.0” == “12”` will evaluate to `false`.
   * * `GREATER_THAN`, `GREATER_THAN_OR_EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL` operators perform numeric comparison of their operands. `“12.0” >= “12”` will evaluate to `true`, `“10.0” >= “12”` will evaluate to `false`.
   *
   * The boolean comparison to task values can be implemented with operators `EQUAL_TO`, `NOT_EQUAL`. If a task value was set to a boolean value, it will be serialized to `“true”` or `“false”` for the comparison.
   */
  op?: ConditionTask_ConditionTaskOperator | undefined;
  /** The left operand of the condition task. Can be either a string value or a job state or parameter reference. */
  left?: string | undefined;
  /** The right operand of the condition task. Can be either a string value or a job state or parameter reference. */
  right?: string | undefined;
  /** The condition expression evaluation result. Filled in if the task was successfully completed. Can be `"true"` or `"false"` */
  outcome?: string | undefined;
}

export interface ContinuousSettings {
  /** Indicate whether the continuous execution of the job is paused or not. Defaults to UNPAUSED. */
  pauseStatus?: SchedulePauseStatus | undefined;
  /** Indicate whether the continuous job is applying task level retries or not. Defaults to NEVER. */
  taskRetryMode?: TaskRetryMode | undefined;
  /** Defines when platform-initiated maintenance may run for this job. If unspecified, maintenance may run at any time. */
  maintenanceWindow?: MaintenanceWindow | undefined;
}

/**
 * Continuous trigger. Stripped-down counterpart to `ContinuousSettings`: `pause_status` is owned by the enclosing
 * `TriggerConfiguration` and intentionally omitted here.
 */
export interface ContinuousTriggerConfiguration {
  /** Whether the continuous job applies task-level retries. Defaults to NEVER. */
  taskRetryMode?: TaskRetryMode | undefined;
  /**
   * Defines when platform-initiated maintenance may run for this trigger. If unspecified,
   * maintenance may run at any time.
   */
  maintenanceWindow?: MaintenanceWindow | undefined;
}

export interface ContinuousTriggerState {
  /** The number of consecutive unsuccessful runs. Resets to `0` after a healthy run and determines the exponential backoff before the next run. */
  consecutiveFailures?: number | undefined;
  /** The time at which the trigger next attempts to start a run, in epoch milliseconds. */
  nextAttemptMs?: bigint | undefined;
  /** Whether the trigger is delaying the next run with exponential backoff after repeated failures. */
  isBackingOff?: boolean | undefined;
}

export interface CreateJobRequest {
  /** List of permissions to set on the job. */
  accessControlList?: AccessControlRequest[] | undefined;
  /** An optional name for the job. The maximum length is 4096 bytes in UTF-8 encoding. */
  name?: string | undefined;
  /** An optional description for the job. The maximum length is 27700 characters in UTF-8 encoding. */
  description?: string | undefined;
  /** An optional set of email addresses that is notified when runs of this job begin or complete as well as when this job is deleted. */
  emailNotifications?: JobEmailNotifications | undefined;
  /** A collection of system notification IDs to notify when runs of this job begin or complete. */
  webhookNotifications?: WebhookNotifications | undefined;
  /** Optional notification settings that are used when sending notifications to each of the `email_notifications` and `webhook_notifications` for this job. */
  notificationSettings?: NotificationSettings | undefined;
  /** An optional timeout applied to each run of this job. A value of `0` means no timeout. */
  timeoutSeconds?: number | undefined;
  /** An optional set of health rules that can be defined for this job. */
  health?: JobsHealthRules | undefined;
  /** An optional periodic schedule for this job. The default behavior is that the job only runs when triggered by clicking “Run Now” in the Jobs UI or sending an API request to `runNow`. */
  schedule?: CronSchedule | undefined;
  /** A configuration to trigger a run when certain conditions are met. The default behavior is that the job runs only when triggered by clicking “Run Now” in the Jobs UI or sending an API request to `runNow`. */
  trigger?: TriggerSettings | undefined;
  /**
   * An optional continuous property for this job. The continuous property will ensure that there is always one run executing. Only one of `schedule` and `continuous` can be used.
   *
   * Pipelines started by a continuous job also run continuously, regardless of their own pipeline mode setting.
   */
  continuous?: ContinuousSettings | undefined;
  /**
   * An optional maximum allowed number of concurrent runs of the job.
   * Set this value if you want to be able to execute multiple runs of the same job concurrently.
   * This is useful for example if you trigger your job on a frequent schedule and want to allow consecutive runs to overlap with each other, or if you want to trigger multiple runs which differ by their input parameters.
   * This setting affects only new runs. For example, suppose the job’s concurrency is 4 and there are 4 concurrent active runs. Then setting the concurrency to 3 won’t kill any of the active runs.
   * However, from then on, new runs are skipped unless there are fewer than 3 active runs.
   * This value cannot exceed 1000. Setting this value to `0` causes all new runs to be skipped.
   */
  maxConcurrentRuns?: number | undefined;
  /**
   * A list of task specifications to be executed by this job.
   * It supports up to 1000 elements in write endpoints (:method:jobs/create, :method:jobs/reset, :method:jobs/update, :method:jobs/submit).
   * Read endpoints return only 100 tasks. If more than 100 tasks are available, you can paginate through them using :method:jobs/get. Use the `next_page_token` field at the object root to determine if more results are available.
   */
  tasks?: TaskSettings[] | undefined;
  /** A list of job cluster specifications that can be shared and reused by tasks of this job. Libraries cannot be declared in a shared job cluster. You must declare dependent libraries in task settings. */
  jobClusters?: JobCluster[] | undefined;
  /**
   * An optional specification for a remote Git repository containing the source code used by tasks. Version-controlled source code is supported by notebook, dbt, Python script, and SQL File tasks.
   *
   * If `git_source` is set, these tasks retrieve the file from the remote repository by default. However, this behavior can be overridden by setting `source` to `WORKSPACE` on the task.
   *
   * Note: dbt and SQL File tasks support only version-controlled sources. If dbt or SQL File tasks are used, `git_source` must be defined on the job.
   */
  gitSource?: GitSource | undefined;
  /** A map of tags associated with the job. These are forwarded to the cluster as cluster tags for jobs clusters, and are subject to the same limitations as cluster tags. A maximum of 25 tags can be added to the job. */
  tags?: Record<string, string> | undefined;
  /** Used to tell what is the format of the job. This field is ignored in Create/Update/Reset calls. When using the Jobs API 2.1 this value is always set to `"MULTI_TASK"`. */
  format?: Format | undefined;
  /** The queue settings of the job. */
  queue?: QueueSettings | undefined;
  /** Job-level parameter definitions */
  parameters?: JobLevelParameter[] | undefined;
  /**
   * The user or service principal that the job runs as, if specified in the request.
   * This field indicates the explicit configuration of `run_as` for the job.
   * To find the value in all cases, explicit or implicit, use `run_as_user_name`.
   */
  runAs?: JobRunAs | undefined;
  /**
   * Edit mode of the job.
   *
   * * `UI_LOCKED`: The job is in a locked UI state and cannot be modified.
   * * `EDITABLE`: The job is in an editable state and can be modified.
   */
  editMode?: JobEditMode | undefined;
  /** Deployment information for jobs managed by external sources. */
  deployment?: JobDeployment | undefined;
  /**
   * A list of task execution environment specifications that can be referenced by tasks that use serverless compute or a compute resource that uses Environments mode.
   *
   * For notebook tasks that use serverless compute or a compute resource that uses Environments mode, if the `environment_key` is not specified, the notebook environment will be used if present. If a jobs environment is specified, it will override the notebook environment.
   *
   * For other tasks that use serverless compute or a compute resource that uses Environments mode, the task environment is required to be specified using `environment_key` in the task settings.
   */
  environments?: JobEnvironment[] | undefined;
  /**
   * The id of the user specified budget policy to use for this job.
   * If not specified, a default budget policy may be applied when creating or modifying the job.
   * See `effective_budget_policy_id` for the budget policy used by this workload.
   */
  budgetPolicyId?: string | undefined;
  /**
   * The id of the user specified usage policy to use for this job.
   * If not specified, a default usage policy may be applied when creating or modifying the job.
   * See `effective_usage_policy_id` for the usage policy used by this workload.
   */
  usagePolicyId?: string | undefined;
  /**
   * The performance mode on a serverless job. This field determines the level of compute performance or cost-efficiency for the run.
   * The performance target does not apply to tasks that run on Serverless GPU compute.
   *
   * * `PERFORMANCE_OPTIMIZED`: Prioritizes fast compute startup and execution times.
   * * `STANDARD`: Starts in a few minutes with standard execution times.
   * * `COST_OPTIMIZED`: Prioritizes the lowest cost. Startup and execution times are longer and can vary.
   */
  performanceTarget?: PerformanceTarget_PerformanceTarget | undefined;
  /**
   * The window the run aims to finish within, in hours, for a Cost-optimized serverless run.
   * Must be one of the supported values: `NO_FLEXIBILITY`, `4h`, `12h`, `24h`, `72h`.
   * `NO_FLEXIBILITY` means the run uses the default cost-optimized performance level without
   * additional cost-saving optimizations.
   */
  durationTarget?: string | undefined;
  /**
   * Path of the job parent folder in workspace file tree. If absent, the job doesn't have a parent folder.
   *
   * Example: /Workspace/Projects/my_project
   */
  parentPath?: string | undefined;
  /**
   * List of triggers attached to this job. A run starts when any active trigger evaluates to true. Cannot be set in
   * the same request as the legacy `schedule`, `trigger`, or `continuous` fields.
   */
  triggers?: TriggerConfiguration[] | undefined;
  /**
   * Named environment-variable entries that tasks can reference by key from
   * `TaskSettings.environment_variables_key`. Each entry's `spec` holds inline
   * `variables` and optional `.env` `files`. Maximum 10 entries per job. A task
   * can reference at most one entry from this list.
   */
  environmentVariables?: JobEnvironmentVariables[] | undefined;
  /** An optional maximum number of times to retry an unsuccessful run. A run is considered to be unsuccessful if it completes with the `FAILED` result_state or `INTERNAL_ERROR` `life_cycle_state`. The value `-1` means to retry indefinitely and the value `0` means to never retry. */
  maxRetries?: number | undefined;
  /** An optional minimal interval in milliseconds between the start of the failed run and the subsequent retry run. The default behavior is that unsuccessful runs are immediately retried. */
  minRetryIntervalMillis?: number | undefined;
  /**
   * An optional policy to specify whether to retry a job when it times out. The default behavior
   * is to not retry on timeout.
   */
  retryOnTimeout?: boolean | undefined;
  /** An option to disable auto optimization in serverless */
  disableAutoOptimization?: boolean | undefined;
}

/** Job was created successfully */
export interface CreateJobResponse {
  /** The canonical identifier for the newly created job. */
  jobId?: bigint | undefined;
}

export interface CronSchedule {
  /** A Cron expression using Quartz syntax that describes the schedule for a job. See [Cron Trigger](http://www.quartz-scheduler.org/documentation/quartz-2.3.0/tutorials/crontrigger.html) for details. This field is required. */
  quartzCronExpression?: string | undefined;
  /** A Java timezone ID. The schedule for a job is resolved with respect to this timezone. See [Java TimeZone](https://docs.oracle.com/javase/7/docs/api/java/util/TimeZone.html) for details. This field is required. */
  timezoneId?: string | undefined;
  /** Indicate whether this schedule is paused or not. */
  pauseStatus?: SchedulePauseStatus | undefined;
  /**
   * SQL condition that must be satisfied before a scheduled run is triggered. The condition is evaluated
   * after the cron expression fires and must return a truthy result for the run to proceed.
   */
  sqlCondition?: SqlConditionConfiguration | undefined;
}

/**
 * Cron schedule trigger. Stripped-down counterpart to `CronSchedule`: `pause_status` and `sql_condition` are owned
 * by the enclosing `TriggerConfiguration` and intentionally omitted here.
 */
export interface CronTriggerConfiguration {
  /**
   * A Cron expression using Quartz syntax that describes the schedule for this trigger. See
   * [Cron Trigger](http://www.quartz-scheduler.org/documentation/quartz-2.3.0/tutorials/crontrigger.html) for details.
   */
  quartzCronExpression?: string | undefined;
  /**
   * A Java timezone ID. The schedule is resolved with respect to this timezone. See
   * [Java TimeZone](https://docs.oracle.com/javase/7/docs/api/java/util/TimeZone.html) for details.
   */
  timezoneId?: string | undefined;
}

export interface DashboardPageSnapshot {
  pageDisplayName?: string | undefined;
  widgetErrorDetails?: WidgetErrorDetail[] | undefined;
}

/** Configures the Lakeview Dashboard job task type. */
export interface DashboardTask {
  /** Optional: subscription configuration for sending the dashboard snapshot. */
  subscription?: Subscription | undefined;
  /**
   * Optional: The warehouse id to execute the dashboard with for the schedule.
   * If not specified, the default warehouse of the dashboard will be used.
   */
  warehouseId?: string | undefined;
  /** The identifier of the dashboard to refresh. */
  dashboardId?: string | undefined;
  /**
   * Dashboard task parameters. Used to apply dashboard filter values during dashboard task execution. Parameter values get applied to any dashboard filters that have a matching URL identifier as the parameter key.
   * The parameter value format is dependent on the filter type:
   * - For text and single-select filters, provide a single value (e.g. `"value"`)
   * - For date and datetime filters, provide the value in ISO 8601 format (e.g. `"2000-01-01T00:00:00"`)
   * - For multi-select filters, provide a JSON array of values (e.g. `"[\"value1\",\"value2\"]"`)
   * - For range and date range filters, provide a JSON object with `start` and `end` (e.g. `"{\"start\":\"1\",\"end\":\"10\"}"`)
   */
  filters?: Record<string, string> | undefined;
}

export interface DashboardTaskOutput {
  /** Should only be populated for manual PDF download jobs. */
  pageSnapshots?: DashboardPageSnapshot[] | undefined;
}

/** A storage location in DBFS */
export interface DbfsStorageInfo {
  /** dbfs destination, e.g. `dbfs:/my/path` */
  destination?: string | undefined;
}

/**
 * Format of response retrieved from dbt Cloud, for inclusion in output
 * Deprecated in favor of DbtPlatformJobRunStep
 */
export interface DbtCloudJobRunStep {
  /** Orders the steps in the job */
  index?: number | undefined;
  /** Name of the step in the job */
  name?: string | undefined;
  /** State of the step */
  status?: DbtPlatformRunStatus | undefined;
  /** Output of the step */
  logs?: string | undefined;
}

/** Deprecated in favor of DbtPlatformTask */
export interface DbtCloudTask {
  /** Id of the dbt Cloud job to be triggered */
  dbtCloudJobId?: bigint | undefined;
  /** The resource name of the UC connection that authenticates the dbt Cloud for this task */
  connectionResourceName?: string | undefined;
}

/** Deprecated in favor of DbtPlatformTaskOutput */
export interface DbtCloudTaskOutput {
  /** Id of the job run in dbt Cloud */
  dbtCloudJobRunId?: bigint | undefined;
  /** Url where full run details can be viewed */
  dbtCloudJobRunUrl?: string | undefined;
  /** Steps of the job run as received from dbt Cloud */
  dbtCloudJobRunOutput?: DbtCloudJobRunStep[] | undefined;
}

/** Format of response retrieved from dbt platform, for inclusion in output */
export interface DbtPlatformJobRunStep {
  /** Orders the steps in the job */
  index?: number | undefined;
  /** Name of the step in the job */
  name?: string | undefined;
  /** State of the step */
  status?: DbtPlatformRunStatus | undefined;
  /** Output of the step */
  logs?: string | undefined;
  /** Whether the name of the job has been truncated. If true, the name has been truncated to 100 characters. */
  nameTruncated?: boolean | undefined;
  /** Whether the logs of this step have been truncated. If true, the logs has been truncated to 10000 characters. */
  logsTruncated?: boolean | undefined;
}

export interface DbtPlatformTask {
  /** Id of the dbt platform job to be triggered. Specified as a string for maximum compatibility with clients. */
  dbtPlatformJobId?: string | undefined;
  /** The resource name of the UC connection that authenticates the dbt platform for this task */
  connectionResourceName?: string | undefined;
}

export interface DbtPlatformTaskOutput {
  /** Id of the job run in dbt platform. Specified as a string for maximum compatibility with clients. */
  dbtPlatformJobRunId?: string | undefined;
  /** Url where full run details can be viewed */
  dbtPlatformJobRunUrl?: string | undefined;
  /** Steps of the job run as received from dbt platform */
  dbtPlatformJobRunOutput?: DbtPlatformJobRunStep[] | undefined;
  /** Whether the number of steps in the output has been truncated. If true, the output will contain the first 20 steps of the output. */
  stepsTruncated?: boolean | undefined;
}

export interface DbtTask {
  /**
   * Path to the project directory. Optional for Git sourced tasks, in which
   * case if no value is provided, the root of the Git repository is used.
   */
  projectDirectory?: string | undefined;
  /** A list of dbt commands to execute. All commands must start with `dbt`. This parameter must not be empty. A maximum of up to 10 commands can be provided. */
  commands?: string[] | undefined;
  /** Optional schema to write to. This parameter is only used when a warehouse_id is also provided. If not provided, the `default` schema is used. */
  schema?: string | undefined;
  /** ID of the SQL warehouse to connect to. If provided, we automatically generate and provide the profile and connection details to dbt. It can be overridden on a per-command basis by using the `--profiles-dir` command line argument. */
  warehouseId?: string | undefined;
  /** Optional (relative) path to the profiles directory. Can only be specified if no warehouse_id is specified. If no warehouse_id is specified and this folder is unset, the root directory is used. */
  profilesDirectory?: string | undefined;
  /** Optional name of the catalog to use. The value is the top level in the 3-level namespace of Unity Catalog (catalog / schema / relation). The catalog value can only be specified if a warehouse_id is specified. Requires dbt-databricks >= 1.1.1. */
  catalog?: string | undefined;
  /**
   * Optional location type of the project directory. When set to `WORKSPACE`, the project will be retrieved
   * from the local <Databricks> workspace. When set to `GIT`, the project will be retrieved from a Git repository
   * defined in `git_source`. If the value is empty, the task will use `GIT` if `git_source` is defined and `WORKSPACE` otherwise.
   *
   * * `WORKSPACE`: Project is located in <Databricks> workspace.
   * * `GIT`: Project is located in cloud Git provider.
   */
  source?: Source | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface DbtTask_DbtTaskOutput {
  /** A pre-signed URL to download the (compressed) dbt artifacts. This link is valid for a limited time (30 minutes). This information is only available after the run has finished. */
  artifactsLink?: string | undefined;
  /** An optional map of headers to send when retrieving the artifact from the `artifacts_link`. */
  artifactsHeaders?: Record<string, string> | undefined;
}

export interface DeleteJobRequest {
  /** The canonical identifier of the job to delete. This field is required. */
  jobId?: bigint | undefined;
}

/** Job was deleted successfully. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteJobResponse {}

export interface DeleteRunRequest {
  /** ID of the run to delete. */
  runId?: bigint | undefined;
}

/** Run was deleted successfully. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteRunResponse {}

/** A Unity Catalog Delta table input source. The function is applied to each row. */
export interface DeltaTableSource {
  /** Fully qualified three-part name of the source table (catalog.schema.table). */
  tableName?: string | undefined;
  /** Name of the column holding the content the function is applied to. */
  inputColumn?: string | undefined;
  /**
   * Columns that together identify a row across incremental runs, so results can
   * be matched back to their source rows. When unset, the task derives an
   * implicit key from Delta row tracking. If row tracking is also disabled there
   * is no stable key, so each run reprocesses the entire source (a full refresh)
   * rather than only the changed rows; set a key column or enable row tracking to
   * keep runs incremental.
   */
  mergeKeyColumns?: string[] | undefined;
}

/**
 * DeploymentSpec: configuration for one deployment within an AiRuntimeTask.
 * Each entry in `AiRuntimeTask.deployments` describes a group of nodes that
 * share the same command and compute. Many single-program training
 * algorithms use a single entry where every node runs the same command;
 * role-split workloads (driver + worker, parameter server, separate eval
 * node, etc.) use multiple entries.
 */
export interface DeploymentSpec {
  /**
   * Workspace path of the script to run on each node in this deployment.
   * Upload the script to this path and supply the path here. When the task
   * runs, the file at this path is run on each node; if it fails, the task
   * fails with its exit code.
   *
   * Example script contents:
   *
   * ```bash
   * # Plain Python:
   * python train.py --epochs 10
   *
   * # Multi-GPU via accelerate:
   * accelerate launch train.py --config config.yaml
   *
   * # Distributed via torchrun:
   * torchrun --nproc_per_node=8 train.py
   * ```
   */
  commandPath?: string | undefined;
  /** Compute resources allocated to each node in this deployment. */
  compute?: ComputeSpec | undefined;
  /**
   * Optional human-readable name for this deployment (for example, `driver`,
   * `worker`, `param_server`). Used for log and UI display. Distinct names
   * are recommended so deployments can be told apart, but uniqueness is not
   * enforced.
   */
  name?: string | undefined;
}

export interface DockerBasicAuth {
  /** User name for authenticating to the Docker registry that hosts the image. */
  username?: string | undefined;
  /** Password for authenticating to the Docker registry that hosts the image. */
  password?: string | undefined;
}

export interface DockerImage {
  /** URL of the docker image. */
  url?: string | undefined;
  credsOneof?:
    | {
        $case: 'basicAuth';
        /** Basic auth with username and password */
        basicAuth: DockerBasicAuth;
      }
    | undefined;
}

export interface EnforcePolicyComplianceForJob {
  /** The ID of the job you want to enforce policy compliance on. */
  jobId?: bigint | undefined;
  /**
   * If set, previews changes made to the job to comply with its policy, but
   * does not update the job.
   */
  validateOnly?: boolean | undefined;
}

export interface EnforcePolicyComplianceResponse {
  /**
   * Whether any changes have been made to the job cluster settings for the job to
   * become compliant with its policies.
   */
  hasChanges?: boolean | undefined;
  /**
   * A list of job cluster changes that have been made to the job’s cluster
   * settings in order for all job clusters to become compliant with their
   * policies.
   */
  jobClusterChanges?:
    | EnforcePolicyComplianceResponse_JobClusterSettingsChange[]
    | undefined;
  /**
   * Updated job settings after policy enforcement. Policy enforcement only
   * applies to job clusters that are created when running the job (which are
   * specified in new_cluster) and does not apply to existing all-purpose clusters.
   * Updated job settings are derived by applying policy default values to the
   * existing job clusters in order to satisfy policy requirements.
   */
  settings?: JobSettings | undefined;
}

/**
 * Represents a change to the job cluster's settings that would be required for the
 * job clusters to become compliant with their policies.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface EnforcePolicyComplianceResponse_JobClusterSettingsChange {
  /** The field where this change would be made, prepended with the job cluster key. */
  field?: string | undefined;
  /**
   * The previous value of this field before enforcing policy compliance
   * (either a number, a boolean, or a string) converted to a string.
   * This is intended to be read by a human. The type of the field
   * can be retrieved by reading the settings field in the API response.
   */
  previousValue?: string | undefined;
  /**
   * The new value of this field after enforcing policy compliance
   * (either a number, a boolean, or a string) converted to a string.
   * This is intended to be read by a human. The typed new value of this field
   * can be retrieved by reading the settings field in the API response.
   */
  newValue?: string | undefined;
}

/**
 * The environment entity used to preserve serverless environment side panel, jobs' environment for non-notebook task, and SDP's environment for classic and serverless pipelines.
 * In this minimal environment spec, only pip and java dependencies are supported.
 */
export interface Environment {
  /** Use `environment_version` instead. */
  client?: string | undefined;
  /**
   * List of pip dependencies, as supported by the version of pip in this environment.
   * Each dependency is a valid [pip requirements file line](https://pip.pypa.io/en/stable/reference/requirements-file-format/).
   * Allowed dependencies include a requirement specifier, an archive URL, a local project path (such as WSFS or UC Volumes in Databricks), or a VCS project URL.
   */
  dependencies?: string[] | undefined;
  /**
   * The base environment this environment is built on top of. A base environment defines the environment version and a
   * list of dependencies for serverless compute. The value can be a file path to a custom `env.yaml` file
   * (e.g., `/Workspace/path/to/env.yaml`).
   *
   * Support for a Databricks-provided base environment ID
   * (e.g., `workspace-base-environments/databricks_ai_v4`) and workspace base environment ID
   * (e.g., `workspace-base-environments/dbe_b849b66e-b31a-4cb5-b161-1f2b10877fb7`) is in Beta.
   *
   * Either `environment_version` or `base_environment` can be provided.
   *
   * For more information about Databricks-provided base environments, see the
   * [list workspace base environments](:method:Environments/ListWorkspaceBaseEnvironments) API.
   */
  baseEnvironment?: string | undefined;
  /**
   * The environment version used by this environment. Either `environment_version` or `base_environment` must be provided.
   * Each version comes with a specific Python version and a set of Python packages.
   * The version is a string, consisting of an integer.
   */
  environmentVersion?: string | undefined;
  /** List of Java dependencies. Each dependency is a string representing a Java library path. For example: `/Volumes/path/to/test.jar`. */
  javaDependencies?: string[] | undefined;
  /**
   * Path to the `pyproject.toml` file that defines the project environment.
   * This field cannot be combined with `environment_version`, `base_environment`, dependency fields,
   * or any other environment-source fields. Set the environment version and dependencies in `pyproject.toml` instead.
   */
  projectEnvironment?: string | undefined;
  /**
   * Customer-provided container image to use as the whole environment for this workload, stored in
   * Databricks Artifact Registry and named by its Unity Catalog name and tag, as
   * `catalog.schema.artifact:tag`. Cannot be combined with `environment_version` or
   * `base_environment`.
   */
  imageUri?: string | undefined;
}

/** Retrieves the export of a job run task. */
export interface ExportRunRequest {
  /** The canonical identifier for the run. This field is required. */
  runId?: bigint | undefined;
  /** Which views to export (CODE, DASHBOARDS, or ALL). Defaults to CODE. */
  viewsToExport?: ViewsToExport | undefined;
}

/** Run was exported successfully. */
export interface ExportRunResponse {
  /** The exported content in HTML format (one for every view item). To extract the HTML notebook from the JSON response, download and run this [Python script](/_static/examples/extract.py). */
  views?: ViewItem[] | undefined;
}

export interface FileArrivalTriggerConfiguration {
  /** URL to be monitored for file arrivals. The path must point to the root or a subpath of the external location. */
  url?: string | undefined;
  /**
   * If set, the trigger starts a run only after the specified amount of time passed since
   * the last time the trigger fired. The minimum allowed value is 60 seconds
   */
  minTimeBetweenTriggersSeconds?: number | undefined;
  /**
   * If set, the trigger starts a run only after no file activity has occurred for the specified amount of time.
   * This makes it possible to wait for a batch of incoming files to arrive before triggering a run. The
   * minimum allowed value is 60 seconds.
   */
  waitAfterLastChangeSeconds?: number | undefined;
}

export interface FileArrivalTriggerState {
  /** Indicates whether the trigger leverages file events to detect file arrivals. */
  usingFileEvents?: boolean | undefined;
}

export interface ForEachTask {
  /**
   * Array for task to iterate on. This can be a JSON string or a reference to
   * an array parameter.
   */
  inputs?: string | undefined;
  /**
   * An optional maximum allowed number of concurrent runs of the task.
   * Set this value if you want to be able to execute multiple runs of the task concurrently.
   */
  concurrency?: number | undefined;
  /** Configuration for the task that will be run for each element in the array */
  task?: TaskSettings | undefined;
}

/** Attributes set during cluster creation which are related to GCP. */
export interface GcpAttributes {
  /**
   * This field determines whether the spark executors will be scheduled to run on preemptible
   * VMs (when set to true) versus standard compute engine VMs (when set to false; default).
   * Note: Soon to be deprecated, use the 'availability' field instead.
   */
  usePreemptibleExecutors?: boolean | undefined;
  /**
   * If provided, the cluster will impersonate the google service account when accessing
   * gcloud services (like GCS). The google service account
   * must have previously been added to the <Databricks> environment by an account
   * administrator.
   */
  googleServiceAccount?: string | undefined;
  /** Boot disk size in GB */
  bootDiskSize?: number | undefined;
  /**
   * This field determines whether the spark executors will be scheduled to run on preemptible
   * VMs, on-demand VMs, or preemptible VMs with a fallback to on-demand VMs if the former is unavailable.
   */
  availability?: GcpAvailability | undefined;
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
   * If provided, each node (workers and driver) in the cluster will have this number of local SSDs attached.
   * Each local SSD is 375GB in size.
   * Refer to [GCP documentation](https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds)
   * for the supported number of local SSDs for each instance type.
   */
  localSsdCount?: number | undefined;
  /**
   * The first `first_on_demand` nodes of the cluster will be placed on on-demand instances.
   * This value should be greater than 0, to make sure the cluster driver node is placed on an
   * on-demand instance. If this value is greater than or equal to the current cluster size, all
   * nodes will be placed on on-demand instances. If this value is less than the current cluster
   * size, `first_on_demand` nodes will be placed on on-demand instances and the remainder will
   * be placed on `availability` instances. Note that this value does not affect
   * cluster size and cannot currently be mutated over the lifetime of a cluster.
   */
  firstOnDemand?: number | undefined;
  /**
   * The confidential computing technology for this cluster's instances.
   * Currently only SEV_SNP is supported, and only on N2D instance types.
   * When not set, no confidential computing is applied.
   */
  confidentialComputeType?: ConfidentialComputeType | undefined;
}

/** A storage location in Google Cloud Platform's GCS */
export interface GcsStorageInfo {
  /** GCS destination/URI, e.g. `gs://my-bucket/some-prefix` */
  destination?: string | undefined;
}

/**
 * DEPRECATED — use `AiRuntimeTask` for all new BYOT multi-node GPU
 * workloads (see ai_runtime_task.proto). `AiRuntimeTask` is the only
 * supported BYOT task type for new workloads; this proto is retained only
 * for AIR CLI (fka SGCLI) pywheel backwards compatibility and will be
 * removed once the pywheel → databricks-cli migration completes (post-
 * PuPr).
 */
export interface GenAiComputeTask {
  /** Runtime image */
  dlRuntimeImage?: string | undefined;
  compute?: ComputeConfig | undefined;
  /** Command launcher to run the actual script, e.g. bash, python etc. */
  command?: string | undefined;
  /**
   * Optional location type of the training script. When set to `WORKSPACE`, the script will be retrieved from the local <Databricks> workspace. When set to `GIT`, the script will be retrieved from a Git repository
   * defined in `git_source`. If the value is empty, the task will use `GIT` if `git_source` is defined and `WORKSPACE` otherwise.
   * * `WORKSPACE`: Script is located in <Databricks> workspace.
   * * `GIT`: Script is located in cloud Git provider.
   */
  source?: Source | undefined;
  /** The training script file path to be executed. Cloud file URIs (such as dbfs:/, s3:/, adls:/, gcs:/) and workspace paths are supported. For python files stored in the <Databricks> workspace, the path must be absolute and begin with `/`. For files stored in a remote repository, the path must be relative. This field is required. */
  trainingScriptPath?: string | undefined;
  /** Optional path to a YAML file containing model parameters passed to the training script. */
  yamlParametersFilePath?: string | undefined;
  /**
   * Optional string containing model parameters passed to the training script in yaml format.
   * If present, then the content in yaml_parameters_file_path will be ignored.
   */
  yamlParameters?: string | undefined;
  /**
   * Optional string containing the name of the MLflow experiment to log the run to. If name is not
   * found, backend will create the mlflow experiment using the name.
   */
  mlflowExperimentName?: string | undefined;
}

/** Retrieves information about a single job. */
export interface GetJobRequest {
  /** The canonical identifier of the job to retrieve information about. This field is required. */
  jobId?: bigint | undefined;
  /** Flag that indicates that trigger state should be included in the response. */
  includeTriggerState?: boolean | undefined;
  /** Use `next_page_token` returned from the previous GetJob response to request the next page of the job's array properties. */
  pageToken?: string | undefined;
}

/** Job was retrieved successfully. */
export interface GetJobResponse {
  /** A token that can be used to list the next page of array properties. */
  nextPageToken?: string | undefined;
  /** The canonical identifier for this job. */
  jobId?: bigint | undefined;
  /** The creator user name. This field won’t be included in the response if the user has already been deleted. */
  creatorUserName?: string | undefined;
  /**
   * The email of an active workspace user or the application ID of a service principal that the job runs as. This value can be changed by setting the `run_as` field when creating or updating a job.
   *
   * By default, `run_as_user_name` is based on the current job settings and is set to the creator of the job if job access control is disabled or to the user with the `is_owner` permission if job access control is enabled.
   */
  runAsUserName?: string | undefined;
  /** Settings for this job and all of its runs. These settings can be updated using the `resetJob` method. */
  settings?: JobSettings | undefined;
  /** The time at which this job was created in epoch milliseconds (milliseconds since 1/1/1970 UTC). */
  createdTime?: bigint | undefined;
  /** State of the trigger associated with the job. */
  triggerState?: TriggerState | undefined;
  /**
   * Indicates if the job has more array properties (`tasks`, `job_clusters`) that are not shown. They can be accessed via :method:jobs/get endpoint.
   * It is only relevant for API 2.2 :method:jobs/list requests with `expand_tasks=true`.
   */
  hasMore?: boolean | undefined;
  /**
   * The id of the budget policy used by this job for cost attribution purposes.
   * This may be set through (in order of precedence):
   * 1. Budget admins through the account or workspace console
   * 2. Jobs UI in the job details page and Jobs API using `budget_policy_id`
   * 3. Inferred default based on accessible budget policies of the run_as identity on job creation or modification.
   */
  effectiveBudgetPolicyId?: string | undefined;
  /** The id of the usage policy used by this job for cost attribution purposes. */
  effectiveUsagePolicyId?: string | undefined;
  /**
   * Per-trigger runtime information for the multi-trigger surface. Same length
   * and order as `JobSettings.triggers`; `trigger_details[i]` corresponds to
   * `triggers[i]`. Sub-fields (`state`, `history`) are populated independently
   * based on the `GetJob.include_trigger_state` / `include_trigger_history` flags.
   */
  triggerDetails?: TriggerDetails[] | undefined;
}

export interface GetPolicyComplianceForJobRequest {
  /** The ID of the job whose compliance status you are requesting. */
  jobId?: bigint | undefined;
}

export interface GetPolicyComplianceForJobResponse {
  /**
   * Whether the job is compliant with its policies or not. Jobs could be out of
   * compliance if a policy they are using was updated after the job was
   * last edited and some of its job clusters no longer comply with
   * their updated policies.
   */
  isCompliant?: boolean | undefined;
  /**
   * An object containing key-value mappings representing the first 200 policy
   * validation errors.
   * The keys indicate the path where the policy validation error is occurring.
   * An identifier for the job cluster is prepended to the path.
   * The values indicate an error message describing the policy validation error.
   */
  violations?: Record<string, string> | undefined;
}

/** Retrieves both the output and the metadata of a run. */
export interface GetRunOutputRequest {
  /** The canonical identifier for the run. */
  runId?: bigint | undefined;
}

/** Run output was retrieved successfully. */
export interface GetRunOutputResponse {
  /** All details of the run except for its output. */
  metadata?: Run | undefined;
  /** An error message indicating why a task failed or why output is not available. The message is unstructured, and its exact format is subject to change. */
  error?: string | undefined;
  info?: string | undefined;
  result?:
    | {
        $case: 'notebookOutput';
        /**
         * The output of a notebook task, if available. A notebook task that terminates (either successfully or with a failure)
         * without calling `dbutils.notebook.exit()` is considered to have an empty output.
         * This field is set but its result value is empty. <Databricks> restricts this API to return the first 5 MB of the output.
         * To return a larger result, use the [ClusterLogConf](/dev-tools/api/latest/clusters.html#clusterlogconf) field to configure log storage
         * for the job cluster.
         */
        notebookOutput: NotebookTask_NotebookOutput;
      }
    | {
        $case: 'sqlOutput';
        /** The output of a SQL task, if available. */
        sqlOutput: SqlTask_SqlOutput;
      }
    | {
        $case: 'dbtOutput';
        /** The output of a dbt task, if available. */
        dbtOutput: DbtTask_DbtTaskOutput;
      }
    | {
        $case: 'runJobOutput';
        /** The output of a run job task, if available */
        runJobOutput: RunJobTask_RunJobTaskOutput;
      }
    | {
        $case: 'cleanRoomsNotebookOutput';
        /** The output of a clean rooms notebook task, if available */
        cleanRoomsNotebookOutput: CleanRoomsNotebookTask_CleanRoomsNotebookTaskOutput;
      }
    | {
        $case: 'dashboardOutput';
        /** The output of a dashboard task, if available */
        dashboardOutput: DashboardTaskOutput;
      }
    | {
        $case: 'dbtCloudOutput';
        /** Deprecated in favor of the new dbt_platform_output */
        dbtCloudOutput: DbtCloudTaskOutput;
      }
    | {$case: 'dbtPlatformOutput'; dbtPlatformOutput: DbtPlatformTaskOutput}
    | {
        $case: 'alertOutput';
        /** The output of an alert task, if available */
        alertOutput: AlertTaskOutput;
      }
    | {
        $case: 'aiRuntimeTaskOutput';
        /**
         * The output of an AiRuntimeTask, if available — MLflow identifiers,
         * artifact paths, and per-replica allocated compute. Run lifecycle /
         * termination status lives on the surrounding framework `RunTask.status`
         * (`runs.proto:RunTask.status` of type `RunStatus`), not on this output.
         * See `tasks/genai/ai_runtime_task.proto:AiRuntimeTaskOutput`.
         */
        aiRuntimeTaskOutput: AiRuntimeTaskOutput;
      }
    | {
        $case: 'aiFunctionTaskOutput';
        /** The output of an AI function task, if available */
        aiFunctionTaskOutput: AiFunctionTaskOutput;
      }
    | undefined;
  /**
   * The output from tasks that write to standard streams (stdout/stderr) such as
   * spark_jar_task, spark_python_task, python_wheel_task.
   *
   * It's not supported for the notebook_task, pipeline_task or spark_submit_task.
   *
   * <Databricks> restricts this API to return the last 5 MB of these logs.
   */
  logs?: string | undefined;
  /** Whether the logs are truncated. */
  logsTruncated?: boolean | undefined;
  /** If there was an error executing the run, this field contains any available stack traces. */
  errorTrace?: string | undefined;
}

export interface GetRunRequest {
  /**
   * The canonical identifier of the run for which to retrieve the metadata.
   * This field is required.
   */
  runId?: bigint | undefined;
  /** Whether to include the repair history in the response. */
  includeHistory?: boolean | undefined;
  /** Whether to include resolved parameter values in the response. */
  includeResolvedValues?: boolean | undefined;
  /** Use `next_page_token` returned from the previous GetRun response to request the next page of the run's array properties. */
  pageToken?: string | undefined;
}

/** Run was retrieved successfully */
export interface GetRunResponse {
  /** A token that can be used to list the next page of array properties. */
  nextPageToken?: string | undefined;
  /** The canonical identifier of the job that contains this run. */
  jobId?: bigint | undefined;
  /** The canonical identifier of the run. This ID is unique across all runs of all jobs. */
  runId?: bigint | undefined;
  /** The creator user name. This field won’t be included in the response if the user has already been deleted. */
  creatorUserName?: string | undefined;
  /** A unique identifier for this job run. This is set to the same value as `run_id`. */
  numberInJob?: bigint | undefined;
  /** If this run is a retry of a prior run attempt, this field contains the run_id of the original attempt; otherwise, it is the same as the run_id. */
  originalAttemptRunId?: bigint | undefined;
  /** Deprecated. Please use the `status` field instead. */
  state?: RunState | undefined;
  /** The cron schedule that triggered this run if it was triggered by the periodic scheduler. */
  schedule?: CronSchedule | undefined;
  /** A snapshot of the job’s cluster specification when this run was created. */
  clusterSpec?: ClusterSpec | undefined;
  /** The cluster used for this run. If the run is specified to use a new cluster, this field is set once the Jobs service has requested a cluster for the run. For serverless runs, cluster and Spark context identifiers are not returned; `cluster_instance` may be absent or empty. */
  clusterInstance?: ClusterInstance | undefined;
  /** Job-level parameters used in the run. Each entry carries the parameter's name, its default, and the value used in this run. */
  jobParameters?: Run_JobLevelParameters[] | undefined;
  /** The parameters used for this run. */
  overridingParameters?: RunParameters | undefined;
  trigger?: TriggerType | undefined;
  /** Additional details about the trigger that fired the run. The fields that are populated depend on the value of `trigger`. */
  triggerInfo?: RunTriggerInfo | undefined;
  /** An optional name for the run. The maximum length is 4096 bytes in UTF-8 encoding. */
  runName?: string | undefined;
  /** The URL to the detail page of the run. */
  runPageUrl?: string | undefined;
  runType?: RunType | undefined;
  /**
   * The list of tasks performed by the run. Each task has its own `run_id` which you can use to call `JobsGetOutput` to retrieve the run results.
   * If more than 100 tasks are available, you can paginate through them using :method:jobs/getrun. Use the `next_page_token` field at the object root to determine if more results are available.
   */
  tasks?: RunTask[] | undefined;
  /** Description of the run */
  description?: string | undefined;
  /** The sequence number of this run attempt for a triggered job run. The initial attempt of a run has an attempt_number of 0. If the initial run attempt fails, and the job has a retry policy (`max_retries` > 0), subsequent runs are created with an `original_attempt_run_id` of the original attempt’s ID and an incrementing `attempt_number`. Runs are retried only until they succeed, and the maximum `attempt_number` is the same as the `max_retries` value for the job. */
  attemptNumber?: number | undefined;
  /**
   * A list of job cluster specifications that can be shared and reused by tasks of this job. Libraries cannot be declared in a shared job cluster. You must declare dependent libraries in task settings.
   * If more than 100 job clusters are available, you can paginate through them using :method:jobs/getrun.
   */
  jobClusters?: JobCluster[] | undefined;
  /**
   * An optional specification for a remote Git repository containing the source code used by tasks. Version-controlled source code is supported by notebook, dbt, Python script, and SQL File tasks.
   *
   * If `git_source` is set, these tasks retrieve the file from the remote repository by default. However, this behavior can be overridden by setting `source` to `WORKSPACE` on the task.
   *
   * Note: dbt and SQL File tasks support only version-controlled sources. If dbt or SQL File tasks are used, `git_source` must be defined on the job.
   */
  gitSource?: GitSource | undefined;
  /** The repair history of the run. */
  repairHistory?: Repair[] | undefined;
  /** The current status of the run. Use this field instead of the deprecated `state` field. */
  status?: RunStatus | undefined;
  /**
   * ID of the job run that this run belongs to.
   * For legacy and single-task job runs the field is populated with the job run ID.
   * For task runs, the field is populated with the ID of the job run that the task run belongs to.
   */
  jobRunId?: bigint | undefined;
  /**
   * Indicates if the run has more array properties (`tasks`, `job_clusters`) that are not shown. They can be accessed via :method:jobs/getrun endpoint.
   * It is only relevant for API 2.2 :method:jobs/listruns requests with `expand_tasks=true`.
   */
  hasMore?: boolean | undefined;
  /**
   * The actual performance target used by the serverless run during execution. This can differ from the client-set performance target on the request depending on whether the performance mode is supported by the job type.
   *
   * * `PERFORMANCE_OPTIMIZED`: Prioritizes fast compute startup and execution times.
   * * `STANDARD`: Starts in a few minutes with standard execution times.
   * * `COST_OPTIMIZED`: Prioritizes the lowest cost. Startup and execution times are longer and can vary.
   */
  effectivePerformanceTarget?: PerformanceTarget_PerformanceTarget | undefined;
  /**
   * The window the run aims to finish within, in hours, for a Cost-optimized serverless run.
   * Must be one of the supported values: `NO_FLEXIBILITY`, `4h`, `12h`, `24h`, `72h`.
   * `NO_FLEXIBILITY` means the run uses the default cost-optimized performance level without
   * additional cost-saving optimizations.
   */
  durationTarget?: string | undefined;
  /** The id of the usage policy used by this run for cost attribution purposes. */
  effectiveUsagePolicyId?: string | undefined;
  /**
   * Snapshot of `JobSettings.environment_variables` as it was at run
   * launch — the full list of named environment-variable entries the job
   * defined. To find which entry a given task ran with, look at
   * `RunTaskSettings.environment_variables_key`.
   */
  environmentVariables?: JobEnvironmentVariables[] | undefined;
  /**
   * ID of the deployment that produced the job when this run was created. Used to look up
   * deployment metadata from the Deployment Metadata service. Only set for job runs of jobs
   * with a `BUNDLE` deployment.
   */
  deploymentId?: string | undefined;
  /**
   * ID of the deployment version that produced the job when this run was created. Identifies
   * a specific snapshot of the deployment in the Deployment Metadata service. Only set for
   * job runs of jobs with a `BUNDLE` deployment.
   */
  versionId?: string | undefined;
  /** The time at which this run was started in epoch milliseconds (milliseconds since 1/1/1970 UTC). This may not be the time when the job task starts executing, for example, if the job is scheduled to run on a new cluster, this is the time the cluster creation call is issued. */
  startTime?: bigint | undefined;
  /** The time in milliseconds it took to set up the cluster. For runs that run on new clusters this is the cluster creation time, for runs that run on existing clusters this time should be very short. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the `cleanup_duration`. The `setup_duration` field is set to 0 for multitask job runs. The total duration of a multitask job run is the value of the `run_duration` field. */
  setupDuration?: bigint | undefined;
  /** The time in milliseconds it took to execute the commands in the JAR or notebook until they  completed, failed, timed out, were cancelled, or encountered an unexpected error. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the  `cleanup_duration`. The `execution_duration` field is set to 0 for multitask job runs. The total  duration of a multitask job run is the value of the `run_duration` field. */
  executionDuration?: bigint | undefined;
  /** The time in milliseconds it took to terminate the cluster and clean up any associated artifacts. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the `cleanup_duration`. The `cleanup_duration` field is set to 0 for multitask job runs. The total duration of a multitask job run is the value of the `run_duration` field. */
  cleanupDuration?: bigint | undefined;
  /** The time at which this run ended in epoch milliseconds (milliseconds since 1/1/1970 UTC). This field is set to 0 if the job is still running. */
  endTime?: bigint | undefined;
  /** The time in milliseconds it took the job run and all of its repairs to finish. */
  runDuration?: bigint | undefined;
  /** The time in milliseconds that the run has spent in the queue. */
  queueDuration?: bigint | undefined;
}

/** Read-only state of the remote repository at the time the job was run. This field is only included on job runs. */
export interface GitMetadataSnapshot {
  /** Commit that was used to execute the run. If git_branch was specified, this points to the HEAD of the branch at the time of the run; if git_tag was specified, this points to the commit the tag points to. */
  usedCommit?: string | undefined;
}

/**
 * An optional specification for a remote Git repository containing the source code used by tasks. Version-controlled source code is supported by notebook, dbt, Python script, and SQL File tasks.
 *
 * If `git_source` is set, these tasks retrieve the file from the remote repository by default. However, this behavior can be overridden by setting `source` to `WORKSPACE` on the task.
 *
 * Note: dbt and SQL File tasks support only version-controlled sources. If dbt or SQL File tasks are used, `git_source` must be defined on the job.
 */
export interface GitSource {
  /** URL of the repository to be cloned by this job. */
  gitUrl?: string | undefined;
  /** Unique identifier of the service used to host the Git repository. The value is case insensitive. */
  gitProvider?: string | undefined;
  gitReference?:
    | {
        $case: 'gitBranch';
        /** Name of the branch to be checked out and used by this job. This field cannot be specified in conjunction with git_tag or git_commit. */
        gitBranch: string;
      }
    | {
        $case: 'gitTag';
        /** Name of the tag to be checked out and used by this job. This field cannot be specified in conjunction with git_branch or git_commit. */
        gitTag: string;
      }
    | {
        $case: 'gitCommit';
        /** Commit to be checked out and used by this job. This field cannot be specified in conjunction with git_branch or git_tag. */
        gitCommit: string;
      }
    | undefined;
  /** Read-only state of the remote repository at the time the job was run. This field is only included on job runs. */
  gitSnapshot?: GitMetadataSnapshot | undefined;
  /** The source of the job specification in the remote repository when the job is source controlled. */
  jobSource?: JobSource | undefined;
  /** Sparse checkout settings for the repository. When set, only the directories listed in `patterns` are checked out. */
  sparseCheckout?: SparseCheckout | undefined;
}

/**
 * Configuration for Power BI incremental refresh applied to all IMPORT mode tables.
 * When set, IMPORT tables with incremental_refresh_datetime_column will use
 * date-based partitioning for incremental imports instead of full refreshes.
 * The refresh windows and mode are shared across all tables; the partition
 * column is specified per-table on PowerBiTable.
 */
export interface IncrementalRefreshConfig {
  /**
   * Number of periods in the rolling refresh window.
   * Partitions within this window are re-imported on each refresh.
   * Default: 1
   */
  refreshWindowPeriods?: number | undefined;
  /** Granularity for the refresh window. Default: DAY */
  refreshWindowGranularity?: RefreshGranularity | undefined;
  /**
   * Number of periods in the archive window (total data retained).
   * Must be greater than the refresh window when using the same granularity.
   * Default: 3 (with YEAR granularity = 3 years)
   */
  archiveWindowPeriods?: number | undefined;
  /** Granularity for the archive window. Default: MONTH */
  archiveWindowGranularity?: RefreshGranularity | undefined;
  /** If true, only refresh complete periods (e.g., skip today's partial data). */
  onlyRefreshCompletePeriods?: boolean | undefined;
  /**
   * The refresh policy mode. Hybrid adds a real-time DirectQuery partition
   * for the most recent data; Import uses only batch-imported partitions.
   * Default: HYBRID
   */
  mode?: RefreshPolicyMode | undefined;
  /**
   * If true, Power BI will check whether data has changed in each partition
   * before reimporting. Partitions with unchanged data are skipped, reducing
   * refresh cost further. Uses MAX(datetime_column) as the change detector.
   */
  detectDataChanges?: boolean | undefined;
}

/** Config for an individual init script */
export interface InitScriptInfo {
  storageInfo?:
    | {
        $case: 'dbfs';
        /**
         * destination needs to be provided. e.g.
         * `{ "dbfs": { "destination" : "dbfs:/home/cluster_log" } }`
         */
        dbfs: DbfsStorageInfo;
      }
    | {
        $case: 's3';
        /**
         * destination and either the region or endpoint need to be provided. e.g.
         * `{ \"s3\": { \"destination\": \"s3://cluster_log_bucket/prefix\", \"region\": \"us-west-2\" } }`
         * Cluster iam role is used to access s3, please make sure the cluster iam role in
         * `instance_profile_arn` has permission to write data to the s3 destination.
         */
        s3: S3StorageInfo;
      }
    | {
        $case: 'file';
        /**
         * destination needs to be provided, e.g.
         * `{ "file": { "destination": "file:/my/local/file.sh" } }`
         */
        file: LocalFileInfo;
      }
    | {
        $case: 'gcs';
        /**
         * destination needs to be provided, e.g.
         * `{ "gcs": { "destination": "gs://my-bucket/file.sh" } }`
         */
        gcs: GcsStorageInfo;
      }
    | {
        $case: 'abfss';
        /**
         * destination needs to be provided, e.g.
         * `abfss://<container-name>@<storage-account-name>.dfs.core.windows.net/<directory-name>`
         */
        abfss: Adlsgen2Info;
      }
    | {
        $case: 'workspace';
        /**
         * destination needs to be provided, e.g.
         * `{ "workspace": { "destination": "/cluster-init-scripts/setup-datadog.sh" } }`
         */
        workspace: WorkspaceStorageInfo;
      }
    | {
        $case: 'volumes';
        /**
         * destination needs to be provided. e.g.
         * `{ \"volumes\" : { \"destination\" : \"/Volumes/my-init.sh\" } }`
         */
        volumes: VolumesStorageInfo;
      }
    | undefined;
}

export interface JobCluster {
  /**
   * A unique name for the job cluster. This field is required and must be unique within the job.
   * `JobTaskSettings` may refer to this field to determine which cluster to launch for the task execution.
   */
  jobClusterKey?: string | undefined;
  /** If new_cluster, a description of a cluster that is created for each task. */
  newCluster?: ClusterSpec_NewCluster | undefined;
  /**
   * The ID of the serverless compute object to bind this cluster to. At most one
   * JobCluster per job may set this field; the rate limit defined on the referenced
   * serverless compute applies across all tasks bound to this cluster.
   */
  serverlessComputeId?: string | undefined;
  /**
   * Serverless compute settings for this cluster. At most one job cluster per job
   * may set this field; the rate limit defined on the referenced policy applies
   * across all tasks bound to this cluster.
   */
  serverlessCompute?: JobCluster_ServerlessCompute | undefined;
}

/** Serverless compute settings for a job cluster. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface JobCluster_ServerlessCompute {
  /** The ID of the serverless compute policy to apply to this cluster. */
  policyId?: string | undefined;
}

/** A trigger that starts a run after every upstream job completes with a configured status. */
export interface JobCompletionTriggerConfiguration {
  /**
   * The upstream jobs to monitor. Each job must be in a workspace attached to the same Unity Catalog metastore as
   * the downstream job. A maximum of 10 jobs can be monitored.
   */
  jobs?: JobCompletionTriggerConfiguration_MonitoredJob[] | undefined;
  /** The status that all upstream jobs must have before this trigger fires. Defaults to SUCCESS. */
  ifStatus?: JobCompletionTriggerConfiguration_IfStatus | undefined;
}

/** An upstream job to monitor by ID. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface JobCompletionTriggerConfiguration_MonitoredJob {
  /**
   * The ID of the workspace containing the upstream job.
   * This can differ from the caller's workspace and downstream services enforce
   * correct entitlements and CAN_VIEW permissions for the user + job combination.
   */
  workspaceId?: string | undefined;
  /** The ID of the upstream job. */
  jobId?: string | undefined;
}

/** Contains the immutable set of upstream completions that triggered the run, in configured jobs order */
export interface JobCompletionTriggerRunInfoDetails {
  /** The upstream job completions that fired the trigger, in the order in which the jobs are configured on the trigger. */
  completedJobs?: CompletedJob[] | undefined;
}

/** Runtime state for a job completion trigger. */
export interface JobCompletionTriggerState {
  /** State for each configured upstream job, in the same order as `jobs`. */
  monitoredJobStates?:
    | JobCompletionTriggerState_MonitoredJobState[]
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface JobCompletionTriggerState_MonitoredJobState {
  /** The ID of the workspace containing the upstream job. */
  workspaceId?: string | undefined;
  /**
   * The ID of the upstream job. For a job monitored by name, the ID of the job that the name last resolved to.
   * Omitted until the name resolves to a job.
   */
  jobId?: string | undefined;
  /** The completion time of the latest matching upstream run observed by the trigger. */
  lastSeenCompletionTime?: Temporal.Instant | undefined;
  /** The ID of the latest matching upstream run observed by the trigger. */
  lastSeenRunId?: string | undefined;
  /** Whether this job has contributed a matching completion toward the next trigger fire. */
  hasSeenCompletion?: boolean | undefined;
  /** The termination code of the latest matching upstream run observed by the trigger. */
  lastSeenResult?: TerminationCode_Code | undefined;
  /**
   * Whether the upstream job was missing or deleted when last observed by this trigger.
   * Omitted when deletion status is unknown. This observation may become stale while
   * the trigger is paused or evaluation cannot access the upstream job.
   */
  isDeleted?: boolean | undefined;
  /**
   * The termination code of the latest upstream run if it does not satisfy `if_status`.
   * Unset when the latest run matches or no run has been observed.
   */
  latestNonMatchingResult?: TerminationCode_Code | undefined;
}

export interface JobDeployment {
  /**
   * The kind of deployment that manages the job.
   *
   * * `BUNDLE`: The job is managed by Databricks Asset Bundle.
   * * `SYSTEM_MANAGED`: The job is managed by <Databricks> and is read-only.
   */
  kind?: JobDeployment_DeploymentKind | undefined;
  /** Path of the file that contains deployment metadata. */
  metadataFilePath?: string | undefined;
  /**
   * ID of the deployment that manages this job. Only set when `kind` is
   * `BUNDLE`. Used to look up deployment metadata from the Deployment
   * Metadata service.
   */
  deploymentId?: string | undefined;
  /**
   * ID of the version of the deployment that produced this job. Only set
   * when `kind` is `BUNDLE`. Identifies a specific snapshot of the deployment
   * in the Deployment Metadata service.
   */
  versionId?: string | undefined;
}

export interface JobEmailNotifications {
  /** A list of email addresses to be notified when a run begins. If not specified on job creation, reset, or update, the list is empty, and notifications are not sent. */
  onStart?: string[] | undefined;
  /** A list of email addresses to be notified when a run successfully completes. A run is considered to have completed successfully if it ends with a `TERMINATED` `life_cycle_state` and a `SUCCESS` result_state. If not specified on job creation, reset, or update, the list is empty, and notifications are not sent. */
  onSuccess?: string[] | undefined;
  /** A list of email addresses to be notified when a run unsuccessfully completes. A run is considered to have completed unsuccessfully if it ends with an `INTERNAL_ERROR` `life_cycle_state` or a `FAILED`, or `TIMED_OUT` result_state. If this is not specified on job creation, reset, or update the list is empty, and notifications are not sent. */
  onFailure?: string[] | undefined;
  /** A list of email addresses to be notified when the duration of a run exceeds the threshold specified for the `RUN_DURATION_SECONDS` metric in the `health` field. If no rule for the `RUN_DURATION_SECONDS` metric is specified in the `health` field for the job, notifications are not sent. */
  onDurationWarningThresholdExceeded?: string[] | undefined;
  /**
   * A list of email addresses to notify when any streaming backlog thresholds are exceeded for any stream.
   * Streaming backlog thresholds can be set in the `health` field using the following metrics: `STREAMING_BACKLOG_BYTES`, `STREAMING_BACKLOG_RECORDS`, `STREAMING_BACKLOG_SECONDS`, or `STREAMING_BACKLOG_FILES`.
   * Alerting is based on the 10-minute average of these metrics. If the issue persists, notifications are resent every 30 minutes.
   */
  onStreamingBacklogExceeded?: string[] | undefined;
  /** A list of email addresses to notify when platform-initiated maintenance starts for a continuous job. */
  onMaintenanceStart?: string[] | undefined;
  /** A list of email addresses to notify when platform-initiated maintenance completes for a continuous job. */
  onMaintenanceComplete?: string[] | undefined;
  /**
   * If true, do not send email to recipients specified in `on_failure` if the run is skipped.
   * This field is `deprecated`. Please use the `notification_settings.no_alert_for_skipped_runs` field.
   */
  noAlertForSkippedRuns?: boolean | undefined;
}

export interface JobEnvironment {
  /** The key of an environment. It has to be unique within a job. */
  environmentKey?: string | undefined;
  /** The environment specification, including the environment version and the dependencies to install before a task runs. */
  spec?: Environment | undefined;
}

/**
 * A named environment-variable entry, defined once at the job level and
 * referenced by key from one or more tasks. Entries live on
 * `JobSettings.environment_variables`, and tasks select one via
 * `TaskSettings.environment_variables_key`.
 */
export interface JobEnvironmentVariables {
  /**
   * Identifier for this entry. Must be unique within
   * `JobSettings.environment_variables`. Tasks reference it from
   * `TaskSettings.environment_variables_key`.
   */
  environmentVariablesKey?: string | undefined;
  /** The environment variable specification. */
  spec?: JobEnvironmentVariablesSpec | undefined;
}

/**
 * The environment variables and files associated with a job environment
 * variable entry. Runtime environment variables override inline `variables`,
 * which override values from `files`, on duplicate keys.
 */
export interface JobEnvironmentVariablesSpec {
  /**
   * Environment variables specified directly as key/value pairs. Maximum 20
   * entries.
   *
   * Each key must be 1 to 256 characters and match
   * `^[A-Za-z_][A-Za-z0-9_]*$`: it must start with an ASCII letter or
   * underscore and contain only ASCII letters, digits, and underscores. Each
   * value can be any Unicode string of up to 512 characters, including an
   * empty string.
   */
  variables?: Record<string, string> | undefined;
  /**
   * Workspace (`/Workspace/...`) or UC Volumes (`/Volumes/...`) paths to
   * `.env` files. Maximum 5 files. Files are read, parsed, and merged at
   * task execution time, not at job creation or update API call time.
   *
   * File format: each line containing a variable must be exactly `KEY=VALUE`.
   * Empty and whitespace-only lines, and lines beginning with `#`, are ignored.
   * Keys must match the same regex as inlined variable names
   * (`^[A-Za-z_][A-Za-z0-9_]*$`); the value continues to the end of the line.
   * No other syntax is supported — no inline comments, no quoted values, no
   * escape sequences, no variable interpolation. Any other line that does not
   * match the `KEY=VALUE` shape fails the run.
   *
   * Size limits: maximum 32,768 bytes (32 KiB) per file on disk;
   * maximum 1,024 bytes (1 KiB) per `KEY=VALUE` line combined.
   * Files or lines exceeding these limits fail the run.
   *
   * On a duplicate key, the later file wins; `variables` override values
   * from any file.
   */
  files?: string[] | undefined;
}

export interface JobLevelParameter {
  /** The name of the defined parameter. May only contain alphanumeric characters, `_`, `-`, and `.` */
  name?: string | undefined;
  /** Default value of the parameter. */
  default?: string | undefined;
}

/**
 * Write-only setting. Specifies the user, service principal, or group that the job runs as. If not specified, the job runs as the user who created the job.
 *
 * One of `user_name`, `service_principal_name`, or `group_name` should be specified. If not, an error is thrown.
 */
export interface JobRunAs {
  identity?:
    | {
        $case: 'userName';
        /** The email of an active workspace user. Non-admin users can only set this field to their own email. */
        userName: string;
      }
    | {
        $case: 'servicePrincipalName';
        /** Application ID of an active service principal. Setting this field requires the `servicePrincipal/user` role. */
        servicePrincipalName: string;
      }
    | {
        $case: 'groupName';
        /** Group name of an account group assigned to the workspace. When set, all tasks run as the group and the group's permissions are used for data access. Setting this field requires being a member of the group, or having the `Assume` permission on the group. */
        groupName: string;
      }
    | undefined;
}

export interface JobSettings {
  /** An optional name for the job. The maximum length is 4096 bytes in UTF-8 encoding. */
  name?: string | undefined;
  /** An optional description for the job. The maximum length is 27700 characters in UTF-8 encoding. */
  description?: string | undefined;
  /** An optional set of email addresses that is notified when runs of this job begin or complete as well as when this job is deleted. */
  emailNotifications?: JobEmailNotifications | undefined;
  /** A collection of system notification IDs to notify when runs of this job begin or complete. */
  webhookNotifications?: WebhookNotifications | undefined;
  /** Optional notification settings that are used when sending notifications to each of the `email_notifications` and `webhook_notifications` for this job. */
  notificationSettings?: NotificationSettings | undefined;
  /** An optional timeout applied to each run of this job. A value of `0` means no timeout. */
  timeoutSeconds?: number | undefined;
  /** An optional set of health rules that can be defined for this job. */
  health?: JobsHealthRules | undefined;
  /** An optional periodic schedule for this job. The default behavior is that the job only runs when triggered by clicking “Run Now” in the Jobs UI or sending an API request to `runNow`. */
  schedule?: CronSchedule | undefined;
  /** A configuration to trigger a run when certain conditions are met. The default behavior is that the job runs only when triggered by clicking “Run Now” in the Jobs UI or sending an API request to `runNow`. */
  trigger?: TriggerSettings | undefined;
  /**
   * An optional continuous property for this job. The continuous property will ensure that there is always one run executing. Only one of `schedule` and `continuous` can be used.
   *
   * Pipelines started by a continuous job also run continuously, regardless of their own pipeline mode setting.
   */
  continuous?: ContinuousSettings | undefined;
  /**
   * An optional maximum allowed number of concurrent runs of the job.
   * Set this value if you want to be able to execute multiple runs of the same job concurrently.
   * This is useful for example if you trigger your job on a frequent schedule and want to allow consecutive runs to overlap with each other, or if you want to trigger multiple runs which differ by their input parameters.
   * This setting affects only new runs. For example, suppose the job’s concurrency is 4 and there are 4 concurrent active runs. Then setting the concurrency to 3 won’t kill any of the active runs.
   * However, from then on, new runs are skipped unless there are fewer than 3 active runs.
   * This value cannot exceed 1000. Setting this value to `0` causes all new runs to be skipped.
   */
  maxConcurrentRuns?: number | undefined;
  /**
   * A list of task specifications to be executed by this job.
   * It supports up to 1000 elements in write endpoints (:method:jobs/create, :method:jobs/reset, :method:jobs/update, :method:jobs/submit).
   * Read endpoints return only 100 tasks. If more than 100 tasks are available, you can paginate through them using :method:jobs/get. Use the `next_page_token` field at the object root to determine if more results are available.
   */
  tasks?: TaskSettings[] | undefined;
  /** A list of job cluster specifications that can be shared and reused by tasks of this job. Libraries cannot be declared in a shared job cluster. You must declare dependent libraries in task settings. */
  jobClusters?: JobCluster[] | undefined;
  /**
   * An optional specification for a remote Git repository containing the source code used by tasks. Version-controlled source code is supported by notebook, dbt, Python script, and SQL File tasks.
   *
   * If `git_source` is set, these tasks retrieve the file from the remote repository by default. However, this behavior can be overridden by setting `source` to `WORKSPACE` on the task.
   *
   * Note: dbt and SQL File tasks support only version-controlled sources. If dbt or SQL File tasks are used, `git_source` must be defined on the job.
   */
  gitSource?: GitSource | undefined;
  /** A map of tags associated with the job. These are forwarded to the cluster as cluster tags for jobs clusters, and are subject to the same limitations as cluster tags. A maximum of 25 tags can be added to the job. */
  tags?: Record<string, string> | undefined;
  /** Used to tell what is the format of the job. This field is ignored in Create/Update/Reset calls. When using the Jobs API 2.1 this value is always set to `"MULTI_TASK"`. */
  format?: Format | undefined;
  /** The queue settings of the job. */
  queue?: QueueSettings | undefined;
  /** Job-level parameter definitions */
  parameters?: JobLevelParameter[] | undefined;
  /**
   * The user or service principal that the job runs as, if specified in the request.
   * This field indicates the explicit configuration of `run_as` for the job.
   * To find the value in all cases, explicit or implicit, use `run_as_user_name`.
   */
  runAs?: JobRunAs | undefined;
  /**
   * Edit mode of the job.
   *
   * * `UI_LOCKED`: The job is in a locked UI state and cannot be modified.
   * * `EDITABLE`: The job is in an editable state and can be modified.
   */
  editMode?: JobEditMode | undefined;
  /** Deployment information for jobs managed by external sources. */
  deployment?: JobDeployment | undefined;
  /**
   * A list of task execution environment specifications that can be referenced by tasks that use serverless compute or a compute resource that uses Environments mode.
   *
   * For notebook tasks that use serverless compute or a compute resource that uses Environments mode, if the `environment_key` is not specified, the notebook environment will be used if present. If a jobs environment is specified, it will override the notebook environment.
   *
   * For other tasks that use serverless compute or a compute resource that uses Environments mode, the task environment is required to be specified using `environment_key` in the task settings.
   */
  environments?: JobEnvironment[] | undefined;
  /**
   * The id of the user specified budget policy to use for this job.
   * If not specified, a default budget policy may be applied when creating or modifying the job.
   * See `effective_budget_policy_id` for the budget policy used by this workload.
   */
  budgetPolicyId?: string | undefined;
  /**
   * The id of the user specified usage policy to use for this job.
   * If not specified, a default usage policy may be applied when creating or modifying the job.
   * See `effective_usage_policy_id` for the usage policy used by this workload.
   */
  usagePolicyId?: string | undefined;
  /**
   * The performance mode on a serverless job. This field determines the level of compute performance or cost-efficiency for the run.
   * The performance target does not apply to tasks that run on Serverless GPU compute.
   *
   * * `PERFORMANCE_OPTIMIZED`: Prioritizes fast compute startup and execution times.
   * * `STANDARD`: Starts in a few minutes with standard execution times.
   * * `COST_OPTIMIZED`: Prioritizes the lowest cost. Startup and execution times are longer and can vary.
   */
  performanceTarget?: PerformanceTarget_PerformanceTarget | undefined;
  /**
   * The window the run aims to finish within, in hours, for a Cost-optimized serverless run.
   * Must be one of the supported values: `NO_FLEXIBILITY`, `4h`, `12h`, `24h`, `72h`.
   * `NO_FLEXIBILITY` means the run uses the default cost-optimized performance level without
   * additional cost-saving optimizations.
   */
  durationTarget?: string | undefined;
  /**
   * Path of the job parent folder in workspace file tree. If absent, the job doesn't have a parent folder.
   *
   * Example: /Workspace/Projects/my_project
   */
  parentPath?: string | undefined;
  /**
   * List of triggers attached to this job. A run starts when any active trigger evaluates to true. Cannot be set in
   * the same request as the legacy `schedule`, `trigger`, or `continuous` fields.
   */
  triggers?: TriggerConfiguration[] | undefined;
  /**
   * Named environment-variable entries that tasks can reference by key from
   * `TaskSettings.environment_variables_key`. Each entry's `spec` holds inline
   * `variables` and optional `.env` `files`. Maximum 10 entries per job. A task
   * can reference at most one entry from this list.
   */
  environmentVariables?: JobEnvironmentVariables[] | undefined;
  /** An optional maximum number of times to retry an unsuccessful run. A run is considered to be unsuccessful if it completes with the `FAILED` result_state or `INTERNAL_ERROR` `life_cycle_state`. The value `-1` means to retry indefinitely and the value `0` means to never retry. */
  maxRetries?: number | undefined;
  /** An optional minimal interval in milliseconds between the start of the failed run and the subsequent retry run. The default behavior is that unsuccessful runs are immediately retried. */
  minRetryIntervalMillis?: number | undefined;
  /**
   * An optional policy to specify whether to retry a job when it times out. The default behavior
   * is to not retry on timeout.
   */
  retryOnTimeout?: boolean | undefined;
  /** An option to disable auto optimization in serverless */
  disableAutoOptimization?: boolean | undefined;
}

/** The source of the job specification in the remote repository when the job is source controlled. */
export interface JobSource {
  /** Path of the job YAML file that contains the job specification. */
  jobConfigPath?: string | undefined;
  importFromGitReference?:
    | {
        $case: 'importFromGitBranch';
        /** Name of the branch which the job is imported from. */
        importFromGitBranch: string;
      }
    | undefined;
  /**
   * Dirty state indicates the job is not fully synced with the job specification in the remote repository.
   *
   * Possible values are:
   * * `NOT_SYNCED`: The job is not yet synced with the remote job specification. Import the remote job specification from UI to make the job fully synced.
   * * `DISCONNECTED`: The job is temporary disconnected from the remote job specification and is allowed for live edit. Import the remote job specification again from UI to make the job fully synced.
   */
  dirtyState?: JobSource_DirtyState | undefined;
}

export interface JobsHealthRule {
  /**
   * Specifies the health metric that is being evaluated for a particular health rule.
   *
   * * `RUN_DURATION_SECONDS`: Expected total time for a run in seconds.
   * * `STREAMING_BACKLOG_BYTES`: An estimate of the maximum bytes of data waiting to be consumed across all streams. This metric is in Public Preview.
   * * `STREAMING_BACKLOG_RECORDS`: An estimate of the maximum offset lag across all streams. This metric is in Public Preview.
   * * `STREAMING_BACKLOG_SECONDS`: An estimate of the maximum consumer delay across all streams. This metric is in Public Preview.
   * * `STREAMING_BACKLOG_FILES`: An estimate of the maximum number of outstanding files across all streams. This metric is in Public Preview.
   */
  metric?: JobsHealthMetric | undefined;
  /** Specifies the operator used to compare the health metric value with the specified threshold. */
  op?: JobsHealthOperator | undefined;
  /** Specifies the threshold value that the health metric should obey to satisfy the health rule. */
  value?: bigint | undefined;
}

/** An optional set of health rules that can be defined for this job. */
export interface JobsHealthRules {
  /** The health rules to evaluate for each run. */
  rules?: JobsHealthRule[] | undefined;
}

/** A library to install on a cluster. Exactly one of the library-type fields must be set. */
export interface Library {
  lib?:
    | {
        $case: 'jar';
        /**
         * URI of the JAR library to install. Supported URIs include Workspace paths, Unity Catalog Volumes paths, and S3 URIs.
         * For example: `{ "jar": "/Workspace/path/to/library.jar" }`, `{ "jar" : "/Volumes/path/to/library.jar" }` or
         * `{ "jar": "s3://my-bucket/library.jar" }`.
         * If S3 is used, please make sure the cluster has read access on the library. You may need to
         * launch the cluster with an IAM role to access the S3 URI.
         */
        jar: string;
      }
    | {
        $case: 'egg';
        /**
         * Deprecated: Installing Python egg files is not supported in Databricks Runtime 14.0 and above.
         * Use a wheel (`whl`) or a PyPI package (`pypi`) instead. The value is the URI of the egg file
         * to install.
         */
        egg: string;
      }
    | {
        $case: 'pypi';
        /**
         * Specification of a PyPI library to be installed. For example:
         * `{ "package": "simplejson" }`
         */
        pypi: PythonPyPiLibrary;
      }
    | {
        $case: 'maven';
        /**
         * Specification of a maven library to be installed. For example:
         * `{ "coordinates": "org.jsoup:jsoup:1.7.2" }`
         */
        maven: MavenLibrary;
      }
    | {
        $case: 'cran';
        /** Specification of a CRAN library to be installed. */
        cran: RCranLibrary;
      }
    | {
        $case: 'whl';
        /**
         * URI of the wheel library to install. Supported URIs include Workspace paths, Unity Catalog Volumes paths, and S3 URIs.
         * For example: `{ "whl": "/Workspace/path/to/library.whl" }`, `{ "whl" : "/Volumes/path/to/library.whl" }` or
         * `{ "whl": "s3://my-bucket/library.whl" }`.
         * If S3 is used, please make sure the cluster has read access on the library. You may need to
         * launch the cluster with an IAM role to access the S3 URI.
         */
        whl: string;
      }
    | {
        $case: 'requirements';
        /**
         * URI of the requirements.txt file to install. Only Workspace paths and Unity Catalog Volumes paths are supported.
         * For example: `{ "requirements": "/Workspace/path/to/requirements.txt" }` or `{ "requirements" : "/Volumes/path/to/requirements.txt" }`.
         * Installing a requirements file requires Databricks Runtime 15.0 or above.
         */
        requirements: string;
      }
    | undefined;
}

export interface ListJobComplianceForPolicy {
  /** Canonical unique identifier for the cluster policy. */
  policyId?: string | undefined;
  /**
   * A page token that can be used to navigate to the next page or previous page as
   * returned by `next_page_token` or `prev_page_token`.
   */
  pageToken?: string | undefined;
  /**
   * Use this field to specify the maximum number of results to be returned by the server.
   * The server may further constrain the maximum number of results returned in a
   * single page.
   */
  pageSize?: number | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ListJobComplianceForPolicy_JobCompliance {
  /** Canonical unique identifier for a job. */
  jobId?: bigint | undefined;
  /** Whether this job is in compliance with the latest version of its policy. */
  isCompliant?: boolean | undefined;
  /**
   * An object containing key-value mappings representing the first 200 policy
   * validation errors.
   * The keys indicate the path where the policy validation error is occurring.
   * An identifier for the job cluster is prepended to the path.
   * The values indicate an error message describing the policy validation error.
   */
  violations?: Record<string, string> | undefined;
}

export interface ListJobComplianceResponse {
  /** A list of jobs and their policy compliance statuses. */
  jobs?: ListJobComplianceForPolicy_JobCompliance[] | undefined;
  /**
   * This field represents the pagination token to retrieve the next page of results.
   * If this field is not in the response, it means no further results for the request.
   */
  nextPageToken?: string | undefined;
  /**
   * This field represents the pagination token to retrieve the previous page of results.
   * If this field is not in the response, it means no further results for the request.
   */
  prevPageToken?: string | undefined;
}

/** Lists all jobs. */
export interface ListJobsRequest {
  /**
   * The offset of the first job to return, relative to the most recently created job.
   * Deprecated since June 2023. Use `page_token` to iterate through the pages instead.
   */
  offset?: number | undefined;
  /** The number of jobs to return. This value must be greater than 0 and less or equal to 100. The default value is 20. */
  limit?: number | undefined;
  /**
   * Whether to include task and cluster details in the response. Note that only the first 100 elements will be shown.
   * Use :method:jobs/get to paginate through all tasks and clusters.
   */
  expandTasks?: boolean | undefined;
  /** A filter on the list based on the exact (case insensitive) job name. */
  name?: string | undefined;
  /** Use `next_page_token` or `prev_page_token` returned from the previous request to list the next or previous page of jobs respectively. */
  pageToken?: string | undefined;
}

/** List of jobs was retrieved successfully. */
export interface ListJobsResponse {
  /** The list of jobs. Only included in the response if there are jobs to list. */
  jobs?: BaseJob[] | undefined;
  /** If true, additional jobs matching the provided filter are available for listing. */
  hasMore?: boolean | undefined;
  /** A token that can be used to list the next page of jobs (if applicable). */
  nextPageToken?: string | undefined;
  /** A token that can be used to list the previous page of jobs (if applicable). */
  prevPageToken?: string | undefined;
}

/** Lists runs from most recently started to least. */
export interface ListRunsRequest {
  /** The job for which to list runs. If omitted, the Jobs service lists runs from all jobs. */
  jobId?: bigint | undefined;
  stateConstraint?:
    | {
        $case: 'activeOnly';
        /**
         * If active_only is `true`, only active runs are included in the results; otherwise,
         * lists both active and completed runs. An active run is a run in the `QUEUED`, `PENDING`,
         * `RUNNING`, or `TERMINATING`. This field cannot be `true` when completed_only is `true`.
         */
        activeOnly: boolean;
      }
    | {
        $case: 'completedOnly';
        /**
         * If completed_only is `true`, only completed runs are included in the results;
         * otherwise, lists both active and completed runs. This field cannot be `true` when
         * active_only is `true`.
         */
        completedOnly: boolean;
      }
    | undefined;
  /**
   * The offset of the first run to return, relative to the most recent run.
   * Deprecated since June 2023. Use `page_token` to iterate through the pages instead.
   */
  offset?: number | undefined;
  /**
   * The number of runs to return. This value must be greater than 0 and at most 25.
   * The default value is 20. If a request specifies a limit of 0, the service instead
   * uses the maximum limit.
   */
  limit?: number | undefined;
  /** The type of runs to return. For a description of run types, see :method:jobs/getRun. */
  runType?: RunType | undefined;
  /**
   * Whether to include task and cluster details in the response. Note that only the first 100 elements will be shown.
   * Use :method:jobs/getrun to paginate through all tasks and clusters.
   */
  expandTasks?: boolean | undefined;
  /**
   * Show runs that started _at or after_ this value. The value must be a UTC timestamp
   * in milliseconds. Can be combined with _start_time_to_ to filter by a time range.
   */
  startTimeFrom?: bigint | undefined;
  /**
   * Show runs that started _at or before_ this value. The value must be a UTC timestamp
   * in milliseconds. Can be combined with _start_time_from_ to filter by a time range.
   */
  startTimeTo?: bigint | undefined;
  /** Use `next_page_token` or `prev_page_token` returned from the previous request to list the next or previous page of runs respectively. */
  pageToken?: string | undefined;
}

/** List of runs was retrieved successfully. */
export interface ListRunsResponse {
  /** A list of runs, from most recently started to least. Only included in the response if there are runs to list. */
  runs?: BaseRun[] | undefined;
  /** If true, additional runs matching the provided filter are available for listing. */
  hasMore?: boolean | undefined;
  /** A token that can be used to list the next page of runs (if applicable). */
  nextPageToken?: string | undefined;
  /** A token that can be used to list the previous page of runs (if applicable). */
  prevPageToken?: string | undefined;
}

export interface LocalFileInfo {
  /** local file destination, e.g. `file:/my/local/file.sh` */
  destination?: string | undefined;
}

export interface LogAnalyticsInfo {
  /** ID of the Azure Log Analytics workspace that the Log Analytics agent on the cluster's nodes reports to. */
  logAnalyticsWorkspaceId?: string | undefined;
  /** Primary key of the Azure Log Analytics workspace. The agent uses it to authenticate when reporting to the workspace. */
  logAnalyticsPrimaryKey?: string | undefined;
}

/**
 * A recurring weekly time window during which platform-initiated maintenance is
 * allowed to run for a continuous job.
 */
export interface MaintenanceWindow {
  /**
   * An integer between 0 and 23 denoting the start hour for the maintenance window in the 24-hour day.
   * Platform-initiated maintenance is triggered only within a one-hour window starting at this hour.
   * This field is required.
   */
  startHour?: number | undefined;
  /** The day of week on which maintenance is allowed to happen. This field is required. */
  dayOfWeek?: DayOfWeek | undefined;
  /** A Java timezone ID. The maintenance window is resolved with respect to this timezone. See [Java TimeZone](https://docs.oracle.com/javase/7/docs/api/java/util/TimeZone.html) for details. This field is required. */
  timezoneId?: string | undefined;
}

export interface MavenLibrary {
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

export interface ModelTriggerConfiguration {
  /**
   * Name of the securable to monitor ("mycatalog.myschema.mymodel" in the case of model-level triggers,
   * "mycatalog.myschema" in the case of schema-level triggers) or empty in the case of metastore-level triggers.
   */
  securableName?: string | undefined;
  /** Aliases of the model versions to monitor. Can only be used in conjunction with condition MODEL_ALIAS_SET. */
  aliases?: string[] | undefined;
  /** The condition based on which to trigger a job run. */
  condition?: ModelTriggerConfiguration_ModelTriggerCondition | undefined;
  /**
   * If set, the trigger starts a run only after the specified amount of time has passed since
   * the last time the trigger fired. The minimum allowed value is 60 seconds.
   */
  minTimeBetweenTriggersSeconds?: number | undefined;
  /**
   * If set, the trigger starts a run only after no model updates have occurred for the specified time
   * and can be used to wait for a series of model updates before triggering a run. The
   * minimum allowed value is 60 seconds.
   */
  waitAfterLastChangeSeconds?: number | undefined;
}

/**
 * Runtime state for a model trigger. Currently empty because model triggers do not
 * expose any trigger-specific runtime state.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ModelTriggerState {}

/** Configuration for flexible node types, allowing fallback to alternate node types during cluster launch and upscale. */
export interface NodeTypeFlexibility {
  /** A list of node type IDs to use as fallbacks when the primary node type is unavailable. */
  alternateNodeTypeIds?: string[] | undefined;
  /**
   * The AWS Context ID for EC2 Fleet.
   * When set (non-empty), the value is passed to AWS CreateFleet API to create the EC2 Fleet.
   */
  awsContextId?: string | undefined;
}

export interface NotebookTask {
  /**
   * The path of the notebook to be run in the <Databricks> workspace or remote repository.
   * For notebooks stored in the <Databricks> workspace, the path must be absolute and begin with a slash.
   * For notebooks stored in a remote repository, the path must be relative. This field is required.
   */
  notebookPath?: string | undefined;
  /**
   * Base parameters to be used for each run of this job. If the run is initiated by a call to :method:jobs/run
   * Now with parameters specified, the two parameters maps are merged. If the same key is specified in
   * `base_parameters` and in `run-now`, the value from `run-now` is used.
   * Use [Task parameter variables](/jobs.html#parameter-variables) to set parameters containing information about job runs.
   *
   * If the notebook takes a parameter that is not specified in the job’s `base_parameters` or the `run-now` override parameters,
   * the default value from the notebook is used.
   *
   * Retrieve these parameters in a notebook using [dbutils.widgets.get](/dev-tools/databricks-utils.html#dbutils-widgets).
   *
   * The JSON representation of this field cannot exceed 1MB.
   */
  baseParameters?: Record<string, string> | undefined;
  /**
   * Optional location type of the notebook. When set to `WORKSPACE`, the notebook will be retrieved from the local <Databricks> workspace. When set to `GIT`, the notebook will be retrieved from a Git repository
   * defined in `git_source`. If the value is empty, the task will use `GIT` if `git_source` is defined and `WORKSPACE` otherwise.
   * * `WORKSPACE`: Notebook is located in <Databricks> workspace.
   * * `GIT`: Notebook is located in cloud Git provider.
   */
  source?: Source | undefined;
  /**
   * Optional `warehouse_id` to run the notebook on a SQL warehouse. Classic SQL warehouses are NOT supported, please use serverless or pro SQL warehouses.
   *
   * Note that SQL warehouses only support SQL cells; if the notebook contains non-SQL cells, the run will fail.
   */
  warehouseId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface NotebookTask_NotebookOutput {
  /**
   * The value passed to [dbutils.notebook.exit()](/notebooks/notebook-workflows.html#notebook-workflows-exit).
   * <Databricks> restricts this API to return the first 5 MB of the value. For a larger result, your job can store the results in a cloud storage service.
   * This field is absent if `dbutils.notebook.exit()` was never called.
   */
  result?: string | undefined;
  /** Whether or not the result was truncated. */
  truncated?: boolean | undefined;
}

export interface NotificationSettings {
  /** If true, do not send notifications to recipients specified in `on_failure` if the run is skipped. */
  noAlertForSkippedRuns?: boolean | undefined;
  /** If true, do not send notifications to recipients specified in `on_failure` if the run is canceled. */
  noAlertForCanceledRuns?: boolean | undefined;
  /** If true, do not send notifications to recipients specified in `on_start` for the retried runs and do not send notifications to recipients specified in `on_failure` until the last retry of the run. */
  alertOnLastAttempt?: boolean | undefined;
}

/** Stores the catalog name, schema name, and the output schema expiration time for the clean room run. */
export interface OutputSchemaInfo {
  catalogName?: string | undefined;
  schemaName?: string | undefined;
  /** The expiration time for the output schema as a Unix timestamp in milliseconds. */
  expirationTime?: bigint | undefined;
}

/**
 * Per-trigger runtime state for the multi-trigger surface. Mirrors `TriggerConfiguration`'s
 * trigger-type variants 1:1; each entry sets exactly one variant matching the corresponding
 * trigger's type. Variants with no runtime state today (`schedule`, `model`) are emitted as
 * empty messages.
 */
export interface PerTriggerState {
  /**
   * (-- Next ID: 10. --)
   * Runtime-state variant for the corresponding trigger; exactly one field is set,
   * matching the trigger's type in `TriggerConfiguration`.
   */
  triggerType?:
    | {
        $case: 'periodic';
        /** State of the periodic trigger. */
        periodic: PeriodicTriggerState;
      }
    | {
        $case: 'schedule';
        /** State of the cron schedule trigger. */
        schedule: ScheduleTriggerState;
      }
    | {
        $case: 'continuous';
        /** State of the continuous trigger. */
        continuous: ContinuousTriggerState;
      }
    | {
        $case: 'fileArrival';
        /** State of the file arrival trigger. */
        fileArrival: FileArrivalTriggerState;
      }
    | {
        $case: 'tableUpdate';
        /** State of the table update trigger. */
        tableUpdate: TableTriggerState;
      }
    | {
        $case: 'model';
        /** State of the model trigger. */
        model: ModelTriggerState;
      }
    | {
        $case: 'jobCompletion';
        /** State of the job completion trigger. */
        jobCompletion: JobCompletionTriggerState;
      }
    | undefined;
  /** State for SQL condition evaluation, can coexist with other trigger states. */
  sqlCondition?: SqlConditionState | undefined;
  /** Whether this trigger is paused or not. Mirrors the configured pause_status. */
  pauseStatus?: SchedulePauseStatus | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface PerformanceTarget {}

export interface PeriodicTriggerConfiguration {
  /** The interval at which the trigger should run. */
  interval?: number | undefined;
  /** The unit of time for the interval. */
  unit?: PeriodicTriggerConfiguration_TimeUnit | undefined;
}

export interface PeriodicTriggerState {
  /** The time of the next scheduled run, in epoch milliseconds. Only set while the trigger is not paused. */
  nextRunTime?: bigint | undefined;
}

export interface PipelineParameters {
  /** If true, triggers a full refresh on the spark declarative pipeline. */
  fullRefresh?: boolean | undefined;
  /** A list of tables to update without fullRefresh. */
  refreshSelection?: string[] | undefined;
  /** A list of tables to update with fullRefresh. */
  fullRefreshSelection?: string[] | undefined;
  /** A list of streaming flows to reset checkpoints without clearing data. */
  resetCheckpointSelection?: string[] | undefined;
  /**
   * Flow names to selectively refresh. These are unioned with other selective refresh
   * options (refresh_selection, full_refresh_selection) to determine the final set of flows to refresh.
   */
  refreshFlowSelection?: string[] | undefined;
}

export interface PipelineTask {
  /** The full name of the pipeline task to execute. */
  pipelineId?: string | undefined;
  /**
   * Key/value-map of parameters passed to the pipeline execution.
   * Limited to 10k characters in total.
   */
  pipelineTaskParameters?: Record<string, string> | undefined;
  /** If true, triggers a full refresh on the spark declarative pipeline. */
  fullRefresh?: boolean | undefined;
  /** A list of tables to update without fullRefresh. */
  refreshSelection?: string[] | undefined;
  /** A list of tables to update with fullRefresh. */
  fullRefreshSelection?: string[] | undefined;
  /** A list of streaming flows to reset checkpoints without clearing data. */
  resetCheckpointSelection?: string[] | undefined;
  /**
   * Flow names to selectively refresh. These are unioned with other selective refresh
   * options (refresh_selection, full_refresh_selection) to determine the final set of flows to refresh.
   */
  refreshFlowSelection?: string[] | undefined;
}

export interface PowerBiModel {
  /** The name of the Power BI workspace of the model */
  workspaceName?: string | undefined;
  /** The name of the Power BI model */
  modelName?: string | undefined;
  /** The default storage mode of the Power BI model */
  storageMode?: StorageMode | undefined;
  /** How the published Power BI model authenticates to <Databricks> */
  authenticationMethod?: AuthenticationMethod | undefined;
  /** Whether to overwrite existing Power BI models */
  overwriteExisting?: boolean | undefined;
}

export interface PowerBiTable {
  /** The table name in <Databricks> */
  name?: string | undefined;
  /** The catalog name in <Databricks> */
  catalog?: string | undefined;
  /** The schema name in <Databricks> */
  schema?: string | undefined;
  /** The Power BI storage mode of the table */
  storageMode?: StorageMode | undefined;
  /**
   * The datetime column used for incremental refresh partitioning on this table.
   * e.g., "order_date", "updated_at"
   * Only applicable when the task has incremental_refresh_config set and
   * this table uses IMPORT storage mode.
   */
  incrementalRefreshDatetimeColumn?: string | undefined;
  /**
   * The column used for Power BI's "detect data changes" polling expression
   * on this table. When the task's IncrementalRefreshConfig.detect_data_changes
   * is true, Power BI evaluates MAX(this_column) per partition and skips
   * partitions whose value hasn't changed since the previous refresh.
   * Falls back to incremental_refresh_datetime_column when unset, which is
   * fine for the common case where the partition column is also a good
   * change-detection signal. Set this explicitly when you want to partition
   * on one column (e.g., event_date) but detect changes on another (e.g.,
   * last_modified_at).
   */
  detectDataChangesColumn?: string | undefined;
}

export interface PowerBiTask {
  /** The tables to publish to the semantic model, or, for a data refresh, the tables to refresh. */
  tables?: PowerBiTable[] | undefined;
  /** The SQL warehouse ID to use as the Power BI data source */
  warehouseId?: string | undefined;
  /** The semantic model to update */
  powerBiModel?: PowerBiModel | undefined;
  /** The resource name of the UC connection to authenticate from <Databricks> to Power BI */
  connectionResourceName?: string | undefined;
  /** Whether the model should be refreshed after the update */
  refreshAfterUpdate?: boolean | undefined;
  /**
   * Incremental refresh policy applied to all IMPORT mode tables in the model.
   * Windows and mode are shared; partition columns are set per-table on PowerBiTable.
   */
  incrementalRefreshConfig?: IncrementalRefreshConfig | undefined;
}

export interface PythonOperatorTask {
  /** An ordered list of task parameters. */
  parameters?: PythonOperatorTask_Parameter[] | undefined;
  /**
   * Fully qualified name of the main class or function.
   * For example, `my_project.my_function` or `my_project.MyOperator`.
   */
  main?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PythonOperatorTask_Parameter {
  name?: string | undefined;
  value?: string | undefined;
}

export interface PythonPyPiLibrary {
  /**
   * The name of the PyPI package to install. An optional exact version specification is also
   * supported. Examples: "simplejson" and "simplejson==3.8.0".
   */
  package?: string | undefined;
  /**
   * The repository where the package can be found. If not specified, the default pip index is
   * used.
   */
  repo?: string | undefined;
}

export interface PythonWheelTask {
  /** Name of the package to execute */
  packageName?: string | undefined;
  /** Named entry point to use, if it does not exist in the metadata of the package it executes the function from the package directly using `$packageName.$entryPoint()` */
  entryPoint?: string | undefined;
  /** Command-line parameters passed to Python wheel task. Leave it empty if `named_parameters` is not null. */
  parameters?: string[] | undefined;
  /** Command-line parameters passed to Python wheel task in the form of `["--name=task", "--data=dbfs:/path/to/data.json"]`. Leave it empty if `parameters` is not null. */
  namedParameters?: Record<string, string> | undefined;
}

/** A three-level Unity Catalog name (catalog.schema.table); any level may be unset. */
export interface QualifiedName {
  /** Unity Catalog catalog. */
  catalog?: string | undefined;
  /** Unity Catalog schema, within the catalog. */
  schema?: string | undefined;
  /** Table, within the catalog and schema. */
  table?: string | undefined;
}

export interface QueueDetails {
  code?: QueueDetailsCode_Code | undefined;
  /**
   * A descriptive message with the queuing details. This field is unstructured, and its exact format is subject
   * to change.
   */
  message?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface QueueDetailsCode {}

export interface QueueSettings {
  /** If true, enable queueing for the job. This is a required field. */
  enabled?: boolean | undefined;
}

export interface RCranLibrary {
  /** The name of the CRAN package to install. */
  package?: string | undefined;
  /** The repository where the package can be found. If not specified, the default CRAN repo is used. */
  repo?: string | undefined;
}

export interface Repair {
  /** The repair history item type. Indicates whether a run is the original run or a repair run. */
  type?: RepairType | undefined;
  /** The start time of this repair history item in epoch milliseconds (milliseconds since 1/1/1970 UTC). */
  startTime?: bigint | undefined;
  /** The end time of this repair history item in epoch milliseconds (milliseconds since 1/1/1970 UTC). */
  endTime?: bigint | undefined;
  /** Deprecated. Please use the `status` field instead. */
  state?: RunState | undefined;
  /** The ID of the repair. Only returned for the items that represent a repair in `repair_history`. */
  id?: bigint | undefined;
  /** The run IDs of the task runs that ran as part of this repair history item. */
  taskRunIds?: bigint[] | undefined;
  /** The status of the run at the end of this repair history item, or its current status for the latest item. Use this field instead of the deprecated `state` field. */
  status?: RunStatus | undefined;
  /**
   * The actual performance target used by the serverless run during execution. This can differ from the client-set performance target on the request depending on whether the performance mode is supported by the job type.
   *
   * * `PERFORMANCE_OPTIMIZED`: Prioritizes fast compute startup and execution times.
   * * `STANDARD`: Starts in a few minutes with standard execution times.
   * * `COST_OPTIMIZED`: Prioritizes the lowest cost. Startup and execution times are longer and can vary.
   */
  effectivePerformanceTarget?: PerformanceTarget_PerformanceTarget | undefined;
}

export interface RepairRunRequest {
  /** The job run ID of the run to repair. The run must be running or terminated; on a running run, only finished tasks can be repaired. */
  runId?: bigint | undefined;
  /** The ID of the latest repair. This parameter is not required when repairing a run for the first time, but must be provided on subsequent requests to repair the same run. */
  latestRepairId?: bigint | undefined;
  /** The task keys of the task runs to repair. */
  rerunTasks?: string[] | undefined;
  /** Job-level parameters used in the run, for example `"param": "overriding_val"`. */
  jobParameters?: Record<string, string> | undefined;
  /** If true, repair all failed tasks. Only one of `rerun_tasks` or `rerun_all_failed_tasks` can be used. */
  rerunAllFailedTasks?: boolean | undefined;
  /** If true, repair all tasks that depend on the tasks in `rerun_tasks`, even if they were previously successful. Can be also used in combination with `rerun_all_failed_tasks`. */
  rerunDependentTasks?: boolean | undefined;
  /**
   * The performance mode on a serverless job. The performance target determines the level of compute performance or cost-efficiency for the run. This field overrides the performance target defined on the job level.
   *
   * * `PERFORMANCE_OPTIMIZED`: Prioritizes fast compute startup and execution times.
   * * `STANDARD`: Starts in a few minutes with standard execution times.
   * * `COST_OPTIMIZED`: Prioritizes the lowest cost. Startup and execution times are longer and can vary.
   */
  performanceTarget?: PerformanceTarget_PerformanceTarget | undefined;
  /**
   * The window the run aims to finish within, in hours, for a Cost-optimized serverless run.
   * Must be one of the supported values: `NO_FLEXIBILITY`, `4h`, `12h`, `24h`, `72h`.
   * `NO_FLEXIBILITY` means the run uses the default cost-optimized performance level without
   * additional cost-saving optimizations.
   */
  durationTarget?: string | undefined;
  /** Controls whether the pipeline should perform a full refresh */
  pipelineParams?: PipelineParameters | undefined;
  /**
   * A list of parameters for jobs with Spark JAR tasks, for example `"jar_params": ["john doe", "35"]`.
   * The parameters are used to invoke the main function of the main class specified in the Spark JAR task.
   * If not specified upon `run-now`, it defaults to an empty list.
   * jar_params cannot be specified in conjunction with notebook_params.
   * The JSON representation of this field (for example `{"jar_params":["john doe","35"]}`) cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  jarParams?: string[] | undefined;
  /**
   * A map from keys to values for jobs with notebook task, for example `"notebook_params": {"name": "john doe", "age": "35"}`.
   * The map is passed to the notebook and is accessible through the [dbutils.widgets.get](/dev-tools/databricks-utils.html) function.
   *
   * If not specified upon `run-now`, the triggered run uses the job’s base parameters.
   *
   * notebook_params cannot be specified in conjunction with jar_params.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * The JSON representation of this field (for example `{"notebook_params":{"name":"john doe","age":"35"}}`) cannot exceed 10,000 bytes.
   */
  notebookParams?: Record<string, string> | undefined;
  /**
   * A list of parameters for jobs with Python tasks, for example `"python_params": ["john doe", "35"]`.
   * The parameters are passed to Python file as command-line parameters. If specified upon `run-now`, it would overwrite
   * the parameters specified in job setting. The JSON representation of this field (for example `{"python_params":["john doe","35"]}`)
   * cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * Important
   *
   * These parameters accept only Latin characters (ASCII character set). Using non-ASCII characters returns an error.
   * Examples of invalid, non-ASCII characters are Chinese, Japanese kanjis, and emojis.
   */
  pythonParams?: string[] | undefined;
  /**
   * A list of parameters for jobs with spark submit task, for example `"spark_submit_params": ["--class", "org.apache.spark.examples.SparkPi"]`.
   * The parameters are passed to spark-submit script as command-line parameters. If specified upon `run-now`, it would overwrite the
   * parameters specified in job setting. The JSON representation of this field (for example `{"python_params":["john doe","35"]}`)
   * cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * Important
   *
   * These parameters accept only Latin characters (ASCII character set). Using non-ASCII characters returns an error.
   * Examples of invalid, non-ASCII characters are Chinese, Japanese kanjis, and emojis.
   */
  sparkSubmitParams?: string[] | undefined;
  pythonNamedParams?: Record<string, string> | undefined;
  /**
   * A map from keys to values for jobs with SQL task, for example `"sql_params": {"name": "john doe", "age": "35"}`. The SQL alert task does not support custom parameters.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  sqlParams?: Record<string, string> | undefined;
  /**
   * An array of commands to execute for jobs with the dbt task, for example `"dbt_commands": ["dbt deps", "dbt seed", "dbt deps", "dbt seed", "dbt run"]`
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  dbtCommands?: string[] | undefined;
}

/** Run repair was initiated. */
export interface RepairRunResponse {
  /** The ID of the repair. Must be provided in subsequent repairs using the `latest_repair_id` field to ensure sequential repairs. */
  repairId?: bigint | undefined;
}

export interface ResetJobRequest {
  /** The canonical identifier of the job to reset. This field is required. */
  jobId?: bigint | undefined;
  /**
   * The new settings of the job. These settings completely replace the old settings.
   *
   * Changes to the field `JobBaseSettings.timeout_seconds` are applied to active runs. Changes to other fields are applied to future runs only.
   */
  newSettings?: JobSettings | undefined;
}

/** Job was overwritten successfully. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ResetJobResponse {}

export interface ResolvedValues {
  resolved?:
    | {
        $case: 'notebookTask';
        /** Resolved parameters of a notebook task. */
        notebookTask: ResolvedValues_NotebookTaskResolvedValues;
      }
    | {
        $case: 'sparkJarTask';
        /** Resolved parameters of a JAR task. */
        sparkJarTask: ResolvedValues_SparkJarTaskResolvedValues;
      }
    | {
        $case: 'sparkPythonTask';
        /** Resolved parameters of a Python script task. */
        sparkPythonTask: ResolvedValues_SparkPythonTaskResolvedValues;
      }
    | {
        $case: 'sparkSubmitTask';
        /** Resolved parameters of a spark-submit task. */
        sparkSubmitTask: ResolvedValues_SparkSubmitTaskResolvedValues;
      }
    | {
        $case: 'pythonWheelTask';
        /** Resolved parameters of a Python wheel task. */
        pythonWheelTask: ResolvedValues_PythonWheelTaskResolvedValues;
      }
    | {
        $case: 'dbtTask';
        /** Resolved commands of a dbt task. */
        dbtTask: ResolvedValues_DbtTaskResolvedValues;
      }
    | {
        $case: 'sqlTask';
        /** Resolved parameters of a SQL task. */
        sqlTask: ResolvedValues_SqlTaskResolvedValues;
      }
    | {
        $case: 'runJobTask';
        /** Resolved parameters of a Run Job task. */
        runJobTask: ResolvedValues_RunJobTaskResolvedValues;
      }
    | {
        $case: 'conditionTask';
        /** Resolved operands of a condition task. */
        conditionTask: ResolvedValues_ConditionTaskResolvedValues;
      }
    | {
        $case: 'simulationTask';
        simulationTask: ResolvedValues_SimulationTaskResolvedValues;
      }
    | {
        $case: 'pipelineTask';
        /** Resolved parameters of a pipeline task. */
        pipelineTask: ResolvedValues_PipelineTaskResolvedValues;
      }
    | {
        $case: 'aiRuntimeTask';
        /**
         * Resolved values for an AI Runtime task — env_vars with
         * `{{tasks.<key>.values.<name>}}` references substituted to concrete
         * values before submission to the training service.
         */
        aiRuntimeTask: ResolvedValues_AiRuntimeTaskResolvedValues;
      }
    | {
        $case: 'aiFunctionTask';
        /**
         * Resolved values for an AI Function task: the Delta table input with
         * upstream-task references replaced by concrete values before the run.
         */
        aiFunctionTask: ResolvedValues_AiFunctionTaskResolvedValues;
      }
    | undefined;
}

/** Resolved values for an AI Function task's Delta table input. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ResolvedValues_AiFunctionTaskResolvedValues {
  /**
   * The Delta table source with any upstream-task references (such as
   * `{{tasks.<task_key>.values.output_table_name}}`) in the table name replaced by concrete
   * values before the run.
   */
  deltaTable?: DeltaTableSource | undefined;
}

/**
 * Resolved values for an AiRuntimeTask after dynamic-value substitution, so
 * Jobs can expand `{{tasks.<key>.values.<name>}}` references before
 * submission.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-empty-object-type -- Proto-style nested message name.
export interface ResolvedValues_AiRuntimeTaskResolvedValues {}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ResolvedValues_ConditionTaskResolvedValues {
  /** The left operand of the condition with dynamic value references replaced by their concrete values. */
  left?: string | undefined;
  /** The right operand of the condition with dynamic value references replaced by their concrete values. */
  right?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ResolvedValues_DbtTaskResolvedValues {
  /** The dbt commands with dynamic value references replaced by their concrete values. */
  commands?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ResolvedValues_NotebookTaskResolvedValues {
  /** The notebook parameters with dynamic value references replaced by their concrete values. */
  baseParameters?: Record<string, string> | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ResolvedValues_PipelineTaskResolvedValues {
  /**
   * Key/value-map of parameters passed to the pipeline execution.
   * Limited to 10k characters in total.
   */
  pipelineTaskParameters?: Record<string, string> | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ResolvedValues_PythonWheelTaskResolvedValues {
  /** The positional parameters with dynamic value references replaced by their concrete values. */
  parameters?: string[] | undefined;
  /** The named parameters with dynamic value references replaced by their concrete values. */
  namedParameters?: Record<string, string> | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ResolvedValues_RunJobTaskResolvedValues {
  parameters?: Record<string, string> | undefined;
  /** The job-level parameters passed to the triggered job with dynamic value references replaced by their concrete values. */
  jobParameters?: Record<string, string> | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ResolvedValues_SimulationTaskResolvedValues {
  parameters?: Record<string, string> | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ResolvedValues_SparkJarTaskResolvedValues {
  /** The parameters passed to the main class with dynamic value references replaced by their concrete values. */
  parameters?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-empty-object-type -- Proto-style nested message name.
export interface ResolvedValues_SparkPythonTaskResolvedValues {}

// eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-empty-object-type -- Proto-style nested message name.
export interface ResolvedValues_SparkSubmitTaskResolvedValues {}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ResolvedValues_SqlTaskResolvedValues {
  /** The query parameters with dynamic value references replaced by their concrete values. */
  parameters?: Record<string, string> | undefined;
}

export interface Run {
  /** The canonical identifier of the job that contains this run. */
  jobId?: bigint | undefined;
  /** The canonical identifier of the run. This ID is unique across all runs of all jobs. */
  runId?: bigint | undefined;
  /** The creator user name. This field won’t be included in the response if the user has already been deleted. */
  creatorUserName?: string | undefined;
  /** A unique identifier for this job run. This is set to the same value as `run_id`. */
  numberInJob?: bigint | undefined;
  /** If this run is a retry of a prior run attempt, this field contains the run_id of the original attempt; otherwise, it is the same as the run_id. */
  originalAttemptRunId?: bigint | undefined;
  /** Deprecated. Please use the `status` field instead. */
  state?: RunState | undefined;
  /** The cron schedule that triggered this run if it was triggered by the periodic scheduler. */
  schedule?: CronSchedule | undefined;
  /** A snapshot of the job’s cluster specification when this run was created. */
  clusterSpec?: ClusterSpec | undefined;
  /** The cluster used for this run. If the run is specified to use a new cluster, this field is set once the Jobs service has requested a cluster for the run. For serverless runs, cluster and Spark context identifiers are not returned; `cluster_instance` may be absent or empty. */
  clusterInstance?: ClusterInstance | undefined;
  /** Job-level parameters used in the run. Each entry carries the parameter's name, its default, and the value used in this run. */
  jobParameters?: Run_JobLevelParameters[] | undefined;
  /** The parameters used for this run. */
  overridingParameters?: RunParameters | undefined;
  trigger?: TriggerType | undefined;
  /** Additional details about the trigger that fired the run. The fields that are populated depend on the value of `trigger`. */
  triggerInfo?: RunTriggerInfo | undefined;
  /** An optional name for the run. The maximum length is 4096 bytes in UTF-8 encoding. */
  runName?: string | undefined;
  /** The URL to the detail page of the run. */
  runPageUrl?: string | undefined;
  runType?: RunType | undefined;
  /**
   * The list of tasks performed by the run. Each task has its own `run_id` which you can use to call `JobsGetOutput` to retrieve the run results.
   * If more than 100 tasks are available, you can paginate through them using :method:jobs/getrun. Use the `next_page_token` field at the object root to determine if more results are available.
   */
  tasks?: RunTask[] | undefined;
  /** Description of the run */
  description?: string | undefined;
  /** The sequence number of this run attempt for a triggered job run. The initial attempt of a run has an attempt_number of 0. If the initial run attempt fails, and the job has a retry policy (`max_retries` > 0), subsequent runs are created with an `original_attempt_run_id` of the original attempt’s ID and an incrementing `attempt_number`. Runs are retried only until they succeed, and the maximum `attempt_number` is the same as the `max_retries` value for the job. */
  attemptNumber?: number | undefined;
  /**
   * A list of job cluster specifications that can be shared and reused by tasks of this job. Libraries cannot be declared in a shared job cluster. You must declare dependent libraries in task settings.
   * If more than 100 job clusters are available, you can paginate through them using :method:jobs/getrun.
   */
  jobClusters?: JobCluster[] | undefined;
  /**
   * An optional specification for a remote Git repository containing the source code used by tasks. Version-controlled source code is supported by notebook, dbt, Python script, and SQL File tasks.
   *
   * If `git_source` is set, these tasks retrieve the file from the remote repository by default. However, this behavior can be overridden by setting `source` to `WORKSPACE` on the task.
   *
   * Note: dbt and SQL File tasks support only version-controlled sources. If dbt or SQL File tasks are used, `git_source` must be defined on the job.
   */
  gitSource?: GitSource | undefined;
  /** The repair history of the run. */
  repairHistory?: Repair[] | undefined;
  /** The current status of the run. Use this field instead of the deprecated `state` field. */
  status?: RunStatus | undefined;
  /**
   * ID of the job run that this run belongs to.
   * For legacy and single-task job runs the field is populated with the job run ID.
   * For task runs, the field is populated with the ID of the job run that the task run belongs to.
   */
  jobRunId?: bigint | undefined;
  /**
   * Indicates if the run has more array properties (`tasks`, `job_clusters`) that are not shown. They can be accessed via :method:jobs/getrun endpoint.
   * It is only relevant for API 2.2 :method:jobs/listruns requests with `expand_tasks=true`.
   */
  hasMore?: boolean | undefined;
  /**
   * The actual performance target used by the serverless run during execution. This can differ from the client-set performance target on the request depending on whether the performance mode is supported by the job type.
   *
   * * `PERFORMANCE_OPTIMIZED`: Prioritizes fast compute startup and execution times.
   * * `STANDARD`: Starts in a few minutes with standard execution times.
   * * `COST_OPTIMIZED`: Prioritizes the lowest cost. Startup and execution times are longer and can vary.
   */
  effectivePerformanceTarget?: PerformanceTarget_PerformanceTarget | undefined;
  /**
   * The window the run aims to finish within, in hours, for a Cost-optimized serverless run.
   * Must be one of the supported values: `NO_FLEXIBILITY`, `4h`, `12h`, `24h`, `72h`.
   * `NO_FLEXIBILITY` means the run uses the default cost-optimized performance level without
   * additional cost-saving optimizations.
   */
  durationTarget?: string | undefined;
  /** The id of the usage policy used by this run for cost attribution purposes. */
  effectiveUsagePolicyId?: string | undefined;
  /**
   * Snapshot of `JobSettings.environment_variables` as it was at run
   * launch — the full list of named environment-variable entries the job
   * defined. To find which entry a given task ran with, look at
   * `RunTaskSettings.environment_variables_key`.
   */
  environmentVariables?: JobEnvironmentVariables[] | undefined;
  /**
   * ID of the deployment that produced the job when this run was created. Used to look up
   * deployment metadata from the Deployment Metadata service. Only set for job runs of jobs
   * with a `BUNDLE` deployment.
   */
  deploymentId?: string | undefined;
  /**
   * ID of the deployment version that produced the job when this run was created. Identifies
   * a specific snapshot of the deployment in the Deployment Metadata service. Only set for
   * job runs of jobs with a `BUNDLE` deployment.
   */
  versionId?: string | undefined;
  /** The time at which this run was started in epoch milliseconds (milliseconds since 1/1/1970 UTC). This may not be the time when the job task starts executing, for example, if the job is scheduled to run on a new cluster, this is the time the cluster creation call is issued. */
  startTime?: bigint | undefined;
  /** The time in milliseconds it took to set up the cluster. For runs that run on new clusters this is the cluster creation time, for runs that run on existing clusters this time should be very short. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the `cleanup_duration`. The `setup_duration` field is set to 0 for multitask job runs. The total duration of a multitask job run is the value of the `run_duration` field. */
  setupDuration?: bigint | undefined;
  /** The time in milliseconds it took to execute the commands in the JAR or notebook until they  completed, failed, timed out, were cancelled, or encountered an unexpected error. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the  `cleanup_duration`. The `execution_duration` field is set to 0 for multitask job runs. The total  duration of a multitask job run is the value of the `run_duration` field. */
  executionDuration?: bigint | undefined;
  /** The time in milliseconds it took to terminate the cluster and clean up any associated artifacts. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the `cleanup_duration`. The `cleanup_duration` field is set to 0 for multitask job runs. The total duration of a multitask job run is the value of the `run_duration` field. */
  cleanupDuration?: bigint | undefined;
  /** The time at which this run ended in epoch milliseconds (milliseconds since 1/1/1970 UTC). This field is set to 0 if the job is still running. */
  endTime?: bigint | undefined;
  /** The time in milliseconds it took the job run and all of its repairs to finish. */
  runDuration?: bigint | undefined;
  /** The time in milliseconds that the run has spent in the queue. */
  queueDuration?: bigint | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Run_JobLevelParameters {
  /** The name of the parameter */
  name?: string | undefined;
  /** The optional default value of the parameter */
  default?: string | undefined;
  /** The value used in the run */
  value?: string | undefined;
}

export interface RunJobTask {
  /** ID of the job to trigger. */
  jobId?: bigint | undefined;
  /** Job-level parameters used to trigger the job. */
  jobParameters?: Record<string, string> | undefined;
  /** Controls whether the pipeline should perform a full refresh */
  pipelineParams?: PipelineParameters | undefined;
  /**
   * A list of parameters for jobs with Spark JAR tasks, for example `"jar_params": ["john doe", "35"]`.
   * The parameters are used to invoke the main function of the main class specified in the Spark JAR task.
   * If not specified upon `run-now`, it defaults to an empty list.
   * jar_params cannot be specified in conjunction with notebook_params.
   * The JSON representation of this field (for example `{"jar_params":["john doe","35"]}`) cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  jarParams?: string[] | undefined;
  /**
   * A map from keys to values for jobs with notebook task, for example `"notebook_params": {"name": "john doe", "age": "35"}`.
   * The map is passed to the notebook and is accessible through the [dbutils.widgets.get](/dev-tools/databricks-utils.html) function.
   *
   * If not specified upon `run-now`, the triggered run uses the job’s base parameters.
   *
   * notebook_params cannot be specified in conjunction with jar_params.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * The JSON representation of this field (for example `{"notebook_params":{"name":"john doe","age":"35"}}`) cannot exceed 10,000 bytes.
   */
  notebookParams?: Record<string, string> | undefined;
  /**
   * A list of parameters for jobs with Python tasks, for example `"python_params": ["john doe", "35"]`.
   * The parameters are passed to Python file as command-line parameters. If specified upon `run-now`, it would overwrite
   * the parameters specified in job setting. The JSON representation of this field (for example `{"python_params":["john doe","35"]}`)
   * cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * Important
   *
   * These parameters accept only Latin characters (ASCII character set). Using non-ASCII characters returns an error.
   * Examples of invalid, non-ASCII characters are Chinese, Japanese kanjis, and emojis.
   */
  pythonParams?: string[] | undefined;
  /**
   * A list of parameters for jobs with spark submit task, for example `"spark_submit_params": ["--class", "org.apache.spark.examples.SparkPi"]`.
   * The parameters are passed to spark-submit script as command-line parameters. If specified upon `run-now`, it would overwrite the
   * parameters specified in job setting. The JSON representation of this field (for example `{"python_params":["john doe","35"]}`)
   * cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * Important
   *
   * These parameters accept only Latin characters (ASCII character set). Using non-ASCII characters returns an error.
   * Examples of invalid, non-ASCII characters are Chinese, Japanese kanjis, and emojis.
   */
  sparkSubmitParams?: string[] | undefined;
  pythonNamedParams?: Record<string, string> | undefined;
  /**
   * A map from keys to values for jobs with SQL task, for example `"sql_params": {"name": "john doe", "age": "35"}`. The SQL alert task does not support custom parameters.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  sqlParams?: Record<string, string> | undefined;
  /**
   * An array of commands to execute for jobs with the dbt task, for example `"dbt_commands": ["dbt deps", "dbt seed", "dbt deps", "dbt seed", "dbt run"]`
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  dbtCommands?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface RunJobTask_RunJobTaskOutput {
  /** The run id of the triggered job run */
  runId?: bigint | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RunLifeCycleState {}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RunLifecycleStateV2 {}

export interface RunNowRequest {
  /** The ID of the job to be executed */
  jobId?: bigint | undefined;
  /** Job-level parameters used in the run, for example `"param": "overriding_val"`. */
  jobParameters?: Record<string, string> | undefined;
  /**
   * An optional token to guarantee the idempotency of job run requests. If a run with the provided token already exists,
   * the request does not create a new run but returns the ID of the existing run instead. If a run with the provided token is deleted,
   * an error is returned.
   *
   * If you specify the idempotency token, upon failure you can retry until the request succeeds. <Databricks> guarantees that exactly one run
   * is launched with that idempotency token.
   *
   * This token must have at most 64 characters.
   */
  idempotencyToken?: string | undefined;
  /** The queue settings of the run. */
  queue?: QueueSettings | undefined;
  /**
   * A list of task keys to run inside of the job. If this field is not provided, all tasks in the job will be run.
   *
   * Prefix a task key with `+` to also run its upstream tasks, or suffix it with `+` to also run its downstream tasks.
   * For example, `+my_task` runs `my_task` and everything upstream of it, `my_task+` runs `my_task` and everything
   * downstream of it, and `+my_task+` runs both. A task key with no `+` runs only that task.
   */
  only?: string[] | undefined;
  /**
   * The performance mode on a serverless job. The performance target determines the level of compute performance or cost-efficiency for the run. This field overrides the performance target defined on the job level.
   *
   * * `PERFORMANCE_OPTIMIZED`: Prioritizes fast compute startup and execution times.
   * * `STANDARD`: Starts in a few minutes with standard execution times.
   * * `COST_OPTIMIZED`: Prioritizes the lowest cost. Startup and execution times are longer and can vary.
   */
  performanceTarget?: PerformanceTarget_PerformanceTarget | undefined;
  /**
   * The window the run aims to finish within, in hours, for a Cost-optimized serverless run.
   * Must be one of the supported values: `NO_FLEXIBILITY`, `4h`, `12h`, `24h`, `72h`.
   * `NO_FLEXIBILITY` means the run uses the default cost-optimized performance level without
   * additional cost-saving optimizations.
   */
  durationTarget?: string | undefined;
  /** Controls whether the pipeline should perform a full refresh */
  pipelineParams?: PipelineParameters | undefined;
  /**
   * A list of parameters for jobs with Spark JAR tasks, for example `"jar_params": ["john doe", "35"]`.
   * The parameters are used to invoke the main function of the main class specified in the Spark JAR task.
   * If not specified upon `run-now`, it defaults to an empty list.
   * jar_params cannot be specified in conjunction with notebook_params.
   * The JSON representation of this field (for example `{"jar_params":["john doe","35"]}`) cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  jarParams?: string[] | undefined;
  /**
   * A map from keys to values for jobs with notebook task, for example `"notebook_params": {"name": "john doe", "age": "35"}`.
   * The map is passed to the notebook and is accessible through the [dbutils.widgets.get](/dev-tools/databricks-utils.html) function.
   *
   * If not specified upon `run-now`, the triggered run uses the job’s base parameters.
   *
   * notebook_params cannot be specified in conjunction with jar_params.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * The JSON representation of this field (for example `{"notebook_params":{"name":"john doe","age":"35"}}`) cannot exceed 10,000 bytes.
   */
  notebookParams?: Record<string, string> | undefined;
  /**
   * A list of parameters for jobs with Python tasks, for example `"python_params": ["john doe", "35"]`.
   * The parameters are passed to Python file as command-line parameters. If specified upon `run-now`, it would overwrite
   * the parameters specified in job setting. The JSON representation of this field (for example `{"python_params":["john doe","35"]}`)
   * cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * Important
   *
   * These parameters accept only Latin characters (ASCII character set). Using non-ASCII characters returns an error.
   * Examples of invalid, non-ASCII characters are Chinese, Japanese kanjis, and emojis.
   */
  pythonParams?: string[] | undefined;
  /**
   * A list of parameters for jobs with spark submit task, for example `"spark_submit_params": ["--class", "org.apache.spark.examples.SparkPi"]`.
   * The parameters are passed to spark-submit script as command-line parameters. If specified upon `run-now`, it would overwrite the
   * parameters specified in job setting. The JSON representation of this field (for example `{"python_params":["john doe","35"]}`)
   * cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * Important
   *
   * These parameters accept only Latin characters (ASCII character set). Using non-ASCII characters returns an error.
   * Examples of invalid, non-ASCII characters are Chinese, Japanese kanjis, and emojis.
   */
  sparkSubmitParams?: string[] | undefined;
  pythonNamedParams?: Record<string, string> | undefined;
  /**
   * A map from keys to values for jobs with SQL task, for example `"sql_params": {"name": "john doe", "age": "35"}`. The SQL alert task does not support custom parameters.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  sqlParams?: Record<string, string> | undefined;
  /**
   * An array of commands to execute for jobs with the dbt task, for example `"dbt_commands": ["dbt deps", "dbt seed", "dbt deps", "dbt seed", "dbt run"]`
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  dbtCommands?: string[] | undefined;
}

/** Run was started successfully. */
export interface RunNowResponse {
  /** The globally unique ID of the newly triggered run. */
  runId?: bigint | undefined;
  /** A unique identifier for this job run. This is set to the same value as `run_id`. */
  numberInJob?: bigint | undefined;
}

export interface RunParameters {
  /** Controls whether the pipeline should perform a full refresh */
  pipelineParams?: PipelineParameters | undefined;
  /**
   * A list of parameters for jobs with Spark JAR tasks, for example `"jar_params": ["john doe", "35"]`.
   * The parameters are used to invoke the main function of the main class specified in the Spark JAR task.
   * If not specified upon `run-now`, it defaults to an empty list.
   * jar_params cannot be specified in conjunction with notebook_params.
   * The JSON representation of this field (for example `{"jar_params":["john doe","35"]}`) cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  jarParams?: string[] | undefined;
  /**
   * A map from keys to values for jobs with notebook task, for example `"notebook_params": {"name": "john doe", "age": "35"}`.
   * The map is passed to the notebook and is accessible through the [dbutils.widgets.get](/dev-tools/databricks-utils.html) function.
   *
   * If not specified upon `run-now`, the triggered run uses the job’s base parameters.
   *
   * notebook_params cannot be specified in conjunction with jar_params.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * The JSON representation of this field (for example `{"notebook_params":{"name":"john doe","age":"35"}}`) cannot exceed 10,000 bytes.
   */
  notebookParams?: Record<string, string> | undefined;
  /**
   * A list of parameters for jobs with Python tasks, for example `"python_params": ["john doe", "35"]`.
   * The parameters are passed to Python file as command-line parameters. If specified upon `run-now`, it would overwrite
   * the parameters specified in job setting. The JSON representation of this field (for example `{"python_params":["john doe","35"]}`)
   * cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * Important
   *
   * These parameters accept only Latin characters (ASCII character set). Using non-ASCII characters returns an error.
   * Examples of invalid, non-ASCII characters are Chinese, Japanese kanjis, and emojis.
   */
  pythonParams?: string[] | undefined;
  /**
   * A list of parameters for jobs with spark submit task, for example `"spark_submit_params": ["--class", "org.apache.spark.examples.SparkPi"]`.
   * The parameters are passed to spark-submit script as command-line parameters. If specified upon `run-now`, it would overwrite the
   * parameters specified in job setting. The JSON representation of this field (for example `{"python_params":["john doe","35"]}`)
   * cannot exceed 10,000 bytes.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   *
   * Important
   *
   * These parameters accept only Latin characters (ASCII character set). Using non-ASCII characters returns an error.
   * Examples of invalid, non-ASCII characters are Chinese, Japanese kanjis, and emojis.
   */
  sparkSubmitParams?: string[] | undefined;
  pythonNamedParams?: Record<string, string> | undefined;
  /**
   * A map from keys to values for jobs with SQL task, for example `"sql_params": {"name": "john doe", "age": "35"}`. The SQL alert task does not support custom parameters.
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  sqlParams?: Record<string, string> | undefined;
  /**
   * An array of commands to execute for jobs with the dbt task, for example `"dbt_commands": ["dbt deps", "dbt seed", "dbt deps", "dbt seed", "dbt run"]`
   *
   * ⚠ **Deprecation note** Use [job parameters](/jobs/job-parameters.html#job-parameter-pushdown) to pass information down to tasks.
   */
  dbtCommands?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RunResultState {}

/** The current state of the run. */
export interface RunState {
  /** A value indicating the run's current lifecycle state. This field is always available in the response. Note: Additional states might be introduced in future releases. */
  lifeCycleState?: RunLifeCycleState_RunLifeCycleState | undefined;
  /** A value indicating the run's result. This field is only available for terminal lifecycle states. Note: Additional states might be introduced in future releases. */
  resultState?: RunResultState_RunResultState | undefined;
  /** A descriptive message for the current state. This field is unstructured, and its exact format is subject to change. */
  stateMessage?: string | undefined;
  /** A value indicating whether a run was canceled manually by a user or by the scheduler because the run timed out. */
  userCancelledOrTimedout?: boolean | undefined;
  /** The reason indicating why the run was queued. */
  queueReason?: string | undefined;
}

/** The current status of the run */
export interface RunStatus {
  state?: RunLifecycleStateV2_State | undefined;
  /** If the run is in a TERMINATING or TERMINATED state, details about the reason for terminating the run. */
  terminationDetails?: TerminationDetails | undefined;
  /** If the run was queued, details about the reason for queuing the run. */
  queueDetails?: QueueDetails | undefined;
}

/** Used when outputting a child run, in GetRun or ListRuns. */
export interface RunTask {
  /** The ID of the task run. */
  runId?: bigint | undefined;
  /** Deprecated. Please use the `status` field instead. */
  state?: RunState | undefined;
  /** The URL to the detail page of the task run. */
  runPageUrl?: string | undefined;
  /** The cluster used for this run. If the run is specified to use a new cluster, this field is set once the Jobs service has requested a cluster for the run. For serverless runs, cluster and Spark context identifiers are not returned; `cluster_instance` may be absent or empty. */
  clusterInstance?: ClusterInstance | undefined;
  /** The sequence number of this run attempt for a triggered job run. The initial attempt of a run has an attempt_number of 0. If the initial run attempt fails, and the job has a retry policy (`max_retries` > 0), subsequent runs are created with an `original_attempt_run_id` of the original attempt’s ID and an incrementing `attempt_number`. Runs are retried only until they succeed, and the maximum `attempt_number` is the same as the `max_retries` value for the job. */
  attemptNumber?: number | undefined;
  /** An optional specification for a remote Git repository containing the source code used by tasks. Version-controlled source code is supported by notebook, dbt, Python script, and SQL File tasks.  If `git_source` is set, these tasks retrieve the file from the remote repository by default. However, this behavior can be overridden by setting `source` to `WORKSPACE` on the task.  Note: dbt and SQL File tasks support only version-controlled sources. If dbt or SQL File tasks are used, `git_source` must be defined on the job. */
  gitSource?: GitSource | undefined;
  /** Parameter values including resolved references */
  resolvedValues?: ResolvedValues | undefined;
  /** The current status of the task run. Use this field instead of the deprecated `state` field. */
  status?: RunStatus | undefined;
  /**
   * The actual performance target used by the serverless run during execution. This can differ from the client-set performance target on the request depending on whether the performance mode is supported by the job type.
   *
   * * `PERFORMANCE_OPTIMIZED`: Prioritizes fast compute startup and execution times.
   * * `STANDARD`: Starts in a few minutes with standard execution times.
   * * `COST_OPTIMIZED`: Prioritizes the lowest cost. Startup and execution times are longer and can vary.
   */
  effectivePerformanceTarget?: PerformanceTarget_PerformanceTarget | undefined;
  /**
   * A unique name for the task. This field is used to refer to this task from other tasks.
   * This field is required and must be unique within its parent job.
   * On Update or Reset, this field is used to reference the tasks to be updated or reset.
   */
  taskKey?: string | undefined;
  /** An optional description for this task. */
  description?: string | undefined;
  /**
   * An optional array of objects specifying the dependency graph of the task. All tasks specified in this field must complete successfully before executing this task.
   * The key is `task_key`, and the value is the name assigned to the dependent task.
   */
  dependsOn?: TaskDependency[] | undefined;
  /** An optional value indicating the condition that determines whether the task should be run once its dependencies have been completed. When omitted, defaults to `ALL_SUCCESS`. See :method:jobs/create for a list of possible values. */
  runIf?: TaskDependencyType | undefined;
  /** An optional timeout applied to each run of this job task. A value of `0` means no timeout. */
  timeoutSeconds?: number | undefined;
  /** An optional set of email addresses notified when the task run begins or completes. The default behavior is to not send any emails. */
  emailNotifications?: JobEmailNotifications | undefined;
  health?: JobsHealthRules | undefined;
  /** Optional notification settings that are used when sending notifications to each of the `email_notifications` and `webhook_notifications` for this task run. */
  notificationSettings?: NotificationSettings | undefined;
  /** A collection of system notification IDs to notify when the run begins or completes. The default behavior is to not send any system notifications. Task webhooks respect the task notification settings. */
  webhookNotifications?: WebhookNotifications | undefined;
  environmentRef?:
    | {
        $case: 'environmentKey';
        /** The key that references an environment spec in a job. This field is required for Python script, Python wheel and dbt tasks when using serverless compute or a compute resource that uses Environments mode. */
        environmentKey: string;
      }
    | undefined;
  /** An optional flag to disable the task. If set to true, the task will not run even if it is part of a job. */
  disabled?: boolean | undefined;
  /** Task level compute configuration. */
  compute?: Compute | undefined;
  /**
   * Reference to a `JobEnvironmentVariables` entry defined in
   * `RunSettings.environment_variables` for one-time runs or preserved in
   * `Run.environment_variables` for run snapshots. The selected entry's
   * variables are applied to this task at execution time. This field supports
   * serverless tasks using environment version 5 or later.
   */
  environmentVariablesKey?: string | undefined;
  /** DO NOT ADD ANY NEW FIELDS TO JobTask OUTSIDE OF THIS ONEOF as it will break the TaskRegistry */
  task?:
    | {
        $case: 'notebookTask';
        /** The task runs a notebook when the `notebook_task` field is present. */
        notebookTask: NotebookTask;
      }
    | {
        $case: 'sparkJarTask';
        /** The task runs a JAR when the `spark_jar_task` field is present. */
        sparkJarTask: SparkJarTask;
      }
    | {
        $case: 'sparkPythonTask';
        /** The task runs a Python file when the `spark_python_task` field is present. */
        sparkPythonTask: SparkPythonTask;
      }
    | {
        $case: 'sparkSubmitTask';
        /** (Legacy) The task runs the spark-submit script when the spark_submit_task field is present. Databricks recommends using the spark_jar_task instead; see [Spark Submit task for jobs](/jobs/spark-submit). */
        sparkSubmitTask: SparkSubmitTask;
      }
    | {
        $case: 'pipelineTask';
        /** The task triggers a pipeline update when the `pipeline_task` field is present. Only pipelines configured to use triggered more are supported. */
        pipelineTask: PipelineTask;
      }
    | {
        $case: 'pythonWheelTask';
        /** The task runs a Python wheel when the `python_wheel_task` field is present. */
        pythonWheelTask: PythonWheelTask;
      }
    | {
        $case: 'dbtTask';
        /** The task runs one or more dbt commands when the `dbt_task` field is present. The dbt task requires both Databricks SQL and the ability to use a serverless or a pro SQL warehouse. */
        dbtTask: DbtTask;
      }
    | {
        $case: 'sqlTask';
        /** The task runs a SQL query or file, or it refreshes a SQL alert or a legacy SQL dashboard when the `sql_task` field is present. */
        sqlTask: SqlTask;
      }
    | {
        $case: 'runJobTask';
        /** The task triggers another job when the `run_job_task` field is present. */
        runJobTask: RunJobTask;
      }
    | {
        $case: 'conditionTask';
        /**
         * The task evaluates a condition that can be used to control the execution of other tasks when the `condition_task` field is present.
         * The condition task does not require a cluster to execute and does not support retries or notifications.
         */
        conditionTask: ConditionTask;
      }
    | {
        $case: 'forEachTask';
        /** The task executes a nested task for every input provided when the `for_each_task` field is present. */
        forEachTask: ForEachTask;
      }
    | {
        $case: 'cleanRoomsNotebookTask';
        /**
         * The task runs a [clean rooms](/clean-rooms/index.html) notebook
         * when the `clean_rooms_notebook_task` field is present.
         */
        cleanRoomsNotebookTask: CleanRoomsNotebookTask;
      }
    | {$case: 'genAiComputeTask'; genAiComputeTask: GenAiComputeTask}
    | {
        $case: 'alertTask';
        /**
         * The task evaluates a <Databricks> alert and sends notifications to subscribers
         * when the `alert_task` field is present.
         */
        alertTask: AlertTask;
      }
    | {
        $case: 'powerBiTask';
        /** The task triggers a Power BI semantic model update when the `power_bi_task` field is present. */
        powerBiTask: PowerBiTask;
      }
    | {
        $case: 'dashboardTask';
        /** The task refreshes a dashboard and sends a snapshot to subscribers. */
        dashboardTask: DashboardTask;
      }
    | {
        $case: 'dbtCloudTask';
        /** Task type for dbt cloud, deprecated in favor of the new name dbt_platform_task */
        dbtCloudTask: DbtCloudTask;
      }
    | {
        $case: 'dbtPlatformTask';
        /** The task triggers a dbt platform job when the `dbt_platform_task` field is present. */
        dbtPlatformTask: DbtPlatformTask;
      }
    | {
        $case: 'pythonOperatorTask';
        /** The task runs a Python operator task. */
        pythonOperatorTask: PythonOperatorTask;
      }
    | {
        $case: 'aiRuntimeTask';
        /**
         * The task runs a multi-gpu compute workload on Databricks AI Runtime. Specify
         * the accelerator type and count, the command to run, and where the workload's
         * code and MLflow output are stored.
         */
        aiRuntimeTask: AiRuntimeTask;
      }
    | {
        $case: 'aiFunctionTask';
        /** Applies an AI function to a set of input documents or rows. */
        aiFunctionTask: AiFunctionTask;
      }
    | undefined;
  spec?:
    | {
        $case: 'existingClusterId';
        /**
         * If existing_cluster_id, the ID of an existing cluster that is used for all runs.
         * When running jobs or tasks on an existing cluster, you may need to manually restart
         * the cluster if it stops responding. We suggest running jobs and tasks on new clusters for
         * greater reliability
         */
        existingClusterId: string;
      }
    | {
        $case: 'newCluster';
        /** If new_cluster, a description of a new cluster that is created for each run. */
        newCluster: ClusterSpec_NewCluster;
      }
    | {
        $case: 'jobClusterKey';
        /** If job_cluster_key, this task is executed reusing the cluster specified in `job.settings.job_clusters`. */
        jobClusterKey: string;
      }
    | undefined;
  /**
   * An optional list of libraries to be installed on the cluster.
   * The default value is an empty list.
   */
  libraries?: Library[] | undefined;
  /** An optional maximum number of times to retry an unsuccessful run. A run is considered to be unsuccessful if it completes with the `FAILED` result_state or `INTERNAL_ERROR` `life_cycle_state`. The value `-1` means to retry indefinitely and the value `0` means to never retry. */
  maxRetries?: number | undefined;
  /** An optional minimal interval in milliseconds between the start of the failed run and the subsequent retry run. The default behavior is that unsuccessful runs are immediately retried. */
  minRetryIntervalMillis?: number | undefined;
  /**
   * An optional policy to specify whether to retry a job when it times out. The default behavior
   * is to not retry on timeout.
   */
  retryOnTimeout?: boolean | undefined;
  /** An option to disable auto optimization in serverless */
  disableAutoOptimization?: boolean | undefined;
  /** The time at which this run was started in epoch milliseconds (milliseconds since 1/1/1970 UTC). This may not be the time when the job task starts executing, for example, if the job is scheduled to run on a new cluster, this is the time the cluster creation call is issued. */
  startTime?: bigint | undefined;
  /** The time in milliseconds it took to set up the cluster. For runs that run on new clusters this is the cluster creation time, for runs that run on existing clusters this time should be very short. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the `cleanup_duration`. The `setup_duration` field is set to 0 for multitask job runs. The total duration of a multitask job run is the value of the `run_duration` field. */
  setupDuration?: bigint | undefined;
  /** The time in milliseconds it took to execute the commands in the JAR or notebook until they  completed, failed, timed out, were cancelled, or encountered an unexpected error. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the  `cleanup_duration`. The `execution_duration` field is set to 0 for multitask job runs. The total  duration of a multitask job run is the value of the `run_duration` field. */
  executionDuration?: bigint | undefined;
  /** The time in milliseconds it took to terminate the cluster and clean up any associated artifacts. The duration of a task run is the sum of the `setup_duration`, `execution_duration`, and the `cleanup_duration`. The `cleanup_duration` field is set to 0 for multitask job runs. The total duration of a multitask job run is the value of the `run_duration` field. */
  cleanupDuration?: bigint | undefined;
  /** The time at which this run ended in epoch milliseconds (milliseconds since 1/1/1970 UTC). This field is set to 0 if the job is still running. */
  endTime?: bigint | undefined;
  /** The time in milliseconds it took the job run and all of its repairs to finish. */
  runDuration?: bigint | undefined;
  /** The time in milliseconds that the run has spent in the queue. */
  queueDuration?: bigint | undefined;
}

export interface RunTaskSettings {
  /**
   * A unique name for the task. This field is used to refer to this task from other tasks.
   * This field is required and must be unique within its parent job.
   * On Update or Reset, this field is used to reference the tasks to be updated or reset.
   */
  taskKey?: string | undefined;
  /** An optional description for this task. */
  description?: string | undefined;
  /**
   * An optional array of objects specifying the dependency graph of the task. All tasks specified in this field must complete successfully before executing this task.
   * The key is `task_key`, and the value is the name assigned to the dependent task.
   */
  dependsOn?: TaskDependency[] | undefined;
  /** An optional value indicating the condition that determines whether the task should be run once its dependencies have been completed. When omitted, defaults to `ALL_SUCCESS`. See :method:jobs/create for a list of possible values. */
  runIf?: TaskDependencyType | undefined;
  /** An optional timeout applied to each run of this job task. A value of `0` means no timeout. */
  timeoutSeconds?: number | undefined;
  /** An optional set of email addresses notified when the task run begins or completes. The default behavior is to not send any emails. */
  emailNotifications?: JobEmailNotifications | undefined;
  health?: JobsHealthRules | undefined;
  /** Optional notification settings that are used when sending notifications to each of the `email_notifications` and `webhook_notifications` for this task run. */
  notificationSettings?: NotificationSettings | undefined;
  /** A collection of system notification IDs to notify when the run begins or completes. The default behavior is to not send any system notifications. Task webhooks respect the task notification settings. */
  webhookNotifications?: WebhookNotifications | undefined;
  environmentRef?:
    | {
        $case: 'environmentKey';
        /** The key that references an environment spec in a job. This field is required for Python script, Python wheel and dbt tasks when using serverless compute or a compute resource that uses Environments mode. */
        environmentKey: string;
      }
    | undefined;
  /** An optional flag to disable the task. If set to true, the task will not run even if it is part of a job. */
  disabled?: boolean | undefined;
  /** Task level compute configuration. */
  compute?: Compute | undefined;
  /**
   * Reference to a `JobEnvironmentVariables` entry defined in
   * `RunSettings.environment_variables` for one-time runs or preserved in
   * `Run.environment_variables` for run snapshots. The selected entry's
   * variables are applied to this task at execution time. This field supports
   * serverless tasks using environment version 5 or later.
   */
  environmentVariablesKey?: string | undefined;
  /** DO NOT ADD ANY NEW FIELDS TO JobTask OUTSIDE OF THIS ONEOF as it will break the TaskRegistry */
  task?:
    | {
        $case: 'notebookTask';
        /** The task runs a notebook when the `notebook_task` field is present. */
        notebookTask: NotebookTask;
      }
    | {
        $case: 'sparkJarTask';
        /** The task runs a JAR when the `spark_jar_task` field is present. */
        sparkJarTask: SparkJarTask;
      }
    | {
        $case: 'sparkPythonTask';
        /** The task runs a Python file when the `spark_python_task` field is present. */
        sparkPythonTask: SparkPythonTask;
      }
    | {
        $case: 'sparkSubmitTask';
        /** (Legacy) The task runs the spark-submit script when the spark_submit_task field is present. Databricks recommends using the spark_jar_task instead; see [Spark Submit task for jobs](/jobs/spark-submit). */
        sparkSubmitTask: SparkSubmitTask;
      }
    | {
        $case: 'pipelineTask';
        /** The task triggers a pipeline update when the `pipeline_task` field is present. Only pipelines configured to use triggered more are supported. */
        pipelineTask: PipelineTask;
      }
    | {
        $case: 'pythonWheelTask';
        /** The task runs a Python wheel when the `python_wheel_task` field is present. */
        pythonWheelTask: PythonWheelTask;
      }
    | {
        $case: 'dbtTask';
        /** The task runs one or more dbt commands when the `dbt_task` field is present. The dbt task requires both Databricks SQL and the ability to use a serverless or a pro SQL warehouse. */
        dbtTask: DbtTask;
      }
    | {
        $case: 'sqlTask';
        /** The task runs a SQL query or file, or it refreshes a SQL alert or a legacy SQL dashboard when the `sql_task` field is present. */
        sqlTask: SqlTask;
      }
    | {
        $case: 'runJobTask';
        /** The task triggers another job when the `run_job_task` field is present. */
        runJobTask: RunJobTask;
      }
    | {
        $case: 'conditionTask';
        /**
         * The task evaluates a condition that can be used to control the execution of other tasks when the `condition_task` field is present.
         * The condition task does not require a cluster to execute and does not support retries or notifications.
         */
        conditionTask: ConditionTask;
      }
    | {
        $case: 'forEachTask';
        /** The task executes a nested task for every input provided when the `for_each_task` field is present. */
        forEachTask: ForEachTask;
      }
    | {
        $case: 'cleanRoomsNotebookTask';
        /**
         * The task runs a [clean rooms](/clean-rooms/index.html) notebook
         * when the `clean_rooms_notebook_task` field is present.
         */
        cleanRoomsNotebookTask: CleanRoomsNotebookTask;
      }
    | {$case: 'genAiComputeTask'; genAiComputeTask: GenAiComputeTask}
    | {
        $case: 'alertTask';
        /**
         * The task evaluates a <Databricks> alert and sends notifications to subscribers
         * when the `alert_task` field is present.
         */
        alertTask: AlertTask;
      }
    | {
        $case: 'powerBiTask';
        /** The task triggers a Power BI semantic model update when the `power_bi_task` field is present. */
        powerBiTask: PowerBiTask;
      }
    | {
        $case: 'dashboardTask';
        /** The task refreshes a dashboard and sends a snapshot to subscribers. */
        dashboardTask: DashboardTask;
      }
    | {
        $case: 'dbtCloudTask';
        /** Task type for dbt cloud, deprecated in favor of the new name dbt_platform_task */
        dbtCloudTask: DbtCloudTask;
      }
    | {
        $case: 'dbtPlatformTask';
        /** The task triggers a dbt platform job when the `dbt_platform_task` field is present. */
        dbtPlatformTask: DbtPlatformTask;
      }
    | {
        $case: 'pythonOperatorTask';
        /** The task runs a Python operator task. */
        pythonOperatorTask: PythonOperatorTask;
      }
    | {
        $case: 'aiRuntimeTask';
        /**
         * The task runs a multi-gpu compute workload on Databricks AI Runtime. Specify
         * the accelerator type and count, the command to run, and where the workload's
         * code and MLflow output are stored.
         */
        aiRuntimeTask: AiRuntimeTask;
      }
    | {
        $case: 'aiFunctionTask';
        /** Applies an AI function to a set of input documents or rows. */
        aiFunctionTask: AiFunctionTask;
      }
    | undefined;
  spec?:
    | {
        $case: 'existingClusterId';
        /**
         * If existing_cluster_id, the ID of an existing cluster that is used for all runs.
         * When running jobs or tasks on an existing cluster, you may need to manually restart
         * the cluster if it stops responding. We suggest running jobs and tasks on new clusters for
         * greater reliability
         */
        existingClusterId: string;
      }
    | {
        $case: 'newCluster';
        /** If new_cluster, a description of a new cluster that is created for each run. */
        newCluster: ClusterSpec_NewCluster;
      }
    | {
        $case: 'jobClusterKey';
        /** If job_cluster_key, this task is executed reusing the cluster specified in `job.settings.job_clusters`. */
        jobClusterKey: string;
      }
    | undefined;
  /**
   * An optional list of libraries to be installed on the cluster.
   * The default value is an empty list.
   */
  libraries?: Library[] | undefined;
  /** An optional maximum number of times to retry an unsuccessful run. A run is considered to be unsuccessful if it completes with the `FAILED` result_state or `INTERNAL_ERROR` `life_cycle_state`. The value `-1` means to retry indefinitely and the value `0` means to never retry. */
  maxRetries?: number | undefined;
  /** An optional minimal interval in milliseconds between the start of the failed run and the subsequent retry run. The default behavior is that unsuccessful runs are immediately retried. */
  minRetryIntervalMillis?: number | undefined;
  /**
   * An optional policy to specify whether to retry a job when it times out. The default behavior
   * is to not retry on timeout.
   */
  retryOnTimeout?: boolean | undefined;
  /** An option to disable auto optimization in serverless */
  disableAutoOptimization?: boolean | undefined;
}

/** Additional details about what triggered the run */
export interface RunTriggerInfo {
  /** SQL condition evaluation details for this run */
  sqlCondition?: SqlConditionRunInfoDetails | undefined;
  /** Additional details for job runs triggered by a job completion trigger (trigger: "JOB_COMPLETION") */
  jobCompletion?: JobCompletionTriggerRunInfoDetails | undefined;
  /** The run id of the Run Job task run */
  runId?: bigint | undefined;
}

/** A storage location in Amazon S3 */
export interface S3StorageInfo {
  /**
   * S3 destination, e.g. `s3://my-bucket/some-prefix` Note that logs will be delivered using
   * cluster iam role, please make sure you set cluster iam role and the role has write access to the
   * destination. Please also note that you cannot use AWS keys to deliver logs.
   */
  destination?: string | undefined;
  /**
   * S3 region, e.g. `us-west-2`. Either region or endpoint needs to be set. If both are set,
   * endpoint will be used.
   */
  region?: string | undefined;
  /**
   * S3 endpoint, e.g. `https://s3-us-west-2.amazonaws.com`. Either region or endpoint needs to be set.
   * If both are set, endpoint will be used.
   */
  endpoint?: string | undefined;
  /** (Optional) Flag to enable server side encryption, `false` by default. */
  enableEncryption?: boolean | undefined;
  /**
   * (Optional) The encryption type, it could be `sse-s3` or `sse-kms`. It will be used only when
   * encryption is enabled and the default type is `sse-s3`.
   */
  encryptionType?: string | undefined;
  /** (Optional) Kms key which will be used if encryption is enabled and encryption type is set to `sse-kms`. */
  kmsKey?: string | undefined;
  /**
   * (Optional) Set canned access control list for the logs, e.g. `bucket-owner-full-control`.
   * If `canned_cal` is set, please make sure the cluster iam role has `s3:PutObjectAcl` permission on
   * the destination bucket and prefix. The full list of possible canned acl can be found at
   * http://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl.
   * Please also note that by default only the object owner gets full controls. If you are using cross account
   * role for writing data, you may want to set `bucket-owner-full-control` to make bucket owner able to
   * read the logs.
   */
  cannedAcl?: string | undefined;
}

/**
 * Runtime state for a schedule trigger. Currently empty because schedule triggers
 * do not expose any trigger-specific runtime state.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ScheduleTriggerState {}

export interface SparkJarTask {
  /**
   * Deprecated since 04/2016. For classic compute, provide a `jar` through the `libraries` field instead. For serverless compute, provide a `jar` though the `java_dependencies` field inside the `environments` list.
   *
   * See the examples of classic and serverless compute usage at the top of the page.
   */
  jarUri?: string | undefined;
  /**
   * The full name of the class containing the main method to be executed. This class must be contained in a JAR provided as a library.
   *
   * The code must use `SparkContext.getOrCreate` to obtain a Spark context; otherwise, runs of the job fail.
   */
  mainClassName?: string | undefined;
  /**
   * Parameters passed to the main method.
   *
   * Use [Task parameter variables](/jobs.html#parameter-variables) to set parameters containing information about job runs.
   */
  parameters?: string[] | undefined;
  /** Deprecated. A value of `false` is no longer supported. */
  runAsRepl?: boolean | undefined;
}

export interface SparkPythonTask {
  /** The Python file to be executed. Cloud file URIs (such as dbfs:/, s3:/, adls:/, gcs:/) and workspace paths are supported. For python files stored in the <Databricks> workspace, the path must be absolute and begin with `/`. For files stored in a remote repository, the path must be relative. This field is required. */
  pythonFile?: string | undefined;
  /**
   * Command line parameters passed to the Python file.
   *
   * Use [Task parameter variables](/jobs.html#parameter-variables) to set parameters containing information about job runs.
   */
  parameters?: string[] | undefined;
  /**
   * Optional location type of the Python file. When set to `WORKSPACE` or not specified, the file will be retrieved from the local
   * <Databricks> workspace or cloud location (if the `python_file` has a URI format). When set to `GIT`,
   * the Python file will be retrieved from a Git repository defined in `git_source`.
   *
   * * `WORKSPACE`: The Python file is located in a <Databricks> workspace or at a cloud filesystem URI.
   * * `GIT`: The Python file is located in a remote Git repository.
   */
  source?: Source | undefined;
}

export interface SparkSubmitTask {
  /**
   * Command-line parameters passed to spark submit.
   *
   * Use [Task parameter variables](/jobs.html#parameter-variables) to set parameters containing information about job runs.
   */
  parameters?: string[] | undefined;
}

export interface SparseCheckout {
  /** List of patterns to include for sparse checkout. Each pattern is the path of a directory relative to the repository root. */
  patterns?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface SqlAlertState {}

export interface SqlConditionConfiguration {
  /**
   * The ID of the SQL query to evaluate as the trigger condition.
   * Exactly one of `sql_query_id` or `file` must be set.
   */
  sqlQueryId?: string | undefined;
  /** The canonical identifier of the SQL warehouse to run the condition query against. */
  warehouseId?: string | undefined;
  /**
   * Determines how the SQL query result is interpreted to decide whether the condition fires.
   * Must be set to a recognized value when provided.
   * When unset on an existing serialized configuration, the server preserves the original
   * semantics by interpreting it as `QUERY_RETURNS_ROWS`. New configurations should set this
   * explicitly — explicit `SQL_CONDITION_TRIGGER_MODE_UNSPECIFIED` is rejected at validation.
   */
  triggerMode?: SqlConditionTriggerMode | undefined;
  /**
   * A SQL file to evaluate as the trigger condition. The file is read at every evaluation, as the
   * job's run-as identity, and must contain exactly one SQL statement.
   * Exactly one of `sql_query_id` or `file` must be set.
   */
  file?: SqlConditionFile | undefined;
}

/** A SQL file used as a trigger condition. */
export interface SqlConditionFile {
  /**
   * Absolute path of the SQL file in the workspace, for example
   * `/Workspace/Users/someone@example.com/conditions/orders_ready.sql`. The path must start with
   * `/Workspace/`.
   */
  path?: string | undefined;
  /**
   * Where the SQL file is stored. Only `WORKSPACE` is supported. When unset, `WORKSPACE` is used.
   *
   * * `WORKSPACE`: SQL file is located in the <Databricks> workspace.
   * * `GIT`: Not supported for SQL conditions.
   */
  source?: Source | undefined;
}

/** SQL condition evaluation details captured at the time the run was triggered */
export interface SqlConditionRunInfoDetails {
  /**
   * The SQL statement ID of the condition evaluation. Set for both the QUERY_RETURNS_ROWS
   * and RESULT_VALUE_CHANGES trigger modes.
   */
  conditionEvaluationSqlStatementId?: string | undefined;
  /**
   * Whether the last condition evaluation was satisfied. For QUERY_RETURNS_ROWS, the query
   * returned at least one row. For RESULT_VALUE_CHANGES, the result value changed.
   */
  conditionEvaluationSatisfied?: boolean | undefined;
  /**
   * The ID of the SQL session of the condition evaluation. Not set by current evaluations.
   * Use condition_evaluation_sql_statement_id instead.
   */
  conditionEvaluationSqlSessionId?: string | undefined;
}

export interface SqlConditionState {
  /**
   * The ID of the SQL statement executed for the latest condition evaluation.
   * Populated for both QUERY_RETURNS_ROWS and RESULT_VALUE_CHANGES.
   */
  latestConditionEvaluationSqlStatementId?: string | undefined;
  /**
   * Whether the last condition evaluation was satisfied. For QUERY_RETURNS_ROWS, the query
   * returned at least one row. For RESULT_VALUE_CHANGES, the result value changed.
   */
  latestConditionEvaluationSatisfied?: boolean | undefined;
  /**
   * The ID of the SQL session of the latest condition evaluation. Not set by current
   * evaluations. Use latest_condition_evaluation_sql_statement_id instead.
   */
  latestConditionEvaluationSqlSessionId?: string | undefined;
}

export interface SqlStatementQueryResult {
  /** The metadata for each column in the result set. */
  columns?: SqlStatementQueryResult_Column[] | undefined;
  /** The rows returned by the query. */
  rows?: SqlStatementQueryResult_Row[] | undefined;
  /** Whether the result set was truncated. */
  truncated?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SqlStatementQueryResult_Column {
  /** The name of the column. */
  name?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SqlStatementQueryResult_Row {
  /** The values in the row, ordered to match the columns. */
  values?: SqlStatementQueryResult_Row_RowValue[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SqlStatementQueryResult_Row_RowValue {
  /** The value rendered as a string. */
  stringValue?: string | undefined;
}

export interface SqlTask {
  /** Parameters to be used for each run of this job. The SQL alert task does not support custom parameters. */
  parameters?: Record<string, string> | undefined;
  sqlTaskType?:
    | {
        $case: 'query';
        /** If query, indicates that this job must execute a SQL query. */
        query: SqlTaskQuery;
      }
    | {
        $case: 'dashboard';
        /** If dashboard, indicates that this job must refresh a SQL dashboard. */
        dashboard: SqlTaskDashboard;
      }
    | {
        $case: 'alert';
        /** If alert, indicates that this job must refresh a SQL alert. */
        alert: SqlTaskAlert;
      }
    | {
        $case: 'file';
        /** If file, indicates that this job runs a SQL file in a remote Git repository. */
        file: SqlTaskFile;
      }
    | undefined;
  /** The canonical identifier of the SQL warehouse. Recommended to use with serverless or pro SQL warehouses. Classic SQL warehouses are only supported for SQL alert, dashboard and query tasks and are limited to scheduled single-task jobs. */
  warehouseId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SqlTask_SqlAlertOutput {
  /** The text of the SQL query. Can Run permission of the SQL query associated with the SQL alert is required to view this field. */
  queryText?: string | undefined;
  /** Information about SQL statements executed in the run. */
  sqlStatements?: SqlTask_SqlStatementOutput[] | undefined;
  /** The link to find the output results. */
  outputLink?: string | undefined;
  /** The canonical identifier of the SQL warehouse. */
  warehouseId?: string | undefined;
  alertState?: SqlAlertState_SqlAlertState | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SqlTask_SqlDashboardOutput {
  /** Widgets executed in the run. Only SQL query based widgets are listed. */
  widgets?: SqlTask_SqlDashboardWidgetOutput[] | undefined;
  /** The canonical identifier of the SQL warehouse. */
  warehouseId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SqlTask_SqlDashboardWidgetOutput {
  /** The canonical identifier of the SQL widget. */
  widgetId?: string | undefined;
  /** The title of the SQL widget. */
  widgetTitle?: string | undefined;
  /** The link to find the output results. */
  outputLink?: string | undefined;
  /** The execution status of the SQL widget. */
  status?: SqlTask_SqlTaskQueryStatus | undefined;
  /** The information about the error when execution fails. */
  error?: SqlTask_SqlOutputError | undefined;
  /** Time (in epoch milliseconds) when execution of the SQL widget starts. */
  startTime?: bigint | undefined;
  /** Time (in epoch milliseconds) when execution of the SQL widget ends. */
  endTime?: bigint | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SqlTask_SqlFileOutput {
  /** The text of the SQL query. */
  queryText?: string | undefined;
  /** Information about SQL statements executed in the run. */
  sqlStatements?: SqlTask_SqlStatementOutput[] | undefined;
  /** The result of the executed SQL statement, if available. */
  queryResult?: SqlStatementQueryResult | undefined;
  /** The canonical identifier of the SQL warehouse. */
  warehouseId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SqlTask_SqlOutput {
  sqlOutputType?:
    | {
        $case: 'queryOutput';
        /** The output of a SQL query task, if available. */
        queryOutput: SqlTask_SqlQueryOutput;
      }
    | {
        $case: 'dashboardOutput';
        /** The output of a SQL dashboard task, if available. */
        dashboardOutput: SqlTask_SqlDashboardOutput;
      }
    | {
        $case: 'alertOutput';
        /** The output of a SQL alert task, if available. */
        alertOutput: SqlTask_SqlAlertOutput;
      }
    | {
        $case: 'fileOutput';
        /** The output of a SQL file task, if available. */
        fileOutput: SqlTask_SqlFileOutput;
      }
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SqlTask_SqlOutputError {
  /** The error message when execution fails. */
  message?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SqlTask_SqlQueryOutput {
  /** The text of the SQL query. Can Run permission of the SQL query is required to view this field. */
  queryText?: string | undefined;
  endpointId?: string | undefined;
  /** Information about SQL statements executed in the run. */
  sqlStatements?: SqlTask_SqlStatementOutput[] | undefined;
  /** Deprecated. The link to find the output results, which are only accessible from the UI. */
  outputLink?: string | undefined;
  /** The canonical identifier of the SQL warehouse. */
  warehouseId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SqlTask_SqlStatementOutput {
  /** A key that can be used to look up query details. */
  lookupKey?: string | undefined;
}

export interface SqlTaskAlert {
  /** The canonical identifier of the SQL alert. */
  alertId?: string | undefined;
  /** If specified, alert notifications are sent to subscribers. */
  subscriptions?: SqlTaskSubscription[] | undefined;
  /** If true, the alert notifications are not sent to subscribers. */
  pauseSubscriptions?: boolean | undefined;
}

export interface SqlTaskDashboard {
  /** The canonical identifier of the SQL dashboard. */
  dashboardId?: string | undefined;
  /** If specified, dashboard snapshots are sent to subscriptions. */
  subscriptions?: SqlTaskSubscription[] | undefined;
  /** Subject of the email sent to subscribers of this task. */
  customSubject?: string | undefined;
  /** If true, the dashboard snapshot is not taken, and emails are not sent to subscribers. */
  pauseSubscriptions?: boolean | undefined;
}

export interface SqlTaskFile {
  /** Path of the SQL file. Must be relative if the source is a remote Git repository and absolute for workspace paths. */
  path?: string | undefined;
  /**
   * Optional location type of the SQL file. When set to `WORKSPACE`, the SQL file will be retrieved
   * from the local <Databricks> workspace. When set to `GIT`, the SQL file will be retrieved from a Git repository
   * defined in `git_source`. If the value is empty, the task will use `GIT` if `git_source` is defined and `WORKSPACE` otherwise.
   *
   * * `WORKSPACE`: SQL file is located in <Databricks> workspace.
   * * `GIT`: SQL file is located in cloud Git provider.
   */
  source?: Source | undefined;
}

export interface SqlTaskQuery {
  queryType?:
    | {
        $case: 'queryId';
        /** The canonical identifier of the SQL query. */
        queryId: string;
      }
    | undefined;
}

export interface SqlTaskSubscription {
  subscriptionType?:
    | {
        $case: 'userName';
        /** The user name to receive the subscription email. This parameter is mutually exclusive with destination_id. You cannot set both destination_id and user_name for subscription notifications. */
        userName: string;
      }
    | {
        $case: 'destinationId';
        /** The canonical identifier of the destination to receive email notification. This parameter is mutually exclusive with user_name. You cannot set both destination_id and user_name for subscription notifications. */
        destinationId: string;
      }
    | undefined;
}

export interface SubmitRunRequest {
  /** List of permissions to set on the job. */
  accessControlList?: AccessControlRequest[] | undefined;
  /** The queue settings of the one-time run. */
  queue?: QueueSettings | undefined;
  /** Specifies the user or service principal that the job runs as. If not specified, the job runs as the user who submits the request. */
  runAs?: JobRunAs | undefined;
  /** An optional name for the run. The default value is `Untitled`. */
  runName?: string | undefined;
  /** An optional timeout applied to each run of this job. A value of `0` means no timeout. */
  timeoutSeconds?: number | undefined;
  health?: JobsHealthRules | undefined;
  /**
   * An optional token that can be used to guarantee the idempotency of job run requests. If a run with the provided token already exists,
   * the request does not create a new run but returns the ID of the existing run instead. If a run with the provided token is deleted,
   * an error is returned.
   *
   * If you specify the idempotency token, upon failure you can retry until the request succeeds. <Databricks> guarantees that exactly
   * one run is launched with that idempotency token.
   *
   * This token must have at most 64 characters.
   */
  idempotencyToken?: string | undefined;
  tasks?: RunTaskSettings[] | undefined;
  /**
   * An optional specification for a remote Git repository containing the source code used by tasks. Version-controlled source code is supported by notebook, dbt, Python script, and SQL File tasks.
   *
   * If `git_source` is set, these tasks retrieve the file from the remote repository by default. However, this behavior can be overridden by setting `source` to `WORKSPACE` on the task.
   *
   * Note: dbt and SQL File tasks support only version-controlled sources. If dbt or SQL File tasks are used, `git_source` must be defined on the job.
   */
  gitSource?: GitSource | undefined;
  /** A collection of system notification IDs to notify when the run begins or completes. */
  webhookNotifications?: WebhookNotifications | undefined;
  /** An optional set of email addresses notified when the run begins or completes. */
  emailNotifications?: JobEmailNotifications | undefined;
  /** Optional notification settings that are used when sending notifications to each of the `email_notifications` and `webhook_notifications` for this run. */
  notificationSettings?: NotificationSettings | undefined;
  /** A list of task execution environment specifications that can be referenced by tasks of this run. */
  environments?: JobEnvironment[] | undefined;
  /**
   * The user specified id of the budget policy to use for this one-time run.
   * If not specified, the run will be not be attributed to any budget policy.
   */
  budgetPolicyId?: string | undefined;
  /**
   * The user specified id of the usage policy to use for this one-time run.
   * If not specified, a default usage policy may be applied when creating or modifying the job.
   */
  usagePolicyId?: string | undefined;
  /**
   * Named environment-variable entries that tasks of this one-time run can
   * reference by key from `RunTaskSettings.environment_variables_key`. Each
   * entry's `spec` holds inline `variables` and optional `.env` `files`.
   * Handled identically to `JobSettings.environment_variables`. Maximum 10 entries.
   * Entries are independent of one another — there is no cross-entry merging.
   */
  environmentVariables?: JobEnvironmentVariables[] | undefined;
  /**
   * The performance mode on a serverless one-time run. This field determines the level of compute performance or cost-efficiency for the run.
   * The performance target does not apply to tasks that run on Serverless GPU compute.
   *
   * * `PERFORMANCE_OPTIMIZED`: Prioritizes fast compute startup and execution times.
   * * `STANDARD`: Starts in a few minutes with standard execution times.
   * * `COST_OPTIMIZED`: Prioritizes the lowest cost. Startup and execution times are longer and can vary.
   */
  performanceTarget?: PerformanceTarget_PerformanceTarget | undefined;
  /**
   * The window the run aims to finish within, in hours, for a Cost-optimized serverless run.
   * Must be one of the supported values: `NO_FLEXIBILITY`, `4h`, `12h`, `24h`, `72h`.
   * `NO_FLEXIBILITY` means the run uses the default cost-optimized performance level without
   * additional cost-saving optimizations.
   */
  durationTarget?: string | undefined;
}

/** Run was created and started successfully. */
export interface SubmitRunResponse {
  /** The canonical identifier for the newly submitted run. */
  runId?: bigint | undefined;
}

export interface Subscription {
  /** The list of subscribers to send the snapshot of the dashboard to. */
  subscribers?: Subscription_Subscriber[] | undefined;
  /** When true, the subscription will not send emails. */
  paused?: boolean | undefined;
  /**
   * Optional: Allows users to specify a custom subject line on the email sent
   * to subscribers.
   */
  customSubject?: string | undefined;
  /**
   * Optional: The configuration for the files attached to the dashboard snapshot notification. It
   * controls the underlying data of dashboard widgets that is attached as data files and which
   * pages are included in the attached PDF. If not specified, the notification is sent with only
   * the default snapshot.
   */
  attachment?: Subscription_Attachment | undefined;
}

/**
 * The configuration for the files attached to the dashboard snapshot notification sent to
 * subscribers. `data_attachment` describes the underlying data of dashboard widgets attached
 * as data files, and `page_attachment` describes which dashboard pages are included in the
 * attached PDF.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Subscription_Attachment {
  /**
   * Optional: The configuration for the underlying data of dashboard widgets attached as tabular
   * data files. If not specified, no tabular data is attached.
   */
  dataAttachment?: Subscription_Attachment_DataAttachment | undefined;
  /**
   * Optional: The selection of dashboard pages included in the attached PDF. If not specified,
   * only the first page is included.
   */
  pageAttachment?: Subscription_Attachment_PageAttachment | undefined;
}

/**
 * The configuration for the tabular data files attached to the dashboard snapshot. `widgets`
 * lists the widgets whose data is exported and `file_format` is the output format; each
 * referenced widget's data is exported as a separate file.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Subscription_Attachment_DataAttachment {
  /** The widgets whose underlying data is exported. At least one widget must be referenced. */
  widgets?: Subscription_Attachment_DataAttachment_Widget[] | undefined;
  /** The file format of the exported tabular data files. */
  fileFormat?: Subscription_Attachment_DataAttachment_FileFormat | undefined;
  /**
   * When true, the dashboard's applied filter values are included alongside the tabular data as
   * an additional attached file.
   */
  includeAppliedFilters?: boolean | undefined;
}

/**
 * Identifies a dashboard widget whose data to attach. `page_id` and `widget_id` are
 * the URL identifiers from the dashboard's serialized definition returned by the Get dashboard
 * API (`serialized_dashboard`), and together they uniquely identify the widget.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Subscription_Attachment_DataAttachment_Widget {
  /**
   * The URL identifier of the page containing the widget. This is the value of the `name`
   * field of the corresponding entry under `pages` in the serialized dashboard definition.
   * Format: alphanumeric, hyphen, and underscore characters allowed, max length 63.
   */
  pageId?: string | undefined;
  /**
   * The URL identifier of the widget. This is the value of the `name` field of the
   * corresponding widget under that page's `layout` in the serialized dashboard definition.
   * Format: alphanumeric, hyphen, and underscore characters allowed, max length 63.
   */
  widgetId?: string | undefined;
}

/**
 * The selection of dashboard pages included in the attached PDF. `page_selection` chooses
 * between all pages, the first page only, or an explicit subset listed in `page_ids`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Subscription_Attachment_PageAttachment {
  /**
   * How the attached pages are selected. When set to `PAGE_SELECTION_SUBSET`, the pages to
   * include are listed in `page_ids`.
   */
  pageSelection?:
    | Subscription_Attachment_PageAttachment_PageSelection
    | undefined;
  /**
   * The identifiers of the pages to include in the PDF. Only specified when `page_selection` is
   * `PAGE_SELECTION_SUBSET`. Each value is the identifier of a page in the dashboard's
   * serialized definition returned by the Get dashboard API (`serialized_dashboard`): the value
   * of the `name` field of an entry under `pages`.
   * Format: alphanumeric, hyphen, and underscore characters allowed, max length 63.
   */
  pageIds?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Subscription_Subscriber {
  subscriptionType?:
    | {
        $case: 'userName';
        /** A snapshot of the dashboard will be sent to the user's email when the `user_name` field is present. */
        userName: string;
      }
    | {
        $case: 'destinationId';
        /** A snapshot of the dashboard will be sent to the destination when the `destination_id` field is present. */
        destinationId: string;
      }
    | undefined;
}

export interface TableState {
  /** Full table name of the table to monitor, e.g. `mycatalog.myschema.mytable` */
  tableName?: string | undefined;
  /**
   * Whether or not the table has seen updates since either
   * the creation of the trigger or the last successful evaluation of the trigger
   */
  hasSeenUpdates?: boolean | undefined;
}

export interface TableTriggerConfiguration {
  /** A list of tables to monitor for changes. The table name must be in the format `catalog_name.schema_name.table_name`. */
  tableNames?: string[] | undefined;
  /**
   * If set, the trigger starts a run only after the specified amount of time has passed since
   * the last time the trigger fired. The minimum allowed value is 60 seconds.
   */
  minTimeBetweenTriggersSeconds?: number | undefined;
  /**
   * If set, the trigger starts a run only after no table updates have occurred for the specified time
   * and can be used to wait for a series of table updates before triggering a run. The
   * minimum allowed value is 60 seconds.
   */
  waitAfterLastChangeSeconds?: number | undefined;
  /** The table(s) condition based on which to trigger a job run. */
  condition?: TableTriggerConfiguration_Condition | undefined;
}

export interface TableTriggerState {
  /** The last observed state of each monitored table. */
  lastSeenTableStates?: TableState[] | undefined;
  /** Indicates whether the trigger is using scalable monitoring. */
  usingScalableMonitoring?: boolean | undefined;
}

export interface TaskDependency {
  /** The name of the task this task depends on. */
  taskKey?: string | undefined;
  /** Can only be specified on condition task dependencies. The outcome of the dependent task that must be met for this task to run. */
  outcome?: string | undefined;
}

export interface TaskSettings {
  /**
   * A unique name for the task. This field is used to refer to this task from other tasks.
   * This field is required and must be unique within its parent job.
   * On Update or Reset, this field is used to reference the tasks to be updated or reset.
   */
  taskKey?: string | undefined;
  /**
   * An optional array of objects specifying the dependency graph of the task. All tasks specified in this field must complete before executing this task. The task will run only if the `run_if` condition is true.
   * The key is `task_key`, and the value is the name assigned to the dependent task.
   */
  dependsOn?: TaskDependency[] | undefined;
  /**
   * An optional value specifying the condition determining whether the task is run once its dependencies have been completed.
   *
   * * `ALL_SUCCESS`: All dependencies have executed and succeeded
   * * `AT_LEAST_ONE_SUCCESS`: At least one dependency has succeeded
   * * `NONE_FAILED`: None of the dependencies have failed and at least one was executed
   * * `ALL_DONE`: All dependencies have been completed
   * * `AT_LEAST_ONE_FAILED`: At least one dependency failed
   * * `ALL_FAILED`: ALl dependencies have failed
   */
  runIf?: TaskDependencyType | undefined;
  /** An optional timeout applied to each run of this job task. A value of `0` means no timeout. */
  timeoutSeconds?: number | undefined;
  /** An optional set of health rules that can be defined for this task. */
  health?: JobsHealthRules | undefined;
  /** An optional set of email addresses that is notified when runs of this task begin or complete as well as when this task is deleted. The default behavior is to not send any emails. */
  emailNotifications?: JobEmailNotifications | undefined;
  /** Optional notification settings that are used when sending notifications to each of the `email_notifications` and `webhook_notifications` for this task. */
  notificationSettings?: NotificationSettings | undefined;
  /** A collection of system notification IDs to notify when runs of this task begin or complete. The default behavior is to not send any system notifications. */
  webhookNotifications?: WebhookNotifications | undefined;
  /** An optional description for this task. */
  description?: string | undefined;
  environmentRef?:
    | {
        $case: 'environmentKey';
        /** The key that references an environment spec in a job. This field is required for Python script, Python wheel and dbt tasks when using serverless compute or a compute resource that uses Environments mode. */
        environmentKey: string;
      }
    | undefined;
  /** An optional flag to disable the task. If set to true, the task will not run even if it is part of a job. */
  disabled?: boolean | undefined;
  /** Task level compute configuration. */
  compute?: Compute | undefined;
  /**
   * Reference to a `JobEnvironmentVariables` entry defined in
   * `JobSettings.environment_variables`. The selected entry's variables are
   * applied to this task at execution time. This field supports serverless
   * tasks using environment version 5 or later.
   */
  environmentVariablesKey?: string | undefined;
  /** DO NOT ADD ANY NEW FIELDS TO JobTask OUTSIDE OF THIS ONEOF as it will break the TaskRegistry */
  task?:
    | {
        $case: 'notebookTask';
        /** The task runs a notebook when the `notebook_task` field is present. */
        notebookTask: NotebookTask;
      }
    | {
        $case: 'sparkJarTask';
        /** The task runs a JAR when the `spark_jar_task` field is present. */
        sparkJarTask: SparkJarTask;
      }
    | {
        $case: 'sparkPythonTask';
        /** The task runs a Python file when the `spark_python_task` field is present. */
        sparkPythonTask: SparkPythonTask;
      }
    | {
        $case: 'sparkSubmitTask';
        /** (Legacy) The task runs the spark-submit script when the spark_submit_task field is present. Databricks recommends using the spark_jar_task instead; see [Spark Submit task for jobs](/jobs/spark-submit). */
        sparkSubmitTask: SparkSubmitTask;
      }
    | {
        $case: 'pipelineTask';
        /** The task triggers a pipeline update when the `pipeline_task` field is present. Only pipelines configured to use triggered more are supported. */
        pipelineTask: PipelineTask;
      }
    | {
        $case: 'pythonWheelTask';
        /** The task runs a Python wheel when the `python_wheel_task` field is present. */
        pythonWheelTask: PythonWheelTask;
      }
    | {
        $case: 'dbtTask';
        /** The task runs one or more dbt commands when the `dbt_task` field is present. The dbt task requires both Databricks SQL and the ability to use a serverless or a pro SQL warehouse. */
        dbtTask: DbtTask;
      }
    | {
        $case: 'sqlTask';
        /** The task runs a SQL query or file, or it refreshes a SQL alert or a legacy SQL dashboard when the `sql_task` field is present. */
        sqlTask: SqlTask;
      }
    | {
        $case: 'runJobTask';
        /** The task triggers another job when the `run_job_task` field is present. */
        runJobTask: RunJobTask;
      }
    | {
        $case: 'conditionTask';
        /**
         * The task evaluates a condition that can be used to control the execution of other tasks when the `condition_task` field is present.
         * The condition task does not require a cluster to execute and does not support retries or notifications.
         */
        conditionTask: ConditionTask;
      }
    | {
        $case: 'forEachTask';
        /** The task executes a nested task for every input provided when the `for_each_task` field is present. */
        forEachTask: ForEachTask;
      }
    | {
        $case: 'cleanRoomsNotebookTask';
        /**
         * The task runs a [clean rooms](/clean-rooms/index.html) notebook
         * when the `clean_rooms_notebook_task` field is present.
         */
        cleanRoomsNotebookTask: CleanRoomsNotebookTask;
      }
    | {$case: 'genAiComputeTask'; genAiComputeTask: GenAiComputeTask}
    | {
        $case: 'alertTask';
        /**
         * The task evaluates a <Databricks> alert and sends notifications to subscribers
         * when the `alert_task` field is present.
         */
        alertTask: AlertTask;
      }
    | {
        $case: 'powerBiTask';
        /** The task triggers a Power BI semantic model update when the `power_bi_task` field is present. */
        powerBiTask: PowerBiTask;
      }
    | {
        $case: 'dashboardTask';
        /** The task refreshes a dashboard and sends a snapshot to subscribers. */
        dashboardTask: DashboardTask;
      }
    | {
        $case: 'dbtCloudTask';
        /** Task type for dbt cloud, deprecated in favor of the new name dbt_platform_task */
        dbtCloudTask: DbtCloudTask;
      }
    | {
        $case: 'dbtPlatformTask';
        /** The task triggers a dbt platform job when the `dbt_platform_task` field is present. */
        dbtPlatformTask: DbtPlatformTask;
      }
    | {
        $case: 'pythonOperatorTask';
        /** The task runs a Python operator task. */
        pythonOperatorTask: PythonOperatorTask;
      }
    | {
        $case: 'aiRuntimeTask';
        /**
         * The task runs a multi-gpu compute workload on Databricks AI Runtime. Specify
         * the accelerator type and count, the command to run, and where the workload's
         * code and MLflow output are stored.
         */
        aiRuntimeTask: AiRuntimeTask;
      }
    | {
        $case: 'aiFunctionTask';
        /** Applies an AI function to a set of input documents or rows. */
        aiFunctionTask: AiFunctionTask;
      }
    | undefined;
  spec?:
    | {
        $case: 'existingClusterId';
        /**
         * If existing_cluster_id, the ID of an existing cluster that is used for all runs.
         * When running jobs or tasks on an existing cluster, you may need to manually restart
         * the cluster if it stops responding. We suggest running jobs and tasks on new clusters for
         * greater reliability
         */
        existingClusterId: string;
      }
    | {
        $case: 'newCluster';
        /** If new_cluster, a description of a new cluster that is created for each run. */
        newCluster: ClusterSpec_NewCluster;
      }
    | {
        $case: 'jobClusterKey';
        /** If job_cluster_key, this task is executed reusing the cluster specified in `job.settings.job_clusters`. */
        jobClusterKey: string;
      }
    | undefined;
  /**
   * An optional list of libraries to be installed on the cluster.
   * The default value is an empty list.
   */
  libraries?: Library[] | undefined;
  /** An optional maximum number of times to retry an unsuccessful run. A run is considered to be unsuccessful if it completes with the `FAILED` result_state or `INTERNAL_ERROR` `life_cycle_state`. The value `-1` means to retry indefinitely and the value `0` means to never retry. */
  maxRetries?: number | undefined;
  /** An optional minimal interval in milliseconds between the start of the failed run and the subsequent retry run. The default behavior is that unsuccessful runs are immediately retried. */
  minRetryIntervalMillis?: number | undefined;
  /**
   * An optional policy to specify whether to retry a job when it times out. The default behavior
   * is to not retry on timeout.
   */
  retryOnTimeout?: boolean | undefined;
  /** An option to disable auto optimization in serverless */
  disableAutoOptimization?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface TerminationCode {}

export interface TerminationDetails {
  code?: TerminationCode_Code | undefined;
  type?: TerminationType_Type | undefined;
  /** A descriptive message with the termination details. This field is unstructured and the format might change. */
  message?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface TerminationType {}

/**
 * A single trigger attached to a job via `JobSettings.triggers`. Exactly one of the trigger-type fields
 * (`periodic`, `schedule`, `continuous`, `file_arrival`, `table_update`, `model`, `job_completion`) must be set;
 * mutual exclusivity is enforced in the API handler rather than via `oneof` so that codegen, validation, and JSON
 * serialization across SDKs and Terraform behave consistently.
 */
export interface TriggerConfiguration {
  /** Whether this trigger is paused. Defaults to UNPAUSED when unset; the server always returns an explicit value on read. */
  pauseStatus?: SchedulePauseStatus | undefined;
  /**
   * Trigger type: exactly one must be set; mutual exclusivity is enforced in the API handler
   * Periodic trigger configuration.
   */
  periodic?: PeriodicTriggerConfiguration | undefined;
  /** Cron schedule trigger configuration. */
  schedule?: CronTriggerConfiguration | undefined;
  /** Continuous trigger configuration. */
  continuous?: ContinuousTriggerConfiguration | undefined;
  /** File arrival trigger configuration. */
  fileArrival?: FileArrivalTriggerConfiguration | undefined;
  /** Table update trigger configuration. */
  tableUpdate?: TableTriggerConfiguration | undefined;
  /** Model trigger configuration. */
  model?: ModelTriggerConfiguration | undefined;
  /** Job completion trigger configuration. */
  jobCompletion?: JobCompletionTriggerConfiguration | undefined;
  /** Optional SQL condition that gates whether this trigger fires. */
  sqlCondition?: SqlConditionConfiguration | undefined;
  /** Overrides applied to runs started by this trigger. */
  overrides?: TriggerConfiguration_Overrides | undefined;
}

/** Settings that override job defaults for runs started by this trigger. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface TriggerConfiguration_Overrides {
  /**
   * Job parameter values keyed by name. Keys must be defined on the job.
   * Omitted parameters inherit their job defaults. Values support the dynamic value
   * references available for this trigger type.
   */
  jobParameters?: Record<string, string> | undefined;
}

/**
 * Per-trigger runtime details returned by `GetJob`. Same length and order as
 * `JobSettings.triggers`; sub-fields are populated independently based on the
 * corresponding `GetJob.include_trigger_state` / `include_trigger_history` flags.
 */
export interface TriggerDetails {
  /** Current runtime state. Populated when `GetJob.include_trigger_state` is set. */
  state?: PerTriggerState | undefined;
  /** Recent evaluation history. Populated when `GetJob.include_trigger_history` is set. */
  history?: TriggerHistory | undefined;
}

export interface TriggerEvaluation {
  /** Timestamp at which the trigger was evaluated. */
  timestamp?: bigint | undefined;
  /** Human-readable description of the trigger evaluation result. Explains why the trigger evaluation triggered or did not trigger a run, or failed. */
  description?: string | undefined;
  /** The ID of the run that was triggered by the trigger evaluation. Only returned if a run was triggered. */
  runId?: bigint | undefined;
}

export interface TriggerHistory {
  /** The last time the run was triggered due to a file arrival. */
  lastTriggered?: TriggerEvaluation | undefined;
  /** The last time the trigger was evaluated but did not trigger a run. */
  lastNotTriggered?: TriggerEvaluation | undefined;
  /** The last time the trigger failed to evaluate. */
  lastFailed?: TriggerEvaluation | undefined;
}

export interface TriggerSettings {
  /** Whether this trigger is paused or not. */
  pauseStatus?: SchedulePauseStatus | undefined;
  configuration?:
    | {
        $case: 'fileArrival';
        /** File arrival trigger settings. */
        fileArrival: FileArrivalTriggerConfiguration;
      }
    | {
        $case: 'periodic';
        /** Periodic trigger settings. */
        periodic: PeriodicTriggerConfiguration;
      }
    | {
        $case: 'tableUpdate';
        /** Table update trigger settings. */
        tableUpdate: TableTriggerConfiguration;
      }
    | {$case: 'model'; model: ModelTriggerConfiguration}
    | {
        $case: 'jobCompletion';
        /** Job completion trigger settings. */
        jobCompletion: JobCompletionTriggerConfiguration;
      }
    | undefined;
  /**
   * SQL condition that must be satisfied for the trigger to fire. Can be used in combination with other trigger types and
   * runs *after* other trigger types conditions are evaluated.
   */
  sqlCondition?: SqlConditionConfiguration | undefined;
}

export interface TriggerState {
  /** (-- Next ID: 8. --) */
  triggerType?:
    | {
        $case: 'table';
        /** State of the table update trigger. */
        table: TableTriggerState;
      }
    | {
        $case: 'fileArrival';
        /** State of the file arrival trigger. */
        fileArrival: FileArrivalTriggerState;
      }
    | {
        $case: 'jobCompletion';
        /** State of the job completion trigger. */
        jobCompletion: JobCompletionTriggerState;
      }
    | undefined;
  /** State for SQL condition evaluation, can coexist with other trigger states. */
  sqlCondition?: SqlConditionState | undefined;
  /**
   * Whether this trigger is paused or not. For continuous schedules, it can differ from the
   * configured pause_status whenever a paused continuous job is kickstarted by an operation
   * other than an update, such as a run-now.
   */
  pauseStatus?: SchedulePauseStatus | undefined;
}

export interface UpdateJobRequest {
  /** The canonical identifier of the job to update. This field is required. */
  jobId?: bigint | undefined;
  /**
   * The new settings for the job.
   *
   * Top-level fields specified in `new_settings` are completely replaced, except for arrays which are merged. That is, new and existing entries are completely replaced based on the respective key fields, i.e. `task_key` or `job_cluster_key`, while previous entries are kept.
   *
   * Partially updating nested fields is not supported.
   *
   * Changes to the field `JobSettings.timeout_seconds` are applied to active runs. Changes to other fields are applied to future runs only.
   */
  newSettings?: JobSettings | undefined;
  /** Remove top-level fields in the job settings. Removing nested fields is not supported, except for tasks and job clusters (`tasks/task_1`). This field is optional. */
  fieldsToRemove?: string[] | undefined;
}

/** Job was updated successfully. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UpdateJobResponse {}

export interface ViewItem {
  /** Content of the view. */
  content?: string | undefined;
  /** Name of the view item. In the case of code view, it would be the notebook’s name. In the case of dashboard view, it would be the dashboard’s name. */
  name?: string | undefined;
  /** Type of the view item. */
  type?: ViewType | undefined;
}

/** A Unity Catalog volume input source. The function is applied to each file. */
export interface VolumeSource {
  /**
   * Unity Catalog volume path to the input files
   * (e.g. `/Volumes/<catalog>/<schema>/<volume>/...`).
   */
  volumePath?: string | undefined;
}

/** A storage location back by UC Volumes. */
export interface VolumesStorageInfo {
  /**
   * UC Volumes destination, e.g. `/Volumes/catalog/schema/vol1/init-scripts/setup-datadog.sh`
   * or `dbfs:/Volumes/catalog/schema/vol1/init-scripts/setup-datadog.sh`
   */
  destination?: string | undefined;
}

export interface Webhook {
  /** The ID of the notification destination to call. Must be a UUID. */
  id?: string | undefined;
}

export interface WebhookNotifications {
  /** An optional list of system notification IDs to call when the run starts. A maximum of 3 destinations can be specified for the `on_start` property. */
  onStart?: Webhook[] | undefined;
  /** An optional list of system notification IDs to call when the run completes successfully. A maximum of 3 destinations can be specified for the `on_success` property. */
  onSuccess?: Webhook[] | undefined;
  /** An optional list of system notification IDs to call when the run fails. A maximum of 3 destinations can be specified for the `on_failure` property. */
  onFailure?: Webhook[] | undefined;
  /** An optional list of system notification IDs to call when the duration of a run exceeds the threshold specified for the `RUN_DURATION_SECONDS` metric in the `health` field. A maximum of 3 destinations can be specified for the `on_duration_warning_threshold_exceeded` property. */
  onDurationWarningThresholdExceeded?: Webhook[] | undefined;
  /**
   * An optional list of system notification IDs to call when any streaming backlog thresholds are exceeded for any stream.
   * Streaming backlog thresholds can be set in the `health` field using the following metrics: `STREAMING_BACKLOG_BYTES`, `STREAMING_BACKLOG_RECORDS`, `STREAMING_BACKLOG_SECONDS`, or `STREAMING_BACKLOG_FILES`.
   * Alerting is based on the 10-minute average of these metrics. If the issue persists, notifications are resent every 30 minutes.
   * A maximum of 3 destinations can be specified for the `on_streaming_backlog_exceeded` property.
   */
  onStreamingBacklogExceeded?: Webhook[] | undefined;
  /**
   * An optional list of system notification IDs to call when platform-initiated maintenance starts for a continuous job.
   * A maximum of 3 destinations can be specified for the `on_maintenance_start` property.
   */
  onMaintenanceStart?: Webhook[] | undefined;
  /**
   * An optional list of system notification IDs to call when platform-initiated maintenance completes for a continuous job.
   * A maximum of 3 destinations can be specified for the `on_maintenance_complete` property.
   */
  onMaintenanceComplete?: Webhook[] | undefined;
}

export interface WidgetErrorDetail {
  message?: string | undefined;
}

/** Cluster Attributes showing for clusters workload types. */
export interface WorkloadType {
  /** defined what type of clients can use the cluster. E.g. Notebooks, Jobs */
  clients?: WorkloadType_ClientsTypes | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface WorkloadType_ClientsTypes {
  /** With notebooks set, this cluster can be used for notebooks */
  notebooks?: boolean | undefined;
  /** With jobs set, the cluster can be used for jobs */
  jobs?: boolean | undefined;
}

/** A storage location in Workspace Filesystem (WSFS) */
export interface WorkspaceStorageInfo {
  /** wsfs destination, e.g. `workspace:/cluster-init-scripts/setup-datadog.sh` */
  destination?: string | undefined;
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

export const unmarshalAdlsgen2InfoSchema: z.ZodType<Adlsgen2Info> = z
  .object({
    destination: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    destination: d.destination,
  }));

export const unmarshalAiClassifyFunctionSchema: z.ZodType<AiClassifyFunction> =
  z
    .object({
      inline_labels: z
        .lazy(() => unmarshalAiClassifyFunction_InlineLabelsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      instructions: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      multilabel: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      enable_confidence_scores: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      enable_rationales: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      labelSource:
        d.inline_labels !== undefined
          ? {$case: 'inlineLabels' as const, inlineLabels: d.inline_labels}
          : undefined,
      instructions: d.instructions,
      version: d.version,
      multilabel: d.multilabel,
      enableConfidenceScores: d.enable_confidence_scores,
      enableRationales: d.enable_rationales,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAiClassifyFunction_InlineLabelsSchema: z.ZodType<AiClassifyFunction_InlineLabels> =
  z
    .object({
      labels: z
        .array(z.lazy(() => unmarshalAiClassifyFunction_LabelSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      labels: d.labels,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAiClassifyFunction_LabelSchema: z.ZodType<AiClassifyFunction_Label> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      description: d.description,
    }));

export const unmarshalAiExtractFunctionSchema: z.ZodType<AiExtractFunction> = z
  .object({
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    instructions: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    enable_citations: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    enable_confidence_scores: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    schema: d.schema,
    instructions: d.instructions,
    version: d.version,
    mode: d.mode,
    enableCitations: d.enable_citations,
    enableConfidenceScores: d.enable_confidence_scores,
  }));

export const unmarshalAiFunctionTaskSchema: z.ZodType<AiFunctionTask> = z
  .object({
    delta_table: z
      .lazy(() => unmarshalDeltaTableSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    volume: z
      .lazy(() => unmarshalVolumeSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    output: z
      .lazy(() => unmarshalQualifiedNameSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ai_parse_document: z
      .lazy(() => unmarshalAiParseDocumentFunctionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ai_extract: z
      .lazy(() => unmarshalAiExtractFunctionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ai_classify: z
      .lazy(() => unmarshalAiClassifyFunctionSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d => [d.delta_table, d.volume].filter(v => v !== undefined).length <= 1,
    {message: 'AiFunctionTask.Source: multiple oneof members set'}
  )
  .refine(
    d =>
      [d.ai_parse_document, d.ai_extract, d.ai_classify].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'AiFunctionTask.Function: multiple oneof members set'}
  )
  .transform(d => ({
    source:
      d.delta_table !== undefined
        ? {$case: 'deltaTable' as const, deltaTable: d.delta_table}
        : d.volume !== undefined
          ? {$case: 'volume' as const, volume: d.volume}
          : undefined,
    output: d.output,
    function:
      d.ai_parse_document !== undefined
        ? {
            $case: 'aiParseDocument' as const,
            aiParseDocument: d.ai_parse_document,
          }
        : d.ai_extract !== undefined
          ? {$case: 'aiExtract' as const, aiExtract: d.ai_extract}
          : d.ai_classify !== undefined
            ? {$case: 'aiClassify' as const, aiClassify: d.ai_classify}
            : undefined,
  }));

export const unmarshalAiFunctionTaskOutputSchema: z.ZodType<AiFunctionTaskOutput> =
  z
    .object({
      total_row_count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      succeeded_row_count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      failed_row_count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      estimated_time_remaining: z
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
      output_table: z
        .lazy(() => unmarshalQualifiedNameSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      totalRowCount: d.total_row_count,
      succeededRowCount: d.succeeded_row_count,
      failedRowCount: d.failed_row_count,
      estimatedTimeRemaining: d.estimated_time_remaining,
      outputTable: d.output_table,
    }));

export const unmarshalAiParseDocumentFunctionSchema: z.ZodType<AiParseDocumentFunction> =
  z
    .object({
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description_element_types: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      image_output_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_range: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      version: d.version,
      descriptionElementTypes: d.description_element_types,
      imageOutputPath: d.image_output_path,
      pageRange: d.page_range,
    }));

export const unmarshalAiRuntimeTaskSchema: z.ZodType<AiRuntimeTask> = z
  .object({
    experiment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    deployments: z
      .array(z.lazy(() => unmarshalDeploymentSpecSchema))
      .nullish()
      .transform(v => v ?? undefined),
    code_source_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    mlflow_run: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    mlflow_experiment_directory: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    docker_image_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    mlflow_artifact_location: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    priority_class: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    unity_catalog_image_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    experiment: d.experiment,
    deployments: d.deployments,
    codeSourcePath: d.code_source_path,
    mlflowRun: d.mlflow_run,
    mlflowExperimentDirectory: d.mlflow_experiment_directory,
    dockerImageUrl: d.docker_image_url,
    mlflowArtifactLocation: d.mlflow_artifact_location,
    priorityClass: d.priority_class,
    unityCatalogImagePath: d.unity_catalog_image_path,
  }));

export const unmarshalAiRuntimeTaskOutputSchema: z.ZodType<AiRuntimeTaskOutput> =
  z
    .object({
      mlflow_experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      mlflow_run_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status_message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      mlflowExperimentId: d.mlflow_experiment_id,
      mlflowRunId: d.mlflow_run_id,
      statusMessage: d.status_message,
    }));

export const unmarshalAlertEvaluationStateSchema: z.ZodType<AlertEvaluationState> =
  z.object({});

export const unmarshalAlertTaskSchema: z.ZodType<AlertTask> = z
  .object({
    alert_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    workspace_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subscribers: z
      .array(z.lazy(() => unmarshalAlertTaskSubscriberSchema))
      .nullish()
      .transform(v => v ?? undefined),
    parameters: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    alertId: d.alert_id,
    warehouseId: d.warehouse_id,
    workspacePath: d.workspace_path,
    subscribers: d.subscribers,
    parameters: d.parameters,
  }));

export const unmarshalAlertTaskOutputSchema: z.ZodType<AlertTaskOutput> = z
  .object({
    alert_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    alertState: d.alert_state,
  }));

export const unmarshalAlertTaskSubscriberSchema: z.ZodType<AlertTaskSubscriber> =
  z
    .object({
      user_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.user_name, d.destination_id].filter(v => v !== undefined).length <=
        1,
      {
        message:
          'AlertTaskSubscriber.SubscriberType: multiple oneof members set',
      }
    )
    .transform(d => ({
      subscriberType:
        d.user_name !== undefined
          ? {$case: 'userName' as const, userName: d.user_name}
          : d.destination_id !== undefined
            ? {$case: 'destinationId' as const, destinationId: d.destination_id}
            : undefined,
    }));

export const unmarshalAutoScaleSchema: z.ZodType<AutoScale> = z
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
  })
  .transform(d => ({
    minWorkers: d.min_workers,
    maxWorkers: d.max_workers,
  }));

export const unmarshalAwsAttributesSchema: z.ZodType<AwsAttributes> = z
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

export const unmarshalAzureAttributesSchema: z.ZodType<AzureAttributes> = z
  .object({
    log_analytics_info: z
      .lazy(() => unmarshalLogAnalyticsInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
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
    capacity_reservation_group: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    logAnalyticsInfo: d.log_analytics_info,
    firstOnDemand: d.first_on_demand,
    availability: d.availability,
    spotBidMaxPrice: d.spot_bid_max_price,
    capacityReservationGroup: d.capacity_reservation_group,
  }));

export const unmarshalBaseJobSchema: z.ZodType<BaseJob> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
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
    settings: z
      .lazy(() => unmarshalJobSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    created_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    trigger_state: z
      .lazy(() => unmarshalTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    has_more: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    effective_budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    trigger_details: z
      .array(z.lazy(() => unmarshalTriggerDetailsSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
    creatorUserName: d.creator_user_name,
    runAsUserName: d.run_as_user_name,
    settings: d.settings,
    createdTime: d.created_time,
    triggerState: d.trigger_state,
    hasMore: d.has_more,
    effectiveBudgetPolicyId: d.effective_budget_policy_id,
    effectiveUsagePolicyId: d.effective_usage_policy_id,
    triggerDetails: d.trigger_details,
  }));

export const unmarshalBaseRunSchema: z.ZodType<BaseRun> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    creator_user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    number_in_job: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    original_attempt_run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .lazy(() => unmarshalRunStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    schedule: z
      .lazy(() => unmarshalCronScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cluster_spec: z
      .lazy(() => unmarshalClusterSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cluster_instance: z
      .lazy(() => unmarshalClusterInstanceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_parameters: z
      .array(z.lazy(() => unmarshalRun_JobLevelParametersSchema))
      .nullish()
      .transform(v => v ?? undefined),
    overriding_parameters: z
      .lazy(() => unmarshalRunParametersSchema)
      .nullish()
      .transform(v => v ?? undefined),
    trigger: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    trigger_info: z
      .lazy(() => unmarshalRunTriggerInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_page_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tasks: z
      .array(z.lazy(() => unmarshalRunTaskSchema))
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    attempt_number: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    job_clusters: z
      .array(z.lazy(() => unmarshalJobClusterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    git_source: z
      .lazy(() => unmarshalGitSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    repair_history: z
      .array(z.lazy(() => unmarshalRepairSchema))
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalRunStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    has_more: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    effective_performance_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    duration_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    environment_variables: z
      .array(z.lazy(() => unmarshalJobEnvironmentVariablesSchema))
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
    start_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    setup_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    execution_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    cleanup_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    end_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    run_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    queue_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
    runId: d.run_id,
    creatorUserName: d.creator_user_name,
    numberInJob: d.number_in_job,
    originalAttemptRunId: d.original_attempt_run_id,
    state: d.state,
    schedule: d.schedule,
    clusterSpec: d.cluster_spec,
    clusterInstance: d.cluster_instance,
    jobParameters: d.job_parameters,
    overridingParameters: d.overriding_parameters,
    trigger: d.trigger,
    triggerInfo: d.trigger_info,
    runName: d.run_name,
    runPageUrl: d.run_page_url,
    runType: d.run_type,
    tasks: d.tasks,
    description: d.description,
    attemptNumber: d.attempt_number,
    jobClusters: d.job_clusters,
    gitSource: d.git_source,
    repairHistory: d.repair_history,
    status: d.status,
    jobRunId: d.job_run_id,
    hasMore: d.has_more,
    effectivePerformanceTarget: d.effective_performance_target,
    durationTarget: d.duration_target,
    effectiveUsagePolicyId: d.effective_usage_policy_id,
    environmentVariables: d.environment_variables,
    deploymentId: d.deployment_id,
    versionId: d.version_id,
    startTime: d.start_time,
    setupDuration: d.setup_duration,
    executionDuration: d.execution_duration,
    cleanupDuration: d.cleanup_duration,
    endTime: d.end_time,
    runDuration: d.run_duration,
    queueDuration: d.queue_duration,
  }));

export const unmarshalCancelAllRunsRequestSchema: z.ZodType<CancelAllRunsRequest> =
  z
    .object({
      job_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      all_queued_runs: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      jobId: d.job_id,
      allQueuedRuns: d.all_queued_runs,
    }));

export const unmarshalCancelAllRunsResponseSchema: z.ZodType<CancelAllRunsResponse> =
  z.object({});

export const unmarshalCancelRunRequestSchema: z.ZodType<CancelRunRequest> = z
  .object({
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
  }));

export const unmarshalCancelRunResponseSchema: z.ZodType<CancelRunResponse> =
  z.object({});

export const unmarshalCleanRoomTaskRunLifeCycleStateSchema: z.ZodType<CleanRoomTaskRunLifeCycleState> =
  z.object({});

export const unmarshalCleanRoomTaskRunResultStateSchema: z.ZodType<CleanRoomTaskRunResultState> =
  z.object({});

export const unmarshalCleanRoomTaskRunStateSchema: z.ZodType<CleanRoomTaskRunState> =
  z
    .object({
      life_cycle_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      result_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      lifeCycleState: d.life_cycle_state,
      resultState: d.result_state,
    }));

export const unmarshalCleanRoomsNotebookTaskSchema: z.ZodType<CleanRoomsNotebookTask> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      notebook_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      notebook_base_parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRoomName: d.clean_room_name,
      notebookName: d.notebook_name,
      etag: d.etag,
      notebookBaseParameters: d.notebook_base_parameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomsNotebookTask_CleanRoomsNotebookTaskOutputSchema: z.ZodType<CleanRoomsNotebookTask_CleanRoomsNotebookTaskOutput> =
  z
    .object({
      clean_room_job_run_state: z
        .lazy(() => unmarshalCleanRoomTaskRunStateSchema)
        .nullish()
        .transform(v => v ?? undefined),
      notebook_output: z
        .lazy(() => unmarshalNotebookTask_NotebookOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      output_schema_info: z
        .lazy(() => unmarshalOutputSchemaInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRoomJobRunState: d.clean_room_job_run_state,
      notebookOutput: d.notebook_output,
      outputSchemaInfo: d.output_schema_info,
    }));

export const unmarshalClusterInstanceSchema: z.ZodType<ClusterInstance> = z
  .object({
    cluster_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    spark_context_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    clusterId: d.cluster_id,
    sparkContextId: d.spark_context_id,
  }));

export const unmarshalClusterLogConfSchema: z.ZodType<ClusterLogConf> = z
  .object({
    dbfs: z
      .lazy(() => unmarshalDbfsStorageInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    s3: z
      .lazy(() => unmarshalS3StorageInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    volumes: z
      .lazy(() => unmarshalVolumesStorageInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d => [d.dbfs, d.s3, d.volumes].filter(v => v !== undefined).length <= 1,
    {message: 'ClusterLogConf.StorageInfo: multiple oneof members set'}
  )
  .transform(d => ({
    storageInfo:
      d.dbfs !== undefined
        ? {$case: 'dbfs' as const, dbfs: d.dbfs}
        : d.s3 !== undefined
          ? {$case: 's3' as const, s3: d.s3}
          : d.volumes !== undefined
            ? {$case: 'volumes' as const, volumes: d.volumes}
            : undefined,
  }));

export const unmarshalClusterSpecSchema: z.ZodType<ClusterSpec> = z
  .object({
    existing_cluster_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    new_cluster: z
      .lazy(() => unmarshalClusterSpec_NewClusterSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_cluster_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    libraries: z
      .array(z.lazy(() => unmarshalLibrarySchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.existing_cluster_id, d.new_cluster, d.job_cluster_key].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'ClusterSpec.Spec: multiple oneof members set'}
  )
  .transform(d => ({
    spec:
      d.existing_cluster_id !== undefined
        ? {
            $case: 'existingClusterId' as const,
            existingClusterId: d.existing_cluster_id,
          }
        : d.new_cluster !== undefined
          ? {$case: 'newCluster' as const, newCluster: d.new_cluster}
          : d.job_cluster_key !== undefined
            ? {
                $case: 'jobClusterKey' as const,
                jobClusterKey: d.job_cluster_key,
              }
            : undefined,
    libraries: d.libraries,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalClusterSpec_NewClusterSchema: z.ZodType<ClusterSpec_NewCluster> =
  z
    .object({
      apply_policy_default_values: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      cluster_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      spark_version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      spark_conf: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      aws_attributes: z
        .lazy(() => unmarshalAwsAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_attributes: z
        .lazy(() => unmarshalAzureAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_attributes: z
        .lazy(() => unmarshalGcpAttributesSchema)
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
      worker_node_type_flexibility: z
        .lazy(() => unmarshalNodeTypeFlexibilitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      driver_node_type_flexibility: z
        .lazy(() => unmarshalNodeTypeFlexibilitySchema)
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
        .lazy(() => unmarshalClusterLogConfSchema)
        .nullish()
        .transform(v => v ?? undefined),
      spark_env_vars: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      autotermination_minutes: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      enable_elastic_disk: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      init_scripts: z
        .array(z.lazy(() => unmarshalInitScriptInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      docker_image: z
        .lazy(() => unmarshalDockerImageSchema)
        .nullish()
        .transform(v => v ?? undefined),
      instance_pool_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      single_user_name: z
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
      workload_type: z
        .lazy(() => unmarshalWorkloadTypeSchema)
        .nullish()
        .transform(v => v ?? undefined),
      data_security_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      runtime_engine: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      kind: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      use_ml_runtime: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      is_single_node: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      remote_disk_throughput: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      total_initial_remote_disk_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      dependency_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      num_workers: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      autoscale: z
        .lazy(() => unmarshalAutoScaleSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.num_workers, d.autoscale].filter(v => v !== undefined).length <= 1,
      {message: 'ClusterSpec_NewCluster.Size: multiple oneof members set'}
    )
    .transform(d => ({
      applyPolicyDefaultValues: d.apply_policy_default_values,
      clusterName: d.cluster_name,
      sparkVersion: d.spark_version,
      sparkConf: d.spark_conf,
      awsAttributes: d.aws_attributes,
      azureAttributes: d.azure_attributes,
      gcpAttributes: d.gcp_attributes,
      nodeTypeId: d.node_type_id,
      driverNodeTypeId: d.driver_node_type_id,
      workerNodeTypeFlexibility: d.worker_node_type_flexibility,
      driverNodeTypeFlexibility: d.driver_node_type_flexibility,
      sshPublicKeys: d.ssh_public_keys,
      customTags: d.custom_tags,
      clusterLogConf: d.cluster_log_conf,
      sparkEnvVars: d.spark_env_vars,
      autoterminationMinutes: d.autotermination_minutes,
      enableElasticDisk: d.enable_elastic_disk,
      initScripts: d.init_scripts,
      dockerImage: d.docker_image,
      instancePoolId: d.instance_pool_id,
      singleUserName: d.single_user_name,
      policyId: d.policy_id,
      enableLocalDiskEncryption: d.enable_local_disk_encryption,
      driverInstancePoolId: d.driver_instance_pool_id,
      workloadType: d.workload_type,
      dataSecurityMode: d.data_security_mode,
      runtimeEngine: d.runtime_engine,
      kind: d.kind,
      useMlRuntime: d.use_ml_runtime,
      isSingleNode: d.is_single_node,
      remoteDiskThroughput: d.remote_disk_throughput,
      totalInitialRemoteDiskSize: d.total_initial_remote_disk_size,
      dependencyMode: d.dependency_mode,
      size:
        d.num_workers !== undefined
          ? {$case: 'numWorkers' as const, numWorkers: d.num_workers}
          : d.autoscale !== undefined
            ? {$case: 'autoscale' as const, autoscale: d.autoscale}
            : undefined,
    }));

export const unmarshalCompletedJobSchema: z.ZodType<CompletedJob> = z
  .object({
    workspace_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    job_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    termination_code: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    completion_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    workspaceId: d.workspace_id,
    jobId: d.job_id,
    runId: d.run_id,
    terminationCode: d.termination_code,
    completionTime: d.completion_time,
  }));

export const unmarshalComputeSchema: z.ZodType<Compute> = z
  .object({
    hardware_accelerator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    hardwareAccelerator: d.hardware_accelerator,
  }));

export const unmarshalComputeConfigSchema: z.ZodType<ComputeConfig> = z
  .object({
    num_gpus: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    gpu_node_pool_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    gpu_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    numGpus: d.num_gpus,
    gpuNodePoolId: d.gpu_node_pool_id,
    gpuType: d.gpu_type,
  }));

export const unmarshalComputeSpecSchema: z.ZodType<ComputeSpec> = z
  .object({
    accelerator_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    accelerator_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    provisioned_capacity_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    accelerator_pool_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    acceleratorType: d.accelerator_type,
    acceleratorCount: d.accelerator_count,
    provisionedCapacityId: d.provisioned_capacity_id,
    acceleratorPoolId: d.accelerator_pool_id,
  }));

export const unmarshalConditionTaskSchema: z.ZodType<ConditionTask> = z
  .object({
    op: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    left: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    right: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    outcome: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    op: d.op,
    left: d.left,
    right: d.right,
    outcome: d.outcome,
  }));

export const unmarshalContinuousSettingsSchema: z.ZodType<ContinuousSettings> =
  z
    .object({
      pause_status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      task_retry_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      maintenance_window: z
        .lazy(() => unmarshalMaintenanceWindowSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pauseStatus: d.pause_status,
      taskRetryMode: d.task_retry_mode,
      maintenanceWindow: d.maintenance_window,
    }));

export const unmarshalContinuousTriggerConfigurationSchema: z.ZodType<ContinuousTriggerConfiguration> =
  z
    .object({
      task_retry_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      maintenance_window: z
        .lazy(() => unmarshalMaintenanceWindowSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      taskRetryMode: d.task_retry_mode,
      maintenanceWindow: d.maintenance_window,
    }));

export const unmarshalContinuousTriggerStateSchema: z.ZodType<ContinuousTriggerState> =
  z
    .object({
      consecutive_failures: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      next_attempt_ms: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      is_backing_off: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      consecutiveFailures: d.consecutive_failures,
      nextAttemptMs: d.next_attempt_ms,
      isBackingOff: d.is_backing_off,
    }));

export const unmarshalCreateJobRequestSchema: z.ZodType<CreateJobRequest> = z
  .object({
    access_control_list: z
      .array(z.lazy(() => unmarshalAccessControlRequestSchema))
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    email_notifications: z
      .lazy(() => unmarshalJobEmailNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    webhook_notifications: z
      .lazy(() => unmarshalWebhookNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    notification_settings: z
      .lazy(() => unmarshalNotificationSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    timeout_seconds: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    health: z
      .lazy(() => unmarshalJobsHealthRulesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    schedule: z
      .lazy(() => unmarshalCronScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    trigger: z
      .lazy(() => unmarshalTriggerSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    continuous: z
      .lazy(() => unmarshalContinuousSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    max_concurrent_runs: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    tasks: z
      .array(z.lazy(() => unmarshalTaskSettingsSchema))
      .nullish()
      .transform(v => v ?? undefined),
    job_clusters: z
      .array(z.lazy(() => unmarshalJobClusterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    git_source: z
      .lazy(() => unmarshalGitSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    format: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    queue: z
      .lazy(() => unmarshalQueueSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    parameters: z
      .array(z.lazy(() => unmarshalJobLevelParameterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    run_as: z
      .lazy(() => unmarshalJobRunAsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    edit_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    deployment: z
      .lazy(() => unmarshalJobDeploymentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    environments: z
      .array(z.lazy(() => unmarshalJobEnvironmentSchema))
      .nullish()
      .transform(v => v ?? undefined),
    budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    performance_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    duration_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    triggers: z
      .array(z.lazy(() => unmarshalTriggerConfigurationSchema))
      .nullish()
      .transform(v => v ?? undefined),
    environment_variables: z
      .array(z.lazy(() => unmarshalJobEnvironmentVariablesSchema))
      .nullish()
      .transform(v => v ?? undefined),
    max_retries: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    min_retry_interval_millis: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    retry_on_timeout: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    disable_auto_optimization: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    accessControlList: d.access_control_list,
    name: d.name,
    description: d.description,
    emailNotifications: d.email_notifications,
    webhookNotifications: d.webhook_notifications,
    notificationSettings: d.notification_settings,
    timeoutSeconds: d.timeout_seconds,
    health: d.health,
    schedule: d.schedule,
    trigger: d.trigger,
    continuous: d.continuous,
    maxConcurrentRuns: d.max_concurrent_runs,
    tasks: d.tasks,
    jobClusters: d.job_clusters,
    gitSource: d.git_source,
    tags: d.tags,
    format: d.format,
    queue: d.queue,
    parameters: d.parameters,
    runAs: d.run_as,
    editMode: d.edit_mode,
    deployment: d.deployment,
    environments: d.environments,
    budgetPolicyId: d.budget_policy_id,
    usagePolicyId: d.usage_policy_id,
    performanceTarget: d.performance_target,
    durationTarget: d.duration_target,
    parentPath: d.parent_path,
    triggers: d.triggers,
    environmentVariables: d.environment_variables,
    maxRetries: d.max_retries,
    minRetryIntervalMillis: d.min_retry_interval_millis,
    retryOnTimeout: d.retry_on_timeout,
    disableAutoOptimization: d.disable_auto_optimization,
  }));

export const unmarshalCreateJobResponseSchema: z.ZodType<CreateJobResponse> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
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
    sql_condition: z
      .lazy(() => unmarshalSqlConditionConfigurationSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    quartzCronExpression: d.quartz_cron_expression,
    timezoneId: d.timezone_id,
    pauseStatus: d.pause_status,
    sqlCondition: d.sql_condition,
  }));

export const unmarshalCronTriggerConfigurationSchema: z.ZodType<CronTriggerConfiguration> =
  z
    .object({
      quartz_cron_expression: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      timezone_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      quartzCronExpression: d.quartz_cron_expression,
      timezoneId: d.timezone_id,
    }));

export const unmarshalDashboardPageSnapshotSchema: z.ZodType<DashboardPageSnapshot> =
  z
    .object({
      page_display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      widget_error_details: z
        .array(z.lazy(() => unmarshalWidgetErrorDetailSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageDisplayName: d.page_display_name,
      widgetErrorDetails: d.widget_error_details,
    }));

export const unmarshalDashboardTaskSchema: z.ZodType<DashboardTask> = z
  .object({
    subscription: z
      .lazy(() => unmarshalSubscriptionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dashboard_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filters: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    subscription: d.subscription,
    warehouseId: d.warehouse_id,
    dashboardId: d.dashboard_id,
    filters: d.filters,
  }));

export const unmarshalDashboardTaskOutputSchema: z.ZodType<DashboardTaskOutput> =
  z
    .object({
      page_snapshots: z
        .array(z.lazy(() => unmarshalDashboardPageSnapshotSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageSnapshots: d.page_snapshots,
    }));

export const unmarshalDbfsStorageInfoSchema: z.ZodType<DbfsStorageInfo> = z
  .object({
    destination: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    destination: d.destination,
  }));

export const unmarshalDbtCloudJobRunStepSchema: z.ZodType<DbtCloudJobRunStep> =
  z
    .object({
      index: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      logs: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      index: d.index,
      name: d.name,
      status: d.status,
      logs: d.logs,
    }));

export const unmarshalDbtCloudTaskSchema: z.ZodType<DbtCloudTask> = z
  .object({
    dbt_cloud_job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    connection_resource_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    dbtCloudJobId: d.dbt_cloud_job_id,
    connectionResourceName: d.connection_resource_name,
  }));

export const unmarshalDbtCloudTaskOutputSchema: z.ZodType<DbtCloudTaskOutput> =
  z
    .object({
      dbt_cloud_job_run_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      dbt_cloud_job_run_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dbt_cloud_job_run_output: z
        .array(z.lazy(() => unmarshalDbtCloudJobRunStepSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dbtCloudJobRunId: d.dbt_cloud_job_run_id,
      dbtCloudJobRunUrl: d.dbt_cloud_job_run_url,
      dbtCloudJobRunOutput: d.dbt_cloud_job_run_output,
    }));

export const unmarshalDbtPlatformJobRunStepSchema: z.ZodType<DbtPlatformJobRunStep> =
  z
    .object({
      index: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      logs: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name_truncated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      logs_truncated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      index: d.index,
      name: d.name,
      status: d.status,
      logs: d.logs,
      nameTruncated: d.name_truncated,
      logsTruncated: d.logs_truncated,
    }));

export const unmarshalDbtPlatformTaskSchema: z.ZodType<DbtPlatformTask> = z
  .object({
    dbt_platform_job_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    connection_resource_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    dbtPlatformJobId: d.dbt_platform_job_id,
    connectionResourceName: d.connection_resource_name,
  }));

export const unmarshalDbtPlatformTaskOutputSchema: z.ZodType<DbtPlatformTaskOutput> =
  z
    .object({
      dbt_platform_job_run_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dbt_platform_job_run_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dbt_platform_job_run_output: z
        .array(z.lazy(() => unmarshalDbtPlatformJobRunStepSchema))
        .nullish()
        .transform(v => v ?? undefined),
      steps_truncated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dbtPlatformJobRunId: d.dbt_platform_job_run_id,
      dbtPlatformJobRunUrl: d.dbt_platform_job_run_url,
      dbtPlatformJobRunOutput: d.dbt_platform_job_run_output,
      stepsTruncated: d.steps_truncated,
    }));

export const unmarshalDbtTaskSchema: z.ZodType<DbtTask> = z
  .object({
    project_directory: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    commands: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    profiles_directory: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    catalog: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    projectDirectory: d.project_directory,
    commands: d.commands,
    schema: d.schema,
    warehouseId: d.warehouse_id,
    profilesDirectory: d.profiles_directory,
    catalog: d.catalog,
    source: d.source,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalDbtTask_DbtTaskOutputSchema: z.ZodType<DbtTask_DbtTaskOutput> =
  z
    .object({
      artifacts_link: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      artifacts_headers: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      artifactsLink: d.artifacts_link,
      artifactsHeaders: d.artifacts_headers,
    }));

export const unmarshalDeleteJobRequestSchema: z.ZodType<DeleteJobRequest> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
  }));

export const unmarshalDeleteJobResponseSchema: z.ZodType<DeleteJobResponse> =
  z.object({});

export const unmarshalDeleteRunRequestSchema: z.ZodType<DeleteRunRequest> = z
  .object({
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
  }));

export const unmarshalDeleteRunResponseSchema: z.ZodType<DeleteRunResponse> =
  z.object({});

export const unmarshalDeltaTableSourceSchema: z.ZodType<DeltaTableSource> = z
  .object({
    table_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    input_column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    merge_key_columns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tableName: d.table_name,
    inputColumn: d.input_column,
    mergeKeyColumns: d.merge_key_columns,
  }));

export const unmarshalDeploymentSpecSchema: z.ZodType<DeploymentSpec> = z
  .object({
    command_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    compute: z
      .lazy(() => unmarshalComputeSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    commandPath: d.command_path,
    compute: d.compute,
    name: d.name,
  }));

export const unmarshalDockerBasicAuthSchema: z.ZodType<DockerBasicAuth> = z
  .object({
    username: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    password: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    username: d.username,
    password: d.password,
  }));

export const unmarshalDockerImageSchema: z.ZodType<DockerImage> = z
  .object({
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    basic_auth: z
      .lazy(() => unmarshalDockerBasicAuthSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    url: d.url,
    credsOneof:
      d.basic_auth !== undefined
        ? {$case: 'basicAuth' as const, basicAuth: d.basic_auth}
        : undefined,
  }));

export const unmarshalEnforcePolicyComplianceForJobSchema: z.ZodType<EnforcePolicyComplianceForJob> =
  z
    .object({
      job_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      validate_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      jobId: d.job_id,
      validateOnly: d.validate_only,
    }));

export const unmarshalEnforcePolicyComplianceResponseSchema: z.ZodType<EnforcePolicyComplianceResponse> =
  z
    .object({
      has_changes: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      job_cluster_changes: z
        .array(
          z.lazy(
            () =>
              unmarshalEnforcePolicyComplianceResponse_JobClusterSettingsChangeSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      settings: z
        .lazy(() => unmarshalJobSettingsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      hasChanges: d.has_changes,
      jobClusterChanges: d.job_cluster_changes,
      settings: d.settings,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalEnforcePolicyComplianceResponse_JobClusterSettingsChangeSchema: z.ZodType<EnforcePolicyComplianceResponse_JobClusterSettingsChange> =
  z
    .object({
      field: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      previous_value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      new_value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      field: d.field,
      previousValue: d.previous_value,
      newValue: d.new_value,
    }));

export const unmarshalEnvironmentSchema: z.ZodType<Environment> = z
  .object({
    client: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dependencies: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    base_environment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    environment_version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    java_dependencies: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    project_environment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    image_uri: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    client: d.client,
    dependencies: d.dependencies,
    baseEnvironment: d.base_environment,
    environmentVersion: d.environment_version,
    javaDependencies: d.java_dependencies,
    projectEnvironment: d.project_environment,
    imageUri: d.image_uri,
  }));

export const unmarshalExportRunRequestSchema: z.ZodType<ExportRunRequest> = z
  .object({
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    views_to_export: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    viewsToExport: d.views_to_export,
  }));

export const unmarshalExportRunResponseSchema: z.ZodType<ExportRunResponse> = z
  .object({
    views: z
      .array(z.lazy(() => unmarshalViewItemSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    views: d.views,
  }));

export const unmarshalFileArrivalTriggerConfigurationSchema: z.ZodType<FileArrivalTriggerConfiguration> =
  z
    .object({
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      min_time_between_triggers_seconds: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      wait_after_last_change_seconds: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      url: d.url,
      minTimeBetweenTriggersSeconds: d.min_time_between_triggers_seconds,
      waitAfterLastChangeSeconds: d.wait_after_last_change_seconds,
    }));

export const unmarshalFileArrivalTriggerStateSchema: z.ZodType<FileArrivalTriggerState> =
  z
    .object({
      using_file_events: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      usingFileEvents: d.using_file_events,
    }));

export const unmarshalForEachTaskSchema: z.ZodType<ForEachTask> = z
  .object({
    inputs: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    concurrency: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    task: z
      .lazy(() => unmarshalTaskSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    inputs: d.inputs,
    concurrency: d.concurrency,
    task: d.task,
  }));

export const unmarshalGcpAttributesSchema: z.ZodType<GcpAttributes> = z
  .object({
    use_preemptible_executors: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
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
    first_on_demand: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    confidential_compute_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    usePreemptibleExecutors: d.use_preemptible_executors,
    googleServiceAccount: d.google_service_account,
    bootDiskSize: d.boot_disk_size,
    availability: d.availability,
    zoneId: d.zone_id,
    localSsdCount: d.local_ssd_count,
    firstOnDemand: d.first_on_demand,
    confidentialComputeType: d.confidential_compute_type,
  }));

export const unmarshalGcsStorageInfoSchema: z.ZodType<GcsStorageInfo> = z
  .object({
    destination: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    destination: d.destination,
  }));

export const unmarshalGenAiComputeTaskSchema: z.ZodType<GenAiComputeTask> = z
  .object({
    dl_runtime_image: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    compute: z
      .lazy(() => unmarshalComputeConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    command: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    training_script_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    yaml_parameters_file_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    yaml_parameters: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    mlflow_experiment_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    dlRuntimeImage: d.dl_runtime_image,
    compute: d.compute,
    command: d.command,
    source: d.source,
    trainingScriptPath: d.training_script_path,
    yamlParametersFilePath: d.yaml_parameters_file_path,
    yamlParameters: d.yaml_parameters,
    mlflowExperimentName: d.mlflow_experiment_name,
  }));

export const unmarshalGetJobRequestSchema: z.ZodType<GetJobRequest> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    include_trigger_state: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
    includeTriggerState: d.include_trigger_state,
    pageToken: d.page_token,
  }));

export const unmarshalGetJobResponseSchema: z.ZodType<GetJobResponse> = z
  .object({
    next_page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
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
    settings: z
      .lazy(() => unmarshalJobSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    created_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    trigger_state: z
      .lazy(() => unmarshalTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    has_more: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    effective_budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    trigger_details: z
      .array(z.lazy(() => unmarshalTriggerDetailsSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    nextPageToken: d.next_page_token,
    jobId: d.job_id,
    creatorUserName: d.creator_user_name,
    runAsUserName: d.run_as_user_name,
    settings: d.settings,
    createdTime: d.created_time,
    triggerState: d.trigger_state,
    hasMore: d.has_more,
    effectiveBudgetPolicyId: d.effective_budget_policy_id,
    effectiveUsagePolicyId: d.effective_usage_policy_id,
    triggerDetails: d.trigger_details,
  }));

export const unmarshalGetPolicyComplianceForJobRequestSchema: z.ZodType<GetPolicyComplianceForJobRequest> =
  z
    .object({
      job_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      jobId: d.job_id,
    }));

export const unmarshalGetPolicyComplianceForJobResponseSchema: z.ZodType<GetPolicyComplianceForJobResponse> =
  z
    .object({
      is_compliant: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      violations: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      isCompliant: d.is_compliant,
      violations: d.violations,
    }));

export const unmarshalGetRunOutputRequestSchema: z.ZodType<GetRunOutputRequest> =
  z
    .object({
      run_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      runId: d.run_id,
    }));

export const unmarshalGetRunOutputResponseSchema: z.ZodType<GetRunOutputResponse> =
  z
    .object({
      metadata: z
        .lazy(() => unmarshalRunSchema)
        .nullish()
        .transform(v => v ?? undefined),
      error: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      info: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      notebook_output: z
        .lazy(() => unmarshalNotebookTask_NotebookOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      sql_output: z
        .lazy(() => unmarshalSqlTask_SqlOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      dbt_output: z
        .lazy(() => unmarshalDbtTask_DbtTaskOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      run_job_output: z
        .lazy(() => unmarshalRunJobTask_RunJobTaskOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      clean_rooms_notebook_output: z
        .lazy(
          () =>
            unmarshalCleanRoomsNotebookTask_CleanRoomsNotebookTaskOutputSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      dashboard_output: z
        .lazy(() => unmarshalDashboardTaskOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      dbt_cloud_output: z
        .lazy(() => unmarshalDbtCloudTaskOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      dbt_platform_output: z
        .lazy(() => unmarshalDbtPlatformTaskOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      alert_output: z
        .lazy(() => unmarshalAlertTaskOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      ai_runtime_task_output: z
        .lazy(() => unmarshalAiRuntimeTaskOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      ai_function_task_output: z
        .lazy(() => unmarshalAiFunctionTaskOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      logs: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      logs_truncated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      error_trace: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.notebook_output,
          d.sql_output,
          d.dbt_output,
          d.run_job_output,
          d.clean_rooms_notebook_output,
          d.dashboard_output,
          d.dbt_cloud_output,
          d.dbt_platform_output,
          d.alert_output,
          d.ai_runtime_task_output,
          d.ai_function_task_output,
        ].filter(v => v !== undefined).length <= 1,
      {message: 'GetRunOutputResponse.Result: multiple oneof members set'}
    )
    .transform(d => ({
      metadata: d.metadata,
      error: d.error,
      info: d.info,
      result:
        d.notebook_output !== undefined
          ? {
              $case: 'notebookOutput' as const,
              notebookOutput: d.notebook_output,
            }
          : d.sql_output !== undefined
            ? {$case: 'sqlOutput' as const, sqlOutput: d.sql_output}
            : d.dbt_output !== undefined
              ? {$case: 'dbtOutput' as const, dbtOutput: d.dbt_output}
              : d.run_job_output !== undefined
                ? {
                    $case: 'runJobOutput' as const,
                    runJobOutput: d.run_job_output,
                  }
                : d.clean_rooms_notebook_output !== undefined
                  ? {
                      $case: 'cleanRoomsNotebookOutput' as const,
                      cleanRoomsNotebookOutput: d.clean_rooms_notebook_output,
                    }
                  : d.dashboard_output !== undefined
                    ? {
                        $case: 'dashboardOutput' as const,
                        dashboardOutput: d.dashboard_output,
                      }
                    : d.dbt_cloud_output !== undefined
                      ? {
                          $case: 'dbtCloudOutput' as const,
                          dbtCloudOutput: d.dbt_cloud_output,
                        }
                      : d.dbt_platform_output !== undefined
                        ? {
                            $case: 'dbtPlatformOutput' as const,
                            dbtPlatformOutput: d.dbt_platform_output,
                          }
                        : d.alert_output !== undefined
                          ? {
                              $case: 'alertOutput' as const,
                              alertOutput: d.alert_output,
                            }
                          : d.ai_runtime_task_output !== undefined
                            ? {
                                $case: 'aiRuntimeTaskOutput' as const,
                                aiRuntimeTaskOutput: d.ai_runtime_task_output,
                              }
                            : d.ai_function_task_output !== undefined
                              ? {
                                  $case: 'aiFunctionTaskOutput' as const,
                                  aiFunctionTaskOutput:
                                    d.ai_function_task_output,
                                }
                              : undefined,
      logs: d.logs,
      logsTruncated: d.logs_truncated,
      errorTrace: d.error_trace,
    }));

export const unmarshalGetRunRequestSchema: z.ZodType<GetRunRequest> = z
  .object({
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    include_history: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    include_resolved_values: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    includeHistory: d.include_history,
    includeResolvedValues: d.include_resolved_values,
    pageToken: d.page_token,
  }));

export const unmarshalGetRunResponseSchema: z.ZodType<GetRunResponse> = z
  .object({
    next_page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    creator_user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    number_in_job: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    original_attempt_run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .lazy(() => unmarshalRunStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    schedule: z
      .lazy(() => unmarshalCronScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cluster_spec: z
      .lazy(() => unmarshalClusterSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cluster_instance: z
      .lazy(() => unmarshalClusterInstanceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_parameters: z
      .array(z.lazy(() => unmarshalRun_JobLevelParametersSchema))
      .nullish()
      .transform(v => v ?? undefined),
    overriding_parameters: z
      .lazy(() => unmarshalRunParametersSchema)
      .nullish()
      .transform(v => v ?? undefined),
    trigger: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    trigger_info: z
      .lazy(() => unmarshalRunTriggerInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_page_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tasks: z
      .array(z.lazy(() => unmarshalRunTaskSchema))
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    attempt_number: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    job_clusters: z
      .array(z.lazy(() => unmarshalJobClusterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    git_source: z
      .lazy(() => unmarshalGitSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    repair_history: z
      .array(z.lazy(() => unmarshalRepairSchema))
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalRunStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    has_more: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    effective_performance_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    duration_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    environment_variables: z
      .array(z.lazy(() => unmarshalJobEnvironmentVariablesSchema))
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
    start_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    setup_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    execution_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    cleanup_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    end_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    run_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    queue_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    nextPageToken: d.next_page_token,
    jobId: d.job_id,
    runId: d.run_id,
    creatorUserName: d.creator_user_name,
    numberInJob: d.number_in_job,
    originalAttemptRunId: d.original_attempt_run_id,
    state: d.state,
    schedule: d.schedule,
    clusterSpec: d.cluster_spec,
    clusterInstance: d.cluster_instance,
    jobParameters: d.job_parameters,
    overridingParameters: d.overriding_parameters,
    trigger: d.trigger,
    triggerInfo: d.trigger_info,
    runName: d.run_name,
    runPageUrl: d.run_page_url,
    runType: d.run_type,
    tasks: d.tasks,
    description: d.description,
    attemptNumber: d.attempt_number,
    jobClusters: d.job_clusters,
    gitSource: d.git_source,
    repairHistory: d.repair_history,
    status: d.status,
    jobRunId: d.job_run_id,
    hasMore: d.has_more,
    effectivePerformanceTarget: d.effective_performance_target,
    durationTarget: d.duration_target,
    effectiveUsagePolicyId: d.effective_usage_policy_id,
    environmentVariables: d.environment_variables,
    deploymentId: d.deployment_id,
    versionId: d.version_id,
    startTime: d.start_time,
    setupDuration: d.setup_duration,
    executionDuration: d.execution_duration,
    cleanupDuration: d.cleanup_duration,
    endTime: d.end_time,
    runDuration: d.run_duration,
    queueDuration: d.queue_duration,
  }));

export const unmarshalGitMetadataSnapshotSchema: z.ZodType<GitMetadataSnapshot> =
  z
    .object({
      used_commit: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      usedCommit: d.used_commit,
    }));

export const unmarshalGitSourceSchema: z.ZodType<GitSource> = z
  .object({
    git_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    git_provider: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    git_branch: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    git_tag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    git_commit: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    git_snapshot: z
      .lazy(() => unmarshalGitMetadataSnapshotSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_source: z
      .lazy(() => unmarshalJobSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sparse_checkout: z
      .lazy(() => unmarshalSparseCheckoutSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.git_branch, d.git_tag, d.git_commit].filter(v => v !== undefined)
        .length <= 1,
    {message: 'GitSource.GitReference: multiple oneof members set'}
  )
  .transform(d => ({
    gitUrl: d.git_url,
    gitProvider: d.git_provider,
    gitReference:
      d.git_branch !== undefined
        ? {$case: 'gitBranch' as const, gitBranch: d.git_branch}
        : d.git_tag !== undefined
          ? {$case: 'gitTag' as const, gitTag: d.git_tag}
          : d.git_commit !== undefined
            ? {$case: 'gitCommit' as const, gitCommit: d.git_commit}
            : undefined,
    gitSnapshot: d.git_snapshot,
    jobSource: d.job_source,
    sparseCheckout: d.sparse_checkout,
  }));

export const unmarshalIncrementalRefreshConfigSchema: z.ZodType<IncrementalRefreshConfig> =
  z
    .object({
      refresh_window_periods: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      refresh_window_granularity: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      archive_window_periods: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      archive_window_granularity: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      only_refresh_complete_periods: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      detect_data_changes: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      refreshWindowPeriods: d.refresh_window_periods,
      refreshWindowGranularity: d.refresh_window_granularity,
      archiveWindowPeriods: d.archive_window_periods,
      archiveWindowGranularity: d.archive_window_granularity,
      onlyRefreshCompletePeriods: d.only_refresh_complete_periods,
      mode: d.mode,
      detectDataChanges: d.detect_data_changes,
    }));

export const unmarshalInitScriptInfoSchema: z.ZodType<InitScriptInfo> = z
  .object({
    dbfs: z
      .lazy(() => unmarshalDbfsStorageInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    s3: z
      .lazy(() => unmarshalS3StorageInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    file: z
      .lazy(() => unmarshalLocalFileInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    gcs: z
      .lazy(() => unmarshalGcsStorageInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    abfss: z
      .lazy(() => unmarshalAdlsgen2InfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    workspace: z
      .lazy(() => unmarshalWorkspaceStorageInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    volumes: z
      .lazy(() => unmarshalVolumesStorageInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.dbfs, d.s3, d.file, d.gcs, d.abfss, d.workspace, d.volumes].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'InitScriptInfo.StorageInfo: multiple oneof members set'}
  )
  .transform(d => ({
    storageInfo:
      d.dbfs !== undefined
        ? {$case: 'dbfs' as const, dbfs: d.dbfs}
        : d.s3 !== undefined
          ? {$case: 's3' as const, s3: d.s3}
          : d.file !== undefined
            ? {$case: 'file' as const, file: d.file}
            : d.gcs !== undefined
              ? {$case: 'gcs' as const, gcs: d.gcs}
              : d.abfss !== undefined
                ? {$case: 'abfss' as const, abfss: d.abfss}
                : d.workspace !== undefined
                  ? {$case: 'workspace' as const, workspace: d.workspace}
                  : d.volumes !== undefined
                    ? {$case: 'volumes' as const, volumes: d.volumes}
                    : undefined,
  }));

export const unmarshalJobClusterSchema: z.ZodType<JobCluster> = z
  .object({
    job_cluster_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    new_cluster: z
      .lazy(() => unmarshalClusterSpec_NewClusterSchema)
      .nullish()
      .transform(v => v ?? undefined),
    serverless_compute_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    serverless_compute: z
      .lazy(() => unmarshalJobCluster_ServerlessComputeSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobClusterKey: d.job_cluster_key,
    newCluster: d.new_cluster,
    serverlessComputeId: d.serverless_compute_id,
    serverlessCompute: d.serverless_compute,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalJobCluster_ServerlessComputeSchema: z.ZodType<JobCluster_ServerlessCompute> =
  z
    .object({
      policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      policyId: d.policy_id,
    }));

export const unmarshalJobCompletionTriggerConfigurationSchema: z.ZodType<JobCompletionTriggerConfiguration> =
  z
    .object({
      jobs: z
        .array(
          z.lazy(
            () => unmarshalJobCompletionTriggerConfiguration_MonitoredJobSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      if_status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      jobs: d.jobs,
      ifStatus: d.if_status,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalJobCompletionTriggerConfiguration_MonitoredJobSchema: z.ZodType<JobCompletionTriggerConfiguration_MonitoredJob> =
  z
    .object({
      workspace_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      job_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceId: d.workspace_id,
      jobId: d.job_id,
    }));

export const unmarshalJobCompletionTriggerRunInfoDetailsSchema: z.ZodType<JobCompletionTriggerRunInfoDetails> =
  z
    .object({
      completed_jobs: z
        .array(z.lazy(() => unmarshalCompletedJobSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      completedJobs: d.completed_jobs,
    }));

export const unmarshalJobCompletionTriggerStateSchema: z.ZodType<JobCompletionTriggerState> =
  z
    .object({
      monitored_job_states: z
        .array(
          z.lazy(
            () => unmarshalJobCompletionTriggerState_MonitoredJobStateSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      monitoredJobStates: d.monitored_job_states,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalJobCompletionTriggerState_MonitoredJobStateSchema: z.ZodType<JobCompletionTriggerState_MonitoredJobState> =
  z
    .object({
      workspace_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      job_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      last_seen_completion_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      last_seen_run_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      has_seen_completion: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      last_seen_result: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_deleted: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      latest_non_matching_result: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceId: d.workspace_id,
      jobId: d.job_id,
      lastSeenCompletionTime: d.last_seen_completion_time,
      lastSeenRunId: d.last_seen_run_id,
      hasSeenCompletion: d.has_seen_completion,
      lastSeenResult: d.last_seen_result,
      isDeleted: d.is_deleted,
      latestNonMatchingResult: d.latest_non_matching_result,
    }));

export const unmarshalJobDeploymentSchema: z.ZodType<JobDeployment> = z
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

export const unmarshalJobEmailNotificationsSchema: z.ZodType<JobEmailNotifications> =
  z
    .object({
      on_start: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      on_success: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      on_failure: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      on_duration_warning_threshold_exceeded: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      on_streaming_backlog_exceeded: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      on_maintenance_start: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      on_maintenance_complete: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      no_alert_for_skipped_runs: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onStart: d.on_start,
      onSuccess: d.on_success,
      onFailure: d.on_failure,
      onDurationWarningThresholdExceeded:
        d.on_duration_warning_threshold_exceeded,
      onStreamingBacklogExceeded: d.on_streaming_backlog_exceeded,
      onMaintenanceStart: d.on_maintenance_start,
      onMaintenanceComplete: d.on_maintenance_complete,
      noAlertForSkippedRuns: d.no_alert_for_skipped_runs,
    }));

export const unmarshalJobEnvironmentSchema: z.ZodType<JobEnvironment> = z
  .object({
    environment_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    spec: z
      .lazy(() => unmarshalEnvironmentSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    environmentKey: d.environment_key,
    spec: d.spec,
  }));

export const unmarshalJobEnvironmentVariablesSchema: z.ZodType<JobEnvironmentVariables> =
  z
    .object({
      environment_variables_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      spec: z
        .lazy(() => unmarshalJobEnvironmentVariablesSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      environmentVariablesKey: d.environment_variables_key,
      spec: d.spec,
    }));

export const unmarshalJobEnvironmentVariablesSpecSchema: z.ZodType<JobEnvironmentVariablesSpec> =
  z
    .object({
      variables: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      files: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      variables: d.variables,
      files: d.files,
    }));

export const unmarshalJobLevelParameterSchema: z.ZodType<JobLevelParameter> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    default: d.default,
  }));

export const unmarshalJobRunAsSchema: z.ZodType<JobRunAs> = z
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
    {message: 'JobRunAs.Identity: multiple oneof members set'}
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

export const unmarshalJobSettingsSchema: z.ZodType<JobSettings> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    email_notifications: z
      .lazy(() => unmarshalJobEmailNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    webhook_notifications: z
      .lazy(() => unmarshalWebhookNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    notification_settings: z
      .lazy(() => unmarshalNotificationSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    timeout_seconds: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    health: z
      .lazy(() => unmarshalJobsHealthRulesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    schedule: z
      .lazy(() => unmarshalCronScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    trigger: z
      .lazy(() => unmarshalTriggerSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    continuous: z
      .lazy(() => unmarshalContinuousSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    max_concurrent_runs: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    tasks: z
      .array(z.lazy(() => unmarshalTaskSettingsSchema))
      .nullish()
      .transform(v => v ?? undefined),
    job_clusters: z
      .array(z.lazy(() => unmarshalJobClusterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    git_source: z
      .lazy(() => unmarshalGitSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    format: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    queue: z
      .lazy(() => unmarshalQueueSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    parameters: z
      .array(z.lazy(() => unmarshalJobLevelParameterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    run_as: z
      .lazy(() => unmarshalJobRunAsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    edit_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    deployment: z
      .lazy(() => unmarshalJobDeploymentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    environments: z
      .array(z.lazy(() => unmarshalJobEnvironmentSchema))
      .nullish()
      .transform(v => v ?? undefined),
    budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    performance_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    duration_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    triggers: z
      .array(z.lazy(() => unmarshalTriggerConfigurationSchema))
      .nullish()
      .transform(v => v ?? undefined),
    environment_variables: z
      .array(z.lazy(() => unmarshalJobEnvironmentVariablesSchema))
      .nullish()
      .transform(v => v ?? undefined),
    max_retries: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    min_retry_interval_millis: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    retry_on_timeout: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    disable_auto_optimization: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    emailNotifications: d.email_notifications,
    webhookNotifications: d.webhook_notifications,
    notificationSettings: d.notification_settings,
    timeoutSeconds: d.timeout_seconds,
    health: d.health,
    schedule: d.schedule,
    trigger: d.trigger,
    continuous: d.continuous,
    maxConcurrentRuns: d.max_concurrent_runs,
    tasks: d.tasks,
    jobClusters: d.job_clusters,
    gitSource: d.git_source,
    tags: d.tags,
    format: d.format,
    queue: d.queue,
    parameters: d.parameters,
    runAs: d.run_as,
    editMode: d.edit_mode,
    deployment: d.deployment,
    environments: d.environments,
    budgetPolicyId: d.budget_policy_id,
    usagePolicyId: d.usage_policy_id,
    performanceTarget: d.performance_target,
    durationTarget: d.duration_target,
    parentPath: d.parent_path,
    triggers: d.triggers,
    environmentVariables: d.environment_variables,
    maxRetries: d.max_retries,
    minRetryIntervalMillis: d.min_retry_interval_millis,
    retryOnTimeout: d.retry_on_timeout,
    disableAutoOptimization: d.disable_auto_optimization,
  }));

export const unmarshalJobSourceSchema: z.ZodType<JobSource> = z
  .object({
    job_config_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    import_from_git_branch: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dirty_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobConfigPath: d.job_config_path,
    importFromGitReference:
      d.import_from_git_branch !== undefined
        ? {
            $case: 'importFromGitBranch' as const,
            importFromGitBranch: d.import_from_git_branch,
          }
        : undefined,
    dirtyState: d.dirty_state,
  }));

export const unmarshalJobsHealthRuleSchema: z.ZodType<JobsHealthRule> = z
  .object({
    metric: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    op: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    metric: d.metric,
    op: d.op,
    value: d.value,
  }));

export const unmarshalJobsHealthRulesSchema: z.ZodType<JobsHealthRules> = z
  .object({
    rules: z
      .array(z.lazy(() => unmarshalJobsHealthRuleSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    rules: d.rules,
  }));

export const unmarshalLibrarySchema: z.ZodType<Library> = z
  .object({
    jar: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    egg: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pypi: z
      .lazy(() => unmarshalPythonPyPiLibrarySchema)
      .nullish()
      .transform(v => v ?? undefined),
    maven: z
      .lazy(() => unmarshalMavenLibrarySchema)
      .nullish()
      .transform(v => v ?? undefined),
    cran: z
      .lazy(() => unmarshalRCranLibrarySchema)
      .nullish()
      .transform(v => v ?? undefined),
    whl: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    requirements: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.jar, d.egg, d.pypi, d.maven, d.cran, d.whl, d.requirements].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'Library.Lib: multiple oneof members set'}
  )
  .transform(d => ({
    lib:
      d.jar !== undefined
        ? {$case: 'jar' as const, jar: d.jar}
        : d.egg !== undefined
          ? {$case: 'egg' as const, egg: d.egg}
          : d.pypi !== undefined
            ? {$case: 'pypi' as const, pypi: d.pypi}
            : d.maven !== undefined
              ? {$case: 'maven' as const, maven: d.maven}
              : d.cran !== undefined
                ? {$case: 'cran' as const, cran: d.cran}
                : d.whl !== undefined
                  ? {$case: 'whl' as const, whl: d.whl}
                  : d.requirements !== undefined
                    ? {
                        $case: 'requirements' as const,
                        requirements: d.requirements,
                      }
                    : undefined,
  }));

export const unmarshalListJobComplianceForPolicySchema: z.ZodType<ListJobComplianceForPolicy> =
  z
    .object({
      policy_id: z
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
      policyId: d.policy_id,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalListJobComplianceForPolicy_JobComplianceSchema: z.ZodType<ListJobComplianceForPolicy_JobCompliance> =
  z
    .object({
      job_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      is_compliant: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      violations: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      jobId: d.job_id,
      isCompliant: d.is_compliant,
      violations: d.violations,
    }));

export const unmarshalListJobComplianceResponseSchema: z.ZodType<ListJobComplianceResponse> =
  z
    .object({
      jobs: z
        .array(
          z.lazy(() => unmarshalListJobComplianceForPolicy_JobComplianceSchema)
        )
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
      jobs: d.jobs,
      nextPageToken: d.next_page_token,
      prevPageToken: d.prev_page_token,
    }));

export const unmarshalListJobsRequestSchema: z.ZodType<ListJobsRequest> = z
  .object({
    offset: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    limit: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    expand_tasks: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    offset: d.offset,
    limit: d.limit,
    expandTasks: d.expand_tasks,
    name: d.name,
    pageToken: d.page_token,
  }));

export const unmarshalListJobsResponseSchema: z.ZodType<ListJobsResponse> = z
  .object({
    jobs: z
      .array(z.lazy(() => unmarshalBaseJobSchema))
      .nullish()
      .transform(v => v ?? undefined),
    has_more: z
      .boolean()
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
    jobs: d.jobs,
    hasMore: d.has_more,
    nextPageToken: d.next_page_token,
    prevPageToken: d.prev_page_token,
  }));

export const unmarshalListRunsRequestSchema: z.ZodType<ListRunsRequest> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    active_only: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    completed_only: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    offset: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    limit: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    run_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    expand_tasks: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    start_time_from: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    start_time_to: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.active_only, d.completed_only].filter(v => v !== undefined).length <=
      1,
    {message: 'ListRunsRequest.StateConstraint: multiple oneof members set'}
  )
  .transform(d => ({
    jobId: d.job_id,
    stateConstraint:
      d.active_only !== undefined
        ? {$case: 'activeOnly' as const, activeOnly: d.active_only}
        : d.completed_only !== undefined
          ? {$case: 'completedOnly' as const, completedOnly: d.completed_only}
          : undefined,
    offset: d.offset,
    limit: d.limit,
    runType: d.run_type,
    expandTasks: d.expand_tasks,
    startTimeFrom: d.start_time_from,
    startTimeTo: d.start_time_to,
    pageToken: d.page_token,
  }));

export const unmarshalListRunsResponseSchema: z.ZodType<ListRunsResponse> = z
  .object({
    runs: z
      .array(z.lazy(() => unmarshalBaseRunSchema))
      .nullish()
      .transform(v => v ?? undefined),
    has_more: z
      .boolean()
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
    runs: d.runs,
    hasMore: d.has_more,
    nextPageToken: d.next_page_token,
    prevPageToken: d.prev_page_token,
  }));

export const unmarshalLocalFileInfoSchema: z.ZodType<LocalFileInfo> = z
  .object({
    destination: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    destination: d.destination,
  }));

export const unmarshalLogAnalyticsInfoSchema: z.ZodType<LogAnalyticsInfo> = z
  .object({
    log_analytics_workspace_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    log_analytics_primary_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    logAnalyticsWorkspaceId: d.log_analytics_workspace_id,
    logAnalyticsPrimaryKey: d.log_analytics_primary_key,
  }));

export const unmarshalMaintenanceWindowSchema: z.ZodType<MaintenanceWindow> = z
  .object({
    start_hour: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    day_of_week: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timezone_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    startHour: d.start_hour,
    dayOfWeek: d.day_of_week,
    timezoneId: d.timezone_id,
  }));

export const unmarshalMavenLibrarySchema: z.ZodType<MavenLibrary> = z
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

export const unmarshalModelTriggerConfigurationSchema: z.ZodType<ModelTriggerConfiguration> =
  z
    .object({
      securable_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aliases: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      condition: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      min_time_between_triggers_seconds: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      wait_after_last_change_seconds: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      securableName: d.securable_name,
      aliases: d.aliases,
      condition: d.condition,
      minTimeBetweenTriggersSeconds: d.min_time_between_triggers_seconds,
      waitAfterLastChangeSeconds: d.wait_after_last_change_seconds,
    }));

export const unmarshalModelTriggerStateSchema: z.ZodType<ModelTriggerState> =
  z.object({});

export const unmarshalNodeTypeFlexibilitySchema: z.ZodType<NodeTypeFlexibility> =
  z
    .object({
      alternate_node_type_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      aws_context_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      alternateNodeTypeIds: d.alternate_node_type_ids,
      awsContextId: d.aws_context_id,
    }));

export const unmarshalNotebookTaskSchema: z.ZodType<NotebookTask> = z
  .object({
    notebook_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    base_parameters: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    source: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    notebookPath: d.notebook_path,
    baseParameters: d.base_parameters,
    source: d.source,
    warehouseId: d.warehouse_id,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalNotebookTask_NotebookOutputSchema: z.ZodType<NotebookTask_NotebookOutput> =
  z
    .object({
      result: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      truncated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      result: d.result,
      truncated: d.truncated,
    }));

export const unmarshalNotificationSettingsSchema: z.ZodType<NotificationSettings> =
  z
    .object({
      no_alert_for_skipped_runs: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      no_alert_for_canceled_runs: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      alert_on_last_attempt: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      noAlertForSkippedRuns: d.no_alert_for_skipped_runs,
      noAlertForCanceledRuns: d.no_alert_for_canceled_runs,
      alertOnLastAttempt: d.alert_on_last_attempt,
    }));

export const unmarshalOutputSchemaInfoSchema: z.ZodType<OutputSchemaInfo> = z
  .object({
    catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    expiration_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    expirationTime: d.expiration_time,
  }));

export const unmarshalPerTriggerStateSchema: z.ZodType<PerTriggerState> = z
  .object({
    periodic: z
      .lazy(() => unmarshalPeriodicTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    schedule: z
      .lazy(() => unmarshalScheduleTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    continuous: z
      .lazy(() => unmarshalContinuousTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    file_arrival: z
      .lazy(() => unmarshalFileArrivalTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    table_update: z
      .lazy(() => unmarshalTableTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    model: z
      .lazy(() => unmarshalModelTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_completion: z
      .lazy(() => unmarshalJobCompletionTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sql_condition: z
      .lazy(() => unmarshalSqlConditionStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    pause_status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.periodic,
        d.schedule,
        d.continuous,
        d.file_arrival,
        d.table_update,
        d.model,
        d.job_completion,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'PerTriggerState.TriggerType: multiple oneof members set'}
  )
  .transform(d => ({
    triggerType:
      d.periodic !== undefined
        ? {$case: 'periodic' as const, periodic: d.periodic}
        : d.schedule !== undefined
          ? {$case: 'schedule' as const, schedule: d.schedule}
          : d.continuous !== undefined
            ? {$case: 'continuous' as const, continuous: d.continuous}
            : d.file_arrival !== undefined
              ? {$case: 'fileArrival' as const, fileArrival: d.file_arrival}
              : d.table_update !== undefined
                ? {$case: 'tableUpdate' as const, tableUpdate: d.table_update}
                : d.model !== undefined
                  ? {$case: 'model' as const, model: d.model}
                  : d.job_completion !== undefined
                    ? {
                        $case: 'jobCompletion' as const,
                        jobCompletion: d.job_completion,
                      }
                    : undefined,
    sqlCondition: d.sql_condition,
    pauseStatus: d.pause_status,
  }));

export const unmarshalPerformanceTargetSchema: z.ZodType<PerformanceTarget> =
  z.object({});

export const unmarshalPeriodicTriggerConfigurationSchema: z.ZodType<PeriodicTriggerConfiguration> =
  z
    .object({
      interval: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      unit: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      interval: d.interval,
      unit: d.unit,
    }));

export const unmarshalPeriodicTriggerStateSchema: z.ZodType<PeriodicTriggerState> =
  z
    .object({
      next_run_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nextRunTime: d.next_run_time,
    }));

export const unmarshalPipelineParametersSchema: z.ZodType<PipelineParameters> =
  z
    .object({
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
      reset_checkpoint_selection: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      refresh_flow_selection: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullRefresh: d.full_refresh,
      refreshSelection: d.refresh_selection,
      fullRefreshSelection: d.full_refresh_selection,
      resetCheckpointSelection: d.reset_checkpoint_selection,
      refreshFlowSelection: d.refresh_flow_selection,
    }));

export const unmarshalPipelineTaskSchema: z.ZodType<PipelineTask> = z
  .object({
    pipeline_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parameters: z
      .record(z.string(), z.string())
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
    reset_checkpoint_selection: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    refresh_flow_selection: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    pipelineId: d.pipeline_id,
    pipelineTaskParameters: d.parameters,
    fullRefresh: d.full_refresh,
    refreshSelection: d.refresh_selection,
    fullRefreshSelection: d.full_refresh_selection,
    resetCheckpointSelection: d.reset_checkpoint_selection,
    refreshFlowSelection: d.refresh_flow_selection,
  }));

export const unmarshalPowerBiModelSchema: z.ZodType<PowerBiModel> = z
  .object({
    workspace_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    model_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    storage_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    authentication_method: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    overwrite_existing: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    workspaceName: d.workspace_name,
    modelName: d.model_name,
    storageMode: d.storage_mode,
    authenticationMethod: d.authentication_method,
    overwriteExisting: d.overwrite_existing,
  }));

export const unmarshalPowerBiTableSchema: z.ZodType<PowerBiTable> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    catalog: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    storage_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    incremental_refresh_datetime_column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    detect_data_changes_column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    catalog: d.catalog,
    schema: d.schema,
    storageMode: d.storage_mode,
    incrementalRefreshDatetimeColumn: d.incremental_refresh_datetime_column,
    detectDataChangesColumn: d.detect_data_changes_column,
  }));

export const unmarshalPowerBiTaskSchema: z.ZodType<PowerBiTask> = z
  .object({
    tables: z
      .array(z.lazy(() => unmarshalPowerBiTableSchema))
      .nullish()
      .transform(v => v ?? undefined),
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    power_bi_model: z
      .lazy(() => unmarshalPowerBiModelSchema)
      .nullish()
      .transform(v => v ?? undefined),
    connection_resource_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    refresh_after_update: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    incremental_refresh_config: z
      .lazy(() => unmarshalIncrementalRefreshConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tables: d.tables,
    warehouseId: d.warehouse_id,
    powerBiModel: d.power_bi_model,
    connectionResourceName: d.connection_resource_name,
    refreshAfterUpdate: d.refresh_after_update,
    incrementalRefreshConfig: d.incremental_refresh_config,
  }));

export const unmarshalPythonOperatorTaskSchema: z.ZodType<PythonOperatorTask> =
  z
    .object({
      parameters: z
        .array(z.lazy(() => unmarshalPythonOperatorTask_ParameterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      main: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parameters: d.parameters,
      main: d.main,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPythonOperatorTask_ParameterSchema: z.ZodType<PythonOperatorTask_Parameter> =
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

export const unmarshalPythonPyPiLibrarySchema: z.ZodType<PythonPyPiLibrary> = z
  .object({
    package: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    repo: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    package: d.package,
    repo: d.repo,
  }));

export const unmarshalPythonWheelTaskSchema: z.ZodType<PythonWheelTask> = z
  .object({
    package_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entry_point: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parameters: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    named_parameters: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    packageName: d.package_name,
    entryPoint: d.entry_point,
    parameters: d.parameters,
    namedParameters: d.named_parameters,
  }));

export const unmarshalQualifiedNameSchema: z.ZodType<QualifiedName> = z
  .object({
    catalog: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    table: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    catalog: d.catalog,
    schema: d.schema,
    table: d.table,
  }));

export const unmarshalQueueDetailsSchema: z.ZodType<QueueDetails> = z
  .object({
    code: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    code: d.code,
    message: d.message,
  }));

export const unmarshalQueueDetailsCodeSchema: z.ZodType<QueueDetailsCode> =
  z.object({});

export const unmarshalQueueSettingsSchema: z.ZodType<QueueSettings> = z
  .object({
    enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    enabled: d.enabled,
  }));

export const unmarshalRCranLibrarySchema: z.ZodType<RCranLibrary> = z
  .object({
    package: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    repo: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    package: d.package,
    repo: d.repo,
  }));

export const unmarshalRepairSchema: z.ZodType<Repair> = z
  .object({
    type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    start_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    end_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .lazy(() => unmarshalRunStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    task_run_ids: z
      .array(
        z
          .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
          .transform(v => BigInt(v))
      )
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalRunStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    effective_performance_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    type: d.type,
    startTime: d.start_time,
    endTime: d.end_time,
    state: d.state,
    id: d.id,
    taskRunIds: d.task_run_ids,
    status: d.status,
    effectivePerformanceTarget: d.effective_performance_target,
  }));

export const unmarshalRepairRunRequestSchema: z.ZodType<RepairRunRequest> = z
  .object({
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    latest_repair_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    rerun_tasks: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    job_parameters: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    rerun_all_failed_tasks: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    rerun_dependent_tasks: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    performance_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    duration_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_params: z
      .lazy(() => unmarshalPipelineParametersSchema)
      .nullish()
      .transform(v => v ?? undefined),
    jar_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    notebook_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    python_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    spark_submit_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    python_named_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    sql_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    dbt_commands: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    latestRepairId: d.latest_repair_id,
    rerunTasks: d.rerun_tasks,
    jobParameters: d.job_parameters,
    rerunAllFailedTasks: d.rerun_all_failed_tasks,
    rerunDependentTasks: d.rerun_dependent_tasks,
    performanceTarget: d.performance_target,
    durationTarget: d.duration_target,
    pipelineParams: d.pipeline_params,
    jarParams: d.jar_params,
    notebookParams: d.notebook_params,
    pythonParams: d.python_params,
    sparkSubmitParams: d.spark_submit_params,
    pythonNamedParams: d.python_named_params,
    sqlParams: d.sql_params,
    dbtCommands: d.dbt_commands,
  }));

export const unmarshalRepairRunResponseSchema: z.ZodType<RepairRunResponse> = z
  .object({
    repair_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    repairId: d.repair_id,
  }));

export const unmarshalResetJobRequestSchema: z.ZodType<ResetJobRequest> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    new_settings: z
      .lazy(() => unmarshalJobSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
    newSettings: d.new_settings,
  }));

export const unmarshalResetJobResponseSchema: z.ZodType<ResetJobResponse> =
  z.object({});

export const unmarshalResolvedValuesSchema: z.ZodType<ResolvedValues> = z
  .object({
    notebook_task: z
      .lazy(() => unmarshalResolvedValues_NotebookTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_jar_task: z
      .lazy(() => unmarshalResolvedValues_SparkJarTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_python_task: z
      .lazy(() => unmarshalResolvedValues_SparkPythonTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_submit_task: z
      .lazy(() => unmarshalResolvedValues_SparkSubmitTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    python_wheel_task: z
      .lazy(() => unmarshalResolvedValues_PythonWheelTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dbt_task: z
      .lazy(() => unmarshalResolvedValues_DbtTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sql_task: z
      .lazy(() => unmarshalResolvedValues_SqlTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_job_task: z
      .lazy(() => unmarshalResolvedValues_RunJobTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    condition_task: z
      .lazy(() => unmarshalResolvedValues_ConditionTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    simulation_task: z
      .lazy(() => unmarshalResolvedValues_SimulationTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_task: z
      .lazy(() => unmarshalResolvedValues_PipelineTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ai_runtime_task: z
      .lazy(() => unmarshalResolvedValues_AiRuntimeTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ai_function_task: z
      .lazy(() => unmarshalResolvedValues_AiFunctionTaskResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.notebook_task,
        d.spark_jar_task,
        d.spark_python_task,
        d.spark_submit_task,
        d.python_wheel_task,
        d.dbt_task,
        d.sql_task,
        d.run_job_task,
        d.condition_task,
        d.simulation_task,
        d.pipeline_task,
        d.ai_runtime_task,
        d.ai_function_task,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'ResolvedValues.Resolved: multiple oneof members set'}
  )
  .transform(d => ({
    resolved:
      d.notebook_task !== undefined
        ? {$case: 'notebookTask' as const, notebookTask: d.notebook_task}
        : d.spark_jar_task !== undefined
          ? {$case: 'sparkJarTask' as const, sparkJarTask: d.spark_jar_task}
          : d.spark_python_task !== undefined
            ? {
                $case: 'sparkPythonTask' as const,
                sparkPythonTask: d.spark_python_task,
              }
            : d.spark_submit_task !== undefined
              ? {
                  $case: 'sparkSubmitTask' as const,
                  sparkSubmitTask: d.spark_submit_task,
                }
              : d.python_wheel_task !== undefined
                ? {
                    $case: 'pythonWheelTask' as const,
                    pythonWheelTask: d.python_wheel_task,
                  }
                : d.dbt_task !== undefined
                  ? {$case: 'dbtTask' as const, dbtTask: d.dbt_task}
                  : d.sql_task !== undefined
                    ? {$case: 'sqlTask' as const, sqlTask: d.sql_task}
                    : d.run_job_task !== undefined
                      ? {
                          $case: 'runJobTask' as const,
                          runJobTask: d.run_job_task,
                        }
                      : d.condition_task !== undefined
                        ? {
                            $case: 'conditionTask' as const,
                            conditionTask: d.condition_task,
                          }
                        : d.simulation_task !== undefined
                          ? {
                              $case: 'simulationTask' as const,
                              simulationTask: d.simulation_task,
                            }
                          : d.pipeline_task !== undefined
                            ? {
                                $case: 'pipelineTask' as const,
                                pipelineTask: d.pipeline_task,
                              }
                            : d.ai_runtime_task !== undefined
                              ? {
                                  $case: 'aiRuntimeTask' as const,
                                  aiRuntimeTask: d.ai_runtime_task,
                                }
                              : d.ai_function_task !== undefined
                                ? {
                                    $case: 'aiFunctionTask' as const,
                                    aiFunctionTask: d.ai_function_task,
                                  }
                                : undefined,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_AiFunctionTaskResolvedValuesSchema: z.ZodType<ResolvedValues_AiFunctionTaskResolvedValues> =
  z
    .object({
      delta_table: z
        .lazy(() => unmarshalDeltaTableSourceSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      deltaTable: d.delta_table,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_AiRuntimeTaskResolvedValuesSchema: z.ZodType<ResolvedValues_AiRuntimeTaskResolvedValues> =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_ConditionTaskResolvedValuesSchema: z.ZodType<ResolvedValues_ConditionTaskResolvedValues> =
  z
    .object({
      left: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      right: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      left: d.left,
      right: d.right,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_DbtTaskResolvedValuesSchema: z.ZodType<ResolvedValues_DbtTaskResolvedValues> =
  z
    .object({
      commands: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      commands: d.commands,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_NotebookTaskResolvedValuesSchema: z.ZodType<ResolvedValues_NotebookTaskResolvedValues> =
  z
    .object({
      base_parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      baseParameters: d.base_parameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_PipelineTaskResolvedValuesSchema: z.ZodType<ResolvedValues_PipelineTaskResolvedValues> =
  z
    .object({
      parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pipelineTaskParameters: d.parameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_PythonWheelTaskResolvedValuesSchema: z.ZodType<ResolvedValues_PythonWheelTaskResolvedValues> =
  z
    .object({
      parameters: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      named_parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parameters: d.parameters,
      namedParameters: d.named_parameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_RunJobTaskResolvedValuesSchema: z.ZodType<ResolvedValues_RunJobTaskResolvedValues> =
  z
    .object({
      parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      job_parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parameters: d.parameters,
      jobParameters: d.job_parameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_SimulationTaskResolvedValuesSchema: z.ZodType<ResolvedValues_SimulationTaskResolvedValues> =
  z
    .object({
      parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parameters: d.parameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_SparkJarTaskResolvedValuesSchema: z.ZodType<ResolvedValues_SparkJarTaskResolvedValues> =
  z
    .object({
      parameters: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parameters: d.parameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_SparkPythonTaskResolvedValuesSchema: z.ZodType<ResolvedValues_SparkPythonTaskResolvedValues> =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_SparkSubmitTaskResolvedValuesSchema: z.ZodType<ResolvedValues_SparkSubmitTaskResolvedValues> =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalResolvedValues_SqlTaskResolvedValuesSchema: z.ZodType<ResolvedValues_SqlTaskResolvedValues> =
  z
    .object({
      parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parameters: d.parameters,
    }));

export const unmarshalRunSchema: z.ZodType<Run> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    creator_user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    number_in_job: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    original_attempt_run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .lazy(() => unmarshalRunStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    schedule: z
      .lazy(() => unmarshalCronScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cluster_spec: z
      .lazy(() => unmarshalClusterSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cluster_instance: z
      .lazy(() => unmarshalClusterInstanceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_parameters: z
      .array(z.lazy(() => unmarshalRun_JobLevelParametersSchema))
      .nullish()
      .transform(v => v ?? undefined),
    overriding_parameters: z
      .lazy(() => unmarshalRunParametersSchema)
      .nullish()
      .transform(v => v ?? undefined),
    trigger: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    trigger_info: z
      .lazy(() => unmarshalRunTriggerInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_page_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tasks: z
      .array(z.lazy(() => unmarshalRunTaskSchema))
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    attempt_number: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    job_clusters: z
      .array(z.lazy(() => unmarshalJobClusterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    git_source: z
      .lazy(() => unmarshalGitSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    repair_history: z
      .array(z.lazy(() => unmarshalRepairSchema))
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalRunStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    has_more: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    effective_performance_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    duration_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    environment_variables: z
      .array(z.lazy(() => unmarshalJobEnvironmentVariablesSchema))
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
    start_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    setup_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    execution_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    cleanup_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    end_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    run_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    queue_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
    runId: d.run_id,
    creatorUserName: d.creator_user_name,
    numberInJob: d.number_in_job,
    originalAttemptRunId: d.original_attempt_run_id,
    state: d.state,
    schedule: d.schedule,
    clusterSpec: d.cluster_spec,
    clusterInstance: d.cluster_instance,
    jobParameters: d.job_parameters,
    overridingParameters: d.overriding_parameters,
    trigger: d.trigger,
    triggerInfo: d.trigger_info,
    runName: d.run_name,
    runPageUrl: d.run_page_url,
    runType: d.run_type,
    tasks: d.tasks,
    description: d.description,
    attemptNumber: d.attempt_number,
    jobClusters: d.job_clusters,
    gitSource: d.git_source,
    repairHistory: d.repair_history,
    status: d.status,
    jobRunId: d.job_run_id,
    hasMore: d.has_more,
    effectivePerformanceTarget: d.effective_performance_target,
    durationTarget: d.duration_target,
    effectiveUsagePolicyId: d.effective_usage_policy_id,
    environmentVariables: d.environment_variables,
    deploymentId: d.deployment_id,
    versionId: d.version_id,
    startTime: d.start_time,
    setupDuration: d.setup_duration,
    executionDuration: d.execution_duration,
    cleanupDuration: d.cleanup_duration,
    endTime: d.end_time,
    runDuration: d.run_duration,
    queueDuration: d.queue_duration,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalRun_JobLevelParametersSchema: z.ZodType<Run_JobLevelParameters> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default: z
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
      default: d.default,
      value: d.value,
    }));

export const unmarshalRunJobTaskSchema: z.ZodType<RunJobTask> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    job_parameters: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_params: z
      .lazy(() => unmarshalPipelineParametersSchema)
      .nullish()
      .transform(v => v ?? undefined),
    jar_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    notebook_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    python_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    spark_submit_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    python_named_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    sql_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    dbt_commands: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
    jobParameters: d.job_parameters,
    pipelineParams: d.pipeline_params,
    jarParams: d.jar_params,
    notebookParams: d.notebook_params,
    pythonParams: d.python_params,
    sparkSubmitParams: d.spark_submit_params,
    pythonNamedParams: d.python_named_params,
    sqlParams: d.sql_params,
    dbtCommands: d.dbt_commands,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalRunJobTask_RunJobTaskOutputSchema: z.ZodType<RunJobTask_RunJobTaskOutput> =
  z
    .object({
      run_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      runId: d.run_id,
    }));

export const unmarshalRunLifeCycleStateSchema: z.ZodType<RunLifeCycleState> =
  z.object({});

export const unmarshalRunLifecycleStateV2Schema: z.ZodType<RunLifecycleStateV2> =
  z.object({});

export const unmarshalRunNowRequestSchema: z.ZodType<RunNowRequest> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    job_parameters: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    idempotency_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    queue: z
      .lazy(() => unmarshalQueueSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    only: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    performance_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    duration_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_params: z
      .lazy(() => unmarshalPipelineParametersSchema)
      .nullish()
      .transform(v => v ?? undefined),
    jar_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    notebook_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    python_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    spark_submit_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    python_named_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    sql_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    dbt_commands: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
    jobParameters: d.job_parameters,
    idempotencyToken: d.idempotency_token,
    queue: d.queue,
    only: d.only,
    performanceTarget: d.performance_target,
    durationTarget: d.duration_target,
    pipelineParams: d.pipeline_params,
    jarParams: d.jar_params,
    notebookParams: d.notebook_params,
    pythonParams: d.python_params,
    sparkSubmitParams: d.spark_submit_params,
    pythonNamedParams: d.python_named_params,
    sqlParams: d.sql_params,
    dbtCommands: d.dbt_commands,
  }));

export const unmarshalRunNowResponseSchema: z.ZodType<RunNowResponse> = z
  .object({
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    number_in_job: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    numberInJob: d.number_in_job,
  }));

export const unmarshalRunParametersSchema: z.ZodType<RunParameters> = z
  .object({
    pipeline_params: z
      .lazy(() => unmarshalPipelineParametersSchema)
      .nullish()
      .transform(v => v ?? undefined),
    jar_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    notebook_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    python_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    spark_submit_params: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    python_named_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    sql_params: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    dbt_commands: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    pipelineParams: d.pipeline_params,
    jarParams: d.jar_params,
    notebookParams: d.notebook_params,
    pythonParams: d.python_params,
    sparkSubmitParams: d.spark_submit_params,
    pythonNamedParams: d.python_named_params,
    sqlParams: d.sql_params,
    dbtCommands: d.dbt_commands,
  }));

export const unmarshalRunResultStateSchema: z.ZodType<RunResultState> =
  z.object({});

export const unmarshalRunStateSchema: z.ZodType<RunState> = z
  .object({
    life_cycle_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    result_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    state_message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    user_cancelled_or_timedout: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    queue_reason: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    lifeCycleState: d.life_cycle_state,
    resultState: d.result_state,
    stateMessage: d.state_message,
    userCancelledOrTimedout: d.user_cancelled_or_timedout,
    queueReason: d.queue_reason,
  }));

export const unmarshalRunStatusSchema: z.ZodType<RunStatus> = z
  .object({
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    termination_details: z
      .lazy(() => unmarshalTerminationDetailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    queue_details: z
      .lazy(() => unmarshalQueueDetailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    state: d.state,
    terminationDetails: d.termination_details,
    queueDetails: d.queue_details,
  }));

export const unmarshalRunTaskSchema: z.ZodType<RunTask> = z
  .object({
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .lazy(() => unmarshalRunStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_page_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cluster_instance: z
      .lazy(() => unmarshalClusterInstanceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    attempt_number: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    git_source: z
      .lazy(() => unmarshalGitSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    resolved_values: z
      .lazy(() => unmarshalResolvedValuesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalRunStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    effective_performance_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    task_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    depends_on: z
      .array(z.lazy(() => unmarshalTaskDependencySchema))
      .nullish()
      .transform(v => v ?? undefined),
    run_if: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timeout_seconds: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    email_notifications: z
      .lazy(() => unmarshalJobEmailNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    health: z
      .lazy(() => unmarshalJobsHealthRulesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    notification_settings: z
      .lazy(() => unmarshalNotificationSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    webhook_notifications: z
      .lazy(() => unmarshalWebhookNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    environment_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    disabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    compute: z
      .lazy(() => unmarshalComputeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    environment_variables_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    notebook_task: z
      .lazy(() => unmarshalNotebookTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_jar_task: z
      .lazy(() => unmarshalSparkJarTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_python_task: z
      .lazy(() => unmarshalSparkPythonTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_submit_task: z
      .lazy(() => unmarshalSparkSubmitTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_task: z
      .lazy(() => unmarshalPipelineTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    python_wheel_task: z
      .lazy(() => unmarshalPythonWheelTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dbt_task: z
      .lazy(() => unmarshalDbtTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sql_task: z
      .lazy(() => unmarshalSqlTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_job_task: z
      .lazy(() => unmarshalRunJobTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    condition_task: z
      .lazy(() => unmarshalConditionTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    for_each_task: z
      .lazy(() => unmarshalForEachTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    clean_rooms_notebook_task: z
      .lazy(() => unmarshalCleanRoomsNotebookTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    gen_ai_compute_task: z
      .lazy(() => unmarshalGenAiComputeTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    alert_task: z
      .lazy(() => unmarshalAlertTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    power_bi_task: z
      .lazy(() => unmarshalPowerBiTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dashboard_task: z
      .lazy(() => unmarshalDashboardTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dbt_cloud_task: z
      .lazy(() => unmarshalDbtCloudTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dbt_platform_task: z
      .lazy(() => unmarshalDbtPlatformTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    python_operator_task: z
      .lazy(() => unmarshalPythonOperatorTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ai_runtime_task: z
      .lazy(() => unmarshalAiRuntimeTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ai_function_task: z
      .lazy(() => unmarshalAiFunctionTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    existing_cluster_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    new_cluster: z
      .lazy(() => unmarshalClusterSpec_NewClusterSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_cluster_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    libraries: z
      .array(z.lazy(() => unmarshalLibrarySchema))
      .nullish()
      .transform(v => v ?? undefined),
    max_retries: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    min_retry_interval_millis: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    retry_on_timeout: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    disable_auto_optimization: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    start_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    setup_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    execution_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    cleanup_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    end_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    run_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    queue_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.notebook_task,
        d.spark_jar_task,
        d.spark_python_task,
        d.spark_submit_task,
        d.pipeline_task,
        d.python_wheel_task,
        d.dbt_task,
        d.sql_task,
        d.run_job_task,
        d.condition_task,
        d.for_each_task,
        d.clean_rooms_notebook_task,
        d.gen_ai_compute_task,
        d.alert_task,
        d.power_bi_task,
        d.dashboard_task,
        d.dbt_cloud_task,
        d.dbt_platform_task,
        d.python_operator_task,
        d.ai_runtime_task,
        d.ai_function_task,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'RunTask.Task: multiple oneof members set'}
  )
  .refine(
    d =>
      [d.existing_cluster_id, d.new_cluster, d.job_cluster_key].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'RunTask.Spec: multiple oneof members set'}
  )
  .transform(d => ({
    runId: d.run_id,
    state: d.state,
    runPageUrl: d.run_page_url,
    clusterInstance: d.cluster_instance,
    attemptNumber: d.attempt_number,
    gitSource: d.git_source,
    resolvedValues: d.resolved_values,
    status: d.status,
    effectivePerformanceTarget: d.effective_performance_target,
    taskKey: d.task_key,
    description: d.description,
    dependsOn: d.depends_on,
    runIf: d.run_if,
    timeoutSeconds: d.timeout_seconds,
    emailNotifications: d.email_notifications,
    health: d.health,
    notificationSettings: d.notification_settings,
    webhookNotifications: d.webhook_notifications,
    environmentRef:
      d.environment_key !== undefined
        ? {$case: 'environmentKey' as const, environmentKey: d.environment_key}
        : undefined,
    disabled: d.disabled,
    compute: d.compute,
    environmentVariablesKey: d.environment_variables_key,
    task:
      d.notebook_task !== undefined
        ? {$case: 'notebookTask' as const, notebookTask: d.notebook_task}
        : d.spark_jar_task !== undefined
          ? {$case: 'sparkJarTask' as const, sparkJarTask: d.spark_jar_task}
          : d.spark_python_task !== undefined
            ? {
                $case: 'sparkPythonTask' as const,
                sparkPythonTask: d.spark_python_task,
              }
            : d.spark_submit_task !== undefined
              ? {
                  $case: 'sparkSubmitTask' as const,
                  sparkSubmitTask: d.spark_submit_task,
                }
              : d.pipeline_task !== undefined
                ? {
                    $case: 'pipelineTask' as const,
                    pipelineTask: d.pipeline_task,
                  }
                : d.python_wheel_task !== undefined
                  ? {
                      $case: 'pythonWheelTask' as const,
                      pythonWheelTask: d.python_wheel_task,
                    }
                  : d.dbt_task !== undefined
                    ? {$case: 'dbtTask' as const, dbtTask: d.dbt_task}
                    : d.sql_task !== undefined
                      ? {$case: 'sqlTask' as const, sqlTask: d.sql_task}
                      : d.run_job_task !== undefined
                        ? {
                            $case: 'runJobTask' as const,
                            runJobTask: d.run_job_task,
                          }
                        : d.condition_task !== undefined
                          ? {
                              $case: 'conditionTask' as const,
                              conditionTask: d.condition_task,
                            }
                          : d.for_each_task !== undefined
                            ? {
                                $case: 'forEachTask' as const,
                                forEachTask: d.for_each_task,
                              }
                            : d.clean_rooms_notebook_task !== undefined
                              ? {
                                  $case: 'cleanRoomsNotebookTask' as const,
                                  cleanRoomsNotebookTask:
                                    d.clean_rooms_notebook_task,
                                }
                              : d.gen_ai_compute_task !== undefined
                                ? {
                                    $case: 'genAiComputeTask' as const,
                                    genAiComputeTask: d.gen_ai_compute_task,
                                  }
                                : d.alert_task !== undefined
                                  ? {
                                      $case: 'alertTask' as const,
                                      alertTask: d.alert_task,
                                    }
                                  : d.power_bi_task !== undefined
                                    ? {
                                        $case: 'powerBiTask' as const,
                                        powerBiTask: d.power_bi_task,
                                      }
                                    : d.dashboard_task !== undefined
                                      ? {
                                          $case: 'dashboardTask' as const,
                                          dashboardTask: d.dashboard_task,
                                        }
                                      : d.dbt_cloud_task !== undefined
                                        ? {
                                            $case: 'dbtCloudTask' as const,
                                            dbtCloudTask: d.dbt_cloud_task,
                                          }
                                        : d.dbt_platform_task !== undefined
                                          ? {
                                              $case: 'dbtPlatformTask' as const,
                                              dbtPlatformTask:
                                                d.dbt_platform_task,
                                            }
                                          : d.python_operator_task !== undefined
                                            ? {
                                                $case:
                                                  'pythonOperatorTask' as const,
                                                pythonOperatorTask:
                                                  d.python_operator_task,
                                              }
                                            : d.ai_runtime_task !== undefined
                                              ? {
                                                  $case:
                                                    'aiRuntimeTask' as const,
                                                  aiRuntimeTask:
                                                    d.ai_runtime_task,
                                                }
                                              : d.ai_function_task !== undefined
                                                ? {
                                                    $case:
                                                      'aiFunctionTask' as const,
                                                    aiFunctionTask:
                                                      d.ai_function_task,
                                                  }
                                                : undefined,
    spec:
      d.existing_cluster_id !== undefined
        ? {
            $case: 'existingClusterId' as const,
            existingClusterId: d.existing_cluster_id,
          }
        : d.new_cluster !== undefined
          ? {$case: 'newCluster' as const, newCluster: d.new_cluster}
          : d.job_cluster_key !== undefined
            ? {
                $case: 'jobClusterKey' as const,
                jobClusterKey: d.job_cluster_key,
              }
            : undefined,
    libraries: d.libraries,
    maxRetries: d.max_retries,
    minRetryIntervalMillis: d.min_retry_interval_millis,
    retryOnTimeout: d.retry_on_timeout,
    disableAutoOptimization: d.disable_auto_optimization,
    startTime: d.start_time,
    setupDuration: d.setup_duration,
    executionDuration: d.execution_duration,
    cleanupDuration: d.cleanup_duration,
    endTime: d.end_time,
    runDuration: d.run_duration,
    queueDuration: d.queue_duration,
  }));

export const unmarshalRunTaskSettingsSchema: z.ZodType<RunTaskSettings> = z
  .object({
    task_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    depends_on: z
      .array(z.lazy(() => unmarshalTaskDependencySchema))
      .nullish()
      .transform(v => v ?? undefined),
    run_if: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timeout_seconds: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    email_notifications: z
      .lazy(() => unmarshalJobEmailNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    health: z
      .lazy(() => unmarshalJobsHealthRulesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    notification_settings: z
      .lazy(() => unmarshalNotificationSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    webhook_notifications: z
      .lazy(() => unmarshalWebhookNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    environment_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    disabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    compute: z
      .lazy(() => unmarshalComputeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    environment_variables_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    notebook_task: z
      .lazy(() => unmarshalNotebookTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_jar_task: z
      .lazy(() => unmarshalSparkJarTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_python_task: z
      .lazy(() => unmarshalSparkPythonTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_submit_task: z
      .lazy(() => unmarshalSparkSubmitTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_task: z
      .lazy(() => unmarshalPipelineTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    python_wheel_task: z
      .lazy(() => unmarshalPythonWheelTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dbt_task: z
      .lazy(() => unmarshalDbtTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sql_task: z
      .lazy(() => unmarshalSqlTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_job_task: z
      .lazy(() => unmarshalRunJobTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    condition_task: z
      .lazy(() => unmarshalConditionTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    for_each_task: z
      .lazy(() => unmarshalForEachTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    clean_rooms_notebook_task: z
      .lazy(() => unmarshalCleanRoomsNotebookTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    gen_ai_compute_task: z
      .lazy(() => unmarshalGenAiComputeTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    alert_task: z
      .lazy(() => unmarshalAlertTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    power_bi_task: z
      .lazy(() => unmarshalPowerBiTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dashboard_task: z
      .lazy(() => unmarshalDashboardTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dbt_cloud_task: z
      .lazy(() => unmarshalDbtCloudTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dbt_platform_task: z
      .lazy(() => unmarshalDbtPlatformTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    python_operator_task: z
      .lazy(() => unmarshalPythonOperatorTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ai_runtime_task: z
      .lazy(() => unmarshalAiRuntimeTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ai_function_task: z
      .lazy(() => unmarshalAiFunctionTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    existing_cluster_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    new_cluster: z
      .lazy(() => unmarshalClusterSpec_NewClusterSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_cluster_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    libraries: z
      .array(z.lazy(() => unmarshalLibrarySchema))
      .nullish()
      .transform(v => v ?? undefined),
    max_retries: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    min_retry_interval_millis: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    retry_on_timeout: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    disable_auto_optimization: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.notebook_task,
        d.spark_jar_task,
        d.spark_python_task,
        d.spark_submit_task,
        d.pipeline_task,
        d.python_wheel_task,
        d.dbt_task,
        d.sql_task,
        d.run_job_task,
        d.condition_task,
        d.for_each_task,
        d.clean_rooms_notebook_task,
        d.gen_ai_compute_task,
        d.alert_task,
        d.power_bi_task,
        d.dashboard_task,
        d.dbt_cloud_task,
        d.dbt_platform_task,
        d.python_operator_task,
        d.ai_runtime_task,
        d.ai_function_task,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'RunTaskSettings.Task: multiple oneof members set'}
  )
  .refine(
    d =>
      [d.existing_cluster_id, d.new_cluster, d.job_cluster_key].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'RunTaskSettings.Spec: multiple oneof members set'}
  )
  .transform(d => ({
    taskKey: d.task_key,
    description: d.description,
    dependsOn: d.depends_on,
    runIf: d.run_if,
    timeoutSeconds: d.timeout_seconds,
    emailNotifications: d.email_notifications,
    health: d.health,
    notificationSettings: d.notification_settings,
    webhookNotifications: d.webhook_notifications,
    environmentRef:
      d.environment_key !== undefined
        ? {$case: 'environmentKey' as const, environmentKey: d.environment_key}
        : undefined,
    disabled: d.disabled,
    compute: d.compute,
    environmentVariablesKey: d.environment_variables_key,
    task:
      d.notebook_task !== undefined
        ? {$case: 'notebookTask' as const, notebookTask: d.notebook_task}
        : d.spark_jar_task !== undefined
          ? {$case: 'sparkJarTask' as const, sparkJarTask: d.spark_jar_task}
          : d.spark_python_task !== undefined
            ? {
                $case: 'sparkPythonTask' as const,
                sparkPythonTask: d.spark_python_task,
              }
            : d.spark_submit_task !== undefined
              ? {
                  $case: 'sparkSubmitTask' as const,
                  sparkSubmitTask: d.spark_submit_task,
                }
              : d.pipeline_task !== undefined
                ? {
                    $case: 'pipelineTask' as const,
                    pipelineTask: d.pipeline_task,
                  }
                : d.python_wheel_task !== undefined
                  ? {
                      $case: 'pythonWheelTask' as const,
                      pythonWheelTask: d.python_wheel_task,
                    }
                  : d.dbt_task !== undefined
                    ? {$case: 'dbtTask' as const, dbtTask: d.dbt_task}
                    : d.sql_task !== undefined
                      ? {$case: 'sqlTask' as const, sqlTask: d.sql_task}
                      : d.run_job_task !== undefined
                        ? {
                            $case: 'runJobTask' as const,
                            runJobTask: d.run_job_task,
                          }
                        : d.condition_task !== undefined
                          ? {
                              $case: 'conditionTask' as const,
                              conditionTask: d.condition_task,
                            }
                          : d.for_each_task !== undefined
                            ? {
                                $case: 'forEachTask' as const,
                                forEachTask: d.for_each_task,
                              }
                            : d.clean_rooms_notebook_task !== undefined
                              ? {
                                  $case: 'cleanRoomsNotebookTask' as const,
                                  cleanRoomsNotebookTask:
                                    d.clean_rooms_notebook_task,
                                }
                              : d.gen_ai_compute_task !== undefined
                                ? {
                                    $case: 'genAiComputeTask' as const,
                                    genAiComputeTask: d.gen_ai_compute_task,
                                  }
                                : d.alert_task !== undefined
                                  ? {
                                      $case: 'alertTask' as const,
                                      alertTask: d.alert_task,
                                    }
                                  : d.power_bi_task !== undefined
                                    ? {
                                        $case: 'powerBiTask' as const,
                                        powerBiTask: d.power_bi_task,
                                      }
                                    : d.dashboard_task !== undefined
                                      ? {
                                          $case: 'dashboardTask' as const,
                                          dashboardTask: d.dashboard_task,
                                        }
                                      : d.dbt_cloud_task !== undefined
                                        ? {
                                            $case: 'dbtCloudTask' as const,
                                            dbtCloudTask: d.dbt_cloud_task,
                                          }
                                        : d.dbt_platform_task !== undefined
                                          ? {
                                              $case: 'dbtPlatformTask' as const,
                                              dbtPlatformTask:
                                                d.dbt_platform_task,
                                            }
                                          : d.python_operator_task !== undefined
                                            ? {
                                                $case:
                                                  'pythonOperatorTask' as const,
                                                pythonOperatorTask:
                                                  d.python_operator_task,
                                              }
                                            : d.ai_runtime_task !== undefined
                                              ? {
                                                  $case:
                                                    'aiRuntimeTask' as const,
                                                  aiRuntimeTask:
                                                    d.ai_runtime_task,
                                                }
                                              : d.ai_function_task !== undefined
                                                ? {
                                                    $case:
                                                      'aiFunctionTask' as const,
                                                    aiFunctionTask:
                                                      d.ai_function_task,
                                                  }
                                                : undefined,
    spec:
      d.existing_cluster_id !== undefined
        ? {
            $case: 'existingClusterId' as const,
            existingClusterId: d.existing_cluster_id,
          }
        : d.new_cluster !== undefined
          ? {$case: 'newCluster' as const, newCluster: d.new_cluster}
          : d.job_cluster_key !== undefined
            ? {
                $case: 'jobClusterKey' as const,
                jobClusterKey: d.job_cluster_key,
              }
            : undefined,
    libraries: d.libraries,
    maxRetries: d.max_retries,
    minRetryIntervalMillis: d.min_retry_interval_millis,
    retryOnTimeout: d.retry_on_timeout,
    disableAutoOptimization: d.disable_auto_optimization,
  }));

export const unmarshalRunTriggerInfoSchema: z.ZodType<RunTriggerInfo> = z
  .object({
    sql_condition: z
      .lazy(() => unmarshalSqlConditionRunInfoDetailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_completion: z
      .lazy(() => unmarshalJobCompletionTriggerRunInfoDetailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    sqlCondition: d.sql_condition,
    jobCompletion: d.job_completion,
    runId: d.run_id,
  }));

export const unmarshalS3StorageInfoSchema: z.ZodType<S3StorageInfo> = z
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

export const unmarshalScheduleTriggerStateSchema: z.ZodType<ScheduleTriggerState> =
  z.object({});

export const unmarshalSparkJarTaskSchema: z.ZodType<SparkJarTask> = z
  .object({
    jar_uri: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    main_class_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parameters: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    run_as_repl: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jarUri: d.jar_uri,
    mainClassName: d.main_class_name,
    parameters: d.parameters,
    runAsRepl: d.run_as_repl,
  }));

export const unmarshalSparkPythonTaskSchema: z.ZodType<SparkPythonTask> = z
  .object({
    python_file: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parameters: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    source: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    pythonFile: d.python_file,
    parameters: d.parameters,
    source: d.source,
  }));

export const unmarshalSparkSubmitTaskSchema: z.ZodType<SparkSubmitTask> = z
  .object({
    parameters: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    parameters: d.parameters,
  }));

export const unmarshalSparseCheckoutSchema: z.ZodType<SparseCheckout> = z
  .object({
    patterns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    patterns: d.patterns,
  }));

export const unmarshalSqlAlertStateSchema: z.ZodType<SqlAlertState> = z.object(
  {}
);

export const unmarshalSqlConditionConfigurationSchema: z.ZodType<SqlConditionConfiguration> =
  z
    .object({
      sql_query_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      trigger_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      file: z
        .lazy(() => unmarshalSqlConditionFileSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sqlQueryId: d.sql_query_id,
      warehouseId: d.warehouse_id,
      triggerMode: d.trigger_mode,
      file: d.file,
    }));

export const unmarshalSqlConditionFileSchema: z.ZodType<SqlConditionFile> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
    source: d.source,
  }));

export const unmarshalSqlConditionRunInfoDetailsSchema: z.ZodType<SqlConditionRunInfoDetails> =
  z
    .object({
      condition_evaluation_sql_statement_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      condition_evaluation_satisfied: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      condition_evaluation_sql_session_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      conditionEvaluationSqlStatementId:
        d.condition_evaluation_sql_statement_id,
      conditionEvaluationSatisfied: d.condition_evaluation_satisfied,
      conditionEvaluationSqlSessionId: d.condition_evaluation_sql_session_id,
    }));

export const unmarshalSqlConditionStateSchema: z.ZodType<SqlConditionState> = z
  .object({
    latest_condition_evaluation_sql_statement_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    latest_condition_evaluation_satisfied: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    latest_condition_evaluation_sql_session_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    latestConditionEvaluationSqlStatementId:
      d.latest_condition_evaluation_sql_statement_id,
    latestConditionEvaluationSatisfied: d.latest_condition_evaluation_satisfied,
    latestConditionEvaluationSqlSessionId:
      d.latest_condition_evaluation_sql_session_id,
  }));

export const unmarshalSqlStatementQueryResultSchema: z.ZodType<SqlStatementQueryResult> =
  z
    .object({
      columns: z
        .array(z.lazy(() => unmarshalSqlStatementQueryResult_ColumnSchema))
        .nullish()
        .transform(v => v ?? undefined),
      rows: z
        .array(z.lazy(() => unmarshalSqlStatementQueryResult_RowSchema))
        .nullish()
        .transform(v => v ?? undefined),
      truncated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      columns: d.columns,
      rows: d.rows,
      truncated: d.truncated,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSqlStatementQueryResult_ColumnSchema: z.ZodType<SqlStatementQueryResult_Column> =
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

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSqlStatementQueryResult_RowSchema: z.ZodType<SqlStatementQueryResult_Row> =
  z
    .object({
      values: z
        .array(
          z.lazy(() => unmarshalSqlStatementQueryResult_Row_RowValueSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      values: d.values,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSqlStatementQueryResult_Row_RowValueSchema: z.ZodType<SqlStatementQueryResult_Row_RowValue> =
  z
    .object({
      string_value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      stringValue: d.string_value,
    }));

export const unmarshalSqlTaskSchema: z.ZodType<SqlTask> = z
  .object({
    parameters: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    query: z
      .lazy(() => unmarshalSqlTaskQuerySchema)
      .nullish()
      .transform(v => v ?? undefined),
    dashboard: z
      .lazy(() => unmarshalSqlTaskDashboardSchema)
      .nullish()
      .transform(v => v ?? undefined),
    alert: z
      .lazy(() => unmarshalSqlTaskAlertSchema)
      .nullish()
      .transform(v => v ?? undefined),
    file: z
      .lazy(() => unmarshalSqlTaskFileSchema)
      .nullish()
      .transform(v => v ?? undefined),
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.query, d.dashboard, d.alert, d.file].filter(v => v !== undefined)
        .length <= 1,
    {message: 'SqlTask.SqlTaskType: multiple oneof members set'}
  )
  .transform(d => ({
    parameters: d.parameters,
    sqlTaskType:
      d.query !== undefined
        ? {$case: 'query' as const, query: d.query}
        : d.dashboard !== undefined
          ? {$case: 'dashboard' as const, dashboard: d.dashboard}
          : d.alert !== undefined
            ? {$case: 'alert' as const, alert: d.alert}
            : d.file !== undefined
              ? {$case: 'file' as const, file: d.file}
              : undefined,
    warehouseId: d.warehouse_id,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSqlTask_SqlAlertOutputSchema: z.ZodType<SqlTask_SqlAlertOutput> =
  z
    .object({
      query_text: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sql_statements: z
        .array(z.lazy(() => unmarshalSqlTask_SqlStatementOutputSchema))
        .nullish()
        .transform(v => v ?? undefined),
      output_link: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      alert_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      queryText: d.query_text,
      sqlStatements: d.sql_statements,
      outputLink: d.output_link,
      warehouseId: d.warehouse_id,
      alertState: d.alert_state,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSqlTask_SqlDashboardOutputSchema: z.ZodType<SqlTask_SqlDashboardOutput> =
  z
    .object({
      widgets: z
        .array(z.lazy(() => unmarshalSqlTask_SqlDashboardWidgetOutputSchema))
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      widgets: d.widgets,
      warehouseId: d.warehouse_id,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSqlTask_SqlDashboardWidgetOutputSchema: z.ZodType<SqlTask_SqlDashboardWidgetOutput> =
  z
    .object({
      widget_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      widget_title: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      output_link: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      error: z
        .lazy(() => unmarshalSqlTask_SqlOutputErrorSchema)
        .nullish()
        .transform(v => v ?? undefined),
      start_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      end_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      widgetId: d.widget_id,
      widgetTitle: d.widget_title,
      outputLink: d.output_link,
      status: d.status,
      error: d.error,
      startTime: d.start_time,
      endTime: d.end_time,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSqlTask_SqlFileOutputSchema: z.ZodType<SqlTask_SqlFileOutput> =
  z
    .object({
      query_text: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sql_statements: z
        .array(z.lazy(() => unmarshalSqlTask_SqlStatementOutputSchema))
        .nullish()
        .transform(v => v ?? undefined),
      query_result: z
        .lazy(() => unmarshalSqlStatementQueryResultSchema)
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      queryText: d.query_text,
      sqlStatements: d.sql_statements,
      queryResult: d.query_result,
      warehouseId: d.warehouse_id,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSqlTask_SqlOutputSchema: z.ZodType<SqlTask_SqlOutput> = z
  .object({
    query_output: z
      .lazy(() => unmarshalSqlTask_SqlQueryOutputSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dashboard_output: z
      .lazy(() => unmarshalSqlTask_SqlDashboardOutputSchema)
      .nullish()
      .transform(v => v ?? undefined),
    alert_output: z
      .lazy(() => unmarshalSqlTask_SqlAlertOutputSchema)
      .nullish()
      .transform(v => v ?? undefined),
    file_output: z
      .lazy(() => unmarshalSqlTask_SqlFileOutputSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.query_output,
        d.dashboard_output,
        d.alert_output,
        d.file_output,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'SqlTask_SqlOutput.SqlOutputType: multiple oneof members set'}
  )
  .transform(d => ({
    sqlOutputType:
      d.query_output !== undefined
        ? {$case: 'queryOutput' as const, queryOutput: d.query_output}
        : d.dashboard_output !== undefined
          ? {
              $case: 'dashboardOutput' as const,
              dashboardOutput: d.dashboard_output,
            }
          : d.alert_output !== undefined
            ? {$case: 'alertOutput' as const, alertOutput: d.alert_output}
            : d.file_output !== undefined
              ? {$case: 'fileOutput' as const, fileOutput: d.file_output}
              : undefined,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSqlTask_SqlOutputErrorSchema: z.ZodType<SqlTask_SqlOutputError> =
  z
    .object({
      message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      message: d.message,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSqlTask_SqlQueryOutputSchema: z.ZodType<SqlTask_SqlQueryOutput> =
  z
    .object({
      query_text: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sql_statements: z
        .array(z.lazy(() => unmarshalSqlTask_SqlStatementOutputSchema))
        .nullish()
        .transform(v => v ?? undefined),
      output_link: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      queryText: d.query_text,
      endpointId: d.endpoint_id,
      sqlStatements: d.sql_statements,
      outputLink: d.output_link,
      warehouseId: d.warehouse_id,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSqlTask_SqlStatementOutputSchema: z.ZodType<SqlTask_SqlStatementOutput> =
  z
    .object({
      lookup_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      lookupKey: d.lookup_key,
    }));

export const unmarshalSqlTaskAlertSchema: z.ZodType<SqlTaskAlert> = z
  .object({
    alert_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subscriptions: z
      .array(z.lazy(() => unmarshalSqlTaskSubscriptionSchema))
      .nullish()
      .transform(v => v ?? undefined),
    pause_subscriptions: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    alertId: d.alert_id,
    subscriptions: d.subscriptions,
    pauseSubscriptions: d.pause_subscriptions,
  }));

export const unmarshalSqlTaskDashboardSchema: z.ZodType<SqlTaskDashboard> = z
  .object({
    dashboard_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subscriptions: z
      .array(z.lazy(() => unmarshalSqlTaskSubscriptionSchema))
      .nullish()
      .transform(v => v ?? undefined),
    custom_subject: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pause_subscriptions: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    dashboardId: d.dashboard_id,
    subscriptions: d.subscriptions,
    customSubject: d.custom_subject,
    pauseSubscriptions: d.pause_subscriptions,
  }));

export const unmarshalSqlTaskFileSchema: z.ZodType<SqlTaskFile> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
    source: d.source,
  }));

export const unmarshalSqlTaskQuerySchema: z.ZodType<SqlTaskQuery> = z
  .object({
    query_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    queryType:
      d.query_id !== undefined
        ? {$case: 'queryId' as const, queryId: d.query_id}
        : undefined,
  }));

export const unmarshalSqlTaskSubscriptionSchema: z.ZodType<SqlTaskSubscription> =
  z
    .object({
      user_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.user_name, d.destination_id].filter(v => v !== undefined).length <=
        1,
      {
        message:
          'SqlTaskSubscription.SubscriptionType: multiple oneof members set',
      }
    )
    .transform(d => ({
      subscriptionType:
        d.user_name !== undefined
          ? {$case: 'userName' as const, userName: d.user_name}
          : d.destination_id !== undefined
            ? {$case: 'destinationId' as const, destinationId: d.destination_id}
            : undefined,
    }));

export const unmarshalSubmitRunRequestSchema: z.ZodType<SubmitRunRequest> = z
  .object({
    access_control_list: z
      .array(z.lazy(() => unmarshalAccessControlRequestSchema))
      .nullish()
      .transform(v => v ?? undefined),
    queue: z
      .lazy(() => unmarshalQueueSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_as: z
      .lazy(() => unmarshalJobRunAsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timeout_seconds: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    health: z
      .lazy(() => unmarshalJobsHealthRulesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    idempotency_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tasks: z
      .array(z.lazy(() => unmarshalRunTaskSettingsSchema))
      .nullish()
      .transform(v => v ?? undefined),
    git_source: z
      .lazy(() => unmarshalGitSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    webhook_notifications: z
      .lazy(() => unmarshalWebhookNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    email_notifications: z
      .lazy(() => unmarshalJobEmailNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    notification_settings: z
      .lazy(() => unmarshalNotificationSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    environments: z
      .array(z.lazy(() => unmarshalJobEnvironmentSchema))
      .nullish()
      .transform(v => v ?? undefined),
    budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    environment_variables: z
      .array(z.lazy(() => unmarshalJobEnvironmentVariablesSchema))
      .nullish()
      .transform(v => v ?? undefined),
    performance_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    duration_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    accessControlList: d.access_control_list,
    queue: d.queue,
    runAs: d.run_as,
    runName: d.run_name,
    timeoutSeconds: d.timeout_seconds,
    health: d.health,
    idempotencyToken: d.idempotency_token,
    tasks: d.tasks,
    gitSource: d.git_source,
    webhookNotifications: d.webhook_notifications,
    emailNotifications: d.email_notifications,
    notificationSettings: d.notification_settings,
    environments: d.environments,
    budgetPolicyId: d.budget_policy_id,
    usagePolicyId: d.usage_policy_id,
    environmentVariables: d.environment_variables,
    performanceTarget: d.performance_target,
    durationTarget: d.duration_target,
  }));

export const unmarshalSubmitRunResponseSchema: z.ZodType<SubmitRunResponse> = z
  .object({
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
  }));

export const unmarshalSubscriptionSchema: z.ZodType<Subscription> = z
  .object({
    subscribers: z
      .array(z.lazy(() => unmarshalSubscription_SubscriberSchema))
      .nullish()
      .transform(v => v ?? undefined),
    paused: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    custom_subject: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    attachment: z
      .lazy(() => unmarshalSubscription_AttachmentSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    subscribers: d.subscribers,
    paused: d.paused,
    customSubject: d.custom_subject,
    attachment: d.attachment,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSubscription_AttachmentSchema: z.ZodType<Subscription_Attachment> =
  z
    .object({
      data_attachment: z
        .lazy(() => unmarshalSubscription_Attachment_DataAttachmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      page_attachment: z
        .lazy(() => unmarshalSubscription_Attachment_PageAttachmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dataAttachment: d.data_attachment,
      pageAttachment: d.page_attachment,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSubscription_Attachment_DataAttachmentSchema: z.ZodType<Subscription_Attachment_DataAttachment> =
  z
    .object({
      widgets: z
        .array(
          z.lazy(
            () => unmarshalSubscription_Attachment_DataAttachment_WidgetSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      file_format: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_applied_filters: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      widgets: d.widgets,
      fileFormat: d.file_format,
      includeAppliedFilters: d.include_applied_filters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSubscription_Attachment_DataAttachment_WidgetSchema: z.ZodType<Subscription_Attachment_DataAttachment_Widget> =
  z
    .object({
      page_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      widget_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageId: d.page_id,
      widgetId: d.widget_id,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSubscription_Attachment_PageAttachmentSchema: z.ZodType<Subscription_Attachment_PageAttachment> =
  z
    .object({
      page_selection: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageSelection: d.page_selection,
      pageIds: d.page_ids,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSubscription_SubscriberSchema: z.ZodType<Subscription_Subscriber> =
  z
    .object({
      user_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.user_name, d.destination_id].filter(v => v !== undefined).length <=
        1,
      {
        message:
          'Subscription_Subscriber.SubscriptionType: multiple oneof members set',
      }
    )
    .transform(d => ({
      subscriptionType:
        d.user_name !== undefined
          ? {$case: 'userName' as const, userName: d.user_name}
          : d.destination_id !== undefined
            ? {$case: 'destinationId' as const, destinationId: d.destination_id}
            : undefined,
    }));

export const unmarshalTableStateSchema: z.ZodType<TableState> = z
  .object({
    table_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    has_seen_updates: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tableName: d.table_name,
    hasSeenUpdates: d.has_seen_updates,
  }));

export const unmarshalTableTriggerConfigurationSchema: z.ZodType<TableTriggerConfiguration> =
  z
    .object({
      table_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      min_time_between_triggers_seconds: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      wait_after_last_change_seconds: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      condition: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tableNames: d.table_names,
      minTimeBetweenTriggersSeconds: d.min_time_between_triggers_seconds,
      waitAfterLastChangeSeconds: d.wait_after_last_change_seconds,
      condition: d.condition,
    }));

export const unmarshalTableTriggerStateSchema: z.ZodType<TableTriggerState> = z
  .object({
    last_seen_table_states: z
      .array(z.lazy(() => unmarshalTableStateSchema))
      .nullish()
      .transform(v => v ?? undefined),
    using_scalable_monitoring: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    lastSeenTableStates: d.last_seen_table_states,
    usingScalableMonitoring: d.using_scalable_monitoring,
  }));

export const unmarshalTaskDependencySchema: z.ZodType<TaskDependency> = z
  .object({
    task_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    outcome: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    taskKey: d.task_key,
    outcome: d.outcome,
  }));

export const unmarshalTaskSettingsSchema: z.ZodType<TaskSettings> = z
  .object({
    task_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    depends_on: z
      .array(z.lazy(() => unmarshalTaskDependencySchema))
      .nullish()
      .transform(v => v ?? undefined),
    run_if: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timeout_seconds: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    health: z
      .lazy(() => unmarshalJobsHealthRulesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    email_notifications: z
      .lazy(() => unmarshalJobEmailNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    notification_settings: z
      .lazy(() => unmarshalNotificationSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    webhook_notifications: z
      .lazy(() => unmarshalWebhookNotificationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    environment_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    disabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    compute: z
      .lazy(() => unmarshalComputeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    environment_variables_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    notebook_task: z
      .lazy(() => unmarshalNotebookTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_jar_task: z
      .lazy(() => unmarshalSparkJarTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_python_task: z
      .lazy(() => unmarshalSparkPythonTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spark_submit_task: z
      .lazy(() => unmarshalSparkSubmitTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_task: z
      .lazy(() => unmarshalPipelineTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    python_wheel_task: z
      .lazy(() => unmarshalPythonWheelTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dbt_task: z
      .lazy(() => unmarshalDbtTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sql_task: z
      .lazy(() => unmarshalSqlTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_job_task: z
      .lazy(() => unmarshalRunJobTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    condition_task: z
      .lazy(() => unmarshalConditionTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    for_each_task: z
      .lazy(() => unmarshalForEachTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    clean_rooms_notebook_task: z
      .lazy(() => unmarshalCleanRoomsNotebookTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    gen_ai_compute_task: z
      .lazy(() => unmarshalGenAiComputeTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    alert_task: z
      .lazy(() => unmarshalAlertTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    power_bi_task: z
      .lazy(() => unmarshalPowerBiTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dashboard_task: z
      .lazy(() => unmarshalDashboardTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dbt_cloud_task: z
      .lazy(() => unmarshalDbtCloudTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dbt_platform_task: z
      .lazy(() => unmarshalDbtPlatformTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    python_operator_task: z
      .lazy(() => unmarshalPythonOperatorTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ai_runtime_task: z
      .lazy(() => unmarshalAiRuntimeTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ai_function_task: z
      .lazy(() => unmarshalAiFunctionTaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
    existing_cluster_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    new_cluster: z
      .lazy(() => unmarshalClusterSpec_NewClusterSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_cluster_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    libraries: z
      .array(z.lazy(() => unmarshalLibrarySchema))
      .nullish()
      .transform(v => v ?? undefined),
    max_retries: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    min_retry_interval_millis: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    retry_on_timeout: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    disable_auto_optimization: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.notebook_task,
        d.spark_jar_task,
        d.spark_python_task,
        d.spark_submit_task,
        d.pipeline_task,
        d.python_wheel_task,
        d.dbt_task,
        d.sql_task,
        d.run_job_task,
        d.condition_task,
        d.for_each_task,
        d.clean_rooms_notebook_task,
        d.gen_ai_compute_task,
        d.alert_task,
        d.power_bi_task,
        d.dashboard_task,
        d.dbt_cloud_task,
        d.dbt_platform_task,
        d.python_operator_task,
        d.ai_runtime_task,
        d.ai_function_task,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'TaskSettings.Task: multiple oneof members set'}
  )
  .refine(
    d =>
      [d.existing_cluster_id, d.new_cluster, d.job_cluster_key].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'TaskSettings.Spec: multiple oneof members set'}
  )
  .transform(d => ({
    taskKey: d.task_key,
    dependsOn: d.depends_on,
    runIf: d.run_if,
    timeoutSeconds: d.timeout_seconds,
    health: d.health,
    emailNotifications: d.email_notifications,
    notificationSettings: d.notification_settings,
    webhookNotifications: d.webhook_notifications,
    description: d.description,
    environmentRef:
      d.environment_key !== undefined
        ? {$case: 'environmentKey' as const, environmentKey: d.environment_key}
        : undefined,
    disabled: d.disabled,
    compute: d.compute,
    environmentVariablesKey: d.environment_variables_key,
    task:
      d.notebook_task !== undefined
        ? {$case: 'notebookTask' as const, notebookTask: d.notebook_task}
        : d.spark_jar_task !== undefined
          ? {$case: 'sparkJarTask' as const, sparkJarTask: d.spark_jar_task}
          : d.spark_python_task !== undefined
            ? {
                $case: 'sparkPythonTask' as const,
                sparkPythonTask: d.spark_python_task,
              }
            : d.spark_submit_task !== undefined
              ? {
                  $case: 'sparkSubmitTask' as const,
                  sparkSubmitTask: d.spark_submit_task,
                }
              : d.pipeline_task !== undefined
                ? {
                    $case: 'pipelineTask' as const,
                    pipelineTask: d.pipeline_task,
                  }
                : d.python_wheel_task !== undefined
                  ? {
                      $case: 'pythonWheelTask' as const,
                      pythonWheelTask: d.python_wheel_task,
                    }
                  : d.dbt_task !== undefined
                    ? {$case: 'dbtTask' as const, dbtTask: d.dbt_task}
                    : d.sql_task !== undefined
                      ? {$case: 'sqlTask' as const, sqlTask: d.sql_task}
                      : d.run_job_task !== undefined
                        ? {
                            $case: 'runJobTask' as const,
                            runJobTask: d.run_job_task,
                          }
                        : d.condition_task !== undefined
                          ? {
                              $case: 'conditionTask' as const,
                              conditionTask: d.condition_task,
                            }
                          : d.for_each_task !== undefined
                            ? {
                                $case: 'forEachTask' as const,
                                forEachTask: d.for_each_task,
                              }
                            : d.clean_rooms_notebook_task !== undefined
                              ? {
                                  $case: 'cleanRoomsNotebookTask' as const,
                                  cleanRoomsNotebookTask:
                                    d.clean_rooms_notebook_task,
                                }
                              : d.gen_ai_compute_task !== undefined
                                ? {
                                    $case: 'genAiComputeTask' as const,
                                    genAiComputeTask: d.gen_ai_compute_task,
                                  }
                                : d.alert_task !== undefined
                                  ? {
                                      $case: 'alertTask' as const,
                                      alertTask: d.alert_task,
                                    }
                                  : d.power_bi_task !== undefined
                                    ? {
                                        $case: 'powerBiTask' as const,
                                        powerBiTask: d.power_bi_task,
                                      }
                                    : d.dashboard_task !== undefined
                                      ? {
                                          $case: 'dashboardTask' as const,
                                          dashboardTask: d.dashboard_task,
                                        }
                                      : d.dbt_cloud_task !== undefined
                                        ? {
                                            $case: 'dbtCloudTask' as const,
                                            dbtCloudTask: d.dbt_cloud_task,
                                          }
                                        : d.dbt_platform_task !== undefined
                                          ? {
                                              $case: 'dbtPlatformTask' as const,
                                              dbtPlatformTask:
                                                d.dbt_platform_task,
                                            }
                                          : d.python_operator_task !== undefined
                                            ? {
                                                $case:
                                                  'pythonOperatorTask' as const,
                                                pythonOperatorTask:
                                                  d.python_operator_task,
                                              }
                                            : d.ai_runtime_task !== undefined
                                              ? {
                                                  $case:
                                                    'aiRuntimeTask' as const,
                                                  aiRuntimeTask:
                                                    d.ai_runtime_task,
                                                }
                                              : d.ai_function_task !== undefined
                                                ? {
                                                    $case:
                                                      'aiFunctionTask' as const,
                                                    aiFunctionTask:
                                                      d.ai_function_task,
                                                  }
                                                : undefined,
    spec:
      d.existing_cluster_id !== undefined
        ? {
            $case: 'existingClusterId' as const,
            existingClusterId: d.existing_cluster_id,
          }
        : d.new_cluster !== undefined
          ? {$case: 'newCluster' as const, newCluster: d.new_cluster}
          : d.job_cluster_key !== undefined
            ? {
                $case: 'jobClusterKey' as const,
                jobClusterKey: d.job_cluster_key,
              }
            : undefined,
    libraries: d.libraries,
    maxRetries: d.max_retries,
    minRetryIntervalMillis: d.min_retry_interval_millis,
    retryOnTimeout: d.retry_on_timeout,
    disableAutoOptimization: d.disable_auto_optimization,
  }));

export const unmarshalTerminationCodeSchema: z.ZodType<TerminationCode> =
  z.object({});

export const unmarshalTerminationDetailsSchema: z.ZodType<TerminationDetails> =
  z
    .object({
      code: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      code: d.code,
      type: d.type,
      message: d.message,
    }));

export const unmarshalTerminationTypeSchema: z.ZodType<TerminationType> =
  z.object({});

export const unmarshalTriggerConfigurationSchema: z.ZodType<TriggerConfiguration> =
  z
    .object({
      pause_status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      periodic: z
        .lazy(() => unmarshalPeriodicTriggerConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      schedule: z
        .lazy(() => unmarshalCronTriggerConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      continuous: z
        .lazy(() => unmarshalContinuousTriggerConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      file_arrival: z
        .lazy(() => unmarshalFileArrivalTriggerConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      table_update: z
        .lazy(() => unmarshalTableTriggerConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      model: z
        .lazy(() => unmarshalModelTriggerConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      job_completion: z
        .lazy(() => unmarshalJobCompletionTriggerConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      sql_condition: z
        .lazy(() => unmarshalSqlConditionConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      overrides: z
        .lazy(() => unmarshalTriggerConfiguration_OverridesSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pauseStatus: d.pause_status,
      periodic: d.periodic,
      schedule: d.schedule,
      continuous: d.continuous,
      fileArrival: d.file_arrival,
      tableUpdate: d.table_update,
      model: d.model,
      jobCompletion: d.job_completion,
      sqlCondition: d.sql_condition,
      overrides: d.overrides,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalTriggerConfiguration_OverridesSchema: z.ZodType<TriggerConfiguration_Overrides> =
  z
    .object({
      job_parameters: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      jobParameters: d.job_parameters,
    }));

export const unmarshalTriggerDetailsSchema: z.ZodType<TriggerDetails> = z
  .object({
    state: z
      .lazy(() => unmarshalPerTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    history: z
      .lazy(() => unmarshalTriggerHistorySchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    state: d.state,
    history: d.history,
  }));

export const unmarshalTriggerEvaluationSchema: z.ZodType<TriggerEvaluation> = z
  .object({
    timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    timestamp: d.timestamp,
    description: d.description,
    runId: d.run_id,
  }));

export const unmarshalTriggerHistorySchema: z.ZodType<TriggerHistory> = z
  .object({
    last_triggered: z
      .lazy(() => unmarshalTriggerEvaluationSchema)
      .nullish()
      .transform(v => v ?? undefined),
    last_not_triggered: z
      .lazy(() => unmarshalTriggerEvaluationSchema)
      .nullish()
      .transform(v => v ?? undefined),
    last_failed: z
      .lazy(() => unmarshalTriggerEvaluationSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    lastTriggered: d.last_triggered,
    lastNotTriggered: d.last_not_triggered,
    lastFailed: d.last_failed,
  }));

export const unmarshalTriggerSettingsSchema: z.ZodType<TriggerSettings> = z
  .object({
    pause_status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    file_arrival: z
      .lazy(() => unmarshalFileArrivalTriggerConfigurationSchema)
      .nullish()
      .transform(v => v ?? undefined),
    periodic: z
      .lazy(() => unmarshalPeriodicTriggerConfigurationSchema)
      .nullish()
      .transform(v => v ?? undefined),
    table_update: z
      .lazy(() => unmarshalTableTriggerConfigurationSchema)
      .nullish()
      .transform(v => v ?? undefined),
    model: z
      .lazy(() => unmarshalModelTriggerConfigurationSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_completion: z
      .lazy(() => unmarshalJobCompletionTriggerConfigurationSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sql_condition: z
      .lazy(() => unmarshalSqlConditionConfigurationSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.file_arrival,
        d.periodic,
        d.table_update,
        d.model,
        d.job_completion,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'TriggerSettings.Configuration: multiple oneof members set'}
  )
  .transform(d => ({
    pauseStatus: d.pause_status,
    configuration:
      d.file_arrival !== undefined
        ? {$case: 'fileArrival' as const, fileArrival: d.file_arrival}
        : d.periodic !== undefined
          ? {$case: 'periodic' as const, periodic: d.periodic}
          : d.table_update !== undefined
            ? {$case: 'tableUpdate' as const, tableUpdate: d.table_update}
            : d.model !== undefined
              ? {$case: 'model' as const, model: d.model}
              : d.job_completion !== undefined
                ? {
                    $case: 'jobCompletion' as const,
                    jobCompletion: d.job_completion,
                  }
                : undefined,
    sqlCondition: d.sql_condition,
  }));

export const unmarshalTriggerStateSchema: z.ZodType<TriggerState> = z
  .object({
    table: z
      .lazy(() => unmarshalTableTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    file_arrival: z
      .lazy(() => unmarshalFileArrivalTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_completion: z
      .lazy(() => unmarshalJobCompletionTriggerStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sql_condition: z
      .lazy(() => unmarshalSqlConditionStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    pause_status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.table, d.file_arrival, d.job_completion].filter(v => v !== undefined)
        .length <= 1,
    {message: 'TriggerState.TriggerType: multiple oneof members set'}
  )
  .transform(d => ({
    triggerType:
      d.table !== undefined
        ? {$case: 'table' as const, table: d.table}
        : d.file_arrival !== undefined
          ? {$case: 'fileArrival' as const, fileArrival: d.file_arrival}
          : d.job_completion !== undefined
            ? {$case: 'jobCompletion' as const, jobCompletion: d.job_completion}
            : undefined,
    sqlCondition: d.sql_condition,
    pauseStatus: d.pause_status,
  }));

export const unmarshalUpdateJobRequestSchema: z.ZodType<UpdateJobRequest> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    new_settings: z
      .lazy(() => unmarshalJobSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    fields_to_remove: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
    newSettings: d.new_settings,
    fieldsToRemove: d.fields_to_remove,
  }));

export const unmarshalUpdateJobResponseSchema: z.ZodType<UpdateJobResponse> =
  z.object({});

export const unmarshalViewItemSchema: z.ZodType<ViewItem> = z
  .object({
    content: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    content: d.content,
    name: d.name,
    type: d.type,
  }));

export const unmarshalVolumeSourceSchema: z.ZodType<VolumeSource> = z
  .object({
    volume_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    volumePath: d.volume_path,
  }));

export const unmarshalVolumesStorageInfoSchema: z.ZodType<VolumesStorageInfo> =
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

export const unmarshalWebhookSchema: z.ZodType<Webhook> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
  }));

export const unmarshalWebhookNotificationsSchema: z.ZodType<WebhookNotifications> =
  z
    .object({
      on_start: z
        .array(z.lazy(() => unmarshalWebhookSchema))
        .nullish()
        .transform(v => v ?? undefined),
      on_success: z
        .array(z.lazy(() => unmarshalWebhookSchema))
        .nullish()
        .transform(v => v ?? undefined),
      on_failure: z
        .array(z.lazy(() => unmarshalWebhookSchema))
        .nullish()
        .transform(v => v ?? undefined),
      on_duration_warning_threshold_exceeded: z
        .array(z.lazy(() => unmarshalWebhookSchema))
        .nullish()
        .transform(v => v ?? undefined),
      on_streaming_backlog_exceeded: z
        .array(z.lazy(() => unmarshalWebhookSchema))
        .nullish()
        .transform(v => v ?? undefined),
      on_maintenance_start: z
        .array(z.lazy(() => unmarshalWebhookSchema))
        .nullish()
        .transform(v => v ?? undefined),
      on_maintenance_complete: z
        .array(z.lazy(() => unmarshalWebhookSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onStart: d.on_start,
      onSuccess: d.on_success,
      onFailure: d.on_failure,
      onDurationWarningThresholdExceeded:
        d.on_duration_warning_threshold_exceeded,
      onStreamingBacklogExceeded: d.on_streaming_backlog_exceeded,
      onMaintenanceStart: d.on_maintenance_start,
      onMaintenanceComplete: d.on_maintenance_complete,
    }));

export const unmarshalWidgetErrorDetailSchema: z.ZodType<WidgetErrorDetail> = z
  .object({
    message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    message: d.message,
  }));

export const unmarshalWorkloadTypeSchema: z.ZodType<WorkloadType> = z
  .object({
    clients: z
      .lazy(() => unmarshalWorkloadType_ClientsTypesSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    clients: d.clients,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalWorkloadType_ClientsTypesSchema: z.ZodType<WorkloadType_ClientsTypes> =
  z
    .object({
      notebooks: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      jobs: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      notebooks: d.notebooks,
      jobs: d.jobs,
    }));

export const unmarshalWorkspaceStorageInfoSchema: z.ZodType<WorkspaceStorageInfo> =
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

export const marshalAdlsgen2InfoSchema: z.ZodType = z
  .object({
    destination: z.string().optional(),
  })
  .transform(d => ({
    destination: d.destination,
  }));

export const marshalAiClassifyFunctionSchema: z.ZodType = z
  .object({
    labelSource: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('inlineLabels'),
          inlineLabels: z.lazy(
            () => marshalAiClassifyFunction_InlineLabelsSchema
          ),
        }),
      ])
      .optional(),
    instructions: z.string().optional(),
    version: z.string().optional(),
    multilabel: z.boolean().optional(),
    enableConfidenceScores: z.boolean().optional(),
    enableRationales: z.boolean().optional(),
  })
  .transform(d => ({
    ...(d.labelSource?.$case === 'inlineLabels' && {
      inline_labels: d.labelSource.inlineLabels,
    }),
    instructions: d.instructions,
    version: d.version,
    multilabel: d.multilabel,
    enable_confidence_scores: d.enableConfidenceScores,
    enable_rationales: d.enableRationales,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAiClassifyFunction_InlineLabelsSchema: z.ZodType = z
  .object({
    labels: z
      .array(z.lazy(() => marshalAiClassifyFunction_LabelSchema))
      .optional(),
  })
  .transform(d => ({
    labels: d.labels,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAiClassifyFunction_LabelSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
  }));

export const marshalAiExtractFunctionSchema: z.ZodType = z
  .object({
    schema: z.string().optional(),
    instructions: z.string().optional(),
    version: z.string().optional(),
    mode: z.string().optional(),
    enableCitations: z.boolean().optional(),
    enableConfidenceScores: z.boolean().optional(),
  })
  .transform(d => ({
    schema: d.schema,
    instructions: d.instructions,
    version: d.version,
    mode: d.mode,
    enable_citations: d.enableCitations,
    enable_confidence_scores: d.enableConfidenceScores,
  }));

export const marshalAiFunctionTaskSchema: z.ZodType = z
  .object({
    source: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('deltaTable'),
          deltaTable: z.lazy(() => marshalDeltaTableSourceSchema),
        }),
        z.object({
          $case: z.literal('volume'),
          volume: z.lazy(() => marshalVolumeSourceSchema),
        }),
      ])
      .optional(),
    output: z.lazy(() => marshalQualifiedNameSchema).optional(),
    function: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('aiParseDocument'),
          aiParseDocument: z.lazy(() => marshalAiParseDocumentFunctionSchema),
        }),
        z.object({
          $case: z.literal('aiExtract'),
          aiExtract: z.lazy(() => marshalAiExtractFunctionSchema),
        }),
        z.object({
          $case: z.literal('aiClassify'),
          aiClassify: z.lazy(() => marshalAiClassifyFunctionSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.source?.$case === 'deltaTable' && {delta_table: d.source.deltaTable}),
    ...(d.source?.$case === 'volume' && {volume: d.source.volume}),
    output: d.output,
    ...(d.function?.$case === 'aiParseDocument' && {
      ai_parse_document: d.function.aiParseDocument,
    }),
    ...(d.function?.$case === 'aiExtract' && {
      ai_extract: d.function.aiExtract,
    }),
    ...(d.function?.$case === 'aiClassify' && {
      ai_classify: d.function.aiClassify,
    }),
  }));

export const marshalAiFunctionTaskOutputSchema: z.ZodType = z
  .object({
    totalRowCount: z.bigint().optional(),
    succeededRowCount: z.bigint().optional(),
    failedRowCount: z.bigint().optional(),
    estimatedTimeRemaining: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    outputTable: z.lazy(() => marshalQualifiedNameSchema).optional(),
  })
  .transform(d => ({
    total_row_count: d.totalRowCount,
    succeeded_row_count: d.succeededRowCount,
    failed_row_count: d.failedRowCount,
    estimated_time_remaining: d.estimatedTimeRemaining,
    output_table: d.outputTable,
  }));

export const marshalAiParseDocumentFunctionSchema: z.ZodType = z
  .object({
    version: z.string().optional(),
    descriptionElementTypes: z.array(z.string()).optional(),
    imageOutputPath: z.string().optional(),
    pageRange: z.string().optional(),
  })
  .transform(d => ({
    version: d.version,
    description_element_types: d.descriptionElementTypes,
    image_output_path: d.imageOutputPath,
    page_range: d.pageRange,
  }));

export const marshalAiRuntimeTaskSchema: z.ZodType = z
  .object({
    experiment: z.string().optional(),
    deployments: z.array(z.lazy(() => marshalDeploymentSpecSchema)).optional(),
    codeSourcePath: z.string().optional(),
    mlflowRun: z.string().optional(),
    mlflowExperimentDirectory: z.string().optional(),
    dockerImageUrl: z.string().optional(),
    mlflowArtifactLocation: z.string().optional(),
    priorityClass: z.string().optional(),
    unityCatalogImagePath: z.string().optional(),
  })
  .transform(d => ({
    experiment: d.experiment,
    deployments: d.deployments,
    code_source_path: d.codeSourcePath,
    mlflow_run: d.mlflowRun,
    mlflow_experiment_directory: d.mlflowExperimentDirectory,
    docker_image_url: d.dockerImageUrl,
    mlflow_artifact_location: d.mlflowArtifactLocation,
    priority_class: d.priorityClass,
    unity_catalog_image_path: d.unityCatalogImagePath,
  }));

export const marshalAiRuntimeTaskOutputSchema: z.ZodType = z
  .object({
    mlflowExperimentId: z.string().optional(),
    mlflowRunId: z.string().optional(),
    statusMessage: z.string().optional(),
  })
  .transform(d => ({
    mlflow_experiment_id: d.mlflowExperimentId,
    mlflow_run_id: d.mlflowRunId,
    status_message: d.statusMessage,
  }));

export const marshalAlertEvaluationStateSchema: z.ZodType = z.object({});

export const marshalAlertTaskSchema: z.ZodType = z
  .object({
    alertId: z.string().optional(),
    warehouseId: z.string().optional(),
    workspacePath: z.string().optional(),
    subscribers: z
      .array(z.lazy(() => marshalAlertTaskSubscriberSchema))
      .optional(),
    parameters: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    alert_id: d.alertId,
    warehouse_id: d.warehouseId,
    workspace_path: d.workspacePath,
    subscribers: d.subscribers,
    parameters: d.parameters,
  }));

export const marshalAlertTaskOutputSchema: z.ZodType = z
  .object({
    alertState: z.string().optional(),
  })
  .transform(d => ({
    alert_state: d.alertState,
  }));

export const marshalAlertTaskSubscriberSchema: z.ZodType = z
  .object({
    subscriberType: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('userName'), userName: z.string()}),
        z.object({
          $case: z.literal('destinationId'),
          destinationId: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.subscriberType?.$case === 'userName' && {
      user_name: d.subscriberType.userName,
    }),
    ...(d.subscriberType?.$case === 'destinationId' && {
      destination_id: d.subscriberType.destinationId,
    }),
  }));

export const marshalAutoScaleSchema: z.ZodType = z
  .object({
    minWorkers: z.number().int().optional(),
    maxWorkers: z.number().int().optional(),
  })
  .transform(d => ({
    min_workers: d.minWorkers,
    max_workers: d.maxWorkers,
  }));

export const marshalAwsAttributesSchema: z.ZodType = z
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

export const marshalAzureAttributesSchema: z.ZodType = z
  .object({
    logAnalyticsInfo: z.lazy(() => marshalLogAnalyticsInfoSchema).optional(),
    firstOnDemand: z.number().int().optional(),
    availability: z.string().optional(),
    spotBidMaxPrice: z.number().optional(),
    capacityReservationGroup: z.string().optional(),
  })
  .transform(d => ({
    log_analytics_info: d.logAnalyticsInfo,
    first_on_demand: d.firstOnDemand,
    availability: d.availability,
    spot_bid_max_price: d.spotBidMaxPrice,
    capacity_reservation_group: d.capacityReservationGroup,
  }));

export const marshalBaseJobSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    creatorUserName: z.string().optional(),
    runAsUserName: z.string().optional(),
    settings: z.lazy(() => marshalJobSettingsSchema).optional(),
    createdTime: z.bigint().optional(),
    triggerState: z.lazy(() => marshalTriggerStateSchema).optional(),
    hasMore: z.boolean().optional(),
    effectiveBudgetPolicyId: z.string().optional(),
    effectiveUsagePolicyId: z.string().optional(),
    triggerDetails: z
      .array(z.lazy(() => marshalTriggerDetailsSchema))
      .optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    creator_user_name: d.creatorUserName,
    run_as_user_name: d.runAsUserName,
    settings: d.settings,
    created_time: d.createdTime,
    trigger_state: d.triggerState,
    has_more: d.hasMore,
    effective_budget_policy_id: d.effectiveBudgetPolicyId,
    effective_usage_policy_id: d.effectiveUsagePolicyId,
    trigger_details: d.triggerDetails,
  }));

export const marshalBaseRunSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    runId: z.bigint().optional(),
    creatorUserName: z.string().optional(),
    numberInJob: z.bigint().optional(),
    originalAttemptRunId: z.bigint().optional(),
    state: z.lazy(() => marshalRunStateSchema).optional(),
    schedule: z.lazy(() => marshalCronScheduleSchema).optional(),
    clusterSpec: z.lazy(() => marshalClusterSpecSchema).optional(),
    clusterInstance: z.lazy(() => marshalClusterInstanceSchema).optional(),
    jobParameters: z
      .array(z.lazy(() => marshalRun_JobLevelParametersSchema))
      .optional(),
    overridingParameters: z.lazy(() => marshalRunParametersSchema).optional(),
    trigger: z.string().optional(),
    triggerInfo: z.lazy(() => marshalRunTriggerInfoSchema).optional(),
    runName: z.string().optional(),
    runPageUrl: z.string().optional(),
    runType: z.string().optional(),
    tasks: z.array(z.lazy(() => marshalRunTaskSchema)).optional(),
    description: z.string().optional(),
    attemptNumber: z.number().int().optional(),
    jobClusters: z.array(z.lazy(() => marshalJobClusterSchema)).optional(),
    gitSource: z.lazy(() => marshalGitSourceSchema).optional(),
    repairHistory: z.array(z.lazy(() => marshalRepairSchema)).optional(),
    status: z.lazy(() => marshalRunStatusSchema).optional(),
    jobRunId: z.bigint().optional(),
    hasMore: z.boolean().optional(),
    effectivePerformanceTarget: z.string().optional(),
    durationTarget: z.string().optional(),
    effectiveUsagePolicyId: z.string().optional(),
    environmentVariables: z
      .array(z.lazy(() => marshalJobEnvironmentVariablesSchema))
      .optional(),
    deploymentId: z.string().optional(),
    versionId: z.string().optional(),
    startTime: z.bigint().optional(),
    setupDuration: z.bigint().optional(),
    executionDuration: z.bigint().optional(),
    cleanupDuration: z.bigint().optional(),
    endTime: z.bigint().optional(),
    runDuration: z.bigint().optional(),
    queueDuration: z.bigint().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    run_id: d.runId,
    creator_user_name: d.creatorUserName,
    number_in_job: d.numberInJob,
    original_attempt_run_id: d.originalAttemptRunId,
    state: d.state,
    schedule: d.schedule,
    cluster_spec: d.clusterSpec,
    cluster_instance: d.clusterInstance,
    job_parameters: d.jobParameters,
    overriding_parameters: d.overridingParameters,
    trigger: d.trigger,
    trigger_info: d.triggerInfo,
    run_name: d.runName,
    run_page_url: d.runPageUrl,
    run_type: d.runType,
    tasks: d.tasks,
    description: d.description,
    attempt_number: d.attemptNumber,
    job_clusters: d.jobClusters,
    git_source: d.gitSource,
    repair_history: d.repairHistory,
    status: d.status,
    job_run_id: d.jobRunId,
    has_more: d.hasMore,
    effective_performance_target: d.effectivePerformanceTarget,
    duration_target: d.durationTarget,
    effective_usage_policy_id: d.effectiveUsagePolicyId,
    environment_variables: d.environmentVariables,
    deployment_id: d.deploymentId,
    version_id: d.versionId,
    start_time: d.startTime,
    setup_duration: d.setupDuration,
    execution_duration: d.executionDuration,
    cleanup_duration: d.cleanupDuration,
    end_time: d.endTime,
    run_duration: d.runDuration,
    queue_duration: d.queueDuration,
  }));

export const marshalCancelAllRunsRequestSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    allQueuedRuns: z.boolean().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    all_queued_runs: d.allQueuedRuns,
  }));

export const marshalCancelAllRunsResponseSchema: z.ZodType = z.object({});

export const marshalCancelRunRequestSchema: z.ZodType = z
  .object({
    runId: z.bigint().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
  }));

export const marshalCancelRunResponseSchema: z.ZodType = z.object({});

export const marshalCleanRoomTaskRunLifeCycleStateSchema: z.ZodType = z.object(
  {}
);

export const marshalCleanRoomTaskRunResultStateSchema: z.ZodType = z.object({});

export const marshalCleanRoomTaskRunStateSchema: z.ZodType = z
  .object({
    lifeCycleState: z.string().optional(),
    resultState: z.string().optional(),
  })
  .transform(d => ({
    life_cycle_state: d.lifeCycleState,
    result_state: d.resultState,
  }));

export const marshalCleanRoomsNotebookTaskSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    notebookName: z.string().optional(),
    etag: z.string().optional(),
    notebookBaseParameters: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    notebook_name: d.notebookName,
    etag: d.etag,
    notebook_base_parameters: d.notebookBaseParameters,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomsNotebookTask_CleanRoomsNotebookTaskOutputSchema: z.ZodType =
  z
    .object({
      cleanRoomJobRunState: z
        .lazy(() => marshalCleanRoomTaskRunStateSchema)
        .optional(),
      notebookOutput: z
        .lazy(() => marshalNotebookTask_NotebookOutputSchema)
        .optional(),
      outputSchemaInfo: z.lazy(() => marshalOutputSchemaInfoSchema).optional(),
    })
    .transform(d => ({
      clean_room_job_run_state: d.cleanRoomJobRunState,
      notebook_output: d.notebookOutput,
      output_schema_info: d.outputSchemaInfo,
    }));

export const marshalClusterInstanceSchema: z.ZodType = z
  .object({
    clusterId: z.string().optional(),
    sparkContextId: z.string().optional(),
  })
  .transform(d => ({
    cluster_id: d.clusterId,
    spark_context_id: d.sparkContextId,
  }));

export const marshalClusterLogConfSchema: z.ZodType = z
  .object({
    storageInfo: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('dbfs'),
          dbfs: z.lazy(() => marshalDbfsStorageInfoSchema),
        }),
        z.object({
          $case: z.literal('s3'),
          s3: z.lazy(() => marshalS3StorageInfoSchema),
        }),
        z.object({
          $case: z.literal('volumes'),
          volumes: z.lazy(() => marshalVolumesStorageInfoSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.storageInfo?.$case === 'dbfs' && {dbfs: d.storageInfo.dbfs}),
    ...(d.storageInfo?.$case === 's3' && {s3: d.storageInfo.s3}),
    ...(d.storageInfo?.$case === 'volumes' && {volumes: d.storageInfo.volumes}),
  }));

export const marshalClusterSpecSchema: z.ZodType = z
  .object({
    spec: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('existingClusterId'),
          existingClusterId: z.string(),
        }),
        z.object({
          $case: z.literal('newCluster'),
          newCluster: z.lazy(() => marshalClusterSpec_NewClusterSchema),
        }),
        z.object({
          $case: z.literal('jobClusterKey'),
          jobClusterKey: z.string(),
        }),
      ])
      .optional(),
    libraries: z.array(z.lazy(() => marshalLibrarySchema)).optional(),
  })
  .transform(d => ({
    ...(d.spec?.$case === 'existingClusterId' && {
      existing_cluster_id: d.spec.existingClusterId,
    }),
    ...(d.spec?.$case === 'newCluster' && {new_cluster: d.spec.newCluster}),
    ...(d.spec?.$case === 'jobClusterKey' && {
      job_cluster_key: d.spec.jobClusterKey,
    }),
    libraries: d.libraries,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalClusterSpec_NewClusterSchema: z.ZodType = z
  .object({
    applyPolicyDefaultValues: z.boolean().optional(),
    clusterName: z.string().optional(),
    sparkVersion: z.string().optional(),
    sparkConf: z.record(z.string(), z.string()).optional(),
    awsAttributes: z.lazy(() => marshalAwsAttributesSchema).optional(),
    azureAttributes: z.lazy(() => marshalAzureAttributesSchema).optional(),
    gcpAttributes: z.lazy(() => marshalGcpAttributesSchema).optional(),
    nodeTypeId: z.string().optional(),
    driverNodeTypeId: z.string().optional(),
    workerNodeTypeFlexibility: z
      .lazy(() => marshalNodeTypeFlexibilitySchema)
      .optional(),
    driverNodeTypeFlexibility: z
      .lazy(() => marshalNodeTypeFlexibilitySchema)
      .optional(),
    sshPublicKeys: z.array(z.string()).optional(),
    customTags: z.record(z.string(), z.string()).optional(),
    clusterLogConf: z.lazy(() => marshalClusterLogConfSchema).optional(),
    sparkEnvVars: z.record(z.string(), z.string()).optional(),
    autoterminationMinutes: z.number().int().optional(),
    enableElasticDisk: z.boolean().optional(),
    initScripts: z.array(z.lazy(() => marshalInitScriptInfoSchema)).optional(),
    dockerImage: z.lazy(() => marshalDockerImageSchema).optional(),
    instancePoolId: z.string().optional(),
    singleUserName: z.string().optional(),
    policyId: z.string().optional(),
    enableLocalDiskEncryption: z.boolean().optional(),
    driverInstancePoolId: z.string().optional(),
    workloadType: z.lazy(() => marshalWorkloadTypeSchema).optional(),
    dataSecurityMode: z.string().optional(),
    runtimeEngine: z.string().optional(),
    kind: z.string().optional(),
    useMlRuntime: z.boolean().optional(),
    isSingleNode: z.boolean().optional(),
    remoteDiskThroughput: z.number().int().optional(),
    totalInitialRemoteDiskSize: z.number().int().optional(),
    dependencyMode: z.string().optional(),
    size: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('numWorkers'),
          numWorkers: z.number().int(),
        }),
        z.object({
          $case: z.literal('autoscale'),
          autoscale: z.lazy(() => marshalAutoScaleSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    apply_policy_default_values: d.applyPolicyDefaultValues,
    cluster_name: d.clusterName,
    spark_version: d.sparkVersion,
    spark_conf: d.sparkConf,
    aws_attributes: d.awsAttributes,
    azure_attributes: d.azureAttributes,
    gcp_attributes: d.gcpAttributes,
    node_type_id: d.nodeTypeId,
    driver_node_type_id: d.driverNodeTypeId,
    worker_node_type_flexibility: d.workerNodeTypeFlexibility,
    driver_node_type_flexibility: d.driverNodeTypeFlexibility,
    ssh_public_keys: d.sshPublicKeys,
    custom_tags: d.customTags,
    cluster_log_conf: d.clusterLogConf,
    spark_env_vars: d.sparkEnvVars,
    autotermination_minutes: d.autoterminationMinutes,
    enable_elastic_disk: d.enableElasticDisk,
    init_scripts: d.initScripts,
    docker_image: d.dockerImage,
    instance_pool_id: d.instancePoolId,
    single_user_name: d.singleUserName,
    policy_id: d.policyId,
    enable_local_disk_encryption: d.enableLocalDiskEncryption,
    driver_instance_pool_id: d.driverInstancePoolId,
    workload_type: d.workloadType,
    data_security_mode: d.dataSecurityMode,
    runtime_engine: d.runtimeEngine,
    kind: d.kind,
    use_ml_runtime: d.useMlRuntime,
    is_single_node: d.isSingleNode,
    remote_disk_throughput: d.remoteDiskThroughput,
    total_initial_remote_disk_size: d.totalInitialRemoteDiskSize,
    dependency_mode: d.dependencyMode,
    ...(d.size?.$case === 'numWorkers' && {num_workers: d.size.numWorkers}),
    ...(d.size?.$case === 'autoscale' && {autoscale: d.size.autoscale}),
  }));

export const marshalCompletedJobSchema: z.ZodType = z
  .object({
    workspaceId: z.string().optional(),
    jobId: z.string().optional(),
    runId: z.string().optional(),
    terminationCode: z.string().optional(),
    completionTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    workspace_id: d.workspaceId,
    job_id: d.jobId,
    run_id: d.runId,
    termination_code: d.terminationCode,
    completion_time: d.completionTime,
  }));

export const marshalComputeSchema: z.ZodType = z
  .object({
    hardwareAccelerator: z.string().optional(),
  })
  .transform(d => ({
    hardware_accelerator: d.hardwareAccelerator,
  }));

export const marshalComputeConfigSchema: z.ZodType = z
  .object({
    numGpus: z.number().int().optional(),
    gpuNodePoolId: z.string().optional(),
    gpuType: z.string().optional(),
  })
  .transform(d => ({
    num_gpus: d.numGpus,
    gpu_node_pool_id: d.gpuNodePoolId,
    gpu_type: d.gpuType,
  }));

export const marshalComputeSpecSchema: z.ZodType = z
  .object({
    acceleratorType: z.string().optional(),
    acceleratorCount: z.number().int().optional(),
    provisionedCapacityId: z.string().optional(),
    acceleratorPoolId: z.string().optional(),
  })
  .transform(d => ({
    accelerator_type: d.acceleratorType,
    accelerator_count: d.acceleratorCount,
    provisioned_capacity_id: d.provisionedCapacityId,
    accelerator_pool_id: d.acceleratorPoolId,
  }));

export const marshalConditionTaskSchema: z.ZodType = z
  .object({
    op: z.string().optional(),
    left: z.string().optional(),
    right: z.string().optional(),
    outcome: z.string().optional(),
  })
  .transform(d => ({
    op: d.op,
    left: d.left,
    right: d.right,
    outcome: d.outcome,
  }));

export const marshalContinuousSettingsSchema: z.ZodType = z
  .object({
    pauseStatus: z.string().optional(),
    taskRetryMode: z.string().optional(),
    maintenanceWindow: z.lazy(() => marshalMaintenanceWindowSchema).optional(),
  })
  .transform(d => ({
    pause_status: d.pauseStatus,
    task_retry_mode: d.taskRetryMode,
    maintenance_window: d.maintenanceWindow,
  }));

export const marshalContinuousTriggerConfigurationSchema: z.ZodType = z
  .object({
    taskRetryMode: z.string().optional(),
    maintenanceWindow: z.lazy(() => marshalMaintenanceWindowSchema).optional(),
  })
  .transform(d => ({
    task_retry_mode: d.taskRetryMode,
    maintenance_window: d.maintenanceWindow,
  }));

export const marshalContinuousTriggerStateSchema: z.ZodType = z
  .object({
    consecutiveFailures: z.number().int().optional(),
    nextAttemptMs: z.bigint().optional(),
    isBackingOff: z.boolean().optional(),
  })
  .transform(d => ({
    consecutive_failures: d.consecutiveFailures,
    next_attempt_ms: d.nextAttemptMs,
    is_backing_off: d.isBackingOff,
  }));

export const marshalCreateJobRequestSchema: z.ZodType = z
  .object({
    accessControlList: z
      .array(z.lazy(() => marshalAccessControlRequestSchema))
      .optional(),
    name: z.string().optional(),
    description: z.string().optional(),
    emailNotifications: z
      .lazy(() => marshalJobEmailNotificationsSchema)
      .optional(),
    webhookNotifications: z
      .lazy(() => marshalWebhookNotificationsSchema)
      .optional(),
    notificationSettings: z
      .lazy(() => marshalNotificationSettingsSchema)
      .optional(),
    timeoutSeconds: z.number().int().optional(),
    health: z.lazy(() => marshalJobsHealthRulesSchema).optional(),
    schedule: z.lazy(() => marshalCronScheduleSchema).optional(),
    trigger: z.lazy(() => marshalTriggerSettingsSchema).optional(),
    continuous: z.lazy(() => marshalContinuousSettingsSchema).optional(),
    maxConcurrentRuns: z.number().int().optional(),
    tasks: z.array(z.lazy(() => marshalTaskSettingsSchema)).optional(),
    jobClusters: z.array(z.lazy(() => marshalJobClusterSchema)).optional(),
    gitSource: z.lazy(() => marshalGitSourceSchema).optional(),
    tags: z.record(z.string(), z.string()).optional(),
    format: z.string().optional(),
    queue: z.lazy(() => marshalQueueSettingsSchema).optional(),
    parameters: z
      .array(z.lazy(() => marshalJobLevelParameterSchema))
      .optional(),
    runAs: z.lazy(() => marshalJobRunAsSchema).optional(),
    editMode: z.string().optional(),
    deployment: z.lazy(() => marshalJobDeploymentSchema).optional(),
    environments: z.array(z.lazy(() => marshalJobEnvironmentSchema)).optional(),
    budgetPolicyId: z.string().optional(),
    usagePolicyId: z.string().optional(),
    performanceTarget: z.string().optional(),
    durationTarget: z.string().optional(),
    parentPath: z.string().optional(),
    triggers: z
      .array(z.lazy(() => marshalTriggerConfigurationSchema))
      .optional(),
    environmentVariables: z
      .array(z.lazy(() => marshalJobEnvironmentVariablesSchema))
      .optional(),
    maxRetries: z.number().int().optional(),
    minRetryIntervalMillis: z.number().int().optional(),
    retryOnTimeout: z.boolean().optional(),
    disableAutoOptimization: z.boolean().optional(),
  })
  .transform(d => ({
    access_control_list: d.accessControlList,
    name: d.name,
    description: d.description,
    email_notifications: d.emailNotifications,
    webhook_notifications: d.webhookNotifications,
    notification_settings: d.notificationSettings,
    timeout_seconds: d.timeoutSeconds,
    health: d.health,
    schedule: d.schedule,
    trigger: d.trigger,
    continuous: d.continuous,
    max_concurrent_runs: d.maxConcurrentRuns,
    tasks: d.tasks,
    job_clusters: d.jobClusters,
    git_source: d.gitSource,
    tags: d.tags,
    format: d.format,
    queue: d.queue,
    parameters: d.parameters,
    run_as: d.runAs,
    edit_mode: d.editMode,
    deployment: d.deployment,
    environments: d.environments,
    budget_policy_id: d.budgetPolicyId,
    usage_policy_id: d.usagePolicyId,
    performance_target: d.performanceTarget,
    duration_target: d.durationTarget,
    parent_path: d.parentPath,
    triggers: d.triggers,
    environment_variables: d.environmentVariables,
    max_retries: d.maxRetries,
    min_retry_interval_millis: d.minRetryIntervalMillis,
    retry_on_timeout: d.retryOnTimeout,
    disable_auto_optimization: d.disableAutoOptimization,
  }));

export const marshalCreateJobResponseSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
  }));

export const marshalCronScheduleSchema: z.ZodType = z
  .object({
    quartzCronExpression: z.string().optional(),
    timezoneId: z.string().optional(),
    pauseStatus: z.string().optional(),
    sqlCondition: z
      .lazy(() => marshalSqlConditionConfigurationSchema)
      .optional(),
  })
  .transform(d => ({
    quartz_cron_expression: d.quartzCronExpression,
    timezone_id: d.timezoneId,
    pause_status: d.pauseStatus,
    sql_condition: d.sqlCondition,
  }));

export const marshalCronTriggerConfigurationSchema: z.ZodType = z
  .object({
    quartzCronExpression: z.string().optional(),
    timezoneId: z.string().optional(),
  })
  .transform(d => ({
    quartz_cron_expression: d.quartzCronExpression,
    timezone_id: d.timezoneId,
  }));

export const marshalDashboardPageSnapshotSchema: z.ZodType = z
  .object({
    pageDisplayName: z.string().optional(),
    widgetErrorDetails: z
      .array(z.lazy(() => marshalWidgetErrorDetailSchema))
      .optional(),
  })
  .transform(d => ({
    page_display_name: d.pageDisplayName,
    widget_error_details: d.widgetErrorDetails,
  }));

export const marshalDashboardTaskSchema: z.ZodType = z
  .object({
    subscription: z.lazy(() => marshalSubscriptionSchema).optional(),
    warehouseId: z.string().optional(),
    dashboardId: z.string().optional(),
    filters: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    subscription: d.subscription,
    warehouse_id: d.warehouseId,
    dashboard_id: d.dashboardId,
    filters: d.filters,
  }));

export const marshalDashboardTaskOutputSchema: z.ZodType = z
  .object({
    pageSnapshots: z
      .array(z.lazy(() => marshalDashboardPageSnapshotSchema))
      .optional(),
  })
  .transform(d => ({
    page_snapshots: d.pageSnapshots,
  }));

export const marshalDbfsStorageInfoSchema: z.ZodType = z
  .object({
    destination: z.string().optional(),
  })
  .transform(d => ({
    destination: d.destination,
  }));

export const marshalDbtCloudJobRunStepSchema: z.ZodType = z
  .object({
    index: z.number().int().optional(),
    name: z.string().optional(),
    status: z.string().optional(),
    logs: z.string().optional(),
  })
  .transform(d => ({
    index: d.index,
    name: d.name,
    status: d.status,
    logs: d.logs,
  }));

export const marshalDbtCloudTaskSchema: z.ZodType = z
  .object({
    dbtCloudJobId: z.bigint().optional(),
    connectionResourceName: z.string().optional(),
  })
  .transform(d => ({
    dbt_cloud_job_id: d.dbtCloudJobId,
    connection_resource_name: d.connectionResourceName,
  }));

export const marshalDbtCloudTaskOutputSchema: z.ZodType = z
  .object({
    dbtCloudJobRunId: z.bigint().optional(),
    dbtCloudJobRunUrl: z.string().optional(),
    dbtCloudJobRunOutput: z
      .array(z.lazy(() => marshalDbtCloudJobRunStepSchema))
      .optional(),
  })
  .transform(d => ({
    dbt_cloud_job_run_id: d.dbtCloudJobRunId,
    dbt_cloud_job_run_url: d.dbtCloudJobRunUrl,
    dbt_cloud_job_run_output: d.dbtCloudJobRunOutput,
  }));

export const marshalDbtPlatformJobRunStepSchema: z.ZodType = z
  .object({
    index: z.number().int().optional(),
    name: z.string().optional(),
    status: z.string().optional(),
    logs: z.string().optional(),
    nameTruncated: z.boolean().optional(),
    logsTruncated: z.boolean().optional(),
  })
  .transform(d => ({
    index: d.index,
    name: d.name,
    status: d.status,
    logs: d.logs,
    name_truncated: d.nameTruncated,
    logs_truncated: d.logsTruncated,
  }));

export const marshalDbtPlatformTaskSchema: z.ZodType = z
  .object({
    dbtPlatformJobId: z.string().optional(),
    connectionResourceName: z.string().optional(),
  })
  .transform(d => ({
    dbt_platform_job_id: d.dbtPlatformJobId,
    connection_resource_name: d.connectionResourceName,
  }));

export const marshalDbtPlatformTaskOutputSchema: z.ZodType = z
  .object({
    dbtPlatformJobRunId: z.string().optional(),
    dbtPlatformJobRunUrl: z.string().optional(),
    dbtPlatformJobRunOutput: z
      .array(z.lazy(() => marshalDbtPlatformJobRunStepSchema))
      .optional(),
    stepsTruncated: z.boolean().optional(),
  })
  .transform(d => ({
    dbt_platform_job_run_id: d.dbtPlatformJobRunId,
    dbt_platform_job_run_url: d.dbtPlatformJobRunUrl,
    dbt_platform_job_run_output: d.dbtPlatformJobRunOutput,
    steps_truncated: d.stepsTruncated,
  }));

export const marshalDbtTaskSchema: z.ZodType = z
  .object({
    projectDirectory: z.string().optional(),
    commands: z.array(z.string()).optional(),
    schema: z.string().optional(),
    warehouseId: z.string().optional(),
    profilesDirectory: z.string().optional(),
    catalog: z.string().optional(),
    source: z.string().optional(),
  })
  .transform(d => ({
    project_directory: d.projectDirectory,
    commands: d.commands,
    schema: d.schema,
    warehouse_id: d.warehouseId,
    profiles_directory: d.profilesDirectory,
    catalog: d.catalog,
    source: d.source,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalDbtTask_DbtTaskOutputSchema: z.ZodType = z
  .object({
    artifactsLink: z.string().optional(),
    artifactsHeaders: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    artifacts_link: d.artifactsLink,
    artifacts_headers: d.artifactsHeaders,
  }));

export const marshalDeleteJobRequestSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
  }));

export const marshalDeleteJobResponseSchema: z.ZodType = z.object({});

export const marshalDeleteRunRequestSchema: z.ZodType = z
  .object({
    runId: z.bigint().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
  }));

export const marshalDeleteRunResponseSchema: z.ZodType = z.object({});

export const marshalDeltaTableSourceSchema: z.ZodType = z
  .object({
    tableName: z.string().optional(),
    inputColumn: z.string().optional(),
    mergeKeyColumns: z.array(z.string()).optional(),
  })
  .transform(d => ({
    table_name: d.tableName,
    input_column: d.inputColumn,
    merge_key_columns: d.mergeKeyColumns,
  }));

export const marshalDeploymentSpecSchema: z.ZodType = z
  .object({
    commandPath: z.string().optional(),
    compute: z.lazy(() => marshalComputeSpecSchema).optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    command_path: d.commandPath,
    compute: d.compute,
    name: d.name,
  }));

export const marshalDockerBasicAuthSchema: z.ZodType = z
  .object({
    username: z.string().optional(),
    password: z.string().optional(),
  })
  .transform(d => ({
    username: d.username,
    password: d.password,
  }));

export const marshalDockerImageSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    credsOneof: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('basicAuth'),
          basicAuth: z.lazy(() => marshalDockerBasicAuthSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    url: d.url,
    ...(d.credsOneof?.$case === 'basicAuth' && {
      basic_auth: d.credsOneof.basicAuth,
    }),
  }));

export const marshalEnforcePolicyComplianceForJobSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    validateOnly: z.boolean().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    validate_only: d.validateOnly,
  }));

export const marshalEnforcePolicyComplianceResponseSchema: z.ZodType = z
  .object({
    hasChanges: z.boolean().optional(),
    jobClusterChanges: z
      .array(
        z.lazy(
          () =>
            marshalEnforcePolicyComplianceResponse_JobClusterSettingsChangeSchema
        )
      )
      .optional(),
    settings: z.lazy(() => marshalJobSettingsSchema).optional(),
  })
  .transform(d => ({
    has_changes: d.hasChanges,
    job_cluster_changes: d.jobClusterChanges,
    settings: d.settings,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalEnforcePolicyComplianceResponse_JobClusterSettingsChangeSchema: z.ZodType =
  z
    .object({
      field: z.string().optional(),
      previousValue: z.string().optional(),
      newValue: z.string().optional(),
    })
    .transform(d => ({
      field: d.field,
      previous_value: d.previousValue,
      new_value: d.newValue,
    }));

export const marshalEnvironmentSchema: z.ZodType = z
  .object({
    client: z.string().optional(),
    dependencies: z.array(z.string()).optional(),
    baseEnvironment: z.string().optional(),
    environmentVersion: z.string().optional(),
    javaDependencies: z.array(z.string()).optional(),
    projectEnvironment: z.string().optional(),
    imageUri: z.string().optional(),
  })
  .transform(d => ({
    client: d.client,
    dependencies: d.dependencies,
    base_environment: d.baseEnvironment,
    environment_version: d.environmentVersion,
    java_dependencies: d.javaDependencies,
    project_environment: d.projectEnvironment,
    image_uri: d.imageUri,
  }));

export const marshalExportRunRequestSchema: z.ZodType = z
  .object({
    runId: z.bigint().optional(),
    viewsToExport: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    views_to_export: d.viewsToExport,
  }));

export const marshalExportRunResponseSchema: z.ZodType = z
  .object({
    views: z.array(z.lazy(() => marshalViewItemSchema)).optional(),
  })
  .transform(d => ({
    views: d.views,
  }));

export const marshalFileArrivalTriggerConfigurationSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    minTimeBetweenTriggersSeconds: z.number().int().optional(),
    waitAfterLastChangeSeconds: z.number().int().optional(),
  })
  .transform(d => ({
    url: d.url,
    min_time_between_triggers_seconds: d.minTimeBetweenTriggersSeconds,
    wait_after_last_change_seconds: d.waitAfterLastChangeSeconds,
  }));

export const marshalFileArrivalTriggerStateSchema: z.ZodType = z
  .object({
    usingFileEvents: z.boolean().optional(),
  })
  .transform(d => ({
    using_file_events: d.usingFileEvents,
  }));

export const marshalForEachTaskSchema: z.ZodType = z
  .object({
    inputs: z.string().optional(),
    concurrency: z.number().int().optional(),
    task: z.lazy(() => marshalTaskSettingsSchema).optional(),
  })
  .transform(d => ({
    inputs: d.inputs,
    concurrency: d.concurrency,
    task: d.task,
  }));

export const marshalGcpAttributesSchema: z.ZodType = z
  .object({
    usePreemptibleExecutors: z.boolean().optional(),
    googleServiceAccount: z.string().optional(),
    bootDiskSize: z.number().int().optional(),
    availability: z.string().optional(),
    zoneId: z.string().optional(),
    localSsdCount: z.number().int().optional(),
    firstOnDemand: z.number().int().optional(),
    confidentialComputeType: z.string().optional(),
  })
  .transform(d => ({
    use_preemptible_executors: d.usePreemptibleExecutors,
    google_service_account: d.googleServiceAccount,
    boot_disk_size: d.bootDiskSize,
    availability: d.availability,
    zone_id: d.zoneId,
    local_ssd_count: d.localSsdCount,
    first_on_demand: d.firstOnDemand,
    confidential_compute_type: d.confidentialComputeType,
  }));

export const marshalGcsStorageInfoSchema: z.ZodType = z
  .object({
    destination: z.string().optional(),
  })
  .transform(d => ({
    destination: d.destination,
  }));

export const marshalGenAiComputeTaskSchema: z.ZodType = z
  .object({
    dlRuntimeImage: z.string().optional(),
    compute: z.lazy(() => marshalComputeConfigSchema).optional(),
    command: z.string().optional(),
    source: z.string().optional(),
    trainingScriptPath: z.string().optional(),
    yamlParametersFilePath: z.string().optional(),
    yamlParameters: z.string().optional(),
    mlflowExperimentName: z.string().optional(),
  })
  .transform(d => ({
    dl_runtime_image: d.dlRuntimeImage,
    compute: d.compute,
    command: d.command,
    source: d.source,
    training_script_path: d.trainingScriptPath,
    yaml_parameters_file_path: d.yamlParametersFilePath,
    yaml_parameters: d.yamlParameters,
    mlflow_experiment_name: d.mlflowExperimentName,
  }));

export const marshalGetJobRequestSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    includeTriggerState: z.boolean().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    include_trigger_state: d.includeTriggerState,
    page_token: d.pageToken,
  }));

export const marshalGetJobResponseSchema: z.ZodType = z
  .object({
    nextPageToken: z.string().optional(),
    jobId: z.bigint().optional(),
    creatorUserName: z.string().optional(),
    runAsUserName: z.string().optional(),
    settings: z.lazy(() => marshalJobSettingsSchema).optional(),
    createdTime: z.bigint().optional(),
    triggerState: z.lazy(() => marshalTriggerStateSchema).optional(),
    hasMore: z.boolean().optional(),
    effectiveBudgetPolicyId: z.string().optional(),
    effectiveUsagePolicyId: z.string().optional(),
    triggerDetails: z
      .array(z.lazy(() => marshalTriggerDetailsSchema))
      .optional(),
  })
  .transform(d => ({
    next_page_token: d.nextPageToken,
    job_id: d.jobId,
    creator_user_name: d.creatorUserName,
    run_as_user_name: d.runAsUserName,
    settings: d.settings,
    created_time: d.createdTime,
    trigger_state: d.triggerState,
    has_more: d.hasMore,
    effective_budget_policy_id: d.effectiveBudgetPolicyId,
    effective_usage_policy_id: d.effectiveUsagePolicyId,
    trigger_details: d.triggerDetails,
  }));

export const marshalGetPolicyComplianceForJobRequestSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
  }));

export const marshalGetPolicyComplianceForJobResponseSchema: z.ZodType = z
  .object({
    isCompliant: z.boolean().optional(),
    violations: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    is_compliant: d.isCompliant,
    violations: d.violations,
  }));

export const marshalGetRunOutputRequestSchema: z.ZodType = z
  .object({
    runId: z.bigint().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
  }));

export const marshalGetRunOutputResponseSchema: z.ZodType = z
  .object({
    metadata: z.lazy(() => marshalRunSchema).optional(),
    error: z.string().optional(),
    info: z.string().optional(),
    result: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('notebookOutput'),
          notebookOutput: z.lazy(
            () => marshalNotebookTask_NotebookOutputSchema
          ),
        }),
        z.object({
          $case: z.literal('sqlOutput'),
          sqlOutput: z.lazy(() => marshalSqlTask_SqlOutputSchema),
        }),
        z.object({
          $case: z.literal('dbtOutput'),
          dbtOutput: z.lazy(() => marshalDbtTask_DbtTaskOutputSchema),
        }),
        z.object({
          $case: z.literal('runJobOutput'),
          runJobOutput: z.lazy(() => marshalRunJobTask_RunJobTaskOutputSchema),
        }),
        z.object({
          $case: z.literal('cleanRoomsNotebookOutput'),
          cleanRoomsNotebookOutput: z.lazy(
            () =>
              marshalCleanRoomsNotebookTask_CleanRoomsNotebookTaskOutputSchema
          ),
        }),
        z.object({
          $case: z.literal('dashboardOutput'),
          dashboardOutput: z.lazy(() => marshalDashboardTaskOutputSchema),
        }),
        z.object({
          $case: z.literal('dbtCloudOutput'),
          dbtCloudOutput: z.lazy(() => marshalDbtCloudTaskOutputSchema),
        }),
        z.object({
          $case: z.literal('dbtPlatformOutput'),
          dbtPlatformOutput: z.lazy(() => marshalDbtPlatformTaskOutputSchema),
        }),
        z.object({
          $case: z.literal('alertOutput'),
          alertOutput: z.lazy(() => marshalAlertTaskOutputSchema),
        }),
        z.object({
          $case: z.literal('aiRuntimeTaskOutput'),
          aiRuntimeTaskOutput: z.lazy(() => marshalAiRuntimeTaskOutputSchema),
        }),
        z.object({
          $case: z.literal('aiFunctionTaskOutput'),
          aiFunctionTaskOutput: z.lazy(() => marshalAiFunctionTaskOutputSchema),
        }),
      ])
      .optional(),
    logs: z.string().optional(),
    logsTruncated: z.boolean().optional(),
    errorTrace: z.string().optional(),
  })
  .transform(d => ({
    metadata: d.metadata,
    error: d.error,
    info: d.info,
    ...(d.result?.$case === 'notebookOutput' && {
      notebook_output: d.result.notebookOutput,
    }),
    ...(d.result?.$case === 'sqlOutput' && {sql_output: d.result.sqlOutput}),
    ...(d.result?.$case === 'dbtOutput' && {dbt_output: d.result.dbtOutput}),
    ...(d.result?.$case === 'runJobOutput' && {
      run_job_output: d.result.runJobOutput,
    }),
    ...(d.result?.$case === 'cleanRoomsNotebookOutput' && {
      clean_rooms_notebook_output: d.result.cleanRoomsNotebookOutput,
    }),
    ...(d.result?.$case === 'dashboardOutput' && {
      dashboard_output: d.result.dashboardOutput,
    }),
    ...(d.result?.$case === 'dbtCloudOutput' && {
      dbt_cloud_output: d.result.dbtCloudOutput,
    }),
    ...(d.result?.$case === 'dbtPlatformOutput' && {
      dbt_platform_output: d.result.dbtPlatformOutput,
    }),
    ...(d.result?.$case === 'alertOutput' && {
      alert_output: d.result.alertOutput,
    }),
    ...(d.result?.$case === 'aiRuntimeTaskOutput' && {
      ai_runtime_task_output: d.result.aiRuntimeTaskOutput,
    }),
    ...(d.result?.$case === 'aiFunctionTaskOutput' && {
      ai_function_task_output: d.result.aiFunctionTaskOutput,
    }),
    logs: d.logs,
    logs_truncated: d.logsTruncated,
    error_trace: d.errorTrace,
  }));

export const marshalGetRunRequestSchema: z.ZodType = z
  .object({
    runId: z.bigint().optional(),
    includeHistory: z.boolean().optional(),
    includeResolvedValues: z.boolean().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    include_history: d.includeHistory,
    include_resolved_values: d.includeResolvedValues,
    page_token: d.pageToken,
  }));

export const marshalGetRunResponseSchema: z.ZodType = z
  .object({
    nextPageToken: z.string().optional(),
    jobId: z.bigint().optional(),
    runId: z.bigint().optional(),
    creatorUserName: z.string().optional(),
    numberInJob: z.bigint().optional(),
    originalAttemptRunId: z.bigint().optional(),
    state: z.lazy(() => marshalRunStateSchema).optional(),
    schedule: z.lazy(() => marshalCronScheduleSchema).optional(),
    clusterSpec: z.lazy(() => marshalClusterSpecSchema).optional(),
    clusterInstance: z.lazy(() => marshalClusterInstanceSchema).optional(),
    jobParameters: z
      .array(z.lazy(() => marshalRun_JobLevelParametersSchema))
      .optional(),
    overridingParameters: z.lazy(() => marshalRunParametersSchema).optional(),
    trigger: z.string().optional(),
    triggerInfo: z.lazy(() => marshalRunTriggerInfoSchema).optional(),
    runName: z.string().optional(),
    runPageUrl: z.string().optional(),
    runType: z.string().optional(),
    tasks: z.array(z.lazy(() => marshalRunTaskSchema)).optional(),
    description: z.string().optional(),
    attemptNumber: z.number().int().optional(),
    jobClusters: z.array(z.lazy(() => marshalJobClusterSchema)).optional(),
    gitSource: z.lazy(() => marshalGitSourceSchema).optional(),
    repairHistory: z.array(z.lazy(() => marshalRepairSchema)).optional(),
    status: z.lazy(() => marshalRunStatusSchema).optional(),
    jobRunId: z.bigint().optional(),
    hasMore: z.boolean().optional(),
    effectivePerformanceTarget: z.string().optional(),
    durationTarget: z.string().optional(),
    effectiveUsagePolicyId: z.string().optional(),
    environmentVariables: z
      .array(z.lazy(() => marshalJobEnvironmentVariablesSchema))
      .optional(),
    deploymentId: z.string().optional(),
    versionId: z.string().optional(),
    startTime: z.bigint().optional(),
    setupDuration: z.bigint().optional(),
    executionDuration: z.bigint().optional(),
    cleanupDuration: z.bigint().optional(),
    endTime: z.bigint().optional(),
    runDuration: z.bigint().optional(),
    queueDuration: z.bigint().optional(),
  })
  .transform(d => ({
    next_page_token: d.nextPageToken,
    job_id: d.jobId,
    run_id: d.runId,
    creator_user_name: d.creatorUserName,
    number_in_job: d.numberInJob,
    original_attempt_run_id: d.originalAttemptRunId,
    state: d.state,
    schedule: d.schedule,
    cluster_spec: d.clusterSpec,
    cluster_instance: d.clusterInstance,
    job_parameters: d.jobParameters,
    overriding_parameters: d.overridingParameters,
    trigger: d.trigger,
    trigger_info: d.triggerInfo,
    run_name: d.runName,
    run_page_url: d.runPageUrl,
    run_type: d.runType,
    tasks: d.tasks,
    description: d.description,
    attempt_number: d.attemptNumber,
    job_clusters: d.jobClusters,
    git_source: d.gitSource,
    repair_history: d.repairHistory,
    status: d.status,
    job_run_id: d.jobRunId,
    has_more: d.hasMore,
    effective_performance_target: d.effectivePerformanceTarget,
    duration_target: d.durationTarget,
    effective_usage_policy_id: d.effectiveUsagePolicyId,
    environment_variables: d.environmentVariables,
    deployment_id: d.deploymentId,
    version_id: d.versionId,
    start_time: d.startTime,
    setup_duration: d.setupDuration,
    execution_duration: d.executionDuration,
    cleanup_duration: d.cleanupDuration,
    end_time: d.endTime,
    run_duration: d.runDuration,
    queue_duration: d.queueDuration,
  }));

export const marshalGitMetadataSnapshotSchema: z.ZodType = z
  .object({
    usedCommit: z.string().optional(),
  })
  .transform(d => ({
    used_commit: d.usedCommit,
  }));

export const marshalGitSourceSchema: z.ZodType = z
  .object({
    gitUrl: z.string().optional(),
    gitProvider: z.string().optional(),
    gitReference: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('gitBranch'), gitBranch: z.string()}),
        z.object({$case: z.literal('gitTag'), gitTag: z.string()}),
        z.object({$case: z.literal('gitCommit'), gitCommit: z.string()}),
      ])
      .optional(),
    gitSnapshot: z.lazy(() => marshalGitMetadataSnapshotSchema).optional(),
    jobSource: z.lazy(() => marshalJobSourceSchema).optional(),
    sparseCheckout: z.lazy(() => marshalSparseCheckoutSchema).optional(),
  })
  .transform(d => ({
    git_url: d.gitUrl,
    git_provider: d.gitProvider,
    ...(d.gitReference?.$case === 'gitBranch' && {
      git_branch: d.gitReference.gitBranch,
    }),
    ...(d.gitReference?.$case === 'gitTag' && {git_tag: d.gitReference.gitTag}),
    ...(d.gitReference?.$case === 'gitCommit' && {
      git_commit: d.gitReference.gitCommit,
    }),
    git_snapshot: d.gitSnapshot,
    job_source: d.jobSource,
    sparse_checkout: d.sparseCheckout,
  }));

export const marshalIncrementalRefreshConfigSchema: z.ZodType = z
  .object({
    refreshWindowPeriods: z.number().int().optional(),
    refreshWindowGranularity: z.string().optional(),
    archiveWindowPeriods: z.number().int().optional(),
    archiveWindowGranularity: z.string().optional(),
    onlyRefreshCompletePeriods: z.boolean().optional(),
    mode: z.string().optional(),
    detectDataChanges: z.boolean().optional(),
  })
  .transform(d => ({
    refresh_window_periods: d.refreshWindowPeriods,
    refresh_window_granularity: d.refreshWindowGranularity,
    archive_window_periods: d.archiveWindowPeriods,
    archive_window_granularity: d.archiveWindowGranularity,
    only_refresh_complete_periods: d.onlyRefreshCompletePeriods,
    mode: d.mode,
    detect_data_changes: d.detectDataChanges,
  }));

export const marshalInitScriptInfoSchema: z.ZodType = z
  .object({
    storageInfo: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('dbfs'),
          dbfs: z.lazy(() => marshalDbfsStorageInfoSchema),
        }),
        z.object({
          $case: z.literal('s3'),
          s3: z.lazy(() => marshalS3StorageInfoSchema),
        }),
        z.object({
          $case: z.literal('file'),
          file: z.lazy(() => marshalLocalFileInfoSchema),
        }),
        z.object({
          $case: z.literal('gcs'),
          gcs: z.lazy(() => marshalGcsStorageInfoSchema),
        }),
        z.object({
          $case: z.literal('abfss'),
          abfss: z.lazy(() => marshalAdlsgen2InfoSchema),
        }),
        z.object({
          $case: z.literal('workspace'),
          workspace: z.lazy(() => marshalWorkspaceStorageInfoSchema),
        }),
        z.object({
          $case: z.literal('volumes'),
          volumes: z.lazy(() => marshalVolumesStorageInfoSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.storageInfo?.$case === 'dbfs' && {dbfs: d.storageInfo.dbfs}),
    ...(d.storageInfo?.$case === 's3' && {s3: d.storageInfo.s3}),
    ...(d.storageInfo?.$case === 'file' && {file: d.storageInfo.file}),
    ...(d.storageInfo?.$case === 'gcs' && {gcs: d.storageInfo.gcs}),
    ...(d.storageInfo?.$case === 'abfss' && {abfss: d.storageInfo.abfss}),
    ...(d.storageInfo?.$case === 'workspace' && {
      workspace: d.storageInfo.workspace,
    }),
    ...(d.storageInfo?.$case === 'volumes' && {volumes: d.storageInfo.volumes}),
  }));

export const marshalJobClusterSchema: z.ZodType = z
  .object({
    jobClusterKey: z.string().optional(),
    newCluster: z.lazy(() => marshalClusterSpec_NewClusterSchema).optional(),
    serverlessComputeId: z.string().optional(),
    serverlessCompute: z
      .lazy(() => marshalJobCluster_ServerlessComputeSchema)
      .optional(),
  })
  .transform(d => ({
    job_cluster_key: d.jobClusterKey,
    new_cluster: d.newCluster,
    serverless_compute_id: d.serverlessComputeId,
    serverless_compute: d.serverlessCompute,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalJobCluster_ServerlessComputeSchema: z.ZodType = z
  .object({
    policyId: z.string().optional(),
  })
  .transform(d => ({
    policy_id: d.policyId,
  }));

export const marshalJobCompletionTriggerConfigurationSchema: z.ZodType = z
  .object({
    jobs: z
      .array(
        z.lazy(
          () => marshalJobCompletionTriggerConfiguration_MonitoredJobSchema
        )
      )
      .optional(),
    ifStatus: z.string().optional(),
  })
  .transform(d => ({
    jobs: d.jobs,
    if_status: d.ifStatus,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalJobCompletionTriggerConfiguration_MonitoredJobSchema: z.ZodType =
  z
    .object({
      workspaceId: z.string().optional(),
      jobId: z.string().optional(),
    })
    .transform(d => ({
      workspace_id: d.workspaceId,
      job_id: d.jobId,
    }));

export const marshalJobCompletionTriggerRunInfoDetailsSchema: z.ZodType = z
  .object({
    completedJobs: z.array(z.lazy(() => marshalCompletedJobSchema)).optional(),
  })
  .transform(d => ({
    completed_jobs: d.completedJobs,
  }));

export const marshalJobCompletionTriggerStateSchema: z.ZodType = z
  .object({
    monitoredJobStates: z
      .array(
        z.lazy(() => marshalJobCompletionTriggerState_MonitoredJobStateSchema)
      )
      .optional(),
  })
  .transform(d => ({
    monitored_job_states: d.monitoredJobStates,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalJobCompletionTriggerState_MonitoredJobStateSchema: z.ZodType =
  z
    .object({
      workspaceId: z.string().optional(),
      jobId: z.string().optional(),
      lastSeenCompletionTime: z
        .any()
        .transform((d: Temporal.Instant) => timestampToWire(d))
        .optional(),
      lastSeenRunId: z.string().optional(),
      hasSeenCompletion: z.boolean().optional(),
      lastSeenResult: z.string().optional(),
      isDeleted: z.boolean().optional(),
      latestNonMatchingResult: z.string().optional(),
    })
    .transform(d => ({
      workspace_id: d.workspaceId,
      job_id: d.jobId,
      last_seen_completion_time: d.lastSeenCompletionTime,
      last_seen_run_id: d.lastSeenRunId,
      has_seen_completion: d.hasSeenCompletion,
      last_seen_result: d.lastSeenResult,
      is_deleted: d.isDeleted,
      latest_non_matching_result: d.latestNonMatchingResult,
    }));

export const marshalJobDeploymentSchema: z.ZodType = z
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

export const marshalJobEmailNotificationsSchema: z.ZodType = z
  .object({
    onStart: z.array(z.string()).optional(),
    onSuccess: z.array(z.string()).optional(),
    onFailure: z.array(z.string()).optional(),
    onDurationWarningThresholdExceeded: z.array(z.string()).optional(),
    onStreamingBacklogExceeded: z.array(z.string()).optional(),
    onMaintenanceStart: z.array(z.string()).optional(),
    onMaintenanceComplete: z.array(z.string()).optional(),
    noAlertForSkippedRuns: z.boolean().optional(),
  })
  .transform(d => ({
    on_start: d.onStart,
    on_success: d.onSuccess,
    on_failure: d.onFailure,
    on_duration_warning_threshold_exceeded:
      d.onDurationWarningThresholdExceeded,
    on_streaming_backlog_exceeded: d.onStreamingBacklogExceeded,
    on_maintenance_start: d.onMaintenanceStart,
    on_maintenance_complete: d.onMaintenanceComplete,
    no_alert_for_skipped_runs: d.noAlertForSkippedRuns,
  }));

export const marshalJobEnvironmentSchema: z.ZodType = z
  .object({
    environmentKey: z.string().optional(),
    spec: z.lazy(() => marshalEnvironmentSchema).optional(),
  })
  .transform(d => ({
    environment_key: d.environmentKey,
    spec: d.spec,
  }));

export const marshalJobEnvironmentVariablesSchema: z.ZodType = z
  .object({
    environmentVariablesKey: z.string().optional(),
    spec: z.lazy(() => marshalJobEnvironmentVariablesSpecSchema).optional(),
  })
  .transform(d => ({
    environment_variables_key: d.environmentVariablesKey,
    spec: d.spec,
  }));

export const marshalJobEnvironmentVariablesSpecSchema: z.ZodType = z
  .object({
    variables: z.record(z.string(), z.string()).optional(),
    files: z.array(z.string()).optional(),
  })
  .transform(d => ({
    variables: d.variables,
    files: d.files,
  }));

export const marshalJobLevelParameterSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    default: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    default: d.default,
  }));

export const marshalJobRunAsSchema: z.ZodType = z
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

export const marshalJobSettingsSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    description: z.string().optional(),
    emailNotifications: z
      .lazy(() => marshalJobEmailNotificationsSchema)
      .optional(),
    webhookNotifications: z
      .lazy(() => marshalWebhookNotificationsSchema)
      .optional(),
    notificationSettings: z
      .lazy(() => marshalNotificationSettingsSchema)
      .optional(),
    timeoutSeconds: z.number().int().optional(),
    health: z.lazy(() => marshalJobsHealthRulesSchema).optional(),
    schedule: z.lazy(() => marshalCronScheduleSchema).optional(),
    trigger: z.lazy(() => marshalTriggerSettingsSchema).optional(),
    continuous: z.lazy(() => marshalContinuousSettingsSchema).optional(),
    maxConcurrentRuns: z.number().int().optional(),
    tasks: z.array(z.lazy(() => marshalTaskSettingsSchema)).optional(),
    jobClusters: z.array(z.lazy(() => marshalJobClusterSchema)).optional(),
    gitSource: z.lazy(() => marshalGitSourceSchema).optional(),
    tags: z.record(z.string(), z.string()).optional(),
    format: z.string().optional(),
    queue: z.lazy(() => marshalQueueSettingsSchema).optional(),
    parameters: z
      .array(z.lazy(() => marshalJobLevelParameterSchema))
      .optional(),
    runAs: z.lazy(() => marshalJobRunAsSchema).optional(),
    editMode: z.string().optional(),
    deployment: z.lazy(() => marshalJobDeploymentSchema).optional(),
    environments: z.array(z.lazy(() => marshalJobEnvironmentSchema)).optional(),
    budgetPolicyId: z.string().optional(),
    usagePolicyId: z.string().optional(),
    performanceTarget: z.string().optional(),
    durationTarget: z.string().optional(),
    parentPath: z.string().optional(),
    triggers: z
      .array(z.lazy(() => marshalTriggerConfigurationSchema))
      .optional(),
    environmentVariables: z
      .array(z.lazy(() => marshalJobEnvironmentVariablesSchema))
      .optional(),
    maxRetries: z.number().int().optional(),
    minRetryIntervalMillis: z.number().int().optional(),
    retryOnTimeout: z.boolean().optional(),
    disableAutoOptimization: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    email_notifications: d.emailNotifications,
    webhook_notifications: d.webhookNotifications,
    notification_settings: d.notificationSettings,
    timeout_seconds: d.timeoutSeconds,
    health: d.health,
    schedule: d.schedule,
    trigger: d.trigger,
    continuous: d.continuous,
    max_concurrent_runs: d.maxConcurrentRuns,
    tasks: d.tasks,
    job_clusters: d.jobClusters,
    git_source: d.gitSource,
    tags: d.tags,
    format: d.format,
    queue: d.queue,
    parameters: d.parameters,
    run_as: d.runAs,
    edit_mode: d.editMode,
    deployment: d.deployment,
    environments: d.environments,
    budget_policy_id: d.budgetPolicyId,
    usage_policy_id: d.usagePolicyId,
    performance_target: d.performanceTarget,
    duration_target: d.durationTarget,
    parent_path: d.parentPath,
    triggers: d.triggers,
    environment_variables: d.environmentVariables,
    max_retries: d.maxRetries,
    min_retry_interval_millis: d.minRetryIntervalMillis,
    retry_on_timeout: d.retryOnTimeout,
    disable_auto_optimization: d.disableAutoOptimization,
  }));

export const marshalJobSourceSchema: z.ZodType = z
  .object({
    jobConfigPath: z.string().optional(),
    importFromGitReference: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('importFromGitBranch'),
          importFromGitBranch: z.string(),
        }),
      ])
      .optional(),
    dirtyState: z.string().optional(),
  })
  .transform(d => ({
    job_config_path: d.jobConfigPath,
    ...(d.importFromGitReference?.$case === 'importFromGitBranch' && {
      import_from_git_branch: d.importFromGitReference.importFromGitBranch,
    }),
    dirty_state: d.dirtyState,
  }));

export const marshalJobsHealthRuleSchema: z.ZodType = z
  .object({
    metric: z.string().optional(),
    op: z.string().optional(),
    value: z.bigint().optional(),
  })
  .transform(d => ({
    metric: d.metric,
    op: d.op,
    value: d.value,
  }));

export const marshalJobsHealthRulesSchema: z.ZodType = z
  .object({
    rules: z.array(z.lazy(() => marshalJobsHealthRuleSchema)).optional(),
  })
  .transform(d => ({
    rules: d.rules,
  }));

export const marshalLibrarySchema: z.ZodType = z
  .object({
    lib: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('jar'), jar: z.string()}),
        z.object({$case: z.literal('egg'), egg: z.string()}),
        z.object({
          $case: z.literal('pypi'),
          pypi: z.lazy(() => marshalPythonPyPiLibrarySchema),
        }),
        z.object({
          $case: z.literal('maven'),
          maven: z.lazy(() => marshalMavenLibrarySchema),
        }),
        z.object({
          $case: z.literal('cran'),
          cran: z.lazy(() => marshalRCranLibrarySchema),
        }),
        z.object({$case: z.literal('whl'), whl: z.string()}),
        z.object({$case: z.literal('requirements'), requirements: z.string()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.lib?.$case === 'jar' && {jar: d.lib.jar}),
    ...(d.lib?.$case === 'egg' && {egg: d.lib.egg}),
    ...(d.lib?.$case === 'pypi' && {pypi: d.lib.pypi}),
    ...(d.lib?.$case === 'maven' && {maven: d.lib.maven}),
    ...(d.lib?.$case === 'cran' && {cran: d.lib.cran}),
    ...(d.lib?.$case === 'whl' && {whl: d.lib.whl}),
    ...(d.lib?.$case === 'requirements' && {requirements: d.lib.requirements}),
  }));

export const marshalListJobComplianceForPolicySchema: z.ZodType = z
  .object({
    policyId: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    policy_id: d.policyId,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalListJobComplianceForPolicy_JobComplianceSchema: z.ZodType =
  z
    .object({
      jobId: z.bigint().optional(),
      isCompliant: z.boolean().optional(),
      violations: z.record(z.string(), z.string()).optional(),
    })
    .transform(d => ({
      job_id: d.jobId,
      is_compliant: d.isCompliant,
      violations: d.violations,
    }));

export const marshalListJobComplianceResponseSchema: z.ZodType = z
  .object({
    jobs: z
      .array(
        z.lazy(() => marshalListJobComplianceForPolicy_JobComplianceSchema)
      )
      .optional(),
    nextPageToken: z.string().optional(),
    prevPageToken: z.string().optional(),
  })
  .transform(d => ({
    jobs: d.jobs,
    next_page_token: d.nextPageToken,
    prev_page_token: d.prevPageToken,
  }));

export const marshalListJobsRequestSchema: z.ZodType = z
  .object({
    offset: z.number().int().optional(),
    limit: z.number().int().optional(),
    expandTasks: z.boolean().optional(),
    name: z.string().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    offset: d.offset,
    limit: d.limit,
    expand_tasks: d.expandTasks,
    name: d.name,
    page_token: d.pageToken,
  }));

export const marshalListJobsResponseSchema: z.ZodType = z
  .object({
    jobs: z.array(z.lazy(() => marshalBaseJobSchema)).optional(),
    hasMore: z.boolean().optional(),
    nextPageToken: z.string().optional(),
    prevPageToken: z.string().optional(),
  })
  .transform(d => ({
    jobs: d.jobs,
    has_more: d.hasMore,
    next_page_token: d.nextPageToken,
    prev_page_token: d.prevPageToken,
  }));

export const marshalListRunsRequestSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    stateConstraint: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('activeOnly'), activeOnly: z.boolean()}),
        z.object({
          $case: z.literal('completedOnly'),
          completedOnly: z.boolean(),
        }),
      ])
      .optional(),
    offset: z.number().int().optional(),
    limit: z.number().int().optional(),
    runType: z.string().optional(),
    expandTasks: z.boolean().optional(),
    startTimeFrom: z.bigint().optional(),
    startTimeTo: z.bigint().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    ...(d.stateConstraint?.$case === 'activeOnly' && {
      active_only: d.stateConstraint.activeOnly,
    }),
    ...(d.stateConstraint?.$case === 'completedOnly' && {
      completed_only: d.stateConstraint.completedOnly,
    }),
    offset: d.offset,
    limit: d.limit,
    run_type: d.runType,
    expand_tasks: d.expandTasks,
    start_time_from: d.startTimeFrom,
    start_time_to: d.startTimeTo,
    page_token: d.pageToken,
  }));

export const marshalListRunsResponseSchema: z.ZodType = z
  .object({
    runs: z.array(z.lazy(() => marshalBaseRunSchema)).optional(),
    hasMore: z.boolean().optional(),
    nextPageToken: z.string().optional(),
    prevPageToken: z.string().optional(),
  })
  .transform(d => ({
    runs: d.runs,
    has_more: d.hasMore,
    next_page_token: d.nextPageToken,
    prev_page_token: d.prevPageToken,
  }));

export const marshalLocalFileInfoSchema: z.ZodType = z
  .object({
    destination: z.string().optional(),
  })
  .transform(d => ({
    destination: d.destination,
  }));

export const marshalLogAnalyticsInfoSchema: z.ZodType = z
  .object({
    logAnalyticsWorkspaceId: z.string().optional(),
    logAnalyticsPrimaryKey: z.string().optional(),
  })
  .transform(d => ({
    log_analytics_workspace_id: d.logAnalyticsWorkspaceId,
    log_analytics_primary_key: d.logAnalyticsPrimaryKey,
  }));

export const marshalMaintenanceWindowSchema: z.ZodType = z
  .object({
    startHour: z.number().int().optional(),
    dayOfWeek: z.string().optional(),
    timezoneId: z.string().optional(),
  })
  .transform(d => ({
    start_hour: d.startHour,
    day_of_week: d.dayOfWeek,
    timezone_id: d.timezoneId,
  }));

export const marshalMavenLibrarySchema: z.ZodType = z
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

export const marshalModelTriggerConfigurationSchema: z.ZodType = z
  .object({
    securableName: z.string().optional(),
    aliases: z.array(z.string()).optional(),
    condition: z.string().optional(),
    minTimeBetweenTriggersSeconds: z.number().int().optional(),
    waitAfterLastChangeSeconds: z.number().int().optional(),
  })
  .transform(d => ({
    securable_name: d.securableName,
    aliases: d.aliases,
    condition: d.condition,
    min_time_between_triggers_seconds: d.minTimeBetweenTriggersSeconds,
    wait_after_last_change_seconds: d.waitAfterLastChangeSeconds,
  }));

export const marshalModelTriggerStateSchema: z.ZodType = z.object({});

export const marshalNodeTypeFlexibilitySchema: z.ZodType = z
  .object({
    alternateNodeTypeIds: z.array(z.string()).optional(),
    awsContextId: z.string().optional(),
  })
  .transform(d => ({
    alternate_node_type_ids: d.alternateNodeTypeIds,
    aws_context_id: d.awsContextId,
  }));

export const marshalNotebookTaskSchema: z.ZodType = z
  .object({
    notebookPath: z.string().optional(),
    baseParameters: z.record(z.string(), z.string()).optional(),
    source: z.string().optional(),
    warehouseId: z.string().optional(),
  })
  .transform(d => ({
    notebook_path: d.notebookPath,
    base_parameters: d.baseParameters,
    source: d.source,
    warehouse_id: d.warehouseId,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalNotebookTask_NotebookOutputSchema: z.ZodType = z
  .object({
    result: z.string().optional(),
    truncated: z.boolean().optional(),
  })
  .transform(d => ({
    result: d.result,
    truncated: d.truncated,
  }));

export const marshalNotificationSettingsSchema: z.ZodType = z
  .object({
    noAlertForSkippedRuns: z.boolean().optional(),
    noAlertForCanceledRuns: z.boolean().optional(),
    alertOnLastAttempt: z.boolean().optional(),
  })
  .transform(d => ({
    no_alert_for_skipped_runs: d.noAlertForSkippedRuns,
    no_alert_for_canceled_runs: d.noAlertForCanceledRuns,
    alert_on_last_attempt: d.alertOnLastAttempt,
  }));

export const marshalOutputSchemaInfoSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    expirationTime: z.bigint().optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    expiration_time: d.expirationTime,
  }));

export const marshalPerTriggerStateSchema: z.ZodType = z
  .object({
    triggerType: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('periodic'),
          periodic: z.lazy(() => marshalPeriodicTriggerStateSchema),
        }),
        z.object({
          $case: z.literal('schedule'),
          schedule: z.lazy(() => marshalScheduleTriggerStateSchema),
        }),
        z.object({
          $case: z.literal('continuous'),
          continuous: z.lazy(() => marshalContinuousTriggerStateSchema),
        }),
        z.object({
          $case: z.literal('fileArrival'),
          fileArrival: z.lazy(() => marshalFileArrivalTriggerStateSchema),
        }),
        z.object({
          $case: z.literal('tableUpdate'),
          tableUpdate: z.lazy(() => marshalTableTriggerStateSchema),
        }),
        z.object({
          $case: z.literal('model'),
          model: z.lazy(() => marshalModelTriggerStateSchema),
        }),
        z.object({
          $case: z.literal('jobCompletion'),
          jobCompletion: z.lazy(() => marshalJobCompletionTriggerStateSchema),
        }),
      ])
      .optional(),
    sqlCondition: z.lazy(() => marshalSqlConditionStateSchema).optional(),
    pauseStatus: z.string().optional(),
  })
  .transform(d => ({
    ...(d.triggerType?.$case === 'periodic' && {
      periodic: d.triggerType.periodic,
    }),
    ...(d.triggerType?.$case === 'schedule' && {
      schedule: d.triggerType.schedule,
    }),
    ...(d.triggerType?.$case === 'continuous' && {
      continuous: d.triggerType.continuous,
    }),
    ...(d.triggerType?.$case === 'fileArrival' && {
      file_arrival: d.triggerType.fileArrival,
    }),
    ...(d.triggerType?.$case === 'tableUpdate' && {
      table_update: d.triggerType.tableUpdate,
    }),
    ...(d.triggerType?.$case === 'model' && {model: d.triggerType.model}),
    ...(d.triggerType?.$case === 'jobCompletion' && {
      job_completion: d.triggerType.jobCompletion,
    }),
    sql_condition: d.sqlCondition,
    pause_status: d.pauseStatus,
  }));

export const marshalPerformanceTargetSchema: z.ZodType = z.object({});

export const marshalPeriodicTriggerConfigurationSchema: z.ZodType = z
  .object({
    interval: z.number().int().optional(),
    unit: z.string().optional(),
  })
  .transform(d => ({
    interval: d.interval,
    unit: d.unit,
  }));

export const marshalPeriodicTriggerStateSchema: z.ZodType = z
  .object({
    nextRunTime: z.bigint().optional(),
  })
  .transform(d => ({
    next_run_time: d.nextRunTime,
  }));

export const marshalPipelineParametersSchema: z.ZodType = z
  .object({
    fullRefresh: z.boolean().optional(),
    refreshSelection: z.array(z.string()).optional(),
    fullRefreshSelection: z.array(z.string()).optional(),
    resetCheckpointSelection: z.array(z.string()).optional(),
    refreshFlowSelection: z.array(z.string()).optional(),
  })
  .transform(d => ({
    full_refresh: d.fullRefresh,
    refresh_selection: d.refreshSelection,
    full_refresh_selection: d.fullRefreshSelection,
    reset_checkpoint_selection: d.resetCheckpointSelection,
    refresh_flow_selection: d.refreshFlowSelection,
  }));

export const marshalPipelineTaskSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    pipelineTaskParameters: z.record(z.string(), z.string()).optional(),
    fullRefresh: z.boolean().optional(),
    refreshSelection: z.array(z.string()).optional(),
    fullRefreshSelection: z.array(z.string()).optional(),
    resetCheckpointSelection: z.array(z.string()).optional(),
    refreshFlowSelection: z.array(z.string()).optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    parameters: d.pipelineTaskParameters,
    full_refresh: d.fullRefresh,
    refresh_selection: d.refreshSelection,
    full_refresh_selection: d.fullRefreshSelection,
    reset_checkpoint_selection: d.resetCheckpointSelection,
    refresh_flow_selection: d.refreshFlowSelection,
  }));

export const marshalPowerBiModelSchema: z.ZodType = z
  .object({
    workspaceName: z.string().optional(),
    modelName: z.string().optional(),
    storageMode: z.string().optional(),
    authenticationMethod: z.string().optional(),
    overwriteExisting: z.boolean().optional(),
  })
  .transform(d => ({
    workspace_name: d.workspaceName,
    model_name: d.modelName,
    storage_mode: d.storageMode,
    authentication_method: d.authenticationMethod,
    overwrite_existing: d.overwriteExisting,
  }));

export const marshalPowerBiTableSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    catalog: z.string().optional(),
    schema: z.string().optional(),
    storageMode: z.string().optional(),
    incrementalRefreshDatetimeColumn: z.string().optional(),
    detectDataChangesColumn: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    catalog: d.catalog,
    schema: d.schema,
    storage_mode: d.storageMode,
    incremental_refresh_datetime_column: d.incrementalRefreshDatetimeColumn,
    detect_data_changes_column: d.detectDataChangesColumn,
  }));

export const marshalPowerBiTaskSchema: z.ZodType = z
  .object({
    tables: z.array(z.lazy(() => marshalPowerBiTableSchema)).optional(),
    warehouseId: z.string().optional(),
    powerBiModel: z.lazy(() => marshalPowerBiModelSchema).optional(),
    connectionResourceName: z.string().optional(),
    refreshAfterUpdate: z.boolean().optional(),
    incrementalRefreshConfig: z
      .lazy(() => marshalIncrementalRefreshConfigSchema)
      .optional(),
  })
  .transform(d => ({
    tables: d.tables,
    warehouse_id: d.warehouseId,
    power_bi_model: d.powerBiModel,
    connection_resource_name: d.connectionResourceName,
    refresh_after_update: d.refreshAfterUpdate,
    incremental_refresh_config: d.incrementalRefreshConfig,
  }));

export const marshalPythonOperatorTaskSchema: z.ZodType = z
  .object({
    parameters: z
      .array(z.lazy(() => marshalPythonOperatorTask_ParameterSchema))
      .optional(),
    main: z.string().optional(),
  })
  .transform(d => ({
    parameters: d.parameters,
    main: d.main,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPythonOperatorTask_ParameterSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    value: d.value,
  }));

export const marshalPythonPyPiLibrarySchema: z.ZodType = z
  .object({
    package: z.string().optional(),
    repo: z.string().optional(),
  })
  .transform(d => ({
    package: d.package,
    repo: d.repo,
  }));

export const marshalPythonWheelTaskSchema: z.ZodType = z
  .object({
    packageName: z.string().optional(),
    entryPoint: z.string().optional(),
    parameters: z.array(z.string()).optional(),
    namedParameters: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    package_name: d.packageName,
    entry_point: d.entryPoint,
    parameters: d.parameters,
    named_parameters: d.namedParameters,
  }));

export const marshalQualifiedNameSchema: z.ZodType = z
  .object({
    catalog: z.string().optional(),
    schema: z.string().optional(),
    table: z.string().optional(),
  })
  .transform(d => ({
    catalog: d.catalog,
    schema: d.schema,
    table: d.table,
  }));

export const marshalQueueDetailsSchema: z.ZodType = z
  .object({
    code: z.string().optional(),
    message: z.string().optional(),
  })
  .transform(d => ({
    code: d.code,
    message: d.message,
  }));

export const marshalQueueDetailsCodeSchema: z.ZodType = z.object({});

export const marshalQueueSettingsSchema: z.ZodType = z
  .object({
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    enabled: d.enabled,
  }));

export const marshalRCranLibrarySchema: z.ZodType = z
  .object({
    package: z.string().optional(),
    repo: z.string().optional(),
  })
  .transform(d => ({
    package: d.package,
    repo: d.repo,
  }));

export const marshalRepairSchema: z.ZodType = z
  .object({
    type: z.string().optional(),
    startTime: z.bigint().optional(),
    endTime: z.bigint().optional(),
    state: z.lazy(() => marshalRunStateSchema).optional(),
    id: z.bigint().optional(),
    taskRunIds: z.array(z.bigint()).optional(),
    status: z.lazy(() => marshalRunStatusSchema).optional(),
    effectivePerformanceTarget: z.string().optional(),
  })
  .transform(d => ({
    type: d.type,
    start_time: d.startTime,
    end_time: d.endTime,
    state: d.state,
    id: d.id,
    task_run_ids: d.taskRunIds,
    status: d.status,
    effective_performance_target: d.effectivePerformanceTarget,
  }));

export const marshalRepairRunRequestSchema: z.ZodType = z
  .object({
    runId: z.bigint().optional(),
    latestRepairId: z.bigint().optional(),
    rerunTasks: z.array(z.string()).optional(),
    jobParameters: z.record(z.string(), z.string()).optional(),
    rerunAllFailedTasks: z.boolean().optional(),
    rerunDependentTasks: z.boolean().optional(),
    performanceTarget: z.string().optional(),
    durationTarget: z.string().optional(),
    pipelineParams: z.lazy(() => marshalPipelineParametersSchema).optional(),
    jarParams: z.array(z.string()).optional(),
    notebookParams: z.record(z.string(), z.string()).optional(),
    pythonParams: z.array(z.string()).optional(),
    sparkSubmitParams: z.array(z.string()).optional(),
    pythonNamedParams: z.record(z.string(), z.string()).optional(),
    sqlParams: z.record(z.string(), z.string()).optional(),
    dbtCommands: z.array(z.string()).optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    latest_repair_id: d.latestRepairId,
    rerun_tasks: d.rerunTasks,
    job_parameters: d.jobParameters,
    rerun_all_failed_tasks: d.rerunAllFailedTasks,
    rerun_dependent_tasks: d.rerunDependentTasks,
    performance_target: d.performanceTarget,
    duration_target: d.durationTarget,
    pipeline_params: d.pipelineParams,
    jar_params: d.jarParams,
    notebook_params: d.notebookParams,
    python_params: d.pythonParams,
    spark_submit_params: d.sparkSubmitParams,
    python_named_params: d.pythonNamedParams,
    sql_params: d.sqlParams,
    dbt_commands: d.dbtCommands,
  }));

export const marshalRepairRunResponseSchema: z.ZodType = z
  .object({
    repairId: z.bigint().optional(),
  })
  .transform(d => ({
    repair_id: d.repairId,
  }));

export const marshalResetJobRequestSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    newSettings: z.lazy(() => marshalJobSettingsSchema).optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    new_settings: d.newSettings,
  }));

export const marshalResetJobResponseSchema: z.ZodType = z.object({});

export const marshalResolvedValuesSchema: z.ZodType = z
  .object({
    resolved: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('notebookTask'),
          notebookTask: z.lazy(
            () => marshalResolvedValues_NotebookTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('sparkJarTask'),
          sparkJarTask: z.lazy(
            () => marshalResolvedValues_SparkJarTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('sparkPythonTask'),
          sparkPythonTask: z.lazy(
            () => marshalResolvedValues_SparkPythonTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('sparkSubmitTask'),
          sparkSubmitTask: z.lazy(
            () => marshalResolvedValues_SparkSubmitTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('pythonWheelTask'),
          pythonWheelTask: z.lazy(
            () => marshalResolvedValues_PythonWheelTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('dbtTask'),
          dbtTask: z.lazy(
            () => marshalResolvedValues_DbtTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('sqlTask'),
          sqlTask: z.lazy(
            () => marshalResolvedValues_SqlTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('runJobTask'),
          runJobTask: z.lazy(
            () => marshalResolvedValues_RunJobTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('conditionTask'),
          conditionTask: z.lazy(
            () => marshalResolvedValues_ConditionTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('simulationTask'),
          simulationTask: z.lazy(
            () => marshalResolvedValues_SimulationTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('pipelineTask'),
          pipelineTask: z.lazy(
            () => marshalResolvedValues_PipelineTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('aiRuntimeTask'),
          aiRuntimeTask: z.lazy(
            () => marshalResolvedValues_AiRuntimeTaskResolvedValuesSchema
          ),
        }),
        z.object({
          $case: z.literal('aiFunctionTask'),
          aiFunctionTask: z.lazy(
            () => marshalResolvedValues_AiFunctionTaskResolvedValuesSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.resolved?.$case === 'notebookTask' && {
      notebook_task: d.resolved.notebookTask,
    }),
    ...(d.resolved?.$case === 'sparkJarTask' && {
      spark_jar_task: d.resolved.sparkJarTask,
    }),
    ...(d.resolved?.$case === 'sparkPythonTask' && {
      spark_python_task: d.resolved.sparkPythonTask,
    }),
    ...(d.resolved?.$case === 'sparkSubmitTask' && {
      spark_submit_task: d.resolved.sparkSubmitTask,
    }),
    ...(d.resolved?.$case === 'pythonWheelTask' && {
      python_wheel_task: d.resolved.pythonWheelTask,
    }),
    ...(d.resolved?.$case === 'dbtTask' && {dbt_task: d.resolved.dbtTask}),
    ...(d.resolved?.$case === 'sqlTask' && {sql_task: d.resolved.sqlTask}),
    ...(d.resolved?.$case === 'runJobTask' && {
      run_job_task: d.resolved.runJobTask,
    }),
    ...(d.resolved?.$case === 'conditionTask' && {
      condition_task: d.resolved.conditionTask,
    }),
    ...(d.resolved?.$case === 'simulationTask' && {
      simulation_task: d.resolved.simulationTask,
    }),
    ...(d.resolved?.$case === 'pipelineTask' && {
      pipeline_task: d.resolved.pipelineTask,
    }),
    ...(d.resolved?.$case === 'aiRuntimeTask' && {
      ai_runtime_task: d.resolved.aiRuntimeTask,
    }),
    ...(d.resolved?.$case === 'aiFunctionTask' && {
      ai_function_task: d.resolved.aiFunctionTask,
    }),
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_AiFunctionTaskResolvedValuesSchema: z.ZodType =
  z
    .object({
      deltaTable: z.lazy(() => marshalDeltaTableSourceSchema).optional(),
    })
    .transform(d => ({
      delta_table: d.deltaTable,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_AiRuntimeTaskResolvedValuesSchema: z.ZodType =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_ConditionTaskResolvedValuesSchema: z.ZodType =
  z
    .object({
      left: z.string().optional(),
      right: z.string().optional(),
    })
    .transform(d => ({
      left: d.left,
      right: d.right,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_DbtTaskResolvedValuesSchema: z.ZodType = z
  .object({
    commands: z.array(z.string()).optional(),
  })
  .transform(d => ({
    commands: d.commands,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_NotebookTaskResolvedValuesSchema: z.ZodType =
  z
    .object({
      baseParameters: z.record(z.string(), z.string()).optional(),
    })
    .transform(d => ({
      base_parameters: d.baseParameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_PipelineTaskResolvedValuesSchema: z.ZodType =
  z
    .object({
      pipelineTaskParameters: z.record(z.string(), z.string()).optional(),
    })
    .transform(d => ({
      parameters: d.pipelineTaskParameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_PythonWheelTaskResolvedValuesSchema: z.ZodType =
  z
    .object({
      parameters: z.array(z.string()).optional(),
      namedParameters: z.record(z.string(), z.string()).optional(),
    })
    .transform(d => ({
      parameters: d.parameters,
      named_parameters: d.namedParameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_RunJobTaskResolvedValuesSchema: z.ZodType = z
  .object({
    parameters: z.record(z.string(), z.string()).optional(),
    jobParameters: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    parameters: d.parameters,
    job_parameters: d.jobParameters,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_SimulationTaskResolvedValuesSchema: z.ZodType =
  z
    .object({
      parameters: z.record(z.string(), z.string()).optional(),
    })
    .transform(d => ({
      parameters: d.parameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_SparkJarTaskResolvedValuesSchema: z.ZodType =
  z
    .object({
      parameters: z.array(z.string()).optional(),
    })
    .transform(d => ({
      parameters: d.parameters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_SparkPythonTaskResolvedValuesSchema: z.ZodType =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_SparkSubmitTaskResolvedValuesSchema: z.ZodType =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalResolvedValues_SqlTaskResolvedValuesSchema: z.ZodType = z
  .object({
    parameters: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    parameters: d.parameters,
  }));

export const marshalRunSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    runId: z.bigint().optional(),
    creatorUserName: z.string().optional(),
    numberInJob: z.bigint().optional(),
    originalAttemptRunId: z.bigint().optional(),
    state: z.lazy(() => marshalRunStateSchema).optional(),
    schedule: z.lazy(() => marshalCronScheduleSchema).optional(),
    clusterSpec: z.lazy(() => marshalClusterSpecSchema).optional(),
    clusterInstance: z.lazy(() => marshalClusterInstanceSchema).optional(),
    jobParameters: z
      .array(z.lazy(() => marshalRun_JobLevelParametersSchema))
      .optional(),
    overridingParameters: z.lazy(() => marshalRunParametersSchema).optional(),
    trigger: z.string().optional(),
    triggerInfo: z.lazy(() => marshalRunTriggerInfoSchema).optional(),
    runName: z.string().optional(),
    runPageUrl: z.string().optional(),
    runType: z.string().optional(),
    tasks: z.array(z.lazy(() => marshalRunTaskSchema)).optional(),
    description: z.string().optional(),
    attemptNumber: z.number().int().optional(),
    jobClusters: z.array(z.lazy(() => marshalJobClusterSchema)).optional(),
    gitSource: z.lazy(() => marshalGitSourceSchema).optional(),
    repairHistory: z.array(z.lazy(() => marshalRepairSchema)).optional(),
    status: z.lazy(() => marshalRunStatusSchema).optional(),
    jobRunId: z.bigint().optional(),
    hasMore: z.boolean().optional(),
    effectivePerformanceTarget: z.string().optional(),
    durationTarget: z.string().optional(),
    effectiveUsagePolicyId: z.string().optional(),
    environmentVariables: z
      .array(z.lazy(() => marshalJobEnvironmentVariablesSchema))
      .optional(),
    deploymentId: z.string().optional(),
    versionId: z.string().optional(),
    startTime: z.bigint().optional(),
    setupDuration: z.bigint().optional(),
    executionDuration: z.bigint().optional(),
    cleanupDuration: z.bigint().optional(),
    endTime: z.bigint().optional(),
    runDuration: z.bigint().optional(),
    queueDuration: z.bigint().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    run_id: d.runId,
    creator_user_name: d.creatorUserName,
    number_in_job: d.numberInJob,
    original_attempt_run_id: d.originalAttemptRunId,
    state: d.state,
    schedule: d.schedule,
    cluster_spec: d.clusterSpec,
    cluster_instance: d.clusterInstance,
    job_parameters: d.jobParameters,
    overriding_parameters: d.overridingParameters,
    trigger: d.trigger,
    trigger_info: d.triggerInfo,
    run_name: d.runName,
    run_page_url: d.runPageUrl,
    run_type: d.runType,
    tasks: d.tasks,
    description: d.description,
    attempt_number: d.attemptNumber,
    job_clusters: d.jobClusters,
    git_source: d.gitSource,
    repair_history: d.repairHistory,
    status: d.status,
    job_run_id: d.jobRunId,
    has_more: d.hasMore,
    effective_performance_target: d.effectivePerformanceTarget,
    duration_target: d.durationTarget,
    effective_usage_policy_id: d.effectiveUsagePolicyId,
    environment_variables: d.environmentVariables,
    deployment_id: d.deploymentId,
    version_id: d.versionId,
    start_time: d.startTime,
    setup_duration: d.setupDuration,
    execution_duration: d.executionDuration,
    cleanup_duration: d.cleanupDuration,
    end_time: d.endTime,
    run_duration: d.runDuration,
    queue_duration: d.queueDuration,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalRun_JobLevelParametersSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    default: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    default: d.default,
    value: d.value,
  }));

export const marshalRunJobTaskSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    jobParameters: z.record(z.string(), z.string()).optional(),
    pipelineParams: z.lazy(() => marshalPipelineParametersSchema).optional(),
    jarParams: z.array(z.string()).optional(),
    notebookParams: z.record(z.string(), z.string()).optional(),
    pythonParams: z.array(z.string()).optional(),
    sparkSubmitParams: z.array(z.string()).optional(),
    pythonNamedParams: z.record(z.string(), z.string()).optional(),
    sqlParams: z.record(z.string(), z.string()).optional(),
    dbtCommands: z.array(z.string()).optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    job_parameters: d.jobParameters,
    pipeline_params: d.pipelineParams,
    jar_params: d.jarParams,
    notebook_params: d.notebookParams,
    python_params: d.pythonParams,
    spark_submit_params: d.sparkSubmitParams,
    python_named_params: d.pythonNamedParams,
    sql_params: d.sqlParams,
    dbt_commands: d.dbtCommands,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalRunJobTask_RunJobTaskOutputSchema: z.ZodType = z
  .object({
    runId: z.bigint().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
  }));

export const marshalRunLifeCycleStateSchema: z.ZodType = z.object({});

export const marshalRunLifecycleStateV2Schema: z.ZodType = z.object({});

export const marshalRunNowRequestSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    jobParameters: z.record(z.string(), z.string()).optional(),
    idempotencyToken: z.string().optional(),
    queue: z.lazy(() => marshalQueueSettingsSchema).optional(),
    only: z.array(z.string()).optional(),
    performanceTarget: z.string().optional(),
    durationTarget: z.string().optional(),
    pipelineParams: z.lazy(() => marshalPipelineParametersSchema).optional(),
    jarParams: z.array(z.string()).optional(),
    notebookParams: z.record(z.string(), z.string()).optional(),
    pythonParams: z.array(z.string()).optional(),
    sparkSubmitParams: z.array(z.string()).optional(),
    pythonNamedParams: z.record(z.string(), z.string()).optional(),
    sqlParams: z.record(z.string(), z.string()).optional(),
    dbtCommands: z.array(z.string()).optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    job_parameters: d.jobParameters,
    idempotency_token: d.idempotencyToken,
    queue: d.queue,
    only: d.only,
    performance_target: d.performanceTarget,
    duration_target: d.durationTarget,
    pipeline_params: d.pipelineParams,
    jar_params: d.jarParams,
    notebook_params: d.notebookParams,
    python_params: d.pythonParams,
    spark_submit_params: d.sparkSubmitParams,
    python_named_params: d.pythonNamedParams,
    sql_params: d.sqlParams,
    dbt_commands: d.dbtCommands,
  }));

export const marshalRunNowResponseSchema: z.ZodType = z
  .object({
    runId: z.bigint().optional(),
    numberInJob: z.bigint().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    number_in_job: d.numberInJob,
  }));

export const marshalRunParametersSchema: z.ZodType = z
  .object({
    pipelineParams: z.lazy(() => marshalPipelineParametersSchema).optional(),
    jarParams: z.array(z.string()).optional(),
    notebookParams: z.record(z.string(), z.string()).optional(),
    pythonParams: z.array(z.string()).optional(),
    sparkSubmitParams: z.array(z.string()).optional(),
    pythonNamedParams: z.record(z.string(), z.string()).optional(),
    sqlParams: z.record(z.string(), z.string()).optional(),
    dbtCommands: z.array(z.string()).optional(),
  })
  .transform(d => ({
    pipeline_params: d.pipelineParams,
    jar_params: d.jarParams,
    notebook_params: d.notebookParams,
    python_params: d.pythonParams,
    spark_submit_params: d.sparkSubmitParams,
    python_named_params: d.pythonNamedParams,
    sql_params: d.sqlParams,
    dbt_commands: d.dbtCommands,
  }));

export const marshalRunResultStateSchema: z.ZodType = z.object({});

export const marshalRunStateSchema: z.ZodType = z
  .object({
    lifeCycleState: z.string().optional(),
    resultState: z.string().optional(),
    stateMessage: z.string().optional(),
    userCancelledOrTimedout: z.boolean().optional(),
    queueReason: z.string().optional(),
  })
  .transform(d => ({
    life_cycle_state: d.lifeCycleState,
    result_state: d.resultState,
    state_message: d.stateMessage,
    user_cancelled_or_timedout: d.userCancelledOrTimedout,
    queue_reason: d.queueReason,
  }));

export const marshalRunStatusSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
    terminationDetails: z
      .lazy(() => marshalTerminationDetailsSchema)
      .optional(),
    queueDetails: z.lazy(() => marshalQueueDetailsSchema).optional(),
  })
  .transform(d => ({
    state: d.state,
    termination_details: d.terminationDetails,
    queue_details: d.queueDetails,
  }));

export const marshalRunTaskSchema: z.ZodType = z
  .object({
    runId: z.bigint().optional(),
    state: z.lazy(() => marshalRunStateSchema).optional(),
    runPageUrl: z.string().optional(),
    clusterInstance: z.lazy(() => marshalClusterInstanceSchema).optional(),
    attemptNumber: z.number().int().optional(),
    gitSource: z.lazy(() => marshalGitSourceSchema).optional(),
    resolvedValues: z.lazy(() => marshalResolvedValuesSchema).optional(),
    status: z.lazy(() => marshalRunStatusSchema).optional(),
    effectivePerformanceTarget: z.string().optional(),
    taskKey: z.string().optional(),
    description: z.string().optional(),
    dependsOn: z.array(z.lazy(() => marshalTaskDependencySchema)).optional(),
    runIf: z.string().optional(),
    timeoutSeconds: z.number().int().optional(),
    emailNotifications: z
      .lazy(() => marshalJobEmailNotificationsSchema)
      .optional(),
    health: z.lazy(() => marshalJobsHealthRulesSchema).optional(),
    notificationSettings: z
      .lazy(() => marshalNotificationSettingsSchema)
      .optional(),
    webhookNotifications: z
      .lazy(() => marshalWebhookNotificationsSchema)
      .optional(),
    environmentRef: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('environmentKey'),
          environmentKey: z.string(),
        }),
      ])
      .optional(),
    disabled: z.boolean().optional(),
    compute: z.lazy(() => marshalComputeSchema).optional(),
    environmentVariablesKey: z.string().optional(),
    task: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('notebookTask'),
          notebookTask: z.lazy(() => marshalNotebookTaskSchema),
        }),
        z.object({
          $case: z.literal('sparkJarTask'),
          sparkJarTask: z.lazy(() => marshalSparkJarTaskSchema),
        }),
        z.object({
          $case: z.literal('sparkPythonTask'),
          sparkPythonTask: z.lazy(() => marshalSparkPythonTaskSchema),
        }),
        z.object({
          $case: z.literal('sparkSubmitTask'),
          sparkSubmitTask: z.lazy(() => marshalSparkSubmitTaskSchema),
        }),
        z.object({
          $case: z.literal('pipelineTask'),
          pipelineTask: z.lazy(() => marshalPipelineTaskSchema),
        }),
        z.object({
          $case: z.literal('pythonWheelTask'),
          pythonWheelTask: z.lazy(() => marshalPythonWheelTaskSchema),
        }),
        z.object({
          $case: z.literal('dbtTask'),
          dbtTask: z.lazy(() => marshalDbtTaskSchema),
        }),
        z.object({
          $case: z.literal('sqlTask'),
          sqlTask: z.lazy(() => marshalSqlTaskSchema),
        }),
        z.object({
          $case: z.literal('runJobTask'),
          runJobTask: z.lazy(() => marshalRunJobTaskSchema),
        }),
        z.object({
          $case: z.literal('conditionTask'),
          conditionTask: z.lazy(() => marshalConditionTaskSchema),
        }),
        z.object({
          $case: z.literal('forEachTask'),
          forEachTask: z.lazy(() => marshalForEachTaskSchema),
        }),
        z.object({
          $case: z.literal('cleanRoomsNotebookTask'),
          cleanRoomsNotebookTask: z.lazy(
            () => marshalCleanRoomsNotebookTaskSchema
          ),
        }),
        z.object({
          $case: z.literal('genAiComputeTask'),
          genAiComputeTask: z.lazy(() => marshalGenAiComputeTaskSchema),
        }),
        z.object({
          $case: z.literal('alertTask'),
          alertTask: z.lazy(() => marshalAlertTaskSchema),
        }),
        z.object({
          $case: z.literal('powerBiTask'),
          powerBiTask: z.lazy(() => marshalPowerBiTaskSchema),
        }),
        z.object({
          $case: z.literal('dashboardTask'),
          dashboardTask: z.lazy(() => marshalDashboardTaskSchema),
        }),
        z.object({
          $case: z.literal('dbtCloudTask'),
          dbtCloudTask: z.lazy(() => marshalDbtCloudTaskSchema),
        }),
        z.object({
          $case: z.literal('dbtPlatformTask'),
          dbtPlatformTask: z.lazy(() => marshalDbtPlatformTaskSchema),
        }),
        z.object({
          $case: z.literal('pythonOperatorTask'),
          pythonOperatorTask: z.lazy(() => marshalPythonOperatorTaskSchema),
        }),
        z.object({
          $case: z.literal('aiRuntimeTask'),
          aiRuntimeTask: z.lazy(() => marshalAiRuntimeTaskSchema),
        }),
        z.object({
          $case: z.literal('aiFunctionTask'),
          aiFunctionTask: z.lazy(() => marshalAiFunctionTaskSchema),
        }),
      ])
      .optional(),
    spec: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('existingClusterId'),
          existingClusterId: z.string(),
        }),
        z.object({
          $case: z.literal('newCluster'),
          newCluster: z.lazy(() => marshalClusterSpec_NewClusterSchema),
        }),
        z.object({
          $case: z.literal('jobClusterKey'),
          jobClusterKey: z.string(),
        }),
      ])
      .optional(),
    libraries: z.array(z.lazy(() => marshalLibrarySchema)).optional(),
    maxRetries: z.number().int().optional(),
    minRetryIntervalMillis: z.number().int().optional(),
    retryOnTimeout: z.boolean().optional(),
    disableAutoOptimization: z.boolean().optional(),
    startTime: z.bigint().optional(),
    setupDuration: z.bigint().optional(),
    executionDuration: z.bigint().optional(),
    cleanupDuration: z.bigint().optional(),
    endTime: z.bigint().optional(),
    runDuration: z.bigint().optional(),
    queueDuration: z.bigint().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    state: d.state,
    run_page_url: d.runPageUrl,
    cluster_instance: d.clusterInstance,
    attempt_number: d.attemptNumber,
    git_source: d.gitSource,
    resolved_values: d.resolvedValues,
    status: d.status,
    effective_performance_target: d.effectivePerformanceTarget,
    task_key: d.taskKey,
    description: d.description,
    depends_on: d.dependsOn,
    run_if: d.runIf,
    timeout_seconds: d.timeoutSeconds,
    email_notifications: d.emailNotifications,
    health: d.health,
    notification_settings: d.notificationSettings,
    webhook_notifications: d.webhookNotifications,
    ...(d.environmentRef?.$case === 'environmentKey' && {
      environment_key: d.environmentRef.environmentKey,
    }),
    disabled: d.disabled,
    compute: d.compute,
    environment_variables_key: d.environmentVariablesKey,
    ...(d.task?.$case === 'notebookTask' && {
      notebook_task: d.task.notebookTask,
    }),
    ...(d.task?.$case === 'sparkJarTask' && {
      spark_jar_task: d.task.sparkJarTask,
    }),
    ...(d.task?.$case === 'sparkPythonTask' && {
      spark_python_task: d.task.sparkPythonTask,
    }),
    ...(d.task?.$case === 'sparkSubmitTask' && {
      spark_submit_task: d.task.sparkSubmitTask,
    }),
    ...(d.task?.$case === 'pipelineTask' && {
      pipeline_task: d.task.pipelineTask,
    }),
    ...(d.task?.$case === 'pythonWheelTask' && {
      python_wheel_task: d.task.pythonWheelTask,
    }),
    ...(d.task?.$case === 'dbtTask' && {dbt_task: d.task.dbtTask}),
    ...(d.task?.$case === 'sqlTask' && {sql_task: d.task.sqlTask}),
    ...(d.task?.$case === 'runJobTask' && {run_job_task: d.task.runJobTask}),
    ...(d.task?.$case === 'conditionTask' && {
      condition_task: d.task.conditionTask,
    }),
    ...(d.task?.$case === 'forEachTask' && {for_each_task: d.task.forEachTask}),
    ...(d.task?.$case === 'cleanRoomsNotebookTask' && {
      clean_rooms_notebook_task: d.task.cleanRoomsNotebookTask,
    }),
    ...(d.task?.$case === 'genAiComputeTask' && {
      gen_ai_compute_task: d.task.genAiComputeTask,
    }),
    ...(d.task?.$case === 'alertTask' && {alert_task: d.task.alertTask}),
    ...(d.task?.$case === 'powerBiTask' && {power_bi_task: d.task.powerBiTask}),
    ...(d.task?.$case === 'dashboardTask' && {
      dashboard_task: d.task.dashboardTask,
    }),
    ...(d.task?.$case === 'dbtCloudTask' && {
      dbt_cloud_task: d.task.dbtCloudTask,
    }),
    ...(d.task?.$case === 'dbtPlatformTask' && {
      dbt_platform_task: d.task.dbtPlatformTask,
    }),
    ...(d.task?.$case === 'pythonOperatorTask' && {
      python_operator_task: d.task.pythonOperatorTask,
    }),
    ...(d.task?.$case === 'aiRuntimeTask' && {
      ai_runtime_task: d.task.aiRuntimeTask,
    }),
    ...(d.task?.$case === 'aiFunctionTask' && {
      ai_function_task: d.task.aiFunctionTask,
    }),
    ...(d.spec?.$case === 'existingClusterId' && {
      existing_cluster_id: d.spec.existingClusterId,
    }),
    ...(d.spec?.$case === 'newCluster' && {new_cluster: d.spec.newCluster}),
    ...(d.spec?.$case === 'jobClusterKey' && {
      job_cluster_key: d.spec.jobClusterKey,
    }),
    libraries: d.libraries,
    max_retries: d.maxRetries,
    min_retry_interval_millis: d.minRetryIntervalMillis,
    retry_on_timeout: d.retryOnTimeout,
    disable_auto_optimization: d.disableAutoOptimization,
    start_time: d.startTime,
    setup_duration: d.setupDuration,
    execution_duration: d.executionDuration,
    cleanup_duration: d.cleanupDuration,
    end_time: d.endTime,
    run_duration: d.runDuration,
    queue_duration: d.queueDuration,
  }));

export const marshalRunTaskSettingsSchema: z.ZodType = z
  .object({
    taskKey: z.string().optional(),
    description: z.string().optional(),
    dependsOn: z.array(z.lazy(() => marshalTaskDependencySchema)).optional(),
    runIf: z.string().optional(),
    timeoutSeconds: z.number().int().optional(),
    emailNotifications: z
      .lazy(() => marshalJobEmailNotificationsSchema)
      .optional(),
    health: z.lazy(() => marshalJobsHealthRulesSchema).optional(),
    notificationSettings: z
      .lazy(() => marshalNotificationSettingsSchema)
      .optional(),
    webhookNotifications: z
      .lazy(() => marshalWebhookNotificationsSchema)
      .optional(),
    environmentRef: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('environmentKey'),
          environmentKey: z.string(),
        }),
      ])
      .optional(),
    disabled: z.boolean().optional(),
    compute: z.lazy(() => marshalComputeSchema).optional(),
    environmentVariablesKey: z.string().optional(),
    task: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('notebookTask'),
          notebookTask: z.lazy(() => marshalNotebookTaskSchema),
        }),
        z.object({
          $case: z.literal('sparkJarTask'),
          sparkJarTask: z.lazy(() => marshalSparkJarTaskSchema),
        }),
        z.object({
          $case: z.literal('sparkPythonTask'),
          sparkPythonTask: z.lazy(() => marshalSparkPythonTaskSchema),
        }),
        z.object({
          $case: z.literal('sparkSubmitTask'),
          sparkSubmitTask: z.lazy(() => marshalSparkSubmitTaskSchema),
        }),
        z.object({
          $case: z.literal('pipelineTask'),
          pipelineTask: z.lazy(() => marshalPipelineTaskSchema),
        }),
        z.object({
          $case: z.literal('pythonWheelTask'),
          pythonWheelTask: z.lazy(() => marshalPythonWheelTaskSchema),
        }),
        z.object({
          $case: z.literal('dbtTask'),
          dbtTask: z.lazy(() => marshalDbtTaskSchema),
        }),
        z.object({
          $case: z.literal('sqlTask'),
          sqlTask: z.lazy(() => marshalSqlTaskSchema),
        }),
        z.object({
          $case: z.literal('runJobTask'),
          runJobTask: z.lazy(() => marshalRunJobTaskSchema),
        }),
        z.object({
          $case: z.literal('conditionTask'),
          conditionTask: z.lazy(() => marshalConditionTaskSchema),
        }),
        z.object({
          $case: z.literal('forEachTask'),
          forEachTask: z.lazy(() => marshalForEachTaskSchema),
        }),
        z.object({
          $case: z.literal('cleanRoomsNotebookTask'),
          cleanRoomsNotebookTask: z.lazy(
            () => marshalCleanRoomsNotebookTaskSchema
          ),
        }),
        z.object({
          $case: z.literal('genAiComputeTask'),
          genAiComputeTask: z.lazy(() => marshalGenAiComputeTaskSchema),
        }),
        z.object({
          $case: z.literal('alertTask'),
          alertTask: z.lazy(() => marshalAlertTaskSchema),
        }),
        z.object({
          $case: z.literal('powerBiTask'),
          powerBiTask: z.lazy(() => marshalPowerBiTaskSchema),
        }),
        z.object({
          $case: z.literal('dashboardTask'),
          dashboardTask: z.lazy(() => marshalDashboardTaskSchema),
        }),
        z.object({
          $case: z.literal('dbtCloudTask'),
          dbtCloudTask: z.lazy(() => marshalDbtCloudTaskSchema),
        }),
        z.object({
          $case: z.literal('dbtPlatformTask'),
          dbtPlatformTask: z.lazy(() => marshalDbtPlatformTaskSchema),
        }),
        z.object({
          $case: z.literal('pythonOperatorTask'),
          pythonOperatorTask: z.lazy(() => marshalPythonOperatorTaskSchema),
        }),
        z.object({
          $case: z.literal('aiRuntimeTask'),
          aiRuntimeTask: z.lazy(() => marshalAiRuntimeTaskSchema),
        }),
        z.object({
          $case: z.literal('aiFunctionTask'),
          aiFunctionTask: z.lazy(() => marshalAiFunctionTaskSchema),
        }),
      ])
      .optional(),
    spec: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('existingClusterId'),
          existingClusterId: z.string(),
        }),
        z.object({
          $case: z.literal('newCluster'),
          newCluster: z.lazy(() => marshalClusterSpec_NewClusterSchema),
        }),
        z.object({
          $case: z.literal('jobClusterKey'),
          jobClusterKey: z.string(),
        }),
      ])
      .optional(),
    libraries: z.array(z.lazy(() => marshalLibrarySchema)).optional(),
    maxRetries: z.number().int().optional(),
    minRetryIntervalMillis: z.number().int().optional(),
    retryOnTimeout: z.boolean().optional(),
    disableAutoOptimization: z.boolean().optional(),
  })
  .transform(d => ({
    task_key: d.taskKey,
    description: d.description,
    depends_on: d.dependsOn,
    run_if: d.runIf,
    timeout_seconds: d.timeoutSeconds,
    email_notifications: d.emailNotifications,
    health: d.health,
    notification_settings: d.notificationSettings,
    webhook_notifications: d.webhookNotifications,
    ...(d.environmentRef?.$case === 'environmentKey' && {
      environment_key: d.environmentRef.environmentKey,
    }),
    disabled: d.disabled,
    compute: d.compute,
    environment_variables_key: d.environmentVariablesKey,
    ...(d.task?.$case === 'notebookTask' && {
      notebook_task: d.task.notebookTask,
    }),
    ...(d.task?.$case === 'sparkJarTask' && {
      spark_jar_task: d.task.sparkJarTask,
    }),
    ...(d.task?.$case === 'sparkPythonTask' && {
      spark_python_task: d.task.sparkPythonTask,
    }),
    ...(d.task?.$case === 'sparkSubmitTask' && {
      spark_submit_task: d.task.sparkSubmitTask,
    }),
    ...(d.task?.$case === 'pipelineTask' && {
      pipeline_task: d.task.pipelineTask,
    }),
    ...(d.task?.$case === 'pythonWheelTask' && {
      python_wheel_task: d.task.pythonWheelTask,
    }),
    ...(d.task?.$case === 'dbtTask' && {dbt_task: d.task.dbtTask}),
    ...(d.task?.$case === 'sqlTask' && {sql_task: d.task.sqlTask}),
    ...(d.task?.$case === 'runJobTask' && {run_job_task: d.task.runJobTask}),
    ...(d.task?.$case === 'conditionTask' && {
      condition_task: d.task.conditionTask,
    }),
    ...(d.task?.$case === 'forEachTask' && {for_each_task: d.task.forEachTask}),
    ...(d.task?.$case === 'cleanRoomsNotebookTask' && {
      clean_rooms_notebook_task: d.task.cleanRoomsNotebookTask,
    }),
    ...(d.task?.$case === 'genAiComputeTask' && {
      gen_ai_compute_task: d.task.genAiComputeTask,
    }),
    ...(d.task?.$case === 'alertTask' && {alert_task: d.task.alertTask}),
    ...(d.task?.$case === 'powerBiTask' && {power_bi_task: d.task.powerBiTask}),
    ...(d.task?.$case === 'dashboardTask' && {
      dashboard_task: d.task.dashboardTask,
    }),
    ...(d.task?.$case === 'dbtCloudTask' && {
      dbt_cloud_task: d.task.dbtCloudTask,
    }),
    ...(d.task?.$case === 'dbtPlatformTask' && {
      dbt_platform_task: d.task.dbtPlatformTask,
    }),
    ...(d.task?.$case === 'pythonOperatorTask' && {
      python_operator_task: d.task.pythonOperatorTask,
    }),
    ...(d.task?.$case === 'aiRuntimeTask' && {
      ai_runtime_task: d.task.aiRuntimeTask,
    }),
    ...(d.task?.$case === 'aiFunctionTask' && {
      ai_function_task: d.task.aiFunctionTask,
    }),
    ...(d.spec?.$case === 'existingClusterId' && {
      existing_cluster_id: d.spec.existingClusterId,
    }),
    ...(d.spec?.$case === 'newCluster' && {new_cluster: d.spec.newCluster}),
    ...(d.spec?.$case === 'jobClusterKey' && {
      job_cluster_key: d.spec.jobClusterKey,
    }),
    libraries: d.libraries,
    max_retries: d.maxRetries,
    min_retry_interval_millis: d.minRetryIntervalMillis,
    retry_on_timeout: d.retryOnTimeout,
    disable_auto_optimization: d.disableAutoOptimization,
  }));

export const marshalRunTriggerInfoSchema: z.ZodType = z
  .object({
    sqlCondition: z
      .lazy(() => marshalSqlConditionRunInfoDetailsSchema)
      .optional(),
    jobCompletion: z
      .lazy(() => marshalJobCompletionTriggerRunInfoDetailsSchema)
      .optional(),
    runId: z.bigint().optional(),
  })
  .transform(d => ({
    sql_condition: d.sqlCondition,
    job_completion: d.jobCompletion,
    run_id: d.runId,
  }));

export const marshalS3StorageInfoSchema: z.ZodType = z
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

export const marshalScheduleTriggerStateSchema: z.ZodType = z.object({});

export const marshalSparkJarTaskSchema: z.ZodType = z
  .object({
    jarUri: z.string().optional(),
    mainClassName: z.string().optional(),
    parameters: z.array(z.string()).optional(),
    runAsRepl: z.boolean().optional(),
  })
  .transform(d => ({
    jar_uri: d.jarUri,
    main_class_name: d.mainClassName,
    parameters: d.parameters,
    run_as_repl: d.runAsRepl,
  }));

export const marshalSparkPythonTaskSchema: z.ZodType = z
  .object({
    pythonFile: z.string().optional(),
    parameters: z.array(z.string()).optional(),
    source: z.string().optional(),
  })
  .transform(d => ({
    python_file: d.pythonFile,
    parameters: d.parameters,
    source: d.source,
  }));

export const marshalSparkSubmitTaskSchema: z.ZodType = z
  .object({
    parameters: z.array(z.string()).optional(),
  })
  .transform(d => ({
    parameters: d.parameters,
  }));

export const marshalSparseCheckoutSchema: z.ZodType = z
  .object({
    patterns: z.array(z.string()).optional(),
  })
  .transform(d => ({
    patterns: d.patterns,
  }));

export const marshalSqlAlertStateSchema: z.ZodType = z.object({});

export const marshalSqlConditionConfigurationSchema: z.ZodType = z
  .object({
    sqlQueryId: z.string().optional(),
    warehouseId: z.string().optional(),
    triggerMode: z.string().optional(),
    file: z.lazy(() => marshalSqlConditionFileSchema).optional(),
  })
  .transform(d => ({
    sql_query_id: d.sqlQueryId,
    warehouse_id: d.warehouseId,
    trigger_mode: d.triggerMode,
    file: d.file,
  }));

export const marshalSqlConditionFileSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    source: z.string().optional(),
  })
  .transform(d => ({
    path: d.path,
    source: d.source,
  }));

export const marshalSqlConditionRunInfoDetailsSchema: z.ZodType = z
  .object({
    conditionEvaluationSqlStatementId: z.string().optional(),
    conditionEvaluationSatisfied: z.boolean().optional(),
    conditionEvaluationSqlSessionId: z.string().optional(),
  })
  .transform(d => ({
    condition_evaluation_sql_statement_id: d.conditionEvaluationSqlStatementId,
    condition_evaluation_satisfied: d.conditionEvaluationSatisfied,
    condition_evaluation_sql_session_id: d.conditionEvaluationSqlSessionId,
  }));

export const marshalSqlConditionStateSchema: z.ZodType = z
  .object({
    latestConditionEvaluationSqlStatementId: z.string().optional(),
    latestConditionEvaluationSatisfied: z.boolean().optional(),
    latestConditionEvaluationSqlSessionId: z.string().optional(),
  })
  .transform(d => ({
    latest_condition_evaluation_sql_statement_id:
      d.latestConditionEvaluationSqlStatementId,
    latest_condition_evaluation_satisfied: d.latestConditionEvaluationSatisfied,
    latest_condition_evaluation_sql_session_id:
      d.latestConditionEvaluationSqlSessionId,
  }));

export const marshalSqlStatementQueryResultSchema: z.ZodType = z
  .object({
    columns: z
      .array(z.lazy(() => marshalSqlStatementQueryResult_ColumnSchema))
      .optional(),
    rows: z
      .array(z.lazy(() => marshalSqlStatementQueryResult_RowSchema))
      .optional(),
    truncated: z.boolean().optional(),
  })
  .transform(d => ({
    columns: d.columns,
    rows: d.rows,
    truncated: d.truncated,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSqlStatementQueryResult_ColumnSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSqlStatementQueryResult_RowSchema: z.ZodType = z
  .object({
    values: z
      .array(z.lazy(() => marshalSqlStatementQueryResult_Row_RowValueSchema))
      .optional(),
  })
  .transform(d => ({
    values: d.values,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSqlStatementQueryResult_Row_RowValueSchema: z.ZodType = z
  .object({
    stringValue: z.string().optional(),
  })
  .transform(d => ({
    string_value: d.stringValue,
  }));

export const marshalSqlTaskSchema: z.ZodType = z
  .object({
    parameters: z.record(z.string(), z.string()).optional(),
    sqlTaskType: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('query'),
          query: z.lazy(() => marshalSqlTaskQuerySchema),
        }),
        z.object({
          $case: z.literal('dashboard'),
          dashboard: z.lazy(() => marshalSqlTaskDashboardSchema),
        }),
        z.object({
          $case: z.literal('alert'),
          alert: z.lazy(() => marshalSqlTaskAlertSchema),
        }),
        z.object({
          $case: z.literal('file'),
          file: z.lazy(() => marshalSqlTaskFileSchema),
        }),
      ])
      .optional(),
    warehouseId: z.string().optional(),
  })
  .transform(d => ({
    parameters: d.parameters,
    ...(d.sqlTaskType?.$case === 'query' && {query: d.sqlTaskType.query}),
    ...(d.sqlTaskType?.$case === 'dashboard' && {
      dashboard: d.sqlTaskType.dashboard,
    }),
    ...(d.sqlTaskType?.$case === 'alert' && {alert: d.sqlTaskType.alert}),
    ...(d.sqlTaskType?.$case === 'file' && {file: d.sqlTaskType.file}),
    warehouse_id: d.warehouseId,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSqlTask_SqlAlertOutputSchema: z.ZodType = z
  .object({
    queryText: z.string().optional(),
    sqlStatements: z
      .array(z.lazy(() => marshalSqlTask_SqlStatementOutputSchema))
      .optional(),
    outputLink: z.string().optional(),
    warehouseId: z.string().optional(),
    alertState: z.string().optional(),
  })
  .transform(d => ({
    query_text: d.queryText,
    sql_statements: d.sqlStatements,
    output_link: d.outputLink,
    warehouse_id: d.warehouseId,
    alert_state: d.alertState,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSqlTask_SqlDashboardOutputSchema: z.ZodType = z
  .object({
    widgets: z
      .array(z.lazy(() => marshalSqlTask_SqlDashboardWidgetOutputSchema))
      .optional(),
    warehouseId: z.string().optional(),
  })
  .transform(d => ({
    widgets: d.widgets,
    warehouse_id: d.warehouseId,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSqlTask_SqlDashboardWidgetOutputSchema: z.ZodType = z
  .object({
    widgetId: z.string().optional(),
    widgetTitle: z.string().optional(),
    outputLink: z.string().optional(),
    status: z.string().optional(),
    error: z.lazy(() => marshalSqlTask_SqlOutputErrorSchema).optional(),
    startTime: z.bigint().optional(),
    endTime: z.bigint().optional(),
  })
  .transform(d => ({
    widget_id: d.widgetId,
    widget_title: d.widgetTitle,
    output_link: d.outputLink,
    status: d.status,
    error: d.error,
    start_time: d.startTime,
    end_time: d.endTime,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSqlTask_SqlFileOutputSchema: z.ZodType = z
  .object({
    queryText: z.string().optional(),
    sqlStatements: z
      .array(z.lazy(() => marshalSqlTask_SqlStatementOutputSchema))
      .optional(),
    queryResult: z.lazy(() => marshalSqlStatementQueryResultSchema).optional(),
    warehouseId: z.string().optional(),
  })
  .transform(d => ({
    query_text: d.queryText,
    sql_statements: d.sqlStatements,
    query_result: d.queryResult,
    warehouse_id: d.warehouseId,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSqlTask_SqlOutputSchema: z.ZodType = z
  .object({
    sqlOutputType: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('queryOutput'),
          queryOutput: z.lazy(() => marshalSqlTask_SqlQueryOutputSchema),
        }),
        z.object({
          $case: z.literal('dashboardOutput'),
          dashboardOutput: z.lazy(
            () => marshalSqlTask_SqlDashboardOutputSchema
          ),
        }),
        z.object({
          $case: z.literal('alertOutput'),
          alertOutput: z.lazy(() => marshalSqlTask_SqlAlertOutputSchema),
        }),
        z.object({
          $case: z.literal('fileOutput'),
          fileOutput: z.lazy(() => marshalSqlTask_SqlFileOutputSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.sqlOutputType?.$case === 'queryOutput' && {
      query_output: d.sqlOutputType.queryOutput,
    }),
    ...(d.sqlOutputType?.$case === 'dashboardOutput' && {
      dashboard_output: d.sqlOutputType.dashboardOutput,
    }),
    ...(d.sqlOutputType?.$case === 'alertOutput' && {
      alert_output: d.sqlOutputType.alertOutput,
    }),
    ...(d.sqlOutputType?.$case === 'fileOutput' && {
      file_output: d.sqlOutputType.fileOutput,
    }),
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSqlTask_SqlOutputErrorSchema: z.ZodType = z
  .object({
    message: z.string().optional(),
  })
  .transform(d => ({
    message: d.message,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSqlTask_SqlQueryOutputSchema: z.ZodType = z
  .object({
    queryText: z.string().optional(),
    endpointId: z.string().optional(),
    sqlStatements: z
      .array(z.lazy(() => marshalSqlTask_SqlStatementOutputSchema))
      .optional(),
    outputLink: z.string().optional(),
    warehouseId: z.string().optional(),
  })
  .transform(d => ({
    query_text: d.queryText,
    endpoint_id: d.endpointId,
    sql_statements: d.sqlStatements,
    output_link: d.outputLink,
    warehouse_id: d.warehouseId,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSqlTask_SqlStatementOutputSchema: z.ZodType = z
  .object({
    lookupKey: z.string().optional(),
  })
  .transform(d => ({
    lookup_key: d.lookupKey,
  }));

export const marshalSqlTaskAlertSchema: z.ZodType = z
  .object({
    alertId: z.string().optional(),
    subscriptions: z
      .array(z.lazy(() => marshalSqlTaskSubscriptionSchema))
      .optional(),
    pauseSubscriptions: z.boolean().optional(),
  })
  .transform(d => ({
    alert_id: d.alertId,
    subscriptions: d.subscriptions,
    pause_subscriptions: d.pauseSubscriptions,
  }));

export const marshalSqlTaskDashboardSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
    subscriptions: z
      .array(z.lazy(() => marshalSqlTaskSubscriptionSchema))
      .optional(),
    customSubject: z.string().optional(),
    pauseSubscriptions: z.boolean().optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
    subscriptions: d.subscriptions,
    custom_subject: d.customSubject,
    pause_subscriptions: d.pauseSubscriptions,
  }));

export const marshalSqlTaskFileSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    source: z.string().optional(),
  })
  .transform(d => ({
    path: d.path,
    source: d.source,
  }));

export const marshalSqlTaskQuerySchema: z.ZodType = z
  .object({
    queryType: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('queryId'), queryId: z.string()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.queryType?.$case === 'queryId' && {query_id: d.queryType.queryId}),
  }));

export const marshalSqlTaskSubscriptionSchema: z.ZodType = z
  .object({
    subscriptionType: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('userName'), userName: z.string()}),
        z.object({
          $case: z.literal('destinationId'),
          destinationId: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.subscriptionType?.$case === 'userName' && {
      user_name: d.subscriptionType.userName,
    }),
    ...(d.subscriptionType?.$case === 'destinationId' && {
      destination_id: d.subscriptionType.destinationId,
    }),
  }));

export const marshalSubmitRunRequestSchema: z.ZodType = z
  .object({
    accessControlList: z
      .array(z.lazy(() => marshalAccessControlRequestSchema))
      .optional(),
    queue: z.lazy(() => marshalQueueSettingsSchema).optional(),
    runAs: z.lazy(() => marshalJobRunAsSchema).optional(),
    runName: z.string().optional(),
    timeoutSeconds: z.number().int().optional(),
    health: z.lazy(() => marshalJobsHealthRulesSchema).optional(),
    idempotencyToken: z.string().optional(),
    tasks: z.array(z.lazy(() => marshalRunTaskSettingsSchema)).optional(),
    gitSource: z.lazy(() => marshalGitSourceSchema).optional(),
    webhookNotifications: z
      .lazy(() => marshalWebhookNotificationsSchema)
      .optional(),
    emailNotifications: z
      .lazy(() => marshalJobEmailNotificationsSchema)
      .optional(),
    notificationSettings: z
      .lazy(() => marshalNotificationSettingsSchema)
      .optional(),
    environments: z.array(z.lazy(() => marshalJobEnvironmentSchema)).optional(),
    budgetPolicyId: z.string().optional(),
    usagePolicyId: z.string().optional(),
    environmentVariables: z
      .array(z.lazy(() => marshalJobEnvironmentVariablesSchema))
      .optional(),
    performanceTarget: z.string().optional(),
    durationTarget: z.string().optional(),
  })
  .transform(d => ({
    access_control_list: d.accessControlList,
    queue: d.queue,
    run_as: d.runAs,
    run_name: d.runName,
    timeout_seconds: d.timeoutSeconds,
    health: d.health,
    idempotency_token: d.idempotencyToken,
    tasks: d.tasks,
    git_source: d.gitSource,
    webhook_notifications: d.webhookNotifications,
    email_notifications: d.emailNotifications,
    notification_settings: d.notificationSettings,
    environments: d.environments,
    budget_policy_id: d.budgetPolicyId,
    usage_policy_id: d.usagePolicyId,
    environment_variables: d.environmentVariables,
    performance_target: d.performanceTarget,
    duration_target: d.durationTarget,
  }));

export const marshalSubmitRunResponseSchema: z.ZodType = z
  .object({
    runId: z.bigint().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
  }));

export const marshalSubscriptionSchema: z.ZodType = z
  .object({
    subscribers: z
      .array(z.lazy(() => marshalSubscription_SubscriberSchema))
      .optional(),
    paused: z.boolean().optional(),
    customSubject: z.string().optional(),
    attachment: z.lazy(() => marshalSubscription_AttachmentSchema).optional(),
  })
  .transform(d => ({
    subscribers: d.subscribers,
    paused: d.paused,
    custom_subject: d.customSubject,
    attachment: d.attachment,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSubscription_AttachmentSchema: z.ZodType = z
  .object({
    dataAttachment: z
      .lazy(() => marshalSubscription_Attachment_DataAttachmentSchema)
      .optional(),
    pageAttachment: z
      .lazy(() => marshalSubscription_Attachment_PageAttachmentSchema)
      .optional(),
  })
  .transform(d => ({
    data_attachment: d.dataAttachment,
    page_attachment: d.pageAttachment,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSubscription_Attachment_DataAttachmentSchema: z.ZodType = z
  .object({
    widgets: z
      .array(
        z.lazy(() => marshalSubscription_Attachment_DataAttachment_WidgetSchema)
      )
      .optional(),
    fileFormat: z.string().optional(),
    includeAppliedFilters: z.boolean().optional(),
  })
  .transform(d => ({
    widgets: d.widgets,
    file_format: d.fileFormat,
    include_applied_filters: d.includeAppliedFilters,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSubscription_Attachment_DataAttachment_WidgetSchema: z.ZodType =
  z
    .object({
      pageId: z.string().optional(),
      widgetId: z.string().optional(),
    })
    .transform(d => ({
      page_id: d.pageId,
      widget_id: d.widgetId,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSubscription_Attachment_PageAttachmentSchema: z.ZodType = z
  .object({
    pageSelection: z.string().optional(),
    pageIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    page_selection: d.pageSelection,
    page_ids: d.pageIds,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSubscription_SubscriberSchema: z.ZodType = z
  .object({
    subscriptionType: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('userName'), userName: z.string()}),
        z.object({
          $case: z.literal('destinationId'),
          destinationId: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.subscriptionType?.$case === 'userName' && {
      user_name: d.subscriptionType.userName,
    }),
    ...(d.subscriptionType?.$case === 'destinationId' && {
      destination_id: d.subscriptionType.destinationId,
    }),
  }));

export const marshalTableStateSchema: z.ZodType = z
  .object({
    tableName: z.string().optional(),
    hasSeenUpdates: z.boolean().optional(),
  })
  .transform(d => ({
    table_name: d.tableName,
    has_seen_updates: d.hasSeenUpdates,
  }));

export const marshalTableTriggerConfigurationSchema: z.ZodType = z
  .object({
    tableNames: z.array(z.string()).optional(),
    minTimeBetweenTriggersSeconds: z.number().int().optional(),
    waitAfterLastChangeSeconds: z.number().int().optional(),
    condition: z.string().optional(),
  })
  .transform(d => ({
    table_names: d.tableNames,
    min_time_between_triggers_seconds: d.minTimeBetweenTriggersSeconds,
    wait_after_last_change_seconds: d.waitAfterLastChangeSeconds,
    condition: d.condition,
  }));

export const marshalTableTriggerStateSchema: z.ZodType = z
  .object({
    lastSeenTableStates: z
      .array(z.lazy(() => marshalTableStateSchema))
      .optional(),
    usingScalableMonitoring: z.boolean().optional(),
  })
  .transform(d => ({
    last_seen_table_states: d.lastSeenTableStates,
    using_scalable_monitoring: d.usingScalableMonitoring,
  }));

export const marshalTaskDependencySchema: z.ZodType = z
  .object({
    taskKey: z.string().optional(),
    outcome: z.string().optional(),
  })
  .transform(d => ({
    task_key: d.taskKey,
    outcome: d.outcome,
  }));

export const marshalTaskSettingsSchema: z.ZodType = z
  .object({
    taskKey: z.string().optional(),
    dependsOn: z.array(z.lazy(() => marshalTaskDependencySchema)).optional(),
    runIf: z.string().optional(),
    timeoutSeconds: z.number().int().optional(),
    health: z.lazy(() => marshalJobsHealthRulesSchema).optional(),
    emailNotifications: z
      .lazy(() => marshalJobEmailNotificationsSchema)
      .optional(),
    notificationSettings: z
      .lazy(() => marshalNotificationSettingsSchema)
      .optional(),
    webhookNotifications: z
      .lazy(() => marshalWebhookNotificationsSchema)
      .optional(),
    description: z.string().optional(),
    environmentRef: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('environmentKey'),
          environmentKey: z.string(),
        }),
      ])
      .optional(),
    disabled: z.boolean().optional(),
    compute: z.lazy(() => marshalComputeSchema).optional(),
    environmentVariablesKey: z.string().optional(),
    task: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('notebookTask'),
          notebookTask: z.lazy(() => marshalNotebookTaskSchema),
        }),
        z.object({
          $case: z.literal('sparkJarTask'),
          sparkJarTask: z.lazy(() => marshalSparkJarTaskSchema),
        }),
        z.object({
          $case: z.literal('sparkPythonTask'),
          sparkPythonTask: z.lazy(() => marshalSparkPythonTaskSchema),
        }),
        z.object({
          $case: z.literal('sparkSubmitTask'),
          sparkSubmitTask: z.lazy(() => marshalSparkSubmitTaskSchema),
        }),
        z.object({
          $case: z.literal('pipelineTask'),
          pipelineTask: z.lazy(() => marshalPipelineTaskSchema),
        }),
        z.object({
          $case: z.literal('pythonWheelTask'),
          pythonWheelTask: z.lazy(() => marshalPythonWheelTaskSchema),
        }),
        z.object({
          $case: z.literal('dbtTask'),
          dbtTask: z.lazy(() => marshalDbtTaskSchema),
        }),
        z.object({
          $case: z.literal('sqlTask'),
          sqlTask: z.lazy(() => marshalSqlTaskSchema),
        }),
        z.object({
          $case: z.literal('runJobTask'),
          runJobTask: z.lazy(() => marshalRunJobTaskSchema),
        }),
        z.object({
          $case: z.literal('conditionTask'),
          conditionTask: z.lazy(() => marshalConditionTaskSchema),
        }),
        z.object({
          $case: z.literal('forEachTask'),
          forEachTask: z.lazy(() => marshalForEachTaskSchema),
        }),
        z.object({
          $case: z.literal('cleanRoomsNotebookTask'),
          cleanRoomsNotebookTask: z.lazy(
            () => marshalCleanRoomsNotebookTaskSchema
          ),
        }),
        z.object({
          $case: z.literal('genAiComputeTask'),
          genAiComputeTask: z.lazy(() => marshalGenAiComputeTaskSchema),
        }),
        z.object({
          $case: z.literal('alertTask'),
          alertTask: z.lazy(() => marshalAlertTaskSchema),
        }),
        z.object({
          $case: z.literal('powerBiTask'),
          powerBiTask: z.lazy(() => marshalPowerBiTaskSchema),
        }),
        z.object({
          $case: z.literal('dashboardTask'),
          dashboardTask: z.lazy(() => marshalDashboardTaskSchema),
        }),
        z.object({
          $case: z.literal('dbtCloudTask'),
          dbtCloudTask: z.lazy(() => marshalDbtCloudTaskSchema),
        }),
        z.object({
          $case: z.literal('dbtPlatformTask'),
          dbtPlatformTask: z.lazy(() => marshalDbtPlatformTaskSchema),
        }),
        z.object({
          $case: z.literal('pythonOperatorTask'),
          pythonOperatorTask: z.lazy(() => marshalPythonOperatorTaskSchema),
        }),
        z.object({
          $case: z.literal('aiRuntimeTask'),
          aiRuntimeTask: z.lazy(() => marshalAiRuntimeTaskSchema),
        }),
        z.object({
          $case: z.literal('aiFunctionTask'),
          aiFunctionTask: z.lazy(() => marshalAiFunctionTaskSchema),
        }),
      ])
      .optional(),
    spec: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('existingClusterId'),
          existingClusterId: z.string(),
        }),
        z.object({
          $case: z.literal('newCluster'),
          newCluster: z.lazy(() => marshalClusterSpec_NewClusterSchema),
        }),
        z.object({
          $case: z.literal('jobClusterKey'),
          jobClusterKey: z.string(),
        }),
      ])
      .optional(),
    libraries: z.array(z.lazy(() => marshalLibrarySchema)).optional(),
    maxRetries: z.number().int().optional(),
    minRetryIntervalMillis: z.number().int().optional(),
    retryOnTimeout: z.boolean().optional(),
    disableAutoOptimization: z.boolean().optional(),
  })
  .transform(d => ({
    task_key: d.taskKey,
    depends_on: d.dependsOn,
    run_if: d.runIf,
    timeout_seconds: d.timeoutSeconds,
    health: d.health,
    email_notifications: d.emailNotifications,
    notification_settings: d.notificationSettings,
    webhook_notifications: d.webhookNotifications,
    description: d.description,
    ...(d.environmentRef?.$case === 'environmentKey' && {
      environment_key: d.environmentRef.environmentKey,
    }),
    disabled: d.disabled,
    compute: d.compute,
    environment_variables_key: d.environmentVariablesKey,
    ...(d.task?.$case === 'notebookTask' && {
      notebook_task: d.task.notebookTask,
    }),
    ...(d.task?.$case === 'sparkJarTask' && {
      spark_jar_task: d.task.sparkJarTask,
    }),
    ...(d.task?.$case === 'sparkPythonTask' && {
      spark_python_task: d.task.sparkPythonTask,
    }),
    ...(d.task?.$case === 'sparkSubmitTask' && {
      spark_submit_task: d.task.sparkSubmitTask,
    }),
    ...(d.task?.$case === 'pipelineTask' && {
      pipeline_task: d.task.pipelineTask,
    }),
    ...(d.task?.$case === 'pythonWheelTask' && {
      python_wheel_task: d.task.pythonWheelTask,
    }),
    ...(d.task?.$case === 'dbtTask' && {dbt_task: d.task.dbtTask}),
    ...(d.task?.$case === 'sqlTask' && {sql_task: d.task.sqlTask}),
    ...(d.task?.$case === 'runJobTask' && {run_job_task: d.task.runJobTask}),
    ...(d.task?.$case === 'conditionTask' && {
      condition_task: d.task.conditionTask,
    }),
    ...(d.task?.$case === 'forEachTask' && {for_each_task: d.task.forEachTask}),
    ...(d.task?.$case === 'cleanRoomsNotebookTask' && {
      clean_rooms_notebook_task: d.task.cleanRoomsNotebookTask,
    }),
    ...(d.task?.$case === 'genAiComputeTask' && {
      gen_ai_compute_task: d.task.genAiComputeTask,
    }),
    ...(d.task?.$case === 'alertTask' && {alert_task: d.task.alertTask}),
    ...(d.task?.$case === 'powerBiTask' && {power_bi_task: d.task.powerBiTask}),
    ...(d.task?.$case === 'dashboardTask' && {
      dashboard_task: d.task.dashboardTask,
    }),
    ...(d.task?.$case === 'dbtCloudTask' && {
      dbt_cloud_task: d.task.dbtCloudTask,
    }),
    ...(d.task?.$case === 'dbtPlatformTask' && {
      dbt_platform_task: d.task.dbtPlatformTask,
    }),
    ...(d.task?.$case === 'pythonOperatorTask' && {
      python_operator_task: d.task.pythonOperatorTask,
    }),
    ...(d.task?.$case === 'aiRuntimeTask' && {
      ai_runtime_task: d.task.aiRuntimeTask,
    }),
    ...(d.task?.$case === 'aiFunctionTask' && {
      ai_function_task: d.task.aiFunctionTask,
    }),
    ...(d.spec?.$case === 'existingClusterId' && {
      existing_cluster_id: d.spec.existingClusterId,
    }),
    ...(d.spec?.$case === 'newCluster' && {new_cluster: d.spec.newCluster}),
    ...(d.spec?.$case === 'jobClusterKey' && {
      job_cluster_key: d.spec.jobClusterKey,
    }),
    libraries: d.libraries,
    max_retries: d.maxRetries,
    min_retry_interval_millis: d.minRetryIntervalMillis,
    retry_on_timeout: d.retryOnTimeout,
    disable_auto_optimization: d.disableAutoOptimization,
  }));

export const marshalTerminationCodeSchema: z.ZodType = z.object({});

export const marshalTerminationDetailsSchema: z.ZodType = z
  .object({
    code: z.string().optional(),
    type: z.string().optional(),
    message: z.string().optional(),
  })
  .transform(d => ({
    code: d.code,
    type: d.type,
    message: d.message,
  }));

export const marshalTerminationTypeSchema: z.ZodType = z.object({});

export const marshalTriggerConfigurationSchema: z.ZodType = z
  .object({
    pauseStatus: z.string().optional(),
    periodic: z
      .lazy(() => marshalPeriodicTriggerConfigurationSchema)
      .optional(),
    schedule: z.lazy(() => marshalCronTriggerConfigurationSchema).optional(),
    continuous: z
      .lazy(() => marshalContinuousTriggerConfigurationSchema)
      .optional(),
    fileArrival: z
      .lazy(() => marshalFileArrivalTriggerConfigurationSchema)
      .optional(),
    tableUpdate: z
      .lazy(() => marshalTableTriggerConfigurationSchema)
      .optional(),
    model: z.lazy(() => marshalModelTriggerConfigurationSchema).optional(),
    jobCompletion: z
      .lazy(() => marshalJobCompletionTriggerConfigurationSchema)
      .optional(),
    sqlCondition: z
      .lazy(() => marshalSqlConditionConfigurationSchema)
      .optional(),
    overrides: z
      .lazy(() => marshalTriggerConfiguration_OverridesSchema)
      .optional(),
  })
  .transform(d => ({
    pause_status: d.pauseStatus,
    periodic: d.periodic,
    schedule: d.schedule,
    continuous: d.continuous,
    file_arrival: d.fileArrival,
    table_update: d.tableUpdate,
    model: d.model,
    job_completion: d.jobCompletion,
    sql_condition: d.sqlCondition,
    overrides: d.overrides,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalTriggerConfiguration_OverridesSchema: z.ZodType = z
  .object({
    jobParameters: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    job_parameters: d.jobParameters,
  }));

export const marshalTriggerDetailsSchema: z.ZodType = z
  .object({
    state: z.lazy(() => marshalPerTriggerStateSchema).optional(),
    history: z.lazy(() => marshalTriggerHistorySchema).optional(),
  })
  .transform(d => ({
    state: d.state,
    history: d.history,
  }));

export const marshalTriggerEvaluationSchema: z.ZodType = z
  .object({
    timestamp: z.bigint().optional(),
    description: z.string().optional(),
    runId: z.bigint().optional(),
  })
  .transform(d => ({
    timestamp: d.timestamp,
    description: d.description,
    run_id: d.runId,
  }));

export const marshalTriggerHistorySchema: z.ZodType = z
  .object({
    lastTriggered: z.lazy(() => marshalTriggerEvaluationSchema).optional(),
    lastNotTriggered: z.lazy(() => marshalTriggerEvaluationSchema).optional(),
    lastFailed: z.lazy(() => marshalTriggerEvaluationSchema).optional(),
  })
  .transform(d => ({
    last_triggered: d.lastTriggered,
    last_not_triggered: d.lastNotTriggered,
    last_failed: d.lastFailed,
  }));

export const marshalTriggerSettingsSchema: z.ZodType = z
  .object({
    pauseStatus: z.string().optional(),
    configuration: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('fileArrival'),
          fileArrival: z.lazy(
            () => marshalFileArrivalTriggerConfigurationSchema
          ),
        }),
        z.object({
          $case: z.literal('periodic'),
          periodic: z.lazy(() => marshalPeriodicTriggerConfigurationSchema),
        }),
        z.object({
          $case: z.literal('tableUpdate'),
          tableUpdate: z.lazy(() => marshalTableTriggerConfigurationSchema),
        }),
        z.object({
          $case: z.literal('model'),
          model: z.lazy(() => marshalModelTriggerConfigurationSchema),
        }),
        z.object({
          $case: z.literal('jobCompletion'),
          jobCompletion: z.lazy(
            () => marshalJobCompletionTriggerConfigurationSchema
          ),
        }),
      ])
      .optional(),
    sqlCondition: z
      .lazy(() => marshalSqlConditionConfigurationSchema)
      .optional(),
  })
  .transform(d => ({
    pause_status: d.pauseStatus,
    ...(d.configuration?.$case === 'fileArrival' && {
      file_arrival: d.configuration.fileArrival,
    }),
    ...(d.configuration?.$case === 'periodic' && {
      periodic: d.configuration.periodic,
    }),
    ...(d.configuration?.$case === 'tableUpdate' && {
      table_update: d.configuration.tableUpdate,
    }),
    ...(d.configuration?.$case === 'model' && {model: d.configuration.model}),
    ...(d.configuration?.$case === 'jobCompletion' && {
      job_completion: d.configuration.jobCompletion,
    }),
    sql_condition: d.sqlCondition,
  }));

export const marshalTriggerStateSchema: z.ZodType = z
  .object({
    triggerType: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('table'),
          table: z.lazy(() => marshalTableTriggerStateSchema),
        }),
        z.object({
          $case: z.literal('fileArrival'),
          fileArrival: z.lazy(() => marshalFileArrivalTriggerStateSchema),
        }),
        z.object({
          $case: z.literal('jobCompletion'),
          jobCompletion: z.lazy(() => marshalJobCompletionTriggerStateSchema),
        }),
      ])
      .optional(),
    sqlCondition: z.lazy(() => marshalSqlConditionStateSchema).optional(),
    pauseStatus: z.string().optional(),
  })
  .transform(d => ({
    ...(d.triggerType?.$case === 'table' && {table: d.triggerType.table}),
    ...(d.triggerType?.$case === 'fileArrival' && {
      file_arrival: d.triggerType.fileArrival,
    }),
    ...(d.triggerType?.$case === 'jobCompletion' && {
      job_completion: d.triggerType.jobCompletion,
    }),
    sql_condition: d.sqlCondition,
    pause_status: d.pauseStatus,
  }));

export const marshalUpdateJobRequestSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    newSettings: z.lazy(() => marshalJobSettingsSchema).optional(),
    fieldsToRemove: z.array(z.string()).optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    new_settings: d.newSettings,
    fields_to_remove: d.fieldsToRemove,
  }));

export const marshalUpdateJobResponseSchema: z.ZodType = z.object({});

export const marshalViewItemSchema: z.ZodType = z
  .object({
    content: z.string().optional(),
    name: z.string().optional(),
    type: z.string().optional(),
  })
  .transform(d => ({
    content: d.content,
    name: d.name,
    type: d.type,
  }));

export const marshalVolumeSourceSchema: z.ZodType = z
  .object({
    volumePath: z.string().optional(),
  })
  .transform(d => ({
    volume_path: d.volumePath,
  }));

export const marshalVolumesStorageInfoSchema: z.ZodType = z
  .object({
    destination: z.string().optional(),
  })
  .transform(d => ({
    destination: d.destination,
  }));

export const marshalWebhookSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalWebhookNotificationsSchema: z.ZodType = z
  .object({
    onStart: z.array(z.lazy(() => marshalWebhookSchema)).optional(),
    onSuccess: z.array(z.lazy(() => marshalWebhookSchema)).optional(),
    onFailure: z.array(z.lazy(() => marshalWebhookSchema)).optional(),
    onDurationWarningThresholdExceeded: z
      .array(z.lazy(() => marshalWebhookSchema))
      .optional(),
    onStreamingBacklogExceeded: z
      .array(z.lazy(() => marshalWebhookSchema))
      .optional(),
    onMaintenanceStart: z.array(z.lazy(() => marshalWebhookSchema)).optional(),
    onMaintenanceComplete: z
      .array(z.lazy(() => marshalWebhookSchema))
      .optional(),
  })
  .transform(d => ({
    on_start: d.onStart,
    on_success: d.onSuccess,
    on_failure: d.onFailure,
    on_duration_warning_threshold_exceeded:
      d.onDurationWarningThresholdExceeded,
    on_streaming_backlog_exceeded: d.onStreamingBacklogExceeded,
    on_maintenance_start: d.onMaintenanceStart,
    on_maintenance_complete: d.onMaintenanceComplete,
  }));

export const marshalWidgetErrorDetailSchema: z.ZodType = z
  .object({
    message: z.string().optional(),
  })
  .transform(d => ({
    message: d.message,
  }));

export const marshalWorkloadTypeSchema: z.ZodType = z
  .object({
    clients: z.lazy(() => marshalWorkloadType_ClientsTypesSchema).optional(),
  })
  .transform(d => ({
    clients: d.clients,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalWorkloadType_ClientsTypesSchema: z.ZodType = z
  .object({
    notebooks: z.boolean().optional(),
    jobs: z.boolean().optional(),
  })
  .transform(d => ({
    notebooks: d.notebooks,
    jobs: d.jobs,
  }));

export const marshalWorkspaceStorageInfoSchema: z.ZodType = z
  .object({
    destination: z.string().optional(),
  })
  .transform(d => ({
    destination: d.destination,
  }));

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

/** Converts Adlsgen2Info messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Adlsgen2Info = {
  /** Returns the JSON of the message. */
  toJson: (message: Adlsgen2Info): string =>
    jsonBigint.stringify(marshalAdlsgen2InfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Adlsgen2Info =>
    unmarshalAdlsgen2InfoSchema.parse(parseJson(json)),
};

/** Converts AiClassifyFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiClassifyFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: AiClassifyFunction): string =>
    jsonBigint.stringify(marshalAiClassifyFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiClassifyFunction =>
    unmarshalAiClassifyFunctionSchema.parse(parseJson(json)),
};

/** Converts AiClassifyFunction_InlineLabels messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiClassifyFunction_InlineLabels = {
  /** Returns the JSON of the message. */
  toJson: (message: AiClassifyFunction_InlineLabels): string =>
    jsonBigint.stringify(
      marshalAiClassifyFunction_InlineLabelsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiClassifyFunction_InlineLabels =>
    unmarshalAiClassifyFunction_InlineLabelsSchema.parse(parseJson(json)),
};

/** Converts AiClassifyFunction_Label messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiClassifyFunction_Label = {
  /** Returns the JSON of the message. */
  toJson: (message: AiClassifyFunction_Label): string =>
    jsonBigint.stringify(marshalAiClassifyFunction_LabelSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiClassifyFunction_Label =>
    unmarshalAiClassifyFunction_LabelSchema.parse(parseJson(json)),
};

/** Converts AiExtractFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiExtractFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: AiExtractFunction): string =>
    jsonBigint.stringify(marshalAiExtractFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiExtractFunction =>
    unmarshalAiExtractFunctionSchema.parse(parseJson(json)),
};

/** Converts AiFunctionTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiFunctionTask = {
  /** Returns the JSON of the message. */
  toJson: (message: AiFunctionTask): string =>
    jsonBigint.stringify(marshalAiFunctionTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiFunctionTask =>
    unmarshalAiFunctionTaskSchema.parse(parseJson(json)),
};

/** Converts AiFunctionTaskOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiFunctionTaskOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: AiFunctionTaskOutput): string =>
    jsonBigint.stringify(marshalAiFunctionTaskOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiFunctionTaskOutput =>
    unmarshalAiFunctionTaskOutputSchema.parse(parseJson(json)),
};

/** Converts AiParseDocumentFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiParseDocumentFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: AiParseDocumentFunction): string =>
    jsonBigint.stringify(marshalAiParseDocumentFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiParseDocumentFunction =>
    unmarshalAiParseDocumentFunctionSchema.parse(parseJson(json)),
};

/** Converts AiRuntimeTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiRuntimeTask = {
  /** Returns the JSON of the message. */
  toJson: (message: AiRuntimeTask): string =>
    jsonBigint.stringify(marshalAiRuntimeTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiRuntimeTask =>
    unmarshalAiRuntimeTaskSchema.parse(parseJson(json)),
};

/** Converts AiRuntimeTaskOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiRuntimeTaskOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: AiRuntimeTaskOutput): string =>
    jsonBigint.stringify(marshalAiRuntimeTaskOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiRuntimeTaskOutput =>
    unmarshalAiRuntimeTaskOutputSchema.parse(parseJson(json)),
};

/** Converts AlertEvaluationState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertEvaluationState = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertEvaluationState): string =>
    jsonBigint.stringify(marshalAlertEvaluationStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertEvaluationState =>
    unmarshalAlertEvaluationStateSchema.parse(parseJson(json)),
};

/** Converts AlertTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertTask = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertTask): string =>
    jsonBigint.stringify(marshalAlertTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertTask =>
    unmarshalAlertTaskSchema.parse(parseJson(json)),
};

/** Converts AlertTaskOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertTaskOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertTaskOutput): string =>
    jsonBigint.stringify(marshalAlertTaskOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertTaskOutput =>
    unmarshalAlertTaskOutputSchema.parse(parseJson(json)),
};

/** Converts AlertTaskSubscriber messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertTaskSubscriber = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertTaskSubscriber): string =>
    jsonBigint.stringify(marshalAlertTaskSubscriberSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertTaskSubscriber =>
    unmarshalAlertTaskSubscriberSchema.parse(parseJson(json)),
};

/** Converts AutoScale messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AutoScale = {
  /** Returns the JSON of the message. */
  toJson: (message: AutoScale): string =>
    jsonBigint.stringify(marshalAutoScaleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AutoScale =>
    unmarshalAutoScaleSchema.parse(parseJson(json)),
};

/** Converts AwsAttributes messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AwsAttributes = {
  /** Returns the JSON of the message. */
  toJson: (message: AwsAttributes): string =>
    jsonBigint.stringify(marshalAwsAttributesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AwsAttributes =>
    unmarshalAwsAttributesSchema.parse(parseJson(json)),
};

/** Converts AzureAttributes messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AzureAttributes = {
  /** Returns the JSON of the message. */
  toJson: (message: AzureAttributes): string =>
    jsonBigint.stringify(marshalAzureAttributesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AzureAttributes =>
    unmarshalAzureAttributesSchema.parse(parseJson(json)),
};

/** Converts BaseJob messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BaseJob = {
  /** Returns the JSON of the message. */
  toJson: (message: BaseJob): string =>
    jsonBigint.stringify(marshalBaseJobSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BaseJob =>
    unmarshalBaseJobSchema.parse(parseJson(json)),
};

/** Converts BaseRun messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BaseRun = {
  /** Returns the JSON of the message. */
  toJson: (message: BaseRun): string =>
    jsonBigint.stringify(marshalBaseRunSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BaseRun =>
    unmarshalBaseRunSchema.parse(parseJson(json)),
};

/** Converts CancelAllRunsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelAllRunsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelAllRunsRequest): string =>
    jsonBigint.stringify(marshalCancelAllRunsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelAllRunsRequest =>
    unmarshalCancelAllRunsRequestSchema.parse(parseJson(json)),
};

/** Converts CancelAllRunsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelAllRunsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelAllRunsResponse): string =>
    jsonBigint.stringify(marshalCancelAllRunsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelAllRunsResponse =>
    unmarshalCancelAllRunsResponseSchema.parse(parseJson(json)),
};

/** Converts CancelRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelRunRequest): string =>
    jsonBigint.stringify(marshalCancelRunRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelRunRequest =>
    unmarshalCancelRunRequestSchema.parse(parseJson(json)),
};

/** Converts CancelRunResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelRunResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelRunResponse): string =>
    jsonBigint.stringify(marshalCancelRunResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelRunResponse =>
    unmarshalCancelRunResponseSchema.parse(parseJson(json)),
};

/** Converts CleanRoomTaskRunLifeCycleState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomTaskRunLifeCycleState = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomTaskRunLifeCycleState): string =>
    jsonBigint.stringify(
      marshalCleanRoomTaskRunLifeCycleStateSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomTaskRunLifeCycleState =>
    unmarshalCleanRoomTaskRunLifeCycleStateSchema.parse(parseJson(json)),
};

/** Converts CleanRoomTaskRunResultState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomTaskRunResultState = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomTaskRunResultState): string =>
    jsonBigint.stringify(
      marshalCleanRoomTaskRunResultStateSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomTaskRunResultState =>
    unmarshalCleanRoomTaskRunResultStateSchema.parse(parseJson(json)),
};

/** Converts CleanRoomTaskRunState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomTaskRunState = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomTaskRunState): string =>
    jsonBigint.stringify(marshalCleanRoomTaskRunStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomTaskRunState =>
    unmarshalCleanRoomTaskRunStateSchema.parse(parseJson(json)),
};

/** Converts CleanRoomsNotebookTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomsNotebookTask = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomsNotebookTask): string =>
    jsonBigint.stringify(marshalCleanRoomsNotebookTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomsNotebookTask =>
    unmarshalCleanRoomsNotebookTaskSchema.parse(parseJson(json)),
};

/** Converts CleanRoomsNotebookTask_CleanRoomsNotebookTaskOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomsNotebookTask_CleanRoomsNotebookTaskOutput = {
  /** Returns the JSON of the message. */
  toJson: (
    message: CleanRoomsNotebookTask_CleanRoomsNotebookTaskOutput
  ): string =>
    jsonBigint.stringify(
      marshalCleanRoomsNotebookTask_CleanRoomsNotebookTaskOutputSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): CleanRoomsNotebookTask_CleanRoomsNotebookTaskOutput =>
    unmarshalCleanRoomsNotebookTask_CleanRoomsNotebookTaskOutputSchema.parse(
      parseJson(json)
    ),
};

/** Converts ClusterInstance messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ClusterInstance = {
  /** Returns the JSON of the message. */
  toJson: (message: ClusterInstance): string =>
    jsonBigint.stringify(marshalClusterInstanceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ClusterInstance =>
    unmarshalClusterInstanceSchema.parse(parseJson(json)),
};

/** Converts ClusterLogConf messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ClusterLogConf = {
  /** Returns the JSON of the message. */
  toJson: (message: ClusterLogConf): string =>
    jsonBigint.stringify(marshalClusterLogConfSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ClusterLogConf =>
    unmarshalClusterLogConfSchema.parse(parseJson(json)),
};

/** Converts ClusterSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ClusterSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: ClusterSpec): string =>
    jsonBigint.stringify(marshalClusterSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ClusterSpec =>
    unmarshalClusterSpecSchema.parse(parseJson(json)),
};

/** Converts ClusterSpec_NewCluster messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ClusterSpec_NewCluster = {
  /** Returns the JSON of the message. */
  toJson: (message: ClusterSpec_NewCluster): string =>
    jsonBigint.stringify(marshalClusterSpec_NewClusterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ClusterSpec_NewCluster =>
    unmarshalClusterSpec_NewClusterSchema.parse(parseJson(json)),
};

/** Converts CompletedJob messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CompletedJob = {
  /** Returns the JSON of the message. */
  toJson: (message: CompletedJob): string =>
    jsonBigint.stringify(marshalCompletedJobSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CompletedJob =>
    unmarshalCompletedJobSchema.parse(parseJson(json)),
};

/** Converts Compute messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Compute = {
  /** Returns the JSON of the message. */
  toJson: (message: Compute): string =>
    jsonBigint.stringify(marshalComputeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Compute =>
    unmarshalComputeSchema.parse(parseJson(json)),
};

/** Converts ComputeConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ComputeConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ComputeConfig): string =>
    jsonBigint.stringify(marshalComputeConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ComputeConfig =>
    unmarshalComputeConfigSchema.parse(parseJson(json)),
};

/** Converts ComputeSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ComputeSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: ComputeSpec): string =>
    jsonBigint.stringify(marshalComputeSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ComputeSpec =>
    unmarshalComputeSpecSchema.parse(parseJson(json)),
};

/** Converts ConditionTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ConditionTask = {
  /** Returns the JSON of the message. */
  toJson: (message: ConditionTask): string =>
    jsonBigint.stringify(marshalConditionTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ConditionTask =>
    unmarshalConditionTaskSchema.parse(parseJson(json)),
};

/** Converts ContinuousSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ContinuousSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: ContinuousSettings): string =>
    jsonBigint.stringify(marshalContinuousSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ContinuousSettings =>
    unmarshalContinuousSettingsSchema.parse(parseJson(json)),
};

/** Converts ContinuousTriggerConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ContinuousTriggerConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: ContinuousTriggerConfiguration): string =>
    jsonBigint.stringify(
      marshalContinuousTriggerConfigurationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ContinuousTriggerConfiguration =>
    unmarshalContinuousTriggerConfigurationSchema.parse(parseJson(json)),
};

/** Converts ContinuousTriggerState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ContinuousTriggerState = {
  /** Returns the JSON of the message. */
  toJson: (message: ContinuousTriggerState): string =>
    jsonBigint.stringify(marshalContinuousTriggerStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ContinuousTriggerState =>
    unmarshalContinuousTriggerStateSchema.parse(parseJson(json)),
};

/** Converts CreateJobRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateJobRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateJobRequest): string =>
    jsonBigint.stringify(marshalCreateJobRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateJobRequest =>
    unmarshalCreateJobRequestSchema.parse(parseJson(json)),
};

/** Converts CreateJobResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateJobResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateJobResponse): string =>
    jsonBigint.stringify(marshalCreateJobResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateJobResponse =>
    unmarshalCreateJobResponseSchema.parse(parseJson(json)),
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

/** Converts CronTriggerConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CronTriggerConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: CronTriggerConfiguration): string =>
    jsonBigint.stringify(marshalCronTriggerConfigurationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CronTriggerConfiguration =>
    unmarshalCronTriggerConfigurationSchema.parse(parseJson(json)),
};

/** Converts DashboardPageSnapshot messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DashboardPageSnapshot = {
  /** Returns the JSON of the message. */
  toJson: (message: DashboardPageSnapshot): string =>
    jsonBigint.stringify(marshalDashboardPageSnapshotSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DashboardPageSnapshot =>
    unmarshalDashboardPageSnapshotSchema.parse(parseJson(json)),
};

/** Converts DashboardTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DashboardTask = {
  /** Returns the JSON of the message. */
  toJson: (message: DashboardTask): string =>
    jsonBigint.stringify(marshalDashboardTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DashboardTask =>
    unmarshalDashboardTaskSchema.parse(parseJson(json)),
};

/** Converts DashboardTaskOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DashboardTaskOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: DashboardTaskOutput): string =>
    jsonBigint.stringify(marshalDashboardTaskOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DashboardTaskOutput =>
    unmarshalDashboardTaskOutputSchema.parse(parseJson(json)),
};

/** Converts DbfsStorageInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DbfsStorageInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: DbfsStorageInfo): string =>
    jsonBigint.stringify(marshalDbfsStorageInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DbfsStorageInfo =>
    unmarshalDbfsStorageInfoSchema.parse(parseJson(json)),
};

/** Converts DbtCloudJobRunStep messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DbtCloudJobRunStep = {
  /** Returns the JSON of the message. */
  toJson: (message: DbtCloudJobRunStep): string =>
    jsonBigint.stringify(marshalDbtCloudJobRunStepSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DbtCloudJobRunStep =>
    unmarshalDbtCloudJobRunStepSchema.parse(parseJson(json)),
};

/** Converts DbtCloudTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DbtCloudTask = {
  /** Returns the JSON of the message. */
  toJson: (message: DbtCloudTask): string =>
    jsonBigint.stringify(marshalDbtCloudTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DbtCloudTask =>
    unmarshalDbtCloudTaskSchema.parse(parseJson(json)),
};

/** Converts DbtCloudTaskOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DbtCloudTaskOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: DbtCloudTaskOutput): string =>
    jsonBigint.stringify(marshalDbtCloudTaskOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DbtCloudTaskOutput =>
    unmarshalDbtCloudTaskOutputSchema.parse(parseJson(json)),
};

/** Converts DbtPlatformJobRunStep messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DbtPlatformJobRunStep = {
  /** Returns the JSON of the message. */
  toJson: (message: DbtPlatformJobRunStep): string =>
    jsonBigint.stringify(marshalDbtPlatformJobRunStepSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DbtPlatformJobRunStep =>
    unmarshalDbtPlatformJobRunStepSchema.parse(parseJson(json)),
};

/** Converts DbtPlatformTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DbtPlatformTask = {
  /** Returns the JSON of the message. */
  toJson: (message: DbtPlatformTask): string =>
    jsonBigint.stringify(marshalDbtPlatformTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DbtPlatformTask =>
    unmarshalDbtPlatformTaskSchema.parse(parseJson(json)),
};

/** Converts DbtPlatformTaskOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DbtPlatformTaskOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: DbtPlatformTaskOutput): string =>
    jsonBigint.stringify(marshalDbtPlatformTaskOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DbtPlatformTaskOutput =>
    unmarshalDbtPlatformTaskOutputSchema.parse(parseJson(json)),
};

/** Converts DbtTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DbtTask = {
  /** Returns the JSON of the message. */
  toJson: (message: DbtTask): string =>
    jsonBigint.stringify(marshalDbtTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DbtTask =>
    unmarshalDbtTaskSchema.parse(parseJson(json)),
};

/** Converts DbtTask_DbtTaskOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DbtTask_DbtTaskOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: DbtTask_DbtTaskOutput): string =>
    jsonBigint.stringify(marshalDbtTask_DbtTaskOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DbtTask_DbtTaskOutput =>
    unmarshalDbtTask_DbtTaskOutputSchema.parse(parseJson(json)),
};

/** Converts DeleteJobRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteJobRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteJobRequest): string =>
    jsonBigint.stringify(marshalDeleteJobRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteJobRequest =>
    unmarshalDeleteJobRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteJobResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteJobResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteJobResponse): string =>
    jsonBigint.stringify(marshalDeleteJobResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteJobResponse =>
    unmarshalDeleteJobResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRunRequest): string =>
    jsonBigint.stringify(marshalDeleteRunRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRunRequest =>
    unmarshalDeleteRunRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteRunResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRunResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRunResponse): string =>
    jsonBigint.stringify(marshalDeleteRunResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRunResponse =>
    unmarshalDeleteRunResponseSchema.parse(parseJson(json)),
};

/** Converts DeltaTableSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeltaTableSource = {
  /** Returns the JSON of the message. */
  toJson: (message: DeltaTableSource): string =>
    jsonBigint.stringify(marshalDeltaTableSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeltaTableSource =>
    unmarshalDeltaTableSourceSchema.parse(parseJson(json)),
};

/** Converts DeploymentSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeploymentSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: DeploymentSpec): string =>
    jsonBigint.stringify(marshalDeploymentSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeploymentSpec =>
    unmarshalDeploymentSpecSchema.parse(parseJson(json)),
};

/** Converts DockerBasicAuth messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DockerBasicAuth = {
  /** Returns the JSON of the message. */
  toJson: (message: DockerBasicAuth): string =>
    jsonBigint.stringify(marshalDockerBasicAuthSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DockerBasicAuth =>
    unmarshalDockerBasicAuthSchema.parse(parseJson(json)),
};

/** Converts DockerImage messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DockerImage = {
  /** Returns the JSON of the message. */
  toJson: (message: DockerImage): string =>
    jsonBigint.stringify(marshalDockerImageSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DockerImage =>
    unmarshalDockerImageSchema.parse(parseJson(json)),
};

/** Converts EnforcePolicyComplianceForJob messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EnforcePolicyComplianceForJob = {
  /** Returns the JSON of the message. */
  toJson: (message: EnforcePolicyComplianceForJob): string =>
    jsonBigint.stringify(
      marshalEnforcePolicyComplianceForJobSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EnforcePolicyComplianceForJob =>
    unmarshalEnforcePolicyComplianceForJobSchema.parse(parseJson(json)),
};

/** Converts EnforcePolicyComplianceResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EnforcePolicyComplianceResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: EnforcePolicyComplianceResponse): string =>
    jsonBigint.stringify(
      marshalEnforcePolicyComplianceResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EnforcePolicyComplianceResponse =>
    unmarshalEnforcePolicyComplianceResponseSchema.parse(parseJson(json)),
};

/** Converts EnforcePolicyComplianceResponse_JobClusterSettingsChange messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EnforcePolicyComplianceResponse_JobClusterSettingsChange = {
  /** Returns the JSON of the message. */
  toJson: (
    message: EnforcePolicyComplianceResponse_JobClusterSettingsChange
  ): string =>
    jsonBigint.stringify(
      marshalEnforcePolicyComplianceResponse_JobClusterSettingsChangeSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): EnforcePolicyComplianceResponse_JobClusterSettingsChange =>
    unmarshalEnforcePolicyComplianceResponse_JobClusterSettingsChangeSchema.parse(
      parseJson(json)
    ),
};

/** Converts Environment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Environment = {
  /** Returns the JSON of the message. */
  toJson: (message: Environment): string =>
    jsonBigint.stringify(marshalEnvironmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Environment =>
    unmarshalEnvironmentSchema.parse(parseJson(json)),
};

/** Converts ExportRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExportRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ExportRunRequest): string =>
    jsonBigint.stringify(marshalExportRunRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExportRunRequest =>
    unmarshalExportRunRequestSchema.parse(parseJson(json)),
};

/** Converts ExportRunResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExportRunResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ExportRunResponse): string =>
    jsonBigint.stringify(marshalExportRunResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExportRunResponse =>
    unmarshalExportRunResponseSchema.parse(parseJson(json)),
};

/** Converts FileArrivalTriggerConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FileArrivalTriggerConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: FileArrivalTriggerConfiguration): string =>
    jsonBigint.stringify(
      marshalFileArrivalTriggerConfigurationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FileArrivalTriggerConfiguration =>
    unmarshalFileArrivalTriggerConfigurationSchema.parse(parseJson(json)),
};

/** Converts FileArrivalTriggerState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FileArrivalTriggerState = {
  /** Returns the JSON of the message. */
  toJson: (message: FileArrivalTriggerState): string =>
    jsonBigint.stringify(marshalFileArrivalTriggerStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FileArrivalTriggerState =>
    unmarshalFileArrivalTriggerStateSchema.parse(parseJson(json)),
};

/** Converts ForEachTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ForEachTask = {
  /** Returns the JSON of the message. */
  toJson: (message: ForEachTask): string =>
    jsonBigint.stringify(marshalForEachTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ForEachTask =>
    unmarshalForEachTaskSchema.parse(parseJson(json)),
};

/** Converts GcpAttributes messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GcpAttributes = {
  /** Returns the JSON of the message. */
  toJson: (message: GcpAttributes): string =>
    jsonBigint.stringify(marshalGcpAttributesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GcpAttributes =>
    unmarshalGcpAttributesSchema.parse(parseJson(json)),
};

/** Converts GcsStorageInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GcsStorageInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: GcsStorageInfo): string =>
    jsonBigint.stringify(marshalGcsStorageInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GcsStorageInfo =>
    unmarshalGcsStorageInfoSchema.parse(parseJson(json)),
};

/** Converts GenAiComputeTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenAiComputeTask = {
  /** Returns the JSON of the message. */
  toJson: (message: GenAiComputeTask): string =>
    jsonBigint.stringify(marshalGenAiComputeTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenAiComputeTask =>
    unmarshalGenAiComputeTaskSchema.parse(parseJson(json)),
};

/** Converts GetJobRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetJobRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetJobRequest): string =>
    jsonBigint.stringify(marshalGetJobRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetJobRequest =>
    unmarshalGetJobRequestSchema.parse(parseJson(json)),
};

/** Converts GetJobResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetJobResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetJobResponse): string =>
    jsonBigint.stringify(marshalGetJobResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetJobResponse =>
    unmarshalGetJobResponseSchema.parse(parseJson(json)),
};

/** Converts GetPolicyComplianceForJobRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPolicyComplianceForJobRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPolicyComplianceForJobRequest): string =>
    jsonBigint.stringify(
      marshalGetPolicyComplianceForJobRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPolicyComplianceForJobRequest =>
    unmarshalGetPolicyComplianceForJobRequestSchema.parse(parseJson(json)),
};

/** Converts GetPolicyComplianceForJobResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPolicyComplianceForJobResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPolicyComplianceForJobResponse): string =>
    jsonBigint.stringify(
      marshalGetPolicyComplianceForJobResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPolicyComplianceForJobResponse =>
    unmarshalGetPolicyComplianceForJobResponseSchema.parse(parseJson(json)),
};

/** Converts GetRunOutputRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRunOutputRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRunOutputRequest): string =>
    jsonBigint.stringify(marshalGetRunOutputRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRunOutputRequest =>
    unmarshalGetRunOutputRequestSchema.parse(parseJson(json)),
};

/** Converts GetRunOutputResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRunOutputResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRunOutputResponse): string =>
    jsonBigint.stringify(marshalGetRunOutputResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRunOutputResponse =>
    unmarshalGetRunOutputResponseSchema.parse(parseJson(json)),
};

/** Converts GetRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRunRequest): string =>
    jsonBigint.stringify(marshalGetRunRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRunRequest =>
    unmarshalGetRunRequestSchema.parse(parseJson(json)),
};

/** Converts GetRunResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRunResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRunResponse): string =>
    jsonBigint.stringify(marshalGetRunResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRunResponse =>
    unmarshalGetRunResponseSchema.parse(parseJson(json)),
};

/** Converts GitMetadataSnapshot messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GitMetadataSnapshot = {
  /** Returns the JSON of the message. */
  toJson: (message: GitMetadataSnapshot): string =>
    jsonBigint.stringify(marshalGitMetadataSnapshotSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GitMetadataSnapshot =>
    unmarshalGitMetadataSnapshotSchema.parse(parseJson(json)),
};

/** Converts GitSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GitSource = {
  /** Returns the JSON of the message. */
  toJson: (message: GitSource): string =>
    jsonBigint.stringify(marshalGitSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GitSource =>
    unmarshalGitSourceSchema.parse(parseJson(json)),
};

/** Converts IncrementalRefreshConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IncrementalRefreshConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: IncrementalRefreshConfig): string =>
    jsonBigint.stringify(marshalIncrementalRefreshConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IncrementalRefreshConfig =>
    unmarshalIncrementalRefreshConfigSchema.parse(parseJson(json)),
};

/** Converts InitScriptInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InitScriptInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: InitScriptInfo): string =>
    jsonBigint.stringify(marshalInitScriptInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InitScriptInfo =>
    unmarshalInitScriptInfoSchema.parse(parseJson(json)),
};

/** Converts JobCluster messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobCluster = {
  /** Returns the JSON of the message. */
  toJson: (message: JobCluster): string =>
    jsonBigint.stringify(marshalJobClusterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobCluster =>
    unmarshalJobClusterSchema.parse(parseJson(json)),
};

/** Converts JobCluster_ServerlessCompute messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobCluster_ServerlessCompute = {
  /** Returns the JSON of the message. */
  toJson: (message: JobCluster_ServerlessCompute): string =>
    jsonBigint.stringify(
      marshalJobCluster_ServerlessComputeSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobCluster_ServerlessCompute =>
    unmarshalJobCluster_ServerlessComputeSchema.parse(parseJson(json)),
};

/** Converts JobCompletionTriggerConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobCompletionTriggerConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: JobCompletionTriggerConfiguration): string =>
    jsonBigint.stringify(
      marshalJobCompletionTriggerConfigurationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobCompletionTriggerConfiguration =>
    unmarshalJobCompletionTriggerConfigurationSchema.parse(parseJson(json)),
};

/** Converts JobCompletionTriggerConfiguration_MonitoredJob messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobCompletionTriggerConfiguration_MonitoredJob = {
  /** Returns the JSON of the message. */
  toJson: (message: JobCompletionTriggerConfiguration_MonitoredJob): string =>
    jsonBigint.stringify(
      marshalJobCompletionTriggerConfiguration_MonitoredJobSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobCompletionTriggerConfiguration_MonitoredJob =>
    unmarshalJobCompletionTriggerConfiguration_MonitoredJobSchema.parse(
      parseJson(json)
    ),
};

/** Converts JobCompletionTriggerRunInfoDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobCompletionTriggerRunInfoDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: JobCompletionTriggerRunInfoDetails): string =>
    jsonBigint.stringify(
      marshalJobCompletionTriggerRunInfoDetailsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobCompletionTriggerRunInfoDetails =>
    unmarshalJobCompletionTriggerRunInfoDetailsSchema.parse(parseJson(json)),
};

/** Converts JobCompletionTriggerState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobCompletionTriggerState = {
  /** Returns the JSON of the message. */
  toJson: (message: JobCompletionTriggerState): string =>
    jsonBigint.stringify(marshalJobCompletionTriggerStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobCompletionTriggerState =>
    unmarshalJobCompletionTriggerStateSchema.parse(parseJson(json)),
};

/** Converts JobCompletionTriggerState_MonitoredJobState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobCompletionTriggerState_MonitoredJobState = {
  /** Returns the JSON of the message. */
  toJson: (message: JobCompletionTriggerState_MonitoredJobState): string =>
    jsonBigint.stringify(
      marshalJobCompletionTriggerState_MonitoredJobStateSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobCompletionTriggerState_MonitoredJobState =>
    unmarshalJobCompletionTriggerState_MonitoredJobStateSchema.parse(
      parseJson(json)
    ),
};

/** Converts JobDeployment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobDeployment = {
  /** Returns the JSON of the message. */
  toJson: (message: JobDeployment): string =>
    jsonBigint.stringify(marshalJobDeploymentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobDeployment =>
    unmarshalJobDeploymentSchema.parse(parseJson(json)),
};

/** Converts JobEmailNotifications messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobEmailNotifications = {
  /** Returns the JSON of the message. */
  toJson: (message: JobEmailNotifications): string =>
    jsonBigint.stringify(marshalJobEmailNotificationsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobEmailNotifications =>
    unmarshalJobEmailNotificationsSchema.parse(parseJson(json)),
};

/** Converts JobEnvironment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobEnvironment = {
  /** Returns the JSON of the message. */
  toJson: (message: JobEnvironment): string =>
    jsonBigint.stringify(marshalJobEnvironmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobEnvironment =>
    unmarshalJobEnvironmentSchema.parse(parseJson(json)),
};

/** Converts JobEnvironmentVariables messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobEnvironmentVariables = {
  /** Returns the JSON of the message. */
  toJson: (message: JobEnvironmentVariables): string =>
    jsonBigint.stringify(marshalJobEnvironmentVariablesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobEnvironmentVariables =>
    unmarshalJobEnvironmentVariablesSchema.parse(parseJson(json)),
};

/** Converts JobEnvironmentVariablesSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobEnvironmentVariablesSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: JobEnvironmentVariablesSpec): string =>
    jsonBigint.stringify(
      marshalJobEnvironmentVariablesSpecSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobEnvironmentVariablesSpec =>
    unmarshalJobEnvironmentVariablesSpecSchema.parse(parseJson(json)),
};

/** Converts JobLevelParameter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobLevelParameter = {
  /** Returns the JSON of the message. */
  toJson: (message: JobLevelParameter): string =>
    jsonBigint.stringify(marshalJobLevelParameterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobLevelParameter =>
    unmarshalJobLevelParameterSchema.parse(parseJson(json)),
};

/** Converts JobRunAs messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobRunAs = {
  /** Returns the JSON of the message. */
  toJson: (message: JobRunAs): string =>
    jsonBigint.stringify(marshalJobRunAsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobRunAs =>
    unmarshalJobRunAsSchema.parse(parseJson(json)),
};

/** Converts JobSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: JobSettings): string =>
    jsonBigint.stringify(marshalJobSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobSettings =>
    unmarshalJobSettingsSchema.parse(parseJson(json)),
};

/** Converts JobSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobSource = {
  /** Returns the JSON of the message. */
  toJson: (message: JobSource): string =>
    jsonBigint.stringify(marshalJobSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobSource =>
    unmarshalJobSourceSchema.parse(parseJson(json)),
};

/** Converts JobsHealthRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobsHealthRule = {
  /** Returns the JSON of the message. */
  toJson: (message: JobsHealthRule): string =>
    jsonBigint.stringify(marshalJobsHealthRuleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobsHealthRule =>
    unmarshalJobsHealthRuleSchema.parse(parseJson(json)),
};

/** Converts JobsHealthRules messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobsHealthRules = {
  /** Returns the JSON of the message. */
  toJson: (message: JobsHealthRules): string =>
    jsonBigint.stringify(marshalJobsHealthRulesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobsHealthRules =>
    unmarshalJobsHealthRulesSchema.parse(parseJson(json)),
};

/** Converts Library messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Library = {
  /** Returns the JSON of the message. */
  toJson: (message: Library): string =>
    jsonBigint.stringify(marshalLibrarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Library =>
    unmarshalLibrarySchema.parse(parseJson(json)),
};

/** Converts ListJobComplianceForPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListJobComplianceForPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: ListJobComplianceForPolicy): string =>
    jsonBigint.stringify(
      marshalListJobComplianceForPolicySchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListJobComplianceForPolicy =>
    unmarshalListJobComplianceForPolicySchema.parse(parseJson(json)),
};

/** Converts ListJobComplianceForPolicy_JobCompliance messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListJobComplianceForPolicy_JobCompliance = {
  /** Returns the JSON of the message. */
  toJson: (message: ListJobComplianceForPolicy_JobCompliance): string =>
    jsonBigint.stringify(
      marshalListJobComplianceForPolicy_JobComplianceSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListJobComplianceForPolicy_JobCompliance =>
    unmarshalListJobComplianceForPolicy_JobComplianceSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListJobComplianceResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListJobComplianceResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListJobComplianceResponse): string =>
    jsonBigint.stringify(marshalListJobComplianceResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListJobComplianceResponse =>
    unmarshalListJobComplianceResponseSchema.parse(parseJson(json)),
};

/** Converts ListJobsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListJobsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListJobsRequest): string =>
    jsonBigint.stringify(marshalListJobsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListJobsRequest =>
    unmarshalListJobsRequestSchema.parse(parseJson(json)),
};

/** Converts ListJobsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListJobsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListJobsResponse): string =>
    jsonBigint.stringify(marshalListJobsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListJobsResponse =>
    unmarshalListJobsResponseSchema.parse(parseJson(json)),
};

/** Converts ListRunsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRunsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRunsRequest): string =>
    jsonBigint.stringify(marshalListRunsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRunsRequest =>
    unmarshalListRunsRequestSchema.parse(parseJson(json)),
};

/** Converts ListRunsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRunsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRunsResponse): string =>
    jsonBigint.stringify(marshalListRunsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRunsResponse =>
    unmarshalListRunsResponseSchema.parse(parseJson(json)),
};

/** Converts LocalFileInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LocalFileInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: LocalFileInfo): string =>
    jsonBigint.stringify(marshalLocalFileInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LocalFileInfo =>
    unmarshalLocalFileInfoSchema.parse(parseJson(json)),
};

/** Converts LogAnalyticsInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogAnalyticsInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: LogAnalyticsInfo): string =>
    jsonBigint.stringify(marshalLogAnalyticsInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogAnalyticsInfo =>
    unmarshalLogAnalyticsInfoSchema.parse(parseJson(json)),
};

/** Converts MaintenanceWindow messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaintenanceWindow = {
  /** Returns the JSON of the message. */
  toJson: (message: MaintenanceWindow): string =>
    jsonBigint.stringify(marshalMaintenanceWindowSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaintenanceWindow =>
    unmarshalMaintenanceWindowSchema.parse(parseJson(json)),
};

/** Converts MavenLibrary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MavenLibrary = {
  /** Returns the JSON of the message. */
  toJson: (message: MavenLibrary): string =>
    jsonBigint.stringify(marshalMavenLibrarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MavenLibrary =>
    unmarshalMavenLibrarySchema.parse(parseJson(json)),
};

/** Converts ModelTriggerConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelTriggerConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelTriggerConfiguration): string =>
    jsonBigint.stringify(marshalModelTriggerConfigurationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelTriggerConfiguration =>
    unmarshalModelTriggerConfigurationSchema.parse(parseJson(json)),
};

/** Converts ModelTriggerState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelTriggerState = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelTriggerState): string =>
    jsonBigint.stringify(marshalModelTriggerStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelTriggerState =>
    unmarshalModelTriggerStateSchema.parse(parseJson(json)),
};

/** Converts NodeTypeFlexibility messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NodeTypeFlexibility = {
  /** Returns the JSON of the message. */
  toJson: (message: NodeTypeFlexibility): string =>
    jsonBigint.stringify(marshalNodeTypeFlexibilitySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NodeTypeFlexibility =>
    unmarshalNodeTypeFlexibilitySchema.parse(parseJson(json)),
};

/** Converts NotebookTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NotebookTask = {
  /** Returns the JSON of the message. */
  toJson: (message: NotebookTask): string =>
    jsonBigint.stringify(marshalNotebookTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NotebookTask =>
    unmarshalNotebookTaskSchema.parse(parseJson(json)),
};

/** Converts NotebookTask_NotebookOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NotebookTask_NotebookOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: NotebookTask_NotebookOutput): string =>
    jsonBigint.stringify(
      marshalNotebookTask_NotebookOutputSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NotebookTask_NotebookOutput =>
    unmarshalNotebookTask_NotebookOutputSchema.parse(parseJson(json)),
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

/** Converts OutputSchemaInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OutputSchemaInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: OutputSchemaInfo): string =>
    jsonBigint.stringify(marshalOutputSchemaInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OutputSchemaInfo =>
    unmarshalOutputSchemaInfoSchema.parse(parseJson(json)),
};

/** Converts PerTriggerState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PerTriggerState = {
  /** Returns the JSON of the message. */
  toJson: (message: PerTriggerState): string =>
    jsonBigint.stringify(marshalPerTriggerStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PerTriggerState =>
    unmarshalPerTriggerStateSchema.parse(parseJson(json)),
};

/** Converts PerformanceTarget messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PerformanceTarget = {
  /** Returns the JSON of the message. */
  toJson: (message: PerformanceTarget): string =>
    jsonBigint.stringify(marshalPerformanceTargetSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PerformanceTarget =>
    unmarshalPerformanceTargetSchema.parse(parseJson(json)),
};

/** Converts PeriodicTriggerConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PeriodicTriggerConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: PeriodicTriggerConfiguration): string =>
    jsonBigint.stringify(
      marshalPeriodicTriggerConfigurationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PeriodicTriggerConfiguration =>
    unmarshalPeriodicTriggerConfigurationSchema.parse(parseJson(json)),
};

/** Converts PeriodicTriggerState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PeriodicTriggerState = {
  /** Returns the JSON of the message. */
  toJson: (message: PeriodicTriggerState): string =>
    jsonBigint.stringify(marshalPeriodicTriggerStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PeriodicTriggerState =>
    unmarshalPeriodicTriggerStateSchema.parse(parseJson(json)),
};

/** Converts PipelineParameters messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineParameters = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineParameters): string =>
    jsonBigint.stringify(marshalPipelineParametersSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineParameters =>
    unmarshalPipelineParametersSchema.parse(parseJson(json)),
};

/** Converts PipelineTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipelineTask = {
  /** Returns the JSON of the message. */
  toJson: (message: PipelineTask): string =>
    jsonBigint.stringify(marshalPipelineTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipelineTask =>
    unmarshalPipelineTaskSchema.parse(parseJson(json)),
};

/** Converts PowerBiModel messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PowerBiModel = {
  /** Returns the JSON of the message. */
  toJson: (message: PowerBiModel): string =>
    jsonBigint.stringify(marshalPowerBiModelSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PowerBiModel =>
    unmarshalPowerBiModelSchema.parse(parseJson(json)),
};

/** Converts PowerBiTable messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PowerBiTable = {
  /** Returns the JSON of the message. */
  toJson: (message: PowerBiTable): string =>
    jsonBigint.stringify(marshalPowerBiTableSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PowerBiTable =>
    unmarshalPowerBiTableSchema.parse(parseJson(json)),
};

/** Converts PowerBiTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PowerBiTask = {
  /** Returns the JSON of the message. */
  toJson: (message: PowerBiTask): string =>
    jsonBigint.stringify(marshalPowerBiTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PowerBiTask =>
    unmarshalPowerBiTaskSchema.parse(parseJson(json)),
};

/** Converts PythonOperatorTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PythonOperatorTask = {
  /** Returns the JSON of the message. */
  toJson: (message: PythonOperatorTask): string =>
    jsonBigint.stringify(marshalPythonOperatorTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PythonOperatorTask =>
    unmarshalPythonOperatorTaskSchema.parse(parseJson(json)),
};

/** Converts PythonOperatorTask_Parameter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PythonOperatorTask_Parameter = {
  /** Returns the JSON of the message. */
  toJson: (message: PythonOperatorTask_Parameter): string =>
    jsonBigint.stringify(
      marshalPythonOperatorTask_ParameterSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PythonOperatorTask_Parameter =>
    unmarshalPythonOperatorTask_ParameterSchema.parse(parseJson(json)),
};

/** Converts PythonPyPiLibrary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PythonPyPiLibrary = {
  /** Returns the JSON of the message. */
  toJson: (message: PythonPyPiLibrary): string =>
    jsonBigint.stringify(marshalPythonPyPiLibrarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PythonPyPiLibrary =>
    unmarshalPythonPyPiLibrarySchema.parse(parseJson(json)),
};

/** Converts PythonWheelTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PythonWheelTask = {
  /** Returns the JSON of the message. */
  toJson: (message: PythonWheelTask): string =>
    jsonBigint.stringify(marshalPythonWheelTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PythonWheelTask =>
    unmarshalPythonWheelTaskSchema.parse(parseJson(json)),
};

/** Converts QualifiedName messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const QualifiedName = {
  /** Returns the JSON of the message. */
  toJson: (message: QualifiedName): string =>
    jsonBigint.stringify(marshalQualifiedNameSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): QualifiedName =>
    unmarshalQualifiedNameSchema.parse(parseJson(json)),
};

/** Converts QueueDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const QueueDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: QueueDetails): string =>
    jsonBigint.stringify(marshalQueueDetailsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): QueueDetails =>
    unmarshalQueueDetailsSchema.parse(parseJson(json)),
};

/** Converts QueueDetailsCode messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const QueueDetailsCode = {
  /** Returns the JSON of the message. */
  toJson: (message: QueueDetailsCode): string =>
    jsonBigint.stringify(marshalQueueDetailsCodeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): QueueDetailsCode =>
    unmarshalQueueDetailsCodeSchema.parse(parseJson(json)),
};

/** Converts QueueSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const QueueSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: QueueSettings): string =>
    jsonBigint.stringify(marshalQueueSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): QueueSettings =>
    unmarshalQueueSettingsSchema.parse(parseJson(json)),
};

/** Converts RCranLibrary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RCranLibrary = {
  /** Returns the JSON of the message. */
  toJson: (message: RCranLibrary): string =>
    jsonBigint.stringify(marshalRCranLibrarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RCranLibrary =>
    unmarshalRCranLibrarySchema.parse(parseJson(json)),
};

/** Converts Repair messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Repair = {
  /** Returns the JSON of the message. */
  toJson: (message: Repair): string =>
    jsonBigint.stringify(marshalRepairSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Repair =>
    unmarshalRepairSchema.parse(parseJson(json)),
};

/** Converts RepairRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RepairRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RepairRunRequest): string =>
    jsonBigint.stringify(marshalRepairRunRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RepairRunRequest =>
    unmarshalRepairRunRequestSchema.parse(parseJson(json)),
};

/** Converts RepairRunResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RepairRunResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RepairRunResponse): string =>
    jsonBigint.stringify(marshalRepairRunResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RepairRunResponse =>
    unmarshalRepairRunResponseSchema.parse(parseJson(json)),
};

/** Converts ResetJobRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResetJobRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ResetJobRequest): string =>
    jsonBigint.stringify(marshalResetJobRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResetJobRequest =>
    unmarshalResetJobRequestSchema.parse(parseJson(json)),
};

/** Converts ResetJobResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResetJobResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ResetJobResponse): string =>
    jsonBigint.stringify(marshalResetJobResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResetJobResponse =>
    unmarshalResetJobResponseSchema.parse(parseJson(json)),
};

/** Converts ResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues): string =>
    jsonBigint.stringify(marshalResolvedValuesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues =>
    unmarshalResolvedValuesSchema.parse(parseJson(json)),
};

/** Converts ResolvedValues_AiFunctionTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_AiFunctionTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_AiFunctionTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_AiFunctionTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_AiFunctionTaskResolvedValues =>
    unmarshalResolvedValues_AiFunctionTaskResolvedValuesSchema.parse(
      parseJson(json)
    ),
};

/** Converts ResolvedValues_AiRuntimeTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_AiRuntimeTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_AiRuntimeTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_AiRuntimeTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_AiRuntimeTaskResolvedValues =>
    unmarshalResolvedValues_AiRuntimeTaskResolvedValuesSchema.parse(
      parseJson(json)
    ),
};

/** Converts ResolvedValues_ConditionTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_ConditionTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_ConditionTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_ConditionTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_ConditionTaskResolvedValues =>
    unmarshalResolvedValues_ConditionTaskResolvedValuesSchema.parse(
      parseJson(json)
    ),
};

/** Converts ResolvedValues_DbtTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_DbtTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_DbtTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_DbtTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_DbtTaskResolvedValues =>
    unmarshalResolvedValues_DbtTaskResolvedValuesSchema.parse(parseJson(json)),
};

/** Converts ResolvedValues_NotebookTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_NotebookTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_NotebookTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_NotebookTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_NotebookTaskResolvedValues =>
    unmarshalResolvedValues_NotebookTaskResolvedValuesSchema.parse(
      parseJson(json)
    ),
};

/** Converts ResolvedValues_PipelineTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_PipelineTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_PipelineTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_PipelineTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_PipelineTaskResolvedValues =>
    unmarshalResolvedValues_PipelineTaskResolvedValuesSchema.parse(
      parseJson(json)
    ),
};

/** Converts ResolvedValues_PythonWheelTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_PythonWheelTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_PythonWheelTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_PythonWheelTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_PythonWheelTaskResolvedValues =>
    unmarshalResolvedValues_PythonWheelTaskResolvedValuesSchema.parse(
      parseJson(json)
    ),
};

/** Converts ResolvedValues_RunJobTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_RunJobTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_RunJobTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_RunJobTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_RunJobTaskResolvedValues =>
    unmarshalResolvedValues_RunJobTaskResolvedValuesSchema.parse(
      parseJson(json)
    ),
};

/** Converts ResolvedValues_SimulationTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_SimulationTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_SimulationTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_SimulationTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_SimulationTaskResolvedValues =>
    unmarshalResolvedValues_SimulationTaskResolvedValuesSchema.parse(
      parseJson(json)
    ),
};

/** Converts ResolvedValues_SparkJarTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_SparkJarTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_SparkJarTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_SparkJarTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_SparkJarTaskResolvedValues =>
    unmarshalResolvedValues_SparkJarTaskResolvedValuesSchema.parse(
      parseJson(json)
    ),
};

/** Converts ResolvedValues_SparkPythonTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_SparkPythonTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_SparkPythonTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_SparkPythonTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_SparkPythonTaskResolvedValues =>
    unmarshalResolvedValues_SparkPythonTaskResolvedValuesSchema.parse(
      parseJson(json)
    ),
};

/** Converts ResolvedValues_SparkSubmitTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_SparkSubmitTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_SparkSubmitTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_SparkSubmitTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_SparkSubmitTaskResolvedValues =>
    unmarshalResolvedValues_SparkSubmitTaskResolvedValuesSchema.parse(
      parseJson(json)
    ),
};

/** Converts ResolvedValues_SqlTaskResolvedValues messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolvedValues_SqlTaskResolvedValues = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolvedValues_SqlTaskResolvedValues): string =>
    jsonBigint.stringify(
      marshalResolvedValues_SqlTaskResolvedValuesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolvedValues_SqlTaskResolvedValues =>
    unmarshalResolvedValues_SqlTaskResolvedValuesSchema.parse(parseJson(json)),
};

/** Converts Run messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Run = {
  /** Returns the JSON of the message. */
  toJson: (message: Run): string =>
    jsonBigint.stringify(marshalRunSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Run => unmarshalRunSchema.parse(parseJson(json)),
};

/** Converts Run_JobLevelParameters messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Run_JobLevelParameters = {
  /** Returns the JSON of the message. */
  toJson: (message: Run_JobLevelParameters): string =>
    jsonBigint.stringify(marshalRun_JobLevelParametersSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Run_JobLevelParameters =>
    unmarshalRun_JobLevelParametersSchema.parse(parseJson(json)),
};

/** Converts RunJobTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunJobTask = {
  /** Returns the JSON of the message. */
  toJson: (message: RunJobTask): string =>
    jsonBigint.stringify(marshalRunJobTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunJobTask =>
    unmarshalRunJobTaskSchema.parse(parseJson(json)),
};

/** Converts RunJobTask_RunJobTaskOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunJobTask_RunJobTaskOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: RunJobTask_RunJobTaskOutput): string =>
    jsonBigint.stringify(
      marshalRunJobTask_RunJobTaskOutputSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunJobTask_RunJobTaskOutput =>
    unmarshalRunJobTask_RunJobTaskOutputSchema.parse(parseJson(json)),
};

/** Converts RunLifeCycleState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunLifeCycleState = {
  /** Returns the JSON of the message. */
  toJson: (message: RunLifeCycleState): string =>
    jsonBigint.stringify(marshalRunLifeCycleStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunLifeCycleState =>
    unmarshalRunLifeCycleStateSchema.parse(parseJson(json)),
};

/** Converts RunLifecycleStateV2 messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunLifecycleStateV2 = {
  /** Returns the JSON of the message. */
  toJson: (message: RunLifecycleStateV2): string =>
    jsonBigint.stringify(marshalRunLifecycleStateV2Schema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunLifecycleStateV2 =>
    unmarshalRunLifecycleStateV2Schema.parse(parseJson(json)),
};

/** Converts RunNowRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunNowRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RunNowRequest): string =>
    jsonBigint.stringify(marshalRunNowRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunNowRequest =>
    unmarshalRunNowRequestSchema.parse(parseJson(json)),
};

/** Converts RunNowResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunNowResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RunNowResponse): string =>
    jsonBigint.stringify(marshalRunNowResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunNowResponse =>
    unmarshalRunNowResponseSchema.parse(parseJson(json)),
};

/** Converts RunParameters messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunParameters = {
  /** Returns the JSON of the message. */
  toJson: (message: RunParameters): string =>
    jsonBigint.stringify(marshalRunParametersSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunParameters =>
    unmarshalRunParametersSchema.parse(parseJson(json)),
};

/** Converts RunResultState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunResultState = {
  /** Returns the JSON of the message. */
  toJson: (message: RunResultState): string =>
    jsonBigint.stringify(marshalRunResultStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunResultState =>
    unmarshalRunResultStateSchema.parse(parseJson(json)),
};

/** Converts RunState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunState = {
  /** Returns the JSON of the message. */
  toJson: (message: RunState): string =>
    jsonBigint.stringify(marshalRunStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunState =>
    unmarshalRunStateSchema.parse(parseJson(json)),
};

/** Converts RunStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: RunStatus): string =>
    jsonBigint.stringify(marshalRunStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunStatus =>
    unmarshalRunStatusSchema.parse(parseJson(json)),
};

/** Converts RunTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunTask = {
  /** Returns the JSON of the message. */
  toJson: (message: RunTask): string =>
    jsonBigint.stringify(marshalRunTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunTask =>
    unmarshalRunTaskSchema.parse(parseJson(json)),
};

/** Converts RunTaskSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunTaskSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: RunTaskSettings): string =>
    jsonBigint.stringify(marshalRunTaskSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunTaskSettings =>
    unmarshalRunTaskSettingsSchema.parse(parseJson(json)),
};

/** Converts RunTriggerInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunTriggerInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: RunTriggerInfo): string =>
    jsonBigint.stringify(marshalRunTriggerInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunTriggerInfo =>
    unmarshalRunTriggerInfoSchema.parse(parseJson(json)),
};

/** Converts S3StorageInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const S3StorageInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: S3StorageInfo): string =>
    jsonBigint.stringify(marshalS3StorageInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): S3StorageInfo =>
    unmarshalS3StorageInfoSchema.parse(parseJson(json)),
};

/** Converts ScheduleTriggerState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ScheduleTriggerState = {
  /** Returns the JSON of the message. */
  toJson: (message: ScheduleTriggerState): string =>
    jsonBigint.stringify(marshalScheduleTriggerStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ScheduleTriggerState =>
    unmarshalScheduleTriggerStateSchema.parse(parseJson(json)),
};

/** Converts SparkJarTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SparkJarTask = {
  /** Returns the JSON of the message. */
  toJson: (message: SparkJarTask): string =>
    jsonBigint.stringify(marshalSparkJarTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SparkJarTask =>
    unmarshalSparkJarTaskSchema.parse(parseJson(json)),
};

/** Converts SparkPythonTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SparkPythonTask = {
  /** Returns the JSON of the message. */
  toJson: (message: SparkPythonTask): string =>
    jsonBigint.stringify(marshalSparkPythonTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SparkPythonTask =>
    unmarshalSparkPythonTaskSchema.parse(parseJson(json)),
};

/** Converts SparkSubmitTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SparkSubmitTask = {
  /** Returns the JSON of the message. */
  toJson: (message: SparkSubmitTask): string =>
    jsonBigint.stringify(marshalSparkSubmitTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SparkSubmitTask =>
    unmarshalSparkSubmitTaskSchema.parse(parseJson(json)),
};

/** Converts SparseCheckout messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SparseCheckout = {
  /** Returns the JSON of the message. */
  toJson: (message: SparseCheckout): string =>
    jsonBigint.stringify(marshalSparseCheckoutSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SparseCheckout =>
    unmarshalSparseCheckoutSchema.parse(parseJson(json)),
};

/** Converts SqlAlertState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlAlertState = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlAlertState): string =>
    jsonBigint.stringify(marshalSqlAlertStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlAlertState =>
    unmarshalSqlAlertStateSchema.parse(parseJson(json)),
};

/** Converts SqlConditionConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlConditionConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlConditionConfiguration): string =>
    jsonBigint.stringify(marshalSqlConditionConfigurationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlConditionConfiguration =>
    unmarshalSqlConditionConfigurationSchema.parse(parseJson(json)),
};

/** Converts SqlConditionFile messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlConditionFile = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlConditionFile): string =>
    jsonBigint.stringify(marshalSqlConditionFileSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlConditionFile =>
    unmarshalSqlConditionFileSchema.parse(parseJson(json)),
};

/** Converts SqlConditionRunInfoDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlConditionRunInfoDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlConditionRunInfoDetails): string =>
    jsonBigint.stringify(
      marshalSqlConditionRunInfoDetailsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlConditionRunInfoDetails =>
    unmarshalSqlConditionRunInfoDetailsSchema.parse(parseJson(json)),
};

/** Converts SqlConditionState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlConditionState = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlConditionState): string =>
    jsonBigint.stringify(marshalSqlConditionStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlConditionState =>
    unmarshalSqlConditionStateSchema.parse(parseJson(json)),
};

/** Converts SqlStatementQueryResult messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlStatementQueryResult = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlStatementQueryResult): string =>
    jsonBigint.stringify(marshalSqlStatementQueryResultSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlStatementQueryResult =>
    unmarshalSqlStatementQueryResultSchema.parse(parseJson(json)),
};

/** Converts SqlStatementQueryResult_Column messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlStatementQueryResult_Column = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlStatementQueryResult_Column): string =>
    jsonBigint.stringify(
      marshalSqlStatementQueryResult_ColumnSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlStatementQueryResult_Column =>
    unmarshalSqlStatementQueryResult_ColumnSchema.parse(parseJson(json)),
};

/** Converts SqlStatementQueryResult_Row messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlStatementQueryResult_Row = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlStatementQueryResult_Row): string =>
    jsonBigint.stringify(
      marshalSqlStatementQueryResult_RowSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlStatementQueryResult_Row =>
    unmarshalSqlStatementQueryResult_RowSchema.parse(parseJson(json)),
};

/** Converts SqlStatementQueryResult_Row_RowValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlStatementQueryResult_Row_RowValue = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlStatementQueryResult_Row_RowValue): string =>
    jsonBigint.stringify(
      marshalSqlStatementQueryResult_Row_RowValueSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlStatementQueryResult_Row_RowValue =>
    unmarshalSqlStatementQueryResult_Row_RowValueSchema.parse(parseJson(json)),
};

/** Converts SqlTask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTask = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTask): string =>
    jsonBigint.stringify(marshalSqlTaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTask =>
    unmarshalSqlTaskSchema.parse(parseJson(json)),
};

/** Converts SqlTask_SqlAlertOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTask_SqlAlertOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTask_SqlAlertOutput): string =>
    jsonBigint.stringify(marshalSqlTask_SqlAlertOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTask_SqlAlertOutput =>
    unmarshalSqlTask_SqlAlertOutputSchema.parse(parseJson(json)),
};

/** Converts SqlTask_SqlDashboardOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTask_SqlDashboardOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTask_SqlDashboardOutput): string =>
    jsonBigint.stringify(
      marshalSqlTask_SqlDashboardOutputSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTask_SqlDashboardOutput =>
    unmarshalSqlTask_SqlDashboardOutputSchema.parse(parseJson(json)),
};

/** Converts SqlTask_SqlDashboardWidgetOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTask_SqlDashboardWidgetOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTask_SqlDashboardWidgetOutput): string =>
    jsonBigint.stringify(
      marshalSqlTask_SqlDashboardWidgetOutputSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTask_SqlDashboardWidgetOutput =>
    unmarshalSqlTask_SqlDashboardWidgetOutputSchema.parse(parseJson(json)),
};

/** Converts SqlTask_SqlFileOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTask_SqlFileOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTask_SqlFileOutput): string =>
    jsonBigint.stringify(marshalSqlTask_SqlFileOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTask_SqlFileOutput =>
    unmarshalSqlTask_SqlFileOutputSchema.parse(parseJson(json)),
};

/** Converts SqlTask_SqlOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTask_SqlOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTask_SqlOutput): string =>
    jsonBigint.stringify(marshalSqlTask_SqlOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTask_SqlOutput =>
    unmarshalSqlTask_SqlOutputSchema.parse(parseJson(json)),
};

/** Converts SqlTask_SqlOutputError messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTask_SqlOutputError = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTask_SqlOutputError): string =>
    jsonBigint.stringify(marshalSqlTask_SqlOutputErrorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTask_SqlOutputError =>
    unmarshalSqlTask_SqlOutputErrorSchema.parse(parseJson(json)),
};

/** Converts SqlTask_SqlQueryOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTask_SqlQueryOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTask_SqlQueryOutput): string =>
    jsonBigint.stringify(marshalSqlTask_SqlQueryOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTask_SqlQueryOutput =>
    unmarshalSqlTask_SqlQueryOutputSchema.parse(parseJson(json)),
};

/** Converts SqlTask_SqlStatementOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTask_SqlStatementOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTask_SqlStatementOutput): string =>
    jsonBigint.stringify(
      marshalSqlTask_SqlStatementOutputSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTask_SqlStatementOutput =>
    unmarshalSqlTask_SqlStatementOutputSchema.parse(parseJson(json)),
};

/** Converts SqlTaskAlert messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTaskAlert = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTaskAlert): string =>
    jsonBigint.stringify(marshalSqlTaskAlertSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTaskAlert =>
    unmarshalSqlTaskAlertSchema.parse(parseJson(json)),
};

/** Converts SqlTaskDashboard messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTaskDashboard = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTaskDashboard): string =>
    jsonBigint.stringify(marshalSqlTaskDashboardSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTaskDashboard =>
    unmarshalSqlTaskDashboardSchema.parse(parseJson(json)),
};

/** Converts SqlTaskFile messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTaskFile = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTaskFile): string =>
    jsonBigint.stringify(marshalSqlTaskFileSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTaskFile =>
    unmarshalSqlTaskFileSchema.parse(parseJson(json)),
};

/** Converts SqlTaskQuery messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTaskQuery = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTaskQuery): string =>
    jsonBigint.stringify(marshalSqlTaskQuerySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTaskQuery =>
    unmarshalSqlTaskQuerySchema.parse(parseJson(json)),
};

/** Converts SqlTaskSubscription messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SqlTaskSubscription = {
  /** Returns the JSON of the message. */
  toJson: (message: SqlTaskSubscription): string =>
    jsonBigint.stringify(marshalSqlTaskSubscriptionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SqlTaskSubscription =>
    unmarshalSqlTaskSubscriptionSchema.parse(parseJson(json)),
};

/** Converts SubmitRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SubmitRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SubmitRunRequest): string =>
    jsonBigint.stringify(marshalSubmitRunRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SubmitRunRequest =>
    unmarshalSubmitRunRequestSchema.parse(parseJson(json)),
};

/** Converts SubmitRunResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SubmitRunResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SubmitRunResponse): string =>
    jsonBigint.stringify(marshalSubmitRunResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SubmitRunResponse =>
    unmarshalSubmitRunResponseSchema.parse(parseJson(json)),
};

/** Converts Subscription messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Subscription = {
  /** Returns the JSON of the message. */
  toJson: (message: Subscription): string =>
    jsonBigint.stringify(marshalSubscriptionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Subscription =>
    unmarshalSubscriptionSchema.parse(parseJson(json)),
};

/** Converts Subscription_Attachment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Subscription_Attachment = {
  /** Returns the JSON of the message. */
  toJson: (message: Subscription_Attachment): string =>
    jsonBigint.stringify(marshalSubscription_AttachmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Subscription_Attachment =>
    unmarshalSubscription_AttachmentSchema.parse(parseJson(json)),
};

/** Converts Subscription_Attachment_DataAttachment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Subscription_Attachment_DataAttachment = {
  /** Returns the JSON of the message. */
  toJson: (message: Subscription_Attachment_DataAttachment): string =>
    jsonBigint.stringify(
      marshalSubscription_Attachment_DataAttachmentSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Subscription_Attachment_DataAttachment =>
    unmarshalSubscription_Attachment_DataAttachmentSchema.parse(
      parseJson(json)
    ),
};

/** Converts Subscription_Attachment_DataAttachment_Widget messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Subscription_Attachment_DataAttachment_Widget = {
  /** Returns the JSON of the message. */
  toJson: (message: Subscription_Attachment_DataAttachment_Widget): string =>
    jsonBigint.stringify(
      marshalSubscription_Attachment_DataAttachment_WidgetSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Subscription_Attachment_DataAttachment_Widget =>
    unmarshalSubscription_Attachment_DataAttachment_WidgetSchema.parse(
      parseJson(json)
    ),
};

/** Converts Subscription_Attachment_PageAttachment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Subscription_Attachment_PageAttachment = {
  /** Returns the JSON of the message. */
  toJson: (message: Subscription_Attachment_PageAttachment): string =>
    jsonBigint.stringify(
      marshalSubscription_Attachment_PageAttachmentSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Subscription_Attachment_PageAttachment =>
    unmarshalSubscription_Attachment_PageAttachmentSchema.parse(
      parseJson(json)
    ),
};

/** Converts Subscription_Subscriber messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Subscription_Subscriber = {
  /** Returns the JSON of the message. */
  toJson: (message: Subscription_Subscriber): string =>
    jsonBigint.stringify(marshalSubscription_SubscriberSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Subscription_Subscriber =>
    unmarshalSubscription_SubscriberSchema.parse(parseJson(json)),
};

/** Converts TableState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TableState = {
  /** Returns the JSON of the message. */
  toJson: (message: TableState): string =>
    jsonBigint.stringify(marshalTableStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TableState =>
    unmarshalTableStateSchema.parse(parseJson(json)),
};

/** Converts TableTriggerConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TableTriggerConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: TableTriggerConfiguration): string =>
    jsonBigint.stringify(marshalTableTriggerConfigurationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TableTriggerConfiguration =>
    unmarshalTableTriggerConfigurationSchema.parse(parseJson(json)),
};

/** Converts TableTriggerState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TableTriggerState = {
  /** Returns the JSON of the message. */
  toJson: (message: TableTriggerState): string =>
    jsonBigint.stringify(marshalTableTriggerStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TableTriggerState =>
    unmarshalTableTriggerStateSchema.parse(parseJson(json)),
};

/** Converts TaskDependency messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TaskDependency = {
  /** Returns the JSON of the message. */
  toJson: (message: TaskDependency): string =>
    jsonBigint.stringify(marshalTaskDependencySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TaskDependency =>
    unmarshalTaskDependencySchema.parse(parseJson(json)),
};

/** Converts TaskSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TaskSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: TaskSettings): string =>
    jsonBigint.stringify(marshalTaskSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TaskSettings =>
    unmarshalTaskSettingsSchema.parse(parseJson(json)),
};

/** Converts TerminationCode messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TerminationCode = {
  /** Returns the JSON of the message. */
  toJson: (message: TerminationCode): string =>
    jsonBigint.stringify(marshalTerminationCodeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TerminationCode =>
    unmarshalTerminationCodeSchema.parse(parseJson(json)),
};

/** Converts TerminationDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TerminationDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: TerminationDetails): string =>
    jsonBigint.stringify(marshalTerminationDetailsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TerminationDetails =>
    unmarshalTerminationDetailsSchema.parse(parseJson(json)),
};

/** Converts TerminationType messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TerminationType = {
  /** Returns the JSON of the message. */
  toJson: (message: TerminationType): string =>
    jsonBigint.stringify(marshalTerminationTypeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TerminationType =>
    unmarshalTerminationTypeSchema.parse(parseJson(json)),
};

/** Converts TriggerConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TriggerConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: TriggerConfiguration): string =>
    jsonBigint.stringify(marshalTriggerConfigurationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TriggerConfiguration =>
    unmarshalTriggerConfigurationSchema.parse(parseJson(json)),
};

/** Converts TriggerConfiguration_Overrides messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TriggerConfiguration_Overrides = {
  /** Returns the JSON of the message. */
  toJson: (message: TriggerConfiguration_Overrides): string =>
    jsonBigint.stringify(
      marshalTriggerConfiguration_OverridesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TriggerConfiguration_Overrides =>
    unmarshalTriggerConfiguration_OverridesSchema.parse(parseJson(json)),
};

/** Converts TriggerDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TriggerDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: TriggerDetails): string =>
    jsonBigint.stringify(marshalTriggerDetailsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TriggerDetails =>
    unmarshalTriggerDetailsSchema.parse(parseJson(json)),
};

/** Converts TriggerEvaluation messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TriggerEvaluation = {
  /** Returns the JSON of the message. */
  toJson: (message: TriggerEvaluation): string =>
    jsonBigint.stringify(marshalTriggerEvaluationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TriggerEvaluation =>
    unmarshalTriggerEvaluationSchema.parse(parseJson(json)),
};

/** Converts TriggerHistory messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TriggerHistory = {
  /** Returns the JSON of the message. */
  toJson: (message: TriggerHistory): string =>
    jsonBigint.stringify(marshalTriggerHistorySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TriggerHistory =>
    unmarshalTriggerHistorySchema.parse(parseJson(json)),
};

/** Converts TriggerSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TriggerSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: TriggerSettings): string =>
    jsonBigint.stringify(marshalTriggerSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TriggerSettings =>
    unmarshalTriggerSettingsSchema.parse(parseJson(json)),
};

/** Converts TriggerState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TriggerState = {
  /** Returns the JSON of the message. */
  toJson: (message: TriggerState): string =>
    jsonBigint.stringify(marshalTriggerStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TriggerState =>
    unmarshalTriggerStateSchema.parse(parseJson(json)),
};

/** Converts UpdateJobRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateJobRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateJobRequest): string =>
    jsonBigint.stringify(marshalUpdateJobRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateJobRequest =>
    unmarshalUpdateJobRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateJobResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateJobResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateJobResponse): string =>
    jsonBigint.stringify(marshalUpdateJobResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateJobResponse =>
    unmarshalUpdateJobResponseSchema.parse(parseJson(json)),
};

/** Converts ViewItem messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ViewItem = {
  /** Returns the JSON of the message. */
  toJson: (message: ViewItem): string =>
    jsonBigint.stringify(marshalViewItemSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ViewItem =>
    unmarshalViewItemSchema.parse(parseJson(json)),
};

/** Converts VolumeSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const VolumeSource = {
  /** Returns the JSON of the message. */
  toJson: (message: VolumeSource): string =>
    jsonBigint.stringify(marshalVolumeSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): VolumeSource =>
    unmarshalVolumeSourceSchema.parse(parseJson(json)),
};

/** Converts VolumesStorageInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const VolumesStorageInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: VolumesStorageInfo): string =>
    jsonBigint.stringify(marshalVolumesStorageInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): VolumesStorageInfo =>
    unmarshalVolumesStorageInfoSchema.parse(parseJson(json)),
};

/** Converts Webhook messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Webhook = {
  /** Returns the JSON of the message. */
  toJson: (message: Webhook): string =>
    jsonBigint.stringify(marshalWebhookSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Webhook =>
    unmarshalWebhookSchema.parse(parseJson(json)),
};

/** Converts WebhookNotifications messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WebhookNotifications = {
  /** Returns the JSON of the message. */
  toJson: (message: WebhookNotifications): string =>
    jsonBigint.stringify(marshalWebhookNotificationsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WebhookNotifications =>
    unmarshalWebhookNotificationsSchema.parse(parseJson(json)),
};

/** Converts WidgetErrorDetail messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WidgetErrorDetail = {
  /** Returns the JSON of the message. */
  toJson: (message: WidgetErrorDetail): string =>
    jsonBigint.stringify(marshalWidgetErrorDetailSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WidgetErrorDetail =>
    unmarshalWidgetErrorDetailSchema.parse(parseJson(json)),
};

/** Converts WorkloadType messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WorkloadType = {
  /** Returns the JSON of the message. */
  toJson: (message: WorkloadType): string =>
    jsonBigint.stringify(marshalWorkloadTypeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WorkloadType =>
    unmarshalWorkloadTypeSchema.parse(parseJson(json)),
};

/** Converts WorkloadType_ClientsTypes messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WorkloadType_ClientsTypes = {
  /** Returns the JSON of the message. */
  toJson: (message: WorkloadType_ClientsTypes): string =>
    jsonBigint.stringify(marshalWorkloadType_ClientsTypesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WorkloadType_ClientsTypes =>
    unmarshalWorkloadType_ClientsTypesSchema.parse(parseJson(json)),
};

/** Converts WorkspaceStorageInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WorkspaceStorageInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: WorkspaceStorageInfo): string =>
    jsonBigint.stringify(marshalWorkspaceStorageInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WorkspaceStorageInfo =>
    unmarshalWorkspaceStorageInfoSchema.parse(parseJson(json)),
};
