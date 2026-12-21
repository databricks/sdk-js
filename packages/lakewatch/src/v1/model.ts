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

/** Compute mode for the datasource's ingestion job. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DatasourceComputeMode = {
  /**
   * Runs the ingestion job in serverless standard performance mode, which
   * enables cost-efficient execution.
   */
  DS_COMPUTE_STANDARD: 'DS_COMPUTE_STANDARD',
  /**
   * Runs the ingestion job in serverless performance-optimized mode, which
   * prioritizes fast startup and execution times.
   */
  DS_COMPUTE_PERFORMANCE_OPTIMIZED: 'DS_COMPUTE_PERFORMANCE_OPTIMIZED',
} as const;
export type DatasourceComputeMode =
  | (typeof DatasourceComputeMode)[keyof typeof DatasourceComputeMode]
  | (string & {});

/** Which fields list responses return for each datasource. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DatasourceView = {
  /**
   * Unset is treated as `DATASOURCE_VIEW_FULL`, preserving the behavior of
   * callers that do not request a view.
   */
  DATASOURCE_VIEW_UNSPECIFIED: 'DATASOURCE_VIEW_UNSPECIFIED',
  /**
   * Returns only the identity and Unity Catalog location fields: `name`, `datasource_id`,
   * `catalog_name`, `schema_name`, `datasource_name`, and `owner`. Other fields, such as
   * `etag`, the ingestion method, `schedule`, and `status`, are omitted.
   */
  DATASOURCE_VIEW_BASIC: 'DATASOURCE_VIEW_BASIC',
  /** Returns the full datasource, including its ingestion method, schedule, and status. */
  DATASOURCE_VIEW_FULL: 'DATASOURCE_VIEW_FULL',
} as const;
export type DatasourceView =
  | (typeof DatasourceView)[keyof typeof DatasourceView]
  | (string & {});

/** Type of a principal (user / SP / system). */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PrincipalType = {
  /** A human user account. */
  REGULAR_USER: 'REGULAR_USER',
  /** A service principal (non-human automation identity). */
  SERVICE_PRINCIPAL: 'SERVICE_PRINCIPAL',
  /** A Databricks-internal system identity acting on the user's behalf. */
  SYSTEM_USER: 'SYSTEM_USER',
} as const;
export type PrincipalType =
  | (typeof PrincipalType)[keyof typeof PrincipalType]
  | (string & {});

/** Signal deduplication mode for a detection rule. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RuleDeduplication = {
  /** Use the default behavior, which deduplicates this rule's signals. */
  DEDUPLICATION_DEFAULT: 'DEDUPLICATION_DEFAULT',
  /** Always deduplicate this rule's signals. */
  DEDUPLICATION_ENABLED: 'DEDUPLICATION_ENABLED',
  /** Never deduplicate this rule's signals. */
  DEDUPLICATION_DISABLED: 'DEDUPLICATION_DISABLED',
} as const;
export type RuleDeduplication =
  | (typeof RuleDeduplication)[keyof typeof RuleDeduplication]
  | (string & {});

/** Maturity of a detection rule. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RuleFidelity = {
  /** Rule is being developed or tested. */
  FIDELITY_DEVELOPMENT: 'FIDELITY_DEVELOPMENT',
  /** Rule is useful for investigation but not yet high-confidence alerting. */
  FIDELITY_INVESTIGATIVE: 'FIDELITY_INVESTIGATIVE',
  /** Rule has medium-confidence signal quality. */
  FIDELITY_MEDIUM: 'FIDELITY_MEDIUM',
  /** Rule has high-confidence signal quality. */
  FIDELITY_HIGH: 'FIDELITY_HIGH',
} as const;
export type RuleFidelity =
  | (typeof RuleFidelity)[keyof typeof RuleFidelity]
  | (string & {});

/** Selects how much of each rule a list response returns. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RuleView = {
  /** Treated as `RULE_VIEW_FULL`. */
  RULE_VIEW_UNSPECIFIED: 'RULE_VIEW_UNSPECIFIED',
  /**
   * Only the rule's identity and Unity Catalog location: `name`, `rule_id`, `catalog_name`,
   * `schema_name`, `rule_name`, and `owner`. The `etag`, detection query, schedule, and status
   * are omitted. Only fully provisioned rules are listed; rules that are still being created or
   * deleted are omitted.
   */
  RULE_VIEW_BASIC: 'RULE_VIEW_BASIC',
  /** The complete `Rule`, including the detection query, schedule, and status. */
  RULE_VIEW_FULL: 'RULE_VIEW_FULL',
} as const;
export type RuleView = (typeof RuleView)[keyof typeof RuleView] | (string & {});

/** File format of the source files that Auto Loader reads. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AutoLoader_Format = {
  /** One JSON document per file, which can span multiple lines. */
  AUTOLOADER_FORMAT_JSON: 'AUTOLOADER_FORMAT_JSON',
  /** Newline-delimited JSON — one document per line. */
  AUTOLOADER_FORMAT_JSONL: 'AUTOLOADER_FORMAT_JSONL',
  /** Comma-separated values. Parsing options are supplied via `format_options`. */
  AUTOLOADER_FORMAT_CSV: 'AUTOLOADER_FORMAT_CSV',
  /** Apache Parquet. */
  AUTOLOADER_FORMAT_PARQUET: 'AUTOLOADER_FORMAT_PARQUET',
  /** XML. Parsing options are supplied via `format_options`. */
  AUTOLOADER_FORMAT_XML: 'AUTOLOADER_FORMAT_XML',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AutoLoader_Format =
  | (typeof AutoLoader_Format)[keyof typeof AutoLoader_Format]
  | (string & {});

/** Describes how a Content Library rule runs. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ContentLibraryRule_RuleType = {
  /** Never sent. The field is left unset instead. */
  RULE_TYPE_UNSPECIFIED: 'RULE_TYPE_UNSPECIFIED',
  /** A rule that runs on a schedule, such as batch SQL or a notebook. */
  SCHEDULED: 'SCHEDULED',
  /** A rule that runs continuously on a stream of incoming data instead of on a schedule. */
  STREAMING: 'STREAMING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ContentLibraryRule_RuleType =
  | (typeof ContentLibraryRule_RuleType)[keyof typeof ContentLibraryRule_RuleType]
  | (string & {});

/** Configured scheduling / existence of the job or pipeline. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ResourceStatus_Lifecycle = {
  /** Exists but is not scheduled (disabled). */
  UNSCHEDULED: 'UNSCHEDULED',
  /** Scheduled / enabled. */
  SCHEDULED: 'SCHEDULED',
  /** Pipeline paused / wrapping job removed, but the definition is preserved. */
  STOPPED: 'STOPPED',
  /** The job or pipeline has been deleted. */
  DELETED: 'DELETED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ResourceStatus_Lifecycle =
  | (typeof ResourceStatus_Lifecycle)[keyof typeof ResourceStatus_Lifecycle]
  | (string & {});

/** Outcome / progress of the most recent (or in-flight) run. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ResourceStatus_RunState = {
  /** The most recent run is currently in progress. */
  RUNNING: 'RUNNING',
  /** The most recent run completed successfully. */
  SUCCEEDED: 'SUCCEEDED',
  /** The most recent run finished with a failure. */
  FAILED: 'FAILED',
  /** The most recent run was canceled before completing. */
  CANCELED: 'CANCELED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ResourceStatus_RunState =
  | (typeof ResourceStatus_RunState)[keyof typeof ResourceStatus_RunState]
  | (string & {});

/**
 * Per-catalog alert-related config. Singleton.
 * Name format: `catalogs/{catalog}/alertConfig`.
 */
export interface AlertConfig {
  name?: string | undefined;
  /**
   * Monotonic version, bumped on each update. Informational; use `etag` for
   * optimistic concurrency.
   */
  version?: bigint | undefined;
  updateTime?: Temporal.Instant | undefined;
  updatedBy?: Principal | undefined;
  /**
   * Opaque entity tag for optimistic concurrency. Returned on every read;
   * pass it back as the Update request's `etag` to make the update
   * conditional on the resource being unchanged.
   */
  etag?: string | undefined;
  /**
   * Window for collating Signals into security alerts. Duration
   * string — compact day/hour/minute/second components, e.g. `1d`, `12h`
   * (see `Schedule.at_least_every` in common.proto for the grammar). Reads
   * return the value as supplied. When unset or empty, the window is `1h`; the window in
   * effect is reported in `effective_default_security_alert_collation_window`.
   */
  defaultSecurityAlertCollationWindow?: string | undefined;
  /**
   * Window for collating SystemEvents into system alerts. Duration
   * string — compact day/hour/minute/second components, e.g. `1d`, `12h`
   * (see `Schedule.at_least_every` in common.proto for the grammar). Reads
   * return the value as supplied. When unset or empty, the window is `1d`; the window in
   * effect is reported in `effective_default_system_alert_collation_window`.
   */
  defaultSystemAlertCollationWindow?: string | undefined;
  /**
   * Export destination for security alerts. When unset, export is off and reads
   * return `{"enabled": false}`.
   */
  securityAlertExportConfig?: ExportConfig | undefined;
  /**
   * Export destination for system alerts. When unset, export is off and reads
   * return `{"enabled": false}`.
   */
  systemAlertExportConfig?: ExportConfig | undefined;
  /**
   * The security alert collation window in effect:
   * `default_security_alert_collation_window` when set, otherwise `1h`.
   */
  effectiveDefaultSecurityAlertCollationWindow?: string | undefined;
  /**
   * The system alert collation window in effect:
   * `default_system_alert_collation_window` when set, otherwise `1d`.
   */
  effectiveDefaultSystemAlertCollationWindow?: string | undefined;
}

/**
 * Ingests files from cloud storage with Auto Loader. Mutually exclusive with
 * `unity_catalog_connection` and `existing_table`.
 */
export interface AutoLoader {
  /** File format of the source files. Required. */
  format?: AutoLoader_Format | undefined;
  /**
   * URI of the source files: a path in a Unity Catalog volume or external location, or a
   * cloud storage URL such as an Amazon S3 path. Required, including when new files are
   * discovered through `queue_url`. Cannot be changed after creation.
   */
  location?: string | undefined;
  /**
   * Format-specific parsing options, passed to Auto Loader. Supported for the CSV, JSON, JSONL,
   * and XML formats, each of which accepts a fixed set of options. The XML format requires the
   * `rowTag` option.
   */
  formatOptions?: Record<string, string> | undefined;
  /**
   * AWS credentials for accessing the source files in Amazon S3, the Amazon SQS queue set in
   * `queue_url`, or both. Set at most one.
   */
  credentials?:
    | {
        $case: 'serviceCredentials';
        /** Name of the Unity Catalog service credential to use. */
        serviceCredentials: string;
      }
    | {
        $case: 'awsSecretScope';
        /**
         * Name of the workspace secret scope that holds the AWS access key ID and secret access key,
         * under the keys `awsAccessKeyId` and `awsSecretAccessKey`.
         */
        awsSecretScope: string;
      }
    | undefined;
  /**
   * Hive-style partition columns to derive from the source file paths. If unset, no partition
   * columns are derived.
   */
  overridePartitionColumns?: string[] | undefined;
  /**
   * Table that stores the raw data before parsers schematize it. Lakewatch manages this table. Do
   * not write to it or alter it. When `status.ingestion_pipeline` is set, this is the pipeline's
   * streaming table. Every Auto Loader datasource writes its raw rows to this table before any
   * parser reads them. The table must be in the datasource's catalog and schema; an omitted
   * `catalog_name` or `schema_name` defaults to them. Cannot be changed after creation. Reads
   * return the value as supplied; the table the data is written to is reported in
   * `effective_raw_table`.
   */
  rawTable?: TableName | undefined;
  /**
   * How to unwrap a transport envelope around the source records before parsing. Supported only
   * for the JSON and JSONL formats. If unset, each source record is treated as one event.
   */
  envelope?: Envelope | undefined;
  /**
   * URL of a customer-managed Amazon SQS queue that receives file-arrival notifications. Set it
   * to discover new files through the queue. If unset, new files are discovered through the
   * file events of the source's Unity Catalog external location when it has them configured,
   * and by directory listing otherwise. Cannot be changed after creation.
   */
  queueUrl?: string | undefined;
  /**
   * The table that the raw data is written to: `raw_table` in the datasource's catalog and
   * schema, under their current Unity Catalog names. Populated on get, create, and update
   * responses.
   */
  effectiveRawTable?: TableName | undefined;
  /**
   * Whether to ingest the files already present at `location` when ingestion
   * first starts. Set true to ingest the existing files and then every new file.
   * Set false, or leave unset, to ingest only files that arrive after the
   * datasource starts. Defaults to false. Cannot be changed after creation.
   * Reads return the value as supplied; the setting in effect is reported in
   * `effective_include_existing_files`.
   */
  includeExistingFiles?: boolean | undefined;
  /**
   * Whether ingestion started with the files already present at `location`. Populated on get,
   * create, and update responses.
   */
  effectiveIncludeExistingFiles?: boolean | undefined;
}

/**
 * A Databricks-authored parser, shared by every customer.
 *
 * Same container-plus-versions shape as the custom `Parser`, and
 * addressed the same way, by UUID. Built-ins are global rather than
 * catalog-scoped, so they carry no owning catalog or schema.
 */
export interface BuiltinParser {
  /** Resource name. Format: `builtin-parsers/{parser_id}`. */
  name?: string | undefined;
  /**
   * The parser's UUID, authored into the built-in's published definition rather
   * than minted per customer, so every workspace addresses the same built-in by
   * the same id. It is the leaf of `name`.
   */
  parserId?: string | undefined;
  /**
   * The built-in's own leaf name, as published in content-marketplace. Stable and
   * human-readable, which is what a UI shows; `name` addresses the resource by id.
   */
  parserName?: string | undefined;
  /**
   * Key/value tags describing this parser, e.g.
   * `cloud_provider=aws` or `log_source=cloudtrail`. A parser may carry up to
   * 32. Filterable on list.
   */
  tags?: ParserTag[] | undefined;
  /** Newest published version number. */
  latestVersion?: bigint | undefined;
}

/**
 * One published version of a built-in parser, carrying the spec.
 *
 * The content pipeline owns versioning, so unlike the custom version there is no
 * authoring principal and no append timestamp here.
 */
export interface BuiltinParserVersion {
  /**
   * Resource name. Format:
   * `builtin-parsers/{parser_id}/versions/{version}`.
   */
  name?: string | undefined;
  /** Version number. */
  version?: bigint | undefined;
  /**
   * The parser spec: the field definitions for this log source, as
   * a YAML document. Read-only; built-in specs are authored by Databricks, so
   * no client-facing size cap is enforced here.
   */
  spec?: string | undefined;
  /**
   * The parent built-in's published leaf name, copied from the container on read.
   * Denormalized so a caller that needs identity alongside the spec reads the
   * version alone rather than the container as well. Populated by
   * `GetBuiltinParserVersion`; List omits it, as List omits `spec`.
   */
  parserName?: string | undefined;
  /**
   * The parent built-in's tags, copied from the container on read. Rendering reads
   * these for connector-specific details, such as the source table a Lakeflow
   * Connect parser reads.
   */
  tags?: ParserTag[] | undefined;
  /** Free-form description of this parser, authored by Databricks. */
  description?: string | undefined;
}

/**
 * Unwraps an AWS CloudWatch Logs delivery envelope: each element of `logEvents`
 * becomes its own row, with the element's `message` parsed as the event body.
 */
export interface CloudWatchLogsEnvelope {
  /**
   * Whether to keep the envelope's `owner`, `logGroup`, and `logStream` values in
   * the `data.lw_header` field of each unwrapped row whose message is a JSON object.
   * A message that is any other JSON value is kept without the field. Must be set
   * explicitly to `true` or `false`.
   */
  headerRetention?: boolean | undefined;
}

/**
 * Catch-all per-catalog config — settings that don't belong to any one
 * resource family. Singleton. Name format: `catalogs/{catalog}/commonConfig`.
 */
export interface CommonConfig {
  name?: string | undefined;
  /**
   * Monotonic version, bumped on each update. Informational; use `etag` for
   * optimistic concurrency.
   */
  version?: bigint | undefined;
  updateTime?: Temporal.Instant | undefined;
  updatedBy?: Principal | undefined;
  /**
   * Opaque entity tag for optimistic concurrency. Returned on every read;
   * pass it back as the Update request's `etag` to make the update
   * conditional on the resource being unchanged.
   */
  etag?: string | undefined;
  /**
   * Whether users may grant permissions on individual resources rather than
   * only at the Folder level.
   */
  perResourcePermissionsEnabled?: boolean | undefined;
}

/**
 * A rule in the Content Library. List omits `template`, while GetContentLibraryRule always
 * returns it.
 */
export interface ContentLibraryRule {
  /** Resource name. Format: `content-library/rules/{content_resource_id}`. */
  name?: string | undefined;
  /** The immutable UUID identifies the authored rule. */
  contentResourceId?: string | undefined;
  /**
   * The rule's authored name in the Content Library. A rule created from it may have a different
   * name.
   */
  resource?: string | undefined;
  /**
   * How the rule runs: on a schedule or on a stream. List includes this field but omits
   * `template.streaming`.
   */
  ruleType?: ContentLibraryRule_RuleType | undefined;
  /** Name shown in the library. */
  displayName?: string | undefined;
  /** Free-form severity label. Unset when no severity is provided. */
  severity?: string | undefined;
  /**
   * MITRE ATT&CK tactics. An independent flattened list, not paired with technique IDs; use
   * `template.mitre` for the authored groupings.
   */
  mitreTactics?: string[] | undefined;
  /** MITRE ATT&CK technique IDs, such as `T1078`. They are flattened independently of `mitre_tactics`. */
  mitreTechniqueIds?: string[] | undefined;
  /** Parser IDs the rule uses. Flat union of the parser IDs in `template.table_parameters`. */
  parserIds?: string[] | undefined;
  /** Template for creating a rule. List omits it; GetContentLibraryRule always returns it. */
  template?: ContentLibraryRuleTemplate | undefined;
  /**
   * Published MITRE ATT&CK technique names. The list is flattened independently from the authored
   * mappings and is not paired by position with `mitre_technique_ids`. Names can be present without
   * IDs. Empty when the publisher indexed no technique names.
   */
  mitreTechniques?: string[] | undefined;
}

/**
 * Fields for creating a rule from a Content Library rule. The rule name and severity are in
 * `ContentLibraryRule.resource` and `ContentLibraryRule.severity`, respectively. Queries may
 * contain `{{table.<name>}}` placeholders.
 */
export interface ContentLibraryRuleTemplate {
  /**
   * Default Unity Catalog catalog of the authored rule. When unset, a client can supply it when
   * creating a rule.
   */
  catalogName?: string | undefined;
  /**
   * Default Unity Catalog schema of the authored rule. When unset, a client can supply it when
   * creating a rule.
   */
  schemaName?: string | undefined;
  /** Signal quality for this rule. */
  fidelity?: RuleFidelity | undefined;
  /**
   * When the rule executes. Set for scheduled rules. A streaming rule carries only `enabled`, and
   * an omitted schedule means enabled.
   */
  schedule?: RuleSchedule | undefined;
  /** The input data the rule operates on. Exactly one source is set. */
  source?:
    | {
        $case: 'batch';
        /** Scheduled detection (also known as batch detection) input. */
        batch: RuleInputBatch;
      }
    | {
        $case: 'streaming';
        /** Native streaming rule input: one source table filtered by one stateless row predicate. */
        streaming: RuleInputStreaming;
      }
    | undefined;
  /** What to record in each signal. */
  output?: RuleOutput | undefined;
  /** Batch-SQL table parameters this rule declares, keyed by placeholder name. */
  tableParameters?: Record<string, ContentLibraryTableParameter> | undefined;
  /** Free-form description. */
  description?: string | undefined;
  /** Free-form rule category. */
  category?: string | undefined;
  /** Long-form description of what this rule detects. */
  objective?: string | undefined;
  /**
   * Up to 64 MITRE ATT&CK mappings, as authored. Each mapping groups a tactic with its technique
   * and sub-technique, which the flattened `mitre_tactics` and `mitre_technique_ids` lists on
   * `ContentLibraryRule` do not keep.
   */
  mitre?: RuleMitreMapping[] | undefined;
  /**
   * Ordered reference URLs carried from the authored rule metadata: at most three, of up to 512
   * characters each.
   */
  references?: string[] | undefined;
  /**
   * Long-form operational guidance carried from the authored rule metadata, of up to 4096
   * characters. Supports Markdown; analysts and the investigation agent follow it when triaging
   * this rule's alerts.
   */
  runbook?: string | undefined;
  /** Free-form key/value annotations carried from the authored rule. */
  annotations?: Record<string, string> | undefined;
  /** Signal deduplication mode. */
  deduplication?: RuleDeduplication | undefined;
  /** Time window for deduplication, such as `1h`, `24h`, `7d`, or `automatic`. */
  deduplicationTimeWindow?: string | undefined;
  /**
   * Time-range configuration for scheduled detections. If unset, the execution time range is
   * extended by a fixed `15m` lookback.
   */
  timerange?: RuleTimeRange | undefined;
  /**
   * If set, the authored rule ships muted: its signals do not open new alerts until the given
   * time. A far-future time marks a signal-only or experimental rule. To keep a created rule
   * muted, a client must send this value to CreateRule.
   */
  suppressUntilTime?: Temporal.Instant | undefined;
}

/** One table placeholder a library rule declares. */
export interface ContentLibraryTableParameter {
  /** Friendly label for the placeholder. */
  displayName?: string | undefined;
  /** Parser IDs whose tables may satisfy this placeholder. Always non-empty. */
  parserIds?: string[] | undefined;
}

/**
 * Reference to the ContentPack (and pack version) a resource was originally
 * installed from.
 */
export interface ContentPackReference {
  /** UUID of the content pack. */
  uuid?: string | undefined;
  /** Pack version the resource was installed from. */
  version?: string | undefined;
}

export interface CreateDatasourceRequest {
  datasource?: Datasource | undefined;
}

/** Request to create a parser and its first version in one call. */
export interface CreateParserRequest {
  /** The parser to create. `spec` and `description` become version 1. */
  parser?: Parser | undefined;
}

/** Request to append a new immutable version to a parser. */
export interface CreateParserVersionRequest {
  /**
   * Resource name of the parser to append a version to. Format:
   * `parsers/{parser_id}`.
   */
  parent?: string | undefined;
  /** The version to append. */
  parserVersion?: ParserVersion | undefined;
}

export interface CreateRuleRequest {
  /**
   * The rule to create. Server-assigned fields (`name`, `rule_id`, timestamps,
   * `etag`, …) are ignored on the request.
   */
  rule?: Rule | undefined;
}

/** Promotes the object in a Cribl event's `_raw` field to the event body. */
export interface CriblEnvelope {
  /** Format-specific configuration for `_raw`. Must be specified explicitly. */
  inputFormat?: CriblEnvelope_InputFormat | undefined;
  /**
   * Whether to retain every field outside `_raw` under `data.lw_header`.
   * The event in `_raw` remains at the root. When retained, this header replaces
   * an existing `lw_header` field in that event. Must be set explicitly.
   */
  headerRetention?: boolean | undefined;
}

/** Format of the event held in `_raw`. Exactly one variant must be set. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CriblEnvelope_InputFormat {
  kind?:
    | {
        $case: 'jsonObject';
        /** `_raw` is already a JSON object. */
        jsonObject: CriblEnvelope_InputFormat_JsonObject;
      }
    | {
        $case: 'jsonString';
        /** `_raw` is a string containing an encoded JSON object. */
        jsonString: CriblEnvelope_InputFormat_JsonString;
      }
    | {
        $case: 'xml';
        /** `_raw` is a single XML event with XML-specific options. */
        xml: CriblEnvelope_InputFormat_Xml;
      }
    | {
        $case: 'csv';
        /** `_raw` is a single CSV row with from_csv options. */
        csv: CriblEnvelope_InputFormat_Csv;
      }
    | undefined;
}

/** `_raw` contains one CSV row. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CriblEnvelope_InputFormat_Csv {
  /** Parsing options supported by the from_csv function. */
  options?: Record<string, string> | undefined;
}

/** `_raw` is already a JSON object. */
// eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-empty-object-type -- Proto-style nested message name.
export interface CriblEnvelope_InputFormat_JsonObject {}

/** `_raw` contains one JSON object encoded as a string. */
// eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-empty-object-type -- Proto-style nested message name.
export interface CriblEnvelope_InputFormat_JsonString {}

/** `_raw` contains one XML event. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CriblEnvelope_InputFormat_Xml {
  /** Auto Loader XML parsing options. */
  options?: Record<string, string> | undefined;
}

/**
 * A Lakewatch datasource: a pipeline that ingests security data and writes it to Unity
 * Catalog tables.
 *
 * What a datasource ingests is defined by its ingestion method (`autoloader`,
 * `unity_catalog_connection`, or `existing_table`), which sets how the data arrives,
 * together with its `parsers`, which define the schemas that the arriving data is matched
 * against and written as.
 */
