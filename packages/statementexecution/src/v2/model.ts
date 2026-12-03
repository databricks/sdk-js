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

/** The name of the base data type. This doesn't include details for complex types such as STRUCT, MAP or ARRAY. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ColumnTypeName = {
  /** Boolean values. */
  BOOLEAN: 'BOOLEAN',
  /** 8-bit signed integers; alias `TINYINT`. */
  BYTE: 'BYTE',
  /** 16-bit signed integers; alias `SMALLINT`. */
  SHORT: 'SHORT',
  /** 32-bit signed integers; alias `INTEGER`. */
  INT: 'INT',
  /** 64-bit signed integers; alias `BIGINT`. */
  LONG: 'LONG',
  /** Single-precision floating-point numbers; alias `REAL`. */
  FLOAT: 'FLOAT',
  /** Double-precision floating-point numbers. */
  DOUBLE: 'DOUBLE',
  /** Calendar dates without a time of day. */
  DATE: 'DATE',
  /** Timestamps with session time zone. */
  TIMESTAMP: 'TIMESTAMP',
  /** Character strings. */
  STRING: 'STRING',
  /** Byte sequences. */
  BINARY: 'BINARY',
  /** Fixed-precision decimal numbers; aliases `DEC` and `NUMERIC`. */
  DECIMAL: 'DECIMAL',
  /** Time intervals. */
  INTERVAL: 'INTERVAL',
  /** Arrays of values. */
  ARRAY: 'ARRAY',
  /** Structs with named fields. */
  STRUCT: 'STRUCT',
  /** Maps of keys to values. */
  MAP: 'MAP',
  /** Fixed-length character strings. */
  CHAR: 'CHAR',
  /** The null type. */
  NULL: 'NULL',
  /** A user-defined type. */
  USER_DEFINED_TYPE: 'USER_DEFINED_TYPE',
} as const;
export type ColumnTypeName =
  | (typeof ColumnTypeName)[keyof typeof ColumnTypeName]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const FetchDisposition = {
  FETCH_DISPOSITION_UNSPECIFIED: 'FETCH_DISPOSITION_UNSPECIFIED',
  INLINE: 'INLINE',
  EXTERNAL_LINKS: 'EXTERNAL_LINKS',
} as const;
export type FetchDisposition =
  | (typeof FetchDisposition)[keyof typeof FetchDisposition]
  | (string & {});

/** The format of the result data. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Format = {
  /** Default value. The format is not set. */
  FORMAT_UNSPECIFIED: 'FORMAT_UNSPECIFIED',
  /**
   * An array of arrays of values, where each value is either the string representation of a value or
   * `null`. Supported with the `INLINE` and `EXTERNAL_LINKS` dispositions.
   */
  JSON_ARRAY: 'JSON_ARRAY',
  /** The Apache Arrow streaming format. Supported only with the `EXTERNAL_LINKS` disposition. */
  ARROW_STREAM: 'ARROW_STREAM',
  /**
   * Comma-separated values as defined by RFC 4180, with a header row in the first chunk. Supported only
   * with the `EXTERNAL_LINKS` disposition.
   */
  CSV: 'CSV',
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

/** Error codes that classify a failed statement execution. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ServiceErrorCode = {
  /** The failure could not be classified. */
  UNKNOWN: 'UNKNOWN',
  /** An internal error in the service. */
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  /** The service is temporarily unavailable. Retry later. */
  TEMPORARILY_UNAVAILABLE: 'TEMPORARILY_UNAVAILABLE',
  /** An I/O error, for example while reading or writing result data. */
  IO_ERROR: 'IO_ERROR',
  /** The request is invalid. */
  BAD_REQUEST: 'BAD_REQUEST',
  /** The service is under maintenance. */
  SERVICE_UNDER_MAINTENANCE: 'SERVICE_UNDER_MAINTENANCE',
  /** The workspace is temporarily unavailable. */
  WORKSPACE_TEMPORARILY_UNAVAILABLE: 'WORKSPACE_TEMPORARILY_UNAVAILABLE',
  /** The operation did not finish before its deadline. */
  DEADLINE_EXCEEDED: 'DEADLINE_EXCEEDED',
  /** The operation was canceled. */
  CANCELLED: 'CANCELLED',
  /** A resource limit or quota was exceeded. */
  RESOURCE_EXHAUSTED: 'RESOURCE_EXHAUSTED',
  /** The operation was aborted, for example because of a concurrency conflict. */
  ABORTED: 'ABORTED',
  /** A referenced object was not found. */
  NOT_FOUND: 'NOT_FOUND',
  /** The object already exists. */
  ALREADY_EXISTS: 'ALREADY_EXISTS',
  /** The request is not authenticated. */
  UNAUTHENTICATED: 'UNAUTHENTICATED',
} as const;
export type ServiceErrorCode =
  | (typeof ServiceErrorCode)[keyof typeof ServiceErrorCode]
  | (string & {});

