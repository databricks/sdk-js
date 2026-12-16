// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {Temporal} from '@js-temporal/polyfill';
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

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ColumnTypeName = {
  BOOLEAN: 'BOOLEAN',
  BYTE: 'BYTE',
  SHORT: 'SHORT',
  INT: 'INT',
  LONG: 'LONG',
  FLOAT: 'FLOAT',
  DOUBLE: 'DOUBLE',
  DATE: 'DATE',
  TIMESTAMP: 'TIMESTAMP',
  STRING: 'STRING',
  BINARY: 'BINARY',
  DECIMAL: 'DECIMAL',
  INTERVAL: 'INTERVAL',
  ARRAY: 'ARRAY',
  STRUCT: 'STRUCT',
  MAP: 'MAP',
  CHAR: 'CHAR',
  NULL: 'NULL',
  USER_DEFINED_TYPE: 'USER_DEFINED_TYPE',
  TIMESTAMP_NTZ: 'TIMESTAMP_NTZ',
  VARIANT: 'VARIANT',
  GEOMETRY: 'GEOMETRY',
  GEOGRAPHY: 'GEOGRAPHY',
  TABLE_TYPE: 'TABLE_TYPE',
} as const;
export type ColumnTypeName =
  | (typeof ColumnTypeName)[keyof typeof ColumnTypeName]
  | (string & {});