export interface Datasource {
  /**
   * Resource name of the datasource, in the format `datasources/{datasource_id}`. Unlike the
   * datasource's Unity Catalog location (`catalog_name`, `schema_name`, and `datasource_name`),
   * the name does not change when the datasource or its catalog or schema is renamed in Unity
   * Catalog.
   */
  name?: string | undefined;
  /**
   * Unity Catalog securable ID (a UUID) of the datasource. It never changes, including when the
   * datasource is renamed in Unity Catalog, and is the final segment of `name`.
   */
  datasourceId?: string | undefined;
  /**
   * Name of the Unity Catalog catalog that contains the datasource. Required on create and
   * cannot be changed afterward. Reads return the value as supplied; the catalog's current name
   * is reported in `effective_catalog_name`.
   */
  catalogName?: string | undefined;
  /**
   * Name of the Unity Catalog schema that contains the datasource. Required on create and
   * cannot be changed afterward. Reads return the value as supplied; the schema's current name
   * is reported in `effective_schema_name`.
   */
  schemaName?: string | undefined;
  /**
   * Current name of the Unity Catalog catalog that contains the datasource, which reflects
   * catalog renames without a change to `catalog_name`. Populated on get, create, and update
   * responses; list responses omit it.
   */
  effectiveCatalogName?: string | undefined;
  /**
   * Current name of the Unity Catalog schema that contains the datasource, which reflects
   * schema renames without a change to `schema_name`. Populated on get, create, and update
   * responses; list responses omit it.
   */
  effectiveSchemaName?: string | undefined;
  /**
   * Name of the datasource in Unity Catalog, unique within its schema. Required on create and
   * can be updated within the same catalog and schema. Get synchronizes this field with the
   * current Unity Catalog name, also reported in `effective_datasource_name`.
   */
  datasourceName?: string | undefined;
  /**
   * Current UC leaf name of the datasource (server-owned). Tracks UC renames so
   * callers can observe the live name without having to update the client-owned
   * `datasource_name`; unset until resolved.
   */
  effectiveDatasourceName?: string | undefined;
  /** Free-form description of the datasource. */
  description?: string | undefined;
  /**
   * Version number of the datasource, incremented on each update. Informational only; use
   * `etag` for optimistic concurrency control.
   */
  version?: bigint | undefined;
  createTime?: Temporal.Instant | undefined;
  updateTime?: Temporal.Instant | undefined;
  createdBy?: Principal | undefined;
  updatedBy?: Principal | undefined;
  /**
   * Opaque entity tag for optimistic concurrency control. Returned by get, create, and update
   * responses and by list responses in the `DATASOURCE_VIEW_FULL` view. To make an update
   * conditional on the datasource not having changed since it was read, pass this value as the
   * update request's `etag`. Changes to `status` do not change the etag.
   */
  etag?: string | undefined;
  /** Free-form key-value annotations on the datasource, managed by the client. */
  annotations?: Record<string, string> | undefined;
  /** Unity Catalog owner of the datasource, assigned by the server. Create responses omit it. */
  owner?: Principal | undefined;
  /**
   * The user or service principal that the datasource runs as, given as a user email or
   * service principal application ID. When it is supplied on create or update, the requester
   * must be authorized to run the datasource as that principal, or the request is rejected.
   * When it is omitted on create, the datasource runs as the requester. On update, a mask that
   * includes `run_as_principal` without a value clears it, so the datasource runs as the
   * requester; a mask that omits it keeps the current identity. Reads return the value as
   * supplied; the identity the datasource runs as is reported in `effective_run_as_principal`.
   */
  runAsPrincipal?: string | undefined;
  /**
   * The identity the datasource runs as: the resolved `run_as_principal`, or the requester's
   * identity if `run_as_principal` was omitted on create or cleared on update. Given as a user
   * email or service principal application ID, or as the numeric principal ID if the identity
   * can no longer be resolved. Populated on get, create, and update responses; list responses
   * omit it.
   */
  effectiveRunAsPrincipal?: string | undefined;
  /**
   * How the datasource ingests data. Exactly one ingestion method is required, and it cannot be
   * changed after creation.
   */
  ingestionMethod?:
    | {$case: 'autoloader'; autoloader: AutoLoader}
    | {
        $case: 'unityCatalogConnection';
        unityCatalogConnection: UnityCatalogConnection;
      }
    | {$case: 'existingTable'; existingTable: ExistingTable}
    | undefined;
  /**
   * Parsers that schematize the ingested data. Each record is matched against the parsers in
   * order and written to the parsed table of the first parser that it matches. Existing-table
   * and Unity Catalog connection datasources require at least one parser; an Auto Loader
   * datasource with no parsers writes only its raw table.
   */
  parsers?: ParserRef[] | undefined;
  /**
   * Event recovery settings, returned exactly as supplied, including an omitted or empty stanza.
   * The settings in effect are reported in `effective_event_recovery_queue`.
   */
  eventRecoveryQueue?: EventRecoveryQueue | undefined;
  /**
   * Whether event recovery is in effect, and the table that retains the records the datasource
   * cannot parse or match.
   */
  effectiveEventRecoveryQueue?: EffectiveEventRecoveryQueue | undefined;
  /**
   * Schedule on which the datasource's ingestion job runs. A datasource cannot be paused, so a
   * request that sets `schedule.enabled` to `false` is rejected. Continuous schedules are not
   * supported for Unity Catalog connection datasources. For an existing-table datasource, runs
   * must be no further apart than the shorter of the source table's
   * `delta.deletedFileRetentionDuration` and `delta.logRetentionDuration`.
   */
  schedule?: Schedule | undefined;
  /**
   * Compute mode for the datasource's ingestion job. If unset, the `default_compute_mode` of
   * the catalog's datasource configuration applies, or `DS_COMPUTE_PERFORMANCE_OPTIMIZED` if
   * the catalog has none.
   */
  computeMode?: DatasourceComputeMode | undefined;
  /**
   * Health check settings for the datasource, returned exactly as supplied. Only `no_data_check`
   * is available. A value left unset keeps its default, and `effective_health_checks` reports the
   * settings in effect. A request that changes `no_data_check` while the no-data check is not
   * available in the workspace is rejected. When the datasource is managed by Terraform, an apply
   * whose configuration has no `health_checks` block resets the no-data check to its defaults,
   * replacing settings made in the UI.
   */
  healthChecks?: DatasourceHealth | undefined;
  /**
   * The health check settings in effect for the datasource: the settings in `health_checks`,
   * with the default filled in for each value left unset. Returned only while the no-data check is
   * available in the workspace, and omitted otherwise. A check that is off is still returned, with
   * `enabled` false.
   */
  effectiveHealthChecks?: DatasourceEffectiveHealthChecks | undefined;
  /** Runtime status of the jobs and pipelines that run this datasource. */
  status?: DatasourceStatus | undefined;
  /**
   * ID of the SQL warehouse that runs the checks Lakewatch performs to validate a create or update
   * request, such as source and destination access checks. Required and non-blank on every create
   * and update request except a rename-only PATCH; there is no default warehouse. The requester
   * must be able to use the warehouse. It is not stored, is not returned on reads, and does
   * not affect the compute that runs the ingestion job.
   */
  warehouseId?: string | undefined;
  /**
   * ID of the workspace whose compute runs this datasource's ingestion job and
   * owns its associated resources, such as the storage the ingested data lands
   * in. Server-assigned.
   */
  computeWorkspaceId?: string | undefined;
}

/**
 * Per-catalog datasource-related config. Singleton.
 * Name format: `catalogs/{catalog}/datasourceConfig`.
 */
export interface DatasourceConfig {
  name?: string | undefined;
  /**
   * Monotonic version, bumped on each update. Informational; use `etag` for
   * optimistic concurrency.
   */
  version?: bigint | undefined;
  updateTime?: Temporal.Instant | undefined;
  updatedBy?: Principal | undefined;
  /**
   * Opaque entity tag for optimistic concurrency. Returned on every read;
   * pass it back as the Update request's `etag` to make the update
   * conditional on the resource being unchanged.
   */
  etag?: string | undefined;
  /**
   * Default compute mode applied to datasource ingestion jobs when the
   * individual datasource doesn't override it.
   */
  defaultComputeMode?: DatasourceComputeMode | undefined;
  /**
   * Schema name of the registered folder (in this catalog) that a new datasource
   * is placed in when the request does not specify a schema. Must name a schema
   * registered as a folder. Omit to clear. Reads return the value as supplied; the
   * folder's current schema name is reported in `effective_default_folder`.
   */
  defaultFolder?: string | undefined;
  /**
   * The current schema name of the `default_folder` folder. Tracks UC schema
   * renames. Unset when no default is configured, or when the folder's schema no
   * longer exists or is not visible to the caller.
   */
  effectiveDefaultFolder?: string | undefined;
}

/** The health check settings in effect for a datasource. */
export interface DatasourceEffectiveHealthChecks {
  /**
   * The no-data check settings in effect, with defaults filled in for any value
   * `health_checks.no_data_check` leaves unset.
   */
  noDataCheck?: DatasourceEffectiveNoDataCheck | undefined;
}

/**
 * The no-data check settings in effect for the datasource: the requested settings, with the
 * default filled in for each value left unset.
 */
export interface DatasourceEffectiveNoDataCheck {
  /**
   * Whether the check is on for the datasource. False when the check was turned off, is off by
   * default for the datasource, or is not supported by it. It reports the settings in effect, not
   * whether a check is running right now.
   */
  enabled?: boolean | undefined;
  /**
   * How long the datasource can go without new data before the check reports it: the requested
   * `health_checks.no_data_check.threshold`, or 24 hours if none was requested. Always a whole
   * number of hours.
   */
  threshold?: Temporal.Duration | undefined;
}

/**
 * Health check settings for a datasource. Only the no-data check, configured in `no_data_check`,
 * is available.
 */
export interface DatasourceHealth {
  /**
   * The requested no-data check settings, returned exactly as supplied. A value left unset uses
   * the default that `effective_health_checks.no_data_check` reports.
   */
  noDataCheck?: DatasourceHealthNoDataCheck | undefined;
}

/**
 * Settings for the no-data check. The check runs every hour. It raises a critical system error
 * when the datasource has received no new data for longer than `threshold`, and a medium system
 * error when the check cannot run, for example because it cannot read the datasource's tables.
 * Returned exactly as supplied; the settings in effect are reported in
 * `effective_health_checks.no_data_check`.
 */
export interface DatasourceHealthNoDataCheck {
  /**
   * Whether the check runs. If unset, the datasource keeps its default: on for a supported
   * datasource created after the check became available in its workspace, and off otherwise.
   * Setting it to `true` on a datasource the check does not support is rejected.
   */
  enabled?: boolean | undefined;
  /**
   * How long the datasource can go without new data before the check reports it, measured from
   * the later of the last data received and the datasource's creation. Must be a whole number of
   * hours from 1 to 720 (30 days), inclusive; any other value, including one with minutes or
   * seconds, is rejected. If unset, the threshold is 24 hours. The check reports at its first
   * hourly run after the threshold passes.
   */
  threshold?: Temporal.Duration | undefined;
}

/**
 * Read-only runtime status of a datasource, with the status of each job and pipeline that
 * runs it.
 */
export interface DatasourceStatus {
  /**
   * Status of the datasource's ingestion job. It can be a `SYSTEM_MANAGED` Job. In that case, the
   * datasource's creator and the identity it runs as (`effective_run_as_principal`) have
   * view-only access, and the default Jobs list doesn't show it. Lakewatch can replace this Job,
   * so its `job_id` can change.
   */
  ingestionJob?: ResourceStatus | undefined;
  /**
   * Recorded status of the pipeline that runs the datasource, set once that pipeline exists.
   * `pipeline_id` identifies it, and `lifecycle_state` and `run_state` report its state.
   * `run_state` can be the state of the Job run that starts the pipeline, so it can be `FAILED`
   * for a run that failed before any pipeline update started.
   */
  ingestionPipeline?: ResourceStatus | undefined;
}

export interface DeleteDatasourceRequest {
  name?: string | undefined;
}

/** Request to delete a parser and all of its versions. */
export interface DeleteParserRequest {
  /**
   * Resource name of the parser. Format:
   * `parsers/{parser_id}`.
   */
  name?: string | undefined;
}

/** Request to delete one version of a parser. */
export interface DeleteParserVersionRequest {
  /**
   * Resource name of the version. Format:
   * `parsers/{parser_id}/versions/{version}`,
   * where `{version}` is a version number written without sign or leading zeros,
   * such as `3`. Unlike GetParserVersion, the alias `latest` and forms such as
   * `007` or `+3` are rejected, so a delete always names one fixed version.
   */
  name?: string | undefined;
}

export interface DeleteRuleRequest {
  /** Resource name of the rule to delete. Format: `rules/{rule_id}`. */
  name?: string | undefined;
}

/** Event recovery settings currently in effect for a datasource. */
export interface EffectiveEventRecoveryQueue {
  /**
   * Whether event recovery is in effect for the datasource. False when event recovery is turned
   * off or off by default for the datasource, or when the datasource does not support it. True
   * for a datasource with no parsers even when it retains nothing, as described for
   * `EventRecoveryQueue.enabled`.
   */
  enabled?: boolean | undefined;
  /**
   * Recovery table, assigned when event recovery is first enabled. The table and its records
   * are retained when event recovery is disabled or the datasource is deleted. Turning event
   * recovery on again writes to this table while the datasource stays in the same schema.
   * Renaming the datasource does not change this table's name. Get, create and update report its
   * catalog and schema under their current names, so they follow renames of the datasource's
   * catalog and schema; list reports the names stored when the table was assigned.
   */
  table?: TableName | undefined;
}

/**
 * Unwraps a transport envelope from the source data so that each contained event becomes
 * its own row. Applied when the source data is read, before parsing.
 */
export interface Envelope {
  /** Type of envelope to unwrap. Exactly one type must be set. */
  kind?:
    | {$case: 'jsonArray'; jsonArray: JsonArrayEnvelope}
    | {$case: 'cloudWatchLogs'; cloudWatchLogs: CloudWatchLogsEnvelope}
    | {$case: 'cribl'; cribl: CriblEnvelope}
    | undefined;
}

/**
 * Settings for event recovery, which keeps the records a datasource reads but cannot parse or
 * match in a recovery table, where they can be queried and recovered. The other records continue
 * to their usual tables. Event recovery retains records that no parser matched. On an Auto Loader
 * datasource it also retains malformed records in the JSON, JSONL, CSV and XML formats, and
 * source records that the configured `envelope` could not unwrap.
 */
export interface EventRecoveryQueue {
  /**
   * Whether event recovery retains the records the datasource cannot parse or match. On create,
   * an omitted value defaults to enabled for a datasource that supports event recovery, and to
   * disabled otherwise. On update, clearing this value leaves the saved setting unchanged. A
   * change takes effect on the next ingestion run. Turning event recovery on for a datasource
   * that does not support it is rejected. With no parsers, only an Auto Loader datasource in the
   * JSON, JSONL, CSV or XML format retains records: its malformed records and the records that
   * could not be unwrapped. Any other datasource with no parsers retains nothing.
   */
  enabled?: boolean | undefined;
}

/**
 * Uses an existing Unity Catalog Delta table or view as the datasource's source. Mutually
 * exclusive with `autoloader` and `unity_catalog_connection`.
 */
export interface ExistingTable {
  /**
   * Name of the source table or view. Required on create and cannot be changed.
   * Reads return the value as supplied; the table's current name is reported in
   * `effective_name`.
   */
  name?: string | undefined;
  /**
   * Name of the catalog the existing table lives in. Optional on create and
   * defaults to the datasource's own catalog. Cannot be changed. Reads return
   * the value as supplied; the catalog in use is reported in `effective_catalog`.
   */
  catalog?: string | undefined;
  /**
   * Name of the schema the existing table lives in. Optional, but required when
   * `catalog` is set; supplying `catalog` without `schema` is rejected. Defaults
   * to the datasource's own schema. Cannot be changed. Reads return the value as
   * supplied; the schema in use is reported in `effective_schema`.
   */
  schema?: string | undefined;
  /**
   * Whether to ingest the rows already present in the source table when
   * ingestion first starts. Set true to ingest the existing rows and then every
   * new commit. Set false, or leave unset, to ingest only rows written after the
   * datasource starts. Defaults to false, and must be true for a Delta Sharing
   * source table. Takes effect only at first start and cannot be changed. Reads
   * return the value as supplied.
   */
  includeExistingRows?: boolean | undefined;
  /**
   * Current Unity Catalog catalog name of the source table, resolved from its
   * stable table ID, so a rename of the source table is reported here without
   * changing `catalog`.
   */
  effectiveCatalog?: string | undefined;
  /**
   * Current Unity Catalog schema name of the source table, resolved from its
   * stable table ID.
   */
  effectiveSchema?: string | undefined;
  /**
   * Current Unity Catalog name of the source table, resolved from its stable
   * table ID.
   */
  effectiveName?: string | undefined;
}

/**
 * Configuration for delivering events / alerts to an external destination.
 *
 * Exactly one of the destination variants is set; the server picks it via
 * the `oneof`.
 */
export interface ExportConfig {
  /** Whether export is currently active. */
  enabled?: boolean | undefined;
  destination?:
    | {$case: 'webhook'; webhook: WebhookExportConfig}
    | {$case: 'jira'; jira: JiraExportConfig}
    | {$case: 'tines'; tines: TinesExportConfig}
    | {$case: 'serviceNow'; serviceNow: ServiceNowExportConfig}
    | undefined;
  /**
   * Deprecated and ignored: exports always egress through the request's own
   * workspace. Kept so configs stored by older builds still round-trip.
   */
  workspaceId?: string | undefined;
}

/** Timing for a datasource schedule that runs when new files arrive at the datasource's location. */
export interface FileArrivalSchedule {
  /**
   * Minimum time since the trigger last fired before it starts another run, as a duration string
   * (e.g. `10m`). Must be at least `1m`.
   */
  minTimeBetweenTriggers?: string | undefined;
  /**
   * How long no new files must arrive before a run starts, as a duration string (e.g. `5m`).
   * Each new file restarts the wait. Must be at least `1m` when set; unset means no wait.
   */
  waitAfterLastChange?: string | undefined;
}

export interface GetAlertConfigRequest {
  name?: string | undefined;
}

/** Request for one built-in parser's identity and latest-version pointer. */
export interface GetBuiltinParserRequest {
  /** Resource name. Format: `builtin-parsers/{parser_id}`. */
  name?: string | undefined;
}

/** Request for one version of a built-in parser, including its spec. */
export interface GetBuiltinParserVersionRequest {
  /**
   * Resource name of the version. Format:
   * `builtin-parsers/{parser_id}/versions/{version}`,
   * where `{version}` is either a version number or the alias `latest`.
   */
  name?: string | undefined;
}

export interface GetCommonConfigRequest {
  name?: string | undefined;
}

/** Request for one Content Library rule. */
export interface GetContentLibraryRuleRequest {
  /** Resource name. Format: `content-library/rules/{content_resource_id}`. */
  name?: string | undefined;
}

export interface GetDatasourceConfigRequest {
  name?: string | undefined;
}

export interface GetDatasourceRequest {
  name?: string | undefined;
}

/** Request for one parser's identity and latest-version pointer. */
export interface GetParserRequest {
  /**
   * Resource name of the parser. Format:
   * `parsers/{parser_id}`.
   */
  name?: string | undefined;
}

/** Request for one version of a parser, including its spec. */
export interface GetParserVersionRequest {
  /**
   * Resource name of the version. Format:
   * `parsers/{parser_id}/versions/{version}`,
   * where `{version}` is either a version number or the alias `latest`. `latest`
   * is NOT_FOUND when every version of the parser has been deleted.
   */
  name?: string | undefined;
}

export interface GetRuleConfigRequest {
  name?: string | undefined;
}

export interface GetRuleRequest {
  /** Full resource name of the detection rule, in the form `rules/{rule_id}`. */
  name?: string | undefined;
}

export interface JiraExportConfig {
  /** Jira instance URL (e.g. `https://acme.atlassian.net`). */
  instanceUrl?: string | undefined;
  /** Jira project key the exported issues are created under. */
  projectKey?: string | undefined;
  /** User email paired with the API token for Jira Cloud basic auth. */
  userEmail?: string | undefined;
  /**
   * Default issue type for created tickets (e.g. `Task`, `Incident`). Jira issue creation
   * requires an issue type, so it is validated at config-save time rather than failing the
   * export at Jira later.
   */
  defaultIssueType?: string | undefined;
  /**
   * Three-level Unity Catalog name (`catalog.schema.secret`) of the secret holding
   * the Jira API token, paired with `user_email` as the Jira Cloud basic-auth
   * credential (`email:token`). Only the name is stored; the token is read when an
   * alert is exported, so rotating the secret takes effect without editing this config.
   */
  apiTokenUcSecret?: string | undefined;
}

/** Unwraps a JSON array of events into one row per array element. */
export interface JsonArrayEnvelope {
  /**
   * Name of the root-level key that holds the array of events, for example
   * `Records`. Leave empty or omit when the document itself is a JSON array.
   * Nested paths are not supported.
   */
  path?: string | undefined;
}

/** Request to list a built-in parser's published versions. */
export interface ListBuiltinParserVersionsRequest {
  /**
   * Resource name of the built-in parser whose versions are listed.
   * Format: `builtin-parsers/{parser_id}`.
   */
  parent?: string | undefined;
  /**
   * Maximum number of results to return in one page. If unset or 0, at most 100 versions
   * are returned. The maximum allowed value is 1000.
   */
  pageSize?: number | undefined;
  /**
   * Page token from a previous `ListBuiltinParserVersions` response, used to fetch the
   * next page of results.
   */
  pageToken?: string | undefined;
}

/** A page of built-in version metadata, without the specs. */
export interface ListBuiltinParserVersionsResponse {
  /** Version metadata only, oldest first, without the spec. */
  builtinParserVersions?: BuiltinParserVersion[] | undefined;
  /**
   * Opaque token for fetching the next page; pass it as `page_token` on the next call.
   * It is empty when there are no more results.
   */
  nextPageToken?: string | undefined;
}

/** Request to list the built-in parsers Databricks publishes. */
export interface ListBuiltinParsersRequest {
  /**
   * Maximum number of results to return in one page. This is a best-effort upper
   * bound, not a guarantee: the server may return fewer items than requested (even
   * zero) while more results still exist. If unset or 0, the server picks a default.
   */
  pageSize?: number | undefined;
  /**
   * Page token from a previous `ListBuiltinParsers` response, used to fetch the next
   * page of results.
   */
  pageToken?: string | undefined;
  /**
   * AIP-160 filter expression. Built-ins are filterable by their `tags`; the
   * exact tag-filter grammar is defined by the server.
   */
  filter?: string | undefined;
}

/** A page of built-in parsers, without their specs. */
export interface ListBuiltinParsersResponse {
  /**
   * Summary rows: the container fields only, without the spec. Read a spec with
   * `GetBuiltinParserVersion`.
   */
  builtinParsers?: BuiltinParser[] | undefined;
  /**
   * Opaque token for fetching the next page; pass it as `page_token` on the next
   * call. It is empty only when there are no more results. Page size is best-effort,
   * so a short or even empty page does not mean the end; keep paging until this
   * token is empty, which is the only reliable end-of-results signal.
   */
  nextPageToken?: string | undefined;
}

/** Request to list Content Library rules. */
export interface ListContentLibraryRulesRequest {
  /**
   * Maximum number of rules to return. 0 uses the server default, and a value above 1000 is
   * coerced to 1000. The server may return fewer.
   */
  pageSize?: number | undefined;
  /** Page token from a previous ListContentLibraryRules response. */
  pageToken?: string | undefined;
}

/** A page of Content Library rules. */
export interface ListContentLibraryRulesResponse {
  /** Contains the rules on this page. List omits `template`. */
  contentLibraryRules?: ContentLibraryRule[] | undefined;
  /** Cursor for the next page, absent on the final page. */
  nextPageToken?: string | undefined;
}

export interface ListDatasourcesRequest {
  /**
   * Maximum number of results to return in one page. This is a best-effort upper
   * bound, not a guarantee: the server may return fewer items than requested (even
   * zero) while more results still exist. If unset or 0, the server picks a default.
   */
  pageSize?: number | undefined;
  pageToken?: string | undefined;
  /**
   * Filter expression that restricts the results to datasources with a given name, for example
   * `datasource_name = "my_source"`. Only a single exact-match comparison on `datasource_name`
   * is supported, and it matches the datasource's current Unity Catalog name, which reads report
   * in `effective_datasource_name`. Filtered results are returned in a single page.
   */
  filter?: string | undefined;
  /**
   * Name of the Unity Catalog catalog to list datasources from. Required; each request lists the
   * datasources of a single catalog.
   */
  catalogName?: string | undefined;
  /**
   * Name of a Unity Catalog schema in `catalog_name`. Optional; if set, only the datasources in
   * this schema are returned, and if omitted, the datasources in all schemas of the catalog are
   * returned.
   */
  schemaName?: string | undefined;
  /**
   * Which fields to return for each datasource. Defaults to `DATASOURCE_VIEW_FULL`.
   * `DATASOURCE_VIEW_BASIC` returns only the identity and Unity Catalog location fields.
   */
  view?: DatasourceView | undefined;
}

export interface ListDatasourcesResponse {
  datasources?: Datasource[] | undefined;
  /**
   * Opaque token for fetching the next page; pass it as `page_token` on the next
   * call. It is empty only when there are no more results. Page size is best-effort,
   * so a short or even empty page does not mean the end; keep paging until this
   * token is empty, which is the only reliable end-of-results signal.
   */
  nextPageToken?: string | undefined;
}