/** What happens when the statement execution outlives `wait_timeout`. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TimeoutAction = {
  /** Default value. The action is not set. */
  TIMEOUT_ACTION_UNSPECIFIED: 'TIMEOUT_ACTION_UNSPECIFIED',
  /**
   * The statement execution continues asynchronously and the call returns a statement ID which can be
   * used for polling the statement status.
   */
  CONTINUE: 'CONTINUE',
  /**
   * The statement execution is canceled and the call returns with a `CANCELED` state. Lakehouse//RT
   * warehouses currently don't support `CANCEL` and continue the execution as with `CONTINUE`.
   */
  CANCEL: 'CANCEL',
} as const;
export type TimeoutAction =
  | (typeof TimeoutAction)[keyof typeof TimeoutAction]
  | (string & {});

/** Statement execution state. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const StatementStatus_State = {
  /** Default value. The state is not set. */
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  /** Waiting for the warehouse. */
  PENDING: 'PENDING',
  /** Running. */
  RUNNING: 'RUNNING',
  /** Execution was successful, and the result data is available for fetching. */
  SUCCEEDED: 'SUCCEEDED',
  /** Execution failed; the reason is described in the accompanying error message. */
  FAILED: 'FAILED',
  /**
   * The user canceled the statement, either with an explicit cancel call or through a timeout with
   * `on_wait_timeout=CANCEL`.
   */
  CANCELED: 'CANCELED',
  /** Execution was successful and the statement is closed; the result is no longer available for fetching. */
  CLOSED: 'CLOSED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type StatementStatus_State =
  | (typeof StatementStatus_State)[keyof typeof StatementStatus_State]
  | (string & {});

/** Metadata of one result set chunk, as listed in the result manifest. */
export interface BaseChunkInfo {
  /** The position within the sequence of result set chunks. */
  chunkIndex?: number | undefined;
  /** The starting row offset within the result set. */
  rowOffset?: bigint | undefined;
  /** The number of rows within the result chunk. */
  rowCount?: bigint | undefined;
  /**
   * The number of bytes in the result chunk. This field is not available when using `INLINE`
   * disposition.
   */
  byteCount?: bigint | undefined;
}

/** Request to cancel the statement given in the path on the warehouse given in the path. */
export interface CancelStatementRequest {
  /**
   * The statement ID is returned upon successfully submitting a SQL statement, and is a required
   * reference for all subsequent calls.
   */
  statementId?: string | undefined;
  /** The ID of the SQL warehouse that ran the statement. */
  warehouseId?: string | undefined;
}

/** Empty response to a cancel request. Receiving it means the cancel request was accepted. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CancelStatementResponse {}

/** Describes one column of the result set: its name, SQL type, and position. */
export interface ColumnInfo {
  /** The name of the column. */
  name?: string | undefined;
  /** The full SQL type specification. */
  typeText?: string | undefined;
  /** The name of the base data type. This doesn't include details for complex types such as STRUCT, MAP or ARRAY. */
  typeName?: ColumnTypeName | undefined;
  /** The ordinal position of the column (starting at position 0). */
  position?: number | undefined;
  /** Specifies the number of digits in a number. This applies to the DECIMAL type. */
  typePrecision?: number | undefined;
  /** Specifies the number of digits to the right of the decimal point in a number. This applies to the DECIMAL type. */
  typeScale?: number | undefined;
  /** The format of the interval type. */
  typeIntervalType?: string | undefined;
}