/** Error codes returned by Databricks APIs to indicate specific failure conditions. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ErrorCode = {
  /**
   * Unknown error. This error generally should not be returned explicitly, but will be used
   * as a fallback if the error enum is missing from the message for some reason.
   *
   * It's assigned tag 0 to follow the best practice from
   * https://developers.google.com/protocol-buffers/docs/style#enums
   *
   * TODO(PLAT-55898): Add custom option to declare HTTP and gRPC mappings.
   * Maps to:
   * - google.rpc.Code: UNKNOWN = 2;
   * - HTTP code: 500 Internal Server Error
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Internal error. This means that some invariants expected by the underlying system have been
   * broken. This error code is reserved for serious errors, which generally cannot be resolved
   * by the user.
   *
   * Prefer this over all kinds of detailed error messages (e.g IO_ERROR), unless there's some
   * automation that relies on the custom error code.
   *
   * Maps to:
   * - google.rpc.Code: INTERNAL = 13;
   * - HTTP code: 500 Internal Server Error
   */
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  /**
   * The service is currently unavailable. This is most likely a transient condition, which can be
   * corrected by retrying with a backoff. Note that it is not always safe to retry non-idempotent
   * operations.
   *
   * Prefer this over SERVICE_UNDER_MAINTENANCE, WORKSPACE_TEMPORARILY_UNAVAILABLE.
   *
   * See https://docs.google.com/document/d/1FL8p2sbYWqBPL-UvhzI7uXAw4EoLG7Rj6PAOQWZRSOk/edit#
   * for guideline on how to pick this vs RESOURCE_EXHAUSTED.
   *
   * Maps to:
   * - google.rpc.Code: UNAVAILABLE = 14;
   * - HTTP code: 503 Service Unavailable
   */
  TEMPORARILY_UNAVAILABLE: 'TEMPORARILY_UNAVAILABLE',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   * Indicates that an IOException has been internally thrown.
   */
  IO_ERROR: 'IO_ERROR',
  /**
   * The request is invalid. Prefer more specific error code whenever possible.
   * Also see similar recommendation for the google.rpc.Code.FAILED_PRECONDITION.
   *
   * Prefer this error code over MALFORMED_REQUEST, INVALID_STATE, UNPARSEABLE_HTTP_ERROR.
   *
   * Maps to:
   * - google.rpc.Code: FAILED_PRECONDITION = 9;
   * - HTTP code: 400 Bad Request
   */
  BAD_REQUEST: 'BAD_REQUEST',
  /**
   * An external service is unavailable temporarily as it is being updated/re-deployed. Indicates
   * gateway proxy to safely retry the request.
   */
  SERVICE_UNDER_MAINTENANCE: 'SERVICE_UNDER_MAINTENANCE',
  /** A workspace is temporarily unavailable as the workspace is being re-assigned. */
  WORKSPACE_TEMPORARILY_UNAVAILABLE: 'WORKSPACE_TEMPORARILY_UNAVAILABLE',
  /**
   * The deadline expired before the operation could complete. For operations that change the state
   * of the system, this error may be returned even if the operation has completed successfully.
   * For example, a successful response from a server could have been delayed long enough for
   * the deadline to expire. When possible - implementations should make sure further processing of
   * the request is aborted, e.g. by throwing an exception instead of making the RPC request,
   * making the database query, etc.
   *
   * Maps to:
   * - google.rpc.Code: DEADLINE_EXCEEDED = 4;
   * - HTTP code: 504 Gateway Timeout
   */
  DEADLINE_EXCEEDED: 'DEADLINE_EXCEEDED',
  /**
   * The operation was canceled by the caller. An example - client closed the connection without
   * waiting for a response.
   *
   * Maps to:
   * - google.rpc.Code: CANCELLED = 1;
   * - HTTP code: 499 Client Closed Request
   */
  CANCELLED: 'CANCELLED',
  /**
   * The operation is rejected because of either rate limiting or resource quota,
   * such as the client has sent too many requests recently or the client has allocated too many
   * resources.
   *
   * See https://docs.google.com/document/d/1FL8p2sbYWqBPL-UvhzI7uXAw4EoLG7Rj6PAOQWZRSOk/edit#
   * for guideline on how to pick this vs TEMPORARILY_UNAVAILABLE.
   *
   * Maps to:
   * - google.rpc.Code: RESOURCE_EXHAUSTED = 8;
   * - HTTP code: 429 Too Many Requests
   */
  RESOURCE_EXHAUSTED: 'RESOURCE_EXHAUSTED',
  /**
   * The operation was aborted, typically due to a concurrency issue such as a sequencer
   * check failure, transaction abort, or transaction conflict.
   *
   * Maps to:
   * - google.rpc.Code: ABORTED = 10;
   * - HTTP code: 409 Conflict
   */
  ABORTED: 'ABORTED',
  /**
   * Operation was performed on a resource that does not exist,
   * e.g. file or directory was not found.
   *
   * Maps to:
   * - google.rpc.Code: NOT_FOUND = 5;
   * - HTTP code: 404 Not Found
   */
  NOT_FOUND: 'NOT_FOUND',
  /**
   * Operation was rejected due a conflict with an existing resource, e.g. attempted to create
   * file or directory that already exists.
   *
   * Prefer this over RESOURCE_CONFLICT.
   *
   * Maps to:
   * - google.rpc.Code: ALREADY_EXISTS = 6;
   * - HTTP code: 409 Conflict
   */
  ALREADY_EXISTS: 'ALREADY_EXISTS',
  /**
   * The request does not have valid authentication (AuthN) credentials for the operation.
   *
   * Prefer this over CUSTOMER_UNAUTHORIZED, unless you need to keep consistent behavior with legacy
   * code.
   * For authorization (AuthZ) errors use PERMISSION_DENIED.
   *
   * Maps to:
   * - google.rpc.Code: UNAUTHENTICATED = 16;
   * - HTTP code: 401 Unauthorized
   */
  UNAUTHENTICATED: 'UNAUTHENTICATED',
  /**
   * The service is currently unavailable. Please note that the unavailability may or may not be transient.
   * That means if this is a non-transient condition, retrying it does not work. If the unavailability
   * is certainly a transient condition, pleases use `TEMPORARILY_UNAVAILABLE` which signals its transient
   * nature explicitly.
   * An example of this error code’s use case is that when DNS resolution fails, the DNS resolver does
   * not know whether it is because the domain name is completely wrong (non-transient situation) or
   * the domain name is valid but the DNS server does not have an entry for this domain name yet (transient
   * situation). Hence, `UNAVAILABLE`  is suitable for this case.
   *
   * Maps to:
   * - google.rpc.Code: UNAVAILABLE = 14;
   * - HTTP code: 503 Service Unavailable
   */
  UNAVAILABLE: 'UNAVAILABLE',
  /**
   * Supplied value for a parameter was invalid (e.g., giving a number for a string parameter).
   *
   * Maps to:
   * - google.rpc.Code: INVALID_ARGUMENT = 3;
   * - HTTP code: 400 Bad Request
   */
  INVALID_PARAMETER_VALUE: 'INVALID_PARAMETER_VALUE',
  /**
   * Indicates that the given API endpoint does not exist. Legacy, when possible - NOT_IMPLEMENTED
   * should be used instead to indicate that API doesn't exist.
   *
   * Maps to:
   * - google.rpc.Code: NOT_FOUND = 5;
   * - HTTP code: 404 Not Found
   */
  ENDPOINT_NOT_FOUND: 'ENDPOINT_NOT_FOUND',
  /** Indicates that the given API request was malformed. */
  MALFORMED_REQUEST: 'MALFORMED_REQUEST',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   * If one or more of the inputs to a given RPC are not in a valid state for the action.
   */
  INVALID_STATE: 'INVALID_STATE',
  /**
   * The caller does not have permission to execute the specified operation.
   * PERMISSION_DENIED must not be used for rejections caused by exhausting some resource,
   * use RESOURCE_EXHAUSTED instead for those errors.
   * PERMISSION_DENIED must not be used if the caller can not be identified,
   * use CUSTOMER_UNAUTHORIZED instead for those errors.
   * This error code does not imply the request is valid or the requested entity exists or
   * satisfies other pre-conditions.
   *
   * Maps to:
   * - google.rpc.Code: PERMISSION_DENIED = 7;
   * - HTTP code: 403 Forbidden
   */
  PERMISSION_DENIED: 'PERMISSION_DENIED',
  /**
   * NOTE: Deprecated due to inconsistent mapping in legacy code, see
   * https://docs.google.com/document/d/17TZIKX_Y39cJMBr333lc-d5dTvvBLSu3DPUyGU5eMJg/edit?disco=AAAAzVGt6FA.
   * Prefer using NOT_FOUND or PERMISSION_DENIED.
   *
   * If a given user/entity is trying to use a feature which has been disabled.
   *
   * Maps to:
   * - google.rpc.Code: NOT_FOUND = 5;
   * - HTTP code: 404 Not Found
   */
  FEATURE_DISABLED: 'FEATURE_DISABLED',
  /**
   * The request does not have valid authentication (AuthN) credentials for the operation.
   *
   * For authentication (AuthN) errors prefer using UNAUTHENTICATED, unless you need to keep
   * consistent behavior with legacy code.
   * For authorization (AuthZ) errors use PERMISSION_DENIED.
   *
   * Important: name is confusing, this error code is for authentication (AuthN) errors, not
   * authorization (AuthZ) errors. It maps to 401 Unauthorized and suffers from the same confusing
   * naming. See https://datatracker.ietf.org/doc/html/rfc7235#section-3.1 - "[...] status code
   * indicates that the request has not been applied because it lacks valid authentication
   * credentials for the target resource. [...] If the request included authentication credentials,
   * then the 401 response indicates that authorization has been refused for those credentials."
   *
   * Also, see https://stackoverflow.com/a/6937030/16352922, it covers it pretty well.
   *
   * Maps to:
   * - google.rpc.Code: UNAUTHENTICATED = 16;
   * - HTTP code: 401 Unauthorized
   */
  CUSTOMER_UNAUTHORIZED: 'CUSTOMER_UNAUTHORIZED',
  /**
   * The operation is rejected because of request rate limit, for example rate limiting applied to
   * users, workspaces, IP addresses, etc.
   *
   * Prefer a more generic RESOURCE_EXHAUSTED for the new use cases.
   *
   * See https://docs.google.com/document/d/1FL8p2sbYWqBPL-UvhzI7uXAw4EoLG7Rj6PAOQWZRSOk/edit#
   * for guideline on the rate limiting vs throttling.
   *
   * Maps to:
   * - google.rpc.Code: RESOURCE_EXHAUSTED = 8;
   * - HTTP code: 429 Too Many Requests
   */
  REQUEST_LIMIT_EXCEEDED: 'REQUEST_LIMIT_EXCEEDED',
  /** Indicates API request was rejected due a conflict with an existing resource. */
  RESOURCE_CONFLICT: 'RESOURCE_CONFLICT',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   * Indicates that the HTTP response cannot be correctly deserialized.
   * This currently is only used in DUST test clients, and not by any real service code.
   */
  UNPARSEABLE_HTTP_ERROR: 'UNPARSEABLE_HTTP_ERROR',
  /**
   * The operation is not implemented or is not supported/enabled in this service.
   *
   * Maps to:
   * - google.rpc.Code: UNIMPLEMENTED = 12;
   * - HTTP code: 501 Not Implemented
   */
  NOT_IMPLEMENTED: 'NOT_IMPLEMENTED',
  /**
   * Unrecoverable data loss or corruption.
   *
   * One of the major use cases is to indicate that server failed to validate the integrity of
   * the request. This error can occur when the checksum specified in the `X-Databricks-Checksum`
   * request header (or trailer) doesn't match the actual request content checksum.
   *
   * Note, in case of the severe corruption that results in a malformed request, the server may
   * send a generic `400 Bad Request` response rather than sending this error code.
   *
   * Maps to:
   * - google.rpc.Code: DATA_LOSS = 15;
   * - HTTP code: 500 Internal Server Error
   */
  DATA_LOSS: 'DATA_LOSS',
  /** If the user attempts to perform an invalid state transition on a shard. */
  INVALID_STATE_TRANSITION: 'INVALID_STATE_TRANSITION',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   * Unable to perform the operation because the shard was locked by some other operation.
   */
  COULD_NOT_ACQUIRE_LOCK: 'COULD_NOT_ACQUIRE_LOCK',
  /**
   * NOTE: Deprecated, prefer using ALREADY_EXISTS.
   * Unlike ALREADY_EXISTS - this maps to HTTP code 400 Bad Request due to legacy reasons,
   * remapping will be a backwards incompatible change.
   *
   * Operation was performed on a resource that already exists.
   */
  RESOURCE_ALREADY_EXISTS: 'RESOURCE_ALREADY_EXISTS',
  /**
   * NOTE: Deprecated, prefer using NOT_FOUND - see the note for the RESOURCE_ALREADY_EXISTS,
   * because this pair of codes is related and RESOURCE_ALREADY_EXISTS has bad mapping to the HTTP
   * codes we added new error codes NOT_FOUND and ALREADY_EXISTS, and recommend to use them instead.
   *
   * Operation was performed on a resource that does not exist.
   */
  RESOURCE_DOES_NOT_EXIST: 'RESOURCE_DOES_NOT_EXIST',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  QUOTA_EXCEEDED: 'QUOTA_EXCEEDED',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  MAX_BLOCK_SIZE_EXCEEDED: 'MAX_BLOCK_SIZE_EXCEEDED',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  MAX_READ_SIZE_EXCEEDED: 'MAX_READ_SIZE_EXCEEDED',
  PARTIAL_DELETE: 'PARTIAL_DELETE',
  MAX_LIST_SIZE_EXCEEDED: 'MAX_LIST_SIZE_EXCEEDED',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  DRY_RUN_FAILED: 'DRY_RUN_FAILED',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   * Cluster request was rejected because it would exceed a resource limit.
   */
  RESOURCE_LIMIT_EXCEEDED: 'RESOURCE_LIMIT_EXCEEDED',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  DIRECTORY_NOT_EMPTY: 'DIRECTORY_NOT_EMPTY',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  DIRECTORY_PROTECTED: 'DIRECTORY_PROTECTED',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  MAX_NOTEBOOK_SIZE_EXCEEDED: 'MAX_NOTEBOOK_SIZE_EXCEEDED',
  MAX_CHILD_NODE_SIZE_EXCEEDED: 'MAX_CHILD_NODE_SIZE_EXCEEDED',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  SEARCH_QUERY_TOO_LONG: 'SEARCH_QUERY_TOO_LONG',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  SEARCH_QUERY_TOO_SHORT: 'SEARCH_QUERY_TOO_SHORT',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  MANAGED_RESOURCE_GROUP_DOES_NOT_EXIST:
    'MANAGED_RESOURCE_GROUP_DOES_NOT_EXIST',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  PERMISSION_NOT_PROPAGATED: 'PERMISSION_NOT_PROPAGATED',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  DEPLOYMENT_TIMEOUT: 'DEPLOYMENT_TIMEOUT',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  GIT_CONFLICT: 'GIT_CONFLICT',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  GIT_UNKNOWN_REF: 'GIT_UNKNOWN_REF',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  GIT_SENSITIVE_TOKEN_DETECTED: 'GIT_SENSITIVE_TOKEN_DETECTED',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  GIT_URL_NOT_ON_ALLOW_LIST: 'GIT_URL_NOT_ON_ALLOW_LIST',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  GIT_REMOTE_ERROR: 'GIT_REMOTE_ERROR',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  PROJECTS_OPERATION_TIMEOUT: 'PROJECTS_OPERATION_TIMEOUT',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  IPYNB_FILE_IN_REPO: 'IPYNB_FILE_IN_REPO',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  INSECURE_PARTNER_RESPONSE: 'INSECURE_PARTNER_RESPONSE',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  MALFORMED_PARTNER_RESPONSE: 'MALFORMED_PARTNER_RESPONSE',
  METASTORE_DOES_NOT_EXIST: 'METASTORE_DOES_NOT_EXIST',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  DAC_DOES_NOT_EXIST: 'DAC_DOES_NOT_EXIST',
  CATALOG_DOES_NOT_EXIST: 'CATALOG_DOES_NOT_EXIST',
  SCHEMA_DOES_NOT_EXIST: 'SCHEMA_DOES_NOT_EXIST',
  TABLE_DOES_NOT_EXIST: 'TABLE_DOES_NOT_EXIST',
  SHARE_DOES_NOT_EXIST: 'SHARE_DOES_NOT_EXIST',
  RECIPIENT_DOES_NOT_EXIST: 'RECIPIENT_DOES_NOT_EXIST',
  STORAGE_CREDENTIAL_DOES_NOT_EXIST: 'STORAGE_CREDENTIAL_DOES_NOT_EXIST',
  EXTERNAL_LOCATION_DOES_NOT_EXIST: 'EXTERNAL_LOCATION_DOES_NOT_EXIST',
  PRINCIPAL_DOES_NOT_EXIST: 'PRINCIPAL_DOES_NOT_EXIST',
  PROVIDER_DOES_NOT_EXIST: 'PROVIDER_DOES_NOT_EXIST',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  METASTORE_ALREADY_EXISTS: 'METASTORE_ALREADY_EXISTS',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  DAC_ALREADY_EXISTS: 'DAC_ALREADY_EXISTS',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  CATALOG_ALREADY_EXISTS: 'CATALOG_ALREADY_EXISTS',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  SCHEMA_ALREADY_EXISTS: 'SCHEMA_ALREADY_EXISTS',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  TABLE_ALREADY_EXISTS: 'TABLE_ALREADY_EXISTS',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  SHARE_ALREADY_EXISTS: 'SHARE_ALREADY_EXISTS',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  RECIPIENT_ALREADY_EXISTS: 'RECIPIENT_ALREADY_EXISTS',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  STORAGE_CREDENTIAL_ALREADY_EXISTS: 'STORAGE_CREDENTIAL_ALREADY_EXISTS',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  EXTERNAL_LOCATION_ALREADY_EXISTS: 'EXTERNAL_LOCATION_ALREADY_EXISTS',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  PROVIDER_ALREADY_EXISTS: 'PROVIDER_ALREADY_EXISTS',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  CATALOG_NOT_EMPTY: 'CATALOG_NOT_EMPTY',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  SCHEMA_NOT_EMPTY: 'SCHEMA_NOT_EMPTY',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  METASTORE_NOT_EMPTY: 'METASTORE_NOT_EMPTY',
  /**
   * NOTE: Deprecated and kept to maintain backwards compatibility for public APIs that use it,
   * avoid using it in the new APIs, refer error codes listed in the http://go/error-codes.
   */
  PROVIDER_SHARE_NOT_ACCESSIBLE: 'PROVIDER_SHARE_NOT_ACCESSIBLE',
} as const;
export type ErrorCode =
  | (typeof ErrorCode)[keyof typeof ErrorCode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EvaluationStatusType = {
  EVALUATION_STATUS_TYPE_UNSPECIFIED: 'EVALUATION_STATUS_TYPE_UNSPECIFIED',
  RUNNING: 'RUNNING',
  DONE: 'DONE',
  NOT_STARTED: 'NOT_STARTED',
  EVALUATION_FAILED: 'EVALUATION_FAILED',
  EVALUATION_CANCELLED: 'EVALUATION_CANCELLED',
  EVALUATION_TIMEOUT: 'EVALUATION_TIMEOUT',
} as const;
export type EvaluationStatusType =
  | (typeof EvaluationStatusType)[keyof typeof EvaluationStatusType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Format = {
  FORMAT_UNSPECIFIED: 'FORMAT_UNSPECIFIED',
  JSON_ARRAY: 'JSON_ARRAY',
  ARROW_STREAM: 'ARROW_STREAM',
  CSV: 'CSV',
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

/**
 * The type of a Genie conversation. Distinguishes an agent-mode conversation from
 * a classic chat conversation so callers can route message retrieval accordingly
 * without a per-conversation lookup.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GenieConversationType = {
  /** Default value, returned when the conversation type is unset or not recognized. */
  GENIE_CONVERSATION_TYPE_UNSPECIFIED: 'GENIE_CONVERSATION_TYPE_UNSPECIFIED',
  /** A classic Genie chat conversation. */
  GENIE_CONVERSATION_TYPE_CHAT: 'GENIE_CONVERSATION_TYPE_CHAT',
  /** An agent-mode conversation. */
  GENIE_CONVERSATION_TYPE_AGENT: 'GENIE_CONVERSATION_TYPE_AGENT',
} as const;
export type GenieConversationType =
  | (typeof GenieConversationType)[keyof typeof GenieConversationType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GenieEvalAssessment = {
  GENIE_EVAL_ASSESSMENT_UNSPECIFIED: 'GENIE_EVAL_ASSESSMENT_UNSPECIFIED',
  GOOD: 'GOOD',
  BAD: 'BAD',
  NEEDS_REVIEW: 'NEEDS_REVIEW',
} as const;
export type GenieEvalAssessment =
  | (typeof GenieEvalAssessment)[keyof typeof GenieEvalAssessment]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GenieEvalResponseType = {
  GENIE_EVAL_RESPONSE_TYPE_UNSPECIFIED: 'GENIE_EVAL_RESPONSE_TYPE_UNSPECIFIED',
  TEXT: 'TEXT',
  SQL: 'SQL',
} as const;
export type GenieEvalResponseType =
  | (typeof GenieEvalResponseType)[keyof typeof GenieEvalResponseType]
  | (string & {});

/** Feedback rating for Genie messages */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GenieFeedbackRating = {
  GENIE_FEEDBACK_RATING_UNSPECIFIED: 'GENIE_FEEDBACK_RATING_UNSPECIFIED',
  POSITIVE: 'POSITIVE',
  NEGATIVE: 'NEGATIVE',
  NONE: 'NONE',
} as const;
export type GenieFeedbackRating =
  | (typeof GenieFeedbackRating)[keyof typeof GenieFeedbackRating]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ScoreReason = {
  SCORE_REASON_UNSPECIFIED: 'SCORE_REASON_UNSPECIFIED',
  EMPTY_RESULT: 'EMPTY_RESULT',
  RESULT_MISSING_ROWS: 'RESULT_MISSING_ROWS',
  RESULT_EXTRA_ROWS: 'RESULT_EXTRA_ROWS',
  RESULT_MISSING_COLUMNS: 'RESULT_MISSING_COLUMNS',
  RESULT_EXTRA_COLUMNS: 'RESULT_EXTRA_COLUMNS',
  SINGLE_CELL_DIFFERENCE: 'SINGLE_CELL_DIFFERENCE',
  EMPTY_GOOD_SQL: 'EMPTY_GOOD_SQL',
  COLUMN_TYPE_DIFFERENCE: 'COLUMN_TYPE_DIFFERENCE',
  /** Deprecated LLM Judge error categories - kept for backward compatibility */
  LLM_JUDGE_MISSING_JOIN: 'LLM_JUDGE_MISSING_JOIN',
  LLM_JUDGE_WRONG_FILTER: 'LLM_JUDGE_WRONG_FILTER',
  LLM_JUDGE_WRONG_AGGREGATION: 'LLM_JUDGE_WRONG_AGGREGATION',
  LLM_JUDGE_WRONG_COLUMNS: 'LLM_JUDGE_WRONG_COLUMNS',
  LLM_JUDGE_SYNTAX_ERROR: 'LLM_JUDGE_SYNTAX_ERROR',
  LLM_JUDGE_SEMANTIC_ERROR: 'LLM_JUDGE_SEMANTIC_ERROR',
  /** New LLM Judge error categories - aligned with LlmJudgeFunctionSpec */
  LLM_JUDGE_OTHER: 'LLM_JUDGE_OTHER',
  LLM_JUDGE_MISSING_OR_INCORRECT_FILTER:
    'LLM_JUDGE_MISSING_OR_INCORRECT_FILTER',
  LLM_JUDGE_INCOMPLETE_OR_PARTIAL_OUTPUT:
    'LLM_JUDGE_INCOMPLETE_OR_PARTIAL_OUTPUT',
  LLM_JUDGE_MISINTERPRETATION_OF_USER_REQUEST:
    'LLM_JUDGE_MISINTERPRETATION_OF_USER_REQUEST',
  LLM_JUDGE_INSTRUCTION_COMPLIANCE_OR_MISSING_BUSINESS_LOGIC:
    'LLM_JUDGE_INSTRUCTION_COMPLIANCE_OR_MISSING_BUSINESS_LOGIC',
  LLM_JUDGE_INCORRECT_METRIC_CALCULATION:
    'LLM_JUDGE_INCORRECT_METRIC_CALCULATION',
  LLM_JUDGE_INCORRECT_TABLE_OR_FIELD_USAGE:
    'LLM_JUDGE_INCORRECT_TABLE_OR_FIELD_USAGE',
  LLM_JUDGE_INCORRECT_FUNCTION_USAGE: 'LLM_JUDGE_INCORRECT_FUNCTION_USAGE',
  LLM_JUDGE_MISSING_OR_INCORRECT_JOIN: 'LLM_JUDGE_MISSING_OR_INCORRECT_JOIN',
  LLM_JUDGE_MISSING_OR_INCORRECT_AGGREGATION:
    'LLM_JUDGE_MISSING_OR_INCORRECT_AGGREGATION',
  LLM_JUDGE_FORMATTING_ERROR: 'LLM_JUDGE_FORMATTING_ERROR',
} as const;
export type ScoreReason =
  | (typeof ScoreReason)[keyof typeof ScoreReason]
  | (string & {});

/** Purpose/intent of a text attachment */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TextAttachmentPurpose = {
  /** Default value. Returned when the text attachment purpose is not set. */
  TEXT_ATTACHMENT_PURPOSE_UNSPECIFIED: 'TEXT_ATTACHMENT_PURPOSE_UNSPECIFIED',
  /** A clarifying question Genie asks back to the user, not the answer. */
  FOLLOW_UP_QUESTION: 'FOLLOW_UP_QUESTION',
  /**
   * The final answer / summary for the message. Consumers reading the Get
   * Message API can use this to identify which text attachment holds the answer.
   * A completed agent-mode message has exactly one text attachment with this purpose.
   */
  TEXT_ATTACHMENT_PURPOSE_ANSWER: 'TEXT_ATTACHMENT_PURPOSE_ANSWER',
} as const;
export type TextAttachmentPurpose =
  | (typeof TextAttachmentPurpose)[keyof typeof TextAttachmentPurpose]
  | (string & {});

/**
 * ThoughtType.
 * The possible values are:
 * * `THOUGHT_TYPE_UNSPECIFIED`: Default value that should not be used.
 * * `THOUGHT_TYPE_DESCRIPTION`: A high-level description of how the question was interpreted.
 * * `THOUGHT_TYPE_UNDERSTANDING`: How ambiguous parts of the question were resolved.
 * * `THOUGHT_TYPE_DATA_SOURCING`: Which tables or datasets were identified as relevant.
 * * `THOUGHT_TYPE_INSTRUCTIONS`: Which author-defined instructions were referenced.
 * * `THOUGHT_TYPE_STEPS`: The logical steps taken to compute the answer.
 * The category of a Thought.
 * Additional values may be added in the future.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ThoughtType = {
  THOUGHT_TYPE_UNSPECIFIED: 'THOUGHT_TYPE_UNSPECIFIED',
  /** A high-level description of how the question was interpreted. */
  THOUGHT_TYPE_DESCRIPTION: 'THOUGHT_TYPE_DESCRIPTION',
  /** How ambiguous parts of the question were resolved. */
  THOUGHT_TYPE_UNDERSTANDING: 'THOUGHT_TYPE_UNDERSTANDING',
  /** Which tables or datasets were identified as relevant. */
  THOUGHT_TYPE_DATA_SOURCING: 'THOUGHT_TYPE_DATA_SOURCING',
  /** Which author-defined instructions were referenced. */
  THOUGHT_TYPE_INSTRUCTIONS: 'THOUGHT_TYPE_INSTRUCTIONS',
  /** The logical steps taken to compute the answer. */
  THOUGHT_TYPE_STEPS: 'THOUGHT_TYPE_STEPS',
} as const;
export type ThoughtType =
  | (typeof ThoughtType)[keyof typeof ThoughtType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const MessageError_Type = {
  TYPE_UNSPECIFIED: 'TYPE_UNSPECIFIED',
  UNEXPECTED_REPLY_PROCESS_EXCEPTION: 'UNEXPECTED_REPLY_PROCESS_EXCEPTION',
  GENERIC_CHAT_COMPLETION_EXCEPTION: 'GENERIC_CHAT_COMPLETION_EXCEPTION',
  /** TokenCounter estimates were off and OpenAi responds with an error due to the token limit. */
  CONTEXT_EXCEEDED_EXCEPTION: 'CONTEXT_EXCEEDED_EXCEPTION',
  DEPLOYMENT_NOT_FOUND_EXCEPTION: 'DEPLOYMENT_NOT_FOUND_EXCEPTION',
  FUNCTIONS_NOT_AVAILABLE_EXCEPTION: 'FUNCTIONS_NOT_AVAILABLE_EXCEPTION',
  INVALID_COMPLETION_REQUEST_EXCEPTION: 'INVALID_COMPLETION_REQUEST_EXCEPTION',
  CONTENT_FILTER_EXCEPTION: 'CONTENT_FILTER_EXCEPTION',
  FUNCTION_ARGUMENTS_INVALID_JSON_EXCEPTION:
    'FUNCTION_ARGUMENTS_INVALID_JSON_EXCEPTION',
  RETRYABLE_PROCESSING_EXCEPTION: 'RETRYABLE_PROCESSING_EXCEPTION',
  INVALID_FUNCTION_CALL_EXCEPTION: 'INVALID_FUNCTION_CALL_EXCEPTION',
  /** Request can not fit into model or the configured limits and TokenCounter registers token limit exceeded. */
  LOCAL_CONTEXT_EXCEEDED_EXCEPTION: 'LOCAL_CONTEXT_EXCEEDED_EXCEPTION',
  CHAT_COMPLETION_NETWORK_EXCEPTION: 'CHAT_COMPLETION_NETWORK_EXCEPTION',
  INVALID_CHAT_COMPLETION_JSON_EXCEPTION:
    'INVALID_CHAT_COMPLETION_JSON_EXCEPTION',
  GENERIC_CHAT_COMPLETION_SERVICE_EXCEPTION:
    'GENERIC_CHAT_COMPLETION_SERVICE_EXCEPTION',
  WAREHOUSE_ACCESS_MISSING_EXCEPTION: 'WAREHOUSE_ACCESS_MISSING_EXCEPTION',
  WAREHOUSE_NOT_FOUND_EXCEPTION: 'WAREHOUSE_NOT_FOUND_EXCEPTION',
  NO_TABLES_TO_QUERY_EXCEPTION: 'NO_TABLES_TO_QUERY_EXCEPTION',
  SQL_EXECUTION_EXCEPTION: 'SQL_EXECUTION_EXCEPTION',
  REPLY_PROCESS_TIMEOUT_EXCEPTION: 'REPLY_PROCESS_TIMEOUT_EXCEPTION',
  COULD_NOT_GET_UC_SCHEMA_EXCEPTION: 'COULD_NOT_GET_UC_SCHEMA_EXCEPTION',
  INVALID_TABLE_IDENTIFIER_EXCEPTION: 'INVALID_TABLE_IDENTIFIER_EXCEPTION',
  TOO_MANY_TABLES_EXCEPTION: 'TOO_MANY_TABLES_EXCEPTION',
  FUNCTION_ARGUMENTS_INVALID_EXCEPTION: 'FUNCTION_ARGUMENTS_INVALID_EXCEPTION',
  GENERIC_SQL_EXEC_API_CALL_EXCEPTION: 'GENERIC_SQL_EXEC_API_CALL_EXCEPTION',
  CHAT_COMPLETION_CLIENT_EXCEPTION: 'CHAT_COMPLETION_CLIENT_EXCEPTION',
  CHAT_COMPLETION_CLIENT_TIMEOUT_EXCEPTION:
    'CHAT_COMPLETION_CLIENT_TIMEOUT_EXCEPTION',
  UNKNOWN_AI_MODEL: 'UNKNOWN_AI_MODEL',
  TABLES_MISSING_EXCEPTION: 'TABLES_MISSING_EXCEPTION',
  MESSAGE_DELETED_WHILE_EXECUTING_EXCEPTION:
    'MESSAGE_DELETED_WHILE_EXECUTING_EXCEPTION',
  MESSAGE_UPDATED_WHILE_EXECUTING_EXCEPTION:
    'MESSAGE_UPDATED_WHILE_EXECUTING_EXCEPTION',
  BLOCK_MULTIPLE_EXECUTIONS_EXCEPTION: 'BLOCK_MULTIPLE_EXECUTIONS_EXCEPTION',
  INVALID_CERTIFIED_ANSWER_IDENTIFIER_EXCEPTION:
    'INVALID_CERTIFIED_ANSWER_IDENTIFIER_EXCEPTION',
  TOO_MANY_CERTIFIED_ANSWERS_EXCEPTION: 'TOO_MANY_CERTIFIED_ANSWERS_EXCEPTION',
  RATE_LIMIT_EXCEEDED_GENERIC_EXCEPTION:
    'RATE_LIMIT_EXCEEDED_GENERIC_EXCEPTION',
  RATE_LIMIT_EXCEEDED_SPECIFIED_WAIT_EXCEPTION:
    'RATE_LIMIT_EXCEEDED_SPECIFIED_WAIT_EXCEPTION',
  FUNCTION_CALL_MISSING_PARAMETER_EXCEPTION:
    'FUNCTION_CALL_MISSING_PARAMETER_EXCEPTION',
  INVALID_CERTIFIED_ANSWER_FUNCTION_EXCEPTION:
    'INVALID_CERTIFIED_ANSWER_FUNCTION_EXCEPTION',
  ILLEGAL_PARAMETER_DEFINITION_EXCEPTION:
    'ILLEGAL_PARAMETER_DEFINITION_EXCEPTION',
  NO_QUERY_TO_VISUALIZE_EXCEPTION: 'NO_QUERY_TO_VISUALIZE_EXCEPTION',
  NO_DEPLOYMENTS_AVAILABLE_TO_WORKSPACE:
    'NO_DEPLOYMENTS_AVAILABLE_TO_WORKSPACE',
  STOP_PROCESS_DUE_TO_AUTO_REGENERATE: 'STOP_PROCESS_DUE_TO_AUTO_REGENERATE',
  FUNCTION_ARGUMENTS_INVALID_TYPE_EXCEPTION:
    'FUNCTION_ARGUMENTS_INVALID_TYPE_EXCEPTION',
  MESSAGE_CANCELLED_WHILE_EXECUTING_EXCEPTION:
    'MESSAGE_CANCELLED_WHILE_EXECUTING_EXCEPTION',
  COULD_NOT_GET_MODEL_DEPLOYMENTS_EXCEPTION:
    'COULD_NOT_GET_MODEL_DEPLOYMENTS_EXCEPTION',
  GENERATED_SQL_QUERY_TOO_LONG_EXCEPTION:
    'GENERATED_SQL_QUERY_TOO_LONG_EXCEPTION',
  MISSING_SQL_QUERY_EXCEPTION: 'MISSING_SQL_QUERY_EXCEPTION',
  DESCRIBE_QUERY_UNEXPECTED_FAILURE: 'DESCRIBE_QUERY_UNEXPECTED_FAILURE',
  DESCRIBE_QUERY_TIMEOUT: 'DESCRIBE_QUERY_TIMEOUT',
  DESCRIBE_QUERY_INVALID_SQL_ERROR: 'DESCRIBE_QUERY_INVALID_SQL_ERROR',
  INVALID_SQL_UNKNOWN_TABLE_EXCEPTION: 'INVALID_SQL_UNKNOWN_TABLE_EXCEPTION',
  INVALID_SQL_MULTIPLE_STATEMENTS_EXCEPTION:
    'INVALID_SQL_MULTIPLE_STATEMENTS_EXCEPTION',
  INVALID_SQL_MULTIPLE_DATASET_REFERENCES_EXCEPTION:
    'INVALID_SQL_MULTIPLE_DATASET_REFERENCES_EXCEPTION',
  MESSAGE_ATTACHMENT_TOO_LONG_ERROR: 'MESSAGE_ATTACHMENT_TOO_LONG_ERROR',
  INTERNAL_CATALOG_PATH_OVERLAP_EXCEPTION:
    'INTERNAL_CATALOG_PATH_OVERLAP_EXCEPTION',
  INTERNAL_CATALOG_MISSING_UC_PATH_EXCEPTION:
    'INTERNAL_CATALOG_MISSING_UC_PATH_EXCEPTION',
  EXCEEDED_MAX_TOKEN_LENGTH_EXCEPTION: 'EXCEEDED_MAX_TOKEN_LENGTH_EXCEPTION',
  INTERNAL_CATALOG_ASSET_CREATION_ONGOING_EXCEPTION:
    'INTERNAL_CATALOG_ASSET_CREATION_ONGOING_EXCEPTION',
  INTERNAL_CATALOG_ASSET_CREATION_FAILED_EXCEPTION:
    'INTERNAL_CATALOG_ASSET_CREATION_FAILED_EXCEPTION',
  INTERNAL_CATALOG_ASSET_CREATION_UNSUPPORTED_EXCEPTION:
    'INTERNAL_CATALOG_ASSET_CREATION_UNSUPPORTED_EXCEPTION',
  UNSUPPORTED_CONVERSATION_TYPE_EXCEPTION:
    'UNSUPPORTED_CONVERSATION_TYPE_EXCEPTION',
  COULD_NOT_GET_DASHBOARD_SCHEMA_EXCEPTION:
    'COULD_NOT_GET_DASHBOARD_SCHEMA_EXCEPTION',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type MessageError_Type =
  | (typeof MessageError_Type)[keyof typeof MessageError_Type]
  | (string & {});

/**
 * MessageStatus.
 * The possible values are:
 * * `FETCHING_METADATA`: Fetching metadata from the data sources.
 * * `FILTERING_CONTEXT`: Running smart context step to determine relevant context.
 * * `ASKING_AI`: Waiting for the LLM to respond to the user's question.
 * * `PENDING_WAREHOUSE`: Waiting for warehouse before the SQL query can start executing.
 * * `EXECUTING_QUERY`: Executing a generated SQL query. Get the SQL query result by calling [getMessageAttachmentQueryResult](:method:genie/getMessageAttachmentQueryResult) API.
 * * `FAILED`: The response generation or query execution failed. See `error` field.
 * * `COMPLETED`: Message processing is completed. Results are in the `attachments` field. Get the SQL query result by calling [getMessageAttachmentQueryResult](:method:genie/getMessageAttachmentQueryResult) API.
 * * `SUBMITTED`: Message has been submitted.
 * * `QUERY_RESULT_EXPIRED`: SQL result is not available anymore. The user needs to rerun the query. Rerun the SQL query result by calling [executeMessageAttachmentQuery](:method:genie/executeMessageAttachmentQuery) API.
 * * `CANCELLED`: Message has been cancelled.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const MessageStatus_MessageStatus = {
  FETCHING_METADATA: 'FETCHING_METADATA',
  FILTERING_CONTEXT: 'FILTERING_CONTEXT',
  ASKING_AI: 'ASKING_AI',
  PENDING_WAREHOUSE: 'PENDING_WAREHOUSE',
  EXECUTING_QUERY: 'EXECUTING_QUERY',
  FAILED: 'FAILED',
  COMPLETED: 'COMPLETED',
  SUBMITTED: 'SUBMITTED',
  QUERY_RESULT_EXPIRED: 'QUERY_RESULT_EXPIRED',
  CANCELLED: 'CANCELLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type MessageStatus_MessageStatus =
  | (typeof MessageStatus_MessageStatus)[keyof typeof MessageStatus_MessageStatus]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const StatementStatus_State = {
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  PENDING: 'PENDING',
  RUNNING: 'RUNNING',
  SUCCEEDED: 'SUCCEEDED',
  FAILED: 'FAILED',
  CANCELED: 'CANCELED',
  CLOSED: 'CLOSED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type StatementStatus_State =
  | (typeof StatementStatus_State)[keyof typeof StatementStatus_State]
  | (string & {});

export interface ChunkInfo {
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
   * more chunks. The next chunk can be fetched with a
   * :method:statementexecution/getStatementResultChunkN request.
   */
  nextChunkIndex?: number | undefined;
  /**
   * When fetching, provides a link to fetch the _next_ chunk. If absent, indicates there are no more
   * chunks. This link is an absolute `path` to be joined with your `$DATABRICKS_HOST`, and should be
   * treated as an opaque link. This is an alternative to using `next_chunk_index`.
   */
  nextChunkInternalLink?: string | undefined;
}

export interface ColumnInfo {
  /** Name of Column. */
  name?: string | undefined;
  /** Full data type specification as SQL/catalogString text. */
  typeText?: string | undefined;
  /**
   * The name of the column's data type, for example STRING, DECIMAL or STRUCT. The complete type, including
   * parameters such as the precision of a decimal or the element type of an array, is in type_text.
   */
  typeName?: ColumnTypeName | undefined;
  /** Ordinal position of column (starting at position 0). */
  position?: number | undefined;
  /** Digits of precision; required for DecimalTypes. */
  typePrecision?: number | undefined;
  /** Digits to right of decimal; Required for DecimalTypes. */
  typeScale?: number | undefined;
  /** Format of IntervalType. */
  typeIntervalType?: string | undefined;
  /** Full data type specification, JSON-serialized. */
  typeJson?: string | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /** Whether field may be Null (default: true). */
  nullable?: boolean | undefined;
  /** Partition index for column. */
  partitionIndex?: number | undefined;
  /**
   * The column mask function applied to this column, if any. A column mask is a SQL user-defined function
   * that transforms the values a query returns for the column. See
   * https://docs.databricks.com/aws/en/tables/row-and-column-filters for details.
   */
  mask?: ColumnMask | undefined;
}

export interface ColumnMask {
  /** The full name of the column mask SQL UDF. */
  functionName?: string | undefined;
  /**
   * The list of additional table columns to be passed as input to the column mask function. The
   * first arg of the mask function should be of the type of the column being masked and the
   * types of the rest of the args should match the types of columns in 'using_column_names'.
   */
  usingColumnNames?: string[] | undefined;
  /**
   * The list of table columns or literals to be passed as additional arguments to a column mask
   * function, carrying the type (column reference vs constant literal) of each argument.
   * Deprecated: use using_column_names instead.
   */
  usingArguments?: PolicyFunctionArgument[] | undefined;
}

/**
 * Serialization format for DatabricksServiceException.
 * Note the definition of this message should be in sync with DatabricksServiceExceptionWithDetailsProto
 * defined in /api-base/proto/exception_with_details.proto except the later one has an extra error
 * details field defined.
 */
export interface DatabricksServiceExceptionProto {
  errorCode?: ErrorCode | undefined;
  message?: string | undefined;
  stackTrace?: string | undefined;
}

export interface DownloadMessageAttachmentVisualizationRequest {
  /**
   * The resource name of the attachment to render, in the format
   * `spaces/{space_id}/conversations/{conversation_id}/messages/{message_id}/attachments/{attachment_id}`.
   */
  name?: string | undefined;
}

export interface DownloadMessageAttachmentVisualizationResponse {
  /**
   * The rendered visualization as a PNG image. Returned as the raw HTTP
   * response body rather than a JSON field.
   */
  contents?: ReadableStream | undefined;
}

export interface ExternalLink {
  /**
   * A short-lived cloud-storage URL pointing to a chunk of result data, hosted by an external service, with a short
   * expiration time (<= 15 minutes). As this URL contains a temporary credential, it should be considered sensitive
   * and the client should not expose this URL in a log.
   */
  externalLink?: string | undefined;
  /**
   * Indicates the date-time that the given external link will expire and
   * becomes invalid, after which point a new `external_link` must be requested.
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
   * more chunks. The next chunk can be fetched with a
   * :method:statementexecution/getStatementResultChunkN request.
   */
  nextChunkIndex?: number | undefined;
  /**
   * When fetching, provides a link to fetch the _next_ chunk. If absent, indicates there are no more
   * chunks. This link is an absolute `path` to be joined with your `$DATABRICKS_HOST`, and should be
   * treated as an opaque link. This is an alternative to using `next_chunk_index`.
   */
  nextChunkInternalLink?: string | undefined;
}

/** One part of Genie's response to a message. Exactly one of the attachment fields is set. */
export interface GenieAttachment {
  attachment?:
    | {
        $case: 'text';
        /**
         * Text Attachment if Genie responds with text
         * This also contains the final summary when available.
         */
        text: TextAttachment;
      }
    | {
        $case: 'query';
        /** Query Attachment if Genie responds with a SQL query */
        query: GenieQueryAttachment;
      }
    | {
        $case: 'suggestedQuestions';
        /** Follow-up questions suggested by Genie */
        suggestedQuestions: GenieSuggestedQuestionsAttachment;
      }
    | {
        $case: 'viz';
        /** Visualization generated by Genie, if requested via `enable_visualization` */
        viz: GenieVizAttachment;
      }
    | undefined;
  /**
   * The ID of the attachment. The attachment query-result, execute-query, download, and
   * visualization endpoints take this ID.
   */
  attachmentId?: string | undefined;
}

/** Request to cancel an in-flight agent-mode response. */
export interface GenieCancelResponseRequest {
  /** The ID of the Genie agent (synonymous with the Genie space ID). */
  agentId?: string | undefined;
  /** The ID of the conversation containing the response. */
  conversationId?: string | undefined;
  /** The ID of the response to cancel (the id from the `response.created` event). */
  responseId?: string | undefined;
}

/**
 * A Genie conversation. Use chat-mode message endpoints for classic chats and agent-mode
 * response and item endpoints for agent conversations. Conversation management, feedback,
 * comments, and attachment operations support both modes.
 */
export interface GenieConversation {
  /**
   * Conversation ID.
   * Legacy identifier, use conversation_id instead
   */
  id?: string | undefined;
  /** Genie space ID */
  spaceId?: string | undefined;
  /** ID of the user who created the conversation */
  userId?: bigint | undefined;
  /** Time when the conversation was created, in milliseconds since the Unix epoch. */
  createdTimestamp?: bigint | undefined;
  /** Time when the conversation was last updated, in milliseconds since the Unix epoch. */
  lastUpdatedTimestamp?: bigint | undefined;
  /** Title of the conversation. Genie sets it to the text of the first message, truncated to 255 characters. */
  title?: string | undefined;
  /** Conversation ID */
  conversationId?: string | undefined;
}

/** A summary of a conversation, as returned when listing the conversations in a space. */
export interface GenieConversationSummary {
  /** The ID of the conversation. */
  conversationId?: string | undefined;
  /** The title of the conversation. */
  title?: string | undefined;
  /** Time when the conversation was created, in milliseconds since the Unix epoch. */
  createdTimestamp?: bigint | undefined;
  /**
   * Whether this is a classic chat or an agent-mode conversation. Allows callers to
   * route message retrieval (chat vs. agent endpoint) without an extra lookup.
   */
  agentType?: GenieConversationType | undefined;
}

export interface GenieCreateConversationMessageRequest {
  /** The ID associated with the Genie space where the conversation is started. */
  spaceId?: string | undefined;
  /** The ID associated with the conversation. */
  conversationId?: string | undefined;
  /** User message content. */
  content?: string | undefined;
  /** Enable visualization generation. */
  enableVisualization?: boolean | undefined;
}

export interface GenieCreateEvalRunRequest {
  /** The ID associated with the Genie space where the evaluations will be executed. */
  spaceId?: string | undefined;
  /** List of benchmark question IDs to evaluate. These questions must exist in the specified Genie space. If none are specified, then all benchmark questions are evaluated. */
  benchmarkQuestionIds?: string[] | undefined;
}

export interface GenieCreateMessageCommentRequest {
  /** The ID associated with the Genie space. */
  spaceId?: string | undefined;
  /** The ID associated with the conversation. */
  conversationId?: string | undefined;
  /** The ID associated with the message. */
  messageId?: string | undefined;
  /** Comment text content. */
  content?: string | undefined;
}

export interface GenieCreateSpaceRequest {
  /**
   * ID of the SQL warehouse that runs the queries Genie generates for the space, as a 16-character
   * hexadecimal string.
   */
  warehouseId?: string | undefined;
  /** Path of the workspace folder in which to create the space. */
  parentPath?: string | undefined;
  /**
   * Configuration of the new space as a JSON string. The configuration must include at least one
   * table, metric view, volume, MCP connection, or sub-agent data source. To copy an existing
   * space, use the value that [Get Genie Space](:method:genie/getspace) returns when
   * `include_serialized_space` is true. For the JSON format and its validation rules, see
   * https://docs.databricks.com/aws/en/genie-agents/conversation-api.
   */
  serializedSpace?: string | undefined;
  /** Display name of the new space. A default name is assigned when omitted. */
  title?: string | undefined;
  /** Description of the space, up to 16384 bytes. */
  description?: string | undefined;
}

export interface GenieDeleteConversationMessageRequest {
  /** The ID associated with the Genie space where the message is located. */
  spaceId?: string | undefined;
  /** The ID associated with the conversation. */
  conversationId?: string | undefined;
  /** The ID associated with the message to delete. */
  messageId?: string | undefined;
}

export interface GenieDeleteConversationRequest {
  /** The ID associated with the Genie space where the conversation is located. */
  spaceId?: string | undefined;
  /** The ID of the conversation to delete. */
  conversationId?: string | undefined;
}

export interface GenieEvalResponse {
  /**
   * The content of this entry is the SQL statement when `response_type` is SQL, or Genie's text answer when it
   * is TEXT.
   */
  response?: string | undefined;
  /**
   * Result of executing the SQL statement, only set when `response_type` is SQL. The value has the structure of
   * a [Statement Execution API response](https://docs.databricks.com/api/statement-execution/v1/get-statement-result).
   */
  sqlExecutionResult?: StatementResponse | undefined;
  /** Whether this entry is a SQL statement or a text answer. */
  responseType?: GenieEvalResponseType | undefined;
}

/**
 * Shows summary information for an evaluation result.
 * For detailed information including SQL execution results, actual/expected responses, and assessment scores, use GenieGetEvalResultDetails.
 */
export interface GenieEvalResult {
  /** Unique identifier for this evaluation result. */
  resultId?: string | undefined;
  /** The ID of the space the evaluation result belongs to. */
  spaceId?: string | undefined;
  /** The ID of the benchmark question that was evaluated. */
  benchmarkQuestionId?: string | undefined;
  /**
   * Current status of this result. NOT_STARTED and RUNNING mean the question has not finished. DONE means Genie
   * answered and the response was assessed. EVALUATION_FAILED means Genie could not answer the question or the
   * benchmark SQL could not run. EVALUATION_CANCELLED and EVALUATION_TIMEOUT mean the run was cancelled or its
   * background job stopped before this question finished.
   */
  status?: EvaluationStatusType | undefined;
  /** Text of the benchmark question as it was when the run started. Later edits to the question do not change it. */
  question?: string | undefined;
  /** Benchmark SQL statement that defines the expected answer, as it was when the run started. */
  benchmarkAnswer?: string | undefined;
  /** ID of the user who started the evaluation run. */
  createdByUser?: bigint | undefined;
}

/** Shows detailed information for an evaluation result. */
export interface GenieEvalResultDetails {
  /** The unique identifier for the evaluation result. */
  resultId?: string | undefined;
  /** The ID of the space the evaluation result belongs to. */
  spaceId?: string | undefined;
  /** The ID of the benchmark question that was evaluated. */
  benchmarkQuestionId?: string | undefined;
  /**
   * Current status of this evaluation result, not of the whole run. Once the status is DONE,
   * the response and automatic assessment are complete. A user can still change the assessment manually.
   */
  evalRunStatus?: EvaluationStatusType | undefined;
  /**
   * Outcome of comparing Genie's response with the benchmark. GOOD means the results matched, BAD means they
   * differed, and NEEDS_REVIEW means the comparison was inconclusive and a person should review the result. The
   * value is only meaningful once the result status is DONE.
   */
  assessment?: GenieEvalAssessment | undefined;
  /**
   * Whether a user set the assessment manually after reviewing the result. A manual assessment replaces the
   * automatic one and clears `assessment_reasons`.
   */
  manualAssessment?: boolean | undefined;
  /**
   * Reasons for the assessment score.
   *
   * Assessment reasons describe why a Genie response was scored as BAD.
   *
   * Deterministic values (compared against the ground truth result):
   * - EMPTY_RESULT: Genie's generated SQL results were empty for this benchmark question.
   * - RESULT_MISSING_ROWS: Genie's generated SQL response is missing rows from the provided ground truth SQL.
   * - RESULT_EXTRA_ROWS: Genie's generated SQL response has more rows than the provided ground truth SQL.
   * - RESULT_MISSING_COLUMNS: Genie's generated SQL response is missing columns from the provided ground truth SQL.
   * - RESULT_EXTRA_COLUMNS: Genie's generated SQL response has more columns than the provided ground truth SQL.
   * - SINGLE_CELL_DIFFERENCE: Single value result was produced but differs from ground truth result.
   * - EMPTY_GOOD_SQL: The benchmark SQL returned an empty result.
   * - COLUMN_TYPE_DIFFERENCE: The values between the results match but the column type is different.
   *
   * LLM judge ratings explain the factors driving BAD results:
   * - LLM_JUDGE_MISSING_OR_INCORRECT_FILTER: Genie's generated SQL is missing a WHERE clause condition or has incorrect filter logic that excludes/includes wrong data.
   * - LLM_JUDGE_INCOMPLETE_OR_PARTIAL_OUTPUT: Genie's generated SQL returns only some of the requested data or columns, missing parts of what the ground truth SQL returns.
   * - LLM_JUDGE_MISINTERPRETATION_OF_USER_REQUEST: Genie's generated SQL fundamentally misunderstands what the user is asking for, addressing the wrong question or goal.
   * - LLM_JUDGE_INSTRUCTION_COMPLIANCE_OR_MISSING_BUSINESS_LOGIC: Genie's generated SQL fails to apply specified instructions or business logic that should be followed.
   * - LLM_JUDGE_INCORRECT_METRIC_CALCULATION: Genie's generated SQL uses incorrect logic or makes wrong assumptions when calculating metrics.
   * - LLM_JUDGE_INCORRECT_TABLE_OR_FIELD_USAGE: Genie's generated SQL references wrong tables, columns, or uses fields that don't match the ground truth SQL's intent.
   * - LLM_JUDGE_INCORRECT_FUNCTION_USAGE: Genie's generated SQL uses SQL functions incorrectly or inappropriately (wrong parameters, wrong function for the task, etc.).
   * - LLM_JUDGE_MISSING_OR_INCORRECT_JOIN: Genie's generated SQL is missing necessary joins between tables or has incorrect join conditions/types that produce wrong results.
   * - LLM_JUDGE_MISSING_OR_INCORRECT_AGGREGATION: Genie's generated SQL is missing GROUP BY clauses or has incorrect grouping that doesn't match the requested aggregation level.
   * - LLM_JUDGE_FORMATTING_ERROR: Genie's generated SQL output has incorrect formatting, ordering (ORDER BY), or presentation issues that don't match expectations.
   * - LLM_JUDGE_OTHER: LLM judge identified an error that doesn't fall into other categories.
   *
   * Deprecated LLM judge values (kept for backward compatibility, do not use):
   * - LLM_JUDGE_MISSING_JOIN (deprecated)
   * - LLM_JUDGE_WRONG_FILTER (deprecated)
   * - LLM_JUDGE_WRONG_AGGREGATION (deprecated)
   * - LLM_JUDGE_WRONG_COLUMNS (deprecated)
   * - LLM_JUDGE_SYNTAX_ERROR (deprecated)
   * - LLM_JUDGE_SEMANTIC_ERROR (deprecated)
   */
  assessmentReasons?: ScoreReason[] | undefined;
  /**
   * Genie's response to the benchmark question. A SQL entry carries the generated statement and its execution
   * result, and a TEXT entry carries Genie's text answer. The list is empty when Genie produced no response.
   */
  actualResponse?: GenieEvalResponse[] | undefined;
  /**
   * The expected answer from the benchmark question: one SQL entry with the benchmark SQL statement and its
   * execution result.
   */
  expectedResponse?: GenieEvalResponse[] | undefined;
}

/**
 * A benchmark evaluation run. A run asks Genie each selected benchmark question in a Genie space, compares
 * every response with the benchmark SQL, and records one evaluation result per question. Runs execute
 * asynchronously; poll the run until its status is terminal, then list its results. All evaluation run methods
 * require CAN EDIT permission on the space. The public benchmark API currently evaluates chat-mode responses.
 */
export interface GenieEvalRunResponse {
  /** The unique identifier for the evaluation run. */
  evalRunId?: string | undefined;
  /**
   * Current status of the run, derived from the statuses of its results. Unless a result has timed out
   * or the run has been cancelled, the run is RUNNING while any question has not finished. It is DONE
   * once every question has finished, whether it was scored or failed.
   * EVALUATION_CANCELLED means the run was cancelled before all questions finished, and EVALUATION_TIMEOUT
   * means the background evaluation job stopped before they did.
   * DONE, EVALUATION_CANCELLED and EVALUATION_TIMEOUT are terminal run statuses.
   * NOT_STARTED and EVALUATION_FAILED appear only on individual results.
   */
  evalRunStatus?: EvaluationStatusType | undefined;
  /** User ID who initiated the evaluation run. */
  runByUser?: bigint | undefined;
  /** Timestamp when the evaluation run was created (milliseconds since epoch). */
  createdTimestamp?: bigint | undefined;
  /** Total number of questions in the evaluation run. */
  numQuestions?: bigint | undefined;
  /** Number of questions whose result is assessed GOOD, including results assessed manually. */
  numCorrect?: bigint | undefined;
  /** Number of finished questions whose result is assessed NEEDS_REVIEW and has not been reviewed manually yet. */
  numNeedsReview?: bigint | undefined;
  /**
   * Number of questions that have finished, either scored (DONE) or failed (EVALUATION_FAILED). Cancelled and
   * timed-out questions are not counted.
   */
  numDone?: bigint | undefined;
  /** Timestamp when the evaluation run was last updated (milliseconds since epoch). */
  lastUpdatedTimestamp?: bigint | undefined;
}

export interface GenieExecuteMessageAttachmentQueryRequest {
  /** Message ID */
  messageId?: string | undefined;
  /** Genie space ID */
  spaceId?: string | undefined;
  /** Conversation ID */
  conversationId?: string | undefined;
  /** Attachment ID */
  attachmentId?: string | undefined;
}

export interface GenieExecuteMessageQueryRequest {
  /** Message ID */
  messageId?: string | undefined;
  /** Genie space ID */
  spaceId?: string | undefined;
  /** Conversation ID */
  conversationId?: string | undefined;
}

/** Feedback containing rating and optional comment */
export interface GenieFeedback {
  /** The feedback rating */
  rating?: GenieFeedbackRating | undefined;
  /** Optional feedback comment text */
  comment?: string | undefined;
}

export interface GenieGenerateDownloadFullQueryResultRequest {
  /** Genie space ID */
  spaceId?: string | undefined;
  /** Conversation ID */
  conversationId?: string | undefined;
  /** Message ID */
  messageId?: string | undefined;
  /** Attachment ID */
  attachmentId?: string | undefined;
}

export interface GenieGenerateDownloadFullQueryResultResponse {
  /** Download ID. Use this ID to track the download request in subsequent polling calls */
  downloadId?: string | undefined;
  /** JWT signature for the download_id to ensure secure access to query results */
  downloadIdSignature?: string | undefined;
}

export interface GenieGetConversationMessageRequest {
  /** The ID associated with the Genie space where the target conversation is located. */
  spaceId?: string | undefined;
  /** The ID associated with the target conversation. */
  conversationId?: string | undefined;
  /** The ID associated with the target message from the identified conversation. */
  messageId?: string | undefined;
}

export interface GenieGetDownloadFullQueryResultRequest {
  /** Genie space ID */
  spaceId?: string | undefined;
  /** Conversation ID */
  conversationId?: string | undefined;
  /** Message ID */
  messageId?: string | undefined;
  /** Attachment ID */
  attachmentId?: string | undefined;
  /** Download ID. This ID is provided by the [Generate Download endpoint](:method:genie/generateDownloadFullQueryResult) */
  downloadId?: string | undefined;
  /** JWT signature for the download_id to ensure secure access to query results */
  downloadIdSignature?: string | undefined;
}

export interface GenieGetDownloadFullQueryResultResponse {
  /** SQL Statement Execution response. See [Get status, manifest, and result first chunk](:method:statementexecution/getstatement) for more details. */
  statementResponse?: StatementResponse | undefined;
}

export interface GenieGetEvalResultDetailsRequest {
  /** The ID associated with the Genie space where the evaluation run is located. */
  spaceId?: string | undefined;
  /** The unique identifier for the evaluation run. */
  evalRunId?: string | undefined;
  /** The unique identifier for the evaluation result. */
  resultId?: string | undefined;
}

export interface GenieGetEvalRunRequest {
  /** The ID associated with the Genie space where the evaluation run is located. */
  spaceId?: string | undefined;
  /** The ID of the evaluation run, as returned when the run was created. */
  evalRunId?: string | undefined;
}

export interface GenieGetMessageAttachmentQueryResultRequest {
  /** Message ID */
  messageId?: string | undefined;
  /** Genie space ID */
  spaceId?: string | undefined;
  /** Conversation ID */
  conversationId?: string | undefined;
  /** Attachment ID */
  attachmentId?: string | undefined;
}

export interface GenieGetMessageQueryResultRequest {
  /** Message ID */
  messageId?: string | undefined;
  /** Genie space ID */
  spaceId?: string | undefined;
  /** Conversation ID */
  conversationId?: string | undefined;
}

export interface GenieGetMessageQueryResultResponse {
  /** SQL Statement Execution response. See [Get status, manifest, and result first chunk](:method:statementexecution/getstatement) for more details. */
  statementResponse?: StatementResponse | undefined;
}

export interface GenieGetQueryResultByAttachmentRequest {
  /** Message ID */
  messageId?: string | undefined;
  /** Genie space ID */
  spaceId?: string | undefined;
  /** Conversation ID */
  conversationId?: string | undefined;
  /** Attachment ID */
  attachmentId?: string | undefined;
}

export interface GenieGetSpaceRequest {
  /** The ID associated with the Genie space */
  spaceId?: string | undefined;
  /**
   * Whether to include the serialized space export in the response. When true, the response also
   * carries the configuration `etag`. Requires at least CAN EDIT permission on the space.
   */
  includeSerializedSpace?: boolean | undefined;
}

export interface GenieListConversationCommentsRequest {
  /** The ID associated with the Genie space. */
  spaceId?: string | undefined;
  /** The ID associated with the conversation. */
  conversationId?: string | undefined;
  /** Maximum number of comments to return per page. */
  pageSize?: number | undefined;
  /** Pagination token for getting the next page of results. */
  pageToken?: string | undefined;
}

export interface GenieListConversationCommentsResponse {
  /** List of comments in the conversation. */
  comments?: GenieMessageComment[] | undefined;
  /** Token to get the next page of results. */
  nextPageToken?: string | undefined;
}

export interface GenieListConversationMessagesRequest {
  /** The ID associated with the Genie space where the conversation is located */
  spaceId?: string | undefined;
  /** The ID of the conversation to list messages from */
  conversationId?: string | undefined;
  /** Maximum number of messages to return per page */
  pageSize?: number | undefined;
  /** Token to get the next page of results */
  pageToken?: string | undefined;
}

export interface GenieListConversationMessagesResponse {
  /** List of messages in the conversation. */
  messages?: GenieMessage[] | undefined;
  /** The token to use for retrieving the next page of results. */
  nextPageToken?: string | undefined;
}

export interface GenieListConversationsRequest {
  /** The ID of the Genie space to retrieve conversations from. */
  spaceId?: string | undefined;
  /** Maximum number of conversations to return per page */
  pageSize?: number | undefined;
  /** Token to get the next page of results */
  pageToken?: string | undefined;
  /**
   * Include all conversations in the space across all users.
   * Requires at least CAN MANAGE permission on the space.
   */
  includeAll?: boolean | undefined;
}

export interface GenieListConversationsResponse {
  /** List of conversations in the Genie space */
  conversations?: GenieConversationSummary[] | undefined;
  /** Token to get the next page of results */
  nextPageToken?: string | undefined;
}

export interface GenieListEvalResultsRequest {
  /** The ID associated with the Genie space where the evaluation run is located. */
  spaceId?: string | undefined;
  /** The unique identifier for the evaluation run. */
  evalRunId?: string | undefined;
  /** Maximum number of eval results to return per page. */
  pageSize?: number | undefined;
  /** Opaque token to retrieve the next page of results. */
  pageToken?: string | undefined;
}

export interface GenieListEvalResultsResponse {
  /** List of evaluation results for the specified run. */
  evalResults?: GenieEvalResult[] | undefined;
  /** The token to use for retrieving the next page of results. */
  nextPageToken?: string | undefined;
}

export interface GenieListEvalRunsRequest {
  /** The ID associated with the Genie space where the evaluation run is located. */
  spaceId?: string | undefined;
  /** Maximum number of evaluation runs to return per page */
  pageSize?: number | undefined;
  /** Token to get the next page of results */
  pageToken?: string | undefined;
}

export interface GenieListEvalRunsResponse {
  /** List of evaluation runs for a space on provided page token and page size */
  evalRuns?: GenieEvalRunResponse[] | undefined;
  /** The token to use for retrieving the next page of results. */
  nextPageToken?: string | undefined;
}

export interface GenieListMessageCommentsRequest {
  /** The ID associated with the Genie space. */
  spaceId?: string | undefined;
  /** The ID associated with the conversation. */
  conversationId?: string | undefined;
  /** The ID associated with the message. */
  messageId?: string | undefined;
  /** Maximum number of comments to return per page. */
  pageSize?: number | undefined;
  /** Pagination token for getting the next page of results. */
  pageToken?: string | undefined;
}

export interface GenieListMessageCommentsResponse {
  /** List of comments on the message. */
  comments?: GenieMessageComment[] | undefined;
  /** Token to get the next page of results. */
  nextPageToken?: string | undefined;
}

export interface GenieListSpacesRequest {
  /** Maximum number of spaces to return per page */
  pageSize?: number | undefined;
  /** Pagination token for getting the next page of results */
  pageToken?: string | undefined;
}

export interface GenieListSpacesResponse {
  /** List of Genie spaces */
  spaces?: GenieSpace[] | undefined;
  /** Token to get the next page of results */
  nextPageToken?: string | undefined;
}

export interface GenieMessage {
  /**
   * Message ID.
   * Legacy identifier, use message_id instead
   */
  id?: string | undefined;
  /** Genie space ID */
  spaceId?: string | undefined;
  /** Conversation ID */
  conversationId?: string | undefined;
  /** ID of the user who created the message */
  userId?: bigint | undefined;
  /** Time when the message was created, in milliseconds since the Unix epoch. */
  createdTimestamp?: bigint | undefined;
  /** Time when the message was last updated, in milliseconds since the Unix epoch. */
  lastUpdatedTimestamp?: bigint | undefined;
  status?: MessageStatus_MessageStatus | undefined;
  /** User message content */
  content?: string | undefined;
  /**
   * Genie's response to the message. Each attachment holds one part of the response, such as a
   * text answer or a SQL query.
   */
  attachments?: GenieAttachment[] | undefined;
  /**
   * The result of SQL query if the message includes a query attachment.
   * Deprecated. Use `query_result_metadata` in `GenieQueryAttachment` instead.
   */
  queryResult?: Result | undefined;
  /** Error message if Genie failed to respond to the message */
  error?: MessageError | undefined;
  /** Message ID */
  messageId?: string | undefined;
  /** User feedback for the message if provided */
  feedback?: GenieFeedback | undefined;
}

/** A comment on a Genie conversation message. */
export interface GenieMessageComment {
  /** Genie space ID */
  spaceId?: string | undefined;
  /** Conversation ID */
  conversationId?: string | undefined;
  /** Message ID */
  messageId?: string | undefined;
  /** Comment ID */
  messageCommentId?: string | undefined;
  /** ID of the user who created the comment */
  userId?: bigint | undefined;
  /** Comment text content */
  content?: string | undefined;
  /** Timestamp when the comment was created */
  createdTimestamp?: bigint | undefined;
}

export interface GenieQueryAttachment {
  /** Name of the query */
  title?: string | undefined;
  /** AI generated SQL query */
  query?: string | undefined;
  /** Description of the query */
  description?: string | undefined;
  /** Time when the user updated the query last */
  lastUpdatedTimestamp?: bigint | undefined;
  /** The parameters of the SQL query, when the query is parameterized. */
  parameters?: QueryAttachmentParameter[] | undefined;
  id?: string | undefined;
  /** Statement Execution API statement id. Use [Get status, manifest, and result first chunk](:method:statementexecution/getstatement) to get the full result data. */
  statementId?: string | undefined;
  /** Metadata associated with the query result. */
  queryResultMetadata?: GenieResultMetadata | undefined;
  /** Insights into how Genie came to generate the SQL. */
  thoughts?: Thought[] | undefined;
}

export interface GenieResultMetadata {
  /** The number of rows in the result set. */
  rowCount?: bigint | undefined;
  /** Indicates whether the result set is truncated. */
  isTruncated?: boolean | undefined;
}

export interface GenieSendMessageFeedbackRequest {
  /** The ID associated with the Genie space where the message is located. */
  spaceId?: string | undefined;
  /** The ID associated with the conversation. */
  conversationId?: string | undefined;
  /** The ID associated with the message to provide feedback for. */
  messageId?: string | undefined;
  /** The rating (POSITIVE, NEGATIVE, or NONE). */
  rating?: GenieFeedbackRating | undefined;
  /** Optional text feedback that will be stored as a comment. */
  comment?: string | undefined;
}

/**
 * A Genie space that business users query in natural language. Its configuration (data sources,
 * instructions, sample questions and benchmarks) travels as a JSON string in `serialized_space`;
 * the other fields are metadata about the space.
 */
export interface GenieSpace {
  /** Genie space ID */
  spaceId?: string | undefined;
  /** Title of the Genie Space */
  title?: string | undefined;
  /** Description of the Genie Space */
  description?: string | undefined;
  /** ID of the SQL warehouse that runs the queries Genie generates for this space. */
  warehouseId?: string | undefined;
  /** Path of the workspace folder that contains the space. */
  parentPath?: string | undefined;
  /**
   * Configuration of the space (data sources, instructions, sample questions and benchmarks) as a JSON string.
   * [Get Genie Space](:method:genie/getspace) returns it only when `include_serialized_space` is true, and
   * List Genie spaces never returns it. For the JSON format and its validation rules, see
   * https://docs.databricks.com/aws/en/genie-agents/conversation-api.
   */
  serializedSpace?: string | undefined;
  /**
   * ETag for this space. Pass this value back in the update request to prevent overwriting
   * concurrent changes.
   */
  etag?: string | undefined;
  /** Time when the Genie space was created. */
  createTime?: Temporal.Instant | undefined;
  /** Time when the Genie space was last modified, matching the value shown in the Genie Agent UI. */
  updateTime?: Temporal.Instant | undefined;
}

export interface GenieStartConversationRequest {
  /** The ID associated with the Genie space where you want to start a conversation. */
  spaceId?: string | undefined;
  /** The text of the message that starts the conversation. */
  content?: string | undefined;
  /** Enable visualization generation. */
  enableVisualization?: boolean | undefined;
}

export interface GenieStartConversationResponse {
  /** Message ID */
  messageId?: string | undefined;
  /** The first message of the conversation, in its initial state. */
  message?: GenieMessage | undefined;
  /** Conversation ID */
  conversationId?: string | undefined;
  /** The newly created conversation. */
  conversation?: GenieConversation | undefined;
}

/** Follow-up questions suggested by Genie */
export interface GenieSuggestedQuestionsAttachment {
  /** The suggested follow-up questions */
  questions?: string[] | undefined;
}

export interface GenieTrashSpaceRequest {
  /** The ID associated with the Genie space to be sent to the trash. */
  spaceId?: string | undefined;
}

export interface GenieUpdateSpaceRequest {
  /** Genie space ID */
  spaceId?: string | undefined;
  /**
   * New configuration of the space as a JSON string. It replaces the whole configuration; when omitted,
   * the current configuration is kept. Start from the value that [Get Genie Space](:method:genie/getspace)
   * returns when `include_serialized_space` is true. For the JSON format and its validation rules, see
   * https://docs.databricks.com/aws/en/genie-agents/conversation-api.
   */
  serializedSpace?: string | undefined;
  /** New display name for the space. Cannot be empty or contain a slash. */
  title?: string | undefined;
  /** New description for the space, up to 16384 bytes. */
  description?: string | undefined;
  /** ID of the SQL warehouse that runs the queries Genie generates for the space. */
  warehouseId?: string | undefined;
  /**
   * ETag returned by a previous GET or UPDATE. When set, the update will fail if the space
   * has been modified since. Omit to apply the update unconditionally.
   */
  etag?: string | undefined;
  /** Parent workspace folder path to move this Genie space under. */
  parentPath?: string | undefined;
}

/**
 * Visualization generated by Genie for a query result. Use the attachment ID
 * with the download visualization API to retrieve the rendered image.
 */
export interface GenieVizAttachment {
  /** Name of the visualization */
  title?: string | undefined;
  /** The ID of the query attachment the visualization was generated from */
  queryAttachmentId?: string | undefined;
}

export interface MessageError {
  /** A human-readable description of the error. */
  error?: string | undefined;
  /** The category of the error. */
  type?: MessageError_Type | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface MessageStatus {}

/**
 * A positional argument passed to a row filter or column mask function.
 * Distinguishes between column references and literals.
 */
export interface PolicyFunctionArgument {
  arg?:
    | {
        $case: 'column';
        /** A column reference. */
        column: string;
      }
    | {
        $case: 'constant';
        /** A constant literal. */
        constant: string;
      }
    | undefined;
}

export interface QueryAttachmentParameter {
  /** The name of the parameter as referenced in the SQL query. */
  keyword?: string | undefined;
  /** The value bound to the parameter. */
  value?: string | undefined;
  /** The SQL type of the parameter value. */
  sqlType?: string | undefined;
}

export interface Result {
  /** Statement Execution API statement id. Use [Get status, manifest, and result first chunk](:method:statementexecution/getstatement) to get the full result data. */
  statementId?: string | undefined;
  /** Row count of the result */
  rowCount?: bigint | undefined;
  /** If result is truncated */
  isTruncated?: boolean | undefined;
  /** JWT corresponding to the statement contained in this result */
  statementIdSignature?: string | undefined;
}

/**
 * Contains the result data of a single chunk when using `INLINE` disposition. When using
 * `EXTERNAL_LINKS` disposition, the array `external_links` is used instead to provide
 * short-lived cloud-storage URLs to the result data
 * in cloud storage. Exactly one of these alternatives is used. Calls to `getResultData` return
 * the link for the requested chunk; `executeStatement` and `getStatementResult` responses can
 * contain links for multiple chunks.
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
   * more chunks. The next chunk can be fetched with a
   * :method:statementexecution/getStatementResultChunkN request.
   */
  nextChunkIndex?: number | undefined;
  /**
   * When fetching, provides a link to fetch the _next_ chunk. If absent, indicates there are no more
   * chunks. This link is an absolute `path` to be joined with your `$DATABRICKS_HOST`, and should be
   * treated as an opaque link. This is an alternative to using `next_chunk_index`.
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
  chunks?: ChunkInfo[] | undefined;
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

export interface Schema {
  /** The number of columns in the result set. */
  columnCount?: number | undefined;
  /** The column descriptions, in result set order. */
  columns?: ColumnInfo[] | undefined;
}

/**
 * Statement Execution works with all SQL warehouse types, including Lakehouse//RT. Statement Execution
 * (Lakehouse//RT) is optimized for Lakehouse//RT warehouses, with lower latency and higher concurrency, and
 * takes `warehouse_id` as a path parameter.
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
  /**
   * Contains the result data of a single chunk when using `INLINE` disposition. When using
   * `EXTERNAL_LINKS` disposition, the array `external_links` is used instead to provide
   * short-lived cloud-storage URLs to the result data
   * in cloud storage. Exactly one of these alternatives is used. Calls to `getResultData` return
   * the link for the requested chunk; `executeStatement` and `getStatementResult` responses can
   * contain links for multiple chunks.
   */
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
  /** The error that caused the statement to fail. Only populated when `state` is `FAILED`. */
  error?: DatabricksServiceExceptionProto | undefined;
  /**
   * SQLSTATE error code returned when the statement execution fails.
   * Only populated when the statement status is `FAILED`.
   */
  sqlState?: string | undefined;
}

/**
 * A text response on a conversation message: the answer, the final summary, or a
 * clarifying follow-up question, along with optional phase and verification metadata.
 */
export interface TextAttachment {
  /** AI generated message */
  content?: string | undefined;
  id?: string | undefined;
  /**
   * Purpose of this text attachment. A completed message may contain more than
   * one text attachment (for example a clarifying follow-up question alongside
   * the final answer); use this field to tell them apart. `TEXT_ATTACHMENT_PURPOSE_ANSWER`
   * marks the final answer/summary and `FOLLOW_UP_QUESTION` marks a clarifying question.
   * Agent-mode messages return the answer as their only text attachment.
   */
  purpose?: TextAttachmentPurpose | undefined;
}

/** A single thought in the AI's reasoning process for a query. */
export interface Thought {
  /**
   * The category of this thought.
   * The possible values are:
   * * `THOUGHT_TYPE_DESCRIPTION`: A high-level description of how the question was interpreted.
   * * `THOUGHT_TYPE_UNDERSTANDING`: How ambiguous parts of the question were resolved.
   * * `THOUGHT_TYPE_DATA_SOURCING`: Which tables or datasets were identified as relevant.
   * * `THOUGHT_TYPE_INSTRUCTIONS`: Which author-defined instructions were referenced.
   * * `THOUGHT_TYPE_STEPS`: The logical steps taken to compute the answer.
   */
  thoughtType?: ThoughtType | undefined;
  /** The md formatted content for this thought. */
  content?: string | undefined;
}

export const unmarshalChunkInfoSchema: z.ZodType<ChunkInfo> = z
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
    chunkIndex: d.chunk_index,
    rowOffset: d.row_offset,
    rowCount: d.row_count,
    byteCount: d.byte_count,
    nextChunkIndex: d.next_chunk_index,
    nextChunkInternalLink: d.next_chunk_internal_link,
  }));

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
    type_json: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    nullable: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    partition_index: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    mask: z
      .lazy(() => unmarshalColumnMaskSchema)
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
    typeJson: d.type_json,
    comment: d.comment,
    nullable: d.nullable,
    partitionIndex: d.partition_index,
    mask: d.mask,
  }));