/** Request to list a parser's versions. */
export interface ListParserVersionsRequest {
  /**
   * Resource name of the parser whose versions are listed. Format:
   * `parsers/{parser_id}`.
   */
  parent?: string | undefined;
  /**
   * Maximum number of results to return in one page. This is a best-effort upper
   * bound, not a guarantee: the server may return fewer items than requested (even
   * zero) while more results still exist. If unset or 0, the server picks a default.
   */
  pageSize?: number | undefined;
  /**
   * Page token from a previous `ListParserVersions` response, used to fetch the next
   * page of results. Send the same `parent` when requesting later pages; a token from a
   * request for a different parser is rejected.
   */
  pageToken?: string | undefined;
}

/** A page of version metadata, without the specs. */
export interface ListParserVersionsResponse {
  /**
   * Version metadata only, oldest first, without the spec. Each row's
   * `create_time` and `created_by` are that version's own.
   */
  parserVersions?: ParserVersion[] | undefined;
  /**
   * Opaque token for fetching the next page; pass it as `page_token` on the next
   * call. It is empty only when there are no more results. Page size is best-effort,
   * so a short or even empty page does not mean the end; keep paging until this
   * token is empty, which is the only reliable end-of-results signal.
   */
  nextPageToken?: string | undefined;
}

/**
 * Request to list the parsers in a UC catalog, optionally narrowed by schema
 * and/or an exact `parser_name` filter.
 */
export interface ListParsersRequest {
  /**
   * Maximum number of results to return in one page. This is a best-effort upper
   * bound, not a guarantee: the server may return fewer items than requested (even
   * zero) while more results still exist. If unset or 0, the server picks a default.
   */
  pageSize?: number | undefined;
  /**
   * Page token from a previous `ListParsers` response, used to fetch the next page of
   * results. Send the other request fields unchanged when requesting later pages; a
   * token from a request with different fields is rejected.
   */
  pageToken?: string | undefined;
  /** AIP-160 filter expression. Parsers are filterable by `parser_name`. */
  filter?: string | undefined;
  /**
   * Name of the parent UC catalog to list parsers from. Required:
   * List is scoped to a single catalog, mirroring the Unity Catalog
   * tables/functions APIs, which take catalog_name as a request field (bound to
   * a query parameter) rather than a catalog path segment.
   */
  catalogName?: string | undefined;
  /**
   * Name of the parent UC schema. Optional: when set, results are narrowed to
   * this schema; when omitted, parsers across all schemas in
   * `catalog_name` are returned.
   */
  schemaName?: string | undefined;
}

/** A page of parsers, without their specs. */
export interface ListParsersResponse {
  /**
   * Summary rows: the container fields only, without the spec. Read a spec with
   * `GetParserVersion`.
   */
  parsers?: Parser[] | undefined;
  /**
   * Opaque token for fetching the next page; pass it as `page_token` on the next
   * call. It is empty only when there are no more results. Page size is best-effort,
   * so a short or even empty page does not mean the end; keep paging until this
   * token is empty, which is the only reliable end-of-results signal.
   */
  nextPageToken?: string | undefined;
}

export interface ListRulesRequest {
  /**
   * Maximum number of rules to return. The server may return fewer. If unset
   * or 0, the server picks a default page size.
   */
  pageSize?: number | undefined;
  /**
   * Page token from a previous `ListRules` response, used to fetch the next
   * page of results.
   */
  pageToken?: string | undefined;
  /**
   * Filter expression that restricts the results, such as `rule_name = "my_rule"` to return
   * only the rule with that name. The name is matched against the current UC name, which
   * reads report in `effective_rule_name`.
   */
  filter?: string | undefined;
  /** Name of the Unity Catalog catalog to list rules from. Required. */
  catalogName?: string | undefined;
  /**
   * Name of a Unity Catalog schema in `catalog_name`. If set, only rules in this schema are
   * returned. If unset, rules in all schemas of the catalog are returned.
   */
  schemaName?: string | undefined;
  /**
   * How much of each rule to return. Defaults to `RULE_VIEW_FULL`. `RULE_VIEW_BASIC` returns
   * only each rule's identity and Unity Catalog location.
   */
  view?: RuleView | undefined;
}

export interface ListRulesResponse {
  /** The rules in this page of results. */
  rules?: Rule[] | undefined;
  /**
   * Token to pass as `page_token` in a subsequent `ListRules` call to fetch the
   * next page, or empty when there are no more results.
   */
  nextPageToken?: string | undefined;
}

/**
 * A customer-authored, versioned contract describing the fields of an ingested
 * log source.
 *
 * The parser is a container: it carries the identity and a pointer to the
 * newest version. Specs live on the immutable `ParserVersion` children, so one
 * parser can be attached to many data sources and each attachment pins a
 * version.
 */
export interface Parser {
  /**
   * Resource name. Format: `parsers/{parser_id}`, where the leaf is the
   * immutable server-assigned UUID. Create-time placement names are stored
   * separately and do not affect the resource name.
   */
  name?: string | undefined;
  /**
   * The parser's server-assigned UUID. It is not currently a UC securable ID,
   * is immutable for the life of the resource, is the leaf of `name`, and is
   * returned by CreateParser.
   */
  parserId?: string | undefined;
  /**
   * Name of the parent UC catalog, set on create. Reads return the value as
   * supplied; the current UC catalog name is reported in
   * `effective_catalog_name`.
   */
  catalogName?: string | undefined;
  /**
   * Name of the parent UC schema, set on create. Reads return the value as
   * supplied; the current UC schema name is reported in `effective_schema_name`.
   */
  schemaName?: string | undefined;
  /**
   * Client-supplied parser name, stored as supplied and fixed at create time.
   * Must be a valid UC identifier. A custom parser is not currently a UC securable
   * and this field has no rename path.
   */
  parserName?: string | undefined;
  /**
   * Newest version of this parser. Read its spec by passing this to
   * `GetParserVersion`, or by using the `latest` alias. Absent when every version
   * has been deleted.
   */
  latestVersion?: bigint | undefined;
  /** When the parser was created. */
  createTime?: Temporal.Instant | undefined;
  /**
   * The principal that created this parser. Each version records its own
   * `created_by`.
   */
  createdBy?: Principal | undefined;
  /**
   * The principal that owns this parser. Server-set from the authenticated
   * creator, never supplied by the client. Beta reads by UUID perform no
   * authorization. Owner-gated write RPCs are outside this API's current
   * implementation scope.
   */
  owner?: Principal | undefined;
  /**
   * The current name of the parser's UC catalog. Tracks UC renames; when the
   * current name cannot be looked up, the name as of the parser's last write.
   */
  effectiveCatalogName?: string | undefined;
  /**
   * The current name of the parser's UC schema. Tracks UC renames; when the
   * current name cannot be looked up, the name as of the parser's last write.
   */
  effectiveSchemaName?: string | undefined;
  /**
   * Spec of version 1, as a YAML document. Accepted only by `CreateParser`; read
   * a version's spec with `GetParserVersion`.
   */
  spec?: string | undefined;
  /**
   * Description of version 1. Accepted only by `CreateParser`; read a version's
   * description with `GetParserVersion`.
   */
  description?: string | undefined;
}

/**
 * Reference to a parser that the datasource uses. Each parser defines the schema of the
 * parsed table that it writes.
 */
export interface ParserRef {
  /** Identifier of the parser. Stable across renames, unlike a parser name. */
  id?: string | undefined;
  /** Version of the parser to use, given as an explicit version number. */
  version?: string | undefined;
  /**
   * Table that this parser's data is written to. The table must be in the datasource's catalog
   * and schema. If unset, the table name is derived from the parser name. Reads return the value
   * as supplied; the table the data is written to is reported in `effective_target_table`.
   */
  targetTable?: TableName | undefined;
  /**
   * The table this parser's data is written to: `target_table` when supplied, otherwise the
   * table derived from the datasource's catalog and schema and the parser name. Fixed once
   * resolved, so a later parser rename does not move it. Populated on get, create, and update
   * responses with the resolved table.
   */
  effectiveTargetTable?: TableName | undefined;
}

/**
 * A key/value tag on a built-in parser, e.g. `key = "cloud_provider"`,
 * `value = "aws"`. Key/value pairs match the tag shape used across Databricks
 * (MLflow, model-serving endpoints, clusters) rather than a bare string list.
 */
export interface ParserTag {
  /**
   * The tag key, e.g. `cloud_provider`. Required: a keyless tag cannot be
   * filtered on and is meaningless.
   */
  key?: string | undefined;
  /** The tag value, e.g. `aws`. */
  value?: string | undefined;
}

/**
 * One immutable version of a parser, carrying the spec.
 *
 * Immutable: an edit creates a new version rather than mutating an existing
 * one, so a data source that pins a version is never affected. Version numbers
 * are never reused, including after a delete.
 */
export interface ParserVersion {
  /**
   * Resource name. Format:
   * `parsers/{parser_id}/versions/{version}`.
   */
  name?: string | undefined;
  /** Version number, assigned by the server when the version is appended. */
  version?: bigint | undefined;
  /**
   * The field definitions for this log source, as a YAML document. Validated on
   * write, so an invalid spec is never stored.
   */
  spec?: string | undefined;
  /** When this version was appended. */
  createTime?: Temporal.Instant | undefined;
  /** The principal that appended this version. */
  createdBy?: Principal | undefined;
  /** Free-form description of this version, set when the version is created. */
  description?: string | undefined;
  /**
   * The parent parser's name, copied from the container on read. Denormalized so a
   * caller that needs identity alongside the spec reads the version alone rather
   * than the container as well. Populated by `GetParserVersion`; List omits it, as
   * List omits `spec`.
   */
  parserName?: string | undefined;
}

/**
 * A principal — user or service-principal — used as the value type for
 * `created_by` / `updated_by` / `assignee` etc. across v2 resources.
 */
export interface Principal {
  /** User / service-principal ID. */
  id?: string | undefined;
  /** Whether this principal is a regular user, service principal, or system principal. */
  principalType?: PrincipalType | undefined;
  /** Email (regular users only). */
  email?: string | undefined;
  /** Display name (user or SP name). */
  displayName?: string | undefined;
}

/**
 * Read-only runtime status of one job or pipeline backing a resource.
 *
 * Shared across resources: a Rule's job or pipeline, a Datasource's ingestion job,
 * health-check job or ingestion pipeline, and a data model's pipeline and the job that runs it.
 *
 * Two orthogonal axes are modeled separately: `lifecycle_state` (is it configured / does it
 * still exist) and `run_state` (what the most recent or in-flight run did).
 *
 * Every field that holds a `ResourceStatus` is OUTPUT_ONLY at its use site
 * (Datasource, Rule and data model statuses), so the
 * inner fields don't repeat the annotation.
 */
export interface ResourceStatus {
  /**
   * ID of the Databricks Job behind this status. When `pipeline_id` is also set, this is the Job
   * that starts the pipeline.
   */
  jobId?: string | undefined;
  /**
   * Scheduling lifecycle of the resource's underlying job/pipeline: whether it
   * is unscheduled, scheduled, stopped, or deleted. Distinct from `run_state`,
   * which reports the outcome of the most recent run.
   */
  lifecycleState?: ResourceStatus_Lifecycle | undefined;
  runState?: ResourceStatus_RunState | undefined;
  /**
   * Most recent error message or inactive event recovery capture diagnostic, if any.
   * A capture diagnostic does not change the job or pipeline's `run_state`.
   */
  lastErrorMessage?: string | undefined;
  createTime?: Temporal.Instant | undefined;
  /** When the most recent run started. Pairs with `run_state = RUNNING`. */
  lastStartTime?: Temporal.Instant | undefined;
  /** When the most recent run completed. Pairs with `run_state = SUCCEEDED`. */
  lastCompleteTime?: Temporal.Instant | undefined;
  lastStatusChangeTime?: Temporal.Instant | undefined;
  /** ID of the pipeline behind this status. Unset when only a Job backs it. */
  pipelineId?: string | undefined;
}

/**
 * A Lakewatch detection rule: a query that evaluates ingested data and generates a signal for
 * each match. Each rule is a securable in a Unity Catalog schema.
 */
export interface Rule {
  /**
   * Resource name, in the form `rules/{rule_id}`. Assigned by the server on create; required
   * on update.
   */
  name?: string | undefined;
  /**
   * Unity Catalog securable UUID of the rule, and the last segment of `name`. Never changes,
   * including when the rule's catalog or schema is renamed.
   */
  ruleId?: string | undefined;
  /**
   * Name of the Unity Catalog catalog that contains the rule. Required. Cannot be changed after
   * creation. Reads return the value as supplied; the catalog's current name is reported in
   * `effective_catalog_name`.
   */
  catalogName?: string | undefined;
  /**
   * Name of the Unity Catalog schema that contains the rule. Required. Cannot be changed after
   * creation. Reads return the value as supplied; the schema's current name is reported in
   * `effective_schema_name`.
   */
  schemaName?: string | undefined;
  /**
   * Current name of the Unity Catalog catalog that contains the rule. Reflects catalog renames,
   * which do not change `catalog_name`. Unset until resolved.
   */
  effectiveCatalogName?: string | undefined;
  /**
   * Current name of the Unity Catalog schema that contains the rule. Reflects schema renames,
   * which do not change `schema_name`. Unset until resolved.
   */
  effectiveSchemaName?: string | undefined;
  /**
   * Name of the rule within its Unity Catalog schema. Required on create; can be updated
   * within the same catalog and schema. Get synchronizes this field with the current Unity Catalog
   * name, also reported in `effective_rule_name`.
   */
  ruleName?: string | undefined;
  /**
   * Current UC leaf name of the rule (server-owned). Tracks UC renames so callers
   * can observe the live name without having to update the client-owned
   * `rule_name`; unset until resolved.
   */
  effectiveRuleName?: string | undefined;
  /** Free-form description. */
  description?: string | undefined;
  /**
   * Monotonic version, bumped on each update. Informational; use `etag` for
   * optimistic concurrency.
   */
  version?: bigint | undefined;
  /** Time the rule was created. */
  createTime?: Temporal.Instant | undefined;
  /** Time the rule was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /** Principal that created the rule. */
  createdBy?: Principal | undefined;
  /** Principal that last updated the rule. */
  updatedBy?: Principal | undefined;
  /**
   * Opaque entity tag for optimistic concurrency. Content-version ETags change on
   * user edits and remain stable across runtime status updates.
   */
  etag?: string | undefined;
  /** Free-form client-managed key/value annotations. */
  annotations?: Record<string, string> | undefined;
  /** Unity Catalog owner of the rule. Assigned by the server. Populated by `GetRule`. */
  owner?: Principal | undefined;
  /**
   * The principal whose identity this rule's job runs as, given as a
   * user email or service-principal application ID. When supplied on
   * create/update, Lakewatch resolves the principal, records it on the rule, and
   * creates the delegation to run as that principal — the requester must be
   * authorized to delegate to it, or the request is rejected. When omitted on
   * create, the requester's own identity is used. An update whose mask does not
   * include `run_as_principal` keeps the current identity, and the requester must
   * still be authorized to delegate to it; an editor who is not must supply a
   * run_as_principal they can delegate to (for example, their own identity), or
   * clear it, either of which reassigns the rule. An update that only enables or
   * disables the rule (changes `schedule.enabled` and nothing else) does not
   * require delegate permission and keeps the current identity. Enabling the rule
   * still requires the current identity to have the access the rule needs to run,
   * or the request is rejected. An update whose mask includes
   * `run_as_principal` but supplies no value clears it: the rule then runs as the
   * requester, exactly as when it is omitted on create. Reads return the value as
   * supplied; the identity the rule runs as is reported in
   * `effective_run_as_principal`.
   */
  runAsPrincipal?: string | undefined;
  /**
   * The identity this rule's job runs as: the resolved `run_as_principal`, or the
   * requester's identity when it was omitted on create or cleared on update. The value is a user
   * email or service-principal application ID, falling back to the numeric principal ID if that
   * identity can no longer be resolved. Populated on single-rule reads (get/create/update); list
   * responses omit it.
   */
  effectiveRunAsPrincipal?: string | undefined;
  /** Free-form rule category. */
  category?: string | undefined;
  /**
   * Free-form severity label, such as `Informational`, `Medium`, `High`, or
   * `Critical`.
   */
  severity?: string | undefined;
  /** Signal quality for this rule. */
  fidelity?: RuleFidelity | undefined;
  /** Long-form description of what this rule detects. */
  objective?: string | undefined;
  /** Up to 64 MITRE ATT&CK mappings, producing at most 192 flattened alert tags. */
  mitre?: RuleMitreMapping[] | undefined;
  /** Signal deduplication mode. */
  deduplication?: RuleDeduplication | undefined;
  /** Time window for deduplication, such as `1h`, `24h`, `7d`, or `automatic`. */
  deduplicationTimeWindow?: string | undefined;
  /**
   * When the rule executes. Required for scheduled rules. A streaming rule accepts only
   * `enabled`, and an omitted schedule means enabled.
   */
  schedule?: RuleSchedule | undefined;
  /** The input data the rule operates on. Exactly one source is required. */
  source?:
    | {
        $case: 'batch';
        /** Scheduled detection (also known as batch detection) input. */
        batch: RuleInputBatch;
      }
    | {
        $case: 'streaming';
        /**
         * Native streaming rule input: one source table filtered by one stateless row predicate.
         * Permanent field number; must not be renumbered.
         */
        streaming: RuleInputStreaming;
      }
    | undefined;
  /** What to record in each signal. */
  output?: RuleOutput | undefined;
  /** Read-only lifecycle status. */
  status?: ResourceStatus | undefined;
  /** If set, this rule's signals do not open new alerts until the given time. */
  suppressUntilTime?: Temporal.Instant | undefined;
  /** Reference to the content pack this rule was originally installed from. */
  originalContentPack?: ContentPackReference | undefined;
  /**
   * ID of the workspace whose compute runs this rule's jobs and owns its
   * associated resources, such as the SQL warehouse a scheduled detection runs on.
   * Server-assigned; a rule's warehouse can only be changed from this workspace.
   */
  computeWorkspaceId?: string | undefined;
  /** Immutable UUIDv4 identifying the authored content resource installed as this rule. */
  contentResourceId?: string | undefined;
  /**
   * Ordered reference URLs carried from the authored rule metadata. A maximum of three references
   * of up to 512 characters each is supported. Requests exceeding these limits are rejected.
   */
  references?: string[] | undefined;
  /**
   * Long-form operational guidance carried from the authored rule metadata. Supports up to 4096
   * characters. Requests exceeding this limit are rejected. Supports Markdown; analysts and the
   * investigation agent follow it when triaging this rule's alerts.
   */
  runbook?: string | undefined;
  /**
   * Time-range configuration for scheduled detections. If unset, the execution time range is
   * extended by a fixed `15m` lookback.
   */
  timerange?: RuleTimeRange | undefined;
}

/**
 * Per-catalog rule-related config. Singleton.
 * Name format: `catalogs/{catalog}/ruleConfig`.
 */
export interface RuleConfig {
  name?: string | undefined;
  /**
   * Monotonic version, bumped on each update. Informational; use `etag` for
   * optimistic concurrency.
   */
  version?: bigint | undefined;
  updateTime?: Temporal.Instant | undefined;
  updatedBy?: Principal | undefined;
  /**
   * Opaque entity tag for optimistic concurrency. Returned on every read;
   * pass it back as the Update request's `etag` to make the update
   * conditional on the resource being unchanged.
   */
  etag?: string | undefined;
  /** Default schedule for rules that don't specify one. */
  defaultSchedule?: RuleSchedule | undefined;
  /**
   * Available detection categories a rule can be tagged with. Reads return the
   * value as supplied. When empty, rules can be tagged with the default categories:
   * `Static Signature`, `Fuzzy Signature`, `Behavioral`, `Statistical`, and
   * `Learning (AI/ML)`. The categories in effect are reported in
   * `effective_detection_categories`.
   */
  detectionCategories?: string[] | undefined;
  /**
   * Default duration string for signal deduplication when a rule
   * doesn't override it — compact day/hour/minute/second components, e.g.
   * `5d`, `1h`. Reads return the value as supplied; there is no server default,
   * so it is unset until set. An empty value clears it.
   */
  defaultSignalCollationWindow?: string | undefined;
  /**
   * Schema name of the registered folder (in this catalog) that a new rule is
   * placed in when the request does not specify a schema. Must name a schema
   * registered as a folder. Omit to clear. Reads return the value as supplied; the
   * folder's current schema name is reported in `effective_default_folder`.
   */
  defaultFolder?: string | undefined;
  /**
   * The detection categories in effect: `detection_categories` when set,
   * otherwise the default categories.
   */
  effectiveDetectionCategories?: string[] | undefined;
  /**
   * The current schema name of the `default_folder` folder. Tracks UC schema
   * renames. Unset when no default is configured, or when the folder's schema no
   * longer exists or is not visible to the caller.
   */
  effectiveDefaultFolder?: string | undefined;
}

/** Input for a scheduled detection (also known as batch detection). */
export interface RuleInputBatch {
  /** How the scheduled detection's input is produced. Exactly one shape is required. */
  shape?:
    | {
        $case: 'sql';
        /** SQL query evaluated as the rule input. */
        sql: RuleInputBatchSql;
      }
    | {
        $case: 'custom';
        /**
         * Custom-notebook user function. The output is used as input data for the
         * rule.
         */
        custom: RuleInputCustomNotebook;
      }
    | undefined;
  /** SQL warehouse that runs this scheduled detection. */
  warehouseId?: string | undefined;
}

/** SQL query input for a scheduled detection. */
export interface RuleInputBatchSql {
  /**
   * Default catalog used to resolve unqualified identifiers in `query`. If
   * unset, the rule's `catalog_name` is used.
   */
  defaultCatalogName?: string | undefined;
  /**
   * Default schema used to resolve unqualified identifiers in `query`. If
   * unset, the rule's `schema_name` is used.
   */
  defaultSchemaName?: string | undefined;
  /** SQL query evaluated as the rule input. */
  query?: string | undefined;
}

/** Reference to a custom-user-function notebook for scheduled detection input. */
export interface RuleInputCustomNotebook {
  /**
   * Fully-qualified notebook path, or a path relative to the configured base
   * notebook directory.
   */
  notebook?: string | undefined;
  /** Optional arguments supplied when invoking the custom function. */
  options?: Record<string, string> | undefined;
}

/**
 * Native V2 streaming input for a detection rule: one Delta table and one stateless
 * row predicate. The complete source row is preserved as event context.
 */
export interface RuleInputStreaming {
  /** Source table whose rows are evaluated. */
  source?: StreamingSource | undefined;
  /** Row predicate that selects matching rows. */
  predicate?: StreamingPredicate | undefined;
}

/** MITRE ATT&CK mapping for a detection rule. */
export interface RuleMitreMapping {
  /**
   * Structured framework that organizes adversary behaviors, such as
   * `mitre-attack`.
   */
  taxonomy?: string | undefined;
  /** Adversary objective during this attack, such as `Command and Control`. */
  tactic?: string | undefined;
  /** MITRE technique ID, such as `T1078`. */
  techniqueId?: string | undefined;
  /** Human-readable MITRE technique name. */
  technique?: string | undefined;
  /** MITRE sub-technique ID, such as `T1078.001`. */
  subTechniqueId?: string | undefined;
  /** Human-readable MITRE sub-technique name. */
  subTechnique?: string | undefined;
}

/** What to record in each signal that this rule generates. */
export interface RuleOutput {
  /**
   * Signal summary. May contain SQL expressions in braces that the
   * server substitutes from the input row.
   */
  summary?: string | undefined;
  /**
   * Key/value context to record from the input row. Values may contain SQL
   * expressions in braces.
   */
  context?: Record<string, string> | undefined;
  /**
   * If true, also record every column of the triggering input row. Custom
   * context wins on key collision.
   */
  defaultContext?: boolean | undefined;
  /** Column in the rule output that holds the event timestamp. */
  eventTimeColumn?: string | undefined;
}

/**
 * Defines when a detection rule executes.
 *
 * A scheduled detection sets exactly one of `at_least_every` or `cron_expression`. A streaming
 * rule runs continuously and sets no timing; it accepts only `enabled`, and an omitted schedule
 * means enabled. The server rejects any other combination. `enabled` is orthogonal to the timing.
 */
export interface RuleSchedule {
  timing?:
    | {
        $case: 'atLeastEvery';
        /**
         * Defines the minimum cadence as a duration string. It may contain components
         * for days, hours, minutes, and seconds (e.g. `5d`, `5d3h`, `3d2h5m12s`,
         * `12m16s`).
         */
        atLeastEvery: string;
      }
    | {
        $case: 'cronExpression';
        /** Defines the schedule using a Quartz cron expression. */
        cronExpression: string;
      }
    | undefined;
  /**
   * Deprecated: use the rule's top-level `enabled`. Whether the rule is active; defaults to true.
   * While both are accepted, the two always hold the same value.
   */
  enabled?: boolean | undefined;
}

/** Time-range configuration for a scheduled detection. */
export interface RuleTimeRange {
  /**
   * Extends the start of the execution time range by a compact duration with integer
   * days, hours, minutes, and seconds in that order, such as `1h30m` or `15m`.
   * Zero duration disables extension. Unset or empty uses a fixed `15m` at execution
   * time. Only the start moves; the end is unchanged. Has no effect on a detection
   * query that does not use `IN_TIMERANGE`. Values must fit signed 64-bit microseconds.
   */
  extendLookback?: string | undefined;
}

