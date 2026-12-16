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

/** The state of an issue detection run. The names follow MLflow's job statuses. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IssueDetectionRunState = {
  /** The run's state is unknown. */
  ISSUE_DETECTION_RUN_STATE_UNSPECIFIED:
    'ISSUE_DETECTION_RUN_STATE_UNSPECIFIED',
  /** The run has started and hasn't finished yet. */
  ISSUE_DETECTION_RUN_STATE_RUNNING: 'ISSUE_DETECTION_RUN_STATE_RUNNING',
  /** The run has finished and filed its findings as Issues, which may be none. */
  ISSUE_DETECTION_RUN_STATE_SUCCEEDED: 'ISSUE_DETECTION_RUN_STATE_SUCCEEDED',
  /** The run ended without finishing. Its `error_message` says why. */
  ISSUE_DETECTION_RUN_STATE_FAILED: 'ISSUE_DETECTION_RUN_STATE_FAILED',
  /** The run was canceled before it finished. */
  ISSUE_DETECTION_RUN_STATE_CANCELED: 'ISSUE_DETECTION_RUN_STATE_CANCELED',
} as const;
export type IssueDetectionRunState =
  | (typeof IssueDetectionRunState)[keyof typeof IssueDetectionRunState]
  | (string & {});

/** How serious an Issue is, ordered LOW < MEDIUM < HIGH. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IssueSeverity = {
  ISSUE_SEVERITY_UNSPECIFIED: 'ISSUE_SEVERITY_UNSPECIFIED',
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
} as const;
export type IssueSeverity =
  | (typeof IssueSeverity)[keyof typeof IssueSeverity]
  | (string & {});

/**
 * The field that search results are ordered by. SEVERITY breaks ties by
 * last_seen_time, in the same direction. Results are grouped by status first
 * (PENDING, RESOLVED, then REJECTED, whatever the sort_order), and remaining
 * ties are broken by issue ID, so paging is stable.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IssueSortKey = {
  ISSUE_SORT_KEY_UNSPECIFIED: 'ISSUE_SORT_KEY_UNSPECIFIED',
  SEVERITY: 'SEVERITY',
  LAST_SEEN_TIME: 'LAST_SEEN_TIME',
  UPDATE_TIME: 'UPDATE_TIME',
  CREATE_TIME: 'CREATE_TIME',
} as const;
export type IssueSortKey =
  | (typeof IssueSortKey)[keyof typeof IssueSortKey]
  | (string & {});

/**
 * What created an Issue: ADHOC_RUN, an issue detection run started on demand;
 * SCHEDULED_RUN, one started by a schedule; SINGLE_TRACE_ANALYSIS, an analysis
 * of a single trace; or MANUAL, a person.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IssueSourceType = {
  ISSUE_SOURCE_TYPE_UNSPECIFIED: 'ISSUE_SOURCE_TYPE_UNSPECIFIED',
  ADHOC_RUN: 'ADHOC_RUN',
  SCHEDULED_RUN: 'SCHEDULED_RUN',
  SINGLE_TRACE_ANALYSIS: 'SINGLE_TRACE_ANALYSIS',
  MANUAL: 'MANUAL',
} as const;
export type IssueSourceType =
  | (typeof IssueSourceType)[keyof typeof IssueSourceType]
  | (string & {});

/**
 * The triage status of an Issue: PENDING means open and awaiting triage,
 * RESOLVED means judged real and addressed, and REJECTED means judged not to be
 * an issue.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IssueStatus = {
  ISSUE_STATUS_UNSPECIFIED: 'ISSUE_STATUS_UNSPECIFIED',
  PENDING: 'PENDING',
  RESOLVED: 'RESOLVED',
  REJECTED: 'REJECTED',
} as const;
export type IssueStatus =
  | (typeof IssueStatus)[keyof typeof IssueStatus]
  | (string & {});

/**
 * Which fields each search result includes: BASIC has every field except
 * `description`, and may omit large `metadata` entries; FULL has every field.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IssueView = {
  ISSUE_VIEW_UNSPECIFIED: 'ISSUE_VIEW_UNSPECIFIED',
  BASIC: 'BASIC',
  FULL: 'FULL',
} as const;
export type IssueView =
  | (typeof IssueView)[keyof typeof IssueView]
  | (string & {});

/**
 * A LoggedModelStatus enum value represents the status of a logged
 * model.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const LoggedModelStatus = {
  LOGGED_MODEL_STATUS_UNSPECIFIED: 'LOGGED_MODEL_STATUS_UNSPECIFIED',
  /**
   * The LoggedModel has been created, but the LoggedModel files are not
   * completely uploaded.
   */
  LOGGED_MODEL_PENDING: 'LOGGED_MODEL_PENDING',
  /** The LoggedModel is created, and the LoggedModel files are completely uploaded. */
  LOGGED_MODEL_READY: 'LOGGED_MODEL_READY',
  /**
   * The LoggedModel is created, but an error occurred when uploading the
   * LoggedModel files such as model weights / agent code.
   */
  LOGGED_MODEL_UPLOAD_FAILED: 'LOGGED_MODEL_UPLOAD_FAILED',
} as const;
export type LoggedModelStatus =
  | (typeof LoggedModelStatus)[keyof typeof LoggedModelStatus]
  | (string & {});

/** Status of a run. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RunStatus = {
  /** Run has been initiated. */
  RUNNING: 'RUNNING',
  /** Run is scheduled to run at a later time. */
  SCHEDULED: 'SCHEDULED',
  /** Run has completed. */
  FINISHED: 'FINISHED',
  /** Run execution failed. */
  FAILED: 'FAILED',
  /** Run killed by user. */
  KILLED: 'KILLED',
} as const;
export type RunStatus =
  | (typeof RunStatus)[keyof typeof RunStatus]
  | (string & {});

/** The direction of the ordering. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SortOrder = {
  SORT_ORDER_UNSPECIFIED: 'SORT_ORDER_UNSPECIFIED',
  DESCENDING: 'DESCENDING',
  ASCENDING: 'ASCENDING',
} as const;
export type SortOrder =
  | (typeof SortOrder)[keyof typeof SortOrder]
  | (string & {});

/** Qualifier for the view type. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ViewType = {
  /** Default. Return only active. */
  ACTIVE_ONLY: 'ACTIVE_ONLY',
  /** Return only deleted. */
  DELETED_ONLY: 'DELETED_ONLY',
  /** Get all. */
  ALL: 'ALL',
} as const;
export type ViewType = (typeof ViewType)[keyof typeof ViewType] | (string & {});

/** A request to cancel one of an experiment's issue detection runs. */
export interface CancelIssueDetectionRunRequest {
  /**
   * The run to cancel, as
   * `experiments/{experiment}/issue-detection-runs/{job_run_id}`, where
   * `{experiment}` is the experiment ID and `{job_run_id}` is the run's Jobs
   * run ID. For example,
   * `experiments/1234567890/issue-detection-runs/987654321`.
   */
  name?: string | undefined;
}

/**
 * The issue detection run after the cancellation request. A run that had
 * already ended is returned unchanged.
 */
export interface CancelIssueDetectionRunResponse {
  /**
   * The run, which reaches CANCELED once its agent's session ends, unless it
   * had already ended.
   */
  issueDetectionRun?: IssueDetectionRun | undefined;
}

export interface CreateExperimentRequest {
  /**
   * Name of the experiment, as an absolute path in the workspace. Experiments cannot be created
   * under `/Repos`.
   */
  name?: string | undefined;
  /**
   * URI of the location where the artifacts of the experiment's runs are stored, such as a Unity
   * Catalog volume path of the form `dbfs:/Volumes/<catalog>/<schema>/<volume>/<path>`. The URI
   * must have a scheme other than `file` and must not point under the MLflow-managed prefix
   * `dbfs:/databricks/mlflow-tracking`. If omitted, artifacts are stored in MLflow-managed
   * storage. See https://docs.databricks.com/aws/en/mlflow/experiments for the supported
   * locations.
   */
  artifactLocation?: string | undefined;
  /**
   * Tags to set on the new experiment, as key-value pairs. A request can include at most 100
   * tags.
   */
  tags?: ExperimentTag[] | undefined;
  /**
   * The location where the experiment's traces are stored. When set, the
   * underlying storage is provisioned and the experiment's traces are routed
   * to it. When unset, traces are stored in the default MLflow backend. This
   * field cannot be updated after the experiment is created.
   */
  traceLocation?: ExperimentTraceLocation | undefined;
}

export interface CreateExperimentResponse {
  /** Unique identifier for the experiment. */
  experimentId?: string | undefined;
}

/** Request for CreateIssue. */
export interface CreateIssueRequest {
  /**
   * The experiment to create the Issue in, as `experiments/{experiment}`, where
   * `{experiment}` is the experiment ID. For example, `experiments/1234567890`.
   */
  parent?: string | undefined;
  /** Output-only fields are ignored. */
  issue?: Issue | undefined;
  /**
   * Optional client-chosen ID: iss- followed by 32 lowercase hex digits. A retry
   * with the same ID fails with ALREADY_EXISTS rather than making a duplicate.
   * The server generates one if unset.
   */
  issueId?: string | undefined;
}

export interface CreateLoggedModelRequest {
  /** The ID of the experiment that owns the model. */
  experimentId?: string | undefined;
  /** The name of the model (optional). If not specified one will be generated. */
  name?: string | undefined;
  /** The type of the model, such as ``"Agent"``, ``"Classifier"``, ``"LLM"``. */
  modelType?: string | undefined;
  /** The ID of the run that created the model. */
  sourceRunId?: string | undefined;
  /** Parameters attached to the model. */
  params?: LoggedModelParameter[] | undefined;
  /** Tags attached to the model. */
  tags?: LoggedModelTag[] | undefined;
}

export interface CreateLoggedModelResponse {
  /** The newly created logged model. */
  model?: LoggedModel | undefined;
}

export interface CreateRunRequest {
  /** ID of the associated experiment. */
  experimentId?: string | undefined;
  /**
   * ID of the user executing the run.
   * This field is deprecated as of MLflow 1.0, and will be removed in a future
   * MLflow release. Use 'mlflow.user' tag instead.
   */
  userId?: string | undefined;
  /** The name of the run. */
  runName?: string | undefined;
  /** Unix timestamp in milliseconds of when the run started. */
  startTime?: bigint | undefined;
  /** Additional metadata for run. */
  tags?: RunTag[] | undefined;
}

export interface CreateRunResponse {
  /** The newly created run. */
  run?: Run | undefined;
}

/**
 * Dataset. Represents a reference to data used for training, testing, or evaluation during
 * the model development process.
 */
export interface Dataset {
  /** The name of the dataset. E.g. “my.uc.table@2” “nyc-taxi-dataset”, “fantastic-elk-3” */
  name?: string | undefined;
  /** Dataset digest, e.g. an md5 hash of the dataset that uniquely identifies it within datasets of the same name. */
  digest?: string | undefined;
  /** The type of the dataset source, e.g. ‘databricks-uc-table’, ‘DBFS’, ‘S3’, ... */
  sourceType?: string | undefined;
  /**
   * Source information for the dataset. Note that the source may not exactly reproduce the
   * dataset if it was transformed / modified before use with MLflow.
   */
  source?: string | undefined;
  /**
   * The schema of the dataset. E.g., MLflow ColSpec JSON for a dataframe, MLflow TensorSpec JSON
   * for an ndarray, or another schema format.
   */
  schema?: string | undefined;
  /**
   * The profile of the dataset. Summary statistics for the dataset, such as the number of rows
   * in a table, the mean / std / mode of each column in a table, or the number of elements
   * in an array.
   */
  profile?: string | undefined;
}

/** DatasetInput. Represents a dataset and input tags. */
export interface DatasetInput {
  /** A list of tags for the dataset input, e.g. a “context” tag with value “training” */
  tags?: InputTag[] | undefined;
  /** The dataset being used as a Run input. */
  dataset?: Dataset | undefined;
}