export const unmarshalColumnMaskSchema: z.ZodType<ColumnMask> = z
  .object({
    function_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    using_column_names: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    using_arguments: z
      .array(z.lazy(() => unmarshalPolicyFunctionArgumentSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    functionName: d.function_name,
    usingColumnNames: d.using_column_names,
    usingArguments: d.using_arguments,
  }));

export const unmarshalDatabricksServiceExceptionProtoSchema: z.ZodType<DatabricksServiceExceptionProto> =
  z
    .object({
      error_code: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      stack_trace: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      errorCode: d.error_code,
      message: d.message,
      stackTrace: d.stack_trace,
    }));

export const unmarshalDownloadMessageAttachmentVisualizationRequestSchema: z.ZodType<DownloadMessageAttachmentVisualizationRequest> =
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

export const unmarshalGenieAttachmentSchema: z.ZodType<GenieAttachment> = z
  .object({
    text: z
      .lazy(() => unmarshalTextAttachmentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    query: z
      .lazy(() => unmarshalGenieQueryAttachmentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    suggested_questions: z
      .lazy(() => unmarshalGenieSuggestedQuestionsAttachmentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    viz: z
      .lazy(() => unmarshalGenieVizAttachmentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    attachment_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.text, d.query, d.suggested_questions, d.viz].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'GenieAttachment.Attachment: multiple oneof members set'}
  )
  .transform(d => ({
    attachment:
      d.text !== undefined
        ? {$case: 'text' as const, text: d.text}
        : d.query !== undefined
          ? {$case: 'query' as const, query: d.query}
          : d.suggested_questions !== undefined
            ? {
                $case: 'suggestedQuestions' as const,
                suggestedQuestions: d.suggested_questions,
              }
            : d.viz !== undefined
              ? {$case: 'viz' as const, viz: d.viz}
              : undefined,
    attachmentId: d.attachment_id,
  }));

export const unmarshalGenieCancelResponseRequestSchema: z.ZodType<GenieCancelResponseRequest> =
  z
    .object({
      agent_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      response_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      agentId: d.agent_id,
      conversationId: d.conversation_id,
      responseId: d.response_id,
    }));

export const unmarshalGenieConversationSchema: z.ZodType<GenieConversation> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    space_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    user_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    last_updated_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    title: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    conversation_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    spaceId: d.space_id,
    userId: d.user_id,
    createdTimestamp: d.created_timestamp,
    lastUpdatedTimestamp: d.last_updated_timestamp,
    title: d.title,
    conversationId: d.conversation_id,
  }));