/** Request to execute a SQL statement on the warehouse given in the path. */
export interface ExecuteStatementRequest {
  /**
   * The SQL statement to execute. The statement can optionally be parameterized, see `parameters`.
   * The maximum query text size is 16 MiB.
   */
  statement?: string | undefined;
  /**
   * The ID of the SQL warehouse to run the statement on. Currently, only
   * [Lakehouse//RT](/compute/sql-warehouse/real-time.html) warehouses are supported. See also
   * [What are SQL warehouses?](https://docs.databricks.com/sql/admin/warehouse-type.html).
   */
  warehouseId?: string | undefined;
  /**
   * Sets default catalog for statement execution, similar to
   * [`USE CATALOG`](https://docs.databricks.com/sql/language-manual/sql-ref-syntax-ddl-use-catalog.html)
   * in SQL.
   */
  catalog?: string | undefined;
  /**
   * Sets default schema for statement execution, similar to
   * [`USE SCHEMA`](https://docs.databricks.com/sql/language-manual/sql-ref-syntax-ddl-use-schema.html)
   * in SQL.
   */
  schema?: string | undefined;
  /**
   * Applies the given row limit to the statement's result set, but unlike the `LIMIT` clause in SQL,
   * it also sets the `truncated` field in the response to indicate whether the result was trimmed due to the limit or
   * not.
   */
  rowLimit?: bigint | undefined;
  /**
   * Applies the given byte limit to the statement's result size. Byte counts are based on internal data
   * representations and might not match the final size in the requested `format`. If the result was truncated due to
   * the byte limit, then `truncated` in the response is set to `true`.
   * When using `EXTERNAL_LINKS` disposition, a default `byte_limit` of 100 GiB is applied if `byte_limit` is not
   * explicitly set.
   */
  byteLimit?: bigint | undefined;
  /**
   * Statement execution supports three result formats: `JSON_ARRAY`, `ARROW_STREAM`, and `CSV`. Set `format`
   * explicitly: on Lakehouse//RT warehouses, an omitted `format` with the `INLINE` disposition currently returns
   * Arrow data rather than `JSON_ARRAY`.
   *
   * Important: The formats `ARROW_STREAM` and `CSV` are supported only with `EXTERNAL_LINKS` disposition.
   * `JSON_ARRAY` is supported in `INLINE` and `EXTERNAL_LINKS` disposition.
   *
   * When specifying `format=JSON_ARRAY`, result data will be formatted as an array of arrays of values, where each
   * value is either the *string representation* of a value, or `null`.
   * For example, the output of `SELECT concat('id-', id) AS strCol, id AS intCol, null AS nullCol FROM range(3)` would
   * look like this:
   *
   * ```
   * [
   * [ "id-1", "1", null ],
   * [ "id-2", "2", null ],
   * [ "id-3", "3", null ],
   * ]
   * ```
   *
   * When specifying `format=JSON_ARRAY` and `disposition=EXTERNAL_LINKS`, each chunk in the result contains compact
   * JSON with no indentation or extra whitespace.
   *
   * When specifying `format=ARROW_STREAM` and `disposition=EXTERNAL_LINKS`, each chunk in the result will be formatted
   * as Apache Arrow Stream. See the
   * [Apache Arrow streaming format](https://arrow.apache.org/docs/format/Columnar.html#ipc-streaming-format).
   *
   * When specifying `format=CSV` and `disposition=EXTERNAL_LINKS`, each chunk in the result will be a CSV according to
   * [RFC 4180](https://www.rfc-editor.org/rfc/rfc4180) standard.
   * All column values will have *string representation* similar to the `JSON_ARRAY` format, and `null` values will
   * be encoded as “null”.
   * Only the first chunk in the result would contain a header row with column names.
   * For example, the output of `SELECT concat('id-', id) AS strCol, id AS intCol, null as nullCol FROM range(3)` would
   * look like this:
   *
   * ```
   * strCol,intCol,nullCol
   * id-1,1,null
   * id-2,2,null
   * id-3,3,null
   * ```
   */
  format?: Format | undefined;
  /**
   * The fetch disposition provides two modes of fetching results: `INLINE` and `EXTERNAL_LINKS`.
   *
   * Statements executed with `INLINE` disposition will return result data inline, in `JSON_ARRAY` format, in a series
   * of chunks. If a given statement produces a result set with a size larger than 25 MiB,
   * that statement execution is aborted, and no result set will be available.
   *
   * **NOTE**
   * Byte limits are computed based upon internal representations of the result set data, and might not match the sizes
   * visible in JSON responses.
   *
   * Statements executed with `EXTERNAL_LINKS` disposition will return result data as external links: URLs that point
   * to cloud storage internal to the workspace. Using `EXTERNAL_LINKS` disposition allows statements to generate
   * arbitrarily sized result sets for fetching up to 100 GiB. The resulting links have two important properties:
   *
   * 1. They point to resources _external_ to the <Databricks> compute; therefore any associated authentication
   * information (typically a personal access token, OAuth token, or similar) _must be removed_ when fetching from
   * these links.
   *
   * 2. These are short-lived cloud-storage URLs
   * with a specific expiration, indicated in the response. The behavior when attempting to use an expired link is
   * cloud specific.
   */
  disposition?: FetchDisposition | undefined;
  /**
   * The time in seconds the call will wait for the statement's result set as `Ns`, where `N` can be set to 0 or to a
   * value between 5 and 50.
   *
   * When set to `0s`, the statement will execute in asynchronous mode and the call will not wait for the execution to
   * finish. In this case, the call returns directly with `PENDING` state and a statement ID which can be used for
   * polling the statement status.
   *
   * When set between 5 and 50 seconds, the call will behave synchronously up to this timeout and wait for the statement
   * execution to finish. If the execution finishes within this time, the call returns immediately with a manifest and
   * result data (or a `FAILED` state in case of an execution error). If the statement takes longer to execute,
   * `on_wait_timeout` determines what should happen after the timeout is reached.
   */
  waitTimeout?: string | undefined;
  /**
   * When `wait_timeout > 0s`, the call will block up to the specified time. If the statement execution doesn't
   * finish within this time, `on_wait_timeout` determines whether the execution should continue or be canceled.
   * When set to `CONTINUE`, the statement execution continues asynchronously and the call returns a statement ID
   * which can be used for polling the statement status. When set to `CANCEL`, the statement execution is
   * canceled and the call returns with a `CANCELED` state. Lakehouse//RT warehouses currently don't support
   * `CANCEL`: the statement keeps running as with `CONTINUE`.
   */
  onWaitTimeout?: TimeoutAction | undefined;
  /**
   * A list of parameters to pass into a SQL statement containing parameter markers. A
   * parameter consists of a name, a value, and optionally a type. To represent a NULL
   * value, the `value` field may be omitted or set to `null` explicitly. If the `type` field
   * is omitted, the value is interpreted as a string.
   *
   * If the type is given, parameters will be checked for type correctness according
   * to the given type. A value is correct if the provided string can be converted to
   * the requested type using the `cast` function. The exact semantics are described in
   * the section [`cast` function](https://docs.databricks.com/sql/language-manual/functions/cast.html) of the SQL language reference.
   *
   * For example, the following statement contains two parameters, `my_name` and `my_date`:
   *
   * ```
   * SELECT * FROM my_table WHERE name = :my_name AND date = :my_date
   * ```
   *
   * The parameters can be passed in the request body as follows:
   *
   * ```
   * {
   * ...,
   * "statement": "SELECT * FROM my_table WHERE name = :my_name AND date = :my_date",
   * "parameters": [
   * { "name": "my_name", "value": "the name" },
   * { "name": "my_date", "value": "2020-01-01", "type": "DATE" }
   * ]
   * }
   * ```
   *
   * Currently, positional parameters denoted by a `?` marker are not supported by the
   * Databricks SQL Statement Execution API.
   *
   * Also see the section [Parameter markers](https://docs.databricks.com/sql/language-manual/sql-ref-parameter-marker.html) of the SQL language reference.
   */
  parameters?: StatementParameter[] | undefined;
  /**
   * An array of query tags to annotate a SQL statement. A query tag
   * consists of a non-empty key and, optionally, a value. To represent a NULL
   * value, either omit the `value` field or manually set it to `null` or white space.
   * Refer to the SQL language reference for the format specification of query tags.
   * There's no significance to the order of tags. Only one value per key will be recorded.
   * A sequence in excess of 20 query tags will be coerced to 20.
   * Example:
   *
   * {
   * ...,
   * "query_tags": [
   * { "key": "team", "value": "eng" },
   * { "key": "some key only tag" }
   * ]
   * }
   */
  queryTags?: QueryTag[] | undefined;
}