export interface DeleteExperimentRequest {
  /** ID of the associated experiment. */
  experimentId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteExperimentResponse {}

/** Request for DeleteIssue. */
export interface DeleteIssueRequest {
  /**
   * The Issue to delete, as `experiments/{experiment}/issues/{issue}`, where
   * `{experiment}` is the experiment ID and `{issue}` is the Issue ID: `iss-`
   * followed by 32 lowercase hex digits. For example,
   * `experiments/1234567890/issues/iss-0123456789abcdef0123456789abcdef`.
   */
  name?: string | undefined;
  /**
   * The SQL warehouse that searches and deletes the Issue's assessments.
   * Required when the experiment's traces are stored in Unity Catalog.
   */
  sqlWarehouseId?: string | undefined;
  /**
   * Whether to also delete the assessments that reference the Issue on the
   * experiment's Unity Catalog traces. Defaults to false.
   */
  force?: boolean | undefined;
}

export interface DeleteLoggedModelRequest {
  /** The ID of the logged model to delete. */
  modelId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteLoggedModelResponse {}

export interface DeleteLoggedModelTagRequest {
  /** The ID of the logged model to delete the tag from. */
  modelId?: string | undefined;
  /** The tag key. */
  tagKey?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteLoggedModelTagResponse {}

export interface DeleteRunRequest {
  /** ID of the run to delete. */
  runId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteRunResponse {}

export interface DeleteRunsRequest {
  /** The ID of the experiment containing the runs to delete. */
  experimentId?: string | undefined;
  /**
   * The maximum creation timestamp in milliseconds since the UNIX epoch for deleting runs. Only runs created prior to
   * or at this timestamp are deleted.
   */
  maxTimestampMillis?: bigint | undefined;
  /**
   * An optional positive integer indicating the maximum number of runs to delete. The maximum allowed value for
   * max_runs is 10000.
   */
  maxRuns?: number | undefined;
}

export interface DeleteRunsResponse {
  /** The number of runs deleted. */
  runsDeleted?: number | undefined;
}

export interface DeleteTagRequest {
  /** ID of the run that the tag was logged under. Must be provided. */
  runId?: string | undefined;
  /** Name of the tag. Maximum size is 255 bytes. Must be provided. */
  key?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteTagResponse {}

/** A request to start an issue detection run over an experiment's traces. */
export interface DetectIssuesRequest {
  /**
   * The experiment whose traces the run analyzes, as
   * `experiments/{experiment}`, where `{experiment}` is the experiment ID. For
   * example, `experiments/1234567890`.
   */
  parent?: string | undefined;
  /**
   * Restricts the run to traces that match this filter, written in MLflow's
   * trace search syntax: conditions joined with AND, on fields such as
   * trace.status, trace.name, trace.timestamp_ms, trace.execution_time_ms,
   * tags.<key> and metadata.<key>. For example:
   * `trace.timestamp_ms > 1711089570679 AND tags.env = 'prod'`. DetectIssues
   * doesn't parse the filter, so a filter that MLflow rejects fails the run.
   * The filter can be at most 2048 UTF-8 bytes, with no control characters.
   *
   * The run has no default time window. When the filter has no bounds on
   * trace.timestamp_ms, or is unset, the run's agent chooses which matching
   * traces to analyze. It starts with a broad search of the most recent
   * traces, and adds targeted searches, such as for traces with errors, slow
   * traces and particular trace names. Each search returns at most 100 traces.
   * That limit applies to each search rather than to the run, and the run
   * doesn't promise to cover every matching trace: it analyzes the traces its
   * searches return, without sampling them at random.
   */
  filterString?: string | undefined;
  /**
   * The SQL warehouse the run reads the experiment's traces through. If set,
   * every trace read uses this warehouse; when unset, the run uses the compute
   * the experiment's traces page would choose for the caller.
   */
  sqlWarehouseId?: string | undefined;
  /**
   * A token the caller generates to make the request safe to retry. Generate a
   * new token, such as a random UUID, for each run to start, and send the same
   * token when retrying that request. A request with the same token as
   * the caller's earlier request in the experiment returns the run that request
   * started, instead of starting another. Requests with different tokens, or
   * without one, each start a run. The token can be any string of at most 64
   * characters, with no control characters. For example,
   * `6b2d1c7e-4f3a-4e8b-9a1d-2c5e7f9b0a13`.
   */
  idempotencyToken?: string | undefined;
  /**
   * Restricts the run to exactly these traces, such as the traces a user
   * selected. When set, the run's agent reads only these traces, and the
   * request can't also set `filter_string`. Each ID is a Unity Catalog trace
   * ID: 32 lowercase hex digits, with no `tr-` prefix. The list can hold at
   * most 100 distinct IDs. For example, `5b8aedc3e2a4f1b09c7d6e5f4a3b2c1d`.
   */
  traceIds?: string[] | undefined;
}

/**
 * The issue detection run that the request started, or that an earlier
 * request with the same `idempotency_token` started.
 */
export interface DetectIssuesResponse {
  /** The run DetectIssues started. */
  issueDetectionRun?: IssueDetectionRun | undefined;
}

/** An experiment and its metadata. */
export interface Experiment {
  /** Unique identifier for the experiment. */
  experimentId?: string | undefined;
  /**
   * Name of the experiment. A workspace experiment is named by its absolute path in the
   * workspace; a notebook experiment has the path of its notebook.
   */
  name?: string | undefined;
  /**
   * URI of the location where the artifacts of the experiment's runs are stored. Experiments
   * created without an explicit location use MLflow-managed storage under
   * `dbfs:/databricks/mlflow-tracking/<experiment_id>`.
   */
  artifactLocation?: string | undefined;
  /**
   * Current life cycle stage of the experiment: `active` or `deleted`. Deleted experiments are
   * excluded from list and search results unless `view_type` requests them, and can be restored
   * until they are permanently deleted.
   */
  lifecycleStage?: string | undefined;
  /** Time when the experiment metadata was last updated, as a Unix timestamp in milliseconds. */
  lastUpdateTime?: bigint | undefined;
  /** Time when the experiment was created, as a Unix timestamp in milliseconds. */
  creationTime?: bigint | undefined;
  /**
   * Tags set on the experiment, as key-value pairs, including system tags such as
   * `mlflow.ownerId` that MLflow maintains.
   */
  tags?: ExperimentTag[] | undefined;
  /**
   * The location where the experiment's traces are stored. Unset when traces
   * are stored in the default MLflow backend. This field cannot be updated
   * after the experiment is created.
   */
  traceLocation?: ExperimentTraceLocation | undefined;
}

/** A tag for an experiment. */
export interface ExperimentTag {
  /** The tag key. Keys are at most 255 characters long. */
  key?: string | undefined;
  /** The tag value. Values are at most 65535 characters long. */
  value?: string | undefined;
}

/** The storage location for an experiment's traces. */
export interface ExperimentTraceLocation {
  location?:
    | {
        $case: 'ucTraceLocation';
        /**
         * A Unity Catalog schema where the experiment's traces are stored as
         * Delta tables.
         */
        ucTraceLocation: UcTraceLocation;
      }
    | undefined;
}

/** Metadata of a single artifact file or directory. */
export interface FileInfo {
  /** The path relative to the root artifact directory run. */
  path?: string | undefined;
  /** Whether the path is a directory. */
  isDir?: boolean | undefined;
  /** The size in bytes of the file. Unset for directories. */
  fileSize?: bigint | undefined;
}

export interface FinalizeLoggedModelRequest {
  /** The ID of the logged model to finalize. */
  modelId?: string | undefined;
  /**
   * Whether or not the model is ready for use. ``"LOGGED_MODEL_UPLOAD_FAILED"`` indicates that something went wrong
   * when logging the model weights / agent code.
   */
  status?: LoggedModelStatus | undefined;
}

export interface FinalizeLoggedModelResponse {
  /** The updated logged model. */
  model?: LoggedModel | undefined;
}

export interface GetExperimentByNameRequest {
  /** Name of the associated experiment. */
  experimentName?: string | undefined;
}

export interface GetExperimentByNameResponse {
  /** Experiment details. */
  experiment?: Experiment | undefined;
}

export interface GetExperimentRequest {
  /** ID of the associated experiment. */
  experimentId?: string | undefined;
}

export interface GetExperimentResponse {
  /** Experiment details. */
  experiment?: Experiment | undefined;
  /**
   * A collection of active runs in the experiment. Note: this may not contain
   * all of the experiment's active runs.
   *
   * This field is deprecated. Please use the "Search Runs" API to fetch
   * runs within an experiment.
   */
  runs?: RunInfo[] | undefined;
}

/** A request for one of an experiment's issue detection runs. */
export interface GetIssueDetectionRunRequest {
  /**
   * The run to get, as
   * `experiments/{experiment}/issue-detection-runs/{job_run_id}`, where
   * `{experiment}` is the experiment ID and `{job_run_id}` is the run's Jobs
   * run ID. For example,
   * `experiments/1234567890/issue-detection-runs/987654321`.
   */
  name?: string | undefined;
}

/** Request for GetIssue. */
export interface GetIssueRequest {
  /**
   * The Issue to get, as `experiments/{experiment}/issues/{issue}`, where
   * `{experiment}` is the experiment ID and `{issue}` is the Issue ID: `iss-`
   * followed by 32 lowercase hex digits. For example,
   * `experiments/1234567890/issues/iss-0123456789abcdef0123456789abcdef`.
   */
  name?: string | undefined;
}

export interface GetLoggedModelRequest {
  /** The ID of the logged model to retrieve. */
  modelId?: string | undefined;
}

export interface GetLoggedModelResponse {
  /** The retrieved logged model. */
  model?: LoggedModel | undefined;
}

export interface GetMetricHistoryResponse {
  /**
   * All logged values for this metric if `max_results` is not specified in the request or if the total count of
   * metrics returned is less than the service level pagination threshold. Otherwise, this is one page of results.
   */
  metrics?: Metric[] | undefined;
  /**
   * A token that can be used to issue a query for the next page of metric history values. A missing token indicates
   * that no additional metrics are available to fetch.
   */
  nextPageToken?: string | undefined;
}

export interface GetRunRequest {
  /** ID of the run to fetch. Must be provided. */
  runId?: string | undefined;
  /**
   * [Deprecated, use `run_id` instead] ID of the run to fetch. This field will
   * be removed in a future MLflow version.
   */
  runUuid?: string | undefined;
}

export interface GetRunResponse {
  /** Run metadata (name, start time, etc) and data (metrics, params, and tags). */
  run?: Run | undefined;
}

/** Tag for a dataset input. */
export interface InputTag {
  /** The tag key. */
  key?: string | undefined;
  /** The tag value. */
  value?: string | undefined;
}

/** A quality or operational problem found in an experiment's traces. */
export interface Issue {
  /**
   * The Issue's resource name, as `experiments/{experiment}/issues/{issue}`,
   * where `{experiment}` is the experiment ID and `{issue}` is the Issue ID:
   * `iss-` followed by 32 lowercase hex digits. For example,
   * `experiments/1234567890/issues/iss-0123456789abcdef0123456789abcdef`.
   */
  name?: string | undefined;
  /**
   * The last segment of `name`. Issue assessments on traces reference the Issue
   * by this ID.
   */
  issueId?: string | undefined;
  /** Non-empty, at most 250 UTF-8 bytes. */
  title?: string | undefined;
  /** Markdown, at most 32 KiB. */
  description?: string | undefined;
  /** Defaults to PENDING on create, and can't be cleared. */
  status?: IssueStatus | undefined;
  /** Cannot be cleared: an Issue without a severity would match no severity filter. */
  severity?: IssueSeverity | undefined;
  /**
   * At most 10 values of at most 64 UTF-8 bytes each, unique case-insensitively.
   * Leading and trailing whitespace is trimmed.
   */
  categories?: string[] | undefined;
  /**
   * Caller-owned; the server never writes system values here. At most 10
   * entries. Keys match ^[A-Za-z0-9_.:/-]+$ and are at most 128 UTF-8 bytes;
   * values are at most 256 UTF-8 bytes.
   */
  tags?: Record<string, string> | undefined;
  /**
   * The request time of the latest trace the Issue affects. Required, and can't
   * be cleared, unless source_type is MANUAL. A MANUAL Issue without one returns
   * its create_time.
   */
  lastSeenTime?: Temporal.Instant | undefined;
  /** Set once at create. Defaults to MANUAL. */
  sourceType?: IssueSourceType | undefined;
  /**
   * Set once at create. For ADHOC_RUN and SCHEDULED_RUN, the ID of the issue
   * detection run in the same experiment that created the Issue. Absent for
   * MANUAL.
   */
  sourceId?: string | undefined;
  /**
   * The email of the user whose request created the Issue. source_type tells
   * whether issue detection created it.
   */
  createdBy?: string | undefined;
  /** When the Issue was created. */
  createTime?: Temporal.Instant | undefined;
  /** The email of the user whose request last updated the Issue. */
  lastUpdatedBy?: string | undefined;
  /** When the Issue was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /**
   * Additional details about the Issue, such as how issue detection observed it.
   * Not a stable contract: keys and values can change without notice, so clients
   * must tolerate unknown and missing keys. At most 20 entries, with keys of at
   * most 64 UTF-8 bytes. Values are at most 256 UTF-8 bytes, except
   * recent_affected_trace_ids (4 KiB) and suggested_fix (16 KiB).
   */
  metadata?: Record<string, string> | undefined;
}

/** An issue detection run, which a Genie Code agent carries out as a Jobs run. */
export interface IssueDetectionRun {
  /**
   * The run's resource name, as
   * `experiments/{experiment}/issue-detection-runs/{job_run_id}`, where
   * `{experiment}` is the experiment ID and `{job_run_id}` is the run's Jobs
   * run ID. For example,
   * `experiments/1234567890/issue-detection-runs/987654321`.
   */
  name?: string | undefined;
  /**
   * The run's Jobs run ID. The Issues the run files have source_type ADHOC_RUN
   * and source_id `jobs:<job_run_id>`.
   */
  jobRunId?: string | undefined;
  /** The run's current state. */
  state?: IssueDetectionRunState | undefined;
  /**
   * The time the run started, which can be before its agent begins analyzing
   * traces.
   */
  startTime?: Temporal.Instant | undefined;
  /**
   * The time the run ended. It is set once the run is SUCCEEDED, FAILED or
   * CANCELED.
   */
  endTime?: Temporal.Instant | undefined;
  /** The reason the run FAILED. It is unset otherwise. */
  errorMessage?: string | undefined;
}

/** One predicate over Issue.tags. */
export interface IssueTagFilter {
  /** Matched exactly. */
  key?: string | undefined;
  /** Matched exactly, and ORed together. Empty matches any Issue carrying the key. */
  values?: string[] | undefined;
}

export interface ListArtifactsRequest {
  /** ID of the run whose artifacts to list. Must be provided. */
  runId?: string | undefined;
  /**
   * [Deprecated, use `run_id` instead] ID of the run whose artifacts to list. This field will
   * be removed in a future MLflow version.
   */
  runUuid?: string | undefined;
  /** Filter artifacts matching this path (a relative path from the root artifact directory). */
  path?: string | undefined;
  /**
   * The token indicating the page of artifact results to fetch. `page_token` is not supported when listing artifacts in UC
   * Volumes. A maximum of 1000 artifacts will be retrieved for UC Volumes. Please call
   * `/api/2.0/fs/directories{directory_path}` for listing artifacts in UC Volumes, which supports pagination. See [List
   * directory contents | Files API](/api/workspace/files/listdirectorycontents).
   */
  pageToken?: string | undefined;
}

export interface ListArtifactsResponse {
  /** The root artifact directory for the run. */
  rootUri?: string | undefined;
  /** The file location and metadata for artifacts. */
  files?: FileInfo[] | undefined;
  /** The token that can be used to retrieve the next page of artifact results. */
  nextPageToken?: string | undefined;
}

export interface ListExperimentsRequest {
  /**
   * Qualifier for type of experiments to be returned.
   * If unspecified, return only active experiments.
   */
  viewType?: ViewType | undefined;
  /**
   * Maximum number of experiments desired.
   * If `max_results` is unspecified, return all experiments.
   * If `max_results` is too large, it'll be automatically capped at 1000.
   * Callers of this endpoint are encouraged to pass max_results explicitly and leverage
   * page_token to iterate through experiments.
   */
  maxResults?: bigint | undefined;
  /** Page token returned as `next_page_token` by a previous call. Omit it to fetch the first page. */
  pageToken?: string | undefined;
}

export interface ListExperimentsResponse {
  /** Paginated Experiments beginning with the first item on the requested page. */
  experiments?: Experiment[] | undefined;
  /**
   * Token that can be used to retrieve the next page of experiments.
   * Empty token means no more experiment is available for retrieval.
   */
  nextPageToken?: string | undefined;
}

export interface ListMetricHistoryRequest {
  /** ID of the run from which to fetch metric values. Must be provided. */
  runId?: string | undefined;
  /**
   * [Deprecated, use `run_id` instead] ID of the run from which to fetch metric values. This field
   * will be removed in a future MLflow version.
   */
  runUuid?: string | undefined;
  /** Name of the metric. */
  metricKey?: string | undefined;
  /** Token indicating the page of metric histories to fetch. */
  pageToken?: string | undefined;
  /**
   * Maximum number of Metric records to return per paginated request. Default is set to 25,000. If set higher than
   * 25,000, a request Exception will be raised.
   */
  maxResults?: number | undefined;
}

export interface LogBatchRequest {
  /** ID of the run to log under */
  runId?: string | undefined;
  /**
   * Metrics to log. A single request can contain up to 1000 metrics, and up to 1000
   * metrics, params, and tags in total.
   */
  metrics?: Metric[] | undefined;
  /**
   * Params to log. A single request can contain up to 100 params, and up to 1000
   * metrics, params, and tags in total.
   */
  params?: Param[] | undefined;
  /**
   * Tags to log. A single request can contain up to 100 tags, and up to 1000
   * metrics, params, and tags in total.
   */
  tags?: RunTag[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface LogBatchResponse {}

export interface LogInputsRequest {
  /** ID of the run to log under */
  runId?: string | undefined;
  /** Dataset inputs */
  datasets?: DatasetInput[] | undefined;
  /** Model inputs */
  models?: ModelInput[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface LogInputsResponse {}

export interface LogLoggedModelParamsRequest {
  /** The ID of the logged model to log params for. */
  modelId?: string | undefined;
  /** Parameters to attach to the model. */
  params?: LoggedModelParameter[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface LogLoggedModelParamsResponse {}

export interface LogMetricRequest {
  /** ID of the run under which to log the metric. Must be provided. */
  runId?: string | undefined;
  /**
   * [Deprecated, use `run_id` instead] ID of the run under which to log the metric. This field will
   * be removed in a future MLflow version.
   */
  runUuid?: string | undefined;
  /** Name of the metric. */
  key?: string | undefined;
  /** Double value of the metric being logged. */
  value?: number | undefined;
  /** Unix timestamp in milliseconds at the time metric was logged. */
  timestamp?: bigint | undefined;
  /** Step at which to log the metric */
  step?: bigint | undefined;
  /** ID of the logged model associated with the metric, if applicable */
  modelId?: string | undefined;
  /**
   * The name of the dataset associated with the metric.
   * E.g. “my.uc.table@2” “nyc-taxi-dataset”, “fantastic-elk-3”
   */
  datasetName?: string | undefined;
  /**
   * Dataset digest of the dataset associated with the metric,
   * e.g. an md5 hash of the dataset that uniquely identifies it
   * within datasets of the same name.
   */
  datasetDigest?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface LogMetricResponse {}

export interface LogModelRequest {
  /** ID of the run to log under */
  runId?: string | undefined;
  /** MLmodel file in json format. */
  modelJson?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface LogModelResponse {}

export interface LogOutputsRequest {
  /** The ID of the Run from which to log outputs. */
  runId?: string | undefined;
  /** The model outputs from the Run. */
  models?: ModelOutput[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface LogOutputsResponse {}

export interface LogParamRequest {
  /** ID of the run under which to log the param. Must be provided. */
  runId?: string | undefined;
  /**
   * [Deprecated, use `run_id` instead] ID of the run under which to log the param. This field will
   * be removed in a future MLflow version.
   */
  runUuid?: string | undefined;
  /** Name of the param. Maximum size is 255 bytes. */
  key?: string | undefined;
  /** String value of the param being logged. Maximum size is 500 bytes. */
  value?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface LogParamResponse {}

/**
 * A logged model message includes logged model attributes,
 * tags, params, and linked run metrics.
 */
export interface LoggedModel {
  /** The logged model attributes such as model ID, status, tags, etc. */
  info?: LoggedModelInfo | undefined;
  /** The params and metrics attached to the logged model. */
  data?: LoggedModelData | undefined;
}

/** A LoggedModelData message includes logged model params and linked metrics. */
export interface LoggedModelData {
  /** Immutable string key-value pairs of the model. */
  params?: LoggedModelParameter[] | undefined;
  /** Performance metrics linked to the model. */
  metrics?: Metric[] | undefined;
}

/** A LoggedModelInfo includes logged model attributes and tags. */
export interface LoggedModelInfo {
  /** The unique identifier for the logged model. */
  modelId?: string | undefined;
  /** The ID of the experiment that owns the model. */
  experimentId?: string | undefined;
  /** The name of the model. */
  name?: string | undefined;
  /** The timestamp when the model was created in milliseconds since the UNIX epoch. */
  creationTimestampMs?: bigint | undefined;
  /** The timestamp when the model was last updated in milliseconds since the UNIX epoch. */
  lastUpdatedTimestampMs?: bigint | undefined;
  /** The URI of the directory where model artifacts are stored. */
  artifactUri?: string | undefined;
  /** The status of whether or not the model is ready for use. */
  status?: LoggedModelStatus | undefined;
  /** The ID of the user or principal that created the model. */
  creatorId?: bigint | undefined;
  /** The type of model, such as ``"Agent"``, ``"Classifier"``, ``"LLM"``. */
  modelType?: string | undefined;
  /** The ID of the run that created the model. */
  sourceRunId?: string | undefined;
  /** Details on the current model status. */
  statusMessage?: string | undefined;
  /** Mutable string key-value pairs set on the model. */
  tags?: LoggedModelTag[] | undefined;
}

/** Parameter associated with a LoggedModel. */
export interface LoggedModelParameter {
  /** The key identifying this param. */
  key?: string | undefined;
  /** The value of this param. */
  value?: string | undefined;
}

/** Tag for a LoggedModel. */
export interface LoggedModelTag {
  /** The tag key. */
  key?: string | undefined;
  /** The tag value. */
  value?: string | undefined;
}

/** Metric associated with a run, represented as a key-value pair. */
export interface Metric {
  /** The key identifying the metric. */
  key?: string | undefined;
  /** The value of the metric. */
  value?: number | undefined;
  /** Time at which the metric was recorded, as a Unix timestamp in milliseconds. */
  timestamp?: bigint | undefined;
  /** The step at which the metric was logged. */
  step?: bigint | undefined;
  /**
   * The name of the dataset associated with the metric.
   * E.g. “my.uc.table@2” “nyc-taxi-dataset”, “fantastic-elk-3”
   */
  datasetName?: string | undefined;
  /**
   * The dataset digest of the dataset associated with the metric,
   * e.g. an md5 hash of the dataset that uniquely identifies it
   * within datasets of the same name.
   */
  datasetDigest?: string | undefined;
  /**
   * The ID of the logged model or registered model version associated with
   * the metric, if applicable.
   */
  modelId?: string | undefined;
  /** The ID of the run containing the metric. */
  runId?: string | undefined;
}

/** Represents a LoggedModel or Registered Model Version input to a Run. */
export interface ModelInput {
  /** The unique identifier of the model. */
  modelId?: string | undefined;
}

/** Represents a LoggedModel output of a Run. */
export interface ModelOutput {
  /** The unique identifier of the model. */
  modelId?: string | undefined;
  /** The step at which the model was produced. */
  step?: bigint | undefined;
}

/** Param associated with a run. */
export interface Param {
  /** Key identifying this param. */
  key?: string | undefined;
  /** Value associated with this param. */
  value?: string | undefined;
}

export interface RestoreExperimentRequest {
  /** ID of the associated experiment. */
  experimentId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RestoreExperimentResponse {}

export interface RestoreRunRequest {
  /** ID of the run to restore. */
  runId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RestoreRunResponse {}

export interface RestoreRunsRequest {
  /** The ID of the experiment containing the runs to restore. */
  experimentId?: string | undefined;
  /**
   * The minimum deletion timestamp in milliseconds since the UNIX epoch for restoring runs. Only runs deleted no
   * earlier than this timestamp are restored.
   */
  minTimestampMillis?: bigint | undefined;
  /**
   * An optional positive integer indicating the maximum number of runs to restore. The maximum allowed value for
   * max_runs is 10000.
   */
  maxRuns?: number | undefined;
}

export interface RestoreRunsResponse {
  /** The number of runs restored. */
  runsRestored?: number | undefined;
}

/** A single run. */
export interface Run {
  /** Run metadata. */
  info?: RunInfo | undefined;
  /** Run data. */
  data?: RunData | undefined;
  /** Run inputs. */
  inputs?: RunInputs | undefined;
}

/** Run data (metrics, params, and tags). */
export interface RunData {
  /** Run metrics. */
  metrics?: Metric[] | undefined;
  /** Run parameters. */
  params?: Param[] | undefined;
  /** Additional metadata key-value pairs. */
  tags?: RunTag[] | undefined;
}

/** Metadata of a single run. */
export interface RunInfo {
  /** Unique identifier for the run. */
  runId?: string | undefined;
  /**
   * [Deprecated, use run_id instead] Unique identifier for the run. This field will
   * be removed in a future MLflow version.
   */
  runUuid?: string | undefined;
  /** ID of the experiment that the run belongs to. */
  experimentId?: string | undefined;
  /** The name of the run. */
  runName?: string | undefined;
  /**
   * User who initiated the run.
   * This field is deprecated as of MLflow 1.0, and will be removed in a future
   * MLflow release. Use 'mlflow.user' tag instead.
   */
  userId?: string | undefined;
  /** Current status of the run. */
  status?: RunStatus | undefined;
  /** Unix timestamp of when the run started in milliseconds. */
  startTime?: bigint | undefined;
  /** Unix timestamp of when the run ended in milliseconds. */
  endTime?: bigint | undefined;
  /**
   * URI of the directory where the run's artifacts are stored. MLflow sets it when the run is
   * created, as the `artifact_location` of the run's experiment followed by `/<run_id>/artifacts`.
   */
  artifactUri?: string | undefined;
  /** Current life cycle stage of the run: `active` or `deleted`. */
  lifecycleStage?: string | undefined;
}

/** Run inputs. */
export interface RunInputs {
  /** Datasets used as inputs to the run. */
  datasetInputs?: DatasetInput[] | undefined;
  /** Model inputs to the Run. */
  modelInputs?: ModelInput[] | undefined;
}

/** Tag for a run. */
export interface RunTag {
  /** The tag key. */
  key?: string | undefined;
  /** The tag value. */
  value?: string | undefined;
}

export interface SearchExperimentsRequest {
  /**
   * Maximum number of experiments to return per page. Larger values are capped by the server, so
   * use `page_token` to retrieve further pages.
   */
  maxResults?: bigint | undefined;
  /** Page token returned as `next_page_token` by a previous call. Omit it to fetch the first page. */
  pageToken?: string | undefined;
  /**
   * Filter condition on the experiment name and tags. The `name` attribute and `tags.<key>`
   * support the operators `=`, `!=`, `LIKE` and `ILIKE` (case-insensitive `LIKE`), string values
   * are wrapped in single quotes, and several conditions can be combined with `AND`. No wildcard
   * is added automatically, so include `%` in a `LIKE` pattern where you need one.
   */
  filter?: string | undefined;
  /**
   * Columns to order the results by, each given as `name`, `basename` (the last segment of the
   * name), `experiment_id`, `creation_time` or `last_update_time` with an optional `ASC` or `DESC`
   * suffix, where `ASC` is the default. If omitted, results are ordered by last update time with
   * the most recently updated experiment first. Tiebreaks are done by experiment id DESC.
   */
  orderBy?: string[] | undefined;
  /**
   * Qualifier for type of experiments to be returned.
   * If unspecified, return only active experiments.
   */
  viewType?: ViewType | undefined;
}

export interface SearchExperimentsResponse {
  /** Experiments that match the search criteria */
  experiments?: Experiment[] | undefined;
  /**
   * Token that can be used to retrieve the next page of experiments.
   * An empty token means that no more experiments are available for retrieval.
   */
  nextPageToken?: string | undefined;
}

/** Request for SearchIssues. */
export interface SearchIssuesRequest {
  /**
   * The experiment to search, as `experiments/{experiment}`, where
   * `{experiment}` is the experiment ID. For example, `experiments/1234567890`.
   */
  parent?: string | undefined;
  /** Case-insensitive substring match on title. */
  query?: string | undefined;
  /**
   * Matches Issues with any of these statuses. Different filters AND together,
   * and an empty filter matches every Issue.
   */
  statuses?: IssueStatus[] | undefined;
  /** Matches Issues with any of these severities. */
  severities?: IssueSeverity[] | undefined;
  /** Matches Issues with any of these categories, case-insensitively. */
  categories?: string[] | undefined;
  /**
   * Matches Issues that satisfy every filter. At most 10 filters of 20 values
   * each.
   */
  tagFilters?: IssueTagFilter[] | undefined;
  /** Defaults to SEVERITY. */
  sortKey?: IssueSortKey | undefined;
  /** Defaults to DESCENDING. */
  sortOrder?: SortOrder | undefined;
  /** Defaults to 20; values above 100 are clamped. */
  pageSize?: number | undefined;
  /**
   * Expires after 15 minutes. Every other argument except `view` must match the
   * request that returned the token.
   */
  pageToken?: string | undefined;
  /** Defaults to BASIC. */
  view?: IssueView | undefined;
}

/** One page of SearchIssues results. */
export interface SearchIssuesResponse {
  /** The page's Issues, in the requested order. */
  issues?: Issue[] | undefined;
  /** Absent on the last page. */
  nextPageToken?: string | undefined;
  /** Exact number of matching Issues. */
  totalSize?: number | undefined;
}

export interface SearchLoggedModelsRequest {
  /** The IDs of the experiments in which to search for logged models. */
  experimentIds?: string[] | undefined;
  /**
   * A filter expression over logged model info and data that allows returning a subset of
   * logged models. The syntax is a subset of SQL that supports AND'ing together binary operations.
   *
   * Example: ``params.alpha < 0.3 AND metrics.accuracy > 0.9``.
   */
  filter?: string | undefined;
  /**
   * List of datasets on which to apply the metrics filter clauses.
   * For example, a filter with `metrics.accuracy > 0.9` and dataset info with name "test_dataset"
   * means we will return all logged models with accuracy > 0.9 on the test_dataset.
   * Metric values from ANY dataset matching the criteria are considered.
   * If no datasets are specified, then metrics across all datasets are considered in the filter.
   */
  datasets?: SearchLoggedModelsRequest_Dataset[] | undefined;
  /** The maximum number of Logged Models to return. The maximum limit is 50. */
  maxResults?: number | undefined;
  /** The list of columns for ordering the results, with additional fields for sorting criteria. */
  orderBy?: SearchLoggedModelsRequest_OrderBy[] | undefined;
  /** The token indicating the page of logged models to fetch. */
  pageToken?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SearchLoggedModelsRequest_Dataset {
  /** The name of the dataset. */
  datasetName?: string | undefined;
  /** The digest of the dataset. */
  datasetDigest?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SearchLoggedModelsRequest_OrderBy {
  /** The name of the field to order by, e.g. "metrics.accuracy". */
  fieldName?: string | undefined;
  /** Whether the search results order is ascending or not. */
  ascending?: boolean | undefined;
  /**
   * If ``field_name`` refers to a metric, this field specifies the name of the dataset
   * associated with the metric. Only metrics associated with the specified dataset name will be
   * considered for ordering. This field may only be set if ``field_name`` refers to a metric.
   */
  datasetName?: string | undefined;
  /**
   * If ``field_name`` refers to a metric, this field specifies the digest of the dataset
   * associated with the metric. Only metrics associated with the specified dataset name
   * and digest will be considered for ordering. This field may only be set if ``dataset_name``
   * is also set.
   */
  datasetDigest?: string | undefined;
}

export interface SearchLoggedModelsResponse {
  /** Logged models that match the search criteria. */
  models?: LoggedModel[] | undefined;
  /** The token that can be used to retrieve the next page of logged models. */
  nextPageToken?: string | undefined;
}

export interface SearchRunsRequest {
  /** List of experiment IDs to search over. */
  experimentIds?: string[] | undefined;
  /**
   * A filter expression over params, metrics, and tags, that allows returning a subset of
   * runs. The syntax is a subset of SQL that supports ANDing together binary operations
   * between a param, metric, or tag and a constant.
   *
   * Example: `metrics.rmse < 1 and params.model_class = 'LogisticRegression'`
   *
   * You can select columns with special characters (hyphen, space, period, etc.) by using double quotes:
   * `metrics."model class" = 'LinearRegression' and tags."user-name" = 'Tomas'`
   *
   * Supported operators are `=`, `!=`, `>`, `>=`, `<`, and `<=`.
   */
  filter?: string | undefined;
  /**
   * Whether to display only active, only deleted, or all runs.
   * Defaults to only active runs.
   */
  runViewType?: ViewType | undefined;
  /** Maximum number of runs desired. Max threshold is 50000 */
  maxResults?: number | undefined;
  /**
   * List of columns to be ordered by, including attributes, params, metrics, and tags with an
   * optional `"DESC"` or `"ASC"` annotation, where `"ASC"` is the default.
   * Example: `["params.input DESC", "metrics.alpha ASC", "metrics.rmse"]`.
   * Tiebreaks are done by start_time `DESC` followed by `run_id` for runs with the same start time
   * (and this is the default ordering criterion if order_by is not provided).
   */
  orderBy?: string[] | undefined;
  /** Token for the current page of runs. */
  pageToken?: string | undefined;
}

export interface SearchRunsResponse {
  /** Runs that match the search criteria. */
  runs?: Run[] | undefined;
  /** Token for the next page of runs. */
  nextPageToken?: string | undefined;
}

export interface SetExperimentTagRequest {
  /** ID of the experiment under which to log the tag. Must be provided. */
  experimentId?: string | undefined;
  /**
   * Key of the tag. Keys are at most 255 characters long. Setting a key that already exists
   * replaces its value. System tags such as `mlflow.ownerId`, `mlflow.ownerEmail` and
   * `mlflow.experimentType` cannot be set.
   */
  key?: string | undefined;
  /** Value of the tag. Values are at most 65535 characters long. */
  value?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface SetExperimentTagResponse {}

export interface SetLoggedModelTagsRequest {
  /** The ID of the logged model to set the tags on. */
  modelId?: string | undefined;
  /** The tags to set on the logged model. */
  tags?: LoggedModelTag[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface SetLoggedModelTagsResponse {}

export interface SetTagRequest {
  /** ID of the run under which to log the tag. Must be provided. */
  runId?: string | undefined;
  /**
   * [Deprecated, use `run_id` instead] ID of the run under which to log the tag. This field will
   * be removed in a future MLflow version.
   */
  runUuid?: string | undefined;
  /** Name of the tag. Keys up to 250 bytes in size are supported. */
  key?: string | undefined;
  /** String value of the tag being logged. Values up to 64KB in size are supported. */
  value?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface SetTagResponse {}

/**
 * A Unity Catalog trace storage location. Traces are stored as Delta tables
 * in the specified catalog and schema.
 */
export interface UcTraceLocation {
  /** The name of the Unity Catalog catalog. */
  catalog?: string | undefined;
  /** The name of the Unity Catalog schema within `catalog`. */
  schema?: string | undefined;
  /**
   * The prefix for the trace tables, which are named
   * `{catalog}.{schema}.{table_prefix}_otel_*`. May only contain letters,
   * digits, and underscores, and may be at most 238 characters. When unset, a
   * server-generated prefix derived from the experiment ID is used and this
   * field stays empty on read; the resolved value is always available in
   * `effective_table_prefix`.
   */
  tablePrefix?: string | undefined;
  /**
   * The trace-table prefix actually in effect: `table_prefix` if it was set on
   * creation, otherwise the server-generated default.
   */
  effectiveTablePrefix?: string | undefined;
}

export interface UpdateExperimentRequest {
  /** ID of the associated experiment. */
  experimentId?: string | undefined;
  /**
   * New name for the experiment, as an absolute path in the workspace. The new name must be
   * unique.
   */
  newName?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UpdateExperimentResponse {}

/** Request for UpdateIssue. */
export interface UpdateIssueRequest {
  /** `issue.name` identifies the target. */
  issue?: Issue | undefined;
  /**
   * Accepts title, description, status, severity, categories, tags,
   * last_seen_time, and metadata.<key>. A path with an empty value clears the
   * field, except that title, status, and severity can't be cleared, and
   * last_seen_time can be cleared only when source_type is MANUAL. categories
   * and tags are replaced whole. metadata is updated per key: a metadata.<key>
   * path sets that key from issue.metadata, or removes it when issue.metadata
   * lacks it, and leaves the other keys alone. A bare metadata path is rejected.
   */
  updateMask?: FieldMask<Issue> | undefined;
}

export interface UpdateRunRequest {
  /** ID of the run to update. Must be provided. */
  runId?: string | undefined;
  /**
   * [Deprecated, use `run_id` instead] ID of the run to update. This field will
   * be removed in a future MLflow version.
   */
  runUuid?: string | undefined;
  /** Updated status of the run. */
  status?: RunStatus | undefined;
  /** Unix timestamp in milliseconds of when the run ended. */
  endTime?: bigint | undefined;
  /** Updated name of the run. */
  runName?: string | undefined;
}

export interface UpdateRunResponse {
  /** Updated metadata of the run. */
  runInfo?: RunInfo | undefined;
}

export const unmarshalCancelIssueDetectionRunRequestSchema: z.ZodType<CancelIssueDetectionRunRequest> =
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

export const unmarshalCancelIssueDetectionRunResponseSchema: z.ZodType<CancelIssueDetectionRunResponse> =
  z
    .object({
      issue_detection_run: z
        .lazy(() => unmarshalIssueDetectionRunSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      issueDetectionRun: d.issue_detection_run,
    }));

export const unmarshalCreateExperimentRequestSchema: z.ZodType<CreateExperimentRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      artifact_location: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.lazy(() => unmarshalExperimentTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
      trace_location: z
        .lazy(() => unmarshalExperimentTraceLocationSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      artifactLocation: d.artifact_location,
      tags: d.tags,
      traceLocation: d.trace_location,
    }));

export const unmarshalCreateExperimentResponseSchema: z.ZodType<CreateExperimentResponse> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentId: d.experiment_id,
    }));

export const unmarshalCreateIssueRequestSchema: z.ZodType<CreateIssueRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      issue: z
        .lazy(() => unmarshalIssueSchema)
        .nullish()
        .transform(v => v ?? undefined),
      issue_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      issue: d.issue,
      issueId: d.issue_id,
    }));

export const unmarshalCreateLoggedModelRequestSchema: z.ZodType<CreateLoggedModelRequest> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      model_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source_run_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      params: z
        .array(z.lazy(() => unmarshalLoggedModelParameterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.lazy(() => unmarshalLoggedModelTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentId: d.experiment_id,
      name: d.name,
      modelType: d.model_type,
      sourceRunId: d.source_run_id,
      params: d.params,
      tags: d.tags,
    }));

export const unmarshalCreateLoggedModelResponseSchema: z.ZodType<CreateLoggedModelResponse> =
  z
    .object({
      model: z
        .lazy(() => unmarshalLoggedModelSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      model: d.model,
    }));

export const unmarshalCreateRunRequestSchema: z.ZodType<CreateRunRequest> = z
  .object({
    experiment_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    user_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    start_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalRunTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    experimentId: d.experiment_id,
    userId: d.user_id,
    runName: d.run_name,
    startTime: d.start_time,
    tags: d.tags,
  }));

export const unmarshalCreateRunResponseSchema: z.ZodType<CreateRunResponse> = z
  .object({
    run: z
      .lazy(() => unmarshalRunSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    run: d.run,
  }));

export const unmarshalDatasetSchema: z.ZodType<Dataset> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    digest: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    profile: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    digest: d.digest,
    sourceType: d.source_type,
    source: d.source,
    schema: d.schema,
    profile: d.profile,
  }));

export const unmarshalDatasetInputSchema: z.ZodType<DatasetInput> = z
  .object({
    tags: z
      .array(z.lazy(() => unmarshalInputTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
    dataset: z
      .lazy(() => unmarshalDatasetSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tags: d.tags,
    dataset: d.dataset,
  }));

export const unmarshalDeleteExperimentRequestSchema: z.ZodType<DeleteExperimentRequest> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentId: d.experiment_id,
    }));

export const unmarshalDeleteExperimentResponseSchema: z.ZodType<DeleteExperimentResponse> =
  z.object({});

export const unmarshalDeleteIssueRequestSchema: z.ZodType<DeleteIssueRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sql_warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      sqlWarehouseId: d.sql_warehouse_id,
      force: d.force,
    }));

export const unmarshalDeleteLoggedModelRequestSchema: z.ZodType<DeleteLoggedModelRequest> =
  z
    .object({
      model_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelId: d.model_id,
    }));

export const unmarshalDeleteLoggedModelResponseSchema: z.ZodType<DeleteLoggedModelResponse> =
  z.object({});

export const unmarshalDeleteLoggedModelTagRequestSchema: z.ZodType<DeleteLoggedModelTagRequest> =
  z
    .object({
      model_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelId: d.model_id,
      tagKey: d.tag_key,
    }));

export const unmarshalDeleteLoggedModelTagResponseSchema: z.ZodType<DeleteLoggedModelTagResponse> =
  z.object({});

export const unmarshalDeleteRunRequestSchema: z.ZodType<DeleteRunRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
  }));

export const unmarshalDeleteRunResponseSchema: z.ZodType<DeleteRunResponse> =
  z.object({});

export const unmarshalDeleteRunsRequestSchema: z.ZodType<DeleteRunsRequest> = z
  .object({
    experiment_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    max_timestamp_millis: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    max_runs: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    experimentId: d.experiment_id,
    maxTimestampMillis: d.max_timestamp_millis,
    maxRuns: d.max_runs,
  }));

export const unmarshalDeleteRunsResponseSchema: z.ZodType<DeleteRunsResponse> =
  z
    .object({
      runs_deleted: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      runsDeleted: d.runs_deleted,
    }));

export const unmarshalDeleteTagRequestSchema: z.ZodType<DeleteTagRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    key: d.key,
  }));