export const unmarshalGenieConversationSummarySchema: z.ZodType<GenieConversationSummary> =
  z
    .object({
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      title: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_timestamp: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      agent_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      conversationId: d.conversation_id,
      title: d.title,
      createdTimestamp: d.created_timestamp,
      agentType: d.agent_type,
    }));

export const unmarshalGenieCreateConversationMessageRequestSchema: z.ZodType<GenieCreateConversationMessageRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      content: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enable_visualization: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      content: d.content,
      enableVisualization: d.enable_visualization,
    }));

export const unmarshalGenieCreateEvalRunRequestSchema: z.ZodType<GenieCreateEvalRunRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      benchmark_question_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      benchmarkQuestionIds: d.benchmark_question_ids,
    }));

export const unmarshalGenieCreateMessageCommentRequestSchema: z.ZodType<GenieCreateMessageCommentRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      content: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      messageId: d.message_id,
      content: d.content,
    }));

export const unmarshalGenieCreateSpaceRequestSchema: z.ZodType<GenieCreateSpaceRequest> =
  z
    .object({
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parent_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      serialized_space: z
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
    })
    .transform(d => ({
      warehouseId: d.warehouse_id,
      parentPath: d.parent_path,
      serializedSpace: d.serialized_space,
      title: d.title,
      description: d.description,
    }));