/** A short-lived cloud-storage link to one chunk of result data. */
export interface ExternalLink {
  /**
   * A short-lived cloud-storage URL pointing to a chunk of result data, hosted by an external service, with a short
   * expiration time (<= 15 minutes). As this URL contains a temporary credential, it should be considered sensitive
   * and the client should not expose this URL in a log.
   */
  externalLink?: string | undefined;
  /**
   * Indicates the date-time that the given external link will expire and
   * become invalid, after which point a new `external_link` must be requested.
   */
  expiration?: string | undefined;
  /**
   * HTTP headers that must be included with a GET request to the `external_link`.
   * Each header is provided as a key-value pair.
   * Headers are typically used to pass a decryption key to the external service.
   * The values of these headers should be considered sensitive and the client should not expose
   * these values in a log.
   */
  httpHeaders?: Record<string, string> | undefined;
  /** The position within the sequence of result set chunks. */
  chunkIndex?: number | undefined;
  /** The starting row offset within the result set. */
  rowOffset?: bigint | undefined;
  /** The number of rows within the result chunk. */
  rowCount?: bigint | undefined;
  /**
   * The number of bytes in the result chunk. This field is not available when using `INLINE`
   * disposition.
   */
  byteCount?: bigint | undefined;
  /**
   * When fetching, provides the `chunk_index` for the _next_ chunk. If absent, indicates there are no
   * more chunks. The next chunk can be fetched with a get-result-chunk request for that index.
   */
  nextChunkIndex?: number | undefined;
  /**
   * When fetching, provides a link to fetch the _next_ chunk. If absent, indicates there are no more
   * chunks. This link is an absolute `path` to be joined with your `$DATABRICKS_HOST`, and should be
   * treated as an opaque link. This is an alternative to using `next_chunk_index`. Lakehouse//RT
   * warehouses currently don't return this field; use `next_chunk_index` instead.
   */
  nextChunkInternalLink?: string | undefined;
}

/** Request to fetch one result chunk of the statement given in the path on the warehouse given in the path. */
export interface GetResultDataRequest {
  /**
   * The statement ID is returned upon successfully submitting a SQL statement, and is a required
   * reference for all subsequent calls.
   */
  statementId?: string | undefined;
  /** The zero-based index of the result chunk to fetch. */
  chunkIndex?: number | undefined;
  /** The ID of the SQL warehouse that ran the statement. */
  warehouseId?: string | undefined;
}

/** Request to poll the statement given in the path on the warehouse given in the path. */
export interface GetStatementResultRequest {
  /**
   * The statement ID is returned upon successfully submitting a SQL statement, and is a required
   * reference for all subsequent calls.
   */
  statementId?: string | undefined;
  /** The ID of the SQL warehouse that ran the statement. */
  warehouseId?: string | undefined;
}

/**
 * * A query execution can be annotated with an optional key-value pair to
 * allow users to attribute the executions by key and optional value to filter by.
 * QueryTag is the user-facing representation.
 */
export interface QueryTag {
  /** The key of the tag. */
  key?: string | undefined;
  /** The value of the tag. Key-only tags have no value. */
  value?: string | undefined;
}

/**
 * Contains the result data of a single chunk when using `INLINE` disposition. When using
 * `EXTERNAL_LINKS` disposition, the array `external_links` is used instead to provide
 * short-lived cloud-storage URLs to the result data
 * in cloud storage. Exactly one of these alternatives is used. (While the `external_links`
 * array prepares the API to return multiple links in a single response, currently only a single
 * link is returned.)
 */