export const unmarshalDeleteTagResponseSchema: z.ZodType<DeleteTagResponse> =
  z.object({});

export const unmarshalDetectIssuesRequestSchema: z.ZodType<DetectIssuesRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      filter_string: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sql_warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      idempotency_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      trace_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      filterString: d.filter_string,
      sqlWarehouseId: d.sql_warehouse_id,
      idempotencyToken: d.idempotency_token,
      traceIds: d.trace_ids,
    }));

export const unmarshalDetectIssuesResponseSchema: z.ZodType<DetectIssuesResponse> =
  z
    .object({
      issue_detection_run: z
        .lazy(() => unmarshalIssueDetectionRunSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      issueDetectionRun: d.issue_detection_run,
    }));

export const unmarshalExperimentSchema: z.ZodType<Experiment> = z
  .object({
    experiment_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    artifact_location: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    lifecycle_stage: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    last_update_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    creation_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalExperimentTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
    trace_location: z
      .lazy(() => unmarshalExperimentTraceLocationSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    experimentId: d.experiment_id,
    name: d.name,
    artifactLocation: d.artifact_location,
    lifecycleStage: d.lifecycle_stage,
    lastUpdateTime: d.last_update_time,
    creationTime: d.creation_time,
    tags: d.tags,
    traceLocation: d.trace_location,
  }));