export const unmarshalGenieDeleteConversationMessageRequestSchema: z.ZodType<GenieDeleteConversationMessageRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      messageId: d.message_id,
    }));

export const unmarshalGenieDeleteConversationRequestSchema: z.ZodType<GenieDeleteConversationRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      conversationId: d.conversation_id,
    }));

export const unmarshalGenieEvalResponseSchema: z.ZodType<GenieEvalResponse> = z
  .object({
    response: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    sql_execution_result: z
      .lazy(() => unmarshalStatementResponseSchema)
      .nullish()
      .transform(v => v ?? undefined),
    response_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    response: d.response,
    sqlExecutionResult: d.sql_execution_result,
    responseType: d.response_type,
  }));

export const unmarshalGenieEvalResultSchema: z.ZodType<GenieEvalResult> = z
  .object({
    result_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    space_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    benchmark_question_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    question: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    benchmark_answer: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_by_user: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    resultId: d.result_id,
    spaceId: d.space_id,
    benchmarkQuestionId: d.benchmark_question_id,
    status: d.status,
    question: d.question,
    benchmarkAnswer: d.benchmark_answer,
    createdByUser: d.created_by_user,
  }));

export const unmarshalGenieEvalResultDetailsSchema: z.ZodType<GenieEvalResultDetails> =
  z
    .object({
      result_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      benchmark_question_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      eval_run_status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      assessment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      manual_assessment: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      assessment_reasons: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      actual_response: z
        .array(z.lazy(() => unmarshalGenieEvalResponseSchema))
        .nullish()
        .transform(v => v ?? undefined),
      expected_response: z
        .array(z.lazy(() => unmarshalGenieEvalResponseSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      resultId: d.result_id,
      spaceId: d.space_id,
      benchmarkQuestionId: d.benchmark_question_id,
      evalRunStatus: d.eval_run_status,
      assessment: d.assessment,
      manualAssessment: d.manual_assessment,
      assessmentReasons: d.assessment_reasons,
      actualResponse: d.actual_response,
      expectedResponse: d.expected_response,
    }));

export const unmarshalGenieEvalRunResponseSchema: z.ZodType<GenieEvalRunResponse> =
  z
    .object({
      eval_run_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      eval_run_status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      run_by_user: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      created_timestamp: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      num_questions: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      num_correct: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      num_needs_review: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      num_done: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      last_updated_timestamp: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      evalRunId: d.eval_run_id,
      evalRunStatus: d.eval_run_status,
      runByUser: d.run_by_user,
      createdTimestamp: d.created_timestamp,
      numQuestions: d.num_questions,
      numCorrect: d.num_correct,
      numNeedsReview: d.num_needs_review,
      numDone: d.num_done,
      lastUpdatedTimestamp: d.last_updated_timestamp,
    }));

export const unmarshalGenieExecuteMessageAttachmentQueryRequestSchema: z.ZodType<GenieExecuteMessageAttachmentQueryRequest> =
  z
    .object({
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      attachment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      messageId: d.message_id,
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      attachmentId: d.attachment_id,
    }));

export const unmarshalGenieExecuteMessageQueryRequestSchema: z.ZodType<GenieExecuteMessageQueryRequest> =
  z
    .object({
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      messageId: d.message_id,
      spaceId: d.space_id,
      conversationId: d.conversation_id,
    }));

export const unmarshalGenieFeedbackSchema: z.ZodType<GenieFeedback> = z
  .object({
    rating: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    rating: d.rating,
    comment: d.comment,
  }));

export const unmarshalGenieGenerateDownloadFullQueryResultRequestSchema: z.ZodType<GenieGenerateDownloadFullQueryResultRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      attachment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      messageId: d.message_id,
      attachmentId: d.attachment_id,
    }));