export interface ResultData {
  /** Short-lived cloud-storage links to the result data, used with the `EXTERNAL_LINKS` disposition. */
  externalLinks?: ExternalLink[] | undefined;
  /**
   * The `JSON_ARRAY` format is an array of arrays of values, where each non-null value is
   * formatted as a string. Null values are encoded as JSON `null`.
   */
  dataArray?: JsonValue[][] | undefined;
  /** The position within the sequence of result set chunks. */
  chunkIndex?: number | undefined;
  /** The starting row offset within the result set. */
  rowOffset?: bigint | undefined;
  /** The number of rows within the result chunk. */
  rowCount?: bigint | undefined;
  /**
   * The number of bytes in the result chunk. This field is not available when using `INLINE`
   * disposition.
   */
  byteCount?: bigint | undefined;
  /**
   * When fetching, provides the `chunk_index` for the _next_ chunk. If absent, indicates there are no
   * more chunks. The next chunk can be fetched with a get-result-chunk request for that index.
   */
  nextChunkIndex?: number | undefined;
  /**
   * When fetching, provides a link to fetch the _next_ chunk. If absent, indicates there are no more
   * chunks. This link is an absolute `path` to be joined with your `$DATABRICKS_HOST`, and should be
   * treated as an opaque link. This is an alternative to using `next_chunk_index`. Lakehouse//RT
   * warehouses currently don't return this field; use `next_chunk_index` instead.
   */
  nextChunkInternalLink?: string | undefined;
}

/** The result manifest provides schema and metadata for the result set. */
export interface ResultManifest {
  /** The format of the result data, as requested with `format`. */
  format?: Format | undefined;
  /** The schema of the result set: the ordered list of column descriptions. */
  schema?: Schema | undefined;
  /** The total number of chunks that the result set has been divided into. */
  totalChunkCount?: number | undefined;
  /** Array of result set chunk metadata. */
  chunks?: BaseChunkInfo[] | undefined;
  /** The total number of rows in the result set. */
  totalRowCount?: bigint | undefined;
  /**
   * The total number of bytes in the result set. This field is not available when using `INLINE`
   * disposition.
   */
  totalByteCount?: bigint | undefined;
  /** Indicates whether the result is truncated due to `row_limit` or `byte_limit`. */
  truncated?: boolean | undefined;
}

/** The schema is an ordered list of column descriptions. */
export interface Schema {
  /** The number of columns in the result set. */
  columnCount?: number | undefined;
  /** The column descriptions, in result set order. */
  columns?: ColumnInfo[] | undefined;
}

/** The error that caused a statement execution to fail. */
export interface ServiceError {
  /** The error code that classifies the failure. */
  errorCode?: ServiceErrorCode | undefined;
  /** A brief summary of the error condition. */
  message?: string | undefined;
}

/** A named parameter to substitute for a parameter marker in the statement. */
export interface StatementParameter {
  /** The name of a parameter marker to be substituted in the statement. */
  name?: string | undefined;
  /** The value to substitute, represented as a string. If omitted, the value is interpreted as NULL. */
  value?: string | undefined;
  /**
   * The data type, given as a string. For example: `INT`, `STRING`, `DECIMAL(10,2)`.
   * If no type is given the type is assumed to be `STRING`. Complex types, such as
   * `ARRAY`, `MAP`, and `STRUCT` are not supported. For valid types, refer to the
   * section [Data types](https://docs.databricks.com/sql/language-manual/functions/cast.html) of the SQL language reference.
   */
  type?: string | undefined;
}

/**
 * Statement Execution (Lakehouse//RT) is version 2 of the Statement Execution API. It is optimized for
 * Lakehouse//RT warehouses, with lower latency and higher concurrency, and takes `warehouse_id` as a path
 * parameter on every call. It currently supports Lakehouse//RT warehouses only. The Statement Execution API
 * (version 1) works with all SQL warehouse types, including Lakehouse//RT.
 */
export interface StatementResponse {
  /**
   * The statement ID is returned upon successfully submitting a SQL statement, and is a required
   * reference for all subsequent calls.
   */
  statementId?: string | undefined;
  /** The execution state of the statement and, if it failed, the error details. */
  status?: StatementStatus | undefined;
  /** The schema and metadata of the result set. Present when `status.state` is `SUCCEEDED`. */
  manifest?: ResultManifest | undefined;
  /** The first chunk of result data. Present when `status.state` is `SUCCEEDED`. */
  result?: ResultData | undefined;
}

/** The status response includes execution state and if relevant, error information. */
export interface StatementStatus {
  /**
   * Statement execution state:
   * - `PENDING`: waiting for warehouse
   * - `RUNNING`: running
   * - `SUCCEEDED`: execution was successful, result data available for fetch
   * - `FAILED`: execution failed; reason for failure described in accompanying error message
   * - `CANCELED`: user canceled; can come from explicit cancel call, or timeout with
   * `on_wait_timeout=CANCEL`
   * - `CLOSED`: execution successful, and statement closed; result no longer available for fetch
   */
  state?: StatementStatus_State | undefined;
  /** The error details. Only populated when `state` is `FAILED`. */
  error?: ServiceError | undefined;
  /**
   * SQLSTATE error code returned when the statement execution fails.
   * Only populated when the statement status is `FAILED`.
   */
  sqlState?: string | undefined;
}

export const unmarshalBaseChunkInfoSchema: z.ZodType<BaseChunkInfo> = z
  .object({
    chunk_index: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    row_offset: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    row_count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    byte_count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    chunkIndex: d.chunk_index,
    rowOffset: d.row_offset,
    rowCount: d.row_count,
    byteCount: d.byte_count,
  }));