export const unmarshalExperimentTagSchema: z.ZodType<ExperimentTag> = z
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

export const unmarshalExperimentTraceLocationSchema: z.ZodType<ExperimentTraceLocation> =
  z
    .object({
      uc_trace_location: z
        .lazy(() => unmarshalUcTraceLocationSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      location:
        d.uc_trace_location !== undefined
          ? {
              $case: 'ucTraceLocation' as const,
              ucTraceLocation: d.uc_trace_location,
            }
          : undefined,
    }));

export const unmarshalFileInfoSchema: z.ZodType<FileInfo> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    is_dir: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    file_size: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
    isDir: d.is_dir,
    fileSize: d.file_size,
  }));

export const unmarshalFinalizeLoggedModelRequestSchema: z.ZodType<FinalizeLoggedModelRequest> =
  z
    .object({
      model_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelId: d.model_id,
      status: d.status,
    }));

export const unmarshalFinalizeLoggedModelResponseSchema: z.ZodType<FinalizeLoggedModelResponse> =
  z
    .object({
      model: z
        .lazy(() => unmarshalLoggedModelSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      model: d.model,
    }));

export const unmarshalGetExperimentByNameRequestSchema: z.ZodType<GetExperimentByNameRequest> =
  z
    .object({
      experiment_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentName: d.experiment_name,
    }));

export const unmarshalGetExperimentByNameResponseSchema: z.ZodType<GetExperimentByNameResponse> =
  z
    .object({
      experiment: z
        .lazy(() => unmarshalExperimentSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experiment: d.experiment,
    }));

export const unmarshalGetExperimentRequestSchema: z.ZodType<GetExperimentRequest> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentId: d.experiment_id,
    }));

export const unmarshalGetExperimentResponseSchema: z.ZodType<GetExperimentResponse> =
  z
    .object({
      experiment: z
        .lazy(() => unmarshalExperimentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      runs: z
        .array(z.lazy(() => unmarshalRunInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experiment: d.experiment,
      runs: d.runs,
    }));

export const unmarshalGetIssueDetectionRunRequestSchema: z.ZodType<GetIssueDetectionRunRequest> =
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

export const unmarshalGetIssueRequestSchema: z.ZodType<GetIssueRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalGetLoggedModelRequestSchema: z.ZodType<GetLoggedModelRequest> =
  z
    .object({
      model_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelId: d.model_id,
    }));

export const unmarshalGetLoggedModelResponseSchema: z.ZodType<GetLoggedModelResponse> =
  z
    .object({
      model: z
        .lazy(() => unmarshalLoggedModelSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      model: d.model,
    }));

export const unmarshalGetMetricHistoryResponseSchema: z.ZodType<GetMetricHistoryResponse> =
  z
    .object({
      metrics: z
        .array(z.lazy(() => unmarshalMetricSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      metrics: d.metrics,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGetRunRequestSchema: z.ZodType<GetRunRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_uuid: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    runUuid: d.run_uuid,
  }));

export const unmarshalGetRunResponseSchema: z.ZodType<GetRunResponse> = z
  .object({
    run: z
      .lazy(() => unmarshalRunSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    run: d.run,
  }));

export const unmarshalInputTagSchema: z.ZodType<InputTag> = z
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

export const unmarshalIssueSchema: z.ZodType<Issue> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    issue_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    title: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    severity: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    categories: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    last_seen_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    source_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    last_updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    metadata: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    issueId: d.issue_id,
    title: d.title,
    description: d.description,
    status: d.status,
    severity: d.severity,
    categories: d.categories,
    tags: d.tags,
    lastSeenTime: d.last_seen_time,
    sourceType: d.source_type,
    sourceId: d.source_id,
    createdBy: d.created_by,
    createTime: d.create_time,
    lastUpdatedBy: d.last_updated_by,
    updateTime: d.update_time,
    metadata: d.metadata,
  }));

export const unmarshalIssueDetectionRunSchema: z.ZodType<IssueDetectionRun> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    job_run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    state: z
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
    error_message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    jobRunId: d.job_run_id,
    state: d.state,
    startTime: d.start_time,
    endTime: d.end_time,
    errorMessage: d.error_message,
  }));

export const unmarshalIssueTagFilterSchema: z.ZodType<IssueTagFilter> = z
  .object({
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    values: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    key: d.key,
    values: d.values,
  }));

export const unmarshalListArtifactsRequestSchema: z.ZodType<ListArtifactsRequest> =
  z
    .object({
      run_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      run_uuid: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      runId: d.run_id,
      runUuid: d.run_uuid,
      path: d.path,
      pageToken: d.page_token,
    }));

export const unmarshalListArtifactsResponseSchema: z.ZodType<ListArtifactsResponse> =
  z
    .object({
      root_uri: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      files: z
        .array(z.lazy(() => unmarshalFileInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      rootUri: d.root_uri,
      files: d.files,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListExperimentsRequestSchema: z.ZodType<ListExperimentsRequest> =
  z
    .object({
      view_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      viewType: d.view_type,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListExperimentsResponseSchema: z.ZodType<ListExperimentsResponse> =
  z
    .object({
      experiments: z
        .array(z.lazy(() => unmarshalExperimentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experiments: d.experiments,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListMetricHistoryRequestSchema: z.ZodType<ListMetricHistoryRequest> =
  z
    .object({
      run_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      run_uuid: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metric_key: z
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
    })
    .transform(d => ({
      runId: d.run_id,
      runUuid: d.run_uuid,
      metricKey: d.metric_key,
      pageToken: d.page_token,
      maxResults: d.max_results,
    }));

export const unmarshalLogBatchRequestSchema: z.ZodType<LogBatchRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metrics: z
      .array(z.lazy(() => unmarshalMetricSchema))
      .nullish()
      .transform(v => v ?? undefined),
    params: z
      .array(z.lazy(() => unmarshalParamSchema))
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalRunTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    metrics: d.metrics,
    params: d.params,
    tags: d.tags,
  }));

export const unmarshalLogBatchResponseSchema: z.ZodType<LogBatchResponse> =
  z.object({});

export const unmarshalLogInputsRequestSchema: z.ZodType<LogInputsRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    datasets: z
      .array(z.lazy(() => unmarshalDatasetInputSchema))
      .nullish()
      .transform(v => v ?? undefined),
    models: z
      .array(z.lazy(() => unmarshalModelInputSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    datasets: d.datasets,
    models: d.models,
  }));

export const unmarshalLogInputsResponseSchema: z.ZodType<LogInputsResponse> =
  z.object({});

export const unmarshalLogLoggedModelParamsRequestSchema: z.ZodType<LogLoggedModelParamsRequest> =
  z
    .object({
      model_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      params: z
        .array(z.lazy(() => unmarshalLoggedModelParameterSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelId: d.model_id,
      params: d.params,
    }));

export const unmarshalLogLoggedModelParamsResponseSchema: z.ZodType<LogLoggedModelParamsResponse> =
  z.object({});

export const unmarshalLogMetricRequestSchema: z.ZodType<LogMetricRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_uuid: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .union([z.number(), z.bigint()])
      .transform(v => Number(v))
      .nullish()
      .transform(v => v ?? undefined),
    timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    step: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    model_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dataset_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dataset_digest: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    runUuid: d.run_uuid,
    key: d.key,
    value: d.value,
    timestamp: d.timestamp,
    step: d.step,
    modelId: d.model_id,
    datasetName: d.dataset_name,
    datasetDigest: d.dataset_digest,
  }));

export const unmarshalLogMetricResponseSchema: z.ZodType<LogMetricResponse> =
  z.object({});

export const unmarshalLogModelRequestSchema: z.ZodType<LogModelRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    model_json: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    modelJson: d.model_json,
  }));

export const unmarshalLogModelResponseSchema: z.ZodType<LogModelResponse> =
  z.object({});

export const unmarshalLogOutputsRequestSchema: z.ZodType<LogOutputsRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    models: z
      .array(z.lazy(() => unmarshalModelOutputSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    models: d.models,
  }));