/**
 * Defines when a recurring job executes.
 *
 * Exactly one of the timing modes (`at_least_every`, `cron_expression`,
 * `continuous`, `file_arrival`) must be set; combining them or setting none is
 * rejected by the server. `compute_group` and `enabled` are orthogonal to the
 * timing.
 */
export interface Schedule {
  timing?:
    | {
        $case: 'atLeastEvery';
        /**
         * Duration string defining the minimum cadence. May contain components
         * for days, hours, minutes, seconds (e.g. `5d`, `5d3h`, `3d2h5m12s`,
         * `12m16s`).
         */
        atLeastEvery: string;
      }
    | {
        $case: 'cronExpression';
        /** Quartz cron expression. */
        cronExpression: string;
      }
    | {
        $case: 'continuous';
        /** Run continuously (sentinel — must be `true` when set in this branch). */
        continuous: boolean;
      }
    | {
        $case: 'fileArrival';
        /**
         * Run when new files arrive at the datasource's location. Only Auto Loader datasource
         * schedules accept this timing. The source must be a Unity Catalog volume or external location.
         * The request is rejected when Lakewatch finds file events unavailable on that external
         * location. A successful request doesn't prove that file events are delivered. It cannot be
         * combined with `autoloader.queue_url` or `autoloader.aws_secret_scope`. If file events stop
         * working later, the Jobs file arrival trigger lists the folder to decide when to start a run,
         * and Lakewatch raises an alert on the datasource. Exceeding the folder's listing limit fails
         * the check, so no run starts until a check succeeds. Auto Loader keeps discovering files as it
         * did when the datasource was saved, so a run that reads file events can fail until they work
         * again.
         */
        fileArrival: FileArrivalSchedule;
      }
    | undefined;
  /**
   * `dedicated`, `inherited`, `automatic`, or a custom group name. Reads return
   * the value as supplied. A rule whose schedule omits it runs on `dedicated`.
   */
  computeGroup?: string | undefined;
  /** Whether the job is scheduled to run. Defaults to true. */
  enabled?: boolean | undefined;
}

/**
 * ServiceNow destination. Alerts are delivered to the instance's Table API,
 * authorized by an OAuth 2.0 client-credentials token minted from the registered
 * application's client ID and secret.
 */
export interface ServiceNowExportConfig {
  /**
   * ServiceNow instance ID — the host label only, not the full URL. For an
   * instance reachable at `https://acme.service-now.com`, this is `acme`.
   */
  instanceId?: string | undefined;
  /**
   * OAuth client ID of the registered ServiceNow application. An identifier rather
   * than secret material — ServiceNow shows it on the application record — so it
   * is stored and read back verbatim.
   */
  clientId?: string | undefined;
  /**
   * Three-level Unity Catalog name (`catalog.schema.secret`) of the secret holding
   * the OAuth client secret. Only the name is stored; the secret is read when an alert
   * is exported, so rotating it takes effect without editing this config.
   */
  clientSecretUcSecret?: string | undefined;
}

/** Stateless row predicate for a streaming detection rule. */
export interface StreamingPredicate {
  /**
   * A SQL expression suitable for a WHERE clause, not a SELECT query. Evaluated
   * per input row; only stateless, row-local expressions are accepted.
   */
  expression?: string | undefined;
}

/** Source Delta table for a streaming detection rule. */
export interface StreamingSource {
  /** Fully-qualified Unity Catalog table in `catalog.schema.table` form. */
  table?: string | undefined;
}

/**
 * A fully-qualified Unity Catalog table reference by catalog / schema / table
 * name.
 */
export interface TableName {
  /** Name of the parent Unity Catalog catalog. */
  catalogName?: string | undefined;
  /** Name of the parent Unity Catalog schema. */
  schemaName?: string | undefined;
  /** Unity Catalog table name. */
  tableName?: string | undefined;
}

/**
 * Tines destination. Alerts are delivered to a Tines webhook action, authorized
 * by a secret sent in the `Authorization` header.
 */
export interface TinesExportConfig {
  /**
   * Tines webhook action URL, typically of the form
   * `https://<tenant>.tines.com/webhook/<path>`. Any HTTPS host is accepted, so
   * that a Tines tenant on a custom domain works.
   *
   * The secret is sent as a header, so it must not be embedded in the URL: a
   * trailing secret path segment (`/webhook/<path>/<secret>`) and a `secret`
   * query parameter are both rejected. API-path-prefix URLs (`/api/public/...`)
   * are not supported.
   */
  webhookUri?: string | undefined;
  /**
   * Three-level Unity Catalog name (`catalog.schema.secret`) of the secret holding the Tines
   * webhook secret. Only the name is stored; the secret is read when an alert is exported, so
   * rotating it takes effect without editing this config. Required: without it the destination
   * would be an unauthenticated endpoint.
   */
  webhookSecretUcSecret?: string | undefined;
  /**
   * Whether a later change to an already-exported alert is delivered too, as a second
   * `lakewatch.alert.updated` event to the same webhook action (a close is such an update,
   * carrying a terminal `alert_state`). Creation export is unaffected either way.
   *
   * Opt-in, and unset means off: Tines is an event transport rather than a system whose record is
   * edited in place, so an update is an extra event the receiving story has to correlate to the
   * alert it already handled. A destination configured before this event existed must not start
   * receiving more without its owner asking.
   */
  exportUpdates?: boolean | undefined;
}

/**
 * Ingests data through a managed connector that uses a Unity Catalog connection. Mutually
 * exclusive with `autoloader` and `existing_table`.
 */
export interface UnityCatalogConnection {
  /** Name of the Unity Catalog connection to ingest through. */
  connectionName?: string | undefined;
  /**
   * Connector type of the connection, such as `SLACK_AUDIT_LOGS`. Resolved by the server from
   * `connection_name` through Unity Catalog; not accepted as input.
   */
  connector?: string | undefined;
  /** Free-form key-value configuration for the managed ingestion pipeline. */
  configuration?: Record<string, string> | undefined;
  /**
   * Earliest source event time to ingest. Leave unset to start at creation time, with no
   * history backfilled. Rejected if in the future, beyond the connector's history window, or
   * for a connector without start-time support. Takes effect only at first start and cannot
   * be changed. Reads return the value as supplied; the start time ingestion uses is reported
   * in `effective_start_time`.
   */
  startTime?: Temporal.Instant | undefined;
  /**
   * The start time ingestion uses: the supplied `start_time`, or the creation time when it was
   * omitted. Always populated.
   */
  effectiveStartTime?: Temporal.Instant | undefined;
  /**
   * Whether to ingest retained history, supported by `box_audit_logs` and
   * `crowdstrike_event_stream`. New datasources default to false and start at first ingestion;
   * true backfills retained events. Existing datasources without a stored choice keep the
   * connector's default. Cannot be changed after creation.
   */
  ingestHistoricalData?: boolean | undefined;
}

export interface UpdateAlertConfigRequest {
  alertConfig?: AlertConfig | undefined;
  updateMask?: FieldMask<AlertConfig> | undefined;
  /**
   * Optimistic-concurrency precondition: if set and it does not match the
   * resource's current `etag`, the update is rejected as a conflict (HTTP 409).
   */
  etag?: string | undefined;
}

export interface UpdateCommonConfigRequest {
  commonConfig?: CommonConfig | undefined;
  updateMask?: FieldMask<CommonConfig> | undefined;
  /**
   * Optimistic-concurrency precondition: if set and it does not match the
   * resource's current `etag`, the update is rejected as a conflict (HTTP 409).
   */
  etag?: string | undefined;
}

export interface UpdateDatasourceConfigRequest {
  datasourceConfig?: DatasourceConfig | undefined;
  updateMask?: FieldMask<DatasourceConfig> | undefined;
  /**
   * Optimistic-concurrency precondition: if set and it does not match the
   * resource's current `etag`, the update is rejected as a conflict (HTTP 409).
   */
  etag?: string | undefined;
}

export interface UpdateDatasourceRequest {
  datasource?: Datasource | undefined;
  updateMask?: FieldMask<Datasource> | undefined;
  /**
   * Optimistic-concurrency precondition: if set to a non-empty value that does
   * not match the resource's current `etag`, the update is rejected as a
   * conflict (HTTP 409). Omit this field or send an empty string to update
   * unconditionally.
   */
  etag?: string | undefined;
}

export interface UpdateRuleConfigRequest {
  ruleConfig?: RuleConfig | undefined;
  updateMask?: FieldMask<RuleConfig> | undefined;
  /**
   * Optimistic-concurrency precondition: if set and it does not match the
   * resource's current `etag`, the update is rejected as a conflict (HTTP 409).
   */
  etag?: string | undefined;
}

export interface UpdateRuleRequest {
  /**
   * The rule with its new field values. `rule.name` identifies the rule to
   * update.
   */
  rule?: Rule | undefined;
  /** The set of fields to update. Only fields named in the mask are modified. */
  updateMask?: FieldMask<Rule> | undefined;
  /**
   * Optimistic-concurrency token from the latest read. A non-empty token that
   * does not match the current `etag` rejects the update as a conflict (HTTP 409).
   * Omit this field or provide an empty string to update unconditionally.
   */
  etag?: string | undefined;
}

export interface WebhookExportConfig {
  /**
   * Webhook destination the server POSTs payloads to, in plaintext. Userinfo
   * (`user:password@`) is sent as HTTP Basic auth, but anyone who can read this config sees it:
   * prefer `basic_auth_uc_secret`. Userinfo is refused when `basic_auth_uc_secret` is set, and may be
   * refused in a workspace that no longer accepts it.
   */
  url?: string | undefined;
  /**
   * Whether a later change to an already-exported alert is delivered too, as a second
   * `lakewatch.alert.updated` event to the same webhook URL (a close is such an update, carrying a
   * terminal `alert_state`). Creation export is unaffected either way.
   *
   * Opt-in, and unset means off: a webhook is an event transport rather than a system whose record
   * is edited in place, so an update is an extra event the receiving consumer has to correlate to
   * the alert it already handled. A destination configured before this event existed must not start
   * receiving more without its owner asking.
   */
  exportUpdates?: boolean | undefined;
}

export const unmarshalAlertConfigSchema: z.ZodType<AlertConfig> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_security_alert_collation_window: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_system_alert_collation_window: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    security_alert_export_config: z
      .lazy(() => unmarshalExportConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    system_alert_export_config: z
      .lazy(() => unmarshalExportConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    effective_default_security_alert_collation_window: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_default_system_alert_collation_window: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    updateTime: d.update_time,
    updatedBy: d.updated_by,
    etag: d.etag,
    defaultSecurityAlertCollationWindow:
      d.default_security_alert_collation_window,
    defaultSystemAlertCollationWindow: d.default_system_alert_collation_window,
    securityAlertExportConfig: d.security_alert_export_config,
    systemAlertExportConfig: d.system_alert_export_config,
    effectiveDefaultSecurityAlertCollationWindow:
      d.effective_default_security_alert_collation_window,
    effectiveDefaultSystemAlertCollationWindow:
      d.effective_default_system_alert_collation_window,
  }));

export const unmarshalAutoLoaderSchema: z.ZodType<AutoLoader> = z
  .object({
    format: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    location: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    format_options: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    service_credentials: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    aws_secret_scope: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    override_partition_columns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    raw_table: z
      .lazy(() => unmarshalTableNameSchema)
      .nullish()
      .transform(v => v ?? undefined),
    envelope: z
      .lazy(() => unmarshalEnvelopeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    queue_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_raw_table: z
      .lazy(() => unmarshalTableNameSchema)
      .nullish()
      .transform(v => v ?? undefined),
    include_existing_files: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    effective_include_existing_files: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.service_credentials, d.aws_secret_scope].filter(v => v !== undefined)
        .length <= 1,
    {message: 'AutoLoader.Credentials: multiple oneof members set'}
  )
  .transform(d => ({
    format: d.format,
    location: d.location,
    formatOptions: d.format_options,
    credentials:
      d.service_credentials !== undefined
        ? {
            $case: 'serviceCredentials' as const,
            serviceCredentials: d.service_credentials,
          }
        : d.aws_secret_scope !== undefined
          ? {
              $case: 'awsSecretScope' as const,
              awsSecretScope: d.aws_secret_scope,
            }
          : undefined,
    overridePartitionColumns: d.override_partition_columns,
    rawTable: d.raw_table,
    envelope: d.envelope,
    queueUrl: d.queue_url,
    effectiveRawTable: d.effective_raw_table,
    includeExistingFiles: d.include_existing_files,
    effectiveIncludeExistingFiles: d.effective_include_existing_files,
  }));

export const unmarshalBuiltinParserSchema: z.ZodType<BuiltinParser> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parser_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parser_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalParserTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
    latest_version: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    parserId: d.parser_id,
    parserName: d.parser_name,
    tags: d.tags,
    latestVersion: d.latest_version,
  }));

export const unmarshalBuiltinParserVersionSchema: z.ZodType<BuiltinParserVersion> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      spec: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parser_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.lazy(() => unmarshalParserTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      version: d.version,
      spec: d.spec,
      parserName: d.parser_name,
      tags: d.tags,
      description: d.description,
    }));

export const unmarshalCloudWatchLogsEnvelopeSchema: z.ZodType<CloudWatchLogsEnvelope> =
  z
    .object({
      header_retention: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      headerRetention: d.header_retention,
    }));

export const unmarshalCommonConfigSchema: z.ZodType<CommonConfig> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    per_resource_permissions_enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    updateTime: d.update_time,
    updatedBy: d.updated_by,
    etag: d.etag,
    perResourcePermissionsEnabled: d.per_resource_permissions_enabled,
  }));

export const unmarshalContentLibraryRuleSchema: z.ZodType<ContentLibraryRule> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      content_resource_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      rule_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      severity: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      mitre_tactics: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      mitre_technique_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      parser_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      template: z
        .lazy(() => unmarshalContentLibraryRuleTemplateSchema)
        .nullish()
        .transform(v => v ?? undefined),
      mitre_techniques: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      contentResourceId: d.content_resource_id,
      resource: d.resource,
      ruleType: d.rule_type,
      displayName: d.display_name,
      severity: d.severity,
      mitreTactics: d.mitre_tactics,
      mitreTechniqueIds: d.mitre_technique_ids,
      parserIds: d.parser_ids,
      template: d.template,
      mitreTechniques: d.mitre_techniques,
    }));

export const unmarshalContentLibraryRuleTemplateSchema: z.ZodType<ContentLibraryRuleTemplate> =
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
      fidelity: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schedule: z
        .lazy(() => unmarshalRuleScheduleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      batch: z
        .lazy(() => unmarshalRuleInputBatchSchema)
        .nullish()
        .transform(v => v ?? undefined),
      streaming: z
        .lazy(() => unmarshalRuleInputStreamingSchema)
        .nullish()
        .transform(v => v ?? undefined),
      output: z
        .lazy(() => unmarshalRuleOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      table_parameters: z
        .record(
          z.string(),
          z.lazy(() => unmarshalContentLibraryTableParameterSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      category: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      objective: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      mitre: z
        .array(z.lazy(() => unmarshalRuleMitreMappingSchema))
        .nullish()
        .transform(v => v ?? undefined),
      references: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      runbook: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      annotations: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      deduplication: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      deduplication_time_window: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      timerange: z
        .lazy(() => unmarshalRuleTimeRangeSchema)
        .nullish()
        .transform(v => v ?? undefined),
      suppress_until_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d => [d.batch, d.streaming].filter(v => v !== undefined).length <= 1,
      {message: 'ContentLibraryRuleTemplate.Source: multiple oneof members set'}
    )
    .transform(d => ({
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      fidelity: d.fidelity,
      schedule: d.schedule,
      source:
        d.batch !== undefined
          ? {$case: 'batch' as const, batch: d.batch}
          : d.streaming !== undefined
            ? {$case: 'streaming' as const, streaming: d.streaming}
            : undefined,
      output: d.output,
      tableParameters: d.table_parameters,
      description: d.description,
      category: d.category,
      objective: d.objective,
      mitre: d.mitre,
      references: d.references,
      runbook: d.runbook,
      annotations: d.annotations,
      deduplication: d.deduplication,
      deduplicationTimeWindow: d.deduplication_time_window,
      timerange: d.timerange,
      suppressUntilTime: d.suppress_until_time,
    }));

export const unmarshalContentLibraryTableParameterSchema: z.ZodType<ContentLibraryTableParameter> =
  z
    .object({
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parser_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      displayName: d.display_name,
      parserIds: d.parser_ids,
    }));

export const unmarshalContentPackReferenceSchema: z.ZodType<ContentPackReference> =
  z
    .object({
      uuid: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      uuid: d.uuid,
      version: d.version,
    }));

export const unmarshalCreateDatasourceRequestSchema: z.ZodType<CreateDatasourceRequest> =
  z
    .object({
      datasource: z
        .lazy(() => unmarshalDatasourceSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      datasource: d.datasource,
    }));

export const unmarshalCreateParserRequestSchema: z.ZodType<CreateParserRequest> =
  z
    .object({
      parser: z
        .lazy(() => unmarshalParserSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parser: d.parser,
    }));

export const unmarshalCreateParserVersionRequestSchema: z.ZodType<CreateParserVersionRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parser_version: z
        .lazy(() => unmarshalParserVersionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      parserVersion: d.parser_version,
    }));

export const unmarshalCreateRuleRequestSchema: z.ZodType<CreateRuleRequest> = z
  .object({
    rule: z
      .lazy(() => unmarshalRuleSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    rule: d.rule,
  }));