export const unmarshalCancelStatementRequestSchema: z.ZodType<CancelStatementRequest> =
  z
    .object({
      statement_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      statementId: d.statement_id,
      warehouseId: d.warehouse_id,
    }));

export const unmarshalCancelStatementResponseSchema: z.ZodType<CancelStatementResponse> =
  z.object({});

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
    type_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    position: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    type_precision: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    type_scale: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    type_interval_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    typeText: d.type_text,
    typeName: d.type_name,
    position: d.position,
    typePrecision: d.type_precision,
    typeScale: d.type_scale,
    typeIntervalType: d.type_interval_type,
  }));

export const unmarshalExecuteStatementRequestSchema: z.ZodType<ExecuteStatementRequest> =
  z
    .object({
      statement: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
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
      row_limit: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      byte_limit: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      format: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      disposition: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      wait_timeout: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      on_wait_timeout: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parameters: z
        .array(z.lazy(() => unmarshalStatementParameterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      query_tags: z
        .array(z.lazy(() => unmarshalQueryTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      statement: d.statement,
      warehouseId: d.warehouse_id,
      catalog: d.catalog,
      schema: d.schema,
      rowLimit: d.row_limit,
      byteLimit: d.byte_limit,
      format: d.format,
      disposition: d.disposition,
      waitTimeout: d.wait_timeout,
      onWaitTimeout: d.on_wait_timeout,
      parameters: d.parameters,
      queryTags: d.query_tags,
    }));

export const unmarshalExternalLinkSchema: z.ZodType<ExternalLink> = z
  .object({
    external_link: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    expiration: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    http_headers: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    chunk_index: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    row_offset: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    row_count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    byte_count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    next_chunk_index: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    next_chunk_internal_link: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    externalLink: d.external_link,
    expiration: d.expiration,
    httpHeaders: d.http_headers,
    chunkIndex: d.chunk_index,
    rowOffset: d.row_offset,
    rowCount: d.row_count,
    byteCount: d.byte_count,
    nextChunkIndex: d.next_chunk_index,
    nextChunkInternalLink: d.next_chunk_internal_link,
  }));

export const unmarshalGetResultDataRequestSchema: z.ZodType<GetResultDataRequest> =
  z
    .object({
      statement_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      chunk_index: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      statementId: d.statement_id,
      chunkIndex: d.chunk_index,
      warehouseId: d.warehouse_id,
    }));

export const unmarshalGetStatementResultRequestSchema: z.ZodType<GetStatementResultRequest> =
  z
    .object({
      statement_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      statementId: d.statement_id,
      warehouseId: d.warehouse_id,
    }));

export const unmarshalQueryTagSchema: z.ZodType<QueryTag> = z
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

export const unmarshalResultDataSchema: z.ZodType<ResultData> = z
  .object({
    external_links: z
      .array(z.lazy(() => unmarshalExternalLinkSchema))
      .nullish()
      .transform(v => v ?? undefined),
    data_array: z
      .array(z.array(jsonValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    chunk_index: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    row_offset: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    row_count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    byte_count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    next_chunk_index: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    next_chunk_internal_link: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    externalLinks: d.external_links,
    dataArray: d.data_array,
    chunkIndex: d.chunk_index,
    rowOffset: d.row_offset,
    rowCount: d.row_count,
    byteCount: d.byte_count,
    nextChunkIndex: d.next_chunk_index,
    nextChunkInternalLink: d.next_chunk_internal_link,
  }));

export const unmarshalResultManifestSchema: z.ZodType<ResultManifest> = z
  .object({
    format: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .lazy(() => unmarshalSchemaSchema)
      .nullish()
      .transform(v => v ?? undefined),
    total_chunk_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    chunks: z
      .array(z.lazy(() => unmarshalBaseChunkInfoSchema))
      .nullish()
      .transform(v => v ?? undefined),
    total_row_count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    total_byte_count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    truncated: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    format: d.format,
    schema: d.schema,
    totalChunkCount: d.total_chunk_count,
    chunks: d.chunks,
    totalRowCount: d.total_row_count,
    totalByteCount: d.total_byte_count,
    truncated: d.truncated,
  }));

export const unmarshalSchemaSchema: z.ZodType<Schema> = z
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
  })
  .transform(d => ({
    columnCount: d.column_count,
    columns: d.columns,
  }));

export const unmarshalServiceErrorSchema: z.ZodType<ServiceError> = z
  .object({
    error_code: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    errorCode: d.error_code,
    message: d.message,
  }));

export const unmarshalStatementParameterSchema: z.ZodType<StatementParameter> =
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
      type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      value: d.value,
      type: d.type,
    }));

export const unmarshalStatementResponseSchema: z.ZodType<StatementResponse> = z
  .object({
    statement_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalStatementStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    manifest: z
      .lazy(() => unmarshalResultManifestSchema)
      .nullish()
      .transform(v => v ?? undefined),
    result: z
      .lazy(() => unmarshalResultDataSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    statementId: d.statement_id,
    status: d.status,
    manifest: d.manifest,
    result: d.result,
  }));