export const unmarshalLogOutputsResponseSchema: z.ZodType<LogOutputsResponse> =
  z.object({});

export const unmarshalLogParamRequestSchema: z.ZodType<LogParamRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_uuid: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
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
    runId: d.run_id,
    runUuid: d.run_uuid,
    key: d.key,
    value: d.value,
  }));

export const unmarshalLogParamResponseSchema: z.ZodType<LogParamResponse> =
  z.object({});

export const unmarshalLoggedModelSchema: z.ZodType<LoggedModel> = z
  .object({
    info: z
      .lazy(() => unmarshalLoggedModelInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    data: z
      .lazy(() => unmarshalLoggedModelDataSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    info: d.info,
    data: d.data,
  }));

export const unmarshalLoggedModelDataSchema: z.ZodType<LoggedModelData> = z
  .object({
    params: z
      .array(z.lazy(() => unmarshalLoggedModelParameterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    metrics: z
      .array(z.lazy(() => unmarshalMetricSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    params: d.params,
    metrics: d.metrics,
  }));

export const unmarshalLoggedModelInfoSchema: z.ZodType<LoggedModelInfo> = z
  .object({
    model_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    experiment_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creation_timestamp_ms: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    last_updated_timestamp_ms: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    artifact_uri: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creator_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    model_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source_run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status_message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalLoggedModelTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    modelId: d.model_id,
    experimentId: d.experiment_id,
    name: d.name,
    creationTimestampMs: d.creation_timestamp_ms,
    lastUpdatedTimestampMs: d.last_updated_timestamp_ms,
    artifactUri: d.artifact_uri,
    status: d.status,
    creatorId: d.creator_id,
    modelType: d.model_type,
    sourceRunId: d.source_run_id,
    statusMessage: d.status_message,
    tags: d.tags,
  }));

export const unmarshalLoggedModelParameterSchema: z.ZodType<LoggedModelParameter> =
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

export const unmarshalLoggedModelTagSchema: z.ZodType<LoggedModelTag> = z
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

export const unmarshalMetricSchema: z.ZodType<Metric> = z
  .object({
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .union([z.number(), z.bigint()])
      .transform(v => Number(v))
      .nullish()
      .transform(v => v ?? undefined),
    timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    step: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    dataset_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dataset_digest: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    model_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
    timestamp: d.timestamp,
    step: d.step,
    datasetName: d.dataset_name,
    datasetDigest: d.dataset_digest,
    modelId: d.model_id,
    runId: d.run_id,
  }));

export const unmarshalModelInputSchema: z.ZodType<ModelInput> = z
  .object({
    model_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    modelId: d.model_id,
  }));

export const unmarshalModelOutputSchema: z.ZodType<ModelOutput> = z
  .object({
    model_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    step: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    modelId: d.model_id,
    step: d.step,
  }));

export const unmarshalParamSchema: z.ZodType<Param> = z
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

export const unmarshalRestoreExperimentRequestSchema: z.ZodType<RestoreExperimentRequest> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentId: d.experiment_id,
    }));

export const unmarshalRestoreExperimentResponseSchema: z.ZodType<RestoreExperimentResponse> =
  z.object({});

export const unmarshalRestoreRunRequestSchema: z.ZodType<RestoreRunRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
  }));

export const unmarshalRestoreRunResponseSchema: z.ZodType<RestoreRunResponse> =
  z.object({});

export const unmarshalRestoreRunsRequestSchema: z.ZodType<RestoreRunsRequest> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      min_timestamp_millis: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      max_runs: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentId: d.experiment_id,
      minTimestampMillis: d.min_timestamp_millis,
      maxRuns: d.max_runs,
    }));

export const unmarshalRestoreRunsResponseSchema: z.ZodType<RestoreRunsResponse> =
  z
    .object({
      runs_restored: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      runsRestored: d.runs_restored,
    }));

export const unmarshalRunSchema: z.ZodType<Run> = z
  .object({
    info: z
      .lazy(() => unmarshalRunInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    data: z
      .lazy(() => unmarshalRunDataSchema)
      .nullish()
      .transform(v => v ?? undefined),
    inputs: z
      .lazy(() => unmarshalRunInputsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    info: d.info,
    data: d.data,
    inputs: d.inputs,
  }));

export const unmarshalRunDataSchema: z.ZodType<RunData> = z
  .object({
    metrics: z
      .array(z.lazy(() => unmarshalMetricSchema))
      .nullish()
      .transform(v => v ?? undefined),
    params: z
      .array(z.lazy(() => unmarshalParamSchema))
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalRunTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    metrics: d.metrics,
    params: d.params,
    tags: d.tags,
  }));

export const unmarshalRunInfoSchema: z.ZodType<RunInfo> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_uuid: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    experiment_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    user_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status: z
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
    artifact_uri: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    lifecycle_stage: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    runUuid: d.run_uuid,
    experimentId: d.experiment_id,
    runName: d.run_name,
    userId: d.user_id,
    status: d.status,
    startTime: d.start_time,
    endTime: d.end_time,
    artifactUri: d.artifact_uri,
    lifecycleStage: d.lifecycle_stage,
  }));

export const unmarshalRunInputsSchema: z.ZodType<RunInputs> = z
  .object({
    dataset_inputs: z
      .array(z.lazy(() => unmarshalDatasetInputSchema))
      .nullish()
      .transform(v => v ?? undefined),
    model_inputs: z
      .array(z.lazy(() => unmarshalModelInputSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    datasetInputs: d.dataset_inputs,
    modelInputs: d.model_inputs,
  }));

export const unmarshalRunTagSchema: z.ZodType<RunTag> = z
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

export const unmarshalSearchExperimentsRequestSchema: z.ZodType<SearchExperimentsRequest> =
  z
    .object({
      max_results: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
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
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      view_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      maxResults: d.max_results,
      pageToken: d.page_token,
      filter: d.filter,
      orderBy: d.order_by,
      viewType: d.view_type,
    }));

export const unmarshalSearchExperimentsResponseSchema: z.ZodType<SearchExperimentsResponse> =
  z
    .object({
      experiments: z
        .array(z.lazy(() => unmarshalExperimentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experiments: d.experiments,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalSearchIssuesRequestSchema: z.ZodType<SearchIssuesRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      statuses: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      severities: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      categories: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      tag_filters: z
        .array(z.lazy(() => unmarshalIssueTagFilterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      sort_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sort_order: z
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
      view: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      query: d.query,
      statuses: d.statuses,
      severities: d.severities,
      categories: d.categories,
      tagFilters: d.tag_filters,
      sortKey: d.sort_key,
      sortOrder: d.sort_order,
      pageSize: d.page_size,
      pageToken: d.page_token,
      view: d.view,
    }));

export const unmarshalSearchIssuesResponseSchema: z.ZodType<SearchIssuesResponse> =
  z
    .object({
      issues: z
        .array(z.lazy(() => unmarshalIssueSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      total_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      issues: d.issues,
      nextPageToken: d.next_page_token,
      totalSize: d.total_size,
    }));

export const unmarshalSearchLoggedModelsRequestSchema: z.ZodType<SearchLoggedModelsRequest> =
  z
    .object({
      experiment_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      datasets: z
        .array(z.lazy(() => unmarshalSearchLoggedModelsRequest_DatasetSchema))
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      order_by: z
        .array(z.lazy(() => unmarshalSearchLoggedModelsRequest_OrderBySchema))
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentIds: d.experiment_ids,
      filter: d.filter,
      datasets: d.datasets,
      maxResults: d.max_results,
      orderBy: d.order_by,
      pageToken: d.page_token,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSearchLoggedModelsRequest_DatasetSchema: z.ZodType<SearchLoggedModelsRequest_Dataset> =
  z
    .object({
      dataset_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dataset_digest: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      datasetName: d.dataset_name,
      datasetDigest: d.dataset_digest,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSearchLoggedModelsRequest_OrderBySchema: z.ZodType<SearchLoggedModelsRequest_OrderBy> =
  z
    .object({
      field_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ascending: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      dataset_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dataset_digest: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fieldName: d.field_name,
      ascending: d.ascending,
      datasetName: d.dataset_name,
      datasetDigest: d.dataset_digest,
    }));

export const unmarshalSearchLoggedModelsResponseSchema: z.ZodType<SearchLoggedModelsResponse> =
  z
    .object({
      models: z
        .array(z.lazy(() => unmarshalLoggedModelSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      models: d.models,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalSearchRunsRequestSchema: z.ZodType<SearchRunsRequest> = z
  .object({
    experiment_ids: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    filter: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_view_type: z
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
    page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    experimentIds: d.experiment_ids,
    filter: d.filter,
    runViewType: d.run_view_type,
    maxResults: d.max_results,
    orderBy: d.order_by,
    pageToken: d.page_token,
  }));

export const unmarshalSearchRunsResponseSchema: z.ZodType<SearchRunsResponse> =
  z
    .object({
      runs: z
        .array(z.lazy(() => unmarshalRunSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      runs: d.runs,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalSetExperimentTagRequestSchema: z.ZodType<SetExperimentTagRequest> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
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
      experimentId: d.experiment_id,
      key: d.key,
      value: d.value,
    }));

export const unmarshalSetExperimentTagResponseSchema: z.ZodType<SetExperimentTagResponse> =
  z.object({});

export const unmarshalSetLoggedModelTagsRequestSchema: z.ZodType<SetLoggedModelTagsRequest> =
  z
    .object({
      model_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.lazy(() => unmarshalLoggedModelTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelId: d.model_id,
      tags: d.tags,
    }));

export const unmarshalSetLoggedModelTagsResponseSchema: z.ZodType<SetLoggedModelTagsResponse> =
  z.object({});

export const unmarshalSetTagRequestSchema: z.ZodType<SetTagRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_uuid: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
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
    runId: d.run_id,
    runUuid: d.run_uuid,
    key: d.key,
    value: d.value,
  }));

export const unmarshalSetTagResponseSchema: z.ZodType<SetTagResponse> =
  z.object({});

export const unmarshalUcTraceLocationSchema: z.ZodType<UcTraceLocation> = z
  .object({
    catalog: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    table_prefix: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_table_prefix: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    catalog: d.catalog,
    schema: d.schema,
    tablePrefix: d.table_prefix,
    effectiveTablePrefix: d.effective_table_prefix,
  }));

export const unmarshalUpdateExperimentRequestSchema: z.ZodType<UpdateExperimentRequest> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      new_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentId: d.experiment_id,
      newName: d.new_name,
    }));

export const unmarshalUpdateExperimentResponseSchema: z.ZodType<UpdateExperimentResponse> =
  z.object({});

export const unmarshalUpdateIssueRequestSchema: z.ZodType<UpdateIssueRequest> =
  z
    .object({
      issue: z
        .lazy(() => unmarshalIssueSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Issue>(s, issueFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      issue: d.issue,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateRunRequestSchema: z.ZodType<UpdateRunRequest> = z
  .object({
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_uuid: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    end_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    run_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runId: d.run_id,
    runUuid: d.run_uuid,
    status: d.status,
    endTime: d.end_time,
    runName: d.run_name,
  }));

export const unmarshalUpdateRunResponseSchema: z.ZodType<UpdateRunResponse> = z
  .object({
    run_info: z
      .lazy(() => unmarshalRunInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    runInfo: d.run_info,
  }));

export const marshalCancelIssueDetectionRunRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalCancelIssueDetectionRunResponseSchema: z.ZodType = z
  .object({
    issueDetectionRun: z.lazy(() => marshalIssueDetectionRunSchema).optional(),
  })
  .transform(d => ({
    issue_detection_run: d.issueDetectionRun,
  }));

export const marshalCreateExperimentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    artifactLocation: z.string().optional(),
    tags: z.array(z.lazy(() => marshalExperimentTagSchema)).optional(),
    traceLocation: z
      .lazy(() => marshalExperimentTraceLocationSchema)
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    artifact_location: d.artifactLocation,
    tags: d.tags,
    trace_location: d.traceLocation,
  }));

export const marshalCreateExperimentResponseSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
  }));

export const marshalCreateIssueRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    issue: z.lazy(() => marshalIssueSchema).optional(),
    issueId: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    issue: d.issue,
    issue_id: d.issueId,
  }));

export const marshalCreateLoggedModelRequestSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
    name: z.string().optional(),
    modelType: z.string().optional(),
    sourceRunId: z.string().optional(),
    params: z.array(z.lazy(() => marshalLoggedModelParameterSchema)).optional(),
    tags: z.array(z.lazy(() => marshalLoggedModelTagSchema)).optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
    name: d.name,
    model_type: d.modelType,
    source_run_id: d.sourceRunId,
    params: d.params,
    tags: d.tags,
  }));

export const marshalCreateLoggedModelResponseSchema: z.ZodType = z
  .object({
    model: z.lazy(() => marshalLoggedModelSchema).optional(),
  })
  .transform(d => ({
    model: d.model,
  }));

export const marshalCreateRunRequestSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
    userId: z.string().optional(),
    runName: z.string().optional(),
    startTime: z.bigint().optional(),
    tags: z.array(z.lazy(() => marshalRunTagSchema)).optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
    user_id: d.userId,
    run_name: d.runName,
    start_time: d.startTime,
    tags: d.tags,
  }));

export const marshalCreateRunResponseSchema: z.ZodType = z
  .object({
    run: z.lazy(() => marshalRunSchema).optional(),
  })
  .transform(d => ({
    run: d.run,
  }));

export const marshalDatasetSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    digest: z.string().optional(),
    sourceType: z.string().optional(),
    source: z.string().optional(),
    schema: z.string().optional(),
    profile: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    digest: d.digest,
    source_type: d.sourceType,
    source: d.source,
    schema: d.schema,
    profile: d.profile,
  }));

export const marshalDatasetInputSchema: z.ZodType = z
  .object({
    tags: z.array(z.lazy(() => marshalInputTagSchema)).optional(),
    dataset: z.lazy(() => marshalDatasetSchema).optional(),
  })
  .transform(d => ({
    tags: d.tags,
    dataset: d.dataset,
  }));

export const marshalDeleteExperimentRequestSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
  }));

export const marshalDeleteExperimentResponseSchema: z.ZodType = z.object({});

export const marshalDeleteIssueRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    sqlWarehouseId: z.string().optional(),
    force: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    sql_warehouse_id: d.sqlWarehouseId,
    force: d.force,
  }));

export const marshalDeleteLoggedModelRequestSchema: z.ZodType = z
  .object({
    modelId: z.string().optional(),
  })
  .transform(d => ({
    model_id: d.modelId,
  }));

export const marshalDeleteLoggedModelResponseSchema: z.ZodType = z.object({});

export const marshalDeleteLoggedModelTagRequestSchema: z.ZodType = z
  .object({
    modelId: z.string().optional(),
    tagKey: z.string().optional(),
  })
  .transform(d => ({
    model_id: d.modelId,
    tag_key: d.tagKey,
  }));

export const marshalDeleteLoggedModelTagResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalDeleteRunRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
  }));

export const marshalDeleteRunResponseSchema: z.ZodType = z.object({});

export const marshalDeleteRunsRequestSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
    maxTimestampMillis: z.bigint().optional(),
    maxRuns: z.number().int().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
    max_timestamp_millis: d.maxTimestampMillis,
    max_runs: d.maxRuns,
  }));

export const marshalDeleteRunsResponseSchema: z.ZodType = z
  .object({
    runsDeleted: z.number().int().optional(),
  })
  .transform(d => ({
    runs_deleted: d.runsDeleted,
  }));