export const unmarshalCriblEnvelopeSchema: z.ZodType<CriblEnvelope> = z
  .object({
    input_format: z
      .lazy(() => unmarshalCriblEnvelope_InputFormatSchema)
      .nullish()
      .transform(v => v ?? undefined),
    header_retention: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    inputFormat: d.input_format,
    headerRetention: d.header_retention,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCriblEnvelope_InputFormatSchema: z.ZodType<CriblEnvelope_InputFormat> =
  z
    .object({
      json_object: z
        .lazy(() => unmarshalCriblEnvelope_InputFormat_JsonObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
      json_string: z
        .lazy(() => unmarshalCriblEnvelope_InputFormat_JsonStringSchema)
        .nullish()
        .transform(v => v ?? undefined),
      xml: z
        .lazy(() => unmarshalCriblEnvelope_InputFormat_XmlSchema)
        .nullish()
        .transform(v => v ?? undefined),
      csv: z
        .lazy(() => unmarshalCriblEnvelope_InputFormat_CsvSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.json_object, d.json_string, d.xml, d.csv].filter(
          v => v !== undefined
        ).length <= 1,
      {message: 'CriblEnvelope_InputFormat.Kind: multiple oneof members set'}
    )
    .transform(d => ({
      kind:
        d.json_object !== undefined
          ? {$case: 'jsonObject' as const, jsonObject: d.json_object}
          : d.json_string !== undefined
            ? {$case: 'jsonString' as const, jsonString: d.json_string}
            : d.xml !== undefined
              ? {$case: 'xml' as const, xml: d.xml}
              : d.csv !== undefined
                ? {$case: 'csv' as const, csv: d.csv}
                : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCriblEnvelope_InputFormat_CsvSchema: z.ZodType<CriblEnvelope_InputFormat_Csv> =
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

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCriblEnvelope_InputFormat_JsonObjectSchema: z.ZodType<CriblEnvelope_InputFormat_JsonObject> =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCriblEnvelope_InputFormat_JsonStringSchema: z.ZodType<CriblEnvelope_InputFormat_JsonString> =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCriblEnvelope_InputFormat_XmlSchema: z.ZodType<CriblEnvelope_InputFormat_Xml> =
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

export const unmarshalDatasourceSchema: z.ZodType<Datasource> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    datasource_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    datasource_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_datasource_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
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
    created_by: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    annotations: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_as_principal: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_run_as_principal: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    autoloader: z
      .lazy(() => unmarshalAutoLoaderSchema)
      .nullish()
      .transform(v => v ?? undefined),
    unity_catalog_connection: z
      .lazy(() => unmarshalUnityCatalogConnectionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    existing_table: z
      .lazy(() => unmarshalExistingTableSchema)
      .nullish()
      .transform(v => v ?? undefined),
    parsers: z
      .array(z.lazy(() => unmarshalParserRefSchema))
      .nullish()
      .transform(v => v ?? undefined),
    event_recovery_queue: z
      .lazy(() => unmarshalEventRecoveryQueueSchema)
      .nullish()
      .transform(v => v ?? undefined),
    effective_event_recovery_queue: z
      .lazy(() => unmarshalEffectiveEventRecoveryQueueSchema)
      .nullish()
      .transform(v => v ?? undefined),
    schedule: z
      .lazy(() => unmarshalScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    compute_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    health_checks: z
      .lazy(() => unmarshalDatasourceHealthSchema)
      .nullish()
      .transform(v => v ?? undefined),
    effective_health_checks: z
      .lazy(() => unmarshalDatasourceEffectiveHealthChecksSchema)
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalDatasourceStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    compute_workspace_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.autoloader, d.unity_catalog_connection, d.existing_table].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'Datasource.IngestionMethod: multiple oneof members set'}
  )
  .transform(d => ({
    name: d.name,
    datasourceId: d.datasource_id,
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    effectiveCatalogName: d.effective_catalog_name,
    effectiveSchemaName: d.effective_schema_name,
    datasourceName: d.datasource_name,
    effectiveDatasourceName: d.effective_datasource_name,
    description: d.description,
    version: d.version,
    createTime: d.create_time,
    updateTime: d.update_time,
    createdBy: d.created_by,
    updatedBy: d.updated_by,
    etag: d.etag,
    annotations: d.annotations,
    owner: d.owner,
    runAsPrincipal: d.run_as_principal,
    effectiveRunAsPrincipal: d.effective_run_as_principal,
    ingestionMethod:
      d.autoloader !== undefined
        ? {$case: 'autoloader' as const, autoloader: d.autoloader}
        : d.unity_catalog_connection !== undefined
          ? {
              $case: 'unityCatalogConnection' as const,
              unityCatalogConnection: d.unity_catalog_connection,
            }
          : d.existing_table !== undefined
            ? {$case: 'existingTable' as const, existingTable: d.existing_table}
            : undefined,
    parsers: d.parsers,
    eventRecoveryQueue: d.event_recovery_queue,
    effectiveEventRecoveryQueue: d.effective_event_recovery_queue,
    schedule: d.schedule,
    computeMode: d.compute_mode,
    healthChecks: d.health_checks,
    effectiveHealthChecks: d.effective_health_checks,
    status: d.status,
    warehouseId: d.warehouse_id,
    computeWorkspaceId: d.compute_workspace_id,
  }));

export const unmarshalDatasourceConfigSchema: z.ZodType<DatasourceConfig> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_compute_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_folder: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_default_folder: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    updateTime: d.update_time,
    updatedBy: d.updated_by,
    etag: d.etag,
    defaultComputeMode: d.default_compute_mode,
    defaultFolder: d.default_folder,
    effectiveDefaultFolder: d.effective_default_folder,
  }));

export const unmarshalDatasourceEffectiveHealthChecksSchema: z.ZodType<DatasourceEffectiveHealthChecks> =
  z
    .object({
      no_data_check: z
        .lazy(() => unmarshalDatasourceEffectiveNoDataCheckSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      noDataCheck: d.no_data_check,
    }));

export const unmarshalDatasourceEffectiveNoDataCheckSchema: z.ZodType<DatasourceEffectiveNoDataCheck> =
  z
    .object({
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      threshold: z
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
    })
    .transform(d => ({
      enabled: d.enabled,
      threshold: d.threshold,
    }));

export const unmarshalDatasourceHealthSchema: z.ZodType<DatasourceHealth> = z
  .object({
    no_data_check: z
      .lazy(() => unmarshalDatasourceHealthNoDataCheckSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    noDataCheck: d.no_data_check,
  }));

export const unmarshalDatasourceHealthNoDataCheckSchema: z.ZodType<DatasourceHealthNoDataCheck> =
  z
    .object({
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      threshold: z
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
    })
    .transform(d => ({
      enabled: d.enabled,
      threshold: d.threshold,
    }));

export const unmarshalDatasourceStatusSchema: z.ZodType<DatasourceStatus> = z
  .object({
    ingestion_job: z
      .lazy(() => unmarshalResourceStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ingestion_pipeline: z
      .lazy(() => unmarshalResourceStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    ingestionJob: d.ingestion_job,
    ingestionPipeline: d.ingestion_pipeline,
  }));

export const unmarshalDeleteDatasourceRequestSchema: z.ZodType<DeleteDatasourceRequest> =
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

export const unmarshalDeleteParserRequestSchema: z.ZodType<DeleteParserRequest> =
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

export const unmarshalDeleteParserVersionRequestSchema: z.ZodType<DeleteParserVersionRequest> =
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

export const unmarshalDeleteRuleRequestSchema: z.ZodType<DeleteRuleRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalEffectiveEventRecoveryQueueSchema: z.ZodType<EffectiveEventRecoveryQueue> =
  z
    .object({
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      table: z
        .lazy(() => unmarshalTableNameSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      enabled: d.enabled,
      table: d.table,
    }));

export const unmarshalEnvelopeSchema: z.ZodType<Envelope> = z
  .object({
    json_array: z
      .lazy(() => unmarshalJsonArrayEnvelopeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cloud_watch_logs: z
      .lazy(() => unmarshalCloudWatchLogsEnvelopeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cribl: z
      .lazy(() => unmarshalCriblEnvelopeSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.json_array, d.cloud_watch_logs, d.cribl].filter(v => v !== undefined)
        .length <= 1,
    {message: 'Envelope.Kind: multiple oneof members set'}
  )
  .transform(d => ({
    kind:
      d.json_array !== undefined
        ? {$case: 'jsonArray' as const, jsonArray: d.json_array}
        : d.cloud_watch_logs !== undefined
          ? {
              $case: 'cloudWatchLogs' as const,
              cloudWatchLogs: d.cloud_watch_logs,
            }
          : d.cribl !== undefined
            ? {$case: 'cribl' as const, cribl: d.cribl}
            : undefined,
  }));

export const unmarshalEventRecoveryQueueSchema: z.ZodType<EventRecoveryQueue> =
  z
    .object({
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      enabled: d.enabled,
    }));

export const unmarshalExistingTableSchema: z.ZodType<ExistingTable> = z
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
    include_existing_rows: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    effective_catalog: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    catalog: d.catalog,
    schema: d.schema,
    includeExistingRows: d.include_existing_rows,
    effectiveCatalog: d.effective_catalog,
    effectiveSchema: d.effective_schema,
    effectiveName: d.effective_name,
  }));

export const unmarshalExportConfigSchema: z.ZodType<ExportConfig> = z
  .object({
    enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    webhook: z
      .lazy(() => unmarshalWebhookExportConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    jira: z
      .lazy(() => unmarshalJiraExportConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    tines: z
      .lazy(() => unmarshalTinesExportConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    service_now: z
      .lazy(() => unmarshalServiceNowExportConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    workspace_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.webhook, d.jira, d.tines, d.service_now].filter(v => v !== undefined)
        .length <= 1,
    {message: 'ExportConfig.Destination: multiple oneof members set'}
  )
  .transform(d => ({
    enabled: d.enabled,
    destination:
      d.webhook !== undefined
        ? {$case: 'webhook' as const, webhook: d.webhook}
        : d.jira !== undefined
          ? {$case: 'jira' as const, jira: d.jira}
          : d.tines !== undefined
            ? {$case: 'tines' as const, tines: d.tines}
            : d.service_now !== undefined
              ? {$case: 'serviceNow' as const, serviceNow: d.service_now}
              : undefined,
    workspaceId: d.workspace_id,
  }));

export const unmarshalFileArrivalScheduleSchema: z.ZodType<FileArrivalSchedule> =
  z
    .object({
      min_time_between_triggers: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      wait_after_last_change: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      minTimeBetweenTriggers: d.min_time_between_triggers,
      waitAfterLastChange: d.wait_after_last_change,
    }));

export const unmarshalGetAlertConfigRequestSchema: z.ZodType<GetAlertConfigRequest> =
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

export const unmarshalGetBuiltinParserRequestSchema: z.ZodType<GetBuiltinParserRequest> =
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

export const unmarshalGetBuiltinParserVersionRequestSchema: z.ZodType<GetBuiltinParserVersionRequest> =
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

export const unmarshalGetCommonConfigRequestSchema: z.ZodType<GetCommonConfigRequest> =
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

export const unmarshalGetContentLibraryRuleRequestSchema: z.ZodType<GetContentLibraryRuleRequest> =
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

export const unmarshalGetDatasourceConfigRequestSchema: z.ZodType<GetDatasourceConfigRequest> =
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

export const unmarshalGetDatasourceRequestSchema: z.ZodType<GetDatasourceRequest> =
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

export const unmarshalGetParserRequestSchema: z.ZodType<GetParserRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalGetParserVersionRequestSchema: z.ZodType<GetParserVersionRequest> =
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

export const unmarshalGetRuleConfigRequestSchema: z.ZodType<GetRuleConfigRequest> =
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

export const unmarshalGetRuleRequestSchema: z.ZodType<GetRuleRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalJiraExportConfigSchema: z.ZodType<JiraExportConfig> = z
  .object({
    instance_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    project_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    user_email: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_issue_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    api_token_uc_secret: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    instanceUrl: d.instance_url,
    projectKey: d.project_key,
    userEmail: d.user_email,
    defaultIssueType: d.default_issue_type,
    apiTokenUcSecret: d.api_token_uc_secret,
  }));

export const unmarshalJsonArrayEnvelopeSchema: z.ZodType<JsonArrayEnvelope> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
  }));

export const unmarshalListBuiltinParserVersionsRequestSchema: z.ZodType<ListBuiltinParserVersionsRequest> =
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

export const unmarshalListBuiltinParserVersionsResponseSchema: z.ZodType<ListBuiltinParserVersionsResponse> =
  z
    .object({
      builtin_parser_versions: z
        .array(z.lazy(() => unmarshalBuiltinParserVersionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      builtinParserVersions: d.builtin_parser_versions,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListBuiltinParsersRequestSchema: z.ZodType<ListBuiltinParsersRequest> =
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
    })
    .transform(d => ({
      pageSize: d.page_size,
      pageToken: d.page_token,
      filter: d.filter,
    }));

export const unmarshalListBuiltinParsersResponseSchema: z.ZodType<ListBuiltinParsersResponse> =
  z
    .object({
      builtin_parsers: z
        .array(z.lazy(() => unmarshalBuiltinParserSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      builtinParsers: d.builtin_parsers,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListContentLibraryRulesRequestSchema: z.ZodType<ListContentLibraryRulesRequest> =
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

export const unmarshalListContentLibraryRulesResponseSchema: z.ZodType<ListContentLibraryRulesResponse> =
  z
    .object({
      content_library_rules: z
        .array(z.lazy(() => unmarshalContentLibraryRuleSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      contentLibraryRules: d.content_library_rules,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListDatasourcesRequestSchema: z.ZodType<ListDatasourcesRequest> =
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
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      view: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageSize: d.page_size,
      pageToken: d.page_token,
      filter: d.filter,
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      view: d.view,
    }));

export const unmarshalListDatasourcesResponseSchema: z.ZodType<ListDatasourcesResponse> =
  z
    .object({
      datasources: z
        .array(z.lazy(() => unmarshalDatasourceSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      datasources: d.datasources,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListParserVersionsRequestSchema: z.ZodType<ListParserVersionsRequest> =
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

export const unmarshalListParserVersionsResponseSchema: z.ZodType<ListParserVersionsResponse> =
  z
    .object({
      parser_versions: z
        .array(z.lazy(() => unmarshalParserVersionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parserVersions: d.parser_versions,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListParsersRequestSchema: z.ZodType<ListParsersRequest> =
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
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageSize: d.page_size,
      pageToken: d.page_token,
      filter: d.filter,
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
    }));

export const unmarshalListParsersResponseSchema: z.ZodType<ListParsersResponse> =
  z
    .object({
      parsers: z
        .array(z.lazy(() => unmarshalParserSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parsers: d.parsers,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListRulesRequestSchema: z.ZodType<ListRulesRequest> = z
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
    catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    view: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    pageSize: d.page_size,
    pageToken: d.page_token,
    filter: d.filter,
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    view: d.view,
  }));

export const unmarshalListRulesResponseSchema: z.ZodType<ListRulesResponse> = z
  .object({
    rules: z
      .array(z.lazy(() => unmarshalRuleSchema))
      .nullish()
      .transform(v => v ?? undefined),
    next_page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    rules: d.rules,
    nextPageToken: d.next_page_token,
  }));

export const unmarshalParserSchema: z.ZodType<Parser> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parser_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parser_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    latest_version: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    effective_catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    spec: z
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
    parserId: d.parser_id,
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    parserName: d.parser_name,
    latestVersion: d.latest_version,
    createTime: d.create_time,
    createdBy: d.created_by,
    owner: d.owner,
    effectiveCatalogName: d.effective_catalog_name,
    effectiveSchemaName: d.effective_schema_name,
    spec: d.spec,
    description: d.description,
  }));

export const unmarshalParserRefSchema: z.ZodType<ParserRef> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    target_table: z
      .lazy(() => unmarshalTableNameSchema)
      .nullish()
      .transform(v => v ?? undefined),
    effective_target_table: z
      .lazy(() => unmarshalTableNameSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    version: d.version,
    targetTable: d.target_table,
    effectiveTargetTable: d.effective_target_table,
  }));

export const unmarshalParserTagSchema: z.ZodType<ParserTag> = z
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

export const unmarshalParserVersionSchema: z.ZodType<ParserVersion> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    spec: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parser_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    spec: d.spec,
    createTime: d.create_time,
    createdBy: d.created_by,
    description: d.description,
    parserName: d.parser_name,
  }));

export const unmarshalPrincipalSchema: z.ZodType<Principal> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    principal_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    email: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    principalType: d.principal_type,
    email: d.email,
    displayName: d.display_name,
  }));

export const unmarshalResourceStatusSchema: z.ZodType<ResourceStatus> = z
  .object({
    job_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    lifecycle_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    last_error_message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    last_start_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    last_complete_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    last_status_change_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
    lifecycleState: d.lifecycle_state,
    runState: d.run_state,
    lastErrorMessage: d.last_error_message,
    createTime: d.create_time,
    lastStartTime: d.last_start_time,
    lastCompleteTime: d.last_complete_time,
    lastStatusChangeTime: d.last_status_change_time,
    pipelineId: d.pipeline_id,
  }));

export const unmarshalRuleSchema: z.ZodType<Rule> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    rule_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    rule_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_rule_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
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
    created_by: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    annotations: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    run_as_principal: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_run_as_principal: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    category: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    severity: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    fidelity: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    objective: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    mitre: z
      .array(z.lazy(() => unmarshalRuleMitreMappingSchema))
      .nullish()
      .transform(v => v ?? undefined),
    deduplication: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    deduplication_time_window: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schedule: z
      .lazy(() => unmarshalRuleScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    batch: z
      .lazy(() => unmarshalRuleInputBatchSchema)
      .nullish()
      .transform(v => v ?? undefined),
    streaming: z
      .lazy(() => unmarshalRuleInputStreamingSchema)
      .nullish()
      .transform(v => v ?? undefined),
    output: z
      .lazy(() => unmarshalRuleOutputSchema)
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalResourceStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    suppress_until_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    original_content_pack: z
      .lazy(() => unmarshalContentPackReferenceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    compute_workspace_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    content_resource_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    references: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    runbook: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timerange: z
      .lazy(() => unmarshalRuleTimeRangeSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d => [d.batch, d.streaming].filter(v => v !== undefined).length <= 1,
    {message: 'Rule.Source: multiple oneof members set'}
  )
  .transform(d => ({
    name: d.name,
    ruleId: d.rule_id,
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    effectiveCatalogName: d.effective_catalog_name,
    effectiveSchemaName: d.effective_schema_name,
    ruleName: d.rule_name,
    effectiveRuleName: d.effective_rule_name,
    description: d.description,
    version: d.version,
    createTime: d.create_time,
    updateTime: d.update_time,
    createdBy: d.created_by,
    updatedBy: d.updated_by,
    etag: d.etag,
    annotations: d.annotations,
    owner: d.owner,
    runAsPrincipal: d.run_as_principal,
    effectiveRunAsPrincipal: d.effective_run_as_principal,
    category: d.category,
    severity: d.severity,
    fidelity: d.fidelity,
    objective: d.objective,
    mitre: d.mitre,
    deduplication: d.deduplication,
    deduplicationTimeWindow: d.deduplication_time_window,
    schedule: d.schedule,
    source:
      d.batch !== undefined
        ? {$case: 'batch' as const, batch: d.batch}
        : d.streaming !== undefined
          ? {$case: 'streaming' as const, streaming: d.streaming}
          : undefined,
    output: d.output,
    status: d.status,
    suppressUntilTime: d.suppress_until_time,
    originalContentPack: d.original_content_pack,
    computeWorkspaceId: d.compute_workspace_id,
    contentResourceId: d.content_resource_id,
    references: d.references,
    runbook: d.runbook,
    timerange: d.timerange,
  }));

export const unmarshalRuleConfigSchema: z.ZodType<RuleConfig> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .lazy(() => unmarshalPrincipalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_schedule: z
      .lazy(() => unmarshalRuleScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    detection_categories: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    default_signal_collation_window: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_folder: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_detection_categories: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    effective_default_folder: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    updateTime: d.update_time,
    updatedBy: d.updated_by,
    etag: d.etag,
    defaultSchedule: d.default_schedule,
    detectionCategories: d.detection_categories,
    defaultSignalCollationWindow: d.default_signal_collation_window,
    defaultFolder: d.default_folder,
    effectiveDetectionCategories: d.effective_detection_categories,
    effectiveDefaultFolder: d.effective_default_folder,
  }));

export const unmarshalRuleInputBatchSchema: z.ZodType<RuleInputBatch> = z
  .object({
    sql: z
      .lazy(() => unmarshalRuleInputBatchSqlSchema)
      .nullish()
      .transform(v => v ?? undefined),
    custom: z
      .lazy(() => unmarshalRuleInputCustomNotebookSchema)
      .nullish()
      .transform(v => v ?? undefined),
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(d => [d.sql, d.custom].filter(v => v !== undefined).length <= 1, {
    message: 'RuleInputBatch.Shape: multiple oneof members set',
  })
  .transform(d => ({
    shape:
      d.sql !== undefined
        ? {$case: 'sql' as const, sql: d.sql}
        : d.custom !== undefined
          ? {$case: 'custom' as const, custom: d.custom}
          : undefined,
    warehouseId: d.warehouse_id,
  }));

export const unmarshalRuleInputBatchSqlSchema: z.ZodType<RuleInputBatchSql> = z
  .object({
    default_catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    query: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    defaultCatalogName: d.default_catalog_name,
    defaultSchemaName: d.default_schema_name,
    query: d.query,
  }));

export const unmarshalRuleInputCustomNotebookSchema: z.ZodType<RuleInputCustomNotebook> =
  z
    .object({
      notebook: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      options: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      notebook: d.notebook,
      options: d.options,
    }));

export const unmarshalRuleInputStreamingSchema: z.ZodType<RuleInputStreaming> =
  z
    .object({
      source: z
        .lazy(() => unmarshalStreamingSourceSchema)
        .nullish()
        .transform(v => v ?? undefined),
      predicate: z
        .lazy(() => unmarshalStreamingPredicateSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      source: d.source,
      predicate: d.predicate,
    }));

export const unmarshalRuleMitreMappingSchema: z.ZodType<RuleMitreMapping> = z
  .object({
    taxonomy: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tactic: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    technique_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    technique: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    sub_technique_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    sub_technique: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    taxonomy: d.taxonomy,
    tactic: d.tactic,
    techniqueId: d.technique_id,
    technique: d.technique,
    subTechniqueId: d.sub_technique_id,
    subTechnique: d.sub_technique,
  }));

export const unmarshalRuleOutputSchema: z.ZodType<RuleOutput> = z
  .object({
    summary: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    context: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    default_context: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    event_time_column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    summary: d.summary,
    context: d.context,
    defaultContext: d.default_context,
    eventTimeColumn: d.event_time_column,
  }));

export const unmarshalRuleScheduleSchema: z.ZodType<RuleSchedule> = z
  .object({
    at_least_every: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cron_expression: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.at_least_every, d.cron_expression].filter(v => v !== undefined)
        .length <= 1,
    {message: 'RuleSchedule.Timing: multiple oneof members set'}
  )
  .transform(d => ({
    timing:
      d.at_least_every !== undefined
        ? {$case: 'atLeastEvery' as const, atLeastEvery: d.at_least_every}
        : d.cron_expression !== undefined
          ? {
              $case: 'cronExpression' as const,
              cronExpression: d.cron_expression,
            }
          : undefined,
    enabled: d.enabled,
  }));

export const unmarshalRuleTimeRangeSchema: z.ZodType<RuleTimeRange> = z
  .object({
    extend_lookback: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    extendLookback: d.extend_lookback,
  }));

export const unmarshalScheduleSchema: z.ZodType<Schedule> = z
  .object({
    at_least_every: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cron_expression: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    continuous: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    file_arrival: z
      .lazy(() => unmarshalFileArrivalScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    compute_group: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.at_least_every,
        d.cron_expression,
        d.continuous,
        d.file_arrival,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'Schedule.Timing: multiple oneof members set'}
  )
  .transform(d => ({
    timing:
      d.at_least_every !== undefined
        ? {$case: 'atLeastEvery' as const, atLeastEvery: d.at_least_every}
        : d.cron_expression !== undefined
          ? {
              $case: 'cronExpression' as const,
              cronExpression: d.cron_expression,
            }
          : d.continuous !== undefined
            ? {$case: 'continuous' as const, continuous: d.continuous}
            : d.file_arrival !== undefined
              ? {$case: 'fileArrival' as const, fileArrival: d.file_arrival}
              : undefined,
    computeGroup: d.compute_group,
    enabled: d.enabled,
  }));

export const unmarshalServiceNowExportConfigSchema: z.ZodType<ServiceNowExportConfig> =
  z
    .object({
      instance_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      client_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      client_secret_uc_secret: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instanceId: d.instance_id,
      clientId: d.client_id,
      clientSecretUcSecret: d.client_secret_uc_secret,
    }));

export const unmarshalStreamingPredicateSchema: z.ZodType<StreamingPredicate> =
  z
    .object({
      expression: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      expression: d.expression,
    }));

export const unmarshalStreamingSourceSchema: z.ZodType<StreamingSource> = z
  .object({
    table: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    table: d.table,
  }));

export const unmarshalTableNameSchema: z.ZodType<TableName> = z
  .object({
    catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    table_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    tableName: d.table_name,
  }));

export const unmarshalTinesExportConfigSchema: z.ZodType<TinesExportConfig> = z
  .object({
    webhook_uri: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    webhook_secret_uc_secret: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    export_updates: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    webhookUri: d.webhook_uri,
    webhookSecretUcSecret: d.webhook_secret_uc_secret,
    exportUpdates: d.export_updates,
  }));

export const unmarshalUnityCatalogConnectionSchema: z.ZodType<UnityCatalogConnection> =
  z
    .object({
      connection_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connector: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      configuration: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      start_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      effective_start_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      ingest_historical_data: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      connectionName: d.connection_name,
      connector: d.connector,
      configuration: d.configuration,
      startTime: d.start_time,
      effectiveStartTime: d.effective_start_time,
      ingestHistoricalData: d.ingest_historical_data,
    }));

export const unmarshalUpdateAlertConfigRequestSchema: z.ZodType<UpdateAlertConfigRequest> =
  z
    .object({
      alert_config: z
        .lazy(() => unmarshalAlertConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<AlertConfig>(s, alertConfigFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      alertConfig: d.alert_config,
      updateMask: d.update_mask,
      etag: d.etag,
    }));

export const unmarshalUpdateCommonConfigRequestSchema: z.ZodType<UpdateCommonConfigRequest> =
  z
    .object({
      common_config: z
        .lazy(() => unmarshalCommonConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<CommonConfig>(s, commonConfigFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      commonConfig: d.common_config,
      updateMask: d.update_mask,
      etag: d.etag,
    }));

export const unmarshalUpdateDatasourceConfigRequestSchema: z.ZodType<UpdateDatasourceConfigRequest> =
  z
    .object({
      datasource_config: z
        .lazy(() => unmarshalDatasourceConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<DatasourceConfig>(
            s,
            datasourceConfigFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      datasourceConfig: d.datasource_config,
      updateMask: d.update_mask,
      etag: d.etag,
    }));

export const unmarshalUpdateDatasourceRequestSchema: z.ZodType<UpdateDatasourceRequest> =
  z
    .object({
      datasource: z
        .lazy(() => unmarshalDatasourceSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<Datasource>(s, datasourceFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      datasource: d.datasource,
      updateMask: d.update_mask,
      etag: d.etag,
    }));

export const unmarshalUpdateRuleConfigRequestSchema: z.ZodType<UpdateRuleConfigRequest> =
  z
    .object({
      rule_config: z
        .lazy(() => unmarshalRuleConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<RuleConfig>(s, ruleConfigFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ruleConfig: d.rule_config,
      updateMask: d.update_mask,
      etag: d.etag,
    }));

export const unmarshalUpdateRuleRequestSchema: z.ZodType<UpdateRuleRequest> = z
  .object({
    rule: z
      .lazy(() => unmarshalRuleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    update_mask: z
      .string()
      .transform(s => fieldMaskFromWire<Rule>(s, ruleFieldMaskSchema))
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    rule: d.rule,
    updateMask: d.update_mask,
    etag: d.etag,
  }));

export const unmarshalWebhookExportConfigSchema: z.ZodType<WebhookExportConfig> =
  z
    .object({
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      export_updates: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      url: d.url,
      exportUpdates: d.export_updates,
    }));

export const marshalAlertConfigSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.bigint().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updatedBy: z.lazy(() => marshalPrincipalSchema).optional(),
    etag: z.string().optional(),
    defaultSecurityAlertCollationWindow: z.string().optional(),
    defaultSystemAlertCollationWindow: z.string().optional(),
    securityAlertExportConfig: z
      .lazy(() => marshalExportConfigSchema)
      .optional(),
    systemAlertExportConfig: z.lazy(() => marshalExportConfigSchema).optional(),
    effectiveDefaultSecurityAlertCollationWindow: z.string().optional(),
    effectiveDefaultSystemAlertCollationWindow: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
    etag: d.etag,
    default_security_alert_collation_window:
      d.defaultSecurityAlertCollationWindow,
    default_system_alert_collation_window: d.defaultSystemAlertCollationWindow,
    security_alert_export_config: d.securityAlertExportConfig,
    system_alert_export_config: d.systemAlertExportConfig,
    effective_default_security_alert_collation_window:
      d.effectiveDefaultSecurityAlertCollationWindow,
    effective_default_system_alert_collation_window:
      d.effectiveDefaultSystemAlertCollationWindow,
  }));

export const marshalAutoLoaderSchema: z.ZodType = z
  .object({
    format: z.string().optional(),
    location: z.string().optional(),
    formatOptions: z.record(z.string(), z.string()).optional(),
    credentials: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('serviceCredentials'),
          serviceCredentials: z.string(),
        }),
        z.object({
          $case: z.literal('awsSecretScope'),
          awsSecretScope: z.string(),
        }),
      ])
      .optional(),
    overridePartitionColumns: z.array(z.string()).optional(),
    rawTable: z.lazy(() => marshalTableNameSchema).optional(),
    envelope: z.lazy(() => marshalEnvelopeSchema).optional(),
    queueUrl: z.string().optional(),
    effectiveRawTable: z.lazy(() => marshalTableNameSchema).optional(),
    includeExistingFiles: z.boolean().optional(),
    effectiveIncludeExistingFiles: z.boolean().optional(),
  })
  .transform(d => ({
    format: d.format,
    location: d.location,
    format_options: d.formatOptions,
    ...(d.credentials?.$case === 'serviceCredentials' && {
      service_credentials: d.credentials.serviceCredentials,
    }),
    ...(d.credentials?.$case === 'awsSecretScope' && {
      aws_secret_scope: d.credentials.awsSecretScope,
    }),
    override_partition_columns: d.overridePartitionColumns,
    raw_table: d.rawTable,
    envelope: d.envelope,
    queue_url: d.queueUrl,
    effective_raw_table: d.effectiveRawTable,
    include_existing_files: d.includeExistingFiles,
    effective_include_existing_files: d.effectiveIncludeExistingFiles,
  }));

export const marshalBuiltinParserSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    parserId: z.string().optional(),
    parserName: z.string().optional(),
    tags: z.array(z.lazy(() => marshalParserTagSchema)).optional(),
    latestVersion: z.bigint().optional(),
  })
  .transform(d => ({
    name: d.name,
    parser_id: d.parserId,
    parser_name: d.parserName,
    tags: d.tags,
    latest_version: d.latestVersion,
  }));

export const marshalBuiltinParserVersionSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.bigint().optional(),
    spec: z.string().optional(),
    parserName: z.string().optional(),
    tags: z.array(z.lazy(() => marshalParserTagSchema)).optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    spec: d.spec,
    parser_name: d.parserName,
    tags: d.tags,
    description: d.description,
  }));

export const marshalCloudWatchLogsEnvelopeSchema: z.ZodType = z
  .object({
    headerRetention: z.boolean().optional(),
  })
  .transform(d => ({
    header_retention: d.headerRetention,
  }));

export const marshalCommonConfigSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.bigint().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updatedBy: z.lazy(() => marshalPrincipalSchema).optional(),
    etag: z.string().optional(),
    perResourcePermissionsEnabled: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
    etag: d.etag,
    per_resource_permissions_enabled: d.perResourcePermissionsEnabled,
  }));

export const marshalContentLibraryRuleSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    contentResourceId: z.string().optional(),
    resource: z.string().optional(),
    ruleType: z.string().optional(),
    displayName: z.string().optional(),
    severity: z.string().optional(),
    mitreTactics: z.array(z.string()).optional(),
    mitreTechniqueIds: z.array(z.string()).optional(),
    parserIds: z.array(z.string()).optional(),
    template: z.lazy(() => marshalContentLibraryRuleTemplateSchema).optional(),
    mitreTechniques: z.array(z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    content_resource_id: d.contentResourceId,
    resource: d.resource,
    rule_type: d.ruleType,
    display_name: d.displayName,
    severity: d.severity,
    mitre_tactics: d.mitreTactics,
    mitre_technique_ids: d.mitreTechniqueIds,
    parser_ids: d.parserIds,
    template: d.template,
    mitre_techniques: d.mitreTechniques,
  }));

export const marshalContentLibraryRuleTemplateSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    fidelity: z.string().optional(),
    schedule: z.lazy(() => marshalRuleScheduleSchema).optional(),
    source: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('batch'),
          batch: z.lazy(() => marshalRuleInputBatchSchema),
        }),
        z.object({
          $case: z.literal('streaming'),
          streaming: z.lazy(() => marshalRuleInputStreamingSchema),
        }),
      ])
      .optional(),
    output: z.lazy(() => marshalRuleOutputSchema).optional(),
    tableParameters: z
      .record(
        z.string(),
        z.lazy(() => marshalContentLibraryTableParameterSchema)
      )
      .optional(),
    description: z.string().optional(),
    category: z.string().optional(),
    objective: z.string().optional(),
    mitre: z.array(z.lazy(() => marshalRuleMitreMappingSchema)).optional(),
    references: z.array(z.string()).optional(),
    runbook: z.string().optional(),
    annotations: z.record(z.string(), z.string()).optional(),
    deduplication: z.string().optional(),
    deduplicationTimeWindow: z.string().optional(),
    timerange: z.lazy(() => marshalRuleTimeRangeSchema).optional(),
    suppressUntilTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    fidelity: d.fidelity,
    schedule: d.schedule,
    ...(d.source?.$case === 'batch' && {batch: d.source.batch}),
    ...(d.source?.$case === 'streaming' && {streaming: d.source.streaming}),
    output: d.output,
    table_parameters: d.tableParameters,
    description: d.description,
    category: d.category,
    objective: d.objective,
    mitre: d.mitre,
    references: d.references,
    runbook: d.runbook,
    annotations: d.annotations,
    deduplication: d.deduplication,
    deduplication_time_window: d.deduplicationTimeWindow,
    timerange: d.timerange,
    suppress_until_time: d.suppressUntilTime,
  }));

export const marshalContentLibraryTableParameterSchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    parserIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    display_name: d.displayName,
    parser_ids: d.parserIds,
  }));

export const marshalContentPackReferenceSchema: z.ZodType = z
  .object({
    uuid: z.string().optional(),
    version: z.string().optional(),
  })
  .transform(d => ({
    uuid: d.uuid,
    version: d.version,
  }));

export const marshalCreateDatasourceRequestSchema: z.ZodType = z
  .object({
    datasource: z.lazy(() => marshalDatasourceSchema).optional(),
  })
  .transform(d => ({
    datasource: d.datasource,
  }));

export const marshalCreateParserRequestSchema: z.ZodType = z
  .object({
    parser: z.lazy(() => marshalParserSchema).optional(),
  })
  .transform(d => ({
    parser: d.parser,
  }));

export const marshalCreateParserVersionRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    parserVersion: z.lazy(() => marshalParserVersionSchema).optional(),
  })
  .transform(d => ({
    parent: d.parent,
    parser_version: d.parserVersion,
  }));

export const marshalCreateRuleRequestSchema: z.ZodType = z
  .object({
    rule: z.lazy(() => marshalRuleSchema).optional(),
  })
  .transform(d => ({
    rule: d.rule,
  }));

export const marshalCriblEnvelopeSchema: z.ZodType = z
  .object({
    inputFormat: z
      .lazy(() => marshalCriblEnvelope_InputFormatSchema)
      .optional(),
    headerRetention: z.boolean().optional(),
  })
  .transform(d => ({
    input_format: d.inputFormat,
    header_retention: d.headerRetention,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCriblEnvelope_InputFormatSchema: z.ZodType = z
  .object({
    kind: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('jsonObject'),
          jsonObject: z.lazy(
            () => marshalCriblEnvelope_InputFormat_JsonObjectSchema
          ),
        }),
        z.object({
          $case: z.literal('jsonString'),
          jsonString: z.lazy(
            () => marshalCriblEnvelope_InputFormat_JsonStringSchema
          ),
        }),
        z.object({
          $case: z.literal('xml'),
          xml: z.lazy(() => marshalCriblEnvelope_InputFormat_XmlSchema),
        }),
        z.object({
          $case: z.literal('csv'),
          csv: z.lazy(() => marshalCriblEnvelope_InputFormat_CsvSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.kind?.$case === 'jsonObject' && {json_object: d.kind.jsonObject}),
    ...(d.kind?.$case === 'jsonString' && {json_string: d.kind.jsonString}),
    ...(d.kind?.$case === 'xml' && {xml: d.kind.xml}),
    ...(d.kind?.$case === 'csv' && {csv: d.kind.csv}),
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCriblEnvelope_InputFormat_CsvSchema: z.ZodType = z
  .object({
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    options: d.options,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCriblEnvelope_InputFormat_JsonObjectSchema: z.ZodType =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCriblEnvelope_InputFormat_JsonStringSchema: z.ZodType =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCriblEnvelope_InputFormat_XmlSchema: z.ZodType = z
  .object({
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    options: d.options,
  }));

export const marshalDatasourceSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    datasourceId: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    effectiveCatalogName: z.string().optional(),
    effectiveSchemaName: z.string().optional(),
    datasourceName: z.string().optional(),
    effectiveDatasourceName: z.string().optional(),
    description: z.string().optional(),
    version: z.bigint().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createdBy: z.lazy(() => marshalPrincipalSchema).optional(),
    updatedBy: z.lazy(() => marshalPrincipalSchema).optional(),
    etag: z.string().optional(),
    annotations: z.record(z.string(), z.string()).optional(),
    owner: z.lazy(() => marshalPrincipalSchema).optional(),
    runAsPrincipal: z.string().optional(),
    effectiveRunAsPrincipal: z.string().optional(),
    ingestionMethod: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('autoloader'),
          autoloader: z.lazy(() => marshalAutoLoaderSchema),
        }),
        z.object({
          $case: z.literal('unityCatalogConnection'),
          unityCatalogConnection: z.lazy(
            () => marshalUnityCatalogConnectionSchema
          ),
        }),
        z.object({
          $case: z.literal('existingTable'),
          existingTable: z.lazy(() => marshalExistingTableSchema),
        }),
      ])
      .optional(),
    parsers: z.array(z.lazy(() => marshalParserRefSchema)).optional(),
    eventRecoveryQueue: z
      .lazy(() => marshalEventRecoveryQueueSchema)
      .optional(),
    effectiveEventRecoveryQueue: z
      .lazy(() => marshalEffectiveEventRecoveryQueueSchema)
      .optional(),
    schedule: z.lazy(() => marshalScheduleSchema).optional(),
    computeMode: z.string().optional(),
    healthChecks: z.lazy(() => marshalDatasourceHealthSchema).optional(),
    effectiveHealthChecks: z
      .lazy(() => marshalDatasourceEffectiveHealthChecksSchema)
      .optional(),
    status: z.lazy(() => marshalDatasourceStatusSchema).optional(),
    warehouseId: z.string().optional(),
    computeWorkspaceId: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    datasource_id: d.datasourceId,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    effective_catalog_name: d.effectiveCatalogName,
    effective_schema_name: d.effectiveSchemaName,
    datasource_name: d.datasourceName,
    effective_datasource_name: d.effectiveDatasourceName,
    description: d.description,
    version: d.version,
    create_time: d.createTime,
    update_time: d.updateTime,
    created_by: d.createdBy,
    updated_by: d.updatedBy,
    etag: d.etag,
    annotations: d.annotations,
    owner: d.owner,
    run_as_principal: d.runAsPrincipal,
    effective_run_as_principal: d.effectiveRunAsPrincipal,
    ...(d.ingestionMethod?.$case === 'autoloader' && {
      autoloader: d.ingestionMethod.autoloader,
    }),
    ...(d.ingestionMethod?.$case === 'unityCatalogConnection' && {
      unity_catalog_connection: d.ingestionMethod.unityCatalogConnection,
    }),
    ...(d.ingestionMethod?.$case === 'existingTable' && {
      existing_table: d.ingestionMethod.existingTable,
    }),
    parsers: d.parsers,
    event_recovery_queue: d.eventRecoveryQueue,
    effective_event_recovery_queue: d.effectiveEventRecoveryQueue,
    schedule: d.schedule,
    compute_mode: d.computeMode,
    health_checks: d.healthChecks,
    effective_health_checks: d.effectiveHealthChecks,
    status: d.status,
    warehouse_id: d.warehouseId,
    compute_workspace_id: d.computeWorkspaceId,
  }));

export const marshalDatasourceConfigSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.bigint().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updatedBy: z.lazy(() => marshalPrincipalSchema).optional(),
    etag: z.string().optional(),
    defaultComputeMode: z.string().optional(),
    defaultFolder: z.string().optional(),
    effectiveDefaultFolder: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
    etag: d.etag,
    default_compute_mode: d.defaultComputeMode,
    default_folder: d.defaultFolder,
    effective_default_folder: d.effectiveDefaultFolder,
  }));

export const marshalDatasourceEffectiveHealthChecksSchema: z.ZodType = z
  .object({
    noDataCheck: z
      .lazy(() => marshalDatasourceEffectiveNoDataCheckSchema)
      .optional(),
  })
  .transform(d => ({
    no_data_check: d.noDataCheck,
  }));

export const marshalDatasourceEffectiveNoDataCheckSchema: z.ZodType = z
  .object({
    enabled: z.boolean().optional(),
    threshold: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
  })
  .transform(d => ({
    enabled: d.enabled,
    threshold: d.threshold,
  }));

export const marshalDatasourceHealthSchema: z.ZodType = z
  .object({
    noDataCheck: z
      .lazy(() => marshalDatasourceHealthNoDataCheckSchema)
      .optional(),
  })
  .transform(d => ({
    no_data_check: d.noDataCheck,
  }));

export const marshalDatasourceHealthNoDataCheckSchema: z.ZodType = z
  .object({
    enabled: z.boolean().optional(),
    threshold: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
  })
  .transform(d => ({
    enabled: d.enabled,
    threshold: d.threshold,
  }));

export const marshalDatasourceStatusSchema: z.ZodType = z
  .object({
    ingestionJob: z.lazy(() => marshalResourceStatusSchema).optional(),
    ingestionPipeline: z.lazy(() => marshalResourceStatusSchema).optional(),
  })
  .transform(d => ({
    ingestion_job: d.ingestionJob,
    ingestion_pipeline: d.ingestionPipeline,
  }));

export const marshalDeleteDatasourceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteParserRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteParserVersionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteRuleRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalEffectiveEventRecoveryQueueSchema: z.ZodType = z
  .object({
    enabled: z.boolean().optional(),
    table: z.lazy(() => marshalTableNameSchema).optional(),
  })
  .transform(d => ({
    enabled: d.enabled,
    table: d.table,
  }));

export const marshalEnvelopeSchema: z.ZodType = z
  .object({
    kind: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('jsonArray'),
          jsonArray: z.lazy(() => marshalJsonArrayEnvelopeSchema),
        }),
        z.object({
          $case: z.literal('cloudWatchLogs'),
          cloudWatchLogs: z.lazy(() => marshalCloudWatchLogsEnvelopeSchema),
        }),
        z.object({
          $case: z.literal('cribl'),
          cribl: z.lazy(() => marshalCriblEnvelopeSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.kind?.$case === 'jsonArray' && {json_array: d.kind.jsonArray}),
    ...(d.kind?.$case === 'cloudWatchLogs' && {
      cloud_watch_logs: d.kind.cloudWatchLogs,
    }),
    ...(d.kind?.$case === 'cribl' && {cribl: d.kind.cribl}),
  }));

export const marshalEventRecoveryQueueSchema: z.ZodType = z
  .object({
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    enabled: d.enabled,
  }));

export const marshalExistingTableSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    catalog: z.string().optional(),
    schema: z.string().optional(),
    includeExistingRows: z.boolean().optional(),
    effectiveCatalog: z.string().optional(),
    effectiveSchema: z.string().optional(),
    effectiveName: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    catalog: d.catalog,
    schema: d.schema,
    include_existing_rows: d.includeExistingRows,
    effective_catalog: d.effectiveCatalog,
    effective_schema: d.effectiveSchema,
    effective_name: d.effectiveName,
  }));

export const marshalExportConfigSchema: z.ZodType = z
  .object({
    enabled: z.boolean().optional(),
    destination: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('webhook'),
          webhook: z.lazy(() => marshalWebhookExportConfigSchema),
        }),
        z.object({
          $case: z.literal('jira'),
          jira: z.lazy(() => marshalJiraExportConfigSchema),
        }),
        z.object({
          $case: z.literal('tines'),
          tines: z.lazy(() => marshalTinesExportConfigSchema),
        }),
        z.object({
          $case: z.literal('serviceNow'),
          serviceNow: z.lazy(() => marshalServiceNowExportConfigSchema),
        }),
      ])
      .optional(),
    workspaceId: z.string().optional(),
  })
  .transform(d => ({
    enabled: d.enabled,
    ...(d.destination?.$case === 'webhook' && {webhook: d.destination.webhook}),
    ...(d.destination?.$case === 'jira' && {jira: d.destination.jira}),
    ...(d.destination?.$case === 'tines' && {tines: d.destination.tines}),
    ...(d.destination?.$case === 'serviceNow' && {
      service_now: d.destination.serviceNow,
    }),
    workspace_id: d.workspaceId,
  }));

export const marshalFileArrivalScheduleSchema: z.ZodType = z
  .object({
    minTimeBetweenTriggers: z.string().optional(),
    waitAfterLastChange: z.string().optional(),
  })
  .transform(d => ({
    min_time_between_triggers: d.minTimeBetweenTriggers,
    wait_after_last_change: d.waitAfterLastChange,
  }));

export const marshalGetAlertConfigRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetBuiltinParserRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetBuiltinParserVersionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetCommonConfigRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetContentLibraryRuleRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetDatasourceConfigRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetDatasourceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetParserRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetParserVersionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetRuleConfigRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetRuleRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalJiraExportConfigSchema: z.ZodType = z
  .object({
    instanceUrl: z.string().optional(),
    projectKey: z.string().optional(),
    userEmail: z.string().optional(),
    defaultIssueType: z.string().optional(),
    apiTokenUcSecret: z.string().optional(),
  })
  .transform(d => ({
    instance_url: d.instanceUrl,
    project_key: d.projectKey,
    user_email: d.userEmail,
    default_issue_type: d.defaultIssueType,
    api_token_uc_secret: d.apiTokenUcSecret,
  }));

export const marshalJsonArrayEnvelopeSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
  })
  .transform(d => ({
    path: d.path,
  }));

export const marshalListBuiltinParserVersionsRequestSchema: z.ZodType = z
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

export const marshalListBuiltinParserVersionsResponseSchema: z.ZodType = z
  .object({
    builtinParserVersions: z
      .array(z.lazy(() => marshalBuiltinParserVersionSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    builtin_parser_versions: d.builtinParserVersions,
    next_page_token: d.nextPageToken,
  }));

export const marshalListBuiltinParsersRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    filter: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
    filter: d.filter,
  }));

export const marshalListBuiltinParsersResponseSchema: z.ZodType = z
  .object({
    builtinParsers: z
      .array(z.lazy(() => marshalBuiltinParserSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    builtin_parsers: d.builtinParsers,
    next_page_token: d.nextPageToken,
  }));

export const marshalListContentLibraryRulesRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListContentLibraryRulesResponseSchema: z.ZodType = z
  .object({
    contentLibraryRules: z
      .array(z.lazy(() => marshalContentLibraryRuleSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    content_library_rules: d.contentLibraryRules,
    next_page_token: d.nextPageToken,
  }));

export const marshalListDatasourcesRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    filter: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    view: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
    filter: d.filter,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    view: d.view,
  }));

export const marshalListDatasourcesResponseSchema: z.ZodType = z
  .object({
    datasources: z.array(z.lazy(() => marshalDatasourceSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    datasources: d.datasources,
    next_page_token: d.nextPageToken,
  }));

export const marshalListParserVersionsRequestSchema: z.ZodType = z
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

export const marshalListParserVersionsResponseSchema: z.ZodType = z
  .object({
    parserVersions: z
      .array(z.lazy(() => marshalParserVersionSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    parser_versions: d.parserVersions,
    next_page_token: d.nextPageToken,
  }));

export const marshalListParsersRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    filter: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
    filter: d.filter,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
  }));

export const marshalListParsersResponseSchema: z.ZodType = z
  .object({
    parsers: z.array(z.lazy(() => marshalParserSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    parsers: d.parsers,
    next_page_token: d.nextPageToken,
  }));

export const marshalListRulesRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    filter: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    view: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
    filter: d.filter,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    view: d.view,
  }));

export const marshalListRulesResponseSchema: z.ZodType = z
  .object({
    rules: z.array(z.lazy(() => marshalRuleSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    rules: d.rules,
    next_page_token: d.nextPageToken,
  }));

export const marshalParserSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    parserId: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    parserName: z.string().optional(),
    latestVersion: z.bigint().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createdBy: z.lazy(() => marshalPrincipalSchema).optional(),
    owner: z.lazy(() => marshalPrincipalSchema).optional(),
    effectiveCatalogName: z.string().optional(),
    effectiveSchemaName: z.string().optional(),
    spec: z.string().optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    parser_id: d.parserId,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    parser_name: d.parserName,
    latest_version: d.latestVersion,
    create_time: d.createTime,
    created_by: d.createdBy,
    owner: d.owner,
    effective_catalog_name: d.effectiveCatalogName,
    effective_schema_name: d.effectiveSchemaName,
    spec: d.spec,
    description: d.description,
  }));

export const marshalParserRefSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    version: z.string().optional(),
    targetTable: z.lazy(() => marshalTableNameSchema).optional(),
    effectiveTargetTable: z.lazy(() => marshalTableNameSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    version: d.version,
    target_table: d.targetTable,
    effective_target_table: d.effectiveTargetTable,
  }));

export const marshalParserTagSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalParserVersionSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.bigint().optional(),
    spec: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createdBy: z.lazy(() => marshalPrincipalSchema).optional(),
    description: z.string().optional(),
    parserName: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    spec: d.spec,
    create_time: d.createTime,
    created_by: d.createdBy,
    description: d.description,
    parser_name: d.parserName,
  }));

export const marshalPrincipalSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    principalType: z.string().optional(),
    email: z.string().optional(),
    displayName: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    principal_type: d.principalType,
    email: d.email,
    display_name: d.displayName,
  }));

export const marshalResourceStatusSchema: z.ZodType = z
  .object({
    jobId: z.string().optional(),
    lifecycleState: z.string().optional(),
    runState: z.string().optional(),
    lastErrorMessage: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    lastStartTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    lastCompleteTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    lastStatusChangeTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    pipelineId: z.string().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    lifecycle_state: d.lifecycleState,
    run_state: d.runState,
    last_error_message: d.lastErrorMessage,
    create_time: d.createTime,
    last_start_time: d.lastStartTime,
    last_complete_time: d.lastCompleteTime,
    last_status_change_time: d.lastStatusChangeTime,
    pipeline_id: d.pipelineId,
  }));

export const marshalRuleSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    ruleId: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    effectiveCatalogName: z.string().optional(),
    effectiveSchemaName: z.string().optional(),
    ruleName: z.string().optional(),
    effectiveRuleName: z.string().optional(),
    description: z.string().optional(),
    version: z.bigint().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createdBy: z.lazy(() => marshalPrincipalSchema).optional(),
    updatedBy: z.lazy(() => marshalPrincipalSchema).optional(),
    etag: z.string().optional(),
    annotations: z.record(z.string(), z.string()).optional(),
    owner: z.lazy(() => marshalPrincipalSchema).optional(),
    runAsPrincipal: z.string().optional(),
    effectiveRunAsPrincipal: z.string().optional(),
    category: z.string().optional(),
    severity: z.string().optional(),
    fidelity: z.string().optional(),
    objective: z.string().optional(),
    mitre: z.array(z.lazy(() => marshalRuleMitreMappingSchema)).optional(),
    deduplication: z.string().optional(),
    deduplicationTimeWindow: z.string().optional(),
    schedule: z.lazy(() => marshalRuleScheduleSchema).optional(),
    source: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('batch'),
          batch: z.lazy(() => marshalRuleInputBatchSchema),
        }),
        z.object({
          $case: z.literal('streaming'),
          streaming: z.lazy(() => marshalRuleInputStreamingSchema),
        }),
      ])
      .optional(),
    output: z.lazy(() => marshalRuleOutputSchema).optional(),
    status: z.lazy(() => marshalResourceStatusSchema).optional(),
    suppressUntilTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    originalContentPack: z
      .lazy(() => marshalContentPackReferenceSchema)
      .optional(),
    computeWorkspaceId: z.string().optional(),
    contentResourceId: z.string().optional(),
    references: z.array(z.string()).optional(),
    runbook: z.string().optional(),
    timerange: z.lazy(() => marshalRuleTimeRangeSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    rule_id: d.ruleId,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    effective_catalog_name: d.effectiveCatalogName,
    effective_schema_name: d.effectiveSchemaName,
    rule_name: d.ruleName,
    effective_rule_name: d.effectiveRuleName,
    description: d.description,
    version: d.version,
    create_time: d.createTime,
    update_time: d.updateTime,
    created_by: d.createdBy,
    updated_by: d.updatedBy,
    etag: d.etag,
    annotations: d.annotations,
    owner: d.owner,
    run_as_principal: d.runAsPrincipal,
    effective_run_as_principal: d.effectiveRunAsPrincipal,
    category: d.category,
    severity: d.severity,
    fidelity: d.fidelity,
    objective: d.objective,
    mitre: d.mitre,
    deduplication: d.deduplication,
    deduplication_time_window: d.deduplicationTimeWindow,
    schedule: d.schedule,
    ...(d.source?.$case === 'batch' && {batch: d.source.batch}),
    ...(d.source?.$case === 'streaming' && {streaming: d.source.streaming}),
    output: d.output,
    status: d.status,
    suppress_until_time: d.suppressUntilTime,
    original_content_pack: d.originalContentPack,
    compute_workspace_id: d.computeWorkspaceId,
    content_resource_id: d.contentResourceId,
    references: d.references,
    runbook: d.runbook,
    timerange: d.timerange,
  }));

export const marshalRuleConfigSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.bigint().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updatedBy: z.lazy(() => marshalPrincipalSchema).optional(),
    etag: z.string().optional(),
    defaultSchedule: z.lazy(() => marshalRuleScheduleSchema).optional(),
    detectionCategories: z.array(z.string()).optional(),
    defaultSignalCollationWindow: z.string().optional(),
    defaultFolder: z.string().optional(),
    effectiveDetectionCategories: z.array(z.string()).optional(),
    effectiveDefaultFolder: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
    etag: d.etag,
    default_schedule: d.defaultSchedule,
    detection_categories: d.detectionCategories,
    default_signal_collation_window: d.defaultSignalCollationWindow,
    default_folder: d.defaultFolder,
    effective_detection_categories: d.effectiveDetectionCategories,
    effective_default_folder: d.effectiveDefaultFolder,
  }));

export const marshalRuleInputBatchSchema: z.ZodType = z
  .object({
    shape: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('sql'),
          sql: z.lazy(() => marshalRuleInputBatchSqlSchema),
        }),
        z.object({
          $case: z.literal('custom'),
          custom: z.lazy(() => marshalRuleInputCustomNotebookSchema),
        }),
      ])
      .optional(),
    warehouseId: z.string().optional(),
  })
  .transform(d => ({
    ...(d.shape?.$case === 'sql' && {sql: d.shape.sql}),
    ...(d.shape?.$case === 'custom' && {custom: d.shape.custom}),
    warehouse_id: d.warehouseId,
  }));

export const marshalRuleInputBatchSqlSchema: z.ZodType = z
  .object({
    defaultCatalogName: z.string().optional(),
    defaultSchemaName: z.string().optional(),
    query: z.string().optional(),
  })
  .transform(d => ({
    default_catalog_name: d.defaultCatalogName,
    default_schema_name: d.defaultSchemaName,
    query: d.query,
  }));

export const marshalRuleInputCustomNotebookSchema: z.ZodType = z
  .object({
    notebook: z.string().optional(),
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    notebook: d.notebook,
    options: d.options,
  }));

export const marshalRuleInputStreamingSchema: z.ZodType = z
  .object({
    source: z.lazy(() => marshalStreamingSourceSchema).optional(),
    predicate: z.lazy(() => marshalStreamingPredicateSchema).optional(),
  })
  .transform(d => ({
    source: d.source,
    predicate: d.predicate,
  }));

export const marshalRuleMitreMappingSchema: z.ZodType = z
  .object({
    taxonomy: z.string().optional(),
    tactic: z.string().optional(),
    techniqueId: z.string().optional(),
    technique: z.string().optional(),
    subTechniqueId: z.string().optional(),
    subTechnique: z.string().optional(),
  })
  .transform(d => ({
    taxonomy: d.taxonomy,
    tactic: d.tactic,
    technique_id: d.techniqueId,
    technique: d.technique,
    sub_technique_id: d.subTechniqueId,
    sub_technique: d.subTechnique,
  }));