export const unmarshalStatementStatusSchema: z.ZodType<StatementStatus> = z
  .object({
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    error: z
      .lazy(() => unmarshalServiceErrorSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sql_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    state: d.state,
    error: d.error,
    sqlState: d.sql_state,
  }));

export const marshalBaseChunkInfoSchema: z.ZodType = z
  .object({
    chunkIndex: z.number().int().optional(),
    rowOffset: z.bigint().optional(),
    rowCount: z.bigint().optional(),
    byteCount: z.bigint().optional(),
  })
  .transform(d => ({
    chunk_index: d.chunkIndex,
    row_offset: d.rowOffset,
    row_count: d.rowCount,
    byte_count: d.byteCount,
  }));

export const marshalCancelStatementRequestSchema: z.ZodType = z
  .object({
    statementId: z.string().optional(),
    warehouseId: z.string().optional(),
  })
  .transform(d => ({
    statement_id: d.statementId,
    warehouse_id: d.warehouseId,
  }));

export const marshalCancelStatementResponseSchema: z.ZodType = z.object({});

export const marshalColumnInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    typeText: z.string().optional(),
    typeName: z.string().optional(),
    position: z.number().int().optional(),
    typePrecision: z.number().int().optional(),
    typeScale: z.number().int().optional(),
    typeIntervalType: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    type_text: d.typeText,
    type_name: d.typeName,
    position: d.position,
    type_precision: d.typePrecision,
    type_scale: d.typeScale,
    type_interval_type: d.typeIntervalType,
  }));

export const marshalExecuteStatementRequestSchema: z.ZodType = z
  .object({
    statement: z.string().optional(),
    warehouseId: z.string().optional(),
    catalog: z.string().optional(),
    schema: z.string().optional(),
    rowLimit: z.bigint().optional(),
    byteLimit: z.bigint().optional(),
    format: z.string().optional(),
    disposition: z.string().optional(),
    waitTimeout: z.string().optional(),
    onWaitTimeout: z.string().optional(),
    parameters: z
      .array(z.lazy(() => marshalStatementParameterSchema))
      .optional(),
    queryTags: z.array(z.lazy(() => marshalQueryTagSchema)).optional(),
  })
  .transform(d => ({
    statement: d.statement,
    warehouse_id: d.warehouseId,
    catalog: d.catalog,
    schema: d.schema,
    row_limit: d.rowLimit,
    byte_limit: d.byteLimit,
    format: d.format,
    disposition: d.disposition,
    wait_timeout: d.waitTimeout,
    on_wait_timeout: d.onWaitTimeout,
    parameters: d.parameters,
    query_tags: d.queryTags,
  }));

export const marshalExternalLinkSchema: z.ZodType = z
  .object({
    externalLink: z.string().optional(),
    expiration: z.string().optional(),
    httpHeaders: z.record(z.string(), z.string()).optional(),
    chunkIndex: z.number().int().optional(),
    rowOffset: z.bigint().optional(),
    rowCount: z.bigint().optional(),
    byteCount: z.bigint().optional(),
    nextChunkIndex: z.number().int().optional(),
    nextChunkInternalLink: z.string().optional(),
  })
  .transform(d => ({
    external_link: d.externalLink,
    expiration: d.expiration,
    http_headers: d.httpHeaders,
    chunk_index: d.chunkIndex,
    row_offset: d.rowOffset,
    row_count: d.rowCount,
    byte_count: d.byteCount,
    next_chunk_index: d.nextChunkIndex,
    next_chunk_internal_link: d.nextChunkInternalLink,
  }));

export const marshalGetResultDataRequestSchema: z.ZodType = z
  .object({
    statementId: z.string().optional(),
    chunkIndex: z.number().int().optional(),
    warehouseId: z.string().optional(),
  })
  .transform(d => ({
    statement_id: d.statementId,
    chunk_index: d.chunkIndex,
    warehouse_id: d.warehouseId,
  }));

export const marshalGetStatementResultRequestSchema: z.ZodType = z
  .object({
    statementId: z.string().optional(),
    warehouseId: z.string().optional(),
  })
  .transform(d => ({
    statement_id: d.statementId,
    warehouse_id: d.warehouseId,
  }));

export const marshalQueryTagSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalResultDataSchema: z.ZodType = z
  .object({
    externalLinks: z.array(z.lazy(() => marshalExternalLinkSchema)).optional(),
    dataArray: z.array(z.array(jsonValueSchema)).optional(),
    chunkIndex: z.number().int().optional(),
    rowOffset: z.bigint().optional(),
    rowCount: z.bigint().optional(),
    byteCount: z.bigint().optional(),
    nextChunkIndex: z.number().int().optional(),
    nextChunkInternalLink: z.string().optional(),
  })
  .transform(d => ({
    external_links: d.externalLinks,
    data_array: d.dataArray,
    chunk_index: d.chunkIndex,
    row_offset: d.rowOffset,
    row_count: d.rowCount,
    byte_count: d.byteCount,
    next_chunk_index: d.nextChunkIndex,
    next_chunk_internal_link: d.nextChunkInternalLink,
  }));