export const unmarshalGenieGenerateDownloadFullQueryResultResponseSchema: z.ZodType<GenieGenerateDownloadFullQueryResultResponse> =
  z
    .object({
      download_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      download_id_signature: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      downloadId: d.download_id,
      downloadIdSignature: d.download_id_signature,
    }));

export const unmarshalGenieGetConversationMessageRequestSchema: z.ZodType<GenieGetConversationMessageRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      messageId: d.message_id,
    }));

export const unmarshalGenieGetDownloadFullQueryResultRequestSchema: z.ZodType<GenieGetDownloadFullQueryResultRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      attachment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      download_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      download_id_signature: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      messageId: d.message_id,
      attachmentId: d.attachment_id,
      downloadId: d.download_id,
      downloadIdSignature: d.download_id_signature,
    }));

export const unmarshalGenieGetDownloadFullQueryResultResponseSchema: z.ZodType<GenieGetDownloadFullQueryResultResponse> =
  z
    .object({
      statement_response: z
        .lazy(() => unmarshalStatementResponseSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      statementResponse: d.statement_response,
    }));

export const unmarshalGenieGetEvalResultDetailsRequestSchema: z.ZodType<GenieGetEvalResultDetailsRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      eval_run_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      result_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      evalRunId: d.eval_run_id,
      resultId: d.result_id,
    }));

export const unmarshalGenieGetEvalRunRequestSchema: z.ZodType<GenieGetEvalRunRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      eval_run_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      evalRunId: d.eval_run_id,
    }));

export const unmarshalGenieGetMessageAttachmentQueryResultRequestSchema: z.ZodType<GenieGetMessageAttachmentQueryResultRequest> =
  z
    .object({
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      attachment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      messageId: d.message_id,
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      attachmentId: d.attachment_id,
    }));

export const unmarshalGenieGetMessageQueryResultRequestSchema: z.ZodType<GenieGetMessageQueryResultRequest> =
  z
    .object({
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      messageId: d.message_id,
      spaceId: d.space_id,
      conversationId: d.conversation_id,
    }));

export const unmarshalGenieGetMessageQueryResultResponseSchema: z.ZodType<GenieGetMessageQueryResultResponse> =
  z
    .object({
      statement_response: z
        .lazy(() => unmarshalStatementResponseSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      statementResponse: d.statement_response,
    }));

export const unmarshalGenieGetQueryResultByAttachmentRequestSchema: z.ZodType<GenieGetQueryResultByAttachmentRequest> =
  z
    .object({
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      attachment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      messageId: d.message_id,
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      attachmentId: d.attachment_id,
    }));

export const unmarshalGenieGetSpaceRequestSchema: z.ZodType<GenieGetSpaceRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_serialized_space: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      includeSerializedSpace: d.include_serialized_space,
    }));

export const unmarshalGenieListConversationCommentsRequestSchema: z.ZodType<GenieListConversationCommentsRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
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
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalGenieListConversationCommentsResponseSchema: z.ZodType<GenieListConversationCommentsResponse> =
  z
    .object({
      comments: z
        .array(z.lazy(() => unmarshalGenieMessageCommentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      comments: d.comments,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGenieListConversationMessagesRequestSchema: z.ZodType<GenieListConversationMessagesRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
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
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalGenieListConversationMessagesResponseSchema: z.ZodType<GenieListConversationMessagesResponse> =
  z
    .object({
      messages: z
        .array(z.lazy(() => unmarshalGenieMessageSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      messages: d.messages,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGenieListConversationsRequestSchema: z.ZodType<GenieListConversationsRequest> =
  z
    .object({
      space_id: z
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
      include_all: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
      includeAll: d.include_all,
    }));

export const unmarshalGenieListConversationsResponseSchema: z.ZodType<GenieListConversationsResponse> =
  z
    .object({
      conversations: z
        .array(z.lazy(() => unmarshalGenieConversationSummarySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      conversations: d.conversations,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGenieListEvalResultsRequestSchema: z.ZodType<GenieListEvalResultsRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      eval_run_id: z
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
      spaceId: d.space_id,
      evalRunId: d.eval_run_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalGenieListEvalResultsResponseSchema: z.ZodType<GenieListEvalResultsResponse> =
  z
    .object({
      eval_results: z
        .array(z.lazy(() => unmarshalGenieEvalResultSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      evalResults: d.eval_results,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGenieListEvalRunsRequestSchema: z.ZodType<GenieListEvalRunsRequest> =
  z
    .object({
      space_id: z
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
      spaceId: d.space_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalGenieListEvalRunsResponseSchema: z.ZodType<GenieListEvalRunsResponse> =
  z
    .object({
      eval_runs: z
        .array(z.lazy(() => unmarshalGenieEvalRunResponseSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      evalRuns: d.eval_runs,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGenieListMessageCommentsRequestSchema: z.ZodType<GenieListMessageCommentsRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message_id: z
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
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      messageId: d.message_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalGenieListMessageCommentsResponseSchema: z.ZodType<GenieListMessageCommentsResponse> =
  z
    .object({
      comments: z
        .array(z.lazy(() => unmarshalGenieMessageCommentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      comments: d.comments,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGenieListSpacesRequestSchema: z.ZodType<GenieListSpacesRequest> =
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

export const unmarshalGenieListSpacesResponseSchema: z.ZodType<GenieListSpacesResponse> =
  z
    .object({
      spaces: z
        .array(z.lazy(() => unmarshalGenieSpaceSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaces: d.spaces,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGenieMessageSchema: z.ZodType<GenieMessage> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    space_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    conversation_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    user_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    last_updated_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    content: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    attachments: z
      .array(z.lazy(() => unmarshalGenieAttachmentSchema))
      .nullish()
      .transform(v => v ?? undefined),
    query_result: z
      .lazy(() => unmarshalResultSchema)
      .nullish()
      .transform(v => v ?? undefined),
    error: z
      .lazy(() => unmarshalMessageErrorSchema)
      .nullish()
      .transform(v => v ?? undefined),
    message_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    feedback: z
      .lazy(() => unmarshalGenieFeedbackSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    spaceId: d.space_id,
    conversationId: d.conversation_id,
    userId: d.user_id,
    createdTimestamp: d.created_timestamp,
    lastUpdatedTimestamp: d.last_updated_timestamp,
    status: d.status,
    content: d.content,
    attachments: d.attachments,
    queryResult: d.query_result,
    error: d.error,
    messageId: d.message_id,
    feedback: d.feedback,
  }));

export const unmarshalGenieMessageCommentSchema: z.ZodType<GenieMessageComment> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message_comment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      user_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      content: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_timestamp: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      messageId: d.message_id,
      messageCommentId: d.message_comment_id,
      userId: d.user_id,
      content: d.content,
      createdTimestamp: d.created_timestamp,
    }));

export const unmarshalGenieQueryAttachmentSchema: z.ZodType<GenieQueryAttachment> =
  z
    .object({
      title: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      last_updated_timestamp: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      parameters: z
        .array(z.lazy(() => unmarshalQueryAttachmentParameterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      statement_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query_result_metadata: z
        .lazy(() => unmarshalGenieResultMetadataSchema)
        .nullish()
        .transform(v => v ?? undefined),
      thoughts: z
        .array(z.lazy(() => unmarshalThoughtSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      title: d.title,
      query: d.query,
      description: d.description,
      lastUpdatedTimestamp: d.last_updated_timestamp,
      parameters: d.parameters,
      id: d.id,
      statementId: d.statement_id,
      queryResultMetadata: d.query_result_metadata,
      thoughts: d.thoughts,
    }));

export const unmarshalGenieResultMetadataSchema: z.ZodType<GenieResultMetadata> =
  z
    .object({
      row_count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      is_truncated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      rowCount: d.row_count,
      isTruncated: d.is_truncated,
    }));

export const unmarshalGenieSendMessageFeedbackRequestSchema: z.ZodType<GenieSendMessageFeedbackRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      rating: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      conversationId: d.conversation_id,
      messageId: d.message_id,
      rating: d.rating,
      comment: d.comment,
    }));

export const unmarshalGenieSpaceSchema: z.ZodType<GenieSpace> = z
  .object({
    space_id: z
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
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    serialized_space: z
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
  })
  .transform(d => ({
    spaceId: d.space_id,
    title: d.title,
    description: d.description,
    warehouseId: d.warehouse_id,
    parentPath: d.parent_path,
    serializedSpace: d.serialized_space,
    etag: d.etag,
    createTime: d.create_time,
    updateTime: d.update_time,
  }));

export const unmarshalGenieStartConversationRequestSchema: z.ZodType<GenieStartConversationRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      content: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enable_visualization: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      content: d.content,
      enableVisualization: d.enable_visualization,
    }));

export const unmarshalGenieStartConversationResponseSchema: z.ZodType<GenieStartConversationResponse> =
  z
    .object({
      message_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message: z
        .lazy(() => unmarshalGenieMessageSchema)
        .nullish()
        .transform(v => v ?? undefined),
      conversation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      conversation: z
        .lazy(() => unmarshalGenieConversationSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      messageId: d.message_id,
      message: d.message,
      conversationId: d.conversation_id,
      conversation: d.conversation,
    }));

export const unmarshalGenieSuggestedQuestionsAttachmentSchema: z.ZodType<GenieSuggestedQuestionsAttachment> =
  z
    .object({
      questions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      questions: d.questions,
    }));

export const unmarshalGenieTrashSpaceRequestSchema: z.ZodType<GenieTrashSpaceRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
    }));

export const unmarshalGenieUpdateSpaceRequestSchema: z.ZodType<GenieUpdateSpaceRequest> =
  z
    .object({
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      serialized_space: z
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
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parent_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      spaceId: d.space_id,
      serializedSpace: d.serialized_space,
      title: d.title,
      description: d.description,
      warehouseId: d.warehouse_id,
      etag: d.etag,
      parentPath: d.parent_path,
    }));

export const unmarshalGenieVizAttachmentSchema: z.ZodType<GenieVizAttachment> =
  z
    .object({
      title: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query_attachment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      title: d.title,
      queryAttachmentId: d.query_attachment_id,
    }));

export const unmarshalMessageErrorSchema: z.ZodType<MessageError> = z
  .object({
    error: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    error: d.error,
    type: d.type,
  }));

export const unmarshalMessageStatusSchema: z.ZodType<MessageStatus> = z.object(
  {}
);

export const unmarshalPolicyFunctionArgumentSchema: z.ZodType<PolicyFunctionArgument> =
  z
    .object({
      column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      constant: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d => [d.column, d.constant].filter(v => v !== undefined).length <= 1,
      {message: 'PolicyFunctionArgument.Arg: multiple oneof members set'}
    )
    .transform(d => ({
      arg:
        d.column !== undefined
          ? {$case: 'column' as const, column: d.column}
          : d.constant !== undefined
            ? {$case: 'constant' as const, constant: d.constant}
            : undefined,
    }));

export const unmarshalQueryAttachmentParameterSchema: z.ZodType<QueryAttachmentParameter> =
  z
    .object({
      keyword: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sql_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      keyword: d.keyword,
      value: d.value,
      sqlType: d.sql_type,
    }));

export const unmarshalResultSchema: z.ZodType<Result> = z
  .object({
    statement_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    row_count: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    is_truncated: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    statement_id_signature: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    statementId: d.statement_id,
    rowCount: d.row_count,
    isTruncated: d.is_truncated,
    statementIdSignature: d.statement_id_signature,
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
      .array(z.lazy(() => unmarshalChunkInfoSchema))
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
      .lazy(() => unmarshalDatabricksServiceExceptionProtoSchema)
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

export const unmarshalTextAttachmentSchema: z.ZodType<TextAttachment> = z
  .object({
    content: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    purpose: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    content: d.content,
    id: d.id,
    purpose: d.purpose,
  }));

export const unmarshalThoughtSchema: z.ZodType<Thought> = z
  .object({
    thought_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    content: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    thoughtType: d.thought_type,
    content: d.content,
  }));

export const marshalChunkInfoSchema: z.ZodType = z
  .object({
    chunkIndex: z.number().int().optional(),
    rowOffset: z.bigint().optional(),
    rowCount: z.bigint().optional(),
    byteCount: z.bigint().optional(),
    nextChunkIndex: z.number().int().optional(),
    nextChunkInternalLink: z.string().optional(),
  })
  .transform(d => ({
    chunk_index: d.chunkIndex,
    row_offset: d.rowOffset,
    row_count: d.rowCount,
    byte_count: d.byteCount,
    next_chunk_index: d.nextChunkIndex,
    next_chunk_internal_link: d.nextChunkInternalLink,
  }));

export const marshalColumnInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    typeText: z.string().optional(),
    typeName: z.string().optional(),
    position: z.number().int().optional(),
    typePrecision: z.number().int().optional(),
    typeScale: z.number().int().optional(),
    typeIntervalType: z.string().optional(),
    typeJson: z.string().optional(),
    comment: z.string().optional(),
    nullable: z.boolean().optional(),
    partitionIndex: z.number().int().optional(),
    mask: z.lazy(() => marshalColumnMaskSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    type_text: d.typeText,
    type_name: d.typeName,
    position: d.position,
    type_precision: d.typePrecision,
    type_scale: d.typeScale,
    type_interval_type: d.typeIntervalType,
    type_json: d.typeJson,
    comment: d.comment,
    nullable: d.nullable,
    partition_index: d.partitionIndex,
    mask: d.mask,
  }));

export const marshalColumnMaskSchema: z.ZodType = z
  .object({
    functionName: z.string().optional(),
    usingColumnNames: z.array(z.string()).optional(),
    usingArguments: z
      .array(z.lazy(() => marshalPolicyFunctionArgumentSchema))
      .optional(),
  })
  .transform(d => ({
    function_name: d.functionName,
    using_column_names: d.usingColumnNames,
    using_arguments: d.usingArguments,
  }));

export const marshalDatabricksServiceExceptionProtoSchema: z.ZodType = z
  .object({
    errorCode: z.string().optional(),
    message: z.string().optional(),
    stackTrace: z.string().optional(),
  })
  .transform(d => ({
    error_code: d.errorCode,
    message: d.message,
    stack_trace: d.stackTrace,
  }));

export const marshalDownloadMessageAttachmentVisualizationRequestSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
    })
    .transform(d => ({
      name: d.name,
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

export const marshalGenieAttachmentSchema: z.ZodType = z
  .object({
    attachment: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('text'),
          text: z.lazy(() => marshalTextAttachmentSchema),
        }),
        z.object({
          $case: z.literal('query'),
          query: z.lazy(() => marshalGenieQueryAttachmentSchema),
        }),
        z.object({
          $case: z.literal('suggestedQuestions'),
          suggestedQuestions: z.lazy(
            () => marshalGenieSuggestedQuestionsAttachmentSchema
          ),
        }),
        z.object({
          $case: z.literal('viz'),
          viz: z.lazy(() => marshalGenieVizAttachmentSchema),
        }),
      ])
      .optional(),
    attachmentId: z.string().optional(),
  })
  .transform(d => ({
    ...(d.attachment?.$case === 'text' && {text: d.attachment.text}),
    ...(d.attachment?.$case === 'query' && {query: d.attachment.query}),
    ...(d.attachment?.$case === 'suggestedQuestions' && {
      suggested_questions: d.attachment.suggestedQuestions,
    }),
    ...(d.attachment?.$case === 'viz' && {viz: d.attachment.viz}),
    attachment_id: d.attachmentId,
  }));

export const marshalGenieCancelResponseRequestSchema: z.ZodType = z
  .object({
    agentId: z.string().optional(),
    conversationId: z.string().optional(),
    responseId: z.string().optional(),
  })
  .transform(d => ({
    agent_id: d.agentId,
    conversation_id: d.conversationId,
    response_id: d.responseId,
  }));

export const marshalGenieConversationSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    spaceId: z.string().optional(),
    userId: z.bigint().optional(),
    createdTimestamp: z.bigint().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    title: z.string().optional(),
    conversationId: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    space_id: d.spaceId,
    user_id: d.userId,
    created_timestamp: d.createdTimestamp,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    title: d.title,
    conversation_id: d.conversationId,
  }));

export const marshalGenieConversationSummarySchema: z.ZodType = z
  .object({
    conversationId: z.string().optional(),
    title: z.string().optional(),
    createdTimestamp: z.bigint().optional(),
    agentType: z.string().optional(),
  })
  .transform(d => ({
    conversation_id: d.conversationId,
    title: d.title,
    created_timestamp: d.createdTimestamp,
    agent_type: d.agentType,
  }));

export const marshalGenieCreateConversationMessageRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    content: z.string().optional(),
    enableVisualization: z.boolean().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    content: d.content,
    enable_visualization: d.enableVisualization,
  }));

export const marshalGenieCreateEvalRunRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    benchmarkQuestionIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    benchmark_question_ids: d.benchmarkQuestionIds,
  }));

export const marshalGenieCreateMessageCommentRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    messageId: z.string().optional(),
    content: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    message_id: d.messageId,
    content: d.content,
  }));

export const marshalGenieCreateSpaceRequestSchema: z.ZodType = z
  .object({
    warehouseId: z.string().optional(),
    parentPath: z.string().optional(),
    serializedSpace: z.string().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    warehouse_id: d.warehouseId,
    parent_path: d.parentPath,
    serialized_space: d.serializedSpace,
    title: d.title,
    description: d.description,
  }));

export const marshalGenieDeleteConversationMessageRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    messageId: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    message_id: d.messageId,
  }));

export const marshalGenieDeleteConversationRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    conversation_id: d.conversationId,
  }));