export const marshalDeleteTagRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    key: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    key: d.key,
  }));

export const marshalDeleteTagResponseSchema: z.ZodType = z.object({});

export const marshalDetectIssuesRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    filterString: z.string().optional(),
    sqlWarehouseId: z.string().optional(),
    idempotencyToken: z.string().optional(),
    traceIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    parent: d.parent,
    filter_string: d.filterString,
    sql_warehouse_id: d.sqlWarehouseId,
    idempotency_token: d.idempotencyToken,
    trace_ids: d.traceIds,
  }));

export const marshalDetectIssuesResponseSchema: z.ZodType = z
  .object({
    issueDetectionRun: z.lazy(() => marshalIssueDetectionRunSchema).optional(),
  })
  .transform(d => ({
    issue_detection_run: d.issueDetectionRun,
  }));

export const marshalExperimentSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
    name: z.string().optional(),
    artifactLocation: z.string().optional(),
    lifecycleStage: z.string().optional(),
    lastUpdateTime: z.bigint().optional(),
    creationTime: z.bigint().optional(),
    tags: z.array(z.lazy(() => marshalExperimentTagSchema)).optional(),
    traceLocation: z
      .lazy(() => marshalExperimentTraceLocationSchema)
      .optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
    name: d.name,
    artifact_location: d.artifactLocation,
    lifecycle_stage: d.lifecycleStage,
    last_update_time: d.lastUpdateTime,
    creation_time: d.creationTime,
    tags: d.tags,
    trace_location: d.traceLocation,
  }));

export const marshalExperimentTagSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalExperimentTraceLocationSchema: z.ZodType = z
  .object({
    location: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('ucTraceLocation'),
          ucTraceLocation: z.lazy(() => marshalUcTraceLocationSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.location?.$case === 'ucTraceLocation' && {
      uc_trace_location: d.location.ucTraceLocation,
    }),
  }));

export const marshalFileInfoSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    isDir: z.boolean().optional(),
    fileSize: z.bigint().optional(),
  })
  .transform(d => ({
    path: d.path,
    is_dir: d.isDir,
    file_size: d.fileSize,
  }));

export const marshalFinalizeLoggedModelRequestSchema: z.ZodType = z
  .object({
    modelId: z.string().optional(),
    status: z.string().optional(),
  })
  .transform(d => ({
    model_id: d.modelId,
    status: d.status,
  }));

export const marshalFinalizeLoggedModelResponseSchema: z.ZodType = z
  .object({
    model: z.lazy(() => marshalLoggedModelSchema).optional(),
  })
  .transform(d => ({
    model: d.model,
  }));

export const marshalGetExperimentByNameRequestSchema: z.ZodType = z
  .object({
    experimentName: z.string().optional(),
  })
  .transform(d => ({
    experiment_name: d.experimentName,
  }));

export const marshalGetExperimentByNameResponseSchema: z.ZodType = z
  .object({
    experiment: z.lazy(() => marshalExperimentSchema).optional(),
  })
  .transform(d => ({
    experiment: d.experiment,
  }));

export const marshalGetExperimentRequestSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
  }));

export const marshalGetExperimentResponseSchema: z.ZodType = z
  .object({
    experiment: z.lazy(() => marshalExperimentSchema).optional(),
    runs: z.array(z.lazy(() => marshalRunInfoSchema)).optional(),
  })
  .transform(d => ({
    experiment: d.experiment,
    runs: d.runs,
  }));

export const marshalGetIssueDetectionRunRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetIssueRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetLoggedModelRequestSchema: z.ZodType = z
  .object({
    modelId: z.string().optional(),
  })
  .transform(d => ({
    model_id: d.modelId,
  }));

export const marshalGetLoggedModelResponseSchema: z.ZodType = z
  .object({
    model: z.lazy(() => marshalLoggedModelSchema).optional(),
  })
  .transform(d => ({
    model: d.model,
  }));

export const marshalGetMetricHistoryResponseSchema: z.ZodType = z
  .object({
    metrics: z.array(z.lazy(() => marshalMetricSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    metrics: d.metrics,
    next_page_token: d.nextPageToken,
  }));

export const marshalGetRunRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    runUuid: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    run_uuid: d.runUuid,
  }));

export const marshalGetRunResponseSchema: z.ZodType = z
  .object({
    run: z.lazy(() => marshalRunSchema).optional(),
  })
  .transform(d => ({
    run: d.run,
  }));

export const marshalInputTagSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalIssueSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    issueId: z.string().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    status: z.string().optional(),
    severity: z.string().optional(),
    categories: z.array(z.string()).optional(),
    tags: z.record(z.string(), z.string()).optional(),
    lastSeenTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    sourceType: z.string().optional(),
    sourceId: z.string().optional(),
    createdBy: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    lastUpdatedBy: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    metadata: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    issue_id: d.issueId,
    title: d.title,
    description: d.description,
    status: d.status,
    severity: d.severity,
    categories: d.categories,
    tags: d.tags,
    last_seen_time: d.lastSeenTime,
    source_type: d.sourceType,
    source_id: d.sourceId,
    created_by: d.createdBy,
    create_time: d.createTime,
    last_updated_by: d.lastUpdatedBy,
    update_time: d.updateTime,
    metadata: d.metadata,
  }));

export const marshalIssueDetectionRunSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    jobRunId: z.string().optional(),
    state: z.string().optional(),
    startTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    endTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    errorMessage: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    job_run_id: d.jobRunId,
    state: d.state,
    start_time: d.startTime,
    end_time: d.endTime,
    error_message: d.errorMessage,
  }));

export const marshalIssueTagFilterSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    values: z.array(z.string()).optional(),
  })
  .transform(d => ({
    key: d.key,
    values: d.values,
  }));

export const marshalListArtifactsRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    runUuid: z.string().optional(),
    path: z.string().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    run_uuid: d.runUuid,
    path: d.path,
    page_token: d.pageToken,
  }));

export const marshalListArtifactsResponseSchema: z.ZodType = z
  .object({
    rootUri: z.string().optional(),
    files: z.array(z.lazy(() => marshalFileInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    root_uri: d.rootUri,
    files: d.files,
    next_page_token: d.nextPageToken,
  }));

export const marshalListExperimentsRequestSchema: z.ZodType = z
  .object({
    viewType: z.string().optional(),
    maxResults: z.bigint().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    view_type: d.viewType,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListExperimentsResponseSchema: z.ZodType = z
  .object({
    experiments: z.array(z.lazy(() => marshalExperimentSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    experiments: d.experiments,
    next_page_token: d.nextPageToken,
  }));

export const marshalListMetricHistoryRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    runUuid: z.string().optional(),
    metricKey: z.string().optional(),
    pageToken: z.string().optional(),
    maxResults: z.number().int().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    run_uuid: d.runUuid,
    metric_key: d.metricKey,
    page_token: d.pageToken,
    max_results: d.maxResults,
  }));

export const marshalLogBatchRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    metrics: z.array(z.lazy(() => marshalMetricSchema)).optional(),
    params: z.array(z.lazy(() => marshalParamSchema)).optional(),
    tags: z.array(z.lazy(() => marshalRunTagSchema)).optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    metrics: d.metrics,
    params: d.params,
    tags: d.tags,
  }));

export const marshalLogBatchResponseSchema: z.ZodType = z.object({});

export const marshalLogInputsRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    datasets: z.array(z.lazy(() => marshalDatasetInputSchema)).optional(),
    models: z.array(z.lazy(() => marshalModelInputSchema)).optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    datasets: d.datasets,
    models: d.models,
  }));

export const marshalLogInputsResponseSchema: z.ZodType = z.object({});

export const marshalLogLoggedModelParamsRequestSchema: z.ZodType = z
  .object({
    modelId: z.string().optional(),
    params: z.array(z.lazy(() => marshalLoggedModelParameterSchema)).optional(),
  })
  .transform(d => ({
    model_id: d.modelId,
    params: d.params,
  }));

export const marshalLogLoggedModelParamsResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalLogMetricRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    runUuid: z.string().optional(),
    key: z.string().optional(),
    value: z.number().optional(),
    timestamp: z.bigint().optional(),
    step: z.bigint().optional(),
    modelId: z.string().optional(),
    datasetName: z.string().optional(),
    datasetDigest: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    run_uuid: d.runUuid,
    key: d.key,
    value: d.value,
    timestamp: d.timestamp,
    step: d.step,
    model_id: d.modelId,
    dataset_name: d.datasetName,
    dataset_digest: d.datasetDigest,
  }));

export const marshalLogMetricResponseSchema: z.ZodType = z.object({});

export const marshalLogModelRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    modelJson: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    model_json: d.modelJson,
  }));

export const marshalLogModelResponseSchema: z.ZodType = z.object({});

export const marshalLogOutputsRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    models: z.array(z.lazy(() => marshalModelOutputSchema)).optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    models: d.models,
  }));

export const marshalLogOutputsResponseSchema: z.ZodType = z.object({});

export const marshalLogParamRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    runUuid: z.string().optional(),
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    run_uuid: d.runUuid,
    key: d.key,
    value: d.value,
  }));

export const marshalLogParamResponseSchema: z.ZodType = z.object({});

export const marshalLoggedModelSchema: z.ZodType = z
  .object({
    info: z.lazy(() => marshalLoggedModelInfoSchema).optional(),
    data: z.lazy(() => marshalLoggedModelDataSchema).optional(),
  })
  .transform(d => ({
    info: d.info,
    data: d.data,
  }));

export const marshalLoggedModelDataSchema: z.ZodType = z
  .object({
    params: z.array(z.lazy(() => marshalLoggedModelParameterSchema)).optional(),
    metrics: z.array(z.lazy(() => marshalMetricSchema)).optional(),
  })
  .transform(d => ({
    params: d.params,
    metrics: d.metrics,
  }));

export const marshalLoggedModelInfoSchema: z.ZodType = z
  .object({
    modelId: z.string().optional(),
    experimentId: z.string().optional(),
    name: z.string().optional(),
    creationTimestampMs: z.bigint().optional(),
    lastUpdatedTimestampMs: z.bigint().optional(),
    artifactUri: z.string().optional(),
    status: z.string().optional(),
    creatorId: z.bigint().optional(),
    modelType: z.string().optional(),
    sourceRunId: z.string().optional(),
    statusMessage: z.string().optional(),
    tags: z.array(z.lazy(() => marshalLoggedModelTagSchema)).optional(),
  })
  .transform(d => ({
    model_id: d.modelId,
    experiment_id: d.experimentId,
    name: d.name,
    creation_timestamp_ms: d.creationTimestampMs,
    last_updated_timestamp_ms: d.lastUpdatedTimestampMs,
    artifact_uri: d.artifactUri,
    status: d.status,
    creator_id: d.creatorId,
    model_type: d.modelType,
    source_run_id: d.sourceRunId,
    status_message: d.statusMessage,
    tags: d.tags,
  }));

export const marshalLoggedModelParameterSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalLoggedModelTagSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalMetricSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.number().optional(),
    timestamp: z.bigint().optional(),
    step: z.bigint().optional(),
    datasetName: z.string().optional(),
    datasetDigest: z.string().optional(),
    modelId: z.string().optional(),
    runId: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
    timestamp: d.timestamp,
    step: d.step,
    dataset_name: d.datasetName,
    dataset_digest: d.datasetDigest,
    model_id: d.modelId,
    run_id: d.runId,
  }));

export const marshalModelInputSchema: z.ZodType = z
  .object({
    modelId: z.string().optional(),
  })
  .transform(d => ({
    model_id: d.modelId,
  }));

export const marshalModelOutputSchema: z.ZodType = z
  .object({
    modelId: z.string().optional(),
    step: z.bigint().optional(),
  })
  .transform(d => ({
    model_id: d.modelId,
    step: d.step,
  }));

export const marshalParamSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalRestoreExperimentRequestSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
  }));

export const marshalRestoreExperimentResponseSchema: z.ZodType = z.object({});

export const marshalRestoreRunRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
  }));

export const marshalRestoreRunResponseSchema: z.ZodType = z.object({});

export const marshalRestoreRunsRequestSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
    minTimestampMillis: z.bigint().optional(),
    maxRuns: z.number().int().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
    min_timestamp_millis: d.minTimestampMillis,
    max_runs: d.maxRuns,
  }));

export const marshalRestoreRunsResponseSchema: z.ZodType = z
  .object({
    runsRestored: z.number().int().optional(),
  })
  .transform(d => ({
    runs_restored: d.runsRestored,
  }));

export const marshalRunSchema: z.ZodType = z
  .object({
    info: z.lazy(() => marshalRunInfoSchema).optional(),
    data: z.lazy(() => marshalRunDataSchema).optional(),
    inputs: z.lazy(() => marshalRunInputsSchema).optional(),
  })
  .transform(d => ({
    info: d.info,
    data: d.data,
    inputs: d.inputs,
  }));

export const marshalRunDataSchema: z.ZodType = z
  .object({
    metrics: z.array(z.lazy(() => marshalMetricSchema)).optional(),
    params: z.array(z.lazy(() => marshalParamSchema)).optional(),
    tags: z.array(z.lazy(() => marshalRunTagSchema)).optional(),
  })
  .transform(d => ({
    metrics: d.metrics,
    params: d.params,
    tags: d.tags,
  }));

export const marshalRunInfoSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    runUuid: z.string().optional(),
    experimentId: z.string().optional(),
    runName: z.string().optional(),
    userId: z.string().optional(),
    status: z.string().optional(),
    startTime: z.bigint().optional(),
    endTime: z.bigint().optional(),
    artifactUri: z.string().optional(),
    lifecycleStage: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    run_uuid: d.runUuid,
    experiment_id: d.experimentId,
    run_name: d.runName,
    user_id: d.userId,
    status: d.status,
    start_time: d.startTime,
    end_time: d.endTime,
    artifact_uri: d.artifactUri,
    lifecycle_stage: d.lifecycleStage,
  }));

export const marshalRunInputsSchema: z.ZodType = z
  .object({
    datasetInputs: z.array(z.lazy(() => marshalDatasetInputSchema)).optional(),
    modelInputs: z.array(z.lazy(() => marshalModelInputSchema)).optional(),
  })
  .transform(d => ({
    dataset_inputs: d.datasetInputs,
    model_inputs: d.modelInputs,
  }));

export const marshalRunTagSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalSearchExperimentsRequestSchema: z.ZodType = z
  .object({
    maxResults: z.bigint().optional(),
    pageToken: z.string().optional(),
    filter: z.string().optional(),
    orderBy: z.array(z.string()).optional(),
    viewType: z.string().optional(),
  })
  .transform(d => ({
    max_results: d.maxResults,
    page_token: d.pageToken,
    filter: d.filter,
    order_by: d.orderBy,
    view_type: d.viewType,
  }));

export const marshalSearchExperimentsResponseSchema: z.ZodType = z
  .object({
    experiments: z.array(z.lazy(() => marshalExperimentSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    experiments: d.experiments,
    next_page_token: d.nextPageToken,
  }));

export const marshalSearchIssuesRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    query: z.string().optional(),
    statuses: z.array(z.string()).optional(),
    severities: z.array(z.string()).optional(),
    categories: z.array(z.string()).optional(),
    tagFilters: z.array(z.lazy(() => marshalIssueTagFilterSchema)).optional(),
    sortKey: z.string().optional(),
    sortOrder: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    view: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    query: d.query,
    statuses: d.statuses,
    severities: d.severities,
    categories: d.categories,
    tag_filters: d.tagFilters,
    sort_key: d.sortKey,
    sort_order: d.sortOrder,
    page_size: d.pageSize,
    page_token: d.pageToken,
    view: d.view,
  }));

export const marshalSearchIssuesResponseSchema: z.ZodType = z
  .object({
    issues: z.array(z.lazy(() => marshalIssueSchema)).optional(),
    nextPageToken: z.string().optional(),
    totalSize: z.number().int().optional(),
  })
  .transform(d => ({
    issues: d.issues,
    next_page_token: d.nextPageToken,
    total_size: d.totalSize,
  }));