export const marshalResultManifestSchema: z.ZodType = z
  .object({
    format: z.string().optional(),
    schema: z.lazy(() => marshalSchemaSchema).optional(),
    totalChunkCount: z.number().int().optional(),
    chunks: z.array(z.lazy(() => marshalBaseChunkInfoSchema)).optional(),
    totalRowCount: z.bigint().optional(),
    totalByteCount: z.bigint().optional(),
    truncated: z.boolean().optional(),
  })
  .transform(d => ({
    format: d.format,
    schema: d.schema,
    total_chunk_count: d.totalChunkCount,
    chunks: d.chunks,
    total_row_count: d.totalRowCount,
    total_byte_count: d.totalByteCount,
    truncated: d.truncated,
  }));

export const marshalSchemaSchema: z.ZodType = z
  .object({
    columnCount: z.number().int().optional(),
    columns: z.array(z.lazy(() => marshalColumnInfoSchema)).optional(),
  })
  .transform(d => ({
    column_count: d.columnCount,
    columns: d.columns,
  }));

export const marshalServiceErrorSchema: z.ZodType = z
  .object({
    errorCode: z.string().optional(),
    message: z.string().optional(),
  })
  .transform(d => ({
    error_code: d.errorCode,
    message: d.message,
  }));

export const marshalStatementParameterSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    value: z.string().optional(),
    type: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    value: d.value,
    type: d.type,
  }));

export const marshalStatementResponseSchema: z.ZodType = z
  .object({
    statementId: z.string().optional(),
    status: z.lazy(() => marshalStatementStatusSchema).optional(),
    manifest: z.lazy(() => marshalResultManifestSchema).optional(),
    result: z.lazy(() => marshalResultDataSchema).optional(),
  })
  .transform(d => ({
    statement_id: d.statementId,
    status: d.status,
    manifest: d.manifest,
    result: d.result,
  }));

export const marshalStatementStatusSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
    error: z.lazy(() => marshalServiceErrorSchema).optional(),
    sqlState: z.string().optional(),
  })
  .transform(d => ({
    state: d.state,
    error: d.error,
    sql_state: d.sqlState,
  }));

/** Converts BaseChunkInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BaseChunkInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: BaseChunkInfo): string =>
    jsonBigint.stringify(marshalBaseChunkInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BaseChunkInfo =>
    unmarshalBaseChunkInfoSchema.parse(parseJson(json)),
};

/** Converts CancelStatementRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelStatementRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelStatementRequest): string =>
    jsonBigint.stringify(marshalCancelStatementRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelStatementRequest =>
    unmarshalCancelStatementRequestSchema.parse(parseJson(json)),
};

/** Converts CancelStatementResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelStatementResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelStatementResponse): string =>
    jsonBigint.stringify(marshalCancelStatementResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelStatementResponse =>
    unmarshalCancelStatementResponseSchema.parse(parseJson(json)),
};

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

/** Converts ExecuteStatementRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExecuteStatementRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ExecuteStatementRequest): string =>
    jsonBigint.stringify(marshalExecuteStatementRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExecuteStatementRequest =>
    unmarshalExecuteStatementRequestSchema.parse(parseJson(json)),
};

/** Converts ExternalLink messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalLink = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalLink): string =>
    jsonBigint.stringify(marshalExternalLinkSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalLink =>
    unmarshalExternalLinkSchema.parse(parseJson(json)),
};

/** Converts GetResultDataRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetResultDataRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetResultDataRequest): string =>
    jsonBigint.stringify(marshalGetResultDataRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetResultDataRequest =>
    unmarshalGetResultDataRequestSchema.parse(parseJson(json)),
};

/** Converts GetStatementResultRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetStatementResultRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetStatementResultRequest): string =>
    jsonBigint.stringify(marshalGetStatementResultRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetStatementResultRequest =>
    unmarshalGetStatementResultRequestSchema.parse(parseJson(json)),
};

/** Converts QueryTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const QueryTag = {
  /** Returns the JSON of the message. */
  toJson: (message: QueryTag): string =>
    jsonBigint.stringify(marshalQueryTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): QueryTag =>
    unmarshalQueryTagSchema.parse(parseJson(json)),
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

/** Converts Schema messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Schema = {
  /** Returns the JSON of the message. */
  toJson: (message: Schema): string =>
    jsonBigint.stringify(marshalSchemaSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Schema =>
    unmarshalSchemaSchema.parse(parseJson(json)),
};

/** Converts ServiceError messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceError = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceError): string =>
    jsonBigint.stringify(marshalServiceErrorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceError =>
    unmarshalServiceErrorSchema.parse(parseJson(json)),
};

/** Converts StatementParameter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StatementParameter = {
  /** Returns the JSON of the message. */
  toJson: (message: StatementParameter): string =>
    jsonBigint.stringify(marshalStatementParameterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StatementParameter =>
    unmarshalStatementParameterSchema.parse(parseJson(json)),
};

/** Converts StatementResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StatementResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: StatementResponse): string =>
    jsonBigint.stringify(marshalStatementResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StatementResponse =>
    unmarshalStatementResponseSchema.parse(parseJson(json)),
};

/** Converts StatementStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StatementStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: StatementStatus): string =>
    jsonBigint.stringify(marshalStatementStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StatementStatus =>
    unmarshalStatementStatusSchema.parse(parseJson(json)),
};