export const marshalGenieEvalResponseSchema: z.ZodType = z
  .object({
    response: z.string().optional(),
    sqlExecutionResult: z.lazy(() => marshalStatementResponseSchema).optional(),
    responseType: z.string().optional(),
  })
  .transform(d => ({
    response: d.response,
    sql_execution_result: d.sqlExecutionResult,
    response_type: d.responseType,
  }));

export const marshalGenieEvalResultSchema: z.ZodType = z
  .object({
    resultId: z.string().optional(),
    spaceId: z.string().optional(),
    benchmarkQuestionId: z.string().optional(),
    status: z.string().optional(),
    question: z.string().optional(),
    benchmarkAnswer: z.string().optional(),
    createdByUser: z.bigint().optional(),
  })
  .transform(d => ({
    result_id: d.resultId,
    space_id: d.spaceId,
    benchmark_question_id: d.benchmarkQuestionId,
    status: d.status,
    question: d.question,
    benchmark_answer: d.benchmarkAnswer,
    created_by_user: d.createdByUser,
  }));

export const marshalGenieEvalResultDetailsSchema: z.ZodType = z
  .object({
    resultId: z.string().optional(),
    spaceId: z.string().optional(),
    benchmarkQuestionId: z.string().optional(),
    evalRunStatus: z.string().optional(),
    assessment: z.string().optional(),
    manualAssessment: z.boolean().optional(),
    assessmentReasons: z.array(z.string()).optional(),
    actualResponse: z
      .array(z.lazy(() => marshalGenieEvalResponseSchema))
      .optional(),
    expectedResponse: z
      .array(z.lazy(() => marshalGenieEvalResponseSchema))
      .optional(),
  })
  .transform(d => ({
    result_id: d.resultId,
    space_id: d.spaceId,
    benchmark_question_id: d.benchmarkQuestionId,
    eval_run_status: d.evalRunStatus,
    assessment: d.assessment,
    manual_assessment: d.manualAssessment,
    assessment_reasons: d.assessmentReasons,
    actual_response: d.actualResponse,
    expected_response: d.expectedResponse,
  }));

export const marshalGenieEvalRunResponseSchema: z.ZodType = z
  .object({
    evalRunId: z.string().optional(),
    evalRunStatus: z.string().optional(),
    runByUser: z.bigint().optional(),
    createdTimestamp: z.bigint().optional(),
    numQuestions: z.bigint().optional(),
    numCorrect: z.bigint().optional(),
    numNeedsReview: z.bigint().optional(),
    numDone: z.bigint().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
  })
  .transform(d => ({
    eval_run_id: d.evalRunId,
    eval_run_status: d.evalRunStatus,
    run_by_user: d.runByUser,
    created_timestamp: d.createdTimestamp,
    num_questions: d.numQuestions,
    num_correct: d.numCorrect,
    num_needs_review: d.numNeedsReview,
    num_done: d.numDone,
    last_updated_timestamp: d.lastUpdatedTimestamp,
  }));

export const marshalGenieExecuteMessageAttachmentQueryRequestSchema: z.ZodType =
  z
    .object({
      messageId: z.string().optional(),
      spaceId: z.string().optional(),
      conversationId: z.string().optional(),
      attachmentId: z.string().optional(),
    })
    .transform(d => ({
      message_id: d.messageId,
      space_id: d.spaceId,
      conversation_id: d.conversationId,
      attachment_id: d.attachmentId,
    }));

export const marshalGenieExecuteMessageQueryRequestSchema: z.ZodType = z
  .object({
    messageId: z.string().optional(),
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
  })
  .transform(d => ({
    message_id: d.messageId,
    space_id: d.spaceId,
    conversation_id: d.conversationId,
  }));

export const marshalGenieFeedbackSchema: z.ZodType = z
  .object({
    rating: z.string().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    rating: d.rating,
    comment: d.comment,
  }));

export const marshalGenieGenerateDownloadFullQueryResultRequestSchema: z.ZodType =
  z
    .object({
      spaceId: z.string().optional(),
      conversationId: z.string().optional(),
      messageId: z.string().optional(),
      attachmentId: z.string().optional(),
    })
    .transform(d => ({
      space_id: d.spaceId,
      conversation_id: d.conversationId,
      message_id: d.messageId,
      attachment_id: d.attachmentId,
    }));

export const marshalGenieGenerateDownloadFullQueryResultResponseSchema: z.ZodType =
  z
    .object({
      downloadId: z.string().optional(),
      downloadIdSignature: z.string().optional(),
    })
    .transform(d => ({
      download_id: d.downloadId,
      download_id_signature: d.downloadIdSignature,
    }));

export const marshalGenieGetConversationMessageRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    messageId: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    message_id: d.messageId,
  }));

export const marshalGenieGetDownloadFullQueryResultRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    messageId: z.string().optional(),
    attachmentId: z.string().optional(),
    downloadId: z.string().optional(),
    downloadIdSignature: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    message_id: d.messageId,
    attachment_id: d.attachmentId,
    download_id: d.downloadId,
    download_id_signature: d.downloadIdSignature,
  }));

export const marshalGenieGetDownloadFullQueryResultResponseSchema: z.ZodType = z
  .object({
    statementResponse: z.lazy(() => marshalStatementResponseSchema).optional(),
  })
  .transform(d => ({
    statement_response: d.statementResponse,
  }));

export const marshalGenieGetEvalResultDetailsRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    evalRunId: z.string().optional(),
    resultId: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    eval_run_id: d.evalRunId,
    result_id: d.resultId,
  }));

export const marshalGenieGetEvalRunRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    evalRunId: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    eval_run_id: d.evalRunId,
  }));

export const marshalGenieGetMessageAttachmentQueryResultRequestSchema: z.ZodType =
  z
    .object({
      messageId: z.string().optional(),
      spaceId: z.string().optional(),
      conversationId: z.string().optional(),
      attachmentId: z.string().optional(),
    })
    .transform(d => ({
      message_id: d.messageId,
      space_id: d.spaceId,
      conversation_id: d.conversationId,
      attachment_id: d.attachmentId,
    }));

export const marshalGenieGetMessageQueryResultRequestSchema: z.ZodType = z
  .object({
    messageId: z.string().optional(),
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
  })
  .transform(d => ({
    message_id: d.messageId,
    space_id: d.spaceId,
    conversation_id: d.conversationId,
  }));

export const marshalGenieGetMessageQueryResultResponseSchema: z.ZodType = z
  .object({
    statementResponse: z.lazy(() => marshalStatementResponseSchema).optional(),
  })
  .transform(d => ({
    statement_response: d.statementResponse,
  }));

export const marshalGenieGetQueryResultByAttachmentRequestSchema: z.ZodType = z
  .object({
    messageId: z.string().optional(),
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    attachmentId: z.string().optional(),
  })
  .transform(d => ({
    message_id: d.messageId,
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    attachment_id: d.attachmentId,
  }));

export const marshalGenieGetSpaceRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    includeSerializedSpace: z.boolean().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    include_serialized_space: d.includeSerializedSpace,
  }));

export const marshalGenieListConversationCommentsRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalGenieListConversationCommentsResponseSchema: z.ZodType = z
  .object({
    comments: z
      .array(z.lazy(() => marshalGenieMessageCommentSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    comments: d.comments,
    next_page_token: d.nextPageToken,
  }));

export const marshalGenieListConversationMessagesRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalGenieListConversationMessagesResponseSchema: z.ZodType = z
  .object({
    messages: z.array(z.lazy(() => marshalGenieMessageSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    messages: d.messages,
    next_page_token: d.nextPageToken,
  }));

export const marshalGenieListConversationsRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    includeAll: z.boolean().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    page_size: d.pageSize,
    page_token: d.pageToken,
    include_all: d.includeAll,
  }));

export const marshalGenieListConversationsResponseSchema: z.ZodType = z
  .object({
    conversations: z
      .array(z.lazy(() => marshalGenieConversationSummarySchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    conversations: d.conversations,
    next_page_token: d.nextPageToken,
  }));

export const marshalGenieListEvalResultsRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    evalRunId: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    eval_run_id: d.evalRunId,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalGenieListEvalResultsResponseSchema: z.ZodType = z
  .object({
    evalResults: z.array(z.lazy(() => marshalGenieEvalResultSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    eval_results: d.evalResults,
    next_page_token: d.nextPageToken,
  }));

export const marshalGenieListEvalRunsRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalGenieListEvalRunsResponseSchema: z.ZodType = z
  .object({
    evalRuns: z
      .array(z.lazy(() => marshalGenieEvalRunResponseSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    eval_runs: d.evalRuns,
    next_page_token: d.nextPageToken,
  }));

export const marshalGenieListMessageCommentsRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    messageId: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    message_id: d.messageId,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalGenieListMessageCommentsResponseSchema: z.ZodType = z
  .object({
    comments: z
      .array(z.lazy(() => marshalGenieMessageCommentSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    comments: d.comments,
    next_page_token: d.nextPageToken,
  }));

export const marshalGenieListSpacesRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalGenieListSpacesResponseSchema: z.ZodType = z
  .object({
    spaces: z.array(z.lazy(() => marshalGenieSpaceSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    spaces: d.spaces,
    next_page_token: d.nextPageToken,
  }));

export const marshalGenieMessageSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    userId: z.bigint().optional(),
    createdTimestamp: z.bigint().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    status: z.string().optional(),
    content: z.string().optional(),
    attachments: z.array(z.lazy(() => marshalGenieAttachmentSchema)).optional(),
    queryResult: z.lazy(() => marshalResultSchema).optional(),
    error: z.lazy(() => marshalMessageErrorSchema).optional(),
    messageId: z.string().optional(),
    feedback: z.lazy(() => marshalGenieFeedbackSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    user_id: d.userId,
    created_timestamp: d.createdTimestamp,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    status: d.status,
    content: d.content,
    attachments: d.attachments,
    query_result: d.queryResult,
    error: d.error,
    message_id: d.messageId,
    feedback: d.feedback,
  }));

export const marshalGenieMessageCommentSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    messageId: z.string().optional(),
    messageCommentId: z.string().optional(),
    userId: z.bigint().optional(),
    content: z.string().optional(),
    createdTimestamp: z.bigint().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    message_id: d.messageId,
    message_comment_id: d.messageCommentId,
    user_id: d.userId,
    content: d.content,
    created_timestamp: d.createdTimestamp,
  }));

export const marshalGenieQueryAttachmentSchema: z.ZodType = z
  .object({
    title: z.string().optional(),
    query: z.string().optional(),
    description: z.string().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    parameters: z
      .array(z.lazy(() => marshalQueryAttachmentParameterSchema))
      .optional(),
    id: z.string().optional(),
    statementId: z.string().optional(),
    queryResultMetadata: z
      .lazy(() => marshalGenieResultMetadataSchema)
      .optional(),
    thoughts: z.array(z.lazy(() => marshalThoughtSchema)).optional(),
  })
  .transform(d => ({
    title: d.title,
    query: d.query,
    description: d.description,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    parameters: d.parameters,
    id: d.id,
    statement_id: d.statementId,
    query_result_metadata: d.queryResultMetadata,
    thoughts: d.thoughts,
  }));

export const marshalGenieResultMetadataSchema: z.ZodType = z
  .object({
    rowCount: z.bigint().optional(),
    isTruncated: z.boolean().optional(),
  })
  .transform(d => ({
    row_count: d.rowCount,
    is_truncated: d.isTruncated,
  }));

export const marshalGenieSendMessageFeedbackRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    conversationId: z.string().optional(),
    messageId: z.string().optional(),
    rating: z.string().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    conversation_id: d.conversationId,
    message_id: d.messageId,
    rating: d.rating,
    comment: d.comment,
  }));

export const marshalGenieSpaceSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    warehouseId: z.string().optional(),
    parentPath: z.string().optional(),
    serializedSpace: z.string().optional(),
    etag: z.string().optional(),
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
    space_id: d.spaceId,
    title: d.title,
    description: d.description,
    warehouse_id: d.warehouseId,
    parent_path: d.parentPath,
    serialized_space: d.serializedSpace,
    etag: d.etag,
    create_time: d.createTime,
    update_time: d.updateTime,
  }));

export const marshalGenieStartConversationRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    content: z.string().optional(),
    enableVisualization: z.boolean().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    content: d.content,
    enable_visualization: d.enableVisualization,
  }));

export const marshalGenieStartConversationResponseSchema: z.ZodType = z
  .object({
    messageId: z.string().optional(),
    message: z.lazy(() => marshalGenieMessageSchema).optional(),
    conversationId: z.string().optional(),
    conversation: z.lazy(() => marshalGenieConversationSchema).optional(),
  })
  .transform(d => ({
    message_id: d.messageId,
    message: d.message,
    conversation_id: d.conversationId,
    conversation: d.conversation,
  }));

export const marshalGenieSuggestedQuestionsAttachmentSchema: z.ZodType = z
  .object({
    questions: z.array(z.string()).optional(),
  })
  .transform(d => ({
    questions: d.questions,
  }));

export const marshalGenieTrashSpaceRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
  }));

export const marshalGenieUpdateSpaceRequestSchema: z.ZodType = z
  .object({
    spaceId: z.string().optional(),
    serializedSpace: z.string().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    warehouseId: z.string().optional(),
    etag: z.string().optional(),
    parentPath: z.string().optional(),
  })
  .transform(d => ({
    space_id: d.spaceId,
    serialized_space: d.serializedSpace,
    title: d.title,
    description: d.description,
    warehouse_id: d.warehouseId,
    etag: d.etag,
    parent_path: d.parentPath,
  }));

export const marshalGenieVizAttachmentSchema: z.ZodType = z
  .object({
    title: z.string().optional(),
    queryAttachmentId: z.string().optional(),
  })
  .transform(d => ({
    title: d.title,
    query_attachment_id: d.queryAttachmentId,
  }));

export const marshalMessageErrorSchema: z.ZodType = z
  .object({
    error: z.string().optional(),
    type: z.string().optional(),
  })
  .transform(d => ({
    error: d.error,
    type: d.type,
  }));

export const marshalMessageStatusSchema: z.ZodType = z.object({});

export const marshalPolicyFunctionArgumentSchema: z.ZodType = z
  .object({
    arg: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('column'), column: z.string()}),
        z.object({$case: z.literal('constant'), constant: z.string()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.arg?.$case === 'column' && {column: d.arg.column}),
    ...(d.arg?.$case === 'constant' && {constant: d.arg.constant}),
  }));

export const marshalQueryAttachmentParameterSchema: z.ZodType = z
  .object({
    keyword: z.string().optional(),
    value: z.string().optional(),
    sqlType: z.string().optional(),
  })
  .transform(d => ({
    keyword: d.keyword,
    value: d.value,
    sql_type: d.sqlType,
  }));