export const marshalRuleOutputSchema: z.ZodType = z
  .object({
    summary: z.string().optional(),
    context: z.record(z.string(), z.string()).optional(),
    defaultContext: z.boolean().optional(),
    eventTimeColumn: z.string().optional(),
  })
  .transform(d => ({
    summary: d.summary,
    context: d.context,
    default_context: d.defaultContext,
    event_time_column: d.eventTimeColumn,
  }));

export const marshalRuleScheduleSchema: z.ZodType = z
  .object({
    timing: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('atLeastEvery'), atLeastEvery: z.string()}),
        z.object({
          $case: z.literal('cronExpression'),
          cronExpression: z.string(),
        }),
      ])
      .optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    ...(d.timing?.$case === 'atLeastEvery' && {
      at_least_every: d.timing.atLeastEvery,
    }),
    ...(d.timing?.$case === 'cronExpression' && {
      cron_expression: d.timing.cronExpression,
    }),
    enabled: d.enabled,
  }));

export const marshalRuleTimeRangeSchema: z.ZodType = z
  .object({
    extendLookback: z.string().optional(),
  })
  .transform(d => ({
    extend_lookback: d.extendLookback,
  }));

export const marshalScheduleSchema: z.ZodType = z
  .object({
    timing: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('atLeastEvery'), atLeastEvery: z.string()}),
        z.object({
          $case: z.literal('cronExpression'),
          cronExpression: z.string(),
        }),
        z.object({$case: z.literal('continuous'), continuous: z.boolean()}),
        z.object({
          $case: z.literal('fileArrival'),
          fileArrival: z.lazy(() => marshalFileArrivalScheduleSchema),
        }),
      ])
      .optional(),
    computeGroup: z.string().optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    ...(d.timing?.$case === 'atLeastEvery' && {
      at_least_every: d.timing.atLeastEvery,
    }),
    ...(d.timing?.$case === 'cronExpression' && {
      cron_expression: d.timing.cronExpression,
    }),
    ...(d.timing?.$case === 'continuous' && {continuous: d.timing.continuous}),
    ...(d.timing?.$case === 'fileArrival' && {
      file_arrival: d.timing.fileArrival,
    }),
    compute_group: d.computeGroup,
    enabled: d.enabled,
  }));

export const marshalServiceNowExportConfigSchema: z.ZodType = z
  .object({
    instanceId: z.string().optional(),
    clientId: z.string().optional(),
    clientSecretUcSecret: z.string().optional(),
  })
  .transform(d => ({
    instance_id: d.instanceId,
    client_id: d.clientId,
    client_secret_uc_secret: d.clientSecretUcSecret,
  }));

export const marshalStreamingPredicateSchema: z.ZodType = z
  .object({
    expression: z.string().optional(),
  })
  .transform(d => ({
    expression: d.expression,
  }));

export const marshalStreamingSourceSchema: z.ZodType = z
  .object({
    table: z.string().optional(),
  })
  .transform(d => ({
    table: d.table,
  }));

export const marshalTableNameSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    tableName: z.string().optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    table_name: d.tableName,
  }));

export const marshalTinesExportConfigSchema: z.ZodType = z
  .object({
    webhookUri: z.string().optional(),
    webhookSecretUcSecret: z.string().optional(),
    exportUpdates: z.boolean().optional(),
  })
  .transform(d => ({
    webhook_uri: d.webhookUri,
    webhook_secret_uc_secret: d.webhookSecretUcSecret,
    export_updates: d.exportUpdates,
  }));

export const marshalUnityCatalogConnectionSchema: z.ZodType = z
  .object({
    connectionName: z.string().optional(),
    connector: z.string().optional(),
    configuration: z.record(z.string(), z.string()).optional(),
    startTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    effectiveStartTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    ingestHistoricalData: z.boolean().optional(),
  })
  .transform(d => ({
    connection_name: d.connectionName,
    connector: d.connector,
    configuration: d.configuration,
    start_time: d.startTime,
    effective_start_time: d.effectiveStartTime,
    ingest_historical_data: d.ingestHistoricalData,
  }));