export const marshalSearchLoggedModelsRequestSchema: z.ZodType = z
  .object({
    experimentIds: z.array(z.string()).optional(),
    filter: z.string().optional(),
    datasets: z
      .array(z.lazy(() => marshalSearchLoggedModelsRequest_DatasetSchema))
      .optional(),
    maxResults: z.number().int().optional(),
    orderBy: z
      .array(z.lazy(() => marshalSearchLoggedModelsRequest_OrderBySchema))
      .optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    experiment_ids: d.experimentIds,
    filter: d.filter,
    datasets: d.datasets,
    max_results: d.maxResults,
    order_by: d.orderBy,
    page_token: d.pageToken,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSearchLoggedModelsRequest_DatasetSchema: z.ZodType = z
  .object({
    datasetName: z.string().optional(),
    datasetDigest: z.string().optional(),
  })
  .transform(d => ({
    dataset_name: d.datasetName,
    dataset_digest: d.datasetDigest,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSearchLoggedModelsRequest_OrderBySchema: z.ZodType = z
  .object({
    fieldName: z.string().optional(),
    ascending: z.boolean().optional(),
    datasetName: z.string().optional(),
    datasetDigest: z.string().optional(),
  })
  .transform(d => ({
    field_name: d.fieldName,
    ascending: d.ascending,
    dataset_name: d.datasetName,
    dataset_digest: d.datasetDigest,
  }));

export const marshalSearchLoggedModelsResponseSchema: z.ZodType = z
  .object({
    models: z.array(z.lazy(() => marshalLoggedModelSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    models: d.models,
    next_page_token: d.nextPageToken,
  }));

export const marshalSearchRunsRequestSchema: z.ZodType = z
  .object({
    experimentIds: z.array(z.string()).optional(),
    filter: z.string().optional(),
    runViewType: z.string().optional(),
    maxResults: z.number().int().optional(),
    orderBy: z.array(z.string()).optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    experiment_ids: d.experimentIds,
    filter: d.filter,
    run_view_type: d.runViewType,
    max_results: d.maxResults,
    order_by: d.orderBy,
    page_token: d.pageToken,
  }));

export const marshalSearchRunsResponseSchema: z.ZodType = z
  .object({
    runs: z.array(z.lazy(() => marshalRunSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    runs: d.runs,
    next_page_token: d.nextPageToken,
  }));

export const marshalSetExperimentTagRequestSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
    key: d.key,
    value: d.value,
  }));

export const marshalSetExperimentTagResponseSchema: z.ZodType = z.object({});

export const marshalSetLoggedModelTagsRequestSchema: z.ZodType = z
  .object({
    modelId: z.string().optional(),
    tags: z.array(z.lazy(() => marshalLoggedModelTagSchema)).optional(),
  })
  .transform(d => ({
    model_id: d.modelId,
    tags: d.tags,
  }));

export const marshalSetLoggedModelTagsResponseSchema: z.ZodType = z.object({});

export const marshalSetTagRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    runUuid: z.string().optional(),
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    run_uuid: d.runUuid,
    key: d.key,
    value: d.value,
  }));

export const marshalSetTagResponseSchema: z.ZodType = z.object({});

export const marshalUcTraceLocationSchema: z.ZodType = z
  .object({
    catalog: z.string().optional(),
    schema: z.string().optional(),
    tablePrefix: z.string().optional(),
    effectiveTablePrefix: z.string().optional(),
  })
  .transform(d => ({
    catalog: d.catalog,
    schema: d.schema,
    table_prefix: d.tablePrefix,
    effective_table_prefix: d.effectiveTablePrefix,
  }));

export const marshalUpdateExperimentRequestSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
    newName: z.string().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
    new_name: d.newName,
  }));

export const marshalUpdateExperimentResponseSchema: z.ZodType = z.object({});

export const marshalUpdateIssueRequestSchema: z.ZodType = z
  .object({
    issue: z.lazy(() => marshalIssueSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    issue: d.issue,
    update_mask: d.updateMask,
  }));

export const marshalUpdateRunRequestSchema: z.ZodType = z
  .object({
    runId: z.string().optional(),
    runUuid: z.string().optional(),
    status: z.string().optional(),
    endTime: z.bigint().optional(),
    runName: z.string().optional(),
  })
  .transform(d => ({
    run_id: d.runId,
    run_uuid: d.runUuid,
    status: d.status,
    end_time: d.endTime,
    run_name: d.runName,
  }));

export const marshalUpdateRunResponseSchema: z.ZodType = z
  .object({
    runInfo: z.lazy(() => marshalRunInfoSchema).optional(),
  })
  .transform(d => ({
    run_info: d.runInfo,
  }));

const issueFieldMaskSchema: FieldMaskSchema = {
  categories: {wire: 'categories'},
  createTime: {wire: 'create_time'},
  createdBy: {wire: 'created_by'},
  description: {wire: 'description'},
  issueId: {wire: 'issue_id'},
  lastSeenTime: {wire: 'last_seen_time'},
  lastUpdatedBy: {wire: 'last_updated_by'},
  metadata: {wire: 'metadata'},
  name: {wire: 'name'},
  severity: {wire: 'severity'},
  sourceId: {wire: 'source_id'},
  sourceType: {wire: 'source_type'},
  status: {wire: 'status'},
  tags: {wire: 'tags'},
  title: {wire: 'title'},
  updateTime: {wire: 'update_time'},
};

export function issueFieldMask(...paths: string[]): FieldMask<Issue> {
  return FieldMask.build<Issue>(paths, issueFieldMaskSchema);
}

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

/** Converts CancelIssueDetectionRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelIssueDetectionRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelIssueDetectionRunRequest): string =>
    jsonBigint.stringify(
      marshalCancelIssueDetectionRunRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelIssueDetectionRunRequest =>
    unmarshalCancelIssueDetectionRunRequestSchema.parse(parseJson(json)),
};

/** Converts CancelIssueDetectionRunResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelIssueDetectionRunResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelIssueDetectionRunResponse): string =>
    jsonBigint.stringify(
      marshalCancelIssueDetectionRunResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelIssueDetectionRunResponse =>
    unmarshalCancelIssueDetectionRunResponseSchema.parse(parseJson(json)),
};

/** Converts CreateExperimentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateExperimentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateExperimentRequest): string =>
    jsonBigint.stringify(marshalCreateExperimentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateExperimentRequest =>
    unmarshalCreateExperimentRequestSchema.parse(parseJson(json)),
};

/** Converts CreateExperimentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateExperimentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateExperimentResponse): string =>
    jsonBigint.stringify(marshalCreateExperimentResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateExperimentResponse =>
    unmarshalCreateExperimentResponseSchema.parse(parseJson(json)),
};

/** Converts CreateIssueRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateIssueRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateIssueRequest): string =>
    jsonBigint.stringify(marshalCreateIssueRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateIssueRequest =>
    unmarshalCreateIssueRequestSchema.parse(parseJson(json)),
};

/** Converts CreateLoggedModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateLoggedModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateLoggedModelRequest): string =>
    jsonBigint.stringify(marshalCreateLoggedModelRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateLoggedModelRequest =>
    unmarshalCreateLoggedModelRequestSchema.parse(parseJson(json)),
};

/** Converts CreateLoggedModelResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateLoggedModelResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateLoggedModelResponse): string =>
    jsonBigint.stringify(marshalCreateLoggedModelResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateLoggedModelResponse =>
    unmarshalCreateLoggedModelResponseSchema.parse(parseJson(json)),
};

/** Converts CreateRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRunRequest): string =>
    jsonBigint.stringify(marshalCreateRunRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRunRequest =>
    unmarshalCreateRunRequestSchema.parse(parseJson(json)),
};

/** Converts CreateRunResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRunResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRunResponse): string =>
    jsonBigint.stringify(marshalCreateRunResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRunResponse =>
    unmarshalCreateRunResponseSchema.parse(parseJson(json)),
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

/** Converts DatasetInput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatasetInput = {
  /** Returns the JSON of the message. */
  toJson: (message: DatasetInput): string =>
    jsonBigint.stringify(marshalDatasetInputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatasetInput =>
    unmarshalDatasetInputSchema.parse(parseJson(json)),
};

/** Converts DeleteExperimentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteExperimentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteExperimentRequest): string =>
    jsonBigint.stringify(marshalDeleteExperimentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteExperimentRequest =>
    unmarshalDeleteExperimentRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteExperimentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteExperimentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteExperimentResponse): string =>
    jsonBigint.stringify(marshalDeleteExperimentResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteExperimentResponse =>
    unmarshalDeleteExperimentResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteIssueRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteIssueRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteIssueRequest): string =>
    jsonBigint.stringify(marshalDeleteIssueRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteIssueRequest =>
    unmarshalDeleteIssueRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteLoggedModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteLoggedModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteLoggedModelRequest): string =>
    jsonBigint.stringify(marshalDeleteLoggedModelRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteLoggedModelRequest =>
    unmarshalDeleteLoggedModelRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteLoggedModelResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteLoggedModelResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteLoggedModelResponse): string =>
    jsonBigint.stringify(marshalDeleteLoggedModelResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteLoggedModelResponse =>
    unmarshalDeleteLoggedModelResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteLoggedModelTagRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteLoggedModelTagRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteLoggedModelTagRequest): string =>
    jsonBigint.stringify(
      marshalDeleteLoggedModelTagRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteLoggedModelTagRequest =>
    unmarshalDeleteLoggedModelTagRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteLoggedModelTagResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteLoggedModelTagResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteLoggedModelTagResponse): string =>
    jsonBigint.stringify(
      marshalDeleteLoggedModelTagResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteLoggedModelTagResponse =>
    unmarshalDeleteLoggedModelTagResponseSchema.parse(parseJson(json)),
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

/** Converts DeleteRunsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRunsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRunsRequest): string =>
    jsonBigint.stringify(marshalDeleteRunsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRunsRequest =>
    unmarshalDeleteRunsRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteRunsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRunsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRunsResponse): string =>
    jsonBigint.stringify(marshalDeleteRunsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRunsResponse =>
    unmarshalDeleteRunsResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteTagRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteTagRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteTagRequest): string =>
    jsonBigint.stringify(marshalDeleteTagRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteTagRequest =>
    unmarshalDeleteTagRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteTagResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteTagResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteTagResponse): string =>
    jsonBigint.stringify(marshalDeleteTagResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteTagResponse =>
    unmarshalDeleteTagResponseSchema.parse(parseJson(json)),
};

/** Converts DetectIssuesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DetectIssuesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DetectIssuesRequest): string =>
    jsonBigint.stringify(marshalDetectIssuesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DetectIssuesRequest =>
    unmarshalDetectIssuesRequestSchema.parse(parseJson(json)),
};

/** Converts DetectIssuesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DetectIssuesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DetectIssuesResponse): string =>
    jsonBigint.stringify(marshalDetectIssuesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DetectIssuesResponse =>
    unmarshalDetectIssuesResponseSchema.parse(parseJson(json)),
};

/** Converts Experiment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Experiment = {
  /** Returns the JSON of the message. */
  toJson: (message: Experiment): string =>
    jsonBigint.stringify(marshalExperimentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Experiment =>
    unmarshalExperimentSchema.parse(parseJson(json)),
};

/** Converts ExperimentTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExperimentTag = {
  /** Returns the JSON of the message. */
  toJson: (message: ExperimentTag): string =>
    jsonBigint.stringify(marshalExperimentTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExperimentTag =>
    unmarshalExperimentTagSchema.parse(parseJson(json)),
};

/** Converts ExperimentTraceLocation messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExperimentTraceLocation = {
  /** Returns the JSON of the message. */
  toJson: (message: ExperimentTraceLocation): string =>
    jsonBigint.stringify(marshalExperimentTraceLocationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExperimentTraceLocation =>
    unmarshalExperimentTraceLocationSchema.parse(parseJson(json)),
};

/** Converts FileInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FileInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: FileInfo): string =>
    jsonBigint.stringify(marshalFileInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FileInfo =>
    unmarshalFileInfoSchema.parse(parseJson(json)),
};

/** Converts FinalizeLoggedModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FinalizeLoggedModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: FinalizeLoggedModelRequest): string =>
    jsonBigint.stringify(
      marshalFinalizeLoggedModelRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FinalizeLoggedModelRequest =>
    unmarshalFinalizeLoggedModelRequestSchema.parse(parseJson(json)),
};

/** Converts FinalizeLoggedModelResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FinalizeLoggedModelResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: FinalizeLoggedModelResponse): string =>
    jsonBigint.stringify(
      marshalFinalizeLoggedModelResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FinalizeLoggedModelResponse =>
    unmarshalFinalizeLoggedModelResponseSchema.parse(parseJson(json)),
};

/** Converts GetExperimentByNameRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetExperimentByNameRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetExperimentByNameRequest): string =>
    jsonBigint.stringify(
      marshalGetExperimentByNameRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetExperimentByNameRequest =>
    unmarshalGetExperimentByNameRequestSchema.parse(parseJson(json)),
};

/** Converts GetExperimentByNameResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetExperimentByNameResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetExperimentByNameResponse): string =>
    jsonBigint.stringify(
      marshalGetExperimentByNameResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetExperimentByNameResponse =>
    unmarshalGetExperimentByNameResponseSchema.parse(parseJson(json)),
};

/** Converts GetExperimentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetExperimentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetExperimentRequest): string =>
    jsonBigint.stringify(marshalGetExperimentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetExperimentRequest =>
    unmarshalGetExperimentRequestSchema.parse(parseJson(json)),
};

/** Converts GetExperimentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetExperimentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetExperimentResponse): string =>
    jsonBigint.stringify(marshalGetExperimentResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetExperimentResponse =>
    unmarshalGetExperimentResponseSchema.parse(parseJson(json)),
};

/** Converts GetIssueDetectionRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetIssueDetectionRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetIssueDetectionRunRequest): string =>
    jsonBigint.stringify(
      marshalGetIssueDetectionRunRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetIssueDetectionRunRequest =>
    unmarshalGetIssueDetectionRunRequestSchema.parse(parseJson(json)),
};

/** Converts GetIssueRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetIssueRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetIssueRequest): string =>
    jsonBigint.stringify(marshalGetIssueRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetIssueRequest =>
    unmarshalGetIssueRequestSchema.parse(parseJson(json)),
};

/** Converts GetLoggedModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetLoggedModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetLoggedModelRequest): string =>
    jsonBigint.stringify(marshalGetLoggedModelRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetLoggedModelRequest =>
    unmarshalGetLoggedModelRequestSchema.parse(parseJson(json)),
};

/** Converts GetLoggedModelResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetLoggedModelResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetLoggedModelResponse): string =>
    jsonBigint.stringify(marshalGetLoggedModelResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetLoggedModelResponse =>
    unmarshalGetLoggedModelResponseSchema.parse(parseJson(json)),
};

/** Converts GetMetricHistoryResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMetricHistoryResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMetricHistoryResponse): string =>
    jsonBigint.stringify(marshalGetMetricHistoryResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMetricHistoryResponse =>
    unmarshalGetMetricHistoryResponseSchema.parse(parseJson(json)),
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

/** Converts InputTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InputTag = {
  /** Returns the JSON of the message. */
  toJson: (message: InputTag): string =>
    jsonBigint.stringify(marshalInputTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InputTag =>
    unmarshalInputTagSchema.parse(parseJson(json)),
};

/** Converts Issue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Issue = {
  /** Returns the JSON of the message. */
  toJson: (message: Issue): string =>
    jsonBigint.stringify(marshalIssueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Issue =>
    unmarshalIssueSchema.parse(parseJson(json)),
};