export const marshalResultSchema: z.ZodType = z
  .object({
    statementId: z.string().optional(),
    rowCount: z.bigint().optional(),
    isTruncated: z.boolean().optional(),
    statementIdSignature: z.string().optional(),
  })
  .transform(d => ({
    statement_id: d.statementId,
    row_count: d.rowCount,
    is_truncated: d.isTruncated,
    statement_id_signature: d.statementIdSignature,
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
    chunks: z.array(z.lazy(() => marshalChunkInfoSchema)).optional(),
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
    error: z
      .lazy(() => marshalDatabricksServiceExceptionProtoSchema)
      .optional(),
    sqlState: z.string().optional(),
  })
  .transform(d => ({
    state: d.state,
    error: d.error,
    sql_state: d.sqlState,
  }));

export const marshalTextAttachmentSchema: z.ZodType = z
  .object({
    content: z.string().optional(),
    id: z.string().optional(),
    purpose: z.string().optional(),
  })
  .transform(d => ({
    content: d.content,
    id: d.id,
    purpose: d.purpose,
  }));

export const marshalThoughtSchema: z.ZodType = z
  .object({
    thoughtType: z.string().optional(),
    content: z.string().optional(),
  })
  .transform(d => ({
    thought_type: d.thoughtType,
    content: d.content,
  }));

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

/** Converts ChunkInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ChunkInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ChunkInfo): string =>
    jsonBigint.stringify(marshalChunkInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ChunkInfo =>
    unmarshalChunkInfoSchema.parse(parseJson(json)),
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

/** Converts ColumnMask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ColumnMask = {
  /** Returns the JSON of the message. */
  toJson: (message: ColumnMask): string =>
    jsonBigint.stringify(marshalColumnMaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ColumnMask =>
    unmarshalColumnMaskSchema.parse(parseJson(json)),
};

/** Converts DatabricksServiceExceptionProto messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabricksServiceExceptionProto = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabricksServiceExceptionProto): string =>
    jsonBigint.stringify(
      marshalDatabricksServiceExceptionProtoSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabricksServiceExceptionProto =>
    unmarshalDatabricksServiceExceptionProtoSchema.parse(parseJson(json)),
};

/** Converts DownloadMessageAttachmentVisualizationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DownloadMessageAttachmentVisualizationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DownloadMessageAttachmentVisualizationRequest): string =>
    jsonBigint.stringify(
      marshalDownloadMessageAttachmentVisualizationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DownloadMessageAttachmentVisualizationRequest =>
    unmarshalDownloadMessageAttachmentVisualizationRequestSchema.parse(
      parseJson(json)
    ),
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

/** Converts GenieAttachment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAttachment = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAttachment): string =>
    jsonBigint.stringify(marshalGenieAttachmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAttachment =>
    unmarshalGenieAttachmentSchema.parse(parseJson(json)),
};

/** Converts GenieCancelResponseRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieCancelResponseRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieCancelResponseRequest): string =>
    jsonBigint.stringify(
      marshalGenieCancelResponseRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieCancelResponseRequest =>
    unmarshalGenieCancelResponseRequestSchema.parse(parseJson(json)),
};

/** Converts GenieConversation messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieConversation = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieConversation): string =>
    jsonBigint.stringify(marshalGenieConversationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieConversation =>
    unmarshalGenieConversationSchema.parse(parseJson(json)),
};

/** Converts GenieConversationSummary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieConversationSummary = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieConversationSummary): string =>
    jsonBigint.stringify(marshalGenieConversationSummarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieConversationSummary =>
    unmarshalGenieConversationSummarySchema.parse(parseJson(json)),
};

/** Converts GenieCreateConversationMessageRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieCreateConversationMessageRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieCreateConversationMessageRequest): string =>
    jsonBigint.stringify(
      marshalGenieCreateConversationMessageRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieCreateConversationMessageRequest =>
    unmarshalGenieCreateConversationMessageRequestSchema.parse(parseJson(json)),
};

/** Converts GenieCreateEvalRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieCreateEvalRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieCreateEvalRunRequest): string =>
    jsonBigint.stringify(marshalGenieCreateEvalRunRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieCreateEvalRunRequest =>
    unmarshalGenieCreateEvalRunRequestSchema.parse(parseJson(json)),
};

/** Converts GenieCreateMessageCommentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieCreateMessageCommentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieCreateMessageCommentRequest): string =>
    jsonBigint.stringify(
      marshalGenieCreateMessageCommentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieCreateMessageCommentRequest =>
    unmarshalGenieCreateMessageCommentRequestSchema.parse(parseJson(json)),
};

/** Converts GenieCreateSpaceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieCreateSpaceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieCreateSpaceRequest): string =>
    jsonBigint.stringify(marshalGenieCreateSpaceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieCreateSpaceRequest =>
    unmarshalGenieCreateSpaceRequestSchema.parse(parseJson(json)),
};

/** Converts GenieDeleteConversationMessageRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieDeleteConversationMessageRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieDeleteConversationMessageRequest): string =>
    jsonBigint.stringify(
      marshalGenieDeleteConversationMessageRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieDeleteConversationMessageRequest =>
    unmarshalGenieDeleteConversationMessageRequestSchema.parse(parseJson(json)),
};

/** Converts GenieDeleteConversationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieDeleteConversationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieDeleteConversationRequest): string =>
    jsonBigint.stringify(
      marshalGenieDeleteConversationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieDeleteConversationRequest =>
    unmarshalGenieDeleteConversationRequestSchema.parse(parseJson(json)),
};

/** Converts GenieEvalResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieEvalResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieEvalResponse): string =>
    jsonBigint.stringify(marshalGenieEvalResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieEvalResponse =>
    unmarshalGenieEvalResponseSchema.parse(parseJson(json)),
};

/** Converts GenieEvalResult messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieEvalResult = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieEvalResult): string =>
    jsonBigint.stringify(marshalGenieEvalResultSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieEvalResult =>
    unmarshalGenieEvalResultSchema.parse(parseJson(json)),
};

/** Converts GenieEvalResultDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieEvalResultDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieEvalResultDetails): string =>
    jsonBigint.stringify(marshalGenieEvalResultDetailsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieEvalResultDetails =>
    unmarshalGenieEvalResultDetailsSchema.parse(parseJson(json)),
};

/** Converts GenieEvalRunResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieEvalRunResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieEvalRunResponse): string =>
    jsonBigint.stringify(marshalGenieEvalRunResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieEvalRunResponse =>
    unmarshalGenieEvalRunResponseSchema.parse(parseJson(json)),
};

/** Converts GenieExecuteMessageAttachmentQueryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieExecuteMessageAttachmentQueryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieExecuteMessageAttachmentQueryRequest): string =>
    jsonBigint.stringify(
      marshalGenieExecuteMessageAttachmentQueryRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieExecuteMessageAttachmentQueryRequest =>
    unmarshalGenieExecuteMessageAttachmentQueryRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenieExecuteMessageQueryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieExecuteMessageQueryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieExecuteMessageQueryRequest): string =>
    jsonBigint.stringify(
      marshalGenieExecuteMessageQueryRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieExecuteMessageQueryRequest =>
    unmarshalGenieExecuteMessageQueryRequestSchema.parse(parseJson(json)),
};

/** Converts GenieFeedback messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieFeedback = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieFeedback): string =>
    jsonBigint.stringify(marshalGenieFeedbackSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieFeedback =>
    unmarshalGenieFeedbackSchema.parse(parseJson(json)),
};

/** Converts GenieGenerateDownloadFullQueryResultRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGenerateDownloadFullQueryResultRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGenerateDownloadFullQueryResultRequest): string =>
    jsonBigint.stringify(
      marshalGenieGenerateDownloadFullQueryResultRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGenerateDownloadFullQueryResultRequest =>
    unmarshalGenieGenerateDownloadFullQueryResultRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenieGenerateDownloadFullQueryResultResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGenerateDownloadFullQueryResultResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGenerateDownloadFullQueryResultResponse): string =>
    jsonBigint.stringify(
      marshalGenieGenerateDownloadFullQueryResultResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGenerateDownloadFullQueryResultResponse =>
    unmarshalGenieGenerateDownloadFullQueryResultResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenieGetConversationMessageRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGetConversationMessageRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGetConversationMessageRequest): string =>
    jsonBigint.stringify(
      marshalGenieGetConversationMessageRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGetConversationMessageRequest =>
    unmarshalGenieGetConversationMessageRequestSchema.parse(parseJson(json)),
};

/** Converts GenieGetDownloadFullQueryResultRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGetDownloadFullQueryResultRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGetDownloadFullQueryResultRequest): string =>
    jsonBigint.stringify(
      marshalGenieGetDownloadFullQueryResultRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGetDownloadFullQueryResultRequest =>
    unmarshalGenieGetDownloadFullQueryResultRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenieGetDownloadFullQueryResultResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGetDownloadFullQueryResultResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGetDownloadFullQueryResultResponse): string =>
    jsonBigint.stringify(
      marshalGenieGetDownloadFullQueryResultResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGetDownloadFullQueryResultResponse =>
    unmarshalGenieGetDownloadFullQueryResultResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenieGetEvalResultDetailsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGetEvalResultDetailsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGetEvalResultDetailsRequest): string =>
    jsonBigint.stringify(
      marshalGenieGetEvalResultDetailsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGetEvalResultDetailsRequest =>
    unmarshalGenieGetEvalResultDetailsRequestSchema.parse(parseJson(json)),
};

/** Converts GenieGetEvalRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGetEvalRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGetEvalRunRequest): string =>
    jsonBigint.stringify(marshalGenieGetEvalRunRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGetEvalRunRequest =>
    unmarshalGenieGetEvalRunRequestSchema.parse(parseJson(json)),
};

/** Converts GenieGetMessageAttachmentQueryResultRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGetMessageAttachmentQueryResultRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGetMessageAttachmentQueryResultRequest): string =>
    jsonBigint.stringify(
      marshalGenieGetMessageAttachmentQueryResultRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGetMessageAttachmentQueryResultRequest =>
    unmarshalGenieGetMessageAttachmentQueryResultRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenieGetMessageQueryResultRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGetMessageQueryResultRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGetMessageQueryResultRequest): string =>
    jsonBigint.stringify(
      marshalGenieGetMessageQueryResultRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGetMessageQueryResultRequest =>
    unmarshalGenieGetMessageQueryResultRequestSchema.parse(parseJson(json)),
};

/** Converts GenieGetMessageQueryResultResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGetMessageQueryResultResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGetMessageQueryResultResponse): string =>
    jsonBigint.stringify(
      marshalGenieGetMessageQueryResultResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGetMessageQueryResultResponse =>
    unmarshalGenieGetMessageQueryResultResponseSchema.parse(parseJson(json)),
};

/** Converts GenieGetQueryResultByAttachmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGetQueryResultByAttachmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGetQueryResultByAttachmentRequest): string =>
    jsonBigint.stringify(
      marshalGenieGetQueryResultByAttachmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGetQueryResultByAttachmentRequest =>
    unmarshalGenieGetQueryResultByAttachmentRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GenieGetSpaceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieGetSpaceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieGetSpaceRequest): string =>
    jsonBigint.stringify(marshalGenieGetSpaceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieGetSpaceRequest =>
    unmarshalGenieGetSpaceRequestSchema.parse(parseJson(json)),
};

/** Converts GenieListConversationCommentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListConversationCommentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListConversationCommentsRequest): string =>
    jsonBigint.stringify(
      marshalGenieListConversationCommentsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListConversationCommentsRequest =>
    unmarshalGenieListConversationCommentsRequestSchema.parse(parseJson(json)),
};

/** Converts GenieListConversationCommentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListConversationCommentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListConversationCommentsResponse): string =>
    jsonBigint.stringify(
      marshalGenieListConversationCommentsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListConversationCommentsResponse =>
    unmarshalGenieListConversationCommentsResponseSchema.parse(parseJson(json)),
};

/** Converts GenieListConversationMessagesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListConversationMessagesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListConversationMessagesRequest): string =>
    jsonBigint.stringify(
      marshalGenieListConversationMessagesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListConversationMessagesRequest =>
    unmarshalGenieListConversationMessagesRequestSchema.parse(parseJson(json)),
};

/** Converts GenieListConversationMessagesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListConversationMessagesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListConversationMessagesResponse): string =>
    jsonBigint.stringify(
      marshalGenieListConversationMessagesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListConversationMessagesResponse =>
    unmarshalGenieListConversationMessagesResponseSchema.parse(parseJson(json)),
};

/** Converts GenieListConversationsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListConversationsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListConversationsRequest): string =>
    jsonBigint.stringify(
      marshalGenieListConversationsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListConversationsRequest =>
    unmarshalGenieListConversationsRequestSchema.parse(parseJson(json)),
};

/** Converts GenieListConversationsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListConversationsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListConversationsResponse): string =>
    jsonBigint.stringify(
      marshalGenieListConversationsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListConversationsResponse =>
    unmarshalGenieListConversationsResponseSchema.parse(parseJson(json)),
};

/** Converts GenieListEvalResultsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListEvalResultsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListEvalResultsRequest): string =>
    jsonBigint.stringify(
      marshalGenieListEvalResultsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListEvalResultsRequest =>
    unmarshalGenieListEvalResultsRequestSchema.parse(parseJson(json)),
};

/** Converts GenieListEvalResultsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListEvalResultsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListEvalResultsResponse): string =>
    jsonBigint.stringify(
      marshalGenieListEvalResultsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListEvalResultsResponse =>
    unmarshalGenieListEvalResultsResponseSchema.parse(parseJson(json)),
};

/** Converts GenieListEvalRunsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListEvalRunsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListEvalRunsRequest): string =>
    jsonBigint.stringify(marshalGenieListEvalRunsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListEvalRunsRequest =>
    unmarshalGenieListEvalRunsRequestSchema.parse(parseJson(json)),
};

/** Converts GenieListEvalRunsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListEvalRunsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListEvalRunsResponse): string =>
    jsonBigint.stringify(marshalGenieListEvalRunsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListEvalRunsResponse =>
    unmarshalGenieListEvalRunsResponseSchema.parse(parseJson(json)),
};

/** Converts GenieListMessageCommentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListMessageCommentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListMessageCommentsRequest): string =>
    jsonBigint.stringify(
      marshalGenieListMessageCommentsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListMessageCommentsRequest =>
    unmarshalGenieListMessageCommentsRequestSchema.parse(parseJson(json)),
};

/** Converts GenieListMessageCommentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListMessageCommentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListMessageCommentsResponse): string =>
    jsonBigint.stringify(
      marshalGenieListMessageCommentsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListMessageCommentsResponse =>
    unmarshalGenieListMessageCommentsResponseSchema.parse(parseJson(json)),
};

/** Converts GenieListSpacesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListSpacesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListSpacesRequest): string =>
    jsonBigint.stringify(marshalGenieListSpacesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListSpacesRequest =>
    unmarshalGenieListSpacesRequestSchema.parse(parseJson(json)),
};

/** Converts GenieListSpacesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieListSpacesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieListSpacesResponse): string =>
    jsonBigint.stringify(marshalGenieListSpacesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieListSpacesResponse =>
    unmarshalGenieListSpacesResponseSchema.parse(parseJson(json)),
};

/** Converts GenieMessage messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieMessage = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieMessage): string =>
    jsonBigint.stringify(marshalGenieMessageSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieMessage =>
    unmarshalGenieMessageSchema.parse(parseJson(json)),
};

/** Converts GenieMessageComment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieMessageComment = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieMessageComment): string =>
    jsonBigint.stringify(marshalGenieMessageCommentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieMessageComment =>
    unmarshalGenieMessageCommentSchema.parse(parseJson(json)),
};

/** Converts GenieQueryAttachment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieQueryAttachment = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieQueryAttachment): string =>
    jsonBigint.stringify(marshalGenieQueryAttachmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieQueryAttachment =>
    unmarshalGenieQueryAttachmentSchema.parse(parseJson(json)),
};

/** Converts GenieResultMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieResultMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieResultMetadata): string =>
    jsonBigint.stringify(marshalGenieResultMetadataSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieResultMetadata =>
    unmarshalGenieResultMetadataSchema.parse(parseJson(json)),
};

/** Converts GenieSendMessageFeedbackRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieSendMessageFeedbackRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieSendMessageFeedbackRequest): string =>
    jsonBigint.stringify(
      marshalGenieSendMessageFeedbackRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieSendMessageFeedbackRequest =>
    unmarshalGenieSendMessageFeedbackRequestSchema.parse(parseJson(json)),
};

/** Converts GenieSpace messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieSpace = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieSpace): string =>
    jsonBigint.stringify(marshalGenieSpaceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieSpace =>
    unmarshalGenieSpaceSchema.parse(parseJson(json)),
};

/** Converts GenieStartConversationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieStartConversationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieStartConversationRequest): string =>
    jsonBigint.stringify(
      marshalGenieStartConversationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieStartConversationRequest =>
    unmarshalGenieStartConversationRequestSchema.parse(parseJson(json)),
};

/** Converts GenieStartConversationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieStartConversationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieStartConversationResponse): string =>
    jsonBigint.stringify(
      marshalGenieStartConversationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieStartConversationResponse =>
    unmarshalGenieStartConversationResponseSchema.parse(parseJson(json)),
};

/** Converts GenieSuggestedQuestionsAttachment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieSuggestedQuestionsAttachment = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieSuggestedQuestionsAttachment): string =>
    jsonBigint.stringify(
      marshalGenieSuggestedQuestionsAttachmentSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieSuggestedQuestionsAttachment =>
    unmarshalGenieSuggestedQuestionsAttachmentSchema.parse(parseJson(json)),
};

/** Converts GenieTrashSpaceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieTrashSpaceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieTrashSpaceRequest): string =>
    jsonBigint.stringify(marshalGenieTrashSpaceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieTrashSpaceRequest =>
    unmarshalGenieTrashSpaceRequestSchema.parse(parseJson(json)),
};

/** Converts GenieUpdateSpaceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieUpdateSpaceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieUpdateSpaceRequest): string =>
    jsonBigint.stringify(marshalGenieUpdateSpaceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieUpdateSpaceRequest =>
    unmarshalGenieUpdateSpaceRequestSchema.parse(parseJson(json)),
};

/** Converts GenieVizAttachment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieVizAttachment = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieVizAttachment): string =>
    jsonBigint.stringify(marshalGenieVizAttachmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieVizAttachment =>
    unmarshalGenieVizAttachmentSchema.parse(parseJson(json)),
};

/** Converts MessageError messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MessageError = {
  /** Returns the JSON of the message. */
  toJson: (message: MessageError): string =>
    jsonBigint.stringify(marshalMessageErrorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MessageError =>
    unmarshalMessageErrorSchema.parse(parseJson(json)),
};

/** Converts MessageStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MessageStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: MessageStatus): string =>
    jsonBigint.stringify(marshalMessageStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MessageStatus =>
    unmarshalMessageStatusSchema.parse(parseJson(json)),
};

/** Converts PolicyFunctionArgument messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PolicyFunctionArgument = {
  /** Returns the JSON of the message. */
  toJson: (message: PolicyFunctionArgument): string =>
    jsonBigint.stringify(marshalPolicyFunctionArgumentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PolicyFunctionArgument =>
    unmarshalPolicyFunctionArgumentSchema.parse(parseJson(json)),
};

/** Converts QueryAttachmentParameter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const QueryAttachmentParameter = {
  /** Returns the JSON of the message. */
  toJson: (message: QueryAttachmentParameter): string =>
    jsonBigint.stringify(marshalQueryAttachmentParameterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): QueryAttachmentParameter =>
    unmarshalQueryAttachmentParameterSchema.parse(parseJson(json)),
};

/** Converts Result messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Result = {
  /** Returns the JSON of the message. */
  toJson: (message: Result): string =>
    jsonBigint.stringify(marshalResultSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Result =>
    unmarshalResultSchema.parse(parseJson(json)),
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

/** Converts TextAttachment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TextAttachment = {
  /** Returns the JSON of the message. */
  toJson: (message: TextAttachment): string =>
    jsonBigint.stringify(marshalTextAttachmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TextAttachment =>
    unmarshalTextAttachmentSchema.parse(parseJson(json)),
};

/** Converts Thought messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Thought = {
  /** Returns the JSON of the message. */
  toJson: (message: Thought): string =>
    jsonBigint.stringify(marshalThoughtSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Thought =>
    unmarshalThoughtSchema.parse(parseJson(json)),
};