export const marshalUpdateAlertConfigRequestSchema: z.ZodType = z
  .object({
    alertConfig: z.lazy(() => marshalAlertConfigSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    alert_config: d.alertConfig,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

export const marshalUpdateCommonConfigRequestSchema: z.ZodType = z
  .object({
    commonConfig: z.lazy(() => marshalCommonConfigSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    common_config: d.commonConfig,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

export const marshalUpdateDatasourceConfigRequestSchema: z.ZodType = z
  .object({
    datasourceConfig: z.lazy(() => marshalDatasourceConfigSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    datasource_config: d.datasourceConfig,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

export const marshalUpdateDatasourceRequestSchema: z.ZodType = z
  .object({
    datasource: z.lazy(() => marshalDatasourceSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    datasource: d.datasource,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

export const marshalUpdateRuleConfigRequestSchema: z.ZodType = z
  .object({
    ruleConfig: z.lazy(() => marshalRuleConfigSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    rule_config: d.ruleConfig,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

export const marshalUpdateRuleRequestSchema: z.ZodType = z
  .object({
    rule: z.lazy(() => marshalRuleSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    rule: d.rule,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

export const marshalWebhookExportConfigSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    exportUpdates: z.boolean().optional(),
  })
  .transform(d => ({
    url: d.url,
    export_updates: d.exportUpdates,
  }));

const alertConfigFieldMaskSchema: FieldMaskSchema = {
  defaultSecurityAlertCollationWindow: {
    wire: 'default_security_alert_collation_window',
  },
  defaultSystemAlertCollationWindow: {
    wire: 'default_system_alert_collation_window',
  },
  effectiveDefaultSecurityAlertCollationWindow: {
    wire: 'effective_default_security_alert_collation_window',
  },
  effectiveDefaultSystemAlertCollationWindow: {
    wire: 'effective_default_system_alert_collation_window',
  },
  etag: {wire: 'etag'},
  name: {wire: 'name'},
  securityAlertExportConfig: {
    wire: 'security_alert_export_config',
    children: () => exportConfigFieldMaskSchema,
  },
  systemAlertExportConfig: {
    wire: 'system_alert_export_config',
    children: () => exportConfigFieldMaskSchema,
  },
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by', children: () => principalFieldMaskSchema},
  version: {wire: 'version'},
};

export function alertConfigFieldMask(
  ...paths: string[]
): FieldMask<AlertConfig> {
  return FieldMask.build<AlertConfig>(paths, alertConfigFieldMaskSchema);
}

const autoLoaderFieldMaskSchema: FieldMaskSchema = {
  awsSecretScope: {wire: 'aws_secret_scope'},
  effectiveIncludeExistingFiles: {wire: 'effective_include_existing_files'},
  effectiveRawTable: {
    wire: 'effective_raw_table',
    children: () => tableNameFieldMaskSchema,
  },
  envelope: {wire: 'envelope', children: () => envelopeFieldMaskSchema},
  format: {wire: 'format'},
  formatOptions: {wire: 'format_options'},
  includeExistingFiles: {wire: 'include_existing_files'},
  location: {wire: 'location'},
  overridePartitionColumns: {wire: 'override_partition_columns'},
  queueUrl: {wire: 'queue_url'},
  rawTable: {wire: 'raw_table', children: () => tableNameFieldMaskSchema},
  serviceCredentials: {wire: 'service_credentials'},
};

const cloudWatchLogsEnvelopeFieldMaskSchema: FieldMaskSchema = {
  headerRetention: {wire: 'header_retention'},
};

const commonConfigFieldMaskSchema: FieldMaskSchema = {
  etag: {wire: 'etag'},
  name: {wire: 'name'},
  perResourcePermissionsEnabled: {wire: 'per_resource_permissions_enabled'},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by', children: () => principalFieldMaskSchema},
  version: {wire: 'version'},
};

export function commonConfigFieldMask(
  ...paths: string[]
): FieldMask<CommonConfig> {
  return FieldMask.build<CommonConfig>(paths, commonConfigFieldMaskSchema);
}

const contentPackReferenceFieldMaskSchema: FieldMaskSchema = {
  uuid: {wire: 'uuid'},
  version: {wire: 'version'},
};

const criblEnvelopeFieldMaskSchema: FieldMaskSchema = {
  headerRetention: {wire: 'header_retention'},
  inputFormat: {
    wire: 'input_format',
    children: () => criblEnvelope_InputFormatFieldMaskSchema,
  },
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const criblEnvelope_InputFormatFieldMaskSchema: FieldMaskSchema = {
  csv: {
    wire: 'csv',
    children: () => criblEnvelope_InputFormat_CsvFieldMaskSchema,
  },
  jsonObject: {
    wire: 'json_object',
    children: () => criblEnvelope_InputFormat_JsonObjectFieldMaskSchema,
  },
  jsonString: {
    wire: 'json_string',
    children: () => criblEnvelope_InputFormat_JsonStringFieldMaskSchema,
  },
  xml: {
    wire: 'xml',
    children: () => criblEnvelope_InputFormat_XmlFieldMaskSchema,
  },
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const criblEnvelope_InputFormat_CsvFieldMaskSchema: FieldMaskSchema = {
  options: {wire: 'options'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const criblEnvelope_InputFormat_JsonObjectFieldMaskSchema: FieldMaskSchema = {};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const criblEnvelope_InputFormat_JsonStringFieldMaskSchema: FieldMaskSchema = {};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const criblEnvelope_InputFormat_XmlFieldMaskSchema: FieldMaskSchema = {
  options: {wire: 'options'},
};

const datasourceFieldMaskSchema: FieldMaskSchema = {
  annotations: {wire: 'annotations'},
  autoloader: {wire: 'autoloader', children: () => autoLoaderFieldMaskSchema},
  catalogName: {wire: 'catalog_name'},
  computeMode: {wire: 'compute_mode'},
  computeWorkspaceId: {wire: 'compute_workspace_id'},
  createTime: {wire: 'create_time'},
  createdBy: {wire: 'created_by', children: () => principalFieldMaskSchema},
  datasourceId: {wire: 'datasource_id'},
  datasourceName: {wire: 'datasource_name'},
  description: {wire: 'description'},
  effectiveCatalogName: {wire: 'effective_catalog_name'},
  effectiveDatasourceName: {wire: 'effective_datasource_name'},
  effectiveEventRecoveryQueue: {
    wire: 'effective_event_recovery_queue',
    children: () => effectiveEventRecoveryQueueFieldMaskSchema,
  },
  effectiveHealthChecks: {
    wire: 'effective_health_checks',
    children: () => datasourceEffectiveHealthChecksFieldMaskSchema,
  },
  effectiveRunAsPrincipal: {wire: 'effective_run_as_principal'},
  effectiveSchemaName: {wire: 'effective_schema_name'},
  etag: {wire: 'etag'},
  eventRecoveryQueue: {
    wire: 'event_recovery_queue',
    children: () => eventRecoveryQueueFieldMaskSchema,
  },
  existingTable: {
    wire: 'existing_table',
    children: () => existingTableFieldMaskSchema,
  },
  healthChecks: {
    wire: 'health_checks',
    children: () => datasourceHealthFieldMaskSchema,
  },
  name: {wire: 'name'},
  owner: {wire: 'owner', children: () => principalFieldMaskSchema},
  parsers: {wire: 'parsers'},
  runAsPrincipal: {wire: 'run_as_principal'},
  schedule: {wire: 'schedule', children: () => scheduleFieldMaskSchema},
  schemaName: {wire: 'schema_name'},
  status: {wire: 'status', children: () => datasourceStatusFieldMaskSchema},
  unityCatalogConnection: {
    wire: 'unity_catalog_connection',
    children: () => unityCatalogConnectionFieldMaskSchema,
  },
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by', children: () => principalFieldMaskSchema},
  version: {wire: 'version'},
  warehouseId: {wire: 'warehouse_id'},
};

export function datasourceFieldMask(...paths: string[]): FieldMask<Datasource> {
  return FieldMask.build<Datasource>(paths, datasourceFieldMaskSchema);
}

const datasourceConfigFieldMaskSchema: FieldMaskSchema = {
  defaultComputeMode: {wire: 'default_compute_mode'},
  defaultFolder: {wire: 'default_folder'},
  effectiveDefaultFolder: {wire: 'effective_default_folder'},
  etag: {wire: 'etag'},
  name: {wire: 'name'},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by', children: () => principalFieldMaskSchema},
  version: {wire: 'version'},
};

export function datasourceConfigFieldMask(
  ...paths: string[]
): FieldMask<DatasourceConfig> {
  return FieldMask.build<DatasourceConfig>(
    paths,
    datasourceConfigFieldMaskSchema
  );
}

const datasourceEffectiveHealthChecksFieldMaskSchema: FieldMaskSchema = {
  noDataCheck: {
    wire: 'no_data_check',
    children: () => datasourceEffectiveNoDataCheckFieldMaskSchema,
  },
};

const datasourceEffectiveNoDataCheckFieldMaskSchema: FieldMaskSchema = {
  enabled: {wire: 'enabled'},
  threshold: {wire: 'threshold'},
};

const datasourceHealthFieldMaskSchema: FieldMaskSchema = {
  noDataCheck: {
    wire: 'no_data_check',
    children: () => datasourceHealthNoDataCheckFieldMaskSchema,
  },
};

const datasourceHealthNoDataCheckFieldMaskSchema: FieldMaskSchema = {
  enabled: {wire: 'enabled'},
  threshold: {wire: 'threshold'},
};

const datasourceStatusFieldMaskSchema: FieldMaskSchema = {
  ingestionJob: {
    wire: 'ingestion_job',
    children: () => resourceStatusFieldMaskSchema,
  },
  ingestionPipeline: {
    wire: 'ingestion_pipeline',
    children: () => resourceStatusFieldMaskSchema,
  },
};

const effectiveEventRecoveryQueueFieldMaskSchema: FieldMaskSchema = {
  enabled: {wire: 'enabled'},
  table: {wire: 'table', children: () => tableNameFieldMaskSchema},
};

const envelopeFieldMaskSchema: FieldMaskSchema = {
  cloudWatchLogs: {
    wire: 'cloud_watch_logs',
    children: () => cloudWatchLogsEnvelopeFieldMaskSchema,
  },
  cribl: {wire: 'cribl', children: () => criblEnvelopeFieldMaskSchema},
  jsonArray: {
    wire: 'json_array',
    children: () => jsonArrayEnvelopeFieldMaskSchema,
  },
};

const eventRecoveryQueueFieldMaskSchema: FieldMaskSchema = {
  enabled: {wire: 'enabled'},
};

const existingTableFieldMaskSchema: FieldMaskSchema = {
  catalog: {wire: 'catalog'},
  effectiveCatalog: {wire: 'effective_catalog'},
  effectiveName: {wire: 'effective_name'},
  effectiveSchema: {wire: 'effective_schema'},
  includeExistingRows: {wire: 'include_existing_rows'},
  name: {wire: 'name'},
  schema: {wire: 'schema'},
};

const exportConfigFieldMaskSchema: FieldMaskSchema = {
  enabled: {wire: 'enabled'},
  jira: {wire: 'jira', children: () => jiraExportConfigFieldMaskSchema},
  serviceNow: {
    wire: 'service_now',
    children: () => serviceNowExportConfigFieldMaskSchema,
  },
  tines: {wire: 'tines', children: () => tinesExportConfigFieldMaskSchema},
  webhook: {
    wire: 'webhook',
    children: () => webhookExportConfigFieldMaskSchema,
  },
  workspaceId: {wire: 'workspace_id'},
};

const fileArrivalScheduleFieldMaskSchema: FieldMaskSchema = {
  minTimeBetweenTriggers: {wire: 'min_time_between_triggers'},
  waitAfterLastChange: {wire: 'wait_after_last_change'},
};

const jiraExportConfigFieldMaskSchema: FieldMaskSchema = {
  apiTokenUcSecret: {wire: 'api_token_uc_secret'},
  defaultIssueType: {wire: 'default_issue_type'},
  instanceUrl: {wire: 'instance_url'},
  projectKey: {wire: 'project_key'},
  userEmail: {wire: 'user_email'},
};

const jsonArrayEnvelopeFieldMaskSchema: FieldMaskSchema = {
  path: {wire: 'path'},
};

const principalFieldMaskSchema: FieldMaskSchema = {
  displayName: {wire: 'display_name'},
  email: {wire: 'email'},
  id: {wire: 'id'},
  principalType: {wire: 'principal_type'},
};

const resourceStatusFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  jobId: {wire: 'job_id'},
  lastCompleteTime: {wire: 'last_complete_time'},
  lastErrorMessage: {wire: 'last_error_message'},
  lastStartTime: {wire: 'last_start_time'},
  lastStatusChangeTime: {wire: 'last_status_change_time'},
  lifecycleState: {wire: 'lifecycle_state'},
  pipelineId: {wire: 'pipeline_id'},
  runState: {wire: 'run_state'},
};

const ruleFieldMaskSchema: FieldMaskSchema = {
  annotations: {wire: 'annotations'},
  batch: {wire: 'batch', children: () => ruleInputBatchFieldMaskSchema},
  catalogName: {wire: 'catalog_name'},
  category: {wire: 'category'},
  computeWorkspaceId: {wire: 'compute_workspace_id'},
  contentResourceId: {wire: 'content_resource_id'},
  createTime: {wire: 'create_time'},
  createdBy: {wire: 'created_by', children: () => principalFieldMaskSchema},
  deduplication: {wire: 'deduplication'},
  deduplicationTimeWindow: {wire: 'deduplication_time_window'},
  description: {wire: 'description'},
  effectiveCatalogName: {wire: 'effective_catalog_name'},
  effectiveRuleName: {wire: 'effective_rule_name'},
  effectiveRunAsPrincipal: {wire: 'effective_run_as_principal'},
  effectiveSchemaName: {wire: 'effective_schema_name'},
  etag: {wire: 'etag'},
  fidelity: {wire: 'fidelity'},
  mitre: {wire: 'mitre'},
  name: {wire: 'name'},
  objective: {wire: 'objective'},
  originalContentPack: {
    wire: 'original_content_pack',
    children: () => contentPackReferenceFieldMaskSchema,
  },
  output: {wire: 'output', children: () => ruleOutputFieldMaskSchema},
  owner: {wire: 'owner', children: () => principalFieldMaskSchema},
  references: {wire: 'references'},
  ruleId: {wire: 'rule_id'},
  ruleName: {wire: 'rule_name'},
  runAsPrincipal: {wire: 'run_as_principal'},
  runbook: {wire: 'runbook'},
  schedule: {wire: 'schedule', children: () => ruleScheduleFieldMaskSchema},
  schemaName: {wire: 'schema_name'},
  severity: {wire: 'severity'},
  status: {wire: 'status', children: () => resourceStatusFieldMaskSchema},
  streaming: {
    wire: 'streaming',
    children: () => ruleInputStreamingFieldMaskSchema,
  },
  suppressUntilTime: {wire: 'suppress_until_time'},
  timerange: {wire: 'timerange', children: () => ruleTimeRangeFieldMaskSchema},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by', children: () => principalFieldMaskSchema},
  version: {wire: 'version'},
};

export function ruleFieldMask(...paths: string[]): FieldMask<Rule> {
  return FieldMask.build<Rule>(paths, ruleFieldMaskSchema);
}

const ruleConfigFieldMaskSchema: FieldMaskSchema = {
  defaultFolder: {wire: 'default_folder'},
  defaultSchedule: {
    wire: 'default_schedule',
    children: () => ruleScheduleFieldMaskSchema,
  },
  defaultSignalCollationWindow: {wire: 'default_signal_collation_window'},
  detectionCategories: {wire: 'detection_categories'},
  effectiveDefaultFolder: {wire: 'effective_default_folder'},
  effectiveDetectionCategories: {wire: 'effective_detection_categories'},
  etag: {wire: 'etag'},
  name: {wire: 'name'},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by', children: () => principalFieldMaskSchema},
  version: {wire: 'version'},
};

export function ruleConfigFieldMask(...paths: string[]): FieldMask<RuleConfig> {
  return FieldMask.build<RuleConfig>(paths, ruleConfigFieldMaskSchema);
}

const ruleInputBatchFieldMaskSchema: FieldMaskSchema = {
  custom: {
    wire: 'custom',
    children: () => ruleInputCustomNotebookFieldMaskSchema,
  },
  sql: {wire: 'sql', children: () => ruleInputBatchSqlFieldMaskSchema},
  warehouseId: {wire: 'warehouse_id'},
};

const ruleInputBatchSqlFieldMaskSchema: FieldMaskSchema = {
  defaultCatalogName: {wire: 'default_catalog_name'},
  defaultSchemaName: {wire: 'default_schema_name'},
  query: {wire: 'query'},
};

const ruleInputCustomNotebookFieldMaskSchema: FieldMaskSchema = {
  notebook: {wire: 'notebook'},
  options: {wire: 'options'},
};

const ruleInputStreamingFieldMaskSchema: FieldMaskSchema = {
  predicate: {
    wire: 'predicate',
    children: () => streamingPredicateFieldMaskSchema,
  },
  source: {wire: 'source', children: () => streamingSourceFieldMaskSchema},
};

const ruleOutputFieldMaskSchema: FieldMaskSchema = {
  context: {wire: 'context'},
  defaultContext: {wire: 'default_context'},
  eventTimeColumn: {wire: 'event_time_column'},
  summary: {wire: 'summary'},
};

const ruleScheduleFieldMaskSchema: FieldMaskSchema = {
  atLeastEvery: {wire: 'at_least_every'},
  cronExpression: {wire: 'cron_expression'},
  enabled: {wire: 'enabled'},
};

const ruleTimeRangeFieldMaskSchema: FieldMaskSchema = {
  extendLookback: {wire: 'extend_lookback'},
};

const scheduleFieldMaskSchema: FieldMaskSchema = {
  atLeastEvery: {wire: 'at_least_every'},
  computeGroup: {wire: 'compute_group'},
  continuous: {wire: 'continuous'},
  cronExpression: {wire: 'cron_expression'},
  enabled: {wire: 'enabled'},
  fileArrival: {
    wire: 'file_arrival',
    children: () => fileArrivalScheduleFieldMaskSchema,
  },
};

const serviceNowExportConfigFieldMaskSchema: FieldMaskSchema = {
  clientId: {wire: 'client_id'},
  clientSecretUcSecret: {wire: 'client_secret_uc_secret'},
  instanceId: {wire: 'instance_id'},
};

const streamingPredicateFieldMaskSchema: FieldMaskSchema = {
  expression: {wire: 'expression'},
};

const streamingSourceFieldMaskSchema: FieldMaskSchema = {
  table: {wire: 'table'},
};

const tableNameFieldMaskSchema: FieldMaskSchema = {
  catalogName: {wire: 'catalog_name'},
  schemaName: {wire: 'schema_name'},
  tableName: {wire: 'table_name'},
};

const tinesExportConfigFieldMaskSchema: FieldMaskSchema = {
  exportUpdates: {wire: 'export_updates'},
  webhookSecretUcSecret: {wire: 'webhook_secret_uc_secret'},
  webhookUri: {wire: 'webhook_uri'},
};

const unityCatalogConnectionFieldMaskSchema: FieldMaskSchema = {
  configuration: {wire: 'configuration'},
  connectionName: {wire: 'connection_name'},
  connector: {wire: 'connector'},
  effectiveStartTime: {wire: 'effective_start_time'},
  ingestHistoricalData: {wire: 'ingest_historical_data'},
  startTime: {wire: 'start_time'},
};

const webhookExportConfigFieldMaskSchema: FieldMaskSchema = {
  exportUpdates: {wire: 'export_updates'},
  url: {wire: 'url'},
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

/** Converts AlertConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertConfig): string =>
    jsonBigint.stringify(marshalAlertConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertConfig =>
    unmarshalAlertConfigSchema.parse(parseJson(json)),
};

/** Converts AutoLoader messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AutoLoader = {
  /** Returns the JSON of the message. */
  toJson: (message: AutoLoader): string =>
    jsonBigint.stringify(marshalAutoLoaderSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AutoLoader =>
    unmarshalAutoLoaderSchema.parse(parseJson(json)),
};

/** Converts BuiltinParser messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BuiltinParser = {
  /** Returns the JSON of the message. */
  toJson: (message: BuiltinParser): string =>
    jsonBigint.stringify(marshalBuiltinParserSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BuiltinParser =>
    unmarshalBuiltinParserSchema.parse(parseJson(json)),
};

/** Converts BuiltinParserVersion messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BuiltinParserVersion = {
  /** Returns the JSON of the message. */
  toJson: (message: BuiltinParserVersion): string =>
    jsonBigint.stringify(marshalBuiltinParserVersionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BuiltinParserVersion =>
    unmarshalBuiltinParserVersionSchema.parse(parseJson(json)),
};

/** Converts CloudWatchLogsEnvelope messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CloudWatchLogsEnvelope = {
  /** Returns the JSON of the message. */
  toJson: (message: CloudWatchLogsEnvelope): string =>
    jsonBigint.stringify(marshalCloudWatchLogsEnvelopeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CloudWatchLogsEnvelope =>
    unmarshalCloudWatchLogsEnvelopeSchema.parse(parseJson(json)),
};

/** Converts CommonConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CommonConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: CommonConfig): string =>
    jsonBigint.stringify(marshalCommonConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CommonConfig =>
    unmarshalCommonConfigSchema.parse(parseJson(json)),
};

/** Converts ContentLibraryRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ContentLibraryRule = {
  /** Returns the JSON of the message. */
  toJson: (message: ContentLibraryRule): string =>
    jsonBigint.stringify(marshalContentLibraryRuleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ContentLibraryRule =>
    unmarshalContentLibraryRuleSchema.parse(parseJson(json)),
};

/** Converts ContentLibraryRuleTemplate messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ContentLibraryRuleTemplate = {
  /** Returns the JSON of the message. */
  toJson: (message: ContentLibraryRuleTemplate): string =>
    jsonBigint.stringify(
      marshalContentLibraryRuleTemplateSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ContentLibraryRuleTemplate =>
    unmarshalContentLibraryRuleTemplateSchema.parse(parseJson(json)),
};

/** Converts ContentLibraryTableParameter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ContentLibraryTableParameter = {
  /** Returns the JSON of the message. */
  toJson: (message: ContentLibraryTableParameter): string =>
    jsonBigint.stringify(
      marshalContentLibraryTableParameterSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ContentLibraryTableParameter =>
    unmarshalContentLibraryTableParameterSchema.parse(parseJson(json)),
};

/** Converts ContentPackReference messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ContentPackReference = {
  /** Returns the JSON of the message. */
  toJson: (message: ContentPackReference): string =>
    jsonBigint.stringify(marshalContentPackReferenceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ContentPackReference =>
    unmarshalContentPackReferenceSchema.parse(parseJson(json)),
};

/** Converts CreateDatasourceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateDatasourceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateDatasourceRequest): string =>
    jsonBigint.stringify(marshalCreateDatasourceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateDatasourceRequest =>
    unmarshalCreateDatasourceRequestSchema.parse(parseJson(json)),
};

/** Converts CreateParserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateParserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateParserRequest): string =>
    jsonBigint.stringify(marshalCreateParserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateParserRequest =>
    unmarshalCreateParserRequestSchema.parse(parseJson(json)),
};

/** Converts CreateParserVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateParserVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateParserVersionRequest): string =>
    jsonBigint.stringify(
      marshalCreateParserVersionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateParserVersionRequest =>
    unmarshalCreateParserVersionRequestSchema.parse(parseJson(json)),
};

/** Converts CreateRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRuleRequest): string =>
    jsonBigint.stringify(marshalCreateRuleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRuleRequest =>
    unmarshalCreateRuleRequestSchema.parse(parseJson(json)),
};

/** Converts CriblEnvelope messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CriblEnvelope = {
  /** Returns the JSON of the message. */
  toJson: (message: CriblEnvelope): string =>
    jsonBigint.stringify(marshalCriblEnvelopeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CriblEnvelope =>
    unmarshalCriblEnvelopeSchema.parse(parseJson(json)),
};

/** Converts CriblEnvelope_InputFormat messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CriblEnvelope_InputFormat = {
  /** Returns the JSON of the message. */
  toJson: (message: CriblEnvelope_InputFormat): string =>
    jsonBigint.stringify(marshalCriblEnvelope_InputFormatSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CriblEnvelope_InputFormat =>
    unmarshalCriblEnvelope_InputFormatSchema.parse(parseJson(json)),
};

/** Converts CriblEnvelope_InputFormat_Csv messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CriblEnvelope_InputFormat_Csv = {
  /** Returns the JSON of the message. */
  toJson: (message: CriblEnvelope_InputFormat_Csv): string =>
    jsonBigint.stringify(
      marshalCriblEnvelope_InputFormat_CsvSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CriblEnvelope_InputFormat_Csv =>
    unmarshalCriblEnvelope_InputFormat_CsvSchema.parse(parseJson(json)),
};

/** Converts CriblEnvelope_InputFormat_JsonObject messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CriblEnvelope_InputFormat_JsonObject = {
  /** Returns the JSON of the message. */
  toJson: (message: CriblEnvelope_InputFormat_JsonObject): string =>
    jsonBigint.stringify(
      marshalCriblEnvelope_InputFormat_JsonObjectSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CriblEnvelope_InputFormat_JsonObject =>
    unmarshalCriblEnvelope_InputFormat_JsonObjectSchema.parse(parseJson(json)),
};

/** Converts CriblEnvelope_InputFormat_JsonString messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CriblEnvelope_InputFormat_JsonString = {
  /** Returns the JSON of the message. */
  toJson: (message: CriblEnvelope_InputFormat_JsonString): string =>
    jsonBigint.stringify(
      marshalCriblEnvelope_InputFormat_JsonStringSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CriblEnvelope_InputFormat_JsonString =>
    unmarshalCriblEnvelope_InputFormat_JsonStringSchema.parse(parseJson(json)),
};

/** Converts CriblEnvelope_InputFormat_Xml messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CriblEnvelope_InputFormat_Xml = {
  /** Returns the JSON of the message. */
  toJson: (message: CriblEnvelope_InputFormat_Xml): string =>
    jsonBigint.stringify(
      marshalCriblEnvelope_InputFormat_XmlSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CriblEnvelope_InputFormat_Xml =>
    unmarshalCriblEnvelope_InputFormat_XmlSchema.parse(parseJson(json)),
};

/** Converts Datasource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Datasource = {
  /** Returns the JSON of the message. */
  toJson: (message: Datasource): string =>
    jsonBigint.stringify(marshalDatasourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Datasource =>
    unmarshalDatasourceSchema.parse(parseJson(json)),
};

/** Converts DatasourceConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatasourceConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: DatasourceConfig): string =>
    jsonBigint.stringify(marshalDatasourceConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatasourceConfig =>
    unmarshalDatasourceConfigSchema.parse(parseJson(json)),
};

/** Converts DatasourceEffectiveHealthChecks messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatasourceEffectiveHealthChecks = {
  /** Returns the JSON of the message. */
  toJson: (message: DatasourceEffectiveHealthChecks): string =>
    jsonBigint.stringify(
      marshalDatasourceEffectiveHealthChecksSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatasourceEffectiveHealthChecks =>
    unmarshalDatasourceEffectiveHealthChecksSchema.parse(parseJson(json)),
};

/** Converts DatasourceEffectiveNoDataCheck messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatasourceEffectiveNoDataCheck = {
  /** Returns the JSON of the message. */
  toJson: (message: DatasourceEffectiveNoDataCheck): string =>
    jsonBigint.stringify(
      marshalDatasourceEffectiveNoDataCheckSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatasourceEffectiveNoDataCheck =>
    unmarshalDatasourceEffectiveNoDataCheckSchema.parse(parseJson(json)),
};

/** Converts DatasourceHealth messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatasourceHealth = {
  /** Returns the JSON of the message. */
  toJson: (message: DatasourceHealth): string =>
    jsonBigint.stringify(marshalDatasourceHealthSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatasourceHealth =>
    unmarshalDatasourceHealthSchema.parse(parseJson(json)),
};

/** Converts DatasourceHealthNoDataCheck messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatasourceHealthNoDataCheck = {
  /** Returns the JSON of the message. */
  toJson: (message: DatasourceHealthNoDataCheck): string =>
    jsonBigint.stringify(
      marshalDatasourceHealthNoDataCheckSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatasourceHealthNoDataCheck =>
    unmarshalDatasourceHealthNoDataCheckSchema.parse(parseJson(json)),
};

/** Converts DatasourceStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatasourceStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: DatasourceStatus): string =>
    jsonBigint.stringify(marshalDatasourceStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatasourceStatus =>
    unmarshalDatasourceStatusSchema.parse(parseJson(json)),
};

/** Converts DeleteDatasourceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteDatasourceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteDatasourceRequest): string =>
    jsonBigint.stringify(marshalDeleteDatasourceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteDatasourceRequest =>
    unmarshalDeleteDatasourceRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteParserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteParserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteParserRequest): string =>
    jsonBigint.stringify(marshalDeleteParserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteParserRequest =>
    unmarshalDeleteParserRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteParserVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteParserVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteParserVersionRequest): string =>
    jsonBigint.stringify(
      marshalDeleteParserVersionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteParserVersionRequest =>
    unmarshalDeleteParserVersionRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRuleRequest): string =>
    jsonBigint.stringify(marshalDeleteRuleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRuleRequest =>
    unmarshalDeleteRuleRequestSchema.parse(parseJson(json)),
};

/** Converts EffectiveEventRecoveryQueue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EffectiveEventRecoveryQueue = {
  /** Returns the JSON of the message. */
  toJson: (message: EffectiveEventRecoveryQueue): string =>
    jsonBigint.stringify(
      marshalEffectiveEventRecoveryQueueSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EffectiveEventRecoveryQueue =>
    unmarshalEffectiveEventRecoveryQueueSchema.parse(parseJson(json)),
};

/** Converts Envelope messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Envelope = {
  /** Returns the JSON of the message. */
  toJson: (message: Envelope): string =>
    jsonBigint.stringify(marshalEnvelopeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Envelope =>
    unmarshalEnvelopeSchema.parse(parseJson(json)),
};

/** Converts EventRecoveryQueue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EventRecoveryQueue = {
  /** Returns the JSON of the message. */
  toJson: (message: EventRecoveryQueue): string =>
    jsonBigint.stringify(marshalEventRecoveryQueueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EventRecoveryQueue =>
    unmarshalEventRecoveryQueueSchema.parse(parseJson(json)),
};

/** Converts ExistingTable messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExistingTable = {
  /** Returns the JSON of the message. */
  toJson: (message: ExistingTable): string =>
    jsonBigint.stringify(marshalExistingTableSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExistingTable =>
    unmarshalExistingTableSchema.parse(parseJson(json)),
};

/** Converts ExportConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExportConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ExportConfig): string =>
    jsonBigint.stringify(marshalExportConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExportConfig =>
    unmarshalExportConfigSchema.parse(parseJson(json)),
};

/** Converts FileArrivalSchedule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FileArrivalSchedule = {
  /** Returns the JSON of the message. */
  toJson: (message: FileArrivalSchedule): string =>
    jsonBigint.stringify(marshalFileArrivalScheduleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FileArrivalSchedule =>
    unmarshalFileArrivalScheduleSchema.parse(parseJson(json)),
};

/** Converts GetAlertConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAlertConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAlertConfigRequest): string =>
    jsonBigint.stringify(marshalGetAlertConfigRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAlertConfigRequest =>
    unmarshalGetAlertConfigRequestSchema.parse(parseJson(json)),
};

/** Converts GetBuiltinParserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetBuiltinParserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetBuiltinParserRequest): string =>
    jsonBigint.stringify(marshalGetBuiltinParserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetBuiltinParserRequest =>
    unmarshalGetBuiltinParserRequestSchema.parse(parseJson(json)),
};

/** Converts GetBuiltinParserVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetBuiltinParserVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetBuiltinParserVersionRequest): string =>
    jsonBigint.stringify(
      marshalGetBuiltinParserVersionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetBuiltinParserVersionRequest =>
    unmarshalGetBuiltinParserVersionRequestSchema.parse(parseJson(json)),
};

/** Converts GetCommonConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCommonConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCommonConfigRequest): string =>
    jsonBigint.stringify(marshalGetCommonConfigRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCommonConfigRequest =>
    unmarshalGetCommonConfigRequestSchema.parse(parseJson(json)),
};

/** Converts GetContentLibraryRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetContentLibraryRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetContentLibraryRuleRequest): string =>
    jsonBigint.stringify(
      marshalGetContentLibraryRuleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetContentLibraryRuleRequest =>
    unmarshalGetContentLibraryRuleRequestSchema.parse(parseJson(json)),
};

/** Converts GetDatasourceConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetDatasourceConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetDatasourceConfigRequest): string =>
    jsonBigint.stringify(
      marshalGetDatasourceConfigRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetDatasourceConfigRequest =>
    unmarshalGetDatasourceConfigRequestSchema.parse(parseJson(json)),
};

/** Converts GetDatasourceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetDatasourceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetDatasourceRequest): string =>
    jsonBigint.stringify(marshalGetDatasourceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetDatasourceRequest =>
    unmarshalGetDatasourceRequestSchema.parse(parseJson(json)),
};

/** Converts GetParserRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetParserRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetParserRequest): string =>
    jsonBigint.stringify(marshalGetParserRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetParserRequest =>
    unmarshalGetParserRequestSchema.parse(parseJson(json)),
};

/** Converts GetParserVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetParserVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetParserVersionRequest): string =>
    jsonBigint.stringify(marshalGetParserVersionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetParserVersionRequest =>
    unmarshalGetParserVersionRequestSchema.parse(parseJson(json)),
};

/** Converts GetRuleConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRuleConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRuleConfigRequest): string =>
    jsonBigint.stringify(marshalGetRuleConfigRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRuleConfigRequest =>
    unmarshalGetRuleConfigRequestSchema.parse(parseJson(json)),
};

/** Converts GetRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRuleRequest): string =>
    jsonBigint.stringify(marshalGetRuleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRuleRequest =>
    unmarshalGetRuleRequestSchema.parse(parseJson(json)),
};

/** Converts JiraExportConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JiraExportConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: JiraExportConfig): string =>
    jsonBigint.stringify(marshalJiraExportConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JiraExportConfig =>
    unmarshalJiraExportConfigSchema.parse(parseJson(json)),
};

/** Converts JsonArrayEnvelope messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JsonArrayEnvelope = {
  /** Returns the JSON of the message. */
  toJson: (message: JsonArrayEnvelope): string =>
    jsonBigint.stringify(marshalJsonArrayEnvelopeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JsonArrayEnvelope =>
    unmarshalJsonArrayEnvelopeSchema.parse(parseJson(json)),
};

/** Converts ListBuiltinParserVersionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListBuiltinParserVersionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListBuiltinParserVersionsRequest): string =>
    jsonBigint.stringify(
      marshalListBuiltinParserVersionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListBuiltinParserVersionsRequest =>
    unmarshalListBuiltinParserVersionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListBuiltinParserVersionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListBuiltinParserVersionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListBuiltinParserVersionsResponse): string =>
    jsonBigint.stringify(
      marshalListBuiltinParserVersionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListBuiltinParserVersionsResponse =>
    unmarshalListBuiltinParserVersionsResponseSchema.parse(parseJson(json)),
};

/** Converts ListBuiltinParsersRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListBuiltinParsersRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListBuiltinParsersRequest): string =>
    jsonBigint.stringify(marshalListBuiltinParsersRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListBuiltinParsersRequest =>
    unmarshalListBuiltinParsersRequestSchema.parse(parseJson(json)),
};

/** Converts ListBuiltinParsersResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListBuiltinParsersResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListBuiltinParsersResponse): string =>
    jsonBigint.stringify(
      marshalListBuiltinParsersResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListBuiltinParsersResponse =>
    unmarshalListBuiltinParsersResponseSchema.parse(parseJson(json)),
};

/** Converts ListContentLibraryRulesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListContentLibraryRulesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListContentLibraryRulesRequest): string =>
    jsonBigint.stringify(
      marshalListContentLibraryRulesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListContentLibraryRulesRequest =>
    unmarshalListContentLibraryRulesRequestSchema.parse(parseJson(json)),
};

/** Converts ListContentLibraryRulesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListContentLibraryRulesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListContentLibraryRulesResponse): string =>
    jsonBigint.stringify(
      marshalListContentLibraryRulesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListContentLibraryRulesResponse =>
    unmarshalListContentLibraryRulesResponseSchema.parse(parseJson(json)),
};

/** Converts ListDatasourcesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDatasourcesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDatasourcesRequest): string =>
    jsonBigint.stringify(marshalListDatasourcesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDatasourcesRequest =>
    unmarshalListDatasourcesRequestSchema.parse(parseJson(json)),
};

/** Converts ListDatasourcesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDatasourcesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDatasourcesResponse): string =>
    jsonBigint.stringify(marshalListDatasourcesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDatasourcesResponse =>
    unmarshalListDatasourcesResponseSchema.parse(parseJson(json)),
};

/** Converts ListParserVersionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListParserVersionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListParserVersionsRequest): string =>
    jsonBigint.stringify(marshalListParserVersionsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListParserVersionsRequest =>
    unmarshalListParserVersionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListParserVersionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListParserVersionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListParserVersionsResponse): string =>
    jsonBigint.stringify(
      marshalListParserVersionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListParserVersionsResponse =>
    unmarshalListParserVersionsResponseSchema.parse(parseJson(json)),
};

/** Converts ListParsersRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListParsersRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListParsersRequest): string =>
    jsonBigint.stringify(marshalListParsersRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListParsersRequest =>
    unmarshalListParsersRequestSchema.parse(parseJson(json)),
};

/** Converts ListParsersResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListParsersResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListParsersResponse): string =>
    jsonBigint.stringify(marshalListParsersResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListParsersResponse =>
    unmarshalListParsersResponseSchema.parse(parseJson(json)),
};

/** Converts ListRulesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRulesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRulesRequest): string =>
    jsonBigint.stringify(marshalListRulesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRulesRequest =>
    unmarshalListRulesRequestSchema.parse(parseJson(json)),
};

/** Converts ListRulesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRulesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRulesResponse): string =>
    jsonBigint.stringify(marshalListRulesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRulesResponse =>
    unmarshalListRulesResponseSchema.parse(parseJson(json)),
};

/** Converts Parser messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Parser = {
  /** Returns the JSON of the message. */
  toJson: (message: Parser): string =>
    jsonBigint.stringify(marshalParserSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Parser =>
    unmarshalParserSchema.parse(parseJson(json)),
};

/** Converts ParserRef messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ParserRef = {
  /** Returns the JSON of the message. */
  toJson: (message: ParserRef): string =>
    jsonBigint.stringify(marshalParserRefSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ParserRef =>
    unmarshalParserRefSchema.parse(parseJson(json)),
};

/** Converts ParserTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ParserTag = {
  /** Returns the JSON of the message. */
  toJson: (message: ParserTag): string =>
    jsonBigint.stringify(marshalParserTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ParserTag =>
    unmarshalParserTagSchema.parse(parseJson(json)),
};

/** Converts ParserVersion messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ParserVersion = {
  /** Returns the JSON of the message. */
  toJson: (message: ParserVersion): string =>
    jsonBigint.stringify(marshalParserVersionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ParserVersion =>
    unmarshalParserVersionSchema.parse(parseJson(json)),
};

/** Converts Principal messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Principal = {
  /** Returns the JSON of the message. */
  toJson: (message: Principal): string =>
    jsonBigint.stringify(marshalPrincipalSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Principal =>
    unmarshalPrincipalSchema.parse(parseJson(json)),
};

/** Converts ResourceStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResourceStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: ResourceStatus): string =>
    jsonBigint.stringify(marshalResourceStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResourceStatus =>
    unmarshalResourceStatusSchema.parse(parseJson(json)),
};

/** Converts Rule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Rule = {
  /** Returns the JSON of the message. */
  toJson: (message: Rule): string =>
    jsonBigint.stringify(marshalRuleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Rule => unmarshalRuleSchema.parse(parseJson(json)),
};

/** Converts RuleConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RuleConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: RuleConfig): string =>
    jsonBigint.stringify(marshalRuleConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RuleConfig =>
    unmarshalRuleConfigSchema.parse(parseJson(json)),
};

/** Converts RuleInputBatch messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RuleInputBatch = {
  /** Returns the JSON of the message. */
  toJson: (message: RuleInputBatch): string =>
    jsonBigint.stringify(marshalRuleInputBatchSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RuleInputBatch =>
    unmarshalRuleInputBatchSchema.parse(parseJson(json)),
};

/** Converts RuleInputBatchSql messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RuleInputBatchSql = {
  /** Returns the JSON of the message. */
  toJson: (message: RuleInputBatchSql): string =>
    jsonBigint.stringify(marshalRuleInputBatchSqlSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RuleInputBatchSql =>
    unmarshalRuleInputBatchSqlSchema.parse(parseJson(json)),
};

/** Converts RuleInputCustomNotebook messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RuleInputCustomNotebook = {
  /** Returns the JSON of the message. */
  toJson: (message: RuleInputCustomNotebook): string =>
    jsonBigint.stringify(marshalRuleInputCustomNotebookSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RuleInputCustomNotebook =>
    unmarshalRuleInputCustomNotebookSchema.parse(parseJson(json)),
};

/** Converts RuleInputStreaming messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RuleInputStreaming = {
  /** Returns the JSON of the message. */
  toJson: (message: RuleInputStreaming): string =>
    jsonBigint.stringify(marshalRuleInputStreamingSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RuleInputStreaming =>
    unmarshalRuleInputStreamingSchema.parse(parseJson(json)),
};

/** Converts RuleMitreMapping messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RuleMitreMapping = {
  /** Returns the JSON of the message. */
  toJson: (message: RuleMitreMapping): string =>
    jsonBigint.stringify(marshalRuleMitreMappingSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RuleMitreMapping =>
    unmarshalRuleMitreMappingSchema.parse(parseJson(json)),
};

/** Converts RuleOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RuleOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: RuleOutput): string =>
    jsonBigint.stringify(marshalRuleOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RuleOutput =>
    unmarshalRuleOutputSchema.parse(parseJson(json)),
};

/** Converts RuleSchedule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RuleSchedule = {
  /** Returns the JSON of the message. */
  toJson: (message: RuleSchedule): string =>
    jsonBigint.stringify(marshalRuleScheduleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RuleSchedule =>
    unmarshalRuleScheduleSchema.parse(parseJson(json)),
};

/** Converts RuleTimeRange messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RuleTimeRange = {
  /** Returns the JSON of the message. */
  toJson: (message: RuleTimeRange): string =>
    jsonBigint.stringify(marshalRuleTimeRangeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RuleTimeRange =>
    unmarshalRuleTimeRangeSchema.parse(parseJson(json)),
};

/** Converts Schedule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Schedule = {
  /** Returns the JSON of the message. */
  toJson: (message: Schedule): string =>
    jsonBigint.stringify(marshalScheduleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Schedule =>
    unmarshalScheduleSchema.parse(parseJson(json)),
};

/** Converts ServiceNowExportConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceNowExportConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceNowExportConfig): string =>
    jsonBigint.stringify(marshalServiceNowExportConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceNowExportConfig =>
    unmarshalServiceNowExportConfigSchema.parse(parseJson(json)),
};

/** Converts StreamingPredicate messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StreamingPredicate = {
  /** Returns the JSON of the message. */
  toJson: (message: StreamingPredicate): string =>
    jsonBigint.stringify(marshalStreamingPredicateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StreamingPredicate =>
    unmarshalStreamingPredicateSchema.parse(parseJson(json)),
};

/** Converts StreamingSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StreamingSource = {
  /** Returns the JSON of the message. */
  toJson: (message: StreamingSource): string =>
    jsonBigint.stringify(marshalStreamingSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StreamingSource =>
    unmarshalStreamingSourceSchema.parse(parseJson(json)),
};

/** Converts TableName messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TableName = {
  /** Returns the JSON of the message. */
  toJson: (message: TableName): string =>
    jsonBigint.stringify(marshalTableNameSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TableName =>
    unmarshalTableNameSchema.parse(parseJson(json)),
};

/** Converts TinesExportConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TinesExportConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: TinesExportConfig): string =>
    jsonBigint.stringify(marshalTinesExportConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TinesExportConfig =>
    unmarshalTinesExportConfigSchema.parse(parseJson(json)),
};

/** Converts UnityCatalogConnection messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UnityCatalogConnection = {
  /** Returns the JSON of the message. */
  toJson: (message: UnityCatalogConnection): string =>
    jsonBigint.stringify(marshalUnityCatalogConnectionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UnityCatalogConnection =>
    unmarshalUnityCatalogConnectionSchema.parse(parseJson(json)),
};

/** Converts UpdateAlertConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAlertConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAlertConfigRequest): string =>
    jsonBigint.stringify(marshalUpdateAlertConfigRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAlertConfigRequest =>
    unmarshalUpdateAlertConfigRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateCommonConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCommonConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCommonConfigRequest): string =>
    jsonBigint.stringify(marshalUpdateCommonConfigRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCommonConfigRequest =>
    unmarshalUpdateCommonConfigRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateDatasourceConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateDatasourceConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateDatasourceConfigRequest): string =>
    jsonBigint.stringify(
      marshalUpdateDatasourceConfigRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateDatasourceConfigRequest =>
    unmarshalUpdateDatasourceConfigRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateDatasourceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateDatasourceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateDatasourceRequest): string =>
    jsonBigint.stringify(marshalUpdateDatasourceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateDatasourceRequest =>
    unmarshalUpdateDatasourceRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateRuleConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRuleConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRuleConfigRequest): string =>
    jsonBigint.stringify(marshalUpdateRuleConfigRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRuleConfigRequest =>
    unmarshalUpdateRuleConfigRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRuleRequest): string =>
    jsonBigint.stringify(marshalUpdateRuleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRuleRequest =>
    unmarshalUpdateRuleRequestSchema.parse(parseJson(json)),
};

/** Converts WebhookExportConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WebhookExportConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: WebhookExportConfig): string =>
    jsonBigint.stringify(marshalWebhookExportConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WebhookExportConfig =>
    unmarshalWebhookExportConfigSchema.parse(parseJson(json)),
};