/** Converts IssueDetectionRun messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IssueDetectionRun = {
  /** Returns the JSON of the message. */
  toJson: (message: IssueDetectionRun): string =>
    jsonBigint.stringify(marshalIssueDetectionRunSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IssueDetectionRun =>
    unmarshalIssueDetectionRunSchema.parse(parseJson(json)),
};

/** Converts IssueTagFilter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IssueTagFilter = {
  /** Returns the JSON of the message. */
  toJson: (message: IssueTagFilter): string =>
    jsonBigint.stringify(marshalIssueTagFilterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IssueTagFilter =>
    unmarshalIssueTagFilterSchema.parse(parseJson(json)),
};

/** Converts ListArtifactsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListArtifactsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListArtifactsRequest): string =>
    jsonBigint.stringify(marshalListArtifactsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListArtifactsRequest =>
    unmarshalListArtifactsRequestSchema.parse(parseJson(json)),
};

/** Converts ListArtifactsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListArtifactsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListArtifactsResponse): string =>
    jsonBigint.stringify(marshalListArtifactsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListArtifactsResponse =>
    unmarshalListArtifactsResponseSchema.parse(parseJson(json)),
};

/** Converts ListExperimentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExperimentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExperimentsRequest): string =>
    jsonBigint.stringify(marshalListExperimentsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExperimentsRequest =>
    unmarshalListExperimentsRequestSchema.parse(parseJson(json)),
};

/** Converts ListExperimentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExperimentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExperimentsResponse): string =>
    jsonBigint.stringify(marshalListExperimentsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExperimentsResponse =>
    unmarshalListExperimentsResponseSchema.parse(parseJson(json)),
};

/** Converts ListMetricHistoryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListMetricHistoryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListMetricHistoryRequest): string =>
    jsonBigint.stringify(marshalListMetricHistoryRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListMetricHistoryRequest =>
    unmarshalListMetricHistoryRequestSchema.parse(parseJson(json)),
};

/** Converts LogBatchRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogBatchRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: LogBatchRequest): string =>
    jsonBigint.stringify(marshalLogBatchRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogBatchRequest =>
    unmarshalLogBatchRequestSchema.parse(parseJson(json)),
};

/** Converts LogBatchResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogBatchResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: LogBatchResponse): string =>
    jsonBigint.stringify(marshalLogBatchResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogBatchResponse =>
    unmarshalLogBatchResponseSchema.parse(parseJson(json)),
};

/** Converts LogInputsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogInputsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: LogInputsRequest): string =>
    jsonBigint.stringify(marshalLogInputsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogInputsRequest =>
    unmarshalLogInputsRequestSchema.parse(parseJson(json)),
};

/** Converts LogInputsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogInputsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: LogInputsResponse): string =>
    jsonBigint.stringify(marshalLogInputsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogInputsResponse =>
    unmarshalLogInputsResponseSchema.parse(parseJson(json)),
};

/** Converts LogLoggedModelParamsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogLoggedModelParamsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: LogLoggedModelParamsRequest): string =>
    jsonBigint.stringify(
      marshalLogLoggedModelParamsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogLoggedModelParamsRequest =>
    unmarshalLogLoggedModelParamsRequestSchema.parse(parseJson(json)),
};

/** Converts LogLoggedModelParamsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogLoggedModelParamsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: LogLoggedModelParamsResponse): string =>
    jsonBigint.stringify(
      marshalLogLoggedModelParamsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogLoggedModelParamsResponse =>
    unmarshalLogLoggedModelParamsResponseSchema.parse(parseJson(json)),
};

/** Converts LogMetricRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogMetricRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: LogMetricRequest): string =>
    jsonBigint.stringify(marshalLogMetricRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogMetricRequest =>
    unmarshalLogMetricRequestSchema.parse(parseJson(json)),
};

/** Converts LogMetricResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogMetricResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: LogMetricResponse): string =>
    jsonBigint.stringify(marshalLogMetricResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogMetricResponse =>
    unmarshalLogMetricResponseSchema.parse(parseJson(json)),
};

/** Converts LogModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: LogModelRequest): string =>
    jsonBigint.stringify(marshalLogModelRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogModelRequest =>
    unmarshalLogModelRequestSchema.parse(parseJson(json)),
};

/** Converts LogModelResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogModelResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: LogModelResponse): string =>
    jsonBigint.stringify(marshalLogModelResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogModelResponse =>
    unmarshalLogModelResponseSchema.parse(parseJson(json)),
};

/** Converts LogOutputsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogOutputsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: LogOutputsRequest): string =>
    jsonBigint.stringify(marshalLogOutputsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogOutputsRequest =>
    unmarshalLogOutputsRequestSchema.parse(parseJson(json)),
};

/** Converts LogOutputsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogOutputsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: LogOutputsResponse): string =>
    jsonBigint.stringify(marshalLogOutputsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogOutputsResponse =>
    unmarshalLogOutputsResponseSchema.parse(parseJson(json)),
};

/** Converts LogParamRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogParamRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: LogParamRequest): string =>
    jsonBigint.stringify(marshalLogParamRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogParamRequest =>
    unmarshalLogParamRequestSchema.parse(parseJson(json)),
};

/** Converts LogParamResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LogParamResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: LogParamResponse): string =>
    jsonBigint.stringify(marshalLogParamResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LogParamResponse =>
    unmarshalLogParamResponseSchema.parse(parseJson(json)),
};

/** Converts LoggedModel messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LoggedModel = {
  /** Returns the JSON of the message. */
  toJson: (message: LoggedModel): string =>
    jsonBigint.stringify(marshalLoggedModelSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LoggedModel =>
    unmarshalLoggedModelSchema.parse(parseJson(json)),
};

/** Converts LoggedModelData messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LoggedModelData = {
  /** Returns the JSON of the message. */
  toJson: (message: LoggedModelData): string =>
    jsonBigint.stringify(marshalLoggedModelDataSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LoggedModelData =>
    unmarshalLoggedModelDataSchema.parse(parseJson(json)),
};

/** Converts LoggedModelInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LoggedModelInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: LoggedModelInfo): string =>
    jsonBigint.stringify(marshalLoggedModelInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LoggedModelInfo =>
    unmarshalLoggedModelInfoSchema.parse(parseJson(json)),
};

/** Converts LoggedModelParameter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LoggedModelParameter = {
  /** Returns the JSON of the message. */
  toJson: (message: LoggedModelParameter): string =>
    jsonBigint.stringify(marshalLoggedModelParameterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LoggedModelParameter =>
    unmarshalLoggedModelParameterSchema.parse(parseJson(json)),
};

/** Converts LoggedModelTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LoggedModelTag = {
  /** Returns the JSON of the message. */
  toJson: (message: LoggedModelTag): string =>
    jsonBigint.stringify(marshalLoggedModelTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LoggedModelTag =>
    unmarshalLoggedModelTagSchema.parse(parseJson(json)),
};

/** Converts Metric messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Metric = {
  /** Returns the JSON of the message. */
  toJson: (message: Metric): string =>
    jsonBigint.stringify(marshalMetricSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Metric =>
    unmarshalMetricSchema.parse(parseJson(json)),
};

/** Converts ModelInput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelInput = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelInput): string =>
    jsonBigint.stringify(marshalModelInputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelInput =>
    unmarshalModelInputSchema.parse(parseJson(json)),
};

/** Converts ModelOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelOutput): string =>
    jsonBigint.stringify(marshalModelOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelOutput =>
    unmarshalModelOutputSchema.parse(parseJson(json)),
};

/** Converts Param messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Param = {
  /** Returns the JSON of the message. */
  toJson: (message: Param): string =>
    jsonBigint.stringify(marshalParamSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Param =>
    unmarshalParamSchema.parse(parseJson(json)),
};

/** Converts RestoreExperimentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RestoreExperimentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RestoreExperimentRequest): string =>
    jsonBigint.stringify(marshalRestoreExperimentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RestoreExperimentRequest =>
    unmarshalRestoreExperimentRequestSchema.parse(parseJson(json)),
};

/** Converts RestoreExperimentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RestoreExperimentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RestoreExperimentResponse): string =>
    jsonBigint.stringify(marshalRestoreExperimentResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RestoreExperimentResponse =>
    unmarshalRestoreExperimentResponseSchema.parse(parseJson(json)),
};

/** Converts RestoreRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RestoreRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RestoreRunRequest): string =>
    jsonBigint.stringify(marshalRestoreRunRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RestoreRunRequest =>
    unmarshalRestoreRunRequestSchema.parse(parseJson(json)),
};

/** Converts RestoreRunResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RestoreRunResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RestoreRunResponse): string =>
    jsonBigint.stringify(marshalRestoreRunResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RestoreRunResponse =>
    unmarshalRestoreRunResponseSchema.parse(parseJson(json)),
};

/** Converts RestoreRunsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RestoreRunsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RestoreRunsRequest): string =>
    jsonBigint.stringify(marshalRestoreRunsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RestoreRunsRequest =>
    unmarshalRestoreRunsRequestSchema.parse(parseJson(json)),
};

/** Converts RestoreRunsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RestoreRunsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RestoreRunsResponse): string =>
    jsonBigint.stringify(marshalRestoreRunsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RestoreRunsResponse =>
    unmarshalRestoreRunsResponseSchema.parse(parseJson(json)),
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

/** Converts RunData messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunData = {
  /** Returns the JSON of the message. */
  toJson: (message: RunData): string =>
    jsonBigint.stringify(marshalRunDataSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunData =>
    unmarshalRunDataSchema.parse(parseJson(json)),
};

/** Converts RunInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: RunInfo): string =>
    jsonBigint.stringify(marshalRunInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunInfo =>
    unmarshalRunInfoSchema.parse(parseJson(json)),
};

/** Converts RunInputs messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunInputs = {
  /** Returns the JSON of the message. */
  toJson: (message: RunInputs): string =>
    jsonBigint.stringify(marshalRunInputsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunInputs =>
    unmarshalRunInputsSchema.parse(parseJson(json)),
};

/** Converts RunTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunTag = {
  /** Returns the JSON of the message. */
  toJson: (message: RunTag): string =>
    jsonBigint.stringify(marshalRunTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunTag =>
    unmarshalRunTagSchema.parse(parseJson(json)),
};

/** Converts SearchExperimentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchExperimentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchExperimentsRequest): string =>
    jsonBigint.stringify(marshalSearchExperimentsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchExperimentsRequest =>
    unmarshalSearchExperimentsRequestSchema.parse(parseJson(json)),
};

/** Converts SearchExperimentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchExperimentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchExperimentsResponse): string =>
    jsonBigint.stringify(marshalSearchExperimentsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchExperimentsResponse =>
    unmarshalSearchExperimentsResponseSchema.parse(parseJson(json)),
};

/** Converts SearchIssuesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchIssuesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchIssuesRequest): string =>
    jsonBigint.stringify(marshalSearchIssuesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchIssuesRequest =>
    unmarshalSearchIssuesRequestSchema.parse(parseJson(json)),
};

/** Converts SearchIssuesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchIssuesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchIssuesResponse): string =>
    jsonBigint.stringify(marshalSearchIssuesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchIssuesResponse =>
    unmarshalSearchIssuesResponseSchema.parse(parseJson(json)),
};

/** Converts SearchLoggedModelsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchLoggedModelsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchLoggedModelsRequest): string =>
    jsonBigint.stringify(marshalSearchLoggedModelsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchLoggedModelsRequest =>
    unmarshalSearchLoggedModelsRequestSchema.parse(parseJson(json)),
};

/** Converts SearchLoggedModelsRequest_Dataset messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchLoggedModelsRequest_Dataset = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchLoggedModelsRequest_Dataset): string =>
    jsonBigint.stringify(
      marshalSearchLoggedModelsRequest_DatasetSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchLoggedModelsRequest_Dataset =>
    unmarshalSearchLoggedModelsRequest_DatasetSchema.parse(parseJson(json)),
};

/** Converts SearchLoggedModelsRequest_OrderBy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchLoggedModelsRequest_OrderBy = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchLoggedModelsRequest_OrderBy): string =>
    jsonBigint.stringify(
      marshalSearchLoggedModelsRequest_OrderBySchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchLoggedModelsRequest_OrderBy =>
    unmarshalSearchLoggedModelsRequest_OrderBySchema.parse(parseJson(json)),
};

/** Converts SearchLoggedModelsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchLoggedModelsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchLoggedModelsResponse): string =>
    jsonBigint.stringify(
      marshalSearchLoggedModelsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchLoggedModelsResponse =>
    unmarshalSearchLoggedModelsResponseSchema.parse(parseJson(json)),
};

/** Converts SearchRunsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchRunsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchRunsRequest): string =>
    jsonBigint.stringify(marshalSearchRunsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchRunsRequest =>
    unmarshalSearchRunsRequestSchema.parse(parseJson(json)),
};

/** Converts SearchRunsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchRunsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchRunsResponse): string =>
    jsonBigint.stringify(marshalSearchRunsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchRunsResponse =>
    unmarshalSearchRunsResponseSchema.parse(parseJson(json)),
};

/** Converts SetExperimentTagRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetExperimentTagRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SetExperimentTagRequest): string =>
    jsonBigint.stringify(marshalSetExperimentTagRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetExperimentTagRequest =>
    unmarshalSetExperimentTagRequestSchema.parse(parseJson(json)),
};

/** Converts SetExperimentTagResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetExperimentTagResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SetExperimentTagResponse): string =>
    jsonBigint.stringify(marshalSetExperimentTagResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetExperimentTagResponse =>
    unmarshalSetExperimentTagResponseSchema.parse(parseJson(json)),
};

/** Converts SetLoggedModelTagsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetLoggedModelTagsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SetLoggedModelTagsRequest): string =>
    jsonBigint.stringify(marshalSetLoggedModelTagsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetLoggedModelTagsRequest =>
    unmarshalSetLoggedModelTagsRequestSchema.parse(parseJson(json)),
};

/** Converts SetLoggedModelTagsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetLoggedModelTagsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SetLoggedModelTagsResponse): string =>
    jsonBigint.stringify(
      marshalSetLoggedModelTagsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetLoggedModelTagsResponse =>
    unmarshalSetLoggedModelTagsResponseSchema.parse(parseJson(json)),
};

/** Converts SetTagRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetTagRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SetTagRequest): string =>
    jsonBigint.stringify(marshalSetTagRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetTagRequest =>
    unmarshalSetTagRequestSchema.parse(parseJson(json)),
};

/** Converts SetTagResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetTagResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SetTagResponse): string =>
    jsonBigint.stringify(marshalSetTagResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetTagResponse =>
    unmarshalSetTagResponseSchema.parse(parseJson(json)),
};

/** Converts UcTraceLocation messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UcTraceLocation = {
  /** Returns the JSON of the message. */
  toJson: (message: UcTraceLocation): string =>
    jsonBigint.stringify(marshalUcTraceLocationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UcTraceLocation =>
    unmarshalUcTraceLocationSchema.parse(parseJson(json)),
};

/** Converts UpdateExperimentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateExperimentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateExperimentRequest): string =>
    jsonBigint.stringify(marshalUpdateExperimentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateExperimentRequest =>
    unmarshalUpdateExperimentRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateExperimentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateExperimentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateExperimentResponse): string =>
    jsonBigint.stringify(marshalUpdateExperimentResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateExperimentResponse =>
    unmarshalUpdateExperimentResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateIssueRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateIssueRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateIssueRequest): string =>
    jsonBigint.stringify(marshalUpdateIssueRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateIssueRequest =>
    unmarshalUpdateIssueRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRunRequest): string =>
    jsonBigint.stringify(marshalUpdateRunRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRunRequest =>
    unmarshalUpdateRunRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateRunResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRunResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRunResponse): string =>
    jsonBigint.stringify(marshalUpdateRunResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRunResponse =>
    unmarshalUpdateRunResponseSchema.parse(parseJson(json)),
};
