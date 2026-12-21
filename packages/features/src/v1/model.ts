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
export const FunctionFunctionType = {
  FUNCTION_TYPE_UNSPECIFIED: 'FUNCTION_TYPE_UNSPECIFIED',
  AVG: 'AVG',
  COUNT: 'COUNT',
  SUM: 'SUM',
  MIN: 'MIN',
  MAX: 'MAX',
  FIRST: 'FIRST',
  LAST: 'LAST',
  APPROX_COUNT_DISTINCT: 'APPROX_COUNT_DISTINCT',
  APPROX_PERCENTILE: 'APPROX_PERCENTILE',
  STDDEV_POP: 'STDDEV_POP',
  STDDEV_SAMP: 'STDDEV_SAMP',
  VAR_POP: 'VAR_POP',
  VAR_SAMP: 'VAR_SAMP',
} as const;
export type FunctionFunctionType =
  | (typeof FunctionFunctionType)[keyof typeof FunctionFunctionType]
  | (string & {});

/**
 * Scalar data types for request-time field definitions.
 * Only flat (non-nested) types are supported.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ScalarDataType = {
  SCALAR_DATA_TYPE_UNSPECIFIED: 'SCALAR_DATA_TYPE_UNSPECIFIED',
  INTEGER: 'INTEGER',
  FLOAT: 'FLOAT',
  BOOLEAN: 'BOOLEAN',
  STRING: 'STRING',
  DOUBLE: 'DOUBLE',
  LONG: 'LONG',
  TIMESTAMP: 'TIMESTAMP',
  DATE: 'DATE',
  SHORT: 'SHORT',
  BINARY: 'BINARY',
  DECIMAL: 'DECIMAL',
} as const;
export type ScalarDataType =
  | (typeof ScalarDataType)[keyof typeof ScalarDataType]
  | (string & {});

/** State of the SDP source relative to pipeline execution and output table validation. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SdpSourceState = {
  /** Default value, not used. */
  SDP_SOURCE_STATE_UNSPECIFIED: 'SDP_SOURCE_STATE_UNSPECIFIED',
  /**
   * The pipeline has not run yet, so the output table does not exist. Feature Store will check
   * the output table's columns and validate pipeline inputs after the pipeline first executes.
   */
  PENDING: 'PENDING',
  /**
   * The pipeline has executed successfully. The output table exists and its columns have been
   * validated. The pipeline reads from the specified input tables.
   */
  RESOLVED: 'RESOLVED',
  /**
   * The pipeline execution failed, or output table validation failed. The feature requires
   * manual intervention or pipeline rerun to resolve.
   */
  ERROR: 'ERROR',
} as const;
export type SdpSourceState =
  | (typeof SdpSourceState)[keyof typeof SdpSourceState]
  | (string & {});

/** Execution phase of a backfill. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const BackfillOperationMetadata_Phase = {
  /** The backfill phase is unspecified. */
  PHASE_UNSPECIFIED: 'PHASE_UNSPECIFIED',
  /** Refreshing upstream pipelines before computing feature values. */
  REFRESHING_UPSTREAM: 'REFRESHING_UPSTREAM',
  /** Computing and writing offline feature values. */
  WRITING_OFFLINE: 'WRITING_OFFLINE',
  /** Publishing updated feature values to online tables. */
  PUBLISHING_ONLINE: 'PUBLISHING_ONLINE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type BackfillOperationMetadata_Phase =
  | (typeof BackfillOperationMetadata_Phase)[keyof typeof BackfillOperationMetadata_Phase]
  | (string & {});

/** Lifecycle state of a backfill. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const BackfillOperationMetadata_State = {
  /** The backfill state is unspecified. */
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  /** The backfill is pending. */
  PENDING: 'PENDING',
  /** The backfill is running. */
  RUNNING: 'RUNNING',
  /** The backfill succeeded. */
  SUCCEEDED: 'SUCCEEDED',
  /** The backfill failed. */
  FAILED: 'FAILED',
  /** The backfill was cancelled. */
  CANCELLED: 'CANCELLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type BackfillOperationMetadata_State =
  | (typeof BackfillOperationMetadata_State)[keyof typeof BackfillOperationMetadata_State]
  | (string & {});

/** The way a materialization schedule is arrived at. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CronSchedule_Mode = {
  /** Default value, not used. Treated as MANUAL. */
  MODE_UNSPECIFIED: 'MODE_UNSPECIFIED',
  /** The schedule is the hand-written cron_expression on this message. */
  MANUAL: 'MANUAL',
  /**
   * The schedule is derived from the time settings of the features being materialized, so the
   * pipeline runs as soon as the data each window needs is expected to have all arrived. The
   * caller leaves cron_expression empty; the derived expression is filled in on the response.
   */
  DERIVED: 'DERIVED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CronSchedule_Mode =
  | (typeof CronSchedule_Mode)[keyof typeof CronSchedule_Mode]
  | (string & {});

/** Lifecycle state of a requested materialization run. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const MaterializationRunProgress_State = {
  /** The state is unspecified. */
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  /** The run is awaiting submission or execution, including time spent in a queue. */
  PENDING: 'PENDING',
  /** The run is materializing features or waiting for online synchronization. */
  RUNNING: 'RUNNING',
  /** Materialization and any required online synchronization succeeded. */
  SUCCEEDED: 'SUCCEEDED',
  /** Submission, queueing, execution, or online synchronization failed. */
  FAILED: 'FAILED',
  /** The run was cancelled. */
  CANCELLED: 'CANCELLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type MaterializationRunProgress_State =
  | (typeof MaterializationRunProgress_State)[keyof typeof MaterializationRunProgress_State]
  | (string & {});

/** Lifecycle state of a materialization set operation. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const MaterializationSetOperationMetadata_State = {
  /** The state is unspecified. */
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  /** The operation is pending. */
  PENDING: 'PENDING',
  /** The operation is running. */
  RUNNING: 'RUNNING',
  /** The operation succeeded. */
  SUCCEEDED: 'SUCCEEDED',
  /** The operation failed. */
  FAILED: 'FAILED',
  /** The operation was cancelled. */
  CANCELLED: 'CANCELLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type MaterializationSetOperationMetadata_State =
  | (typeof MaterializationSetOperationMetadata_State)[keyof typeof MaterializationSetOperationMetadata_State]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const MaterializedFeature_PipelineScheduleState = {
  /** Default value, not used. */
  PIPELINE_SCHEDULE_STATE_UNSPECIFIED: 'PIPELINE_SCHEDULE_STATE_UNSPECIFIED',
  /** Pipeline was configured to run once then stop. */
  SNAPSHOT: 'SNAPSHOT',
  /** Pipeline is actively running and computing features. */
  ACTIVE: 'ACTIVE',
  /** Pipeline is paused and not computing features. */
  PAUSED: 'PAUSED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type MaterializedFeature_PipelineScheduleState =
  | (typeof MaterializedFeature_PipelineScheduleState)[keyof typeof MaterializedFeature_PipelineScheduleState]
  | (string & {});

/** Lifecycle state of a feature entity purge. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PurgeFeatureEntitiesMetadata_State = {
  /** The feature entity purge state is unspecified. */
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  /** The feature entity purge is pending. */
  PENDING: 'PENDING',
  /** The feature entity purge is running. */
  RUNNING: 'RUNNING',
  /** The feature entity purge succeeded. */
  SUCCEEDED: 'SUCCEEDED',
  /** The feature entity purge failed. */
  FAILED: 'FAILED',
  /** The feature entity purge was cancelled. */
  CANCELLED: 'CANCELLED',
  /** The purge was accepted, and deletion or nulling has not started. */
  PENDING_PURGE: 'PENDING_PURGE',
  /** The purge is deleting rows or nulling feature values, including online synchronization. */
  RUNNING_PURGE: 'RUNNING_PURGE',
  /** Deletion or nulling completed, and the purge is waiting for offline retention to expire. */
  PENDING_CLEANUP: 'PENDING_CLEANUP',
  /** The purge is removing eligible residual offline files and metadata. */
  RUNNING_CLEANUP: 'RUNNING_CLEANUP',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PurgeFeatureEntitiesMetadata_State =
  | (typeof PurgeFeatureEntitiesMetadata_State)[keyof typeof PurgeFeatureEntitiesMetadata_State]
  | (string & {});

/** Terminal state of a purge for one store type. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PurgeFeatureEntitiesResult_State = {
  /** The purge result state is unspecified. */
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  /** The purge succeeded. */
  SUCCEEDED: 'SUCCEEDED',
  /** The purge failed. */
  FAILED: 'FAILED',
  /** The purge did not apply to this store type for this feature. */
  NOT_APPLICABLE: 'NOT_APPLICABLE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PurgeFeatureEntitiesResult_State =
  | (typeof PurgeFeatureEntitiesResult_State)[keyof typeof PurgeFeatureEntitiesResult_State]
  | (string & {});

/** Controls how the sawtooth window's refresh step is selected. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SawtoothWindow_StepPolicy = {
  /** Default. The step is step_duration, or 24 hours when that is unset. */
  STEP_POLICY_UNSPECIFIED: 'STEP_POLICY_UNSPECIFIED',
  /** Reserved. Requests that set it are not yet accepted. */
  AUTO: 'AUTO',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type SawtoothWindow_StepPolicy =
  | (typeof SawtoothWindow_StepPolicy)[keyof typeof SawtoothWindow_StepPolicy]
  | (string & {});

/** Supported serialization formats for a schema registry schema. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SchemaLocator_Format = {
  /** Default value. Format is not set; the request will be rejected. */
  FORMAT_UNSPECIFIED: 'FORMAT_UNSPECIFIED',
  /** Avro-encoded schema. */
  FORMAT_AVRO: 'FORMAT_AVRO',
  /** Protobuf-encoded schema. */
  FORMAT_PROTOBUF: 'FORMAT_PROTOBUF',
  /** JSON-encoded schema. */
  FORMAT_JSON: 'FORMAT_JSON',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type SchemaLocator_Format =
  | (typeof SchemaLocator_Format)[keyof typeof SchemaLocator_Format]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const StreamingMode_StreamingModeType = {
  /** Default value, not used. */
  STREAMING_MODE_TYPE_UNSPECIFIED: 'STREAMING_MODE_TYPE_UNSPECIFIED',
  /**
   * Real-time mode. Ultra-low-latency trigger intended for operational workloads
   * that need responses in milliseconds or sub-second latency.
   */
  STREAMING_MODE_TYPE_RTM: 'STREAMING_MODE_TYPE_RTM',
  /**
   * Micro-batch mode in Structured Streaming. Better suited for ETL and analytics
   * workloads where latency is measured in seconds or minutes and cost efficiency
   * matters more.
   */
  STREAMING_MODE_TYPE_MBM: 'STREAMING_MODE_TYPE_MBM',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type StreamingMode_StreamingModeType =
  | (typeof StreamingMode_StreamingModeType)[keyof typeof StreamingMode_StreamingModeType]
  | (string & {});

/** Which source table updates trigger a materialization run. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TableTrigger_TableTriggerCondition = {
  /** Default value, not used. Treated as TABLE_TRIGGER_CONDITION_ANY_UPDATED. */
  TABLE_TRIGGER_CONDITION_UNSPECIFIED: 'TABLE_TRIGGER_CONDITION_UNSPECIFIED',
  /** Fire when any source table updates. */
  TABLE_TRIGGER_CONDITION_ANY_UPDATED: 'TABLE_TRIGGER_CONDITION_ANY_UPDATED',
  /** Fire only once every source table has updated. */
  TABLE_TRIGGER_CONDITION_ALL_UPDATED: 'TABLE_TRIGGER_CONDITION_ALL_UPDATED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type TableTrigger_TableTriggerCondition =
  | (typeof TableTrigger_TableTriggerCondition)[keyof typeof TableTrigger_TableTriggerCondition]
  | (string & {});

/** An aggregation function applied over a time window. */
export interface AggregationFunction {
  /** The type of the aggregation function. */
  operation?:
    | {$case: 'avg'; avg: AvgFunction}
    | {$case: 'countFunction'; countFunction: CountFunction}
    | {$case: 'sum'; sum: SumFunction}
    | {$case: 'min'; min: MinFunction}
    | {$case: 'max'; max: MaxFunction}
    | {$case: 'first'; first: FirstFunction}
    | {$case: 'last'; last: LastFunction}
    | {
        $case: 'approxCountDistinct';
        approxCountDistinct: ApproxCountDistinctFunction;
      }
    | {$case: 'approxPercentile'; approxPercentile: ApproxPercentileFunction}
    | {$case: 'stddevPop'; stddevPop: StddevPopFunction}
    | {$case: 'stddevSamp'; stddevSamp: StddevSampFunction}
    | {$case: 'varPop'; varPop: VarPopFunction}
    | {$case: 'varSamp'; varSamp: VarSampFunction}
    | {$case: 'firstN'; firstN: FirstNFunction}
    | {$case: 'lastN'; lastN: LastNFunction}
    | {$case: 'firstDistinct'; firstDistinct: FirstDistinctFunction}
    | {$case: 'lastDistinct'; lastDistinct: LastDistinctFunction}
    | undefined;
  /** The time window over which the aggregation is computed. */
  timeWindow?: TimeWindow | undefined;
}

/** Databricks Error that is returned by all Databricks APIs. */
export interface ApiError {
  errorCode?: ErrorCode | undefined;
  message?: string | undefined;
  stackTrace?: string | undefined;
  details?: Record<string, unknown>[] | undefined;
}

/** Computes the approximate count of distinct values. */
export interface ApproxCountDistinctFunction {
  /** The input column from which the approximate count of distinct values is computed. */
  input?: string | undefined;
  /**
   * The maximum relative standard deviation allowed (default defined by Spark).
   * Deprecated: use relative_error. When relative_error is set, reads return the same value here
   * for clients that don't have relative_error, and a request may only send that value.
   */
  relativeSd?: number | undefined;
  /**
   * The error the user accepts, as a fraction of the count, between 0.02 (by default) and 0.3.
   * This is one standard error of the estimate, the same meaning as Spark's relativeSD: 0.02 means
   * the result is within ±2% of the true count about 68% of the time (one standard deviation covers
   * 68% of the region). Feature Store picks the sketch size that gives this relative error. If
   * neither relative_error nor relative_sd is set, 0.02 is default chosen at feature creation.
   */
  relativeError?: number | undefined;
}

/** Computes the approximate percentile of values. */
export interface ApproxPercentileFunction {
  /** The input column from which the approximate percentile is computed. */
  input?: string | undefined;
  /** The percentile value to compute (between 0 and 1). */
  percentile?: number | undefined;
  /**
   * The accuracy parameter (higher is more accurate but slower).
   * Deprecated: use relative_error. When relative_error is set, reads return ceil(1 /
   * relative_error) here for clients that don't have relative_error, and a request may only send
   * that value.
   */
  accuracy?: bigint | undefined;
  /**
   * The error the user accepts, as a fraction of rank, between 0.01 (by default) and 0.3. The
   * result is within this rank error with 99% confidence: at 0.01, the value returned for p95 is
   * between the true p94 and p96 at least 99% of the time. Feature Store picks the sketch size that
   * gives this error.
   * If neither relative_error nor accuracy is set, 0.01 is default chosen at feature creation.
   */
  relativeError?: number | undefined;
}

export interface AuthConfig {
  authConfig?:
    | {
        $case: 'ucServiceCredentialName';
        /** Name of the Unity Catalog service credential. This value will be set under the option databricks.serviceCredential */
        ucServiceCredentialName: string;
      }
    | {
        $case: 'mtlsConfig';
        /** Mutual-TLS authentication. See MtlsConfig. */
        mtlsConfig: MtlsConfig;
      }
    | undefined;
}

/** Computes the average of values. */
export interface AvgFunction {
  /**
   * The input column from which the average is computed. For Kafka sources, use dot-prefixed path
   * notation (e.g., "value.amount"). For nested fields, the leaf node name is used.
   * Colon-prefixed notation (e.g., "value:amount") is supported for backwards
   * compatibility but is deprecated; migrate to dot notation.
   */
  input?: string | undefined;
}

/** Backfill state of a range of output dates. */
export interface BackfillDateRangeStatus {
  /**
   * Output dates, not source data. Unlike in a request, an unset start or end means that side is
   * unbounded.
   */
  dateRange?: BackfillRange | undefined;
  /**
   * Backfill state of these dates: PENDING (queued, not started yet), RUNNING (a chunk covering
   * these dates has started, and their offline write isn't done yet), SUCCEEDED, FAILED or
   * CANCELLED.
   */
  state?: BackfillOperationMetadata_State | undefined;
  /**
   * For PENDING, RUNNING and CANCELLED ranges, the earliest phase that still has pending work; for
   * FAILED, the phase it failed in. Unset for SUCCEEDED.
   */
  phase?: BackfillOperationMetadata_Phase | undefined;
}

export interface BackfillFeaturesRequest {
  /**
   * Full names of the features to backfill. All features must share the same interval between
   * values and the same offset. The interval is the slide_duration of a sliding window or the
   * window_duration of a tumbling window.
   */
  featureFullNames?: string[] | undefined;
  /** Time ranges of source data to backfill. Ranges must not overlap. */
  backfillRanges?: BackfillRange[] | undefined;
  /** Idempotency token for the request. */
  requestId?: string | undefined;
  /**
   * Custom tags to associate with this backfill. They are applied to the backfill job and
   * forwarded to the underlying compute as Databricks resource tags, so backfill cost can be
   * attributed in the billing system tables. These tags apply only to the backfill compute; they
   * are not applied to the Unity Catalog Feature resources themselves, whose tags are managed
   * separately through the Unity Catalog tagging API. A maximum of 25 tags is supported; keys and
   * values are subject to the same limitations as Databricks resource tags.
   */
  tags?: Record<string, string> | undefined;
  /**
   * The budget policy ID, in UUID format, used to attribute the serverless compute cost of this
   * backfill. If not specified, a default budget policy may be applied.
   */
  budgetPolicyId?: string | undefined;
}

/** Result of a completed backfill. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface BackfillFeaturesResponse {}

/** Progress and configuration for a backfill. */
export interface BackfillOperationMetadata {
  /** Full names of the features targeted by the backfill. */
  featureFullNames?: string[] | undefined;
  /**
   * The requested time ranges, each aligned outward to the boundaries at which the features emit
   * values. Ranges that overlap after alignment are combined into one. The backfill stops at the
   * most recent materialized values, so a range may extend past the values that it recomputed.
   */
  backfillRanges?: BackfillRange[] | undefined;
  /** Current state of the backfill. */
  state?: BackfillOperationMetadata_State | undefined;
  /**
   * One entry per requested feature (feature_full_names). Empty when no requested feature has
   * offline output (e.g. a column-selection-only backfill).
   */
  featureStatuses?: FeatureBackfillStatus[] | undefined;
  /**
   * The phase the backfill is in now. Unset when the backfill isn't running or when
   * feature_statuses is empty.
   */
  phase?: BackfillOperationMetadata_Phase | undefined;
  /**
   * When the backfill last recorded progress. Unset before the first progress report or when
   * feature_statuses is empty.
   */
  lastProgressTime?: Temporal.Instant | undefined;
  /**
   * Overall completion percentage across all features, from 0 to 100: 0 before it starts, 100 once
   * SUCCEEDED, and the share finished once FAILED or CANCELLED. Unset when feature_statuses is
   * empty or the total amount of work is unknown.
   */
  percentComplete?: number | undefined;
  /**
   * Estimated completion time of offline feature computation. Unset before any progress is made,
   * after offline computation finishes, once the backfill ends, or when feature_statuses is empty
   * or the total amount of work is unknown.
   */
  estimatedEndTime?: Temporal.Instant | undefined;
  /**
   * Rows written to offline tables so far, summed over all offline table writes. Unset until an
   * offline write succeeds or when feature_statuses is empty.
   */
  offlineRowsWritten?: bigint | undefined;
}

/**
 * A time range of source data for a backfill. The range is aligned outward to the boundaries at
 * which the feature emits values: every slide_duration for a sliding window or every
 * window_duration for a tumbling window, shifted by offset. Feature values up to one
 * window_duration after the aligned end may change. The backfill stops at the most recent
 * materialized values and leaves later values to materialization.
 */
export interface BackfillRange {
  /** Start of the backfill range, inclusive. If unset, defaults to the earliest source timestamp of the feature. */
  startTime?: Temporal.Instant | undefined;
  /** End of the backfill range, exclusive. If unset, defaults to the most recent materialized values. */
  endTime?: Temporal.Instant | undefined;
}

export interface BackfillSource {
  backfillSource?:
    | {
        $case: 'deltaTableSource';
        /**
         * Deprecated: Use delta_table_name instead. Kept for backwards compatibility.
         * The Delta table source containing the historical data to backfill.
         * Only the delta table name is used for backfill, other fields are ignored.
         */
        deltaTableSource: DeltaTableSource;
      }
    | {
        $case: 'deltaTableName';
        /** The full three-part name (catalog, schema, name) of the Delta table containing the historical data to backfill. */
        deltaTableName: string;
      }
    | undefined;
}

export interface BatchCreateMaterializedFeaturesRequest {
  /** The requests to create materialized features. */
  requests?: CreateMaterializedFeatureRequest[] | undefined;
}

export interface BatchCreateMaterializedFeaturesResponse {
  /** The created materialized features with assigned IDs. */
  materializedFeatures?: MaterializedFeature[] | undefined;
}

/** The request message for `CancelOperation` method. */
export interface CancelOperationRequest {
  /** The name of the operation resource to be cancelled. */
  name?: string | undefined;
}

export interface ColumnIdentifier {
  /** String representation of the column name using dot-prefixed path notation. */
  variantExprPath?: string | undefined;
}

/** A ColumnSelection function, equivalent to the LAST() record of an entity over a lifetime window */
export interface ColumnSelection {
  /** Column name from source to select as the feature value. */
  column?: string | undefined;
}

export interface ContinuousWindow {
  /** The duration of the continuous window (must be positive). */
  windowDuration?: Temporal.Duration | undefined;
  /** The offset of the continuous window (must be non-positive). */
  offset?: Temporal.Duration | undefined;
}

/** Computes the count of values. */
export interface CountFunction {
  /**
   * The input column from which the count is computed. For Kafka sources, use dot-prefixed path
   * notation (e.g., "value.amount"). For nested fields, the leaf node name is used.
   * Colon-prefixed notation (e.g., "value:amount") is supported for backwards
   * compatibility but is deprecated; migrate to dot notation.
   */
  input?: string | undefined;
}

export interface CreateFeatureRequest {
  /** Feature to create. */
  feature?: Feature | undefined;
}

/** Request to create a Unity Catalog feature spec with the supplied configuration. */
export interface CreateFeatureSpecRequest {
  /** The feature spec to create. */
  featureSpec?: FeatureSpec | undefined;
}

export interface CreateKafkaConfigRequest {
  kafkaConfig?: KafkaConfig | undefined;
}

export interface CreateMaterializationSetRequest {
  /**
   * The materialization set to create. Set `materialization_set_id` to
   * choose the identifier, or omit it to have one assigned.
   *
   * Members with a cron schedule or table trigger must request the same
   * `paused` value. An omitted `paused` defaults to `false`.
   * A set can be created paused only if all members are batch materializations.
   */
  materializationSet?: MaterializationSet | undefined;
  /**
   * Idempotency token for the request. A second request carrying a token that has already been
   * used returns the operation the first one created, whatever state it reached, and creates no
   * second set. The token is not checked against the rest of the request, so reusing one for a
   * different set returns the original operation rather than an error. Omit it and each request
   * creates its own set.
   */
  requestId?: string | undefined;
}

export interface CreateMaterializedFeatureRequest {
  /** The materialized feature to create. */
  materializedFeature?: MaterializedFeature | undefined;
}

/** Create a Stream, a governed UC entity representing an external streaming data source. */
export interface CreateStreamRequest {
  /** The Stream to create. */
  stream?: Stream | undefined;
}

/** A cron-based schedule trigger for batch materialization. */
export interface CronSchedule {
  /**
   * The cron expression defining the schedule (e.g., "0 0 * * *" for daily at midnight). The
   * schedule is interpreted in timezone_id (defaults to UTC). Required when mode is MANUAL (or
   * unset). Left empty when mode is DERIVED, where the service computes it (aligned to UTC) from
   * the features' window timing and fills it in on the response.
   */
  cronExpression?: string | undefined;
  /** How the schedule is determined. Defaults to MANUAL when unset. */
  mode?: CronSchedule_Mode | undefined;
  /**
   * A Java timezone ID. The schedule is resolved with respect to this timezone. Defaults to UTC
   * when omitted. Can only be configured for MANUAL schedules; DERIVED schedules are always aligned
   * to UTC.
   */
  timezoneId?: string | undefined;
  /**
   * Whether automatic materialization is paused. Defaults to `false`.
   * Supported only for materializations in a materialization set.
   * Use the `UpdateMaterializationSet` API to pause or resume the set.
   *
   * Pausing does not cancel running or queued runs. Runs can still be
   * triggered through the `TriggerMaterializationSet` API. Resuming does
   * not submit a run. Creating a paused materialization skips its initial run.
   */
  paused?: boolean | undefined;
}

/**
 * A CustomUdf function applies a registered Unity Catalog function row-wise to
 * source columns, producing a single output column per row.
 */
export interface CustomUdf {
  /** Fully qualified 3-part Unity Catalog path of the function to apply. */
  functionPath?: string | undefined;
  /**
   * Binds each UC function parameter to a source column.
   * May be empty for zero-argument functions (e.g. a timestamp generator).
   */
  inputBindings?: InputBinding[] | undefined;
}

/** Specifies the data source backing a feature. Exactly one source type must be set. */
export interface DataSource {
  /** (-- Next ID: 9. --) */
  dataSource?:
    | {
        $case: 'deltaTableSource';
        /** A Delta table data source. */
        deltaTableSource: DeltaTableSource;
      }
    | {
        $case: 'kafkaSource';
        /** A Kafka stream data source. */
        kafkaSource: KafkaSource;
      }
    | {
        $case: 'requestSource';
        /** A request-time data source. */
        requestSource: RequestSource;
      }
    | {
        $case: 'streamSource';
        /** A Stream data source. */
        streamSource: StreamSource;
      }
    | {
        $case: 'featureViewSource';
        /** A data source composed from registered upstream Features. */
        featureViewSource: FeatureViewSource;
      }
    | {
        $case: 'sdpSource';
        /** A Spark Declarative Pipeline data source. */
        sdpSource: SdpSource;
      }
    | {
        $case: 'icebergTableSource';
        /** A Unity Catalog managed or foreign Iceberg table source. */
        icebergTableSource: IcebergTableSource;
      }
    | undefined;
  /**
   * Completeness timing for this Feature's use of the source. This configuration is part of the
   * Feature definition; it does not modify the underlying table or stream.
   */
  lateness?: SourceLateness | undefined;
}

/** Optional pruning hint relating a source column to event time. */
export interface DatePartition {
  /**
   * Name of a DATE, TIMESTAMP, TIMESTAMP_NTZ, or formatted STRING column exposed after the
   * source transformation. Specify a date column that partitions the source to enable data pruning,
   * making training set generation and feature materialization more efficient.
   */
  column?: string | undefined;
  /** How STRING partition values are interpreted. */
  representation?:
    | {
        $case: 'sparkDatetimeFormat';
        /**
         * Spark datetime pattern. Required for STRING columns; omit for DATE, TIMESTAMP, and
         * TIMESTAMP_NTZ columns. Pruning uses a single contiguous range of partition values.
         * For formats with recurring values, such as MM-dd, this range may include additional
         * partitions or retain all partitions. Exact event-time filters still apply.
         */
        sparkDatetimeFormat: string;
      }
    | undefined;
}

/** A reference to a Feature. */
export interface DeclarativeFeature {
  /** Three-part Unity Catalog name (catalog.schema.feature) of the Feature. */
  feature?: string | undefined;
}

/** A default value for a looked-up feature. */
export interface DefaultValue {
  /** Name of the feature: its output name if it is renamed, otherwise its name in the feature table. */
  feature?: string | undefined;
  /** Default value for the feature. */
  defaultValue?: string | undefined;
}

export interface DeleteFeatureRequest {
  /** Name of the feature to delete. */
  fullName?: string | undefined;
}

/** Request to delete a feature spec by its three-part Unity Catalog name. */
export interface DeleteFeatureSpecRequest {
  /** Three-part name (catalog.schema.feature_spec) of the feature spec to delete. */
  name?: string | undefined;
}

export interface DeleteKafkaConfigRequest {
  /** Name of the Kafka config to delete. */
  name?: string | undefined;
}

export interface DeleteMaterializationSetRequest {
  /** The ID of the materialization set to delete. */
  materializationSetId?: string | undefined;
  /**
   * Return success instead of NOT_FOUND when the set does not exist, so a repeated destroy is
   * idempotent.
   */
  allowMissing?: boolean | undefined;
  /**
   * Idempotency token for the request. A second request carrying a token that has already been
   * used returns the operation the first one created, whatever state it reached, and deletes
   * nothing further. The token is not checked against the rest of the request. Omit it and each
   * request deletes independently.
   */
  requestId?: string | undefined;
}

export interface DeleteMaterializedFeatureRequest {
  /** The ID of the materialized feature to delete. */
  materializedFeatureId?: string | undefined;
}

/** Delete a Stream by its full three-part name (catalog.schema.stream). */
export interface DeleteStreamRequest {
  /** Full three-part name (catalog.schema.stream) of the Stream to delete. */
  name?: string | undefined;
}

export interface DeltaTableSource {
  /** The full three-part (catalog, schema, table) name of the Delta table. */
  fullName?: string | undefined;
  entityColumns?: string[] | undefined;
  timeseriesColumn?: string | undefined;
  /**
   * A single WHERE clause to filter the Delta table before applying transformations.
   * The predicate is evaluated for each row.
   */
  filterCondition?: string | undefined;
  /**
   * A single SQL SELECT expression applied after filter_condition.
   * The expression must contain all required columns (e.g., "*, col_a + col_b AS col_c").
   * If transformation_sql is not provided, all columns of the delta table are present in the DataSource dataframe.
   */
  transformationSql?: string | undefined;
  /**
   * Schema of the resulting dataframe after transformations, in Spark StructType JSON format (from df.schema.json()).
   * Required if transformation_sql is specified.
   * Example: {"type":"struct","fields":[{"name":"col_a","type":"integer","nullable":true,"metadata":{}},{"name":"col_c","type":"integer","nullable":true,"metadata":{}}]}
   */
  dataframeSchema?: string | undefined;
  /**
   * Optional date or ingestion-time pruning configuration. Exact event-time filters still apply.
   * Partition/event-time skew must be within the source's settling delay.
   */
  datePartition?: DatePartition | undefined;
}

/** Direct connection configs for mTLS, as Kafka Connections do not support mTLS yet. */
export interface DirectMtlsConfig {
  /** A comma-separated list of host:port pairs for the Kafka bootstrap servers. */
  bootstrapServers?: string | undefined;
  /** Mutual-TLS authentication configuration. */
  mtlsConfig?: MtlsConfig | undefined;
}

/**
 * Schema definitions provided directly on the Stream, as opposed to referencing a schema registry.
 * To resolve schemas from a registry instead, use SchemaRegistryConfig.
 */
export interface DirectSchemas {
  /**
   * Schema for the message payload. For Kafka, this is the value schema.
   * Unless the platform supports another schema (e.g. keys for Kafka), this must be specified.
   */
  payloadSchema?: SchemaConfig | undefined;
  /**
   * Schema for the message key. This is only used for Kafka streams.
   * For Kafka, at least one of payload_schema or key_schema must be specified.
   */
  keySchema?: SchemaConfig | undefined;
}

/**
 * Binds one entity column of a Lookup's upstream Feature to the input that supplies its
 * values.
 */
export interface EntityBinding {
  /** Specifies the entity column of the upstream Feature. */
  entity?: string | undefined;
  /** Specifies where the column's values come from. */
  input?: InputReference | undefined;
}

export interface EntityColumn {
  /**
   * The name of the entity column. For Kafka sources, use dot-prefixed path notation to reference
   * fields within the key or value schema (e.g., "value.user_id", "key.partition_key"). For nested
   * fields, the leaf node name (e.g., "user_id" from "value.trip_details.user_id") is what will
   * be present in materialized tables and expected to match at query time.
   * Colon-prefixed notation (e.g., "value:user_id") is supported for backwards
   * compatibility but is deprecated; migrate to dot notation.
   */
  name?: string | undefined;
}

/**
 * A trigger that disables automatic materialization, including the initial run
 * at creation. Runs are instead triggered through the `TriggerMaterializationSet`
 * API. Supported only for batch materializations in a materialization set.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ExternalTrigger {}

export interface Feature {
  /** The full three-part name (catalog, schema, name) of the feature. */
  fullName?: string | undefined;
  /** The data source of the feature. */
  source?: DataSource | undefined;
  inputs?: string[] | undefined;
  /** The function by which the feature is computed. */
  function?: Function | undefined;
  timeWindow?: TimeWindow | undefined;
  /** The description of the feature. */
  description?: string | undefined;
  filterCondition?: string | undefined;
  /**
   * Lineage context information for this feature.
   * WARNING: This field is primarily intended for internal use by <Databricks> systems and
   * is automatically populated when features are created through <Databricks> notebooks or jobs.
   * Users should not manually set this field as incorrect values may lead to inaccurate lineage tracking or unexpected behavior.
   * This field will be set by feature-engineering client and should be left unset by SDK and terraform users.
   */
  lineageContext?: LineageContext | undefined;
  /**
   * The entity columns for the feature, used as aggregation keys and for query-time lookup.
   * Optional since entities are not set for RequestSource features or on-demand calculated features.
   */
  entities?: EntityColumn[] | undefined;
  /**
   * Column recording time, used for point-in-time joins, backfills, and aggregations.
   * Optional since a timeseries column is not set for RequestSource features or on-demand
   * calculated features.
   */
  timeseriesColumn?: TimeseriesColumn | undefined;
  /** Name of parent catalog. */
  catalogName?: string | undefined;
  /** Name of parent schema relative to its parent catalog. */
  schemaName?: string | undefined;
  /** Name of the feature, extracted from the full three-part name (catalog.schema.name). */
  name?: string | undefined;
  /** Time at which this feature was created. */
  createdAt?: Temporal.Instant | undefined;
  /** Username of the feature creator. */
  createdBy?: string | undefined;
  /** The feature's resolved output type. */
  outputDataType?:
    | {
        $case: 'outputTypeText';
        /** Output type in Databricks SQL DDL (e.g., "BIGINT", "DECIMAL(10,2)", "ARRAY<STRING>", "STRUCT<name:STRING>"). */
        outputTypeText: string;
      }
    | undefined;
}

/** Backfill status of one requested feature. */
export interface FeatureBackfillStatus {
  /** Full name of the feature. */
  featureFullName?: string | undefined;
  /**
   * Status of each output date range, covering each requested range plus one window after its end;
   * adjacent ranges with the same state and phase are merged. Failed ranges appear while the
   * backfill is still running and turn SUCCEEDED if a retry succeeds; empty for column-selection
   * features.
   */
  dateStatuses?: BackfillDateRangeStatus[] | undefined;
}

/** A Python UDF that computes a feature. */
export interface FeatureFunction {
  /** Three-part name of the Python UDF. */
  udf?: string | undefined;
  /**
   * Bindings of the UDF's parameters to features. Order is not significant, and GetFeatureSpec can
   * return them in a different order.
   */
  inputBindings?: FeatureFunction_InputBinding[] | undefined;
  /** Output name of the feature that the UDF computes. */
  output?: string | undefined;
}

/** Binds one parameter of the UDF to a feature. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface FeatureFunction_InputBinding {
  /** Name of the UDF parameter. */
  parameter?: string | undefined;
  /** Name of the feature bound to the parameter. */
  boundFeature?: string | undefined;
}

/** Features to look up from a feature table. */
export interface FeatureLookup {
  /** Three-part name of the feature table. */
  table?: string | undefined;
  /** Keys to use when joining with the feature table. */
  lookupKeys?: string[] | undefined;
  /** Names of the features to look up, or empty to look up every feature in the table. */
  featureNames?: string[] | undefined;
  /**
   * Output names for features, in place of their names in the feature table. Order is not
   * significant, and GetFeatureSpec can return them in a different order.
   */
  renameOutputs?: RenameOutput[] | undefined;
  /** Keys to use when performing point-in-time lookup. */
  timestampLookupKeys?: string[] | undefined;
  /** Lookback window to use when performing point-in-time lookup. */
  lookbackWindow?: Temporal.Duration | undefined;
  /**
   * Default values for features. Order is not significant, and GetFeatureSpec can return them in a
   * different order.
   */
  defaultValues?: DefaultValue[] | undefined;
}

/**
 * A reference to one registered upstream Feature. A message rather than a bare name so an
 * upstream can later be pinned more precisely (e.g. by version) without a breaking type change.
 */
export interface FeatureReference {
  /** The three-part full name of the upstream Feature. */
  feature?: string | undefined;
}

/** A named set of features to serve, stored as a Unity Catalog function. */
export interface FeatureSpec {
  /** Three-part name (catalog.schema.feature_spec) of the feature spec. */
  name?: string | undefined;
  /**
   * The Features (either a declarative one, or a lookup from a feature table, or a feature
   * function) to serve. A declarative feature (`DeclarativeFeature`) cannot be combined with
   * lookups (`FeatureLookup`) and functions (`FeatureFunction`) in one feature spec.
   */
  features?: Features[] | undefined;
  /**
   * Output names of columns to leave out of the feature spec. Order is not significant, and
   * GetFeatureSpec can return them in a different order.
   */
  excludeColumns?: string[] | undefined;
  /** How pip requirements for the serving container are specified. */
  pipRequirementsSpec?:
    | {
        $case: 'extraPipRequirements';
        /**
         * Extra pip requirements to install in the serving container, in addition to the defaults and
         * those resolved from the features.
         */
        extraPipRequirements: PipRequirements;
      }
    | undefined;
}

/** A data source composed from registered upstream Features. */
export interface FeatureViewSource {
  /** The upstream Features this source reads. Must include at least one feature. */
  featureReferences?: FeatureReference[] | undefined;
}

/** One entry of a feature spec: a Feature, a feature table lookup, or a feature function. */
export interface Features {
  feature?:
    | {
        $case: 'featureLookup';
        /** A feature table lookup. */
        featureLookup: FeatureLookup;
      }
    | {
        $case: 'featureFunction';
        /** A feature function. */
        featureFunction: FeatureFunction;
      }
    | {
        $case: 'declarativeFeature';
        /** A Feature, referenced by its three-part Unity Catalog name. */
        declarativeFeature: DeclarativeFeature;
      }
    | undefined;
}

/**
 * A single field definition within a FlatSchema, specifying the field name and its scalar data type.
 * Does not support nested or complex types (arrays, maps, structs).
 */
export interface FieldDefinition {
  /** The name of the field. */
  name?: string | undefined;
  /** The scalar data type of the field. */
  dataType?: ScalarDataType | undefined;
}

/** Returns the first N distinct values, ordered by the feature's timeseries column. */
export interface FirstDistinctFunction {
  /** The input column from which the first N distinct values are returned. */
  input?: string | undefined;
  /** The number of distinct values to return. */
  n?: bigint | undefined;
  /** When true, rows whose input is NULL are skipped. */
  ignoreNulls?: boolean | undefined;
}

/** Returns the first value. */
export interface FirstFunction {
  /** The input column from which the first value is returned. */
  input?: string | undefined;
  /** When true, rows whose input is NULL are skipped. */
  ignoreNulls?: boolean | undefined;
}

/** Returns the first N values, ordered by the feature's timeseries column. */
export interface FirstNFunction {
  /** The input column from which the first N values are returned. */
  input?: string | undefined;
  /** The number of values to return. */
  n?: bigint | undefined;
  /** When true, rows whose input is NULL are skipped. */
  ignoreNulls?: boolean | undefined;
}

/**
 * A flat (non-nested) schema for request-time fields, defined as an ordered list of field definitions.
 * This schema only supports scalar types.
 */
export interface FlatSchema {
  /** The list of fields in this schema. */
  fields?: FieldDefinition[] | undefined;
}

export interface Function {
  functionType?: FunctionFunctionType | undefined;
  extraParameters?: FunctionExtraParameter[] | undefined;
  function?:
    | {
        $case: 'aggregationFunction';
        /** An aggregation function applied over a time window. */
        aggregationFunction: AggregationFunction;
      }
    | {
        $case: 'columnSelection';
        /** Selects the latest value of a single column in a data source */
        columnSelection: ColumnSelection;
      }
    | {
        $case: 'customUdf';
        /** Applies a registered Unity Catalog function row-wise to source columns. */
        customUdf: CustomUdf;
      }
    | {
        $case: 'secondaryKeys';
        /** Selects the secondary key values an upstream Feature has stored for the request's entity. */
        secondaryKeys: SecondaryKeys;
      }
    | {
        $case: 'lookup';
        /** Looks up an upstream Feature using entity values from other Features or the request. */
        lookup: Lookup;
      }
    | undefined;
}

export interface FunctionExtraParameter {
  /** The name of the parameter. */
  key?: string | undefined;
  /** The value of the parameter. */
  value?: string | undefined;
}

export interface GetFeatureRequest {
  /** Name of the feature to get. */
  fullName?: string | undefined;
}

/** Request to get a feature spec by its three-part Unity Catalog name. */
export interface GetFeatureSpecRequest {
  /** Three-part name (catalog.schema.feature_spec) of the feature spec to get. */
  name?: string | undefined;
}

export interface GetKafkaConfigRequest {
  /** Name of the Kafka config to get. */
  name?: string | undefined;
}

export interface GetMaterializationSetRequest {
  /** The ID of the materialization set. */
  materializationSetId?: string | undefined;
}

export interface GetMaterializedFeatureRequest {
  /** The ID of the materialized feature. */
  materializedFeatureId?: string | undefined;
}

/** The request message for `GetOperation` method. */
export interface GetOperationRequest {
  /** The name of the operation resource. */
  name?: string | undefined;
}

/** Get a Stream by its full three-part name (catalog.schema.stream). */
export interface GetStreamRequest {
  /** Full three-part name (catalog.schema.stream) of the Stream to get. */
  name?: string | undefined;
}

/**
 * A Unity Catalog managed or foreign Iceberg table, in Iceberg v2 or v3 format.
 * Table identity, format, schema, and permissions are resolved through Unity Catalog.
 */
export interface IcebergTableSource {
  /** Full three-part name of the source table. May be omitted on reads when inaccessible. */
  fullName?: string | undefined;
  /**
   * A single WHERE clause to filter the Iceberg table before applying transformations.
   * The predicate is evaluated for each row.
   */
  filterCondition?: string | undefined;
  /**
   * A single SQL SELECT expression applied after filter_condition.
   * The expression must contain all required columns (e.g., "*, col_a + col_b AS col_c").
   * If transformation_sql is not provided, all columns of the Iceberg table are present in the DataSource dataframe.
   */
  transformationSql?: string | undefined;
  /**
   * Schema of the resulting dataframe after transformations, in Spark StructType JSON format (from df.schema.json()).
   * Required if transformation_sql is specified.
   * Example: {"type":"struct","fields":[{"name":"col_a","type":"integer","nullable":true,"metadata":{}},{"name":"col_c","type":"integer","nullable":true,"metadata":{}}]}
   */
  dataframeSchema?: string | undefined;
  /**
   * Optional date or ingestion-time pruning configuration. Exact event-time filters still apply.
   * Partition/event-time skew must be within the source's settling delay.
   */
  datePartition?: DatePartition | undefined;
}

/**
 * Configuration for the <Databricks>-managed ingestion pipeline.
 * Groups the ingestion destination (required) and optional backfill source.
 */
export interface IngestionConfig {
  /**
   * Destination for the <Databricks>-managed Delta table that holds an offline copy of the streaming data for querying and training.
   * This table contains both 1) forward-filled data from the Stream and 2) backfilled data from the BackfillSource (if provided).
   * This table is created and managed by <Databricks> and is deleted when the Stream is deleted.
   */
  ingestionDestination?: IngestionDestination | undefined;
  /**
   * A user-provided source for backfilling data. Historical data is used when creating a training set from streaming features linked to this Stream.
   * The backfill data stored in this location will be copied into the ingestion table for offline querying and training.
   * The schema for this source must match exactly that of the key and payload schemas specified for this Stream,
   * except that it may omit any columns listed in excluded_columns.
   */
  backfillSource?: BackfillSource | undefined;
  /**
   * Column paths used to identify duplicate rows during ingestion; only one row per
   * distinct combination of these values is kept. Use dot notation for nested fields
   * (e.g. `value.user_id`). Empty list means every column is compared.
   */
  deduplicationColumns?: string[] | undefined;
  /**
   * The ID of the SDP pipeline that continuously copies new events from the streaming source
   * into the ingestion Delta table.
   */
  ingestionPipelineId?: string | undefined;
  /** The ID of the Databricks Job that performs the forward-fill ingestion. */
  ingestionJobId?: bigint | undefined;
  /** The ID of the Databricks Job that performs the historical backfill of the ingestion Delta table. */
  backfillJobId?: bigint | undefined;
  /**
   * Custom tags to associate with this stream's managed ingestion. They are applied to the
   * ingestion pipeline and its forward-fill and backfill jobs, and forwarded to the underlying
   * compute as cluster tags, so ingestion cost can be attributed in the billing system tables.
   * These tags apply only to the managed ingestion compute; they are not applied to the Stream
   * entity itself, and are distinct from any Unity Catalog tags on the Stream.
   * A maximum of 25 tags is supported; keys and values are subject to the same limitations as
   * cluster tags.
   */
  tags?: Record<string, string> | undefined;
  /**
   * The ID of the budget policy used to attribute the serverless compute cost of this stream's
   * managed ingestion. If not specified, a default budget policy may be applied.
   */
  budgetPolicyId?: string | undefined;
}

/** Destination for the <Databricks>-managed Delta table that holds an offline copy of the streaming data for querying and training. */
export interface IngestionDestination {
  ingestionDestination?:
    | {
        $case: 'deltaTableName';
        /** The full three-part name (catalog, schema, name) of the Delta table to be created for ingestion. */
        deltaTableName: string;
      }
    | {
        $case: 'viewName';
        /**
         * The full three-part name (catalog, schema, name) of an existing view to use instead of
         * creating a Delta table. The view is dropped when the Stream is deleted.
         */
        viewName: string;
      }
    | undefined;
}

/** Binds a single UC function parameter to a source column. */
export interface InputBinding {
  /** Name of the UC function parameter. */
  parameter?: string | undefined;
  /** Source column whose value is passed for this parameter at execution time. */
  column?: string | undefined;
}

/**
 * The input that supplies a value. A value from the request comes from a Feature whose source is
 * a RequestSource.
 */
export interface InputReference {
  /** (-- Next ID: 2. --) */
  source?:
    | {
        $case: 'feature';
        /** Specifies another Feature whose output supplies the value. */
        feature: FeatureReference;
      }
    | undefined;
}

export interface JobContext {
  /** The job ID where this API invoked. */
  jobId?: bigint | undefined;
  /** The job run ID where this API was invoked. */
  jobRunId?: bigint | undefined;
}

export interface KafkaConfig {
  /**
   * Name that uniquely identifies this Kafka config within the metastore. This will be the identifier used from the Feature object to reference these configs for a feature.
   * Can be distinct from topic name.
   */
  name?: string | undefined;
  /** A comma-separated list of host/port pairs pointing to Kafka cluster. */
  bootstrapServers?: string | undefined;
  /** Options to configure which Kafka topics to pull data from. */
  subscriptionMode?: SubscriptionMode | undefined;
  /** Authentication configuration for connection to topics. */
  authConfig?: AuthConfig | undefined;
  /** Schema configuration for extracting message keys from topics. At least one of key_schema and value_schema must be provided. */
  keySchema?: SchemaConfig | undefined;
  /** Schema configuration for extracting message values from topics. At least one of key_schema and value_schema must be provided. */
  valueSchema?: SchemaConfig | undefined;
  /** Catch-all for miscellaneous options. Keys should be source options or Kafka consumer options (kafka.*) */
  extraOptions?: Record<string, string> | undefined;
  /**
   * A user-provided and managed source for backfilling data. Historical data is used when creating a training set from streaming features linked to this Kafka config.
   * In the future, a separate table will be maintained by <Databricks> for forward filling data.
   * The schema for this source must match exactly that of the key and value schemas specified for this Kafka config.
   */
  backfillSource?: BackfillSource | undefined;
  /**
   * Configuration for ingesting Kafka data into a <Databricks>-managed
   * Delta table.
   */
  ingestionConfig?: IngestionConfig | undefined;
}

export interface KafkaSource {
  /** Name of the Kafka source, used to identify it. This is used to look up the corresponding KafkaConfig object. Can be distinct from topic name. */
  name?: string | undefined;
  entityColumnIdentifiers?: ColumnIdentifier[] | undefined;
  timeseriesColumnIdentifier?: ColumnIdentifier | undefined;
  /** The filter condition applied to the source data before aggregation. */
  filterCondition?: string | undefined;
}

/** Kafka-specific configuration for a Stream. */
export interface KafkaStreamConfig {
  /** Options to configure which Kafka topics to pull data from. */
  subscriptionMode?: KafkaSubscriptionMode | undefined;
  /**
   * Optional Kafka source or consumer options, validated against a server-side
   * allowlist at request time. Allowed keys:
   * - `maxOffsetsPerTrigger`
   * - `startingOffsets`
   * - `includeHeaders`
   * - `kafka.request.timeout.ms`
   * - `kafka.session.timeout.ms`
   * - `kafka.max.partition.fetch.bytes`
   * The following keys are ingestion-only and are stripped before being forwarded to the materialization pipeline:
   * - `maxOffsetsPerTrigger`
   * - `startingOffsets`
   * Auth and connection details belong on the parent Stream's `connection_config`, not here.
   */
  extraOptions?: Record<string, string> | undefined;
}

/** Subscription mode for Kafka topic selection, matching standard Spark Structured Streaming options. */
export interface KafkaSubscriptionMode {
  /** These match the settings from https://spark.apache.org/docs/latest/streaming/structured-streaming-kafka-integration.html */
  subscriptionMode?:
    | {
        $case: 'assign';
        /**
         * A JSON string that contains the specific topic-partitions to consume from.
         * For example, for '{"topicA":[0,1],"topicB":[2,4]}', topicA's 0'th and 1st partitions will be consumed from.
         */
        assign: string;
      }
    | {
        $case: 'subscribe';
        /** A comma-separated list of Kafka topics to read from. For example, 'topicA,topicB,topicC'. */
        subscribe: string;
      }
    | {
        $case: 'subscribePattern';
        /** A regular expression matching topics to subscribe to. For example, 'topic.*' will subscribe to all topics starting with 'topic'. */
        subscribePattern: string;
      }
    | undefined;
}

/**
 * Kinesis-specific configuration for a Stream. For the underlying connector and its source
 * options, see the <Databricks> documentation on connecting to Amazon Kinesis
 * (https://docs.databricks.com/aws/en/connect/streaming/kinesis).
 */
export interface KinesisStreamConfig {
  /**
   * Identifies the Kinesis data stream(s) to read from. Set exactly one of stream_names or
   * stream_arns (identify the streams by name or by ARN, but not both). A single Stream may
   * read from one or more Kinesis streams.
   */
  streamIdentifier?:
    | {
        $case: 'streamNames';
        /** Kinesis stream names to read from. */
        streamNames: StreamNameList;
      }
    | {
        $case: 'streamArns';
        /** Kinesis stream ARNs to read from. */
        streamArns: StreamArnList;
      }
    | undefined;
  /**
   * Optional Kinesis source options, validated against a server-side allowlist at request time.
   * Allowed keys:
   * - `consumerMode`
   * - `consumerNamePrefix`
   * - `maxFetchRate`
   * - `minFetchPeriod`
   * - `maxFetchDuration`
   * - `maxRecordsPerFetch`
   * - `shardsPerTask`
   * - `fetchBufferSize`
   * - `shardFetchInterval`
   * `consumerMode` must be `efo` or `polling` (case-insensitive).
   * `maxRecordsPerFetch` applies only during ingestion and does not affect the materialization pipeline.
   * Auth and connection details belong on the parent Stream's `connection_config`, not here.
   */
  extraOptions?: Record<string, string> | undefined;
}

/** Returns the last N distinct values, ordered by the feature's timeseries column. */
export interface LastDistinctFunction {
  /** The input column from which the last N distinct values are returned. */
  input?: string | undefined;
  /** The number of distinct values to return. */
  n?: bigint | undefined;
  /** When true, rows whose input is NULL are skipped. */
  ignoreNulls?: boolean | undefined;
}

/** Returns the last value. */
export interface LastFunction {
  /** The input column from which the last value is returned. */
  input?: string | undefined;
  /** When true, rows whose input is NULL are skipped. */
  ignoreNulls?: boolean | undefined;
}

/** Returns the last N values, ordered by the feature's timeseries column. */
export interface LastNFunction {
  /** The input column from which the last N values are returned. */
  input?: string | undefined;
  /** The number of values to return. */
  n?: bigint | undefined;
  /** When true, rows whose input is NULL are skipped. */
  ignoreNulls?: boolean | undefined;
}

/** Lineage context information for tracking where an API was invoked. This will allow us to track lineage, which currently uses caller entity information for use across the Lineage Client and Observability in Lumberjack. */
export interface LineageContext {
  /** The notebook ID where this API was invoked. */
  notebookId?: bigint | undefined;
  /** Job context information including job ID and run ID. */
  jobContext?: JobContext | undefined;
}

/**
 * Request to list features. Listing is always scoped to a single catalog and schema;
 * catalog_name and schema_name are required.
 */
export interface ListFeaturesRequest {
  /** Pagination token to go to the next page based on a previous query. */
  pageToken?: string | undefined;
  /** The maximum number of results to return. */
  pageSize?: number | undefined;
  /** Name of parent catalog for features of interest. */
  catalogName?: string | undefined;
  /** Name of parent schema relative to its parent catalog. */
  schemaName?: string | undefined;
}

export interface ListFeaturesResponse {
  /** List of features. */
  features?: Feature[] | undefined;
  /** Pagination token to request the next page of results for this query. */
  nextPageToken?: string | undefined;
}

export interface ListKafkaConfigsRequest {
  /** Pagination token to go to the next page based on a previous query. */
  pageToken?: string | undefined;
  /** The maximum number of results to return. */
  pageSize?: number | undefined;
}

export interface ListKafkaConfigsResponse {
  /** List of Kafka configs. Schemas are not included in the response. */
  kafkaConfigs?: KafkaConfig[] | undefined;
  /** Pagination token to request the next page of results for this query. */
  nextPageToken?: string | undefined;
}

export interface ListMaterializedFeaturesRequest {
  /** Filter by feature name. If specified, only materialized features materialized from this feature will be returned. */
  featureName?: string | undefined;
  /** Pagination token to go to the next page based on a previous query. */
  pageToken?: string | undefined;
  /** The maximum number of results to return. Defaults to 100 if not specified. Cannot be greater than 1000. */
  pageSize?: number | undefined;
}

export interface ListMaterializedFeaturesResponse {
  /** List of materialized features. */
  materializedFeatures?: MaterializedFeature[] | undefined;
  /** Pagination token to request the next page of results for this query. */
  nextPageToken?: string | undefined;
}

/**
 * List Streams under a given parent.
 *
 * NOTE: Results are post-filtered by access permission on each stream's ingestion
 * table. This means:
 * - Returned results may be fewer than page_size (including zero)
 * - Page token points to next unfiltered batch, not next filtered batch, and may
 * point to an item that will be filtered out
 * - Callers should paginate until next_page_token is empty to retrieve all
 * accessible streams
 */
export interface ListStreamsRequest {
  /** Two-part name (catalog.schema) of the parent under which to list Streams. */
  parent?: string | undefined;
  /** The maximum number of results to return. */
  pageSize?: number | undefined;
  /** Pagination token to go to the next page based on a previous query. */
  pageToken?: string | undefined;
}

/**
 * Response to a ListStreamsRequest.
 *
 * NOTE: Results are post-filtered by access permission on each stream's ingestion
 * table. This means:
 * - Returned results may be fewer than page_size (including zero)
 * - Page token points to next unfiltered batch, not next filtered batch, and may
 * point to an item that will be filtered out
 * Callers should paginate until next_page_token is empty to retrieve all
 * accessible streams.
 */
export interface ListStreamsResponse {
  /** List of Streams. */
  streams?: Stream[] | undefined;
  /** Pagination token to request the next page of results for this query. */
  nextPageToken?: string | undefined;
}

/**
 * Looks up an upstream Feature using entity values bound from other Features or from the
 * request. When a binding is an array, such as the output of a SecondaryKeys Feature, returns
 * one value per position as an array aligned with that binding.
 * The Feature's source must be a FeatureViewSource that includes `feature` and every Feature
 * referenced in `entities`.
 * Currently, exactly one entity must be bound to a Feature: a SecondaryKeys Feature whose key has
 * the same name as that entity. Its target can be `feature` or another Feature. Every other entity
 * must be bound to a request column of the same name. Names are compared without struct prefixes,
 * so `user_id` matches `value.user_id`. A FeatureSpec can't also look up `feature` with all of its
 * entities supplied.
 */
export interface Lookup {
  /** The upstream Feature to look up. */
  feature?: FeatureReference | undefined;
  /**
   * One binding per entity column of the upstream Feature. Every entity column must be
   * bound exactly once.
   */
  entities?: EntityBinding[] | undefined;
}

/** Who to notify when a materialization run takes longer than `threshold`. */
export interface MaterializationDurationWarningNotification {
  /**
   * How long a run can take before the notification is sent, in whole seconds and greater than
   * zero.
   */
  threshold?: Temporal.Duration | undefined;
  /** Email addresses to notify. */
  emailAddresses?: string[] | undefined;
  /**
   * IDs of the notification destinations (for example Slack, Microsoft Teams, PagerDuty, or a
   * generic webhook) to notify.
   */
  destinationIds?: string[] | undefined;
}

/** Recipients to notify when a materialization run fails. */
export interface MaterializationFailureNotification {
  /** Email addresses to notify. */
  emailAddresses?: string[] | undefined;
  /**
   * IDs of the notification destinations (for example Slack, Microsoft Teams, PagerDuty, or a
   * generic webhook) to notify. Not supported for streaming materialized features.
   */
  destinationIds?: string[] | undefined;
}

/** Notifications for the jobs and pipelines that materialize features, one field per trigger. */
export interface MaterializationNotifications {
  /** Who to notify when a run succeeds. */
  onSuccess?: MaterializationSuccessNotification | undefined;
  /** Who to notify when a run fails. */
  onFailure?: MaterializationFailureNotification | undefined;
  /**
   * Who to notify when a run takes longer than a threshold. Not supported for streaming
   * materialized features.
   */
  onDurationWarning?: MaterializationDurationWarningNotification | undefined;
}

/** Progress of a requested run, which may materialize multiple members of the set. */
export interface MaterializationRunProgress {
  /** IDs of the materialized features assigned to this run when the operation was created. */
  materializedFeatureIds?: string[] | undefined;
  /** Current state of the requested run. */
  state?: MaterializationRunProgress_State | undefined;
  /** The failure, including a failure to submit the run. Present when `state` is `FAILED`. */
  error?: ApiError | undefined;
}

/** A group of materialized features created and managed as a single unit. */
export interface MaterializationSet {
  /** Server-assigned unique identifier for the materialization set. */
  materializationSetId?: string | undefined;
  /**
   * The materialized features in this set. Order is not significant.
   * An `UpdateMaterializationSet` request with `materialized_features` or `*`
   * in its update mask deletes omitted materialized features.
   */
  materializedFeatures?: MaterializedFeature[] | undefined;
}

/**
 * What a partly failed DeleteMaterializationSet got through, attached to the error so a caller can
 * tell which materialized feature members are gone and which ones still need attention. The set
 * itself is left in place whenever any member failed, so a retry can still find the members.
 */
export interface MaterializationSetDeletionProgress {
  /** Members that are no longer materialized, including any that were already gone. */
  deletedMaterializedFeatureIds?: string[] | undefined;
  /** Members that could not be deleted, one entry each. */
  failedMaterializedFeatures?: MaterializedFeatureChangeFailure[] | undefined;
}

/** Progress of a materialization set operation. */
export interface MaterializationSetOperationMetadata {
  /** Full names of the features the set materializes, one entry per feature. */
  featureFullNames?: string[] | undefined;
  /** Current state of the operation. */
  state?: MaterializationSetOperationMetadata_State | undefined;
  /** Time at which the operation was requested. */
  createTime?: Temporal.Instant | undefined;
  /** ID of the materialization set the operation targets. */
  materializationSetId?: string | undefined;
  /** Progress and outcomes specific to the operation type. Unset for creation. */
  progress?:
    | {
        $case: 'deletionProgress';
        /** Set by a `DeleteMaterializationSet` operation. */
        deletionProgress: MaterializationSetDeletionProgress;
      }
    | {
        $case: 'updateProgress';
        /** Set by an `UpdateMaterializationSet` operation. */
        updateProgress: MaterializationSetUpdateProgress;
      }
    | {
        $case: 'triggerProgress';
        /** Set by a `TriggerMaterializationSet` operation. */
        triggerProgress: MaterializationSetTriggerProgress;
      }
    | undefined;
}

/**
 * Progress and outcomes of the runs requested by `TriggerMaterializationSet`.
 * Run outcomes are read from Jobs, including after the operation finishes. If Jobs no longer
 * provides a run's status, reading the operation returns a status-read error.
 *
 * Once all requested runs have finished, the operation fails if any run failed. Otherwise,
 * it is cancelled if any run was cancelled, and succeeds if all runs succeeded.
 */
export interface MaterializationSetTriggerProgress {
  /** One entry per requested run, including runs that fail or are cancelled before submission. */
  runs?: MaterializationRunProgress[] | undefined;
  /**
   * The requested materialization time at millisecond precision.
   * Unset if no time was specified in the request.
   */
  materializationTime?: Temporal.Instant | undefined;
}

/** Progress and outcomes of an `UpdateMaterializationSet` operation. */
export interface MaterializationSetUpdateProgress {
  /** IDs of materialized features whose mutable state was updated. */
  updatedMaterializedFeatureIds?: string[] | undefined;
  /** IDs of materialized features that were deleted. */
  deletedMaterializedFeatureIds?: string[] | undefined;
  /** Materialized features that could not be updated or deleted, one entry each. */
  failedMaterializedFeatures?: MaterializedFeatureChangeFailure[] | undefined;
}

/** Recipients to notify when a materialization run succeeds. */
export interface MaterializationSuccessNotification {
  /** Email addresses to notify. */
  emailAddresses?: string[] | undefined;
  /**
   * IDs of the notification destinations (for example Slack, Microsoft Teams, PagerDuty, or a
   * generic webhook) to notify. Not supported for streaming materialized features.
   */
  destinationIds?: string[] | undefined;
}

/** A materialized feature represents a feature that is continuously computed and stored. */
export interface MaterializedFeature {
  /** Server-assigned unique identifier for the materialized feature. */
  materializedFeatureId?: string | undefined;
  /** The full name of the feature in Unity Catalog. */
  featureName?: string | undefined;
  /**
   * (-- The destination configs are deliberately IMMUTABLE: an API review settled that a
   * materialization cannot be retargeted in place, so a destination change recreates it. --)
   */
  destination?:
    | {
        $case: 'offlineStoreConfig';
        /**
         * Destination for writing feature values to an offline Delta table. The resulting table is
         * returned as `table_name`.
         */
        offlineStoreConfig: OfflineStoreConfig;
      }
    | {
        $case: 'onlineStoreConfig';
        /**
         * Destination for writing feature values to an online Lakebase table. The resulting table is
         * returned as `table_name`.
         */
        onlineStoreConfig: OnlineStoreConfig;
      }
    | undefined;
  /** The fully qualified Unity Catalog path to the table containing the materialized feature (Delta table or Lakebase table). Output only. */
  tableName?: string | undefined;
  /** Deprecated: This legacy pipeline setting does not control batch job scheduling. */
  pipelineScheduleState?: MaterializedFeature_PipelineScheduleState | undefined;
  /**
   * The timestamp when the pipeline last ran and updated the materialized feature values.
   * If the pipeline has not run yet, this field will be null.
   */
  lastMaterializationTime?: Temporal.Instant | undefined;
  cronSchedule?: string | undefined;
  /** True if this is an online materialized feature. False if it is an offline materialized feature. */
  isOnline?: boolean | undefined;
  /** The trigger configuration for the materialization pipeline. */
  trigger?:
    | {
        $case: 'cronScheduleTrigger';
        /** A cron-based schedule trigger for batch materialization. */
        cronScheduleTrigger: CronSchedule;
      }
    | {
        $case: 'tableTrigger';
        /** A trigger that starts batch materialization when the upstream source table changes. */
        tableTrigger: TableTrigger;
      }
    | {
        $case: 'streamingMode';
        /**
         * The Structured Streaming trigger mode used for materialization. Real-time mode (RTM) targets
         * sub-second latency for operational workloads; micro-batch mode (MBM) favors cost efficiency
         * for ETL and analytics workloads.
         */
        streamingMode: StreamingMode;
      }
    | {
        $case: 'externalTrigger';
        /**
         * A trigger that disables automatic materialization, including the initial run
         * at creation. Runs are instead triggered through the `TriggerMaterializationSet`
         * API. Supported only for batch materializations in a materialization set.
         */
        externalTrigger: ExternalTrigger;
      }
    | undefined;
  /** Name of the latest backfill operation on this materialized feature. Format: operations/{operation_id}. */
  latestBackfillOperation?: string | undefined;
  /**
   * Custom tags to associate with this materialization. They are applied to the materialization
   * job (for batch features) or pipeline (for streaming features) and forwarded to the underlying
   * compute as cluster tags, so materialization cost can be attributed in the billing system
   * tables. These tags apply only to the materialization compute; they are not applied to the
   * Unity Catalog Feature resource itself, whose tags are managed separately through the Unity
   * Catalog tagging API. A maximum of 25 tags is supported; keys and values are subject to the
   * same limitations as cluster tags.
   */
  tags?: Record<string, string> | undefined;
  /**
   * The ID of the budget policy used to attribute the serverless compute cost of this
   * materialization. If not specified, a default budget policy may be applied.
   */
  budgetPolicyId?: string | undefined;
  /** The ID of the pipeline that materializes this feature. This is only present for streaming features. */
  pipelineId?: string | undefined;
  /** The ID of the job that materializes the feature. This is present for both batch and streaming features. */
  jobId?: bigint | undefined;
  /**
   * Notification configuration around the lifecycle of the job or pipeline that materializes
   * this feature. Features which are materialized in the same pipeline will share the same
   * notification.
   */
  notifications?: MaterializationNotifications | undefined;
  /**
   * The ID of the materialization set containing this materialized feature.
   * Unset for a materialized feature that is not part of a set.
   */
  materializationSetId?: string | undefined;
  /** Operations associated with this materialized feature. */
  operations?: MaterializedFeatureOperations | undefined;
}

/** Why one materialization set member could not be changed. */
export interface MaterializedFeatureChangeFailure {
  /** The member that could not be changed. */
  materializedFeatureId?: string | undefined;
  /** Databricks error code name of the failure, for example "RESOURCE_CONFLICT". */
  errorCode?: string | undefined;
  /** The failure's message. */
  message?: string | undefined;
}

/** References to operations on a materialized feature. */
export interface MaterializedFeatureOperations {
  /** Name of the latest entity purge operation. Format: operations/{operation_id}. */
  latestEntityPurgeOperation?: string | undefined;
}

/** Computes the maximum value. */
export interface MaxFunction {
  /** The input column from which the maximum is computed. */
  input?: string | undefined;
}

/** Computes the minimum value. */
export interface MinFunction {
  /** The input column from which the minimum is computed. */
  input?: string | undefined;
}

/**
 * Mutual-TLS (mTLS) authentication configuration. The keystore (client certificate +
 * private key) and truststore (CAs trusted to verify the broker) live as JKS files on
 * Unity Catalog volumes, with their passwords stored in <Databricks> secret scopes. This
 * matches the SSL setup pattern documented at
 * https://docs.databricks.com/en/connect/streaming/kafka/authentication#use-ssl-to-connect-databricks-to-kafka.
 */
export interface MtlsConfig {
  /**
   * Unity Catalog volume path to the JKS keystore file containing the client certificate
   * and private key. e.g. "/Volumes/<catalog>/<schema>/<volume>/client.jks". The
   * materialization compute must have read permission on this volume.
   */
  keystoreLocation?: string | undefined;
  /** Secret-scope reference for the JKS keystore password. */
  keystorePasswordRef?: SecretScopeReference | undefined;
  /**
   * Secret-scope reference for the private key password. Often the same value as the
   * keystore password (keytool's default), but provided as a separate field because
   * Apache Kafka requires it as a distinct option (kafka.ssl.key.password).
   */
  keyPasswordRef?: SecretScopeReference | undefined;
  /**
   * Unity Catalog volume path to the JKS truststore file containing the CA certificate(s)
   * trusted to verify the Kafka broker's server certificate.
   * e.g. "/Volumes/<catalog>/<schema>/<volume>/truststore.jks".
   */
  truststoreLocation?: string | undefined;
  /** Secret-scope reference for the JKS truststore password. */
  truststorePasswordRef?: SecretScopeReference | undefined;
  /**
   * Set to true only when the broker certificate's SAN intentionally does not match
   * the connection endpoint — for example when reaching the cluster through a
   * PrivateLink endpoint whose DNS name is not in the broker certificate. Skipping
   * the hostname check removes a defense against man-in-the-middle attacks; do not
   * enable casually. mTLS client authentication is unaffected by this option.
   *
   * See the Apache Kafka SSL security guide for background on this check:
   * https://kafka.apache.org/42/security/encryption-and-authentication-using-ssl/#host-name-verification
   */
  disableHostnameVerification?: boolean | undefined;
}

/** Configuration for offline store destination. */
export interface OfflineStoreConfig {
  /** The Unity Catalog catalog name. */
  catalogName?: string | undefined;
  /** The Unity Catalog schema name. */
  schemaName?: string | undefined;
  /**
   * Prefix for Unity Catalog table name.
   * The materialized feature will be stored in a table with this prefix and a generated postfix.
   */
  tableNamePrefix?: string | undefined;
}

/** Configuration for online store destination. */
export interface OnlineStoreConfig {
  /**
   * The Unity Catalog catalog name. This name is also used as the Lakebase logical database name.
   * Quoting is handled by the backend where needed, do not pre-quote it.
   */
  catalogName?: string | undefined;
  /**
   * The Unity Catalog schema name. This name is also used as the Lakebase schema name under the database.
   * Quoting is handled by the backend where needed, do not pre-quote it.
   */
  schemaName?: string | undefined;
  /**
   * Prefix for Unity Catalog table name.
   * The materialized feature will be stored in a Lakebase table with this prefix and a generated postfix.
   */
  tableNamePrefix?: string | undefined;
  /** The name of the target online store. */
  onlineStoreName?: string | undefined;
  /** Read optimizations for the online table. */
  servingOptimizations?: OnlineStoreConfig_ServingOptimizations | undefined;
}

/**
 * How the online table is tuned for the reads it will serve. Only supported for streaming
 * materializations.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface OnlineStoreConfig_ServingOptimizations {
  /**
   * Adds a covering index so SecondaryKeys Features can read all of an entity's rows from the
   * index alone. The index holds every Feature value, so Postgres's index limits apply: at most
   * 32 key and value columns in total, and Features with ARRAY, MAP, STRUCT,
   * APPROX_COUNT_DISTINCT or APPROX_PERCENTILE values cannot be materialized to a table with this
   * optimization.
   */
  secondaryKeyIndex?: boolean | undefined;
}

/**
 * This resource represents a long-running operation that is the result of a
 * network API call.
 */
export interface Operation {
  /**
   * The server-assigned name, which is only unique within the same service that
   * originally returns it. If you use the default HTTP mapping, the
   * `name` should be a resource name ending with `operations/{unique_id}`.
   */
  name?: string | undefined;
  /**
   * Service-specific metadata associated with the operation.  It typically
   * contains progress information and common metadata such as create time.
   * Some services might not provide such metadata.
   */
  metadata?: Record<string, unknown> | undefined;
  /**
   * If the value is `false`, it means the operation is still in progress.
   * If `true`, the operation is completed, and either `error` or `response` is
   * available.
   */
  done?: boolean | undefined;
  /**
   * The operation result, which can be either an `error` or a valid `response`.
   * If `done` == `false`, neither `error` nor `response` is set.
   * If `done` == `true`, exactly one of `error` or `response` can be set.
   * Some services might not provide the result.
   */
  result?:
    | {
        $case: 'error';
        /** The error result of the operation in case of failure or cancellation. */
        error: ApiError;
      }
    | {
        $case: 'response';
        /** The normal, successful response of the operation. */
        response: Record<string, unknown>;
      }
    | undefined;
}

/** Pip requirements to install in a serving container. */
export interface PipRequirements {
  /** Pip requirement strings (PEP 508) or UC Volume whl paths (/Volumes/...). */
  requirements?: string[] | undefined;
}

/**
 * A Protocol Buffer schema paired with the name of the message within it that describes the
 * Kafka payload. A .proto file may declare multiple messages; message_name disambiguates.
 */
export interface ProtoSchemaSpec {
  /**
   * The raw .proto file text (proto2 and proto3 syntax supported, see
   * https://protobuf.dev/programming-guides/proto3/ and https://protobuf.dev/programming-guides/proto2/).
   */
  schemaText?: string | undefined;
  /**
   * The fully-qualified name of the message within schema_text that describes the Kafka payload
   * (e.g. "Event" or "com.example.Event" if schema_text declares a package). Identifies which
   * message is used to decode each Kafka record — a .proto file may declare multiple messages
   * but only one represents the payload. Must not be empty.
   */
  messageName?: string | undefined;
}

/** Progress and configuration for a feature entity purge. */
export interface PurgeFeatureEntitiesMetadata {
  /** Fully qualified names of the features targeted by the purge. */
  features?: string[] | undefined;
  /** Fully qualified name of the Unity Catalog Delta table containing the entity keys to purge. */
  entitiesTable?: string | undefined;
  /** Version of the entities table used by the purge. */
  entitiesTableVersion?: string | undefined;
  /** Time at which the purge operation was created. */
  createTime?: Temporal.Instant | undefined;
  /** Current state of the purge operation. */
  state?: PurgeFeatureEntitiesMetadata_State | undefined;
  /** ID of the job that executes this purge. */
  jobId?: bigint | undefined;
  /** Whether this purge deletes matching rows instead of setting feature values to null. */
  deleteRows?: boolean | undefined;
}

/** Request to purge materialized feature values for entities listed in a Unity Catalog Delta table. */
export interface PurgeFeatureEntitiesRequest {
  /**
   * Fully qualified names of the features to purge. At least one nonempty feature name is required.
   * A request may contain at most 500 features; submit additional features in separate requests.
   * Duplicate features are rejected.
   */
  features?: string[] | undefined;
  /** Source of the entity keys to purge. */
  entities?:
    | {
        $case: 'entitiesTable';
        /**
         * Fully qualified name of the Unity Catalog Delta table containing the entity keys to purge.
         * The table may contain a subset of each feature's entity-key columns. A partial key match
         * deletes all feature rows matching the provided key values. Non-key columns are rejected;
         * null key values are allowed.
         */
        entitiesTable: string;
      }
    | undefined;
  /** Optional UUID4 idempotency token for the request. */
  requestId?: string | undefined;
  /**
   * Custom tags to associate with this purge. They are applied to the purge job and forwarded to
   * the underlying compute as Databricks resource tags, so purge cost can be attributed in the
   * billing system tables. These tags apply only to the purge compute; they are not applied to the
   * Unity Catalog Feature resources themselves, whose tags are managed separately through the Unity
   * Catalog tagging API. A maximum of 25 tags is supported; keys and values are subject to the same
   * limitations as Databricks resource tags.
   */
  tags?: Record<string, string> | undefined;
  /**
   * The budget policy ID, in UUID format, used to attribute the serverless compute cost of this
   * purge. If not specified, a default budget policy may be applied.
   */
  budgetPolicyId?: string | undefined;
  /**
   * If false feature values are set to null on purge but rows are not deleted. If true then the full rows containing entities are deleted. Defaults to false.
   * When true, the request must include every feature which shares the same `table_name` property in their MaterializedFeature.
   * Features from multiple tables may be included if all features materialized in each table are included.
   */
  deleteRows?: boolean | undefined;
}

/** Result of a completed feature entity purge. */
export interface PurgeFeatureEntitiesResponse {
  /** Metadata about the purge operation. */
  metadata?: PurgeFeatureEntitiesMetadata | undefined;
  /** Per-feature purge results. */
  results?: PurgeFeatureEntitiesResult[] | undefined;
  /** State of the purge operation. */
  state?: PurgeFeatureEntitiesMetadata_State | undefined;
  /** Operation-level error, if the purge failed outside an individual feature target. */
  error?: ApiError | undefined;
}

/** Result of purging one feature. */
export interface PurgeFeatureEntitiesResult {
  /** Fully qualified name of the feature that was purged. */
  feature?: string | undefined;
  /** State of the offline purge for this feature. */
  offlineState?: PurgeFeatureEntitiesResult_State | undefined;
  /** State of the online purge for this feature. */
  onlineState?: PurgeFeatureEntitiesResult_State | undefined;
  /** Error encountered while purging this feature, if any. */
  error?: ApiError | undefined;
}

/** An output name for a looked-up feature. */
export interface RenameOutput {
  /** Name of the feature in the feature table. */
  feature?: string | undefined;
  /** Output name for the feature. */
  output?: string | undefined;
}

/** A request-time data source whose value is provided at inference time: offline batch scoring or online serving endpoint */
export interface RequestSource {
  /** The schema describing the request-time fields. */
  schema?:
    | {
        $case: 'flatSchema';
        /** A flat schema with scalar-typed fields only. */
        flatSchema: FlatSchema;
      }
    | {
        $case: 'dataframeSchema';
        /**
         * A schema containing scalar or nested fields, in Spark StructType JSON format
         * (from df.schema.json()). This preserves field, array-element, and map-value nullability.
         */
        dataframeSchema: string;
      }
    | undefined;
}

/** A rolling time window with an optional non-negative delay. */
export interface RollingWindow {
  /**
   * The duration of the rolling window. Must be positive when set; absent means lifetime
   * (aggregate over the entity's entire history).
   */
  windowDuration?: Temporal.Duration | undefined;
  /**
   * Non-negative analytic lag that evaluates the window this far in the past. Use this for timing
   * variations unrelated to source lateness, such as a 30-day count as of one week ago. If unset,
   * the analytic lag is zero. It composes with source.lateness when both are set.
   */
  delay?: Temporal.Duration | undefined;
}

/**
 * A sawtooth window served via the hybrid batch + streaming path. The batch pipeline maintains
 * daily partial aggregates for the bulk of the window while the streaming pipeline maintains the
 * most recent day(s), and serving merges them on read. Same field shape as RollingWindow, but a
 * distinct type so the control plane can explicitly identify hybrid (sawtooth) features rather
 * than inferring hybrid behavior from window_duration.
 */
export interface SawtoothWindow {
  /**
   * The duration of the window. Must be positive and span more than twice the step (two days at
   * the default 24h step) when set, so that both the batch (N-1 day) and stale-path (N-2 day)
   * partial aggregates are well defined. The duration need not be a whole number of days (e.g. 3
   * days 15 minutes is allowed). Absent means lifetime (aggregate over the entity's entire
   * history).
   */
  windowDuration?: Temporal.Duration | undefined;
  /** Delay is not currently supported for Sawtooth windows. */
  delay?: Temporal.Duration | undefined;
  /**
   * How often the batch-computed part of the window refreshes. The served window covers between
   * window_duration - step_duration and window_duration of data. Must be one of 1h, 2h, 3h, 4h,
   * 6h, 8h, 12h or 24h, and window_duration must be more than twice the step. Defaults to 24h.
   */
  stepDuration?: Temporal.Duration | undefined;
  /** How the step is chosen. The value is returned exactly as it was sent at creation. */
  stepPolicy?: SawtoothWindow_StepPolicy | undefined;
  /**
   * The step in use, resolved when the feature was created. Always populated on read. Features
   * created before this field existed report their step_duration, or 24 hours when that is unset.
   */
  effectiveStepDuration?: Temporal.Duration | undefined;
  /**
   * When serving switches to a step's batch value, relative to the start of that step; before then
   * it serves the previous step's. Resolved from effective_step_duration on every read: 18 hours
   * for a 24-hour step. Training sets use it to match serving.
   */
  refreshCutoffOffset?: Temporal.Duration | undefined;
}

export interface SchemaConfig {
  schema?:
    | {
        $case: 'jsonSchema';
        /** Schema of the JSON object in standard IETF JSON schema format (https://json-schema.org/). */
        jsonSchema: string;
      }
    | {
        $case: 'avroSchema';
        /** Avro schema in JSON format (https://avro.apache.org/docs/current/specification/). */
        avroSchema: string;
      }
    | {
        $case: 'protoSchema';
        /** Protocol Buffer schema with its payload message name. */
        protoSchema: ProtoSchemaSpec;
      }
    | undefined;
}

/**
 * Schema locator for one side (payload or key) of a message.
 * Identifies which schema to use in the schema registry and the serialization format.
 */
export interface SchemaLocator {
  /** Registry-specific schema locator. */
  registrySchema?:
    | {
        $case: 'confluentSchema';
        /** Confluent Schema Registry schema locator. */
        confluentSchema: SchemaLocator_ConfluentSchema;
      }
    | undefined;
  /** Serialization format for this schema. */
  format?: SchemaLocator_Format | undefined;
}

/**
 * Confluent Schema Registry schema locator.
 * The value to provide for `subject` depends on the naming strategy configured in your registry:
 * - TopicNameStrategy (default): "{topic}-key" or "{topic}-value"
 * e.g. for topic "transactions" use "transactions-value" for the payload and "transactions-key" for the key.
 * - RecordNameStrategy: the fully-qualified record name
 * e.g. "com.example.Payment" for Avro, the bare message name (without package) for Protobuf,
 * or the `title` field value for JSON.
 * - TopicRecordNameStrategy: "{topic}-{fully-qualified-record-name}"
 * e.g. "transactions-com.example.Payment".
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SchemaLocator_ConfluentSchema {
  /** The Confluent schema registry subject name. */
  subject?: string | undefined;
}

/** Configuration for resolving a Stream's schema from an external schema registry (e.g. Confluent). */
export interface SchemaRegistryConfig {
  /** A Schema Registry UC Connection object. */
  ucConnection?: string | undefined;
  /**
   * Reference to the schema registry API secret in a <Databricks> secret scope.
   * Set this only if required for authentication for the schema registry.
   */
  apiSecretRef?: SecretScopeReference | undefined;
  /**
   * Schema locator for the message payload. For Kafka this is the value.
   * At least one of payload_schema_locator or key_schema_locator must be set.
   */
  payloadSchemaLocator?: SchemaLocator | undefined;
  /**
   * Schema locator for the message key. Only used for Kafka streams.
   * At least one of payload_schema_locator or key_schema_locator must be set.
   */
  keySchemaLocator?: SchemaLocator | undefined;
}

/** A Spark Declarative Pipeline (SDP) data source. */
export interface SdpSource {
  /**
   * The ID of the Spark Declarative Pipeline that Feature Store runs to produce this source, before
   * each materialization or backfill. The pipeline must already exist when the feature is created,
   * and you need CAN_RUN, CAN_MANAGE, or owner permission on it. It doesn't need to have run yet.
   * Deleting the feature doesn't delete the pipeline. If the pipeline is deleted, this field reads
   * back empty. Required.
   */
  pipelineId?: string | undefined;
  /**
   * The full three-part (catalog, schema, table) name of the pipeline's output table to read from.
   * The table doesn't need to exist until the pipeline first runs. Required.
   */
  outputTable?: string | undefined;
  /**
   * The full three-part names of the tables the pipeline reads from. Required to materialize this
   * feature with a TableTrigger, which starts a run when these tables update. Each table must exist
   * when the feature is created. Feature Store doesn't confirm that the pipeline reads from these
   * tables. At most 25 tables.
   */
  inputTables?: string[] | undefined;
  /**
   * State tracking pipeline execution and output table validation. PENDING until the pipeline
   * has run at least once and created the output table; then RESOLVED on success, or ERROR on failure.
   */
  pipelineState?: SdpSourceState | undefined;
  /** Single WHERE clause to filter the pipeline's output table before applying transformations. Will be row-wise evaluated, so should only include conditionals and projections. */
  filterCondition?: string | undefined;
  /**
   * A single SQL SELECT expression applied after filter_condition.
   * Should contain all the columns needed (eg. "SELECT *, col_a + col_b AS col_c FROM x.y.z WHERE col_a > 0" would have `transformation_sql` "*, col_a + col_b AS col_c")
   * If transformation_sql is not provided, all columns of the pipeline's output table are present in the DataSource dataframe.
   */
  transformationSql?: string | undefined;
  /**
   * Schema of the resulting dataframe after transformations, in Spark StructType JSON format (from df.schema.json()).
   * Required if transformation_sql is specified.
   * Example: {"type":"struct","fields":[{"name":"col_a","type":"integer","nullable":true,"metadata":{}},{"name":"col_c","type":"integer","nullable":true,"metadata":{}}]}
   */
  dataframeSchema?: string | undefined;
  /**
   * Optional date or ingestion-time pruning configuration for the output table.
   * Exact event-time filters still apply. Retained even before the output table exists.
   * Partition/event-time skew must be within the source's settling delay.
   */
  datePartition?: DatePartition | undefined;
}

/**
 * Returns the values of one entity column that an upstream Feature has stored for the
 * request's other entity columns, as an array. For example, given a Feature with entities
 * (user_id, ad_id), returns the ad_ids stored for the requested user_id.
 * The Feature's source must be a FeatureViewSource that includes `feature`.
 */
export interface SecondaryKeys {
  /** The upstream Feature whose stored keys are selected. */
  feature?: FeatureReference | undefined;
  /**
   * The entity column of the upstream Feature to return values for. It is not supplied
   * by the request.
   */
  key?: string | undefined;
  /**
   * Maximum number of keys to return per entity, in primary key order. Must not exceed the
   * workspace limit.
   */
  maxKeys?: bigint | undefined;
}

/** Reference to an entry in a <Databricks> secret scope. */
export interface SecretScopeReference {
  /** The <Databricks> secret scope name. */
  scope?: string | undefined;
  /** The key within the scope. */
  key?: string | undefined;
}

export interface SlidingWindow {
  /**
   * The duration of the sliding window. Must be positive when set; absent means lifetime
   * (aggregate over the entity's entire history).
   */
  windowDuration?: Temporal.Duration | undefined;
  /** The slide duration (interval by which windows advance, must be positive and less than duration). */
  slideDuration?: Temporal.Duration | undefined;
  /**
   * Non-negative analytic lag that evaluates the window this far in the past. Use this for timing
   * variations unrelated to source lateness, such as a 30-day count as of one week ago. If unset,
   * the analytic lag is zero. It composes with source.lateness when both are set.
   */
  delay?: Temporal.Duration | undefined;
  /**
   * Non-negative phase shift from the default midnight UTC alignment. For example, offset=22h on
   * a 24h slide produces boundaries at 22:00 UTC (17:00 New York in standard time) instead of
   * midnight UTC. If unset, the offset is zero. Must be shorter than slide_duration (and therefore
   * window_duration).
   */
  offset?: Temporal.Duration | undefined;
}

/** Configures when event-time data from this source is considered complete for a Feature. */
export interface SourceLateness {
  /**
   * Non-negative time to wait after a window ends before treating its source data as complete.
   * Training shifts the eligible evaluation time backwards by this duration so it does not join
   * data that would still have been settling online. Materialization waits for the duration to
   * elapse before publishing the window. If unset, source data is considered settled immediately.
   */
  settlingDelay?: Temporal.Duration | undefined;
}

/** Computes the population standard deviation. */
export interface StddevPopFunction {
  /**
   * The input column from which the population standard deviation is computed. For Kafka sources,
   * use dot-prefixed path notation (e.g., "value.amount"). For nested fields, the leaf node name is used.
   * Colon-prefixed notation (e.g., "value:amount") is supported for backwards
   * compatibility but is deprecated; migrate to dot notation.
   */
  input?: string | undefined;
}

/** Computes the sample standard deviation. */
export interface StddevSampFunction {
  /** The input column from which the sample standard deviation is computed. */
  input?: string | undefined;
}

/**
 * A Stream is a governed UC entity representing an external streaming data source.
 * The source_config field determines the streaming platform source (e.g. Kafka, Kinesis).
 */
export interface Stream {
  /** Full three-part (catalog.schema.stream) name of the stream. */
  name?: string | undefined;
  /** User-provided description. */
  description?: string | undefined;
  /** Source-specific configuration. Determines the streaming platform source. */
  sourceConfig?: StreamSourceConfig | undefined;
  /** Specifies how to connect and authenticate to the stream platform. */
  connectionConfig?: StreamConnectionConfig | undefined;
  /**
   * Schema definitions for the stream, provided either directly on the Stream or
   * resolved from an external schema registry through a UC Connection.
   */
  schemaConfig?: StreamSchemaConfig | undefined;
  /** Configuration for streaming data ingestion: the managed table storing an offline copy of forward fill data and optional historical backfill. */
  ingestionConfig?: IngestionConfig | undefined;
  /**
   * Optional SQL predicate to filter which record types from a streaming channel (e.g. a topic for Kafka) belong to this Stream.
   * Events that do not match are not written to the ingestion table and are not used in materialization.
   * Example: "value.event_type = 'transaction'".
   */
  recordTypeFilter?: string | undefined;
  /**
   * Column paths (dot notation, e.g. "value.email" for Kafka) to drop.
   * A path may reference a struct, in which case all of its nested fields are dropped (e.g. "value.address" drops "value.address.city" and "value.address.zip").
   * These columns are not written to the ingestion table and cannot be referenced by any feature.
   * They are dropped from ingestion, backfill, and materialization.
   * For direct schemas, each column must exist in the relevant key or payload schema. With a schema registry, a column can be excluded before it exists.
   * A column cannot also be a deduplication column in the ingestion_config.
   */
  excludedColumns?: string[] | undefined;
  /** Time at which this Stream was created. */
  createTime?: Temporal.Instant | undefined;
  /** Username of the Stream creator. */
  createdBy?: string | undefined;
  /** Time at which this Stream was last modified. */
  updateTime?: Temporal.Instant | undefined;
  /** Username of user who last modified the Stream. */
  updatedBy?: string | undefined;
  /**
   * Indicates whether the principal is limited to retrieving metadata for the
   * associated object through the BROWSE privilege when include_browse is enabled in the request.
   */
  browseOnly?: boolean | undefined;
}

/** A list of Kinesis stream ARNs to read from. */
export interface StreamArnList {
  /**
   * Kinesis stream ARNs to read from. For example,
   * 'arn:aws:kinesis:us-west-2:111122223333:stream/stream-a'.
   */
  arns?: string[] | undefined;
}

/** Specifies how to connect and authenticate to the stream platform. */
export interface StreamConnectionConfig {
  connectionConfig?:
    | {
        $case: 'ucConnectionName';
        /**
         * Name of an existing UC Connection for stream platform access.
         * Must be the correct type for the streaming platform (e.g. a Kafka Connection for a Kafka
         * Stream, or a Kinesis Connection for a Kinesis Stream).
         */
        ucConnectionName: string;
      }
    | {
        $case: 'directMtlsConfig';
        /** Direct mTLS configuration for stream platform access. */
        directMtlsConfig: DirectMtlsConfig;
      }
    | undefined;
}

/** A list of Kinesis stream names to read from. */
export interface StreamNameList {
  /** Kinesis stream names to read from. */
  names?: string[] | undefined;
}

/**
 * Schema definitions for the stream.
 * Feature store supports both direct schemas and schema registries.
 */
export interface StreamSchemaConfig {
  schemaConfig?:
    | {
        $case: 'directSchemas';
        /** Schema definitions provided directly on the Stream. */
        directSchemas: DirectSchemas;
      }
    | {
        $case: 'schemaRegistryConfig';
        /** Resolve schemas from an external schema registry. */
        schemaRegistryConfig: SchemaRegistryConfig;
      }
    | undefined;
}

/** A Stream entity used as a data source for a feature. */
export interface StreamSource {
  /** Three-part full name of the Stream (catalog.schema.stream). */
  fullName?: string | undefined;
  /** The filter condition applied to the source data before aggregation. */
  filterCondition?: string | undefined;
  /**
   * The pipeline runs these SQL statements immediately after conversion into
   * the schema specified on the Stream object.
   */
  transformationSql?: string | undefined;
  /**
   * Schema of the resulting dataframe after transformations, in Spark StructType
   * JSON format (from df.schema.json()).
   * Any subsequent functions operate against this dataframe.
   */
  dataframeSchema?: string | undefined;
  /**
   * Optional date or ingestion-time pruning configuration. Exact event-time filters still apply.
   * Partition/event-time skew must be within the source's settling delay.
   */
  datePartition?: DatePartition | undefined;
}

/** Source-specific configuration. Determines the streaming platform source. */
export interface StreamSourceConfig {
  sourceConfig?:
    | {
        $case: 'kafkaStreamConfig';
        /** Configuration for Apache Kafka streams. */
        kafkaStreamConfig: KafkaStreamConfig;
      }
    | {
        $case: 'kinesisStreamConfig';
        /** Configuration for AWS Kinesis Data Streams. */
        kinesisStreamConfig: KinesisStreamConfig;
      }
    | undefined;
}

/** The streaming mode configuration for a streaming materialization pipeline. */
export interface StreamingMode {
  /** The type of streaming mode used by the materialization pipeline. */
  mode?: StreamingMode_StreamingModeType | undefined;
  /**
   * The desired data freshness for feature materialization, expressed as a
   * duration string (e.g. "1 minute").
   */
  freshnessTarget?: string | undefined;
  /**
   * Number of shuffle partitions for streaming materialization of this feature.
   * Higher values process high-throughput features with more parallelism at higher compute cost.
   * Materialized features which are computed together will use the largest value set among them.
   */
  shufflePartitions?: number | undefined;
  /**
   * Maximum rows per second written to the online store by this feature's streaming flow. Unset
   * means no cap. Rolling-window and sawtooth-window aggregation features support it on their
   * streaming leg; column-selection features do not.
   * Materialized features which are computed together use the smallest value set among them.
   */
  maxRowsPerSecond?: number | undefined;
}

/** Deprecated: Use KafkaSubscriptionMode instead. */
export interface SubscriptionMode {
  /** These match the settings from https://spark.apache.org/docs/latest/streaming/structured-streaming-kafka-integration.html */
  subscriptionMode?:
    | {
        $case: 'assign';
        /**
         * A JSON string that contains the specific topic-partitions to consume from.
         * For example, for '{"topicA":[0,1],"topicB":[2,4]}', topicA's 0'th and 1st partitions will be consumed from.
         */
        assign: string;
      }
    | {
        $case: 'subscribe';
        /** A comma-separated list of Kafka topics to read from. For example, 'topicA,topicB,topicC'. */
        subscribe: string;
      }
    | {
        $case: 'subscribePattern';
        /** A regular expression matching topics to subscribe to. For example, 'topic.*' will subscribe to all topics starting with 'topic'. */
        subscribePattern: string;
      }
    | undefined;
}

/** Computes the sum of values. */
export interface SumFunction {
  /**
   * The input column from which the sum is computed. For Kafka sources, use dot-prefixed path
   * notation (e.g., "value.amount"). For nested fields, the leaf node name is used.
   * Colon-prefixed notation (e.g., "value:amount") is supported for backwards
   * compatibility but is deprecated; migrate to dot notation.
   */
  input?: string | undefined;
}

/**
 * A trigger that starts batch materialization when the feature's source table changes:
 * a DeltaTableSource's table, or an SdpSource's input_tables.
 */
export interface TableTrigger {
  /**
   * The minimum time between two triggered runs, so a frequently updated source table does not
   * trigger runs too often. If not set, a feature with a sliding window uses half its
   * slide_duration and a feature with a tumbling window uses half its window_duration, clamped to
   * between 5 minutes and 1 hour. Other features have no minimum.
   */
  minTimeBetweenTriggers?: Temporal.Duration | undefined;
  /**
   * How long the source table must go without updates before a run starts, so a series of
   * updates settles before the run. If not set, a run starts as soon as the source table updates.
   */
  waitAfterLastChange?: Temporal.Duration | undefined;
  /**
   * Which source table updates trigger a materialization run. If not set, any source table update
   * triggers a run.
   */
  condition?: TableTrigger_TableTriggerCondition | undefined;
  /**
   * Whether automatic materialization is paused. Defaults to `false`.
   * Supported only for materializations in a materialization set.
   * Use the `UpdateMaterializationSet` API to pause or resume the set.
   *
   * Pausing does not cancel running or queued runs. Runs can still be
   * triggered through the `TriggerMaterializationSet` API. Resuming does
   * not submit a run. Creating a paused materialization skips its initial run.
   */
  paused?: boolean | undefined;
}

export interface TimeWindow {
  windowType?:
    | {$case: 'continuous'; continuous: ContinuousWindow}
    | {$case: 'tumbling'; tumbling: TumblingWindow}
    | {$case: 'sliding'; sliding: SlidingWindow}
    | {$case: 'rolling'; rolling: RollingWindow}
    | {
        $case: 'sawtooth';
        /** A sawtooth window served via the hybrid batch + streaming path. */
        sawtooth: SawtoothWindow;
      }
    | undefined;
  /**
   * Earliest event-time boundary at which the Feature may emit an output. This gates outputs, not
   * the historical inputs read by a window. For example, a 365-day window with
   * start_time=2026-01-01 begins emitting partial-window values on that date instead of waiting
   * for 365 days of data; a lifetime window produces no output before start_time. If unset,
   * tumbling and fixed-duration sliding windows first emit at an offset-aligned boundary after a
   * full window can be formed. If unset, lifetime sliding windows and rolling windows emit as soon as
   * eligible source data exists.
   * For sawtooth windows, start_time must not be later than the time the Feature is created.
   * Not supported for rolling windows on Features with a stream source.
   */
  startTime?: Temporal.Instant | undefined;
}

export interface TimeseriesColumn {
  /**
   * The name of the timeseries column. For Kafka sources, use dot-prefixed path notation to
   * reference fields within the key or value schema (e.g., "value.event_timestamp"). For nested
   * fields, the leaf node name (e.g., "event_timestamp" from "value.event_details.event_timestamp")
   * is what will be present in materialized tables and expected to match at query time.
   * Colon-prefixed notation (e.g., "value:event_timestamp") is supported for
   * backwards compatibility but is deprecated; migrate to dot notation.
   */
  name?: string | undefined;
}

/** Request to trigger materialization for a materialization set. */
export interface TriggerMaterializationSetRequest {
  /** The ID of the materialization set to trigger. */
  materializationSetId?: string | undefined;
  /**
   * Idempotency token in UUID format. Reusing it returns the original operation without starting
   * additional runs, even if the request differs or the operation has finished.
   * If omitted, each request triggers independently. Supply a token to recover an uncertain
   * submission by retrying with the same request_id; requests without one cannot resume it.
   */
  requestId?: string | undefined;
  /**
   * Time used to evaluate feature values. If omitted, materialization uses
   * the current time. Configured windows and delays still apply.
   * Precision is milliseconds; sub-millisecond fractions are truncated.
   *
   * Must not be in the future. Batch jobs reject a time earlier than a target snapshot's
   * retained evaluation time. That check occurs during execution: the affected run fails
   * with "materialization_time ... precedes the snapshot evaluation time ...", and the
   * failure is reported in the operation's run progress.
   *
   * Uses source data available at execution time. Does not guarantee
   * recomputation of previously materialized values.
   */
  materializationTime?: Temporal.Instant | undefined;
}

/** Result of a successful `TriggerMaterializationSet` operation. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface TriggerMaterializationSetResponse {}

export interface TumblingWindow {
  /** The duration of each tumbling window (non-overlapping, fixed-duration windows). */
  windowDuration?: Temporal.Duration | undefined;
  /**
   * Non-negative analytic lag that evaluates the window this far in the past. Use this for timing
   * variations unrelated to source lateness, such as a 30-day count as of one week ago. If unset,
   * the analytic lag is zero. It composes with source.lateness when both are set.
   */
  delay?: Temporal.Duration | undefined;
  /**
   * Non-negative phase shift from the default midnight UTC alignment. For example, offset=22h on
   * a 24h window produces boundaries at 22:00 UTC (17:00 New York in standard time) instead of
   * midnight UTC. If unset, the offset is zero. Must be shorter than window_duration.
   */
  offset?: Temporal.Duration | undefined;
}

export interface UpdateFeatureRequest {
  /** Feature whose full_name identifies the target. Only description is mutable. */
  feature?: Feature | undefined;
  /** Fields to update. The only supported path is description. */
  updateMask?: FieldMask<Feature> | undefined;
}

export interface UpdateKafkaConfigRequest {
  /** The Kafka config to update. */
  kafkaConfig?: KafkaConfig | undefined;
  /** The list of fields to update. */
  updateMask?: FieldMask<KafkaConfig> | undefined;
}

export interface UpdateMaterializationSetRequest {
  /**
   * The desired state of the materialization set. `materialization_set_id`
   * identifies the set.
   *
   * A request that changes pause settings must leave the same effective `paused`
   * value for all retained eligible batch members with a cron schedule or table trigger.
   * Streaming and sawtooth materializations retain their existing pause settings.
   */
  materializationSet?: MaterializationSet | undefined;
  /**
   * The fields to update, relative to the materialization set.
   * Supported values are `materialized_features`, `*`, and the pause-only paths
   * `materialized_features.*.cron_schedule_trigger.paused` and
   * `materialized_features.*.table_trigger.paused`.
   *
   * The `materialized_features` mask updates retained members and deletes
   * omitted materialized features. The `*` mask selects all fields of the
   * set and follows the same membership rules. Adding members is not
   * supported.
   *
   * Broad masks support changing pause and notifications together. Include every
   * member to preserve membership. An omitted `paused` is reset to `false`.
   *
   * Pause-only paths may be combined with each other, but cannot be mixed with
   * `materialized_features` or `*`, whose omitted-member semantics differ.
   * Each supplied member identifies an existing member by feature name, online
   * store name (for online destinations), and streaming mode. Supply its matching
   * cron or table trigger with `paused`; other settings need not be supplied and
   * are ignored. The wildcard addresses supplied members, not array positions.
   * Omitted members are unchanged, never deleted. Adding members or changing
   * trigger types is not supported. A selected, omitted `paused` means `false`.
   * Eligible automatic batch members must have a uniform pause value. Streaming and
   * sawtooth members are unchanged by pause updates.
   *
   * Fields outside the mask are unchanged. With broad masks, trigger types and
   * settings other than `paused` must remain unchanged in the request.
   */
  updateMask?: FieldMask<MaterializationSet> | undefined;
  /**
   * Idempotency token for the request. A second request carrying a token that has already been
   * used returns the operation the first one created, whatever state it reached, and changes
   * nothing further. The token is not checked against the rest of the request. Omit it and each
   * request updates independently.
   */
  requestId?: string | undefined;
}

export interface UpdateMaterializedFeatureRequest {
  /** The materialized feature to update. */
  materializedFeature?: MaterializedFeature | undefined;
  /** The fields to update. Only `pipeline_schedule_state` is supported. */
  updateMask?: FieldMask<MaterializedFeature> | undefined;
}

/** Update a Stream. Only fields listed in `update_mask` are mutated. */
export interface UpdateStreamRequest {
  /** The Stream to update. */
  stream?: Stream | undefined;
  /** The list of fields to update. */
  updateMask?: FieldMask<Stream> | undefined;
}

/** Computes the population variance. */
export interface VarPopFunction {
  /** The input column from which the population variance is computed. */
  input?: string | undefined;
}

/** Computes the sample variance. */
export interface VarSampFunction {
  /** The input column from which the sample variance is computed. */
  input?: string | undefined;
}

export const unmarshalAggregationFunctionSchema: z.ZodType<AggregationFunction> =
  z
    .object({
      avg: z
        .lazy(() => unmarshalAvgFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      count_function: z
        .lazy(() => unmarshalCountFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      sum: z
        .lazy(() => unmarshalSumFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      min: z
        .lazy(() => unmarshalMinFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      max: z
        .lazy(() => unmarshalMaxFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      first: z
        .lazy(() => unmarshalFirstFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      last: z
        .lazy(() => unmarshalLastFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      approx_count_distinct: z
        .lazy(() => unmarshalApproxCountDistinctFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      approx_percentile: z
        .lazy(() => unmarshalApproxPercentileFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      stddev_pop: z
        .lazy(() => unmarshalStddevPopFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      stddev_samp: z
        .lazy(() => unmarshalStddevSampFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      var_pop: z
        .lazy(() => unmarshalVarPopFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      var_samp: z
        .lazy(() => unmarshalVarSampFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      first_n: z
        .lazy(() => unmarshalFirstNFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      last_n: z
        .lazy(() => unmarshalLastNFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      first_distinct: z
        .lazy(() => unmarshalFirstDistinctFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      last_distinct: z
        .lazy(() => unmarshalLastDistinctFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      time_window: z
        .lazy(() => unmarshalTimeWindowSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.avg,
          d.count_function,
          d.sum,
          d.min,
          d.max,
          d.first,
          d.last,
          d.approx_count_distinct,
          d.approx_percentile,
          d.stddev_pop,
          d.stddev_samp,
          d.var_pop,
          d.var_samp,
          d.first_n,
          d.last_n,
          d.first_distinct,
          d.last_distinct,
        ].filter(v => v !== undefined).length <= 1,
      {message: 'AggregationFunction.Operation: multiple oneof members set'}
    )
    .transform(d => ({
      operation:
        d.avg !== undefined
          ? {$case: 'avg' as const, avg: d.avg}
          : d.count_function !== undefined
            ? {$case: 'countFunction' as const, countFunction: d.count_function}
            : d.sum !== undefined
              ? {$case: 'sum' as const, sum: d.sum}
              : d.min !== undefined
                ? {$case: 'min' as const, min: d.min}
                : d.max !== undefined
                  ? {$case: 'max' as const, max: d.max}
                  : d.first !== undefined
                    ? {$case: 'first' as const, first: d.first}
                    : d.last !== undefined
                      ? {$case: 'last' as const, last: d.last}
                      : d.approx_count_distinct !== undefined
                        ? {
                            $case: 'approxCountDistinct' as const,
                            approxCountDistinct: d.approx_count_distinct,
                          }
                        : d.approx_percentile !== undefined
                          ? {
                              $case: 'approxPercentile' as const,
                              approxPercentile: d.approx_percentile,
                            }
                          : d.stddev_pop !== undefined
                            ? {
                                $case: 'stddevPop' as const,
                                stddevPop: d.stddev_pop,
                              }
                            : d.stddev_samp !== undefined
                              ? {
                                  $case: 'stddevSamp' as const,
                                  stddevSamp: d.stddev_samp,
                                }
                              : d.var_pop !== undefined
                                ? {$case: 'varPop' as const, varPop: d.var_pop}
                                : d.var_samp !== undefined
                                  ? {
                                      $case: 'varSamp' as const,
                                      varSamp: d.var_samp,
                                    }
                                  : d.first_n !== undefined
                                    ? {
                                        $case: 'firstN' as const,
                                        firstN: d.first_n,
                                      }
                                    : d.last_n !== undefined
                                      ? {
                                          $case: 'lastN' as const,
                                          lastN: d.last_n,
                                        }
                                      : d.first_distinct !== undefined
                                        ? {
                                            $case: 'firstDistinct' as const,
                                            firstDistinct: d.first_distinct,
                                          }
                                        : d.last_distinct !== undefined
                                          ? {
                                              $case: 'lastDistinct' as const,
                                              lastDistinct: d.last_distinct,
                                            }
                                          : undefined,
      timeWindow: d.time_window,
    }));

export const unmarshalApiErrorSchema: z.ZodType<ApiError> = z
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
    details: z
      .array(z.record(z.string(), z.unknown()))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    errorCode: d.error_code,
    message: d.message,
    stackTrace: d.stack_trace,
    details: d.details,
  }));

export const unmarshalApproxCountDistinctFunctionSchema: z.ZodType<ApproxCountDistinctFunction> =
  z
    .object({
      input: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      relative_sd: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      relative_error: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      input: d.input,
      relativeSd: d.relative_sd,
      relativeError: d.relative_error,
    }));

export const unmarshalApproxPercentileFunctionSchema: z.ZodType<ApproxPercentileFunction> =
  z
    .object({
      input: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      percentile: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      accuracy: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      relative_error: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      input: d.input,
      percentile: d.percentile,
      accuracy: d.accuracy,
      relativeError: d.relative_error,
    }));

export const unmarshalAuthConfigSchema: z.ZodType<AuthConfig> = z
  .object({
    uc_service_credential_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    mtls_config: z
      .lazy(() => unmarshalMtlsConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.uc_service_credential_name, d.mtls_config].filter(v => v !== undefined)
        .length <= 1,
    {message: 'AuthConfig.AuthConfig: multiple oneof members set'}
  )
  .transform(d => ({
    authConfig:
      d.uc_service_credential_name !== undefined
        ? {
            $case: 'ucServiceCredentialName' as const,
            ucServiceCredentialName: d.uc_service_credential_name,
          }
        : d.mtls_config !== undefined
          ? {$case: 'mtlsConfig' as const, mtlsConfig: d.mtls_config}
          : undefined,
  }));

export const unmarshalAvgFunctionSchema: z.ZodType<AvgFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
  }));

export const unmarshalBackfillDateRangeStatusSchema: z.ZodType<BackfillDateRangeStatus> =
  z
    .object({
      date_range: z
        .lazy(() => unmarshalBackfillRangeSchema)
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      phase: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dateRange: d.date_range,
      state: d.state,
      phase: d.phase,
    }));

export const unmarshalBackfillFeaturesRequestSchema: z.ZodType<BackfillFeaturesRequest> =
  z
    .object({
      feature_full_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      backfill_ranges: z
        .array(z.lazy(() => unmarshalBackfillRangeSchema))
        .nullish()
        .transform(v => v ?? undefined),
      request_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      budget_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      featureFullNames: d.feature_full_names,
      backfillRanges: d.backfill_ranges,
      requestId: d.request_id,
      tags: d.tags,
      budgetPolicyId: d.budget_policy_id,
    }));

export const unmarshalBackfillFeaturesResponseSchema: z.ZodType<BackfillFeaturesResponse> =
  z.object({});

export const unmarshalBackfillOperationMetadataSchema: z.ZodType<BackfillOperationMetadata> =
  z
    .object({
      feature_full_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      backfill_ranges: z
        .array(z.lazy(() => unmarshalBackfillRangeSchema))
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      feature_statuses: z
        .array(z.lazy(() => unmarshalFeatureBackfillStatusSchema))
        .nullish()
        .transform(v => v ?? undefined),
      phase: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      last_progress_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      percent_complete: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      estimated_end_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      offline_rows_written: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      featureFullNames: d.feature_full_names,
      backfillRanges: d.backfill_ranges,
      state: d.state,
      featureStatuses: d.feature_statuses,
      phase: d.phase,
      lastProgressTime: d.last_progress_time,
      percentComplete: d.percent_complete,
      estimatedEndTime: d.estimated_end_time,
      offlineRowsWritten: d.offline_rows_written,
    }));

export const unmarshalBackfillRangeSchema: z.ZodType<BackfillRange> = z
  .object({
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
  })
  .transform(d => ({
    startTime: d.start_time,
    endTime: d.end_time,
  }));

export const unmarshalBackfillSourceSchema: z.ZodType<BackfillSource> = z
  .object({
    delta_table_source: z
      .lazy(() => unmarshalDeltaTableSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    delta_table_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.delta_table_source, d.delta_table_name].filter(v => v !== undefined)
        .length <= 1,
    {message: 'BackfillSource.BackfillSource: multiple oneof members set'}
  )
  .transform(d => ({
    backfillSource:
      d.delta_table_source !== undefined
        ? {
            $case: 'deltaTableSource' as const,
            deltaTableSource: d.delta_table_source,
          }
        : d.delta_table_name !== undefined
          ? {
              $case: 'deltaTableName' as const,
              deltaTableName: d.delta_table_name,
            }
          : undefined,
  }));

export const unmarshalBatchCreateMaterializedFeaturesRequestSchema: z.ZodType<BatchCreateMaterializedFeaturesRequest> =
  z
    .object({
      requests: z
        .array(z.lazy(() => unmarshalCreateMaterializedFeatureRequestSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      requests: d.requests,
    }));

export const unmarshalBatchCreateMaterializedFeaturesResponseSchema: z.ZodType<BatchCreateMaterializedFeaturesResponse> =
  z
    .object({
      materialized_features: z
        .array(z.lazy(() => unmarshalMaterializedFeatureSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializedFeatures: d.materialized_features,
    }));

export const unmarshalCancelOperationRequestSchema: z.ZodType<CancelOperationRequest> =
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

export const unmarshalColumnIdentifierSchema: z.ZodType<ColumnIdentifier> = z
  .object({
    variant_expr_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    variantExprPath: d.variant_expr_path,
  }));

export const unmarshalColumnSelectionSchema: z.ZodType<ColumnSelection> = z
  .object({
    column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    column: d.column,
  }));

export const unmarshalContinuousWindowSchema: z.ZodType<ContinuousWindow> = z
  .object({
    window_duration: z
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
    offset: z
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
    windowDuration: d.window_duration,
    offset: d.offset,
  }));

export const unmarshalCountFunctionSchema: z.ZodType<CountFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
  }));

export const unmarshalCreateFeatureRequestSchema: z.ZodType<CreateFeatureRequest> =
  z
    .object({
      feature: z
        .lazy(() => unmarshalFeatureSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      feature: d.feature,
    }));

export const unmarshalCreateFeatureSpecRequestSchema: z.ZodType<CreateFeatureSpecRequest> =
  z
    .object({
      feature_spec: z
        .lazy(() => unmarshalFeatureSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      featureSpec: d.feature_spec,
    }));

export const unmarshalCreateKafkaConfigRequestSchema: z.ZodType<CreateKafkaConfigRequest> =
  z
    .object({
      kafka_config: z
        .lazy(() => unmarshalKafkaConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      kafkaConfig: d.kafka_config,
    }));

export const unmarshalCreateMaterializationSetRequestSchema: z.ZodType<CreateMaterializationSetRequest> =
  z
    .object({
      materialization_set: z
        .lazy(() => unmarshalMaterializationSetSchema)
        .nullish()
        .transform(v => v ?? undefined),
      request_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializationSet: d.materialization_set,
      requestId: d.request_id,
    }));

export const unmarshalCreateMaterializedFeatureRequestSchema: z.ZodType<CreateMaterializedFeatureRequest> =
  z
    .object({
      materialized_feature: z
        .lazy(() => unmarshalMaterializedFeatureSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializedFeature: d.materialized_feature,
    }));

export const unmarshalCreateStreamRequestSchema: z.ZodType<CreateStreamRequest> =
  z
    .object({
      stream: z
        .lazy(() => unmarshalStreamSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      stream: d.stream,
    }));

export const unmarshalCronScheduleSchema: z.ZodType<CronSchedule> = z
  .object({
    cron_expression: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timezone_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    paused: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    cronExpression: d.cron_expression,
    mode: d.mode,
    timezoneId: d.timezone_id,
    paused: d.paused,
  }));

export const unmarshalCustomUdfSchema: z.ZodType<CustomUdf> = z
  .object({
    function_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    input_bindings: z
      .array(z.lazy(() => unmarshalInputBindingSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    functionPath: d.function_path,
    inputBindings: d.input_bindings,
  }));

export const unmarshalDataSourceSchema: z.ZodType<DataSource> = z
  .object({
    delta_table_source: z
      .lazy(() => unmarshalDeltaTableSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    kafka_source: z
      .lazy(() => unmarshalKafkaSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    request_source: z
      .lazy(() => unmarshalRequestSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    stream_source: z
      .lazy(() => unmarshalStreamSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    feature_view_source: z
      .lazy(() => unmarshalFeatureViewSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sdp_source: z
      .lazy(() => unmarshalSdpSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    iceberg_table_source: z
      .lazy(() => unmarshalIcebergTableSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    lateness: z
      .lazy(() => unmarshalSourceLatenessSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.delta_table_source,
        d.kafka_source,
        d.request_source,
        d.stream_source,
        d.feature_view_source,
        d.sdp_source,
        d.iceberg_table_source,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'DataSource.DataSource: multiple oneof members set'}
  )
  .transform(d => ({
    dataSource:
      d.delta_table_source !== undefined
        ? {
            $case: 'deltaTableSource' as const,
            deltaTableSource: d.delta_table_source,
          }
        : d.kafka_source !== undefined
          ? {$case: 'kafkaSource' as const, kafkaSource: d.kafka_source}
          : d.request_source !== undefined
            ? {$case: 'requestSource' as const, requestSource: d.request_source}
            : d.stream_source !== undefined
              ? {$case: 'streamSource' as const, streamSource: d.stream_source}
              : d.feature_view_source !== undefined
                ? {
                    $case: 'featureViewSource' as const,
                    featureViewSource: d.feature_view_source,
                  }
                : d.sdp_source !== undefined
                  ? {$case: 'sdpSource' as const, sdpSource: d.sdp_source}
                  : d.iceberg_table_source !== undefined
                    ? {
                        $case: 'icebergTableSource' as const,
                        icebergTableSource: d.iceberg_table_source,
                      }
                    : undefined,
    lateness: d.lateness,
  }));

export const unmarshalDatePartitionSchema: z.ZodType<DatePartition> = z
  .object({
    column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    spark_datetime_format: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    column: d.column,
    representation:
      d.spark_datetime_format !== undefined
        ? {
            $case: 'sparkDatetimeFormat' as const,
            sparkDatetimeFormat: d.spark_datetime_format,
          }
        : undefined,
  }));

export const unmarshalDeclarativeFeatureSchema: z.ZodType<DeclarativeFeature> =
  z
    .object({
      feature: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      feature: d.feature,
    }));

export const unmarshalDefaultValueSchema: z.ZodType<DefaultValue> = z
  .object({
    feature: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    feature: d.feature,
    defaultValue: d.default_value,
  }));

export const unmarshalDeleteFeatureRequestSchema: z.ZodType<DeleteFeatureRequest> =
  z
    .object({
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullName: d.full_name,
    }));

export const unmarshalDeleteFeatureSpecRequestSchema: z.ZodType<DeleteFeatureSpecRequest> =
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

export const unmarshalDeleteKafkaConfigRequestSchema: z.ZodType<DeleteKafkaConfigRequest> =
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

export const unmarshalDeleteMaterializationSetRequestSchema: z.ZodType<DeleteMaterializationSetRequest> =
  z
    .object({
      materialization_set_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      allow_missing: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      request_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializationSetId: d.materialization_set_id,
      allowMissing: d.allow_missing,
      requestId: d.request_id,
    }));

export const unmarshalDeleteMaterializedFeatureRequestSchema: z.ZodType<DeleteMaterializedFeatureRequest> =
  z
    .object({
      materialized_feature_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializedFeatureId: d.materialized_feature_id,
    }));

export const unmarshalDeleteStreamRequestSchema: z.ZodType<DeleteStreamRequest> =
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

export const unmarshalDeltaTableSourceSchema: z.ZodType<DeltaTableSource> = z
  .object({
    full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entity_columns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    timeseries_column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filter_condition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    transformation_sql: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dataframe_schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    date_partition: z
      .lazy(() => unmarshalDatePartitionSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fullName: d.full_name,
    entityColumns: d.entity_columns,
    timeseriesColumn: d.timeseries_column,
    filterCondition: d.filter_condition,
    transformationSql: d.transformation_sql,
    dataframeSchema: d.dataframe_schema,
    datePartition: d.date_partition,
  }));

export const unmarshalDirectMtlsConfigSchema: z.ZodType<DirectMtlsConfig> = z
  .object({
    bootstrap_servers: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    mtls_config: z
      .lazy(() => unmarshalMtlsConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    bootstrapServers: d.bootstrap_servers,
    mtlsConfig: d.mtls_config,
  }));

export const unmarshalDirectSchemasSchema: z.ZodType<DirectSchemas> = z
  .object({
    payload_schema: z
      .lazy(() => unmarshalSchemaConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    key_schema: z
      .lazy(() => unmarshalSchemaConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    payloadSchema: d.payload_schema,
    keySchema: d.key_schema,
  }));

export const unmarshalEntityBindingSchema: z.ZodType<EntityBinding> = z
  .object({
    entity: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    input: z
      .lazy(() => unmarshalInputReferenceSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    entity: d.entity,
    input: d.input,
  }));

export const unmarshalEntityColumnSchema: z.ZodType<EntityColumn> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalExternalTriggerSchema: z.ZodType<ExternalTrigger> =
  z.object({});

export const unmarshalFeatureSchema: z.ZodType<Feature> = z
  .object({
    full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source: z
      .lazy(() => unmarshalDataSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    inputs: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    function: z
      .lazy(() => unmarshalFunctionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    time_window: z
      .lazy(() => unmarshalTimeWindowSchema)
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filter_condition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    lineage_context: z
      .lazy(() => unmarshalLineageContextSchema)
      .nullish()
      .transform(v => v ?? undefined),
    entities: z
      .array(z.lazy(() => unmarshalEntityColumnSchema))
      .nullish()
      .transform(v => v ?? undefined),
    timeseries_column: z
      .lazy(() => unmarshalTimeseriesColumnSchema)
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
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_at: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    output_type_text: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fullName: d.full_name,
    source: d.source,
    inputs: d.inputs,
    function: d.function,
    timeWindow: d.time_window,
    description: d.description,
    filterCondition: d.filter_condition,
    lineageContext: d.lineage_context,
    entities: d.entities,
    timeseriesColumn: d.timeseries_column,
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    name: d.name,
    createdAt: d.created_at,
    createdBy: d.created_by,
    outputDataType:
      d.output_type_text !== undefined
        ? {$case: 'outputTypeText' as const, outputTypeText: d.output_type_text}
        : undefined,
  }));

export const unmarshalFeatureBackfillStatusSchema: z.ZodType<FeatureBackfillStatus> =
  z
    .object({
      feature_full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      date_statuses: z
        .array(z.lazy(() => unmarshalBackfillDateRangeStatusSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      featureFullName: d.feature_full_name,
      dateStatuses: d.date_statuses,
    }));

export const unmarshalFeatureFunctionSchema: z.ZodType<FeatureFunction> = z
  .object({
    udf: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    input_bindings: z
      .array(z.lazy(() => unmarshalFeatureFunction_InputBindingSchema))
      .nullish()
      .transform(v => v ?? undefined),
    output: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    udf: d.udf,
    inputBindings: d.input_bindings,
    output: d.output,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalFeatureFunction_InputBindingSchema: z.ZodType<FeatureFunction_InputBinding> =
  z
    .object({
      parameter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      bound_feature: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parameter: d.parameter,
      boundFeature: d.bound_feature,
    }));

export const unmarshalFeatureLookupSchema: z.ZodType<FeatureLookup> = z
  .object({
    table: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    lookup_keys: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    feature_names: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    rename_outputs: z
      .array(z.lazy(() => unmarshalRenameOutputSchema))
      .nullish()
      .transform(v => v ?? undefined),
    timestamp_lookup_keys: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    lookback_window: z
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
    default_values: z
      .array(z.lazy(() => unmarshalDefaultValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    table: d.table,
    lookupKeys: d.lookup_keys,
    featureNames: d.feature_names,
    renameOutputs: d.rename_outputs,
    timestampLookupKeys: d.timestamp_lookup_keys,
    lookbackWindow: d.lookback_window,
    defaultValues: d.default_values,
  }));

export const unmarshalFeatureReferenceSchema: z.ZodType<FeatureReference> = z
  .object({
    feature: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    feature: d.feature,
  }));

export const unmarshalFeatureSpecSchema: z.ZodType<FeatureSpec> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    features: z
      .array(z.lazy(() => unmarshalFeaturesSchema))
      .nullish()
      .transform(v => v ?? undefined),
    exclude_columns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    extra_pip_requirements: z
      .lazy(() => unmarshalPipRequirementsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    features: d.features,
    excludeColumns: d.exclude_columns,
    pipRequirementsSpec:
      d.extra_pip_requirements !== undefined
        ? {
            $case: 'extraPipRequirements' as const,
            extraPipRequirements: d.extra_pip_requirements,
          }
        : undefined,
  }));

export const unmarshalFeatureViewSourceSchema: z.ZodType<FeatureViewSource> = z
  .object({
    feature_references: z
      .array(z.lazy(() => unmarshalFeatureReferenceSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    featureReferences: d.feature_references,
  }));

export const unmarshalFeaturesSchema: z.ZodType<Features> = z
  .object({
    feature_lookup: z
      .lazy(() => unmarshalFeatureLookupSchema)
      .nullish()
      .transform(v => v ?? undefined),
    feature_function: z
      .lazy(() => unmarshalFeatureFunctionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    declarative_feature: z
      .lazy(() => unmarshalDeclarativeFeatureSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.feature_lookup, d.feature_function, d.declarative_feature].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'Features.Feature: multiple oneof members set'}
  )
  .transform(d => ({
    feature:
      d.feature_lookup !== undefined
        ? {$case: 'featureLookup' as const, featureLookup: d.feature_lookup}
        : d.feature_function !== undefined
          ? {
              $case: 'featureFunction' as const,
              featureFunction: d.feature_function,
            }
          : d.declarative_feature !== undefined
            ? {
                $case: 'declarativeFeature' as const,
                declarativeFeature: d.declarative_feature,
              }
            : undefined,
  }));

export const unmarshalFieldDefinitionSchema: z.ZodType<FieldDefinition> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    data_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    dataType: d.data_type,
  }));

export const unmarshalFirstDistinctFunctionSchema: z.ZodType<FirstDistinctFunction> =
  z
    .object({
      input: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      n: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      ignore_nulls: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      input: d.input,
      n: d.n,
      ignoreNulls: d.ignore_nulls,
    }));

export const unmarshalFirstFunctionSchema: z.ZodType<FirstFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ignore_nulls: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
    ignoreNulls: d.ignore_nulls,
  }));

export const unmarshalFirstNFunctionSchema: z.ZodType<FirstNFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    n: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    ignore_nulls: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
    n: d.n,
    ignoreNulls: d.ignore_nulls,
  }));

export const unmarshalFlatSchemaSchema: z.ZodType<FlatSchema> = z
  .object({
    fields: z
      .array(z.lazy(() => unmarshalFieldDefinitionSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fields: d.fields,
  }));

export const unmarshalFunctionSchema: z.ZodType<Function> = z
  .object({
    function_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    extra_parameters: z
      .array(z.lazy(() => unmarshalFunctionExtraParameterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    aggregation_function: z
      .lazy(() => unmarshalAggregationFunctionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    column_selection: z
      .lazy(() => unmarshalColumnSelectionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    custom_udf: z
      .lazy(() => unmarshalCustomUdfSchema)
      .nullish()
      .transform(v => v ?? undefined),
    secondary_keys: z
      .lazy(() => unmarshalSecondaryKeysSchema)
      .nullish()
      .transform(v => v ?? undefined),
    lookup: z
      .lazy(() => unmarshalLookupSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.aggregation_function,
        d.column_selection,
        d.custom_udf,
        d.secondary_keys,
        d.lookup,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'Function.Function: multiple oneof members set'}
  )
  .transform(d => ({
    functionType: d.function_type,
    extraParameters: d.extra_parameters,
    function:
      d.aggregation_function !== undefined
        ? {
            $case: 'aggregationFunction' as const,
            aggregationFunction: d.aggregation_function,
          }
        : d.column_selection !== undefined
          ? {
              $case: 'columnSelection' as const,
              columnSelection: d.column_selection,
            }
          : d.custom_udf !== undefined
            ? {$case: 'customUdf' as const, customUdf: d.custom_udf}
            : d.secondary_keys !== undefined
              ? {
                  $case: 'secondaryKeys' as const,
                  secondaryKeys: d.secondary_keys,
                }
              : d.lookup !== undefined
                ? {$case: 'lookup' as const, lookup: d.lookup}
                : undefined,
  }));

export const unmarshalFunctionExtraParameterSchema: z.ZodType<FunctionExtraParameter> =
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

export const unmarshalGetFeatureRequestSchema: z.ZodType<GetFeatureRequest> = z
  .object({
    full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fullName: d.full_name,
  }));

export const unmarshalGetFeatureSpecRequestSchema: z.ZodType<GetFeatureSpecRequest> =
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

export const unmarshalGetKafkaConfigRequestSchema: z.ZodType<GetKafkaConfigRequest> =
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

export const unmarshalGetMaterializationSetRequestSchema: z.ZodType<GetMaterializationSetRequest> =
  z
    .object({
      materialization_set_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializationSetId: d.materialization_set_id,
    }));

export const unmarshalGetMaterializedFeatureRequestSchema: z.ZodType<GetMaterializedFeatureRequest> =
  z
    .object({
      materialized_feature_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializedFeatureId: d.materialized_feature_id,
    }));

export const unmarshalGetOperationRequestSchema: z.ZodType<GetOperationRequest> =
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

export const unmarshalGetStreamRequestSchema: z.ZodType<GetStreamRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalIcebergTableSourceSchema: z.ZodType<IcebergTableSource> =
  z
    .object({
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      filter_condition: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      transformation_sql: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dataframe_schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      date_partition: z
        .lazy(() => unmarshalDatePartitionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullName: d.full_name,
      filterCondition: d.filter_condition,
      transformationSql: d.transformation_sql,
      dataframeSchema: d.dataframe_schema,
      datePartition: d.date_partition,
    }));

export const unmarshalIngestionConfigSchema: z.ZodType<IngestionConfig> = z
  .object({
    ingestion_destination: z
      .lazy(() => unmarshalIngestionDestinationSchema)
      .nullish()
      .transform(v => v ?? undefined),
    backfill_source: z
      .lazy(() => unmarshalBackfillSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    deduplication_columns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    ingestion_pipeline_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ingestion_job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    backfill_job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    ingestionDestination: d.ingestion_destination,
    backfillSource: d.backfill_source,
    deduplicationColumns: d.deduplication_columns,
    ingestionPipelineId: d.ingestion_pipeline_id,
    ingestionJobId: d.ingestion_job_id,
    backfillJobId: d.backfill_job_id,
    tags: d.tags,
    budgetPolicyId: d.budget_policy_id,
  }));

export const unmarshalIngestionDestinationSchema: z.ZodType<IngestionDestination> =
  z
    .object({
      delta_table_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      view_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.delta_table_name, d.view_name].filter(v => v !== undefined).length <=
        1,
      {
        message:
          'IngestionDestination.IngestionDestination: multiple oneof members set',
      }
    )
    .transform(d => ({
      ingestionDestination:
        d.delta_table_name !== undefined
          ? {
              $case: 'deltaTableName' as const,
              deltaTableName: d.delta_table_name,
            }
          : d.view_name !== undefined
            ? {$case: 'viewName' as const, viewName: d.view_name}
            : undefined,
    }));

export const unmarshalInputBindingSchema: z.ZodType<InputBinding> = z
  .object({
    parameter: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    parameter: d.parameter,
    column: d.column,
  }));

export const unmarshalInputReferenceSchema: z.ZodType<InputReference> = z
  .object({
    feature: z
      .lazy(() => unmarshalFeatureReferenceSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    source:
      d.feature !== undefined
        ? {$case: 'feature' as const, feature: d.feature}
        : undefined,
  }));

export const unmarshalJobContextSchema: z.ZodType<JobContext> = z
  .object({
    job_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    job_run_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
    jobRunId: d.job_run_id,
  }));

export const unmarshalKafkaConfigSchema: z.ZodType<KafkaConfig> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    bootstrap_servers: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subscription_mode: z
      .lazy(() => unmarshalSubscriptionModeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    auth_config: z
      .lazy(() => unmarshalAuthConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    key_schema: z
      .lazy(() => unmarshalSchemaConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    value_schema: z
      .lazy(() => unmarshalSchemaConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    extra_options: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    backfill_source: z
      .lazy(() => unmarshalBackfillSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ingestion_config: z
      .lazy(() => unmarshalIngestionConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    bootstrapServers: d.bootstrap_servers,
    subscriptionMode: d.subscription_mode,
    authConfig: d.auth_config,
    keySchema: d.key_schema,
    valueSchema: d.value_schema,
    extraOptions: d.extra_options,
    backfillSource: d.backfill_source,
    ingestionConfig: d.ingestion_config,
  }));

export const unmarshalKafkaSourceSchema: z.ZodType<KafkaSource> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entity_column_identifiers: z
      .array(z.lazy(() => unmarshalColumnIdentifierSchema))
      .nullish()
      .transform(v => v ?? undefined),
    timeseries_column_identifier: z
      .lazy(() => unmarshalColumnIdentifierSchema)
      .nullish()
      .transform(v => v ?? undefined),
    filter_condition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    entityColumnIdentifiers: d.entity_column_identifiers,
    timeseriesColumnIdentifier: d.timeseries_column_identifier,
    filterCondition: d.filter_condition,
  }));

export const unmarshalKafkaStreamConfigSchema: z.ZodType<KafkaStreamConfig> = z
  .object({
    subscription_mode: z
      .lazy(() => unmarshalKafkaSubscriptionModeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    extra_options: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    subscriptionMode: d.subscription_mode,
    extraOptions: d.extra_options,
  }));

export const unmarshalKafkaSubscriptionModeSchema: z.ZodType<KafkaSubscriptionMode> =
  z
    .object({
      assign: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      subscribe: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      subscribe_pattern: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.assign, d.subscribe, d.subscribe_pattern].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'KafkaSubscriptionMode.SubscriptionMode: multiple oneof members set',
      }
    )
    .transform(d => ({
      subscriptionMode:
        d.assign !== undefined
          ? {$case: 'assign' as const, assign: d.assign}
          : d.subscribe !== undefined
            ? {$case: 'subscribe' as const, subscribe: d.subscribe}
            : d.subscribe_pattern !== undefined
              ? {
                  $case: 'subscribePattern' as const,
                  subscribePattern: d.subscribe_pattern,
                }
              : undefined,
    }));

export const unmarshalKinesisStreamConfigSchema: z.ZodType<KinesisStreamConfig> =
  z
    .object({
      stream_names: z
        .lazy(() => unmarshalStreamNameListSchema)
        .nullish()
        .transform(v => v ?? undefined),
      stream_arns: z
        .lazy(() => unmarshalStreamArnListSchema)
        .nullish()
        .transform(v => v ?? undefined),
      extra_options: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.stream_names, d.stream_arns].filter(v => v !== undefined).length <=
        1,
      {
        message:
          'KinesisStreamConfig.StreamIdentifier: multiple oneof members set',
      }
    )
    .transform(d => ({
      streamIdentifier:
        d.stream_names !== undefined
          ? {$case: 'streamNames' as const, streamNames: d.stream_names}
          : d.stream_arns !== undefined
            ? {$case: 'streamArns' as const, streamArns: d.stream_arns}
            : undefined,
      extraOptions: d.extra_options,
    }));

export const unmarshalLastDistinctFunctionSchema: z.ZodType<LastDistinctFunction> =
  z
    .object({
      input: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      n: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      ignore_nulls: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      input: d.input,
      n: d.n,
      ignoreNulls: d.ignore_nulls,
    }));

export const unmarshalLastFunctionSchema: z.ZodType<LastFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ignore_nulls: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
    ignoreNulls: d.ignore_nulls,
  }));

export const unmarshalLastNFunctionSchema: z.ZodType<LastNFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    n: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    ignore_nulls: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
    n: d.n,
    ignoreNulls: d.ignore_nulls,
  }));

export const unmarshalLineageContextSchema: z.ZodType<LineageContext> = z
  .object({
    notebook_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    job_context: z
      .lazy(() => unmarshalJobContextSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    notebookId: d.notebook_id,
    jobContext: d.job_context,
  }));

export const unmarshalListFeaturesRequestSchema: z.ZodType<ListFeaturesRequest> =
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
      pageToken: d.page_token,
      pageSize: d.page_size,
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
    }));

export const unmarshalListFeaturesResponseSchema: z.ZodType<ListFeaturesResponse> =
  z
    .object({
      features: z
        .array(z.lazy(() => unmarshalFeatureSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      features: d.features,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListKafkaConfigsRequestSchema: z.ZodType<ListKafkaConfigsRequest> =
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

export const unmarshalListKafkaConfigsResponseSchema: z.ZodType<ListKafkaConfigsResponse> =
  z
    .object({
      kafka_configs: z
        .array(z.lazy(() => unmarshalKafkaConfigSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      kafkaConfigs: d.kafka_configs,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListMaterializedFeaturesRequestSchema: z.ZodType<ListMaterializedFeaturesRequest> =
  z
    .object({
      feature_name: z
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
      featureName: d.feature_name,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListMaterializedFeaturesResponseSchema: z.ZodType<ListMaterializedFeaturesResponse> =
  z
    .object({
      materialized_features: z
        .array(z.lazy(() => unmarshalMaterializedFeatureSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializedFeatures: d.materialized_features,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListStreamsRequestSchema: z.ZodType<ListStreamsRequest> =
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

export const unmarshalListStreamsResponseSchema: z.ZodType<ListStreamsResponse> =
  z
    .object({
      streams: z
        .array(z.lazy(() => unmarshalStreamSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      streams: d.streams,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalLookupSchema: z.ZodType<Lookup> = z
  .object({
    feature: z
      .lazy(() => unmarshalFeatureReferenceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    entities: z
      .array(z.lazy(() => unmarshalEntityBindingSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    feature: d.feature,
    entities: d.entities,
  }));

export const unmarshalMaterializationDurationWarningNotificationSchema: z.ZodType<MaterializationDurationWarningNotification> =
  z
    .object({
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
      email_addresses: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      destination_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      threshold: d.threshold,
      emailAddresses: d.email_addresses,
      destinationIds: d.destination_ids,
    }));

export const unmarshalMaterializationFailureNotificationSchema: z.ZodType<MaterializationFailureNotification> =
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
    })
    .transform(d => ({
      emailAddresses: d.email_addresses,
      destinationIds: d.destination_ids,
    }));

export const unmarshalMaterializationNotificationsSchema: z.ZodType<MaterializationNotifications> =
  z
    .object({
      on_success: z
        .lazy(() => unmarshalMaterializationSuccessNotificationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      on_failure: z
        .lazy(() => unmarshalMaterializationFailureNotificationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      on_duration_warning: z
        .lazy(() => unmarshalMaterializationDurationWarningNotificationSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onSuccess: d.on_success,
      onFailure: d.on_failure,
      onDurationWarning: d.on_duration_warning,
    }));

export const unmarshalMaterializationRunProgressSchema: z.ZodType<MaterializationRunProgress> =
  z
    .object({
      materialized_feature_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      error: z
        .lazy(() => unmarshalApiErrorSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializedFeatureIds: d.materialized_feature_ids,
      state: d.state,
      error: d.error,
    }));

export const unmarshalMaterializationSetSchema: z.ZodType<MaterializationSet> =
  z
    .object({
      materialization_set_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      materialized_features: z
        .array(z.lazy(() => unmarshalMaterializedFeatureSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializationSetId: d.materialization_set_id,
      materializedFeatures: d.materialized_features,
    }));

export const unmarshalMaterializationSetDeletionProgressSchema: z.ZodType<MaterializationSetDeletionProgress> =
  z
    .object({
      deleted_materialized_feature_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      failed_materialized_features: z
        .array(z.lazy(() => unmarshalMaterializedFeatureChangeFailureSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      deletedMaterializedFeatureIds: d.deleted_materialized_feature_ids,
      failedMaterializedFeatures: d.failed_materialized_features,
    }));

export const unmarshalMaterializationSetOperationMetadataSchema: z.ZodType<MaterializationSetOperationMetadata> =
  z
    .object({
      feature_full_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      create_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      materialization_set_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      deletion_progress: z
        .lazy(() => unmarshalMaterializationSetDeletionProgressSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_progress: z
        .lazy(() => unmarshalMaterializationSetUpdateProgressSchema)
        .nullish()
        .transform(v => v ?? undefined),
      trigger_progress: z
        .lazy(() => unmarshalMaterializationSetTriggerProgressSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.deletion_progress, d.update_progress, d.trigger_progress].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'MaterializationSetOperationMetadata.Progress: multiple oneof members set',
      }
    )
    .transform(d => ({
      featureFullNames: d.feature_full_names,
      state: d.state,
      createTime: d.create_time,
      materializationSetId: d.materialization_set_id,
      progress:
        d.deletion_progress !== undefined
          ? {
              $case: 'deletionProgress' as const,
              deletionProgress: d.deletion_progress,
            }
          : d.update_progress !== undefined
            ? {
                $case: 'updateProgress' as const,
                updateProgress: d.update_progress,
              }
            : d.trigger_progress !== undefined
              ? {
                  $case: 'triggerProgress' as const,
                  triggerProgress: d.trigger_progress,
                }
              : undefined,
    }));

export const unmarshalMaterializationSetTriggerProgressSchema: z.ZodType<MaterializationSetTriggerProgress> =
  z
    .object({
      runs: z
        .array(z.lazy(() => unmarshalMaterializationRunProgressSchema))
        .nullish()
        .transform(v => v ?? undefined),
      materialization_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      runs: d.runs,
      materializationTime: d.materialization_time,
    }));

export const unmarshalMaterializationSetUpdateProgressSchema: z.ZodType<MaterializationSetUpdateProgress> =
  z
    .object({
      updated_materialized_feature_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      deleted_materialized_feature_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      failed_materialized_features: z
        .array(z.lazy(() => unmarshalMaterializedFeatureChangeFailureSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      updatedMaterializedFeatureIds: d.updated_materialized_feature_ids,
      deletedMaterializedFeatureIds: d.deleted_materialized_feature_ids,
      failedMaterializedFeatures: d.failed_materialized_features,
    }));

export const unmarshalMaterializationSuccessNotificationSchema: z.ZodType<MaterializationSuccessNotification> =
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
    })
    .transform(d => ({
      emailAddresses: d.email_addresses,
      destinationIds: d.destination_ids,
    }));

export const unmarshalMaterializedFeatureSchema: z.ZodType<MaterializedFeature> =
  z
    .object({
      materialized_feature_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      feature_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      offline_store_config: z
        .lazy(() => unmarshalOfflineStoreConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      online_store_config: z
        .lazy(() => unmarshalOnlineStoreConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      table_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      pipeline_schedule_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      last_materialization_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      cron_schedule: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_online: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      cron_schedule_trigger: z
        .lazy(() => unmarshalCronScheduleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      table_trigger: z
        .lazy(() => unmarshalTableTriggerSchema)
        .nullish()
        .transform(v => v ?? undefined),
      streaming_mode: z
        .lazy(() => unmarshalStreamingModeSchema)
        .nullish()
        .transform(v => v ?? undefined),
      external_trigger: z
        .lazy(() => unmarshalExternalTriggerSchema)
        .nullish()
        .transform(v => v ?? undefined),
      latest_backfill_operation: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      budget_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      job_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      notifications: z
        .lazy(() => unmarshalMaterializationNotificationsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      materialization_set_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      operations: z
        .lazy(() => unmarshalMaterializedFeatureOperationsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.offline_store_config, d.online_store_config].filter(
          v => v !== undefined
        ).length <= 1,
      {message: 'MaterializedFeature.Destination: multiple oneof members set'}
    )
    .refine(
      d =>
        [
          d.cron_schedule_trigger,
          d.table_trigger,
          d.streaming_mode,
          d.external_trigger,
        ].filter(v => v !== undefined).length <= 1,
      {message: 'MaterializedFeature.Trigger: multiple oneof members set'}
    )
    .transform(d => ({
      materializedFeatureId: d.materialized_feature_id,
      featureName: d.feature_name,
      destination:
        d.offline_store_config !== undefined
          ? {
              $case: 'offlineStoreConfig' as const,
              offlineStoreConfig: d.offline_store_config,
            }
          : d.online_store_config !== undefined
            ? {
                $case: 'onlineStoreConfig' as const,
                onlineStoreConfig: d.online_store_config,
              }
            : undefined,
      tableName: d.table_name,
      pipelineScheduleState: d.pipeline_schedule_state,
      lastMaterializationTime: d.last_materialization_time,
      cronSchedule: d.cron_schedule,
      isOnline: d.is_online,
      trigger:
        d.cron_schedule_trigger !== undefined
          ? {
              $case: 'cronScheduleTrigger' as const,
              cronScheduleTrigger: d.cron_schedule_trigger,
            }
          : d.table_trigger !== undefined
            ? {$case: 'tableTrigger' as const, tableTrigger: d.table_trigger}
            : d.streaming_mode !== undefined
              ? {
                  $case: 'streamingMode' as const,
                  streamingMode: d.streaming_mode,
                }
              : d.external_trigger !== undefined
                ? {
                    $case: 'externalTrigger' as const,
                    externalTrigger: d.external_trigger,
                  }
                : undefined,
      latestBackfillOperation: d.latest_backfill_operation,
      tags: d.tags,
      budgetPolicyId: d.budget_policy_id,
      pipelineId: d.pipeline_id,
      jobId: d.job_id,
      notifications: d.notifications,
      materializationSetId: d.materialization_set_id,
      operations: d.operations,
    }));

export const unmarshalMaterializedFeatureChangeFailureSchema: z.ZodType<MaterializedFeatureChangeFailure> =
  z
    .object({
      materialized_feature_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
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
      materializedFeatureId: d.materialized_feature_id,
      errorCode: d.error_code,
      message: d.message,
    }));

export const unmarshalMaterializedFeatureOperationsSchema: z.ZodType<MaterializedFeatureOperations> =
  z
    .object({
      latest_entity_purge_operation: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      latestEntityPurgeOperation: d.latest_entity_purge_operation,
    }));

export const unmarshalMaxFunctionSchema: z.ZodType<MaxFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
  }));

export const unmarshalMinFunctionSchema: z.ZodType<MinFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
  }));

export const unmarshalMtlsConfigSchema: z.ZodType<MtlsConfig> = z
  .object({
    keystore_location: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    keystore_password_ref: z
      .lazy(() => unmarshalSecretScopeReferenceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    key_password_ref: z
      .lazy(() => unmarshalSecretScopeReferenceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    truststore_location: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    truststore_password_ref: z
      .lazy(() => unmarshalSecretScopeReferenceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    disable_hostname_verification: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    keystoreLocation: d.keystore_location,
    keystorePasswordRef: d.keystore_password_ref,
    keyPasswordRef: d.key_password_ref,
    truststoreLocation: d.truststore_location,
    truststorePasswordRef: d.truststore_password_ref,
    disableHostnameVerification: d.disable_hostname_verification,
  }));

export const unmarshalOfflineStoreConfigSchema: z.ZodType<OfflineStoreConfig> =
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
      table_name_prefix: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      tableNamePrefix: d.table_name_prefix,
    }));

export const unmarshalOnlineStoreConfigSchema: z.ZodType<OnlineStoreConfig> = z
  .object({
    catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    table_name_prefix: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    online_store_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    serving_optimizations: z
      .lazy(() => unmarshalOnlineStoreConfig_ServingOptimizationsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    tableNamePrefix: d.table_name_prefix,
    onlineStoreName: d.online_store_name,
    servingOptimizations: d.serving_optimizations,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalOnlineStoreConfig_ServingOptimizationsSchema: z.ZodType<OnlineStoreConfig_ServingOptimizations> =
  z
    .object({
      secondary_key_index: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      secondaryKeyIndex: d.secondary_key_index,
    }));

export const unmarshalOperationSchema: z.ZodType<Operation> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metadata: z
      .record(z.string(), z.unknown())
      .nullish()
      .transform(v => v ?? undefined),
    done: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    error: z
      .lazy(() => unmarshalApiErrorSchema)
      .nullish()
      .transform(v => v ?? undefined),
    response: z
      .record(z.string(), z.unknown())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(d => [d.error, d.response].filter(v => v !== undefined).length <= 1, {
    message: 'Operation.Result: multiple oneof members set',
  })
  .transform(d => ({
    name: d.name,
    metadata: d.metadata,
    done: d.done,
    result:
      d.error !== undefined
        ? {$case: 'error' as const, error: d.error}
        : d.response !== undefined
          ? {$case: 'response' as const, response: d.response}
          : undefined,
  }));

export const unmarshalPipRequirementsSchema: z.ZodType<PipRequirements> = z
  .object({
    requirements: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    requirements: d.requirements,
  }));

export const unmarshalProtoSchemaSpecSchema: z.ZodType<ProtoSchemaSpec> = z
  .object({
    schema_text: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    message_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    schemaText: d.schema_text,
    messageName: d.message_name,
  }));

export const unmarshalPurgeFeatureEntitiesMetadataSchema: z.ZodType<PurgeFeatureEntitiesMetadata> =
  z
    .object({
      features: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      entities_table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entities_table_version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      create_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      job_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      delete_rows: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      features: d.features,
      entitiesTable: d.entities_table,
      entitiesTableVersion: d.entities_table_version,
      createTime: d.create_time,
      state: d.state,
      jobId: d.job_id,
      deleteRows: d.delete_rows,
    }));

export const unmarshalPurgeFeatureEntitiesRequestSchema: z.ZodType<PurgeFeatureEntitiesRequest> =
  z
    .object({
      features: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      entities_table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      request_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      budget_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      delete_rows: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      features: d.features,
      entities:
        d.entities_table !== undefined
          ? {$case: 'entitiesTable' as const, entitiesTable: d.entities_table}
          : undefined,
      requestId: d.request_id,
      tags: d.tags,
      budgetPolicyId: d.budget_policy_id,
      deleteRows: d.delete_rows,
    }));

export const unmarshalPurgeFeatureEntitiesResponseSchema: z.ZodType<PurgeFeatureEntitiesResponse> =
  z
    .object({
      metadata: z
        .lazy(() => unmarshalPurgeFeatureEntitiesMetadataSchema)
        .nullish()
        .transform(v => v ?? undefined),
      results: z
        .array(z.lazy(() => unmarshalPurgeFeatureEntitiesResultSchema))
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      error: z
        .lazy(() => unmarshalApiErrorSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      metadata: d.metadata,
      results: d.results,
      state: d.state,
      error: d.error,
    }));

export const unmarshalPurgeFeatureEntitiesResultSchema: z.ZodType<PurgeFeatureEntitiesResult> =
  z
    .object({
      feature: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      offline_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      online_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      error: z
        .lazy(() => unmarshalApiErrorSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      feature: d.feature,
      offlineState: d.offline_state,
      onlineState: d.online_state,
      error: d.error,
    }));

export const unmarshalRenameOutputSchema: z.ZodType<RenameOutput> = z
  .object({
    feature: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    output: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    feature: d.feature,
    output: d.output,
  }));

export const unmarshalRequestSourceSchema: z.ZodType<RequestSource> = z
  .object({
    flat_schema: z
      .lazy(() => unmarshalFlatSchemaSchema)
      .nullish()
      .transform(v => v ?? undefined),
    dataframe_schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.flat_schema, d.dataframe_schema].filter(v => v !== undefined).length <=
      1,
    {message: 'RequestSource.Schema: multiple oneof members set'}
  )
  .transform(d => ({
    schema:
      d.flat_schema !== undefined
        ? {$case: 'flatSchema' as const, flatSchema: d.flat_schema}
        : d.dataframe_schema !== undefined
          ? {
              $case: 'dataframeSchema' as const,
              dataframeSchema: d.dataframe_schema,
            }
          : undefined,
  }));

export const unmarshalRollingWindowSchema: z.ZodType<RollingWindow> = z
  .object({
    window_duration: z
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
    delay: z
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
    windowDuration: d.window_duration,
    delay: d.delay,
  }));

export const unmarshalSawtoothWindowSchema: z.ZodType<SawtoothWindow> = z
  .object({
    window_duration: z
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
    delay: z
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
    step_duration: z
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
    step_policy: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_step_duration: z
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
    refresh_cutoff_offset: z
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
    windowDuration: d.window_duration,
    delay: d.delay,
    stepDuration: d.step_duration,
    stepPolicy: d.step_policy,
    effectiveStepDuration: d.effective_step_duration,
    refreshCutoffOffset: d.refresh_cutoff_offset,
  }));

export const unmarshalSchemaConfigSchema: z.ZodType<SchemaConfig> = z
  .object({
    json_schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    avro_schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    proto_schema: z
      .lazy(() => unmarshalProtoSchemaSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.json_schema, d.avro_schema, d.proto_schema].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'SchemaConfig.Schema: multiple oneof members set'}
  )
  .transform(d => ({
    schema:
      d.json_schema !== undefined
        ? {$case: 'jsonSchema' as const, jsonSchema: d.json_schema}
        : d.avro_schema !== undefined
          ? {$case: 'avroSchema' as const, avroSchema: d.avro_schema}
          : d.proto_schema !== undefined
            ? {$case: 'protoSchema' as const, protoSchema: d.proto_schema}
            : undefined,
  }));

export const unmarshalSchemaLocatorSchema: z.ZodType<SchemaLocator> = z
  .object({
    confluent_schema: z
      .lazy(() => unmarshalSchemaLocator_ConfluentSchemaSchema)
      .nullish()
      .transform(v => v ?? undefined),
    format: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    registrySchema:
      d.confluent_schema !== undefined
        ? {
            $case: 'confluentSchema' as const,
            confluentSchema: d.confluent_schema,
          }
        : undefined,
    format: d.format,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSchemaLocator_ConfluentSchemaSchema: z.ZodType<SchemaLocator_ConfluentSchema> =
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

export const unmarshalSchemaRegistryConfigSchema: z.ZodType<SchemaRegistryConfig> =
  z
    .object({
      uc_connection: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      api_secret_ref: z
        .lazy(() => unmarshalSecretScopeReferenceSchema)
        .nullish()
        .transform(v => v ?? undefined),
      payload_schema_locator: z
        .lazy(() => unmarshalSchemaLocatorSchema)
        .nullish()
        .transform(v => v ?? undefined),
      key_schema_locator: z
        .lazy(() => unmarshalSchemaLocatorSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ucConnection: d.uc_connection,
      apiSecretRef: d.api_secret_ref,
      payloadSchemaLocator: d.payload_schema_locator,
      keySchemaLocator: d.key_schema_locator,
    }));

export const unmarshalSdpSourceSchema: z.ZodType<SdpSource> = z
  .object({
    pipeline_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    output_table: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    input_tables: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filter_condition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    transformation_sql: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dataframe_schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    date_partition: z
      .lazy(() => unmarshalDatePartitionSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    pipelineId: d.pipeline_id,
    outputTable: d.output_table,
    inputTables: d.input_tables,
    pipelineState: d.pipeline_state,
    filterCondition: d.filter_condition,
    transformationSql: d.transformation_sql,
    dataframeSchema: d.dataframe_schema,
    datePartition: d.date_partition,
  }));

export const unmarshalSecondaryKeysSchema: z.ZodType<SecondaryKeys> = z
  .object({
    feature: z
      .lazy(() => unmarshalFeatureReferenceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    max_keys: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    feature: d.feature,
    key: d.key,
    maxKeys: d.max_keys,
  }));

export const unmarshalSecretScopeReferenceSchema: z.ZodType<SecretScopeReference> =
  z
    .object({
      scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scope: d.scope,
      key: d.key,
    }));

export const unmarshalSlidingWindowSchema: z.ZodType<SlidingWindow> = z
  .object({
    window_duration: z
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
    slide_duration: z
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
    delay: z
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
    offset: z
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
    windowDuration: d.window_duration,
    slideDuration: d.slide_duration,
    delay: d.delay,
    offset: d.offset,
  }));

export const unmarshalSourceLatenessSchema: z.ZodType<SourceLateness> = z
  .object({
    settling_delay: z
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
    settlingDelay: d.settling_delay,
  }));

export const unmarshalStddevPopFunctionSchema: z.ZodType<StddevPopFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
  }));

export const unmarshalStddevSampFunctionSchema: z.ZodType<StddevSampFunction> =
  z
    .object({
      input: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      input: d.input,
    }));

export const unmarshalStreamSchema: z.ZodType<Stream> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source_config: z
      .lazy(() => unmarshalStreamSourceConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    connection_config: z
      .lazy(() => unmarshalStreamConnectionConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    schema_config: z
      .lazy(() => unmarshalStreamSchemaConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    ingestion_config: z
      .lazy(() => unmarshalIngestionConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    record_type_filter: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    excluded_columns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    browse_only: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    sourceConfig: d.source_config,
    connectionConfig: d.connection_config,
    schemaConfig: d.schema_config,
    ingestionConfig: d.ingestion_config,
    recordTypeFilter: d.record_type_filter,
    excludedColumns: d.excluded_columns,
    createTime: d.create_time,
    createdBy: d.created_by,
    updateTime: d.update_time,
    updatedBy: d.updated_by,
    browseOnly: d.browse_only,
  }));

export const unmarshalStreamArnListSchema: z.ZodType<StreamArnList> = z
  .object({
    arns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    arns: d.arns,
  }));

export const unmarshalStreamConnectionConfigSchema: z.ZodType<StreamConnectionConfig> =
  z
    .object({
      uc_connection_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      direct_mtls_config: z
        .lazy(() => unmarshalDirectMtlsConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.uc_connection_name, d.direct_mtls_config].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'StreamConnectionConfig.ConnectionConfig: multiple oneof members set',
      }
    )
    .transform(d => ({
      connectionConfig:
        d.uc_connection_name !== undefined
          ? {
              $case: 'ucConnectionName' as const,
              ucConnectionName: d.uc_connection_name,
            }
          : d.direct_mtls_config !== undefined
            ? {
                $case: 'directMtlsConfig' as const,
                directMtlsConfig: d.direct_mtls_config,
              }
            : undefined,
    }));

export const unmarshalStreamNameListSchema: z.ZodType<StreamNameList> = z
  .object({
    names: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    names: d.names,
  }));

export const unmarshalStreamSchemaConfigSchema: z.ZodType<StreamSchemaConfig> =
  z
    .object({
      direct_schemas: z
        .lazy(() => unmarshalDirectSchemasSchema)
        .nullish()
        .transform(v => v ?? undefined),
      schema_registry_config: z
        .lazy(() => unmarshalSchemaRegistryConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.direct_schemas, d.schema_registry_config].filter(
          v => v !== undefined
        ).length <= 1,
      {message: 'StreamSchemaConfig.SchemaConfig: multiple oneof members set'}
    )
    .transform(d => ({
      schemaConfig:
        d.direct_schemas !== undefined
          ? {$case: 'directSchemas' as const, directSchemas: d.direct_schemas}
          : d.schema_registry_config !== undefined
            ? {
                $case: 'schemaRegistryConfig' as const,
                schemaRegistryConfig: d.schema_registry_config,
              }
            : undefined,
    }));

export const unmarshalStreamSourceSchema: z.ZodType<StreamSource> = z
  .object({
    full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filter_condition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    transformation_sql: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dataframe_schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    date_partition: z
      .lazy(() => unmarshalDatePartitionSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fullName: d.full_name,
    filterCondition: d.filter_condition,
    transformationSql: d.transformation_sql,
    dataframeSchema: d.dataframe_schema,
    datePartition: d.date_partition,
  }));

export const unmarshalStreamSourceConfigSchema: z.ZodType<StreamSourceConfig> =
  z
    .object({
      kafka_stream_config: z
        .lazy(() => unmarshalKafkaStreamConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      kinesis_stream_config: z
        .lazy(() => unmarshalKinesisStreamConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.kafka_stream_config, d.kinesis_stream_config].filter(
          v => v !== undefined
        ).length <= 1,
      {message: 'StreamSourceConfig.SourceConfig: multiple oneof members set'}
    )
    .transform(d => ({
      sourceConfig:
        d.kafka_stream_config !== undefined
          ? {
              $case: 'kafkaStreamConfig' as const,
              kafkaStreamConfig: d.kafka_stream_config,
            }
          : d.kinesis_stream_config !== undefined
            ? {
                $case: 'kinesisStreamConfig' as const,
                kinesisStreamConfig: d.kinesis_stream_config,
              }
            : undefined,
    }));

export const unmarshalStreamingModeSchema: z.ZodType<StreamingMode> = z
  .object({
    mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    freshness_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    shuffle_partitions: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    max_rows_per_second: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    mode: d.mode,
    freshnessTarget: d.freshness_target,
    shufflePartitions: d.shuffle_partitions,
    maxRowsPerSecond: d.max_rows_per_second,
  }));

export const unmarshalSubscriptionModeSchema: z.ZodType<SubscriptionMode> = z
  .object({
    assign: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subscribe: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subscribe_pattern: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.assign, d.subscribe, d.subscribe_pattern].filter(v => v !== undefined)
        .length <= 1,
    {message: 'SubscriptionMode.SubscriptionMode: multiple oneof members set'}
  )
  .transform(d => ({
    subscriptionMode:
      d.assign !== undefined
        ? {$case: 'assign' as const, assign: d.assign}
        : d.subscribe !== undefined
          ? {$case: 'subscribe' as const, subscribe: d.subscribe}
          : d.subscribe_pattern !== undefined
            ? {
                $case: 'subscribePattern' as const,
                subscribePattern: d.subscribe_pattern,
              }
            : undefined,
  }));

export const unmarshalSumFunctionSchema: z.ZodType<SumFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
  }));

export const unmarshalTableTriggerSchema: z.ZodType<TableTrigger> = z
  .object({
    min_time_between_triggers: z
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
    wait_after_last_change: z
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
    condition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    paused: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    minTimeBetweenTriggers: d.min_time_between_triggers,
    waitAfterLastChange: d.wait_after_last_change,
    condition: d.condition,
    paused: d.paused,
  }));

export const unmarshalTimeWindowSchema: z.ZodType<TimeWindow> = z
  .object({
    continuous: z
      .lazy(() => unmarshalContinuousWindowSchema)
      .nullish()
      .transform(v => v ?? undefined),
    tumbling: z
      .lazy(() => unmarshalTumblingWindowSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sliding: z
      .lazy(() => unmarshalSlidingWindowSchema)
      .nullish()
      .transform(v => v ?? undefined),
    rolling: z
      .lazy(() => unmarshalRollingWindowSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sawtooth: z
      .lazy(() => unmarshalSawtoothWindowSchema)
      .nullish()
      .transform(v => v ?? undefined),
    start_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.continuous, d.tumbling, d.sliding, d.rolling, d.sawtooth].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'TimeWindow.WindowType: multiple oneof members set'}
  )
  .transform(d => ({
    windowType:
      d.continuous !== undefined
        ? {$case: 'continuous' as const, continuous: d.continuous}
        : d.tumbling !== undefined
          ? {$case: 'tumbling' as const, tumbling: d.tumbling}
          : d.sliding !== undefined
            ? {$case: 'sliding' as const, sliding: d.sliding}
            : d.rolling !== undefined
              ? {$case: 'rolling' as const, rolling: d.rolling}
              : d.sawtooth !== undefined
                ? {$case: 'sawtooth' as const, sawtooth: d.sawtooth}
                : undefined,
    startTime: d.start_time,
  }));

export const unmarshalTimeseriesColumnSchema: z.ZodType<TimeseriesColumn> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalTriggerMaterializationSetRequestSchema: z.ZodType<TriggerMaterializationSetRequest> =
  z
    .object({
      materialization_set_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      request_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      materialization_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializationSetId: d.materialization_set_id,
      requestId: d.request_id,
      materializationTime: d.materialization_time,
    }));

export const unmarshalTriggerMaterializationSetResponseSchema: z.ZodType<TriggerMaterializationSetResponse> =
  z.object({});

export const unmarshalTumblingWindowSchema: z.ZodType<TumblingWindow> = z
  .object({
    window_duration: z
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
    delay: z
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
    offset: z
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
    windowDuration: d.window_duration,
    delay: d.delay,
    offset: d.offset,
  }));

export const unmarshalUpdateFeatureRequestSchema: z.ZodType<UpdateFeatureRequest> =
  z
    .object({
      feature: z
        .lazy(() => unmarshalFeatureSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Feature>(s, featureFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      feature: d.feature,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateKafkaConfigRequestSchema: z.ZodType<UpdateKafkaConfigRequest> =
  z
    .object({
      kafka_config: z
        .lazy(() => unmarshalKafkaConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<KafkaConfig>(s, kafkaConfigFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      kafkaConfig: d.kafka_config,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateMaterializationSetRequestSchema: z.ZodType<UpdateMaterializationSetRequest> =
  z
    .object({
      materialization_set: z
        .lazy(() => unmarshalMaterializationSetSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<MaterializationSet>(
            s,
            materializationSetFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      request_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializationSet: d.materialization_set,
      updateMask: d.update_mask,
      requestId: d.request_id,
    }));

export const unmarshalUpdateMaterializedFeatureRequestSchema: z.ZodType<UpdateMaterializedFeatureRequest> =
  z
    .object({
      materialized_feature: z
        .lazy(() => unmarshalMaterializedFeatureSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<MaterializedFeature>(
            s,
            materializedFeatureFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      materializedFeature: d.materialized_feature,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateStreamRequestSchema: z.ZodType<UpdateStreamRequest> =
  z
    .object({
      stream: z
        .lazy(() => unmarshalStreamSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Stream>(s, streamFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      stream: d.stream,
      updateMask: d.update_mask,
    }));

export const unmarshalVarPopFunctionSchema: z.ZodType<VarPopFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
  }));

export const unmarshalVarSampFunctionSchema: z.ZodType<VarSampFunction> = z
  .object({
    input: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
  }));

export const marshalAggregationFunctionSchema: z.ZodType = z
  .object({
    operation: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('avg'),
          avg: z.lazy(() => marshalAvgFunctionSchema),
        }),
        z.object({
          $case: z.literal('countFunction'),
          countFunction: z.lazy(() => marshalCountFunctionSchema),
        }),
        z.object({
          $case: z.literal('sum'),
          sum: z.lazy(() => marshalSumFunctionSchema),
        }),
        z.object({
          $case: z.literal('min'),
          min: z.lazy(() => marshalMinFunctionSchema),
        }),
        z.object({
          $case: z.literal('max'),
          max: z.lazy(() => marshalMaxFunctionSchema),
        }),
        z.object({
          $case: z.literal('first'),
          first: z.lazy(() => marshalFirstFunctionSchema),
        }),
        z.object({
          $case: z.literal('last'),
          last: z.lazy(() => marshalLastFunctionSchema),
        }),
        z.object({
          $case: z.literal('approxCountDistinct'),
          approxCountDistinct: z.lazy(
            () => marshalApproxCountDistinctFunctionSchema
          ),
        }),
        z.object({
          $case: z.literal('approxPercentile'),
          approxPercentile: z.lazy(() => marshalApproxPercentileFunctionSchema),
        }),
        z.object({
          $case: z.literal('stddevPop'),
          stddevPop: z.lazy(() => marshalStddevPopFunctionSchema),
        }),
        z.object({
          $case: z.literal('stddevSamp'),
          stddevSamp: z.lazy(() => marshalStddevSampFunctionSchema),
        }),
        z.object({
          $case: z.literal('varPop'),
          varPop: z.lazy(() => marshalVarPopFunctionSchema),
        }),
        z.object({
          $case: z.literal('varSamp'),
          varSamp: z.lazy(() => marshalVarSampFunctionSchema),
        }),
        z.object({
          $case: z.literal('firstN'),
          firstN: z.lazy(() => marshalFirstNFunctionSchema),
        }),
        z.object({
          $case: z.literal('lastN'),
          lastN: z.lazy(() => marshalLastNFunctionSchema),
        }),
        z.object({
          $case: z.literal('firstDistinct'),
          firstDistinct: z.lazy(() => marshalFirstDistinctFunctionSchema),
        }),
        z.object({
          $case: z.literal('lastDistinct'),
          lastDistinct: z.lazy(() => marshalLastDistinctFunctionSchema),
        }),
      ])
      .optional(),
    timeWindow: z.lazy(() => marshalTimeWindowSchema).optional(),
  })
  .transform(d => ({
    ...(d.operation?.$case === 'avg' && {avg: d.operation.avg}),
    ...(d.operation?.$case === 'countFunction' && {
      count_function: d.operation.countFunction,
    }),
    ...(d.operation?.$case === 'sum' && {sum: d.operation.sum}),
    ...(d.operation?.$case === 'min' && {min: d.operation.min}),
    ...(d.operation?.$case === 'max' && {max: d.operation.max}),
    ...(d.operation?.$case === 'first' && {first: d.operation.first}),
    ...(d.operation?.$case === 'last' && {last: d.operation.last}),
    ...(d.operation?.$case === 'approxCountDistinct' && {
      approx_count_distinct: d.operation.approxCountDistinct,
    }),
    ...(d.operation?.$case === 'approxPercentile' && {
      approx_percentile: d.operation.approxPercentile,
    }),
    ...(d.operation?.$case === 'stddevPop' && {
      stddev_pop: d.operation.stddevPop,
    }),
    ...(d.operation?.$case === 'stddevSamp' && {
      stddev_samp: d.operation.stddevSamp,
    }),
    ...(d.operation?.$case === 'varPop' && {var_pop: d.operation.varPop}),
    ...(d.operation?.$case === 'varSamp' && {var_samp: d.operation.varSamp}),
    ...(d.operation?.$case === 'firstN' && {first_n: d.operation.firstN}),
    ...(d.operation?.$case === 'lastN' && {last_n: d.operation.lastN}),
    ...(d.operation?.$case === 'firstDistinct' && {
      first_distinct: d.operation.firstDistinct,
    }),
    ...(d.operation?.$case === 'lastDistinct' && {
      last_distinct: d.operation.lastDistinct,
    }),
    time_window: d.timeWindow,
  }));

export const marshalApiErrorSchema: z.ZodType = z
  .object({
    errorCode: z.string().optional(),
    message: z.string().optional(),
    stackTrace: z.string().optional(),
    details: z.array(z.record(z.string(), z.unknown())).optional(),
  })
  .transform(d => ({
    error_code: d.errorCode,
    message: d.message,
    stack_trace: d.stackTrace,
    details: d.details,
  }));

export const marshalApproxCountDistinctFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
    relativeSd: z.number().optional(),
    relativeError: z.number().optional(),
  })
  .transform(d => ({
    input: d.input,
    relative_sd: d.relativeSd,
    relative_error: d.relativeError,
  }));

export const marshalApproxPercentileFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
    percentile: z.number().optional(),
    accuracy: z.bigint().optional(),
    relativeError: z.number().optional(),
  })
  .transform(d => ({
    input: d.input,
    percentile: d.percentile,
    accuracy: d.accuracy,
    relative_error: d.relativeError,
  }));

export const marshalAuthConfigSchema: z.ZodType = z
  .object({
    authConfig: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('ucServiceCredentialName'),
          ucServiceCredentialName: z.string(),
        }),
        z.object({
          $case: z.literal('mtlsConfig'),
          mtlsConfig: z.lazy(() => marshalMtlsConfigSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.authConfig?.$case === 'ucServiceCredentialName' && {
      uc_service_credential_name: d.authConfig.ucServiceCredentialName,
    }),
    ...(d.authConfig?.$case === 'mtlsConfig' && {
      mtls_config: d.authConfig.mtlsConfig,
    }),
  }));

export const marshalAvgFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
  })
  .transform(d => ({
    input: d.input,
  }));

export const marshalBackfillDateRangeStatusSchema: z.ZodType = z
  .object({
    dateRange: z.lazy(() => marshalBackfillRangeSchema).optional(),
    state: z.string().optional(),
    phase: z.string().optional(),
  })
  .transform(d => ({
    date_range: d.dateRange,
    state: d.state,
    phase: d.phase,
  }));

export const marshalBackfillFeaturesRequestSchema: z.ZodType = z
  .object({
    featureFullNames: z.array(z.string()).optional(),
    backfillRanges: z
      .array(z.lazy(() => marshalBackfillRangeSchema))
      .optional(),
    requestId: z.string().optional(),
    tags: z.record(z.string(), z.string()).optional(),
    budgetPolicyId: z.string().optional(),
  })
  .transform(d => ({
    feature_full_names: d.featureFullNames,
    backfill_ranges: d.backfillRanges,
    request_id: d.requestId,
    tags: d.tags,
    budget_policy_id: d.budgetPolicyId,
  }));

export const marshalBackfillFeaturesResponseSchema: z.ZodType = z.object({});

export const marshalBackfillOperationMetadataSchema: z.ZodType = z
  .object({
    featureFullNames: z.array(z.string()).optional(),
    backfillRanges: z
      .array(z.lazy(() => marshalBackfillRangeSchema))
      .optional(),
    state: z.string().optional(),
    featureStatuses: z
      .array(z.lazy(() => marshalFeatureBackfillStatusSchema))
      .optional(),
    phase: z.string().optional(),
    lastProgressTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    percentComplete: z.number().optional(),
    estimatedEndTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    offlineRowsWritten: z.bigint().optional(),
  })
  .transform(d => ({
    feature_full_names: d.featureFullNames,
    backfill_ranges: d.backfillRanges,
    state: d.state,
    feature_statuses: d.featureStatuses,
    phase: d.phase,
    last_progress_time: d.lastProgressTime,
    percent_complete: d.percentComplete,
    estimated_end_time: d.estimatedEndTime,
    offline_rows_written: d.offlineRowsWritten,
  }));

export const marshalBackfillRangeSchema: z.ZodType = z
  .object({
    startTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    endTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    start_time: d.startTime,
    end_time: d.endTime,
  }));

export const marshalBackfillSourceSchema: z.ZodType = z
  .object({
    backfillSource: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('deltaTableSource'),
          deltaTableSource: z.lazy(() => marshalDeltaTableSourceSchema),
        }),
        z.object({
          $case: z.literal('deltaTableName'),
          deltaTableName: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.backfillSource?.$case === 'deltaTableSource' && {
      delta_table_source: d.backfillSource.deltaTableSource,
    }),
    ...(d.backfillSource?.$case === 'deltaTableName' && {
      delta_table_name: d.backfillSource.deltaTableName,
    }),
  }));

export const marshalBatchCreateMaterializedFeaturesRequestSchema: z.ZodType = z
  .object({
    requests: z
      .array(z.lazy(() => marshalCreateMaterializedFeatureRequestSchema))
      .optional(),
  })
  .transform(d => ({
    requests: d.requests,
  }));

export const marshalBatchCreateMaterializedFeaturesResponseSchema: z.ZodType = z
  .object({
    materializedFeatures: z
      .array(z.lazy(() => marshalMaterializedFeatureSchema))
      .optional(),
  })
  .transform(d => ({
    materialized_features: d.materializedFeatures,
  }));

export const marshalCancelOperationRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalColumnIdentifierSchema: z.ZodType = z
  .object({
    variantExprPath: z.string().optional(),
  })
  .transform(d => ({
    variant_expr_path: d.variantExprPath,
  }));

export const marshalColumnSelectionSchema: z.ZodType = z
  .object({
    column: z.string().optional(),
  })
  .transform(d => ({
    column: d.column,
  }));

export const marshalContinuousWindowSchema: z.ZodType = z
  .object({
    windowDuration: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    offset: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
  })
  .transform(d => ({
    window_duration: d.windowDuration,
    offset: d.offset,
  }));

export const marshalCountFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
  })
  .transform(d => ({
    input: d.input,
  }));

export const marshalCreateFeatureRequestSchema: z.ZodType = z
  .object({
    feature: z.lazy(() => marshalFeatureSchema).optional(),
  })
  .transform(d => ({
    feature: d.feature,
  }));

export const marshalCreateFeatureSpecRequestSchema: z.ZodType = z
  .object({
    featureSpec: z.lazy(() => marshalFeatureSpecSchema).optional(),
  })
  .transform(d => ({
    feature_spec: d.featureSpec,
  }));

export const marshalCreateKafkaConfigRequestSchema: z.ZodType = z
  .object({
    kafkaConfig: z.lazy(() => marshalKafkaConfigSchema).optional(),
  })
  .transform(d => ({
    kafka_config: d.kafkaConfig,
  }));

export const marshalCreateMaterializationSetRequestSchema: z.ZodType = z
  .object({
    materializationSet: z
      .lazy(() => marshalMaterializationSetSchema)
      .optional(),
    requestId: z.string().optional(),
  })
  .transform(d => ({
    materialization_set: d.materializationSet,
    request_id: d.requestId,
  }));

export const marshalCreateMaterializedFeatureRequestSchema: z.ZodType = z
  .object({
    materializedFeature: z
      .lazy(() => marshalMaterializedFeatureSchema)
      .optional(),
  })
  .transform(d => ({
    materialized_feature: d.materializedFeature,
  }));

export const marshalCreateStreamRequestSchema: z.ZodType = z
  .object({
    stream: z.lazy(() => marshalStreamSchema).optional(),
  })
  .transform(d => ({
    stream: d.stream,
  }));

export const marshalCronScheduleSchema: z.ZodType = z
  .object({
    cronExpression: z.string().optional(),
    mode: z.string().optional(),
    timezoneId: z.string().optional(),
    paused: z.boolean().optional(),
  })
  .transform(d => ({
    cron_expression: d.cronExpression,
    mode: d.mode,
    timezone_id: d.timezoneId,
    paused: d.paused,
  }));

export const marshalCustomUdfSchema: z.ZodType = z
  .object({
    functionPath: z.string().optional(),
    inputBindings: z.array(z.lazy(() => marshalInputBindingSchema)).optional(),
  })
  .transform(d => ({
    function_path: d.functionPath,
    input_bindings: d.inputBindings,
  }));

export const marshalDataSourceSchema: z.ZodType = z
  .object({
    dataSource: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('deltaTableSource'),
          deltaTableSource: z.lazy(() => marshalDeltaTableSourceSchema),
        }),
        z.object({
          $case: z.literal('kafkaSource'),
          kafkaSource: z.lazy(() => marshalKafkaSourceSchema),
        }),
        z.object({
          $case: z.literal('requestSource'),
          requestSource: z.lazy(() => marshalRequestSourceSchema),
        }),
        z.object({
          $case: z.literal('streamSource'),
          streamSource: z.lazy(() => marshalStreamSourceSchema),
        }),
        z.object({
          $case: z.literal('featureViewSource'),
          featureViewSource: z.lazy(() => marshalFeatureViewSourceSchema),
        }),
        z.object({
          $case: z.literal('sdpSource'),
          sdpSource: z.lazy(() => marshalSdpSourceSchema),
        }),
        z.object({
          $case: z.literal('icebergTableSource'),
          icebergTableSource: z.lazy(() => marshalIcebergTableSourceSchema),
        }),
      ])
      .optional(),
    lateness: z.lazy(() => marshalSourceLatenessSchema).optional(),
  })
  .transform(d => ({
    ...(d.dataSource?.$case === 'deltaTableSource' && {
      delta_table_source: d.dataSource.deltaTableSource,
    }),
    ...(d.dataSource?.$case === 'kafkaSource' && {
      kafka_source: d.dataSource.kafkaSource,
    }),
    ...(d.dataSource?.$case === 'requestSource' && {
      request_source: d.dataSource.requestSource,
    }),
    ...(d.dataSource?.$case === 'streamSource' && {
      stream_source: d.dataSource.streamSource,
    }),
    ...(d.dataSource?.$case === 'featureViewSource' && {
      feature_view_source: d.dataSource.featureViewSource,
    }),
    ...(d.dataSource?.$case === 'sdpSource' && {
      sdp_source: d.dataSource.sdpSource,
    }),
    ...(d.dataSource?.$case === 'icebergTableSource' && {
      iceberg_table_source: d.dataSource.icebergTableSource,
    }),
    lateness: d.lateness,
  }));

export const marshalDatePartitionSchema: z.ZodType = z
  .object({
    column: z.string().optional(),
    representation: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('sparkDatetimeFormat'),
          sparkDatetimeFormat: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    column: d.column,
    ...(d.representation?.$case === 'sparkDatetimeFormat' && {
      spark_datetime_format: d.representation.sparkDatetimeFormat,
    }),
  }));

export const marshalDeclarativeFeatureSchema: z.ZodType = z
  .object({
    feature: z.string().optional(),
  })
  .transform(d => ({
    feature: d.feature,
  }));

export const marshalDefaultValueSchema: z.ZodType = z
  .object({
    feature: z.string().optional(),
    defaultValue: z.string().optional(),
  })
  .transform(d => ({
    feature: d.feature,
    default_value: d.defaultValue,
  }));

export const marshalDeleteFeatureRequestSchema: z.ZodType = z
  .object({
    fullName: z.string().optional(),
  })
  .transform(d => ({
    full_name: d.fullName,
  }));

export const marshalDeleteFeatureSpecRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteKafkaConfigRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteMaterializationSetRequestSchema: z.ZodType = z
  .object({
    materializationSetId: z.string().optional(),
    allowMissing: z.boolean().optional(),
    requestId: z.string().optional(),
  })
  .transform(d => ({
    materialization_set_id: d.materializationSetId,
    allow_missing: d.allowMissing,
    request_id: d.requestId,
  }));

export const marshalDeleteMaterializedFeatureRequestSchema: z.ZodType = z
  .object({
    materializedFeatureId: z.string().optional(),
  })
  .transform(d => ({
    materialized_feature_id: d.materializedFeatureId,
  }));

export const marshalDeleteStreamRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeltaTableSourceSchema: z.ZodType = z
  .object({
    fullName: z.string().optional(),
    entityColumns: z.array(z.string()).optional(),
    timeseriesColumn: z.string().optional(),
    filterCondition: z.string().optional(),
    transformationSql: z.string().optional(),
    dataframeSchema: z.string().optional(),
    datePartition: z.lazy(() => marshalDatePartitionSchema).optional(),
  })
  .transform(d => ({
    full_name: d.fullName,
    entity_columns: d.entityColumns,
    timeseries_column: d.timeseriesColumn,
    filter_condition: d.filterCondition,
    transformation_sql: d.transformationSql,
    dataframe_schema: d.dataframeSchema,
    date_partition: d.datePartition,
  }));

export const marshalDirectMtlsConfigSchema: z.ZodType = z
  .object({
    bootstrapServers: z.string().optional(),
    mtlsConfig: z.lazy(() => marshalMtlsConfigSchema).optional(),
  })
  .transform(d => ({
    bootstrap_servers: d.bootstrapServers,
    mtls_config: d.mtlsConfig,
  }));

export const marshalDirectSchemasSchema: z.ZodType = z
  .object({
    payloadSchema: z.lazy(() => marshalSchemaConfigSchema).optional(),
    keySchema: z.lazy(() => marshalSchemaConfigSchema).optional(),
  })
  .transform(d => ({
    payload_schema: d.payloadSchema,
    key_schema: d.keySchema,
  }));

export const marshalEntityBindingSchema: z.ZodType = z
  .object({
    entity: z.string().optional(),
    input: z.lazy(() => marshalInputReferenceSchema).optional(),
  })
  .transform(d => ({
    entity: d.entity,
    input: d.input,
  }));

export const marshalEntityColumnSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalExternalTriggerSchema: z.ZodType = z.object({});

export const marshalFeatureSchema: z.ZodType = z
  .object({
    fullName: z.string().optional(),
    source: z.lazy(() => marshalDataSourceSchema).optional(),
    inputs: z.array(z.string()).optional(),
    function: z.lazy(() => marshalFunctionSchema).optional(),
    timeWindow: z.lazy(() => marshalTimeWindowSchema).optional(),
    description: z.string().optional(),
    filterCondition: z.string().optional(),
    lineageContext: z.lazy(() => marshalLineageContextSchema).optional(),
    entities: z.array(z.lazy(() => marshalEntityColumnSchema)).optional(),
    timeseriesColumn: z.lazy(() => marshalTimeseriesColumnSchema).optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    name: z.string().optional(),
    createdAt: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createdBy: z.string().optional(),
    outputDataType: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('outputTypeText'),
          outputTypeText: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    full_name: d.fullName,
    source: d.source,
    inputs: d.inputs,
    function: d.function,
    time_window: d.timeWindow,
    description: d.description,
    filter_condition: d.filterCondition,
    lineage_context: d.lineageContext,
    entities: d.entities,
    timeseries_column: d.timeseriesColumn,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    name: d.name,
    created_at: d.createdAt,
    created_by: d.createdBy,
    ...(d.outputDataType?.$case === 'outputTypeText' && {
      output_type_text: d.outputDataType.outputTypeText,
    }),
  }));

export const marshalFeatureBackfillStatusSchema: z.ZodType = z
  .object({
    featureFullName: z.string().optional(),
    dateStatuses: z
      .array(z.lazy(() => marshalBackfillDateRangeStatusSchema))
      .optional(),
  })
  .transform(d => ({
    feature_full_name: d.featureFullName,
    date_statuses: d.dateStatuses,
  }));

export const marshalFeatureFunctionSchema: z.ZodType = z
  .object({
    udf: z.string().optional(),
    inputBindings: z
      .array(z.lazy(() => marshalFeatureFunction_InputBindingSchema))
      .optional(),
    output: z.string().optional(),
  })
  .transform(d => ({
    udf: d.udf,
    input_bindings: d.inputBindings,
    output: d.output,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalFeatureFunction_InputBindingSchema: z.ZodType = z
  .object({
    parameter: z.string().optional(),
    boundFeature: z.string().optional(),
  })
  .transform(d => ({
    parameter: d.parameter,
    bound_feature: d.boundFeature,
  }));

export const marshalFeatureLookupSchema: z.ZodType = z
  .object({
    table: z.string().optional(),
    lookupKeys: z.array(z.string()).optional(),
    featureNames: z.array(z.string()).optional(),
    renameOutputs: z.array(z.lazy(() => marshalRenameOutputSchema)).optional(),
    timestampLookupKeys: z.array(z.string()).optional(),
    lookbackWindow: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    defaultValues: z.array(z.lazy(() => marshalDefaultValueSchema)).optional(),
  })
  .transform(d => ({
    table: d.table,
    lookup_keys: d.lookupKeys,
    feature_names: d.featureNames,
    rename_outputs: d.renameOutputs,
    timestamp_lookup_keys: d.timestampLookupKeys,
    lookback_window: d.lookbackWindow,
    default_values: d.defaultValues,
  }));

export const marshalFeatureReferenceSchema: z.ZodType = z
  .object({
    feature: z.string().optional(),
  })
  .transform(d => ({
    feature: d.feature,
  }));

export const marshalFeatureSpecSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    features: z.array(z.lazy(() => marshalFeaturesSchema)).optional(),
    excludeColumns: z.array(z.string()).optional(),
    pipRequirementsSpec: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('extraPipRequirements'),
          extraPipRequirements: z.lazy(() => marshalPipRequirementsSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    features: d.features,
    exclude_columns: d.excludeColumns,
    ...(d.pipRequirementsSpec?.$case === 'extraPipRequirements' && {
      extra_pip_requirements: d.pipRequirementsSpec.extraPipRequirements,
    }),
  }));

export const marshalFeatureViewSourceSchema: z.ZodType = z
  .object({
    featureReferences: z
      .array(z.lazy(() => marshalFeatureReferenceSchema))
      .optional(),
  })
  .transform(d => ({
    feature_references: d.featureReferences,
  }));

export const marshalFeaturesSchema: z.ZodType = z
  .object({
    feature: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('featureLookup'),
          featureLookup: z.lazy(() => marshalFeatureLookupSchema),
        }),
        z.object({
          $case: z.literal('featureFunction'),
          featureFunction: z.lazy(() => marshalFeatureFunctionSchema),
        }),
        z.object({
          $case: z.literal('declarativeFeature'),
          declarativeFeature: z.lazy(() => marshalDeclarativeFeatureSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.feature?.$case === 'featureLookup' && {
      feature_lookup: d.feature.featureLookup,
    }),
    ...(d.feature?.$case === 'featureFunction' && {
      feature_function: d.feature.featureFunction,
    }),
    ...(d.feature?.$case === 'declarativeFeature' && {
      declarative_feature: d.feature.declarativeFeature,
    }),
  }));

export const marshalFieldDefinitionSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    dataType: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    data_type: d.dataType,
  }));

export const marshalFirstDistinctFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
    n: z.bigint().optional(),
    ignoreNulls: z.boolean().optional(),
  })
  .transform(d => ({
    input: d.input,
    n: d.n,
    ignore_nulls: d.ignoreNulls,
  }));

export const marshalFirstFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
    ignoreNulls: z.boolean().optional(),
  })
  .transform(d => ({
    input: d.input,
    ignore_nulls: d.ignoreNulls,
  }));

export const marshalFirstNFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
    n: z.bigint().optional(),
    ignoreNulls: z.boolean().optional(),
  })
  .transform(d => ({
    input: d.input,
    n: d.n,
    ignore_nulls: d.ignoreNulls,
  }));

export const marshalFlatSchemaSchema: z.ZodType = z
  .object({
    fields: z.array(z.lazy(() => marshalFieldDefinitionSchema)).optional(),
  })
  .transform(d => ({
    fields: d.fields,
  }));

export const marshalFunctionSchema: z.ZodType = z
  .object({
    functionType: z.string().optional(),
    extraParameters: z
      .array(z.lazy(() => marshalFunctionExtraParameterSchema))
      .optional(),
    function: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('aggregationFunction'),
          aggregationFunction: z.lazy(() => marshalAggregationFunctionSchema),
        }),
        z.object({
          $case: z.literal('columnSelection'),
          columnSelection: z.lazy(() => marshalColumnSelectionSchema),
        }),
        z.object({
          $case: z.literal('customUdf'),
          customUdf: z.lazy(() => marshalCustomUdfSchema),
        }),
        z.object({
          $case: z.literal('secondaryKeys'),
          secondaryKeys: z.lazy(() => marshalSecondaryKeysSchema),
        }),
        z.object({
          $case: z.literal('lookup'),
          lookup: z.lazy(() => marshalLookupSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    function_type: d.functionType,
    extra_parameters: d.extraParameters,
    ...(d.function?.$case === 'aggregationFunction' && {
      aggregation_function: d.function.aggregationFunction,
    }),
    ...(d.function?.$case === 'columnSelection' && {
      column_selection: d.function.columnSelection,
    }),
    ...(d.function?.$case === 'customUdf' && {
      custom_udf: d.function.customUdf,
    }),
    ...(d.function?.$case === 'secondaryKeys' && {
      secondary_keys: d.function.secondaryKeys,
    }),
    ...(d.function?.$case === 'lookup' && {lookup: d.function.lookup}),
  }));

export const marshalFunctionExtraParameterSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalGetFeatureRequestSchema: z.ZodType = z
  .object({
    fullName: z.string().optional(),
  })
  .transform(d => ({
    full_name: d.fullName,
  }));

export const marshalGetFeatureSpecRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetKafkaConfigRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetMaterializationSetRequestSchema: z.ZodType = z
  .object({
    materializationSetId: z.string().optional(),
  })
  .transform(d => ({
    materialization_set_id: d.materializationSetId,
  }));

export const marshalGetMaterializedFeatureRequestSchema: z.ZodType = z
  .object({
    materializedFeatureId: z.string().optional(),
  })
  .transform(d => ({
    materialized_feature_id: d.materializedFeatureId,
  }));

export const marshalGetOperationRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetStreamRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalIcebergTableSourceSchema: z.ZodType = z
  .object({
    fullName: z.string().optional(),
    filterCondition: z.string().optional(),
    transformationSql: z.string().optional(),
    dataframeSchema: z.string().optional(),
    datePartition: z.lazy(() => marshalDatePartitionSchema).optional(),
  })
  .transform(d => ({
    full_name: d.fullName,
    filter_condition: d.filterCondition,
    transformation_sql: d.transformationSql,
    dataframe_schema: d.dataframeSchema,
    date_partition: d.datePartition,
  }));

export const marshalIngestionConfigSchema: z.ZodType = z
  .object({
    ingestionDestination: z
      .lazy(() => marshalIngestionDestinationSchema)
      .optional(),
    backfillSource: z.lazy(() => marshalBackfillSourceSchema).optional(),
    deduplicationColumns: z.array(z.string()).optional(),
    ingestionPipelineId: z.string().optional(),
    ingestionJobId: z.bigint().optional(),
    backfillJobId: z.bigint().optional(),
    tags: z.record(z.string(), z.string()).optional(),
    budgetPolicyId: z.string().optional(),
  })
  .transform(d => ({
    ingestion_destination: d.ingestionDestination,
    backfill_source: d.backfillSource,
    deduplication_columns: d.deduplicationColumns,
    ingestion_pipeline_id: d.ingestionPipelineId,
    ingestion_job_id: d.ingestionJobId,
    backfill_job_id: d.backfillJobId,
    tags: d.tags,
    budget_policy_id: d.budgetPolicyId,
  }));

export const marshalIngestionDestinationSchema: z.ZodType = z
  .object({
    ingestionDestination: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('deltaTableName'),
          deltaTableName: z.string(),
        }),
        z.object({$case: z.literal('viewName'), viewName: z.string()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.ingestionDestination?.$case === 'deltaTableName' && {
      delta_table_name: d.ingestionDestination.deltaTableName,
    }),
    ...(d.ingestionDestination?.$case === 'viewName' && {
      view_name: d.ingestionDestination.viewName,
    }),
  }));

export const marshalInputBindingSchema: z.ZodType = z
  .object({
    parameter: z.string().optional(),
    column: z.string().optional(),
  })
  .transform(d => ({
    parameter: d.parameter,
    column: d.column,
  }));

export const marshalInputReferenceSchema: z.ZodType = z
  .object({
    source: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('feature'),
          feature: z.lazy(() => marshalFeatureReferenceSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.source?.$case === 'feature' && {feature: d.source.feature}),
  }));

export const marshalJobContextSchema: z.ZodType = z
  .object({
    jobId: z.bigint().optional(),
    jobRunId: z.bigint().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    job_run_id: d.jobRunId,
  }));

export const marshalKafkaConfigSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    bootstrapServers: z.string().optional(),
    subscriptionMode: z.lazy(() => marshalSubscriptionModeSchema).optional(),
    authConfig: z.lazy(() => marshalAuthConfigSchema).optional(),
    keySchema: z.lazy(() => marshalSchemaConfigSchema).optional(),
    valueSchema: z.lazy(() => marshalSchemaConfigSchema).optional(),
    extraOptions: z.record(z.string(), z.string()).optional(),
    backfillSource: z.lazy(() => marshalBackfillSourceSchema).optional(),
    ingestionConfig: z.lazy(() => marshalIngestionConfigSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    bootstrap_servers: d.bootstrapServers,
    subscription_mode: d.subscriptionMode,
    auth_config: d.authConfig,
    key_schema: d.keySchema,
    value_schema: d.valueSchema,
    extra_options: d.extraOptions,
    backfill_source: d.backfillSource,
    ingestion_config: d.ingestionConfig,
  }));

export const marshalKafkaSourceSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    entityColumnIdentifiers: z
      .array(z.lazy(() => marshalColumnIdentifierSchema))
      .optional(),
    timeseriesColumnIdentifier: z
      .lazy(() => marshalColumnIdentifierSchema)
      .optional(),
    filterCondition: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    entity_column_identifiers: d.entityColumnIdentifiers,
    timeseries_column_identifier: d.timeseriesColumnIdentifier,
    filter_condition: d.filterCondition,
  }));

export const marshalKafkaStreamConfigSchema: z.ZodType = z
  .object({
    subscriptionMode: z
      .lazy(() => marshalKafkaSubscriptionModeSchema)
      .optional(),
    extraOptions: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    subscription_mode: d.subscriptionMode,
    extra_options: d.extraOptions,
  }));

export const marshalKafkaSubscriptionModeSchema: z.ZodType = z
  .object({
    subscriptionMode: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('assign'), assign: z.string()}),
        z.object({$case: z.literal('subscribe'), subscribe: z.string()}),
        z.object({
          $case: z.literal('subscribePattern'),
          subscribePattern: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.subscriptionMode?.$case === 'assign' && {
      assign: d.subscriptionMode.assign,
    }),
    ...(d.subscriptionMode?.$case === 'subscribe' && {
      subscribe: d.subscriptionMode.subscribe,
    }),
    ...(d.subscriptionMode?.$case === 'subscribePattern' && {
      subscribe_pattern: d.subscriptionMode.subscribePattern,
    }),
  }));

export const marshalKinesisStreamConfigSchema: z.ZodType = z
  .object({
    streamIdentifier: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('streamNames'),
          streamNames: z.lazy(() => marshalStreamNameListSchema),
        }),
        z.object({
          $case: z.literal('streamArns'),
          streamArns: z.lazy(() => marshalStreamArnListSchema),
        }),
      ])
      .optional(),
    extraOptions: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    ...(d.streamIdentifier?.$case === 'streamNames' && {
      stream_names: d.streamIdentifier.streamNames,
    }),
    ...(d.streamIdentifier?.$case === 'streamArns' && {
      stream_arns: d.streamIdentifier.streamArns,
    }),
    extra_options: d.extraOptions,
  }));

export const marshalLastDistinctFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
    n: z.bigint().optional(),
    ignoreNulls: z.boolean().optional(),
  })
  .transform(d => ({
    input: d.input,
    n: d.n,
    ignore_nulls: d.ignoreNulls,
  }));

export const marshalLastFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
    ignoreNulls: z.boolean().optional(),
  })
  .transform(d => ({
    input: d.input,
    ignore_nulls: d.ignoreNulls,
  }));

export const marshalLastNFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
    n: z.bigint().optional(),
    ignoreNulls: z.boolean().optional(),
  })
  .transform(d => ({
    input: d.input,
    n: d.n,
    ignore_nulls: d.ignoreNulls,
  }));

export const marshalLineageContextSchema: z.ZodType = z
  .object({
    notebookId: z.bigint().optional(),
    jobContext: z.lazy(() => marshalJobContextSchema).optional(),
  })
  .transform(d => ({
    notebook_id: d.notebookId,
    job_context: d.jobContext,
  }));

export const marshalListFeaturesRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
  }));

export const marshalListFeaturesResponseSchema: z.ZodType = z
  .object({
    features: z.array(z.lazy(() => marshalFeatureSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    features: d.features,
    next_page_token: d.nextPageToken,
  }));

export const marshalListKafkaConfigsRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListKafkaConfigsResponseSchema: z.ZodType = z
  .object({
    kafkaConfigs: z.array(z.lazy(() => marshalKafkaConfigSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    kafka_configs: d.kafkaConfigs,
    next_page_token: d.nextPageToken,
  }));

export const marshalListMaterializedFeaturesRequestSchema: z.ZodType = z
  .object({
    featureName: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    feature_name: d.featureName,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListMaterializedFeaturesResponseSchema: z.ZodType = z
  .object({
    materializedFeatures: z
      .array(z.lazy(() => marshalMaterializedFeatureSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    materialized_features: d.materializedFeatures,
    next_page_token: d.nextPageToken,
  }));

export const marshalListStreamsRequestSchema: z.ZodType = z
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

export const marshalListStreamsResponseSchema: z.ZodType = z
  .object({
    streams: z.array(z.lazy(() => marshalStreamSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    streams: d.streams,
    next_page_token: d.nextPageToken,
  }));

export const marshalLookupSchema: z.ZodType = z
  .object({
    feature: z.lazy(() => marshalFeatureReferenceSchema).optional(),
    entities: z.array(z.lazy(() => marshalEntityBindingSchema)).optional(),
  })
  .transform(d => ({
    feature: d.feature,
    entities: d.entities,
  }));

export const marshalMaterializationDurationWarningNotificationSchema: z.ZodType =
  z
    .object({
      threshold: z
        .any()
        .transform((d: Temporal.Duration) => durationToWire(d))
        .optional(),
      emailAddresses: z.array(z.string()).optional(),
      destinationIds: z.array(z.string()).optional(),
    })
    .transform(d => ({
      threshold: d.threshold,
      email_addresses: d.emailAddresses,
      destination_ids: d.destinationIds,
    }));

export const marshalMaterializationFailureNotificationSchema: z.ZodType = z
  .object({
    emailAddresses: z.array(z.string()).optional(),
    destinationIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    email_addresses: d.emailAddresses,
    destination_ids: d.destinationIds,
  }));

export const marshalMaterializationNotificationsSchema: z.ZodType = z
  .object({
    onSuccess: z
      .lazy(() => marshalMaterializationSuccessNotificationSchema)
      .optional(),
    onFailure: z
      .lazy(() => marshalMaterializationFailureNotificationSchema)
      .optional(),
    onDurationWarning: z
      .lazy(() => marshalMaterializationDurationWarningNotificationSchema)
      .optional(),
  })
  .transform(d => ({
    on_success: d.onSuccess,
    on_failure: d.onFailure,
    on_duration_warning: d.onDurationWarning,
  }));

export const marshalMaterializationRunProgressSchema: z.ZodType = z
  .object({
    materializedFeatureIds: z.array(z.string()).optional(),
    state: z.string().optional(),
    error: z.lazy(() => marshalApiErrorSchema).optional(),
  })
  .transform(d => ({
    materialized_feature_ids: d.materializedFeatureIds,
    state: d.state,
    error: d.error,
  }));

export const marshalMaterializationSetSchema: z.ZodType = z
  .object({
    materializationSetId: z.string().optional(),
    materializedFeatures: z
      .array(z.lazy(() => marshalMaterializedFeatureSchema))
      .optional(),
  })
  .transform(d => ({
    materialization_set_id: d.materializationSetId,
    materialized_features: d.materializedFeatures,
  }));

export const marshalMaterializationSetDeletionProgressSchema: z.ZodType = z
  .object({
    deletedMaterializedFeatureIds: z.array(z.string()).optional(),
    failedMaterializedFeatures: z
      .array(z.lazy(() => marshalMaterializedFeatureChangeFailureSchema))
      .optional(),
  })
  .transform(d => ({
    deleted_materialized_feature_ids: d.deletedMaterializedFeatureIds,
    failed_materialized_features: d.failedMaterializedFeatures,
  }));

export const marshalMaterializationSetOperationMetadataSchema: z.ZodType = z
  .object({
    featureFullNames: z.array(z.string()).optional(),
    state: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    materializationSetId: z.string().optional(),
    progress: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('deletionProgress'),
          deletionProgress: z.lazy(
            () => marshalMaterializationSetDeletionProgressSchema
          ),
        }),
        z.object({
          $case: z.literal('updateProgress'),
          updateProgress: z.lazy(
            () => marshalMaterializationSetUpdateProgressSchema
          ),
        }),
        z.object({
          $case: z.literal('triggerProgress'),
          triggerProgress: z.lazy(
            () => marshalMaterializationSetTriggerProgressSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    feature_full_names: d.featureFullNames,
    state: d.state,
    create_time: d.createTime,
    materialization_set_id: d.materializationSetId,
    ...(d.progress?.$case === 'deletionProgress' && {
      deletion_progress: d.progress.deletionProgress,
    }),
    ...(d.progress?.$case === 'updateProgress' && {
      update_progress: d.progress.updateProgress,
    }),
    ...(d.progress?.$case === 'triggerProgress' && {
      trigger_progress: d.progress.triggerProgress,
    }),
  }));

export const marshalMaterializationSetTriggerProgressSchema: z.ZodType = z
  .object({
    runs: z
      .array(z.lazy(() => marshalMaterializationRunProgressSchema))
      .optional(),
    materializationTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    runs: d.runs,
    materialization_time: d.materializationTime,
  }));

export const marshalMaterializationSetUpdateProgressSchema: z.ZodType = z
  .object({
    updatedMaterializedFeatureIds: z.array(z.string()).optional(),
    deletedMaterializedFeatureIds: z.array(z.string()).optional(),
    failedMaterializedFeatures: z
      .array(z.lazy(() => marshalMaterializedFeatureChangeFailureSchema))
      .optional(),
  })
  .transform(d => ({
    updated_materialized_feature_ids: d.updatedMaterializedFeatureIds,
    deleted_materialized_feature_ids: d.deletedMaterializedFeatureIds,
    failed_materialized_features: d.failedMaterializedFeatures,
  }));

export const marshalMaterializationSuccessNotificationSchema: z.ZodType = z
  .object({
    emailAddresses: z.array(z.string()).optional(),
    destinationIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    email_addresses: d.emailAddresses,
    destination_ids: d.destinationIds,
  }));

export const marshalMaterializedFeatureSchema: z.ZodType = z
  .object({
    materializedFeatureId: z.string().optional(),
    featureName: z.string().optional(),
    destination: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('offlineStoreConfig'),
          offlineStoreConfig: z.lazy(() => marshalOfflineStoreConfigSchema),
        }),
        z.object({
          $case: z.literal('onlineStoreConfig'),
          onlineStoreConfig: z.lazy(() => marshalOnlineStoreConfigSchema),
        }),
      ])
      .optional(),
    tableName: z.string().optional(),
    pipelineScheduleState: z.string().optional(),
    lastMaterializationTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    cronSchedule: z.string().optional(),
    isOnline: z.boolean().optional(),
    trigger: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('cronScheduleTrigger'),
          cronScheduleTrigger: z.lazy(() => marshalCronScheduleSchema),
        }),
        z.object({
          $case: z.literal('tableTrigger'),
          tableTrigger: z.lazy(() => marshalTableTriggerSchema),
        }),
        z.object({
          $case: z.literal('streamingMode'),
          streamingMode: z.lazy(() => marshalStreamingModeSchema),
        }),
        z.object({
          $case: z.literal('externalTrigger'),
          externalTrigger: z.lazy(() => marshalExternalTriggerSchema),
        }),
      ])
      .optional(),
    latestBackfillOperation: z.string().optional(),
    tags: z.record(z.string(), z.string()).optional(),
    budgetPolicyId: z.string().optional(),
    pipelineId: z.string().optional(),
    jobId: z.bigint().optional(),
    notifications: z
      .lazy(() => marshalMaterializationNotificationsSchema)
      .optional(),
    materializationSetId: z.string().optional(),
    operations: z
      .lazy(() => marshalMaterializedFeatureOperationsSchema)
      .optional(),
  })
  .transform(d => ({
    materialized_feature_id: d.materializedFeatureId,
    feature_name: d.featureName,
    ...(d.destination?.$case === 'offlineStoreConfig' && {
      offline_store_config: d.destination.offlineStoreConfig,
    }),
    ...(d.destination?.$case === 'onlineStoreConfig' && {
      online_store_config: d.destination.onlineStoreConfig,
    }),
    table_name: d.tableName,
    pipeline_schedule_state: d.pipelineScheduleState,
    last_materialization_time: d.lastMaterializationTime,
    cron_schedule: d.cronSchedule,
    is_online: d.isOnline,
    ...(d.trigger?.$case === 'cronScheduleTrigger' && {
      cron_schedule_trigger: d.trigger.cronScheduleTrigger,
    }),
    ...(d.trigger?.$case === 'tableTrigger' && {
      table_trigger: d.trigger.tableTrigger,
    }),
    ...(d.trigger?.$case === 'streamingMode' && {
      streaming_mode: d.trigger.streamingMode,
    }),
    ...(d.trigger?.$case === 'externalTrigger' && {
      external_trigger: d.trigger.externalTrigger,
    }),
    latest_backfill_operation: d.latestBackfillOperation,
    tags: d.tags,
    budget_policy_id: d.budgetPolicyId,
    pipeline_id: d.pipelineId,
    job_id: d.jobId,
    notifications: d.notifications,
    materialization_set_id: d.materializationSetId,
    operations: d.operations,
  }));

export const marshalMaterializedFeatureChangeFailureSchema: z.ZodType = z
  .object({
    materializedFeatureId: z.string().optional(),
    errorCode: z.string().optional(),
    message: z.string().optional(),
  })
  .transform(d => ({
    materialized_feature_id: d.materializedFeatureId,
    error_code: d.errorCode,
    message: d.message,
  }));

export const marshalMaterializedFeatureOperationsSchema: z.ZodType = z
  .object({
    latestEntityPurgeOperation: z.string().optional(),
  })
  .transform(d => ({
    latest_entity_purge_operation: d.latestEntityPurgeOperation,
  }));

export const marshalMaxFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
  })
  .transform(d => ({
    input: d.input,
  }));

export const marshalMinFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
  })
  .transform(d => ({
    input: d.input,
  }));

export const marshalMtlsConfigSchema: z.ZodType = z
  .object({
    keystoreLocation: z.string().optional(),
    keystorePasswordRef: z
      .lazy(() => marshalSecretScopeReferenceSchema)
      .optional(),
    keyPasswordRef: z.lazy(() => marshalSecretScopeReferenceSchema).optional(),
    truststoreLocation: z.string().optional(),
    truststorePasswordRef: z
      .lazy(() => marshalSecretScopeReferenceSchema)
      .optional(),
    disableHostnameVerification: z.boolean().optional(),
  })
  .transform(d => ({
    keystore_location: d.keystoreLocation,
    keystore_password_ref: d.keystorePasswordRef,
    key_password_ref: d.keyPasswordRef,
    truststore_location: d.truststoreLocation,
    truststore_password_ref: d.truststorePasswordRef,
    disable_hostname_verification: d.disableHostnameVerification,
  }));

export const marshalOfflineStoreConfigSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    tableNamePrefix: z.string().optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    table_name_prefix: d.tableNamePrefix,
  }));

export const marshalOnlineStoreConfigSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    tableNamePrefix: z.string().optional(),
    onlineStoreName: z.string().optional(),
    servingOptimizations: z
      .lazy(() => marshalOnlineStoreConfig_ServingOptimizationsSchema)
      .optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    table_name_prefix: d.tableNamePrefix,
    online_store_name: d.onlineStoreName,
    serving_optimizations: d.servingOptimizations,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalOnlineStoreConfig_ServingOptimizationsSchema: z.ZodType = z
  .object({
    secondaryKeyIndex: z.boolean().optional(),
  })
  .transform(d => ({
    secondary_key_index: d.secondaryKeyIndex,
  }));

export const marshalOperationSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    metadata: z.record(z.string(), z.unknown()).optional(),
    done: z.boolean().optional(),
    result: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('error'),
          error: z.lazy(() => marshalApiErrorSchema),
        }),
        z.object({
          $case: z.literal('response'),
          response: z.record(z.string(), z.unknown()),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    metadata: d.metadata,
    done: d.done,
    ...(d.result?.$case === 'error' && {error: d.result.error}),
    ...(d.result?.$case === 'response' && {response: d.result.response}),
  }));

export const marshalPipRequirementsSchema: z.ZodType = z
  .object({
    requirements: z.array(z.string()).optional(),
  })
  .transform(d => ({
    requirements: d.requirements,
  }));

export const marshalProtoSchemaSpecSchema: z.ZodType = z
  .object({
    schemaText: z.string().optional(),
    messageName: z.string().optional(),
  })
  .transform(d => ({
    schema_text: d.schemaText,
    message_name: d.messageName,
  }));

export const marshalPurgeFeatureEntitiesMetadataSchema: z.ZodType = z
  .object({
    features: z.array(z.string()).optional(),
    entitiesTable: z.string().optional(),
    entitiesTableVersion: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    state: z.string().optional(),
    jobId: z.bigint().optional(),
    deleteRows: z.boolean().optional(),
  })
  .transform(d => ({
    features: d.features,
    entities_table: d.entitiesTable,
    entities_table_version: d.entitiesTableVersion,
    create_time: d.createTime,
    state: d.state,
    job_id: d.jobId,
    delete_rows: d.deleteRows,
  }));

export const marshalPurgeFeatureEntitiesRequestSchema: z.ZodType = z
  .object({
    features: z.array(z.string()).optional(),
    entities: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('entitiesTable'),
          entitiesTable: z.string(),
        }),
      ])
      .optional(),
    requestId: z.string().optional(),
    tags: z.record(z.string(), z.string()).optional(),
    budgetPolicyId: z.string().optional(),
    deleteRows: z.boolean().optional(),
  })
  .transform(d => ({
    features: d.features,
    ...(d.entities?.$case === 'entitiesTable' && {
      entities_table: d.entities.entitiesTable,
    }),
    request_id: d.requestId,
    tags: d.tags,
    budget_policy_id: d.budgetPolicyId,
    delete_rows: d.deleteRows,
  }));

export const marshalPurgeFeatureEntitiesResponseSchema: z.ZodType = z
  .object({
    metadata: z
      .lazy(() => marshalPurgeFeatureEntitiesMetadataSchema)
      .optional(),
    results: z
      .array(z.lazy(() => marshalPurgeFeatureEntitiesResultSchema))
      .optional(),
    state: z.string().optional(),
    error: z.lazy(() => marshalApiErrorSchema).optional(),
  })
  .transform(d => ({
    metadata: d.metadata,
    results: d.results,
    state: d.state,
    error: d.error,
  }));

export const marshalPurgeFeatureEntitiesResultSchema: z.ZodType = z
  .object({
    feature: z.string().optional(),
    offlineState: z.string().optional(),
    onlineState: z.string().optional(),
    error: z.lazy(() => marshalApiErrorSchema).optional(),
  })
  .transform(d => ({
    feature: d.feature,
    offline_state: d.offlineState,
    online_state: d.onlineState,
    error: d.error,
  }));

export const marshalRenameOutputSchema: z.ZodType = z
  .object({
    feature: z.string().optional(),
    output: z.string().optional(),
  })
  .transform(d => ({
    feature: d.feature,
    output: d.output,
  }));

export const marshalRequestSourceSchema: z.ZodType = z
  .object({
    schema: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('flatSchema'),
          flatSchema: z.lazy(() => marshalFlatSchemaSchema),
        }),
        z.object({
          $case: z.literal('dataframeSchema'),
          dataframeSchema: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.schema?.$case === 'flatSchema' && {flat_schema: d.schema.flatSchema}),
    ...(d.schema?.$case === 'dataframeSchema' && {
      dataframe_schema: d.schema.dataframeSchema,
    }),
  }));

export const marshalRollingWindowSchema: z.ZodType = z
  .object({
    windowDuration: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    delay: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
  })
  .transform(d => ({
    window_duration: d.windowDuration,
    delay: d.delay,
  }));

export const marshalSawtoothWindowSchema: z.ZodType = z
  .object({
    windowDuration: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    delay: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    stepDuration: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    stepPolicy: z.string().optional(),
    effectiveStepDuration: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    refreshCutoffOffset: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
  })
  .transform(d => ({
    window_duration: d.windowDuration,
    delay: d.delay,
    step_duration: d.stepDuration,
    step_policy: d.stepPolicy,
    effective_step_duration: d.effectiveStepDuration,
    refresh_cutoff_offset: d.refreshCutoffOffset,
  }));

export const marshalSchemaConfigSchema: z.ZodType = z
  .object({
    schema: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('jsonSchema'), jsonSchema: z.string()}),
        z.object({$case: z.literal('avroSchema'), avroSchema: z.string()}),
        z.object({
          $case: z.literal('protoSchema'),
          protoSchema: z.lazy(() => marshalProtoSchemaSpecSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.schema?.$case === 'jsonSchema' && {json_schema: d.schema.jsonSchema}),
    ...(d.schema?.$case === 'avroSchema' && {avro_schema: d.schema.avroSchema}),
    ...(d.schema?.$case === 'protoSchema' && {
      proto_schema: d.schema.protoSchema,
    }),
  }));

export const marshalSchemaLocatorSchema: z.ZodType = z
  .object({
    registrySchema: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('confluentSchema'),
          confluentSchema: z.lazy(
            () => marshalSchemaLocator_ConfluentSchemaSchema
          ),
        }),
      ])
      .optional(),
    format: z.string().optional(),
  })
  .transform(d => ({
    ...(d.registrySchema?.$case === 'confluentSchema' && {
      confluent_schema: d.registrySchema.confluentSchema,
    }),
    format: d.format,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSchemaLocator_ConfluentSchemaSchema: z.ZodType = z
  .object({
    subject: z.string().optional(),
  })
  .transform(d => ({
    subject: d.subject,
  }));

export const marshalSchemaRegistryConfigSchema: z.ZodType = z
  .object({
    ucConnection: z.string().optional(),
    apiSecretRef: z.lazy(() => marshalSecretScopeReferenceSchema).optional(),
    payloadSchemaLocator: z.lazy(() => marshalSchemaLocatorSchema).optional(),
    keySchemaLocator: z.lazy(() => marshalSchemaLocatorSchema).optional(),
  })
  .transform(d => ({
    uc_connection: d.ucConnection,
    api_secret_ref: d.apiSecretRef,
    payload_schema_locator: d.payloadSchemaLocator,
    key_schema_locator: d.keySchemaLocator,
  }));

export const marshalSdpSourceSchema: z.ZodType = z
  .object({
    pipelineId: z.string().optional(),
    outputTable: z.string().optional(),
    inputTables: z.array(z.string()).optional(),
    pipelineState: z.string().optional(),
    filterCondition: z.string().optional(),
    transformationSql: z.string().optional(),
    dataframeSchema: z.string().optional(),
    datePartition: z.lazy(() => marshalDatePartitionSchema).optional(),
  })
  .transform(d => ({
    pipeline_id: d.pipelineId,
    output_table: d.outputTable,
    input_tables: d.inputTables,
    pipeline_state: d.pipelineState,
    filter_condition: d.filterCondition,
    transformation_sql: d.transformationSql,
    dataframe_schema: d.dataframeSchema,
    date_partition: d.datePartition,
  }));

export const marshalSecondaryKeysSchema: z.ZodType = z
  .object({
    feature: z.lazy(() => marshalFeatureReferenceSchema).optional(),
    key: z.string().optional(),
    maxKeys: z.bigint().optional(),
  })
  .transform(d => ({
    feature: d.feature,
    key: d.key,
    max_keys: d.maxKeys,
  }));

export const marshalSecretScopeReferenceSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
    key: z.string().optional(),
  })
  .transform(d => ({
    scope: d.scope,
    key: d.key,
  }));

export const marshalSlidingWindowSchema: z.ZodType = z
  .object({
    windowDuration: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    slideDuration: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    delay: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    offset: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
  })
  .transform(d => ({
    window_duration: d.windowDuration,
    slide_duration: d.slideDuration,
    delay: d.delay,
    offset: d.offset,
  }));

export const marshalSourceLatenessSchema: z.ZodType = z
  .object({
    settlingDelay: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
  })
  .transform(d => ({
    settling_delay: d.settlingDelay,
  }));

export const marshalStddevPopFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
  })
  .transform(d => ({
    input: d.input,
  }));

export const marshalStddevSampFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
  })
  .transform(d => ({
    input: d.input,
  }));

export const marshalStreamSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    description: z.string().optional(),
    sourceConfig: z.lazy(() => marshalStreamSourceConfigSchema).optional(),
    connectionConfig: z
      .lazy(() => marshalStreamConnectionConfigSchema)
      .optional(),
    schemaConfig: z.lazy(() => marshalStreamSchemaConfigSchema).optional(),
    ingestionConfig: z.lazy(() => marshalIngestionConfigSchema).optional(),
    recordTypeFilter: z.string().optional(),
    excludedColumns: z.array(z.string()).optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createdBy: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updatedBy: z.string().optional(),
    browseOnly: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    source_config: d.sourceConfig,
    connection_config: d.connectionConfig,
    schema_config: d.schemaConfig,
    ingestion_config: d.ingestionConfig,
    record_type_filter: d.recordTypeFilter,
    excluded_columns: d.excludedColumns,
    create_time: d.createTime,
    created_by: d.createdBy,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
    browse_only: d.browseOnly,
  }));

export const marshalStreamArnListSchema: z.ZodType = z
  .object({
    arns: z.array(z.string()).optional(),
  })
  .transform(d => ({
    arns: d.arns,
  }));

export const marshalStreamConnectionConfigSchema: z.ZodType = z
  .object({
    connectionConfig: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('ucConnectionName'),
          ucConnectionName: z.string(),
        }),
        z.object({
          $case: z.literal('directMtlsConfig'),
          directMtlsConfig: z.lazy(() => marshalDirectMtlsConfigSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.connectionConfig?.$case === 'ucConnectionName' && {
      uc_connection_name: d.connectionConfig.ucConnectionName,
    }),
    ...(d.connectionConfig?.$case === 'directMtlsConfig' && {
      direct_mtls_config: d.connectionConfig.directMtlsConfig,
    }),
  }));

export const marshalStreamNameListSchema: z.ZodType = z
  .object({
    names: z.array(z.string()).optional(),
  })
  .transform(d => ({
    names: d.names,
  }));

export const marshalStreamSchemaConfigSchema: z.ZodType = z
  .object({
    schemaConfig: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('directSchemas'),
          directSchemas: z.lazy(() => marshalDirectSchemasSchema),
        }),
        z.object({
          $case: z.literal('schemaRegistryConfig'),
          schemaRegistryConfig: z.lazy(() => marshalSchemaRegistryConfigSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.schemaConfig?.$case === 'directSchemas' && {
      direct_schemas: d.schemaConfig.directSchemas,
    }),
    ...(d.schemaConfig?.$case === 'schemaRegistryConfig' && {
      schema_registry_config: d.schemaConfig.schemaRegistryConfig,
    }),
  }));

export const marshalStreamSourceSchema: z.ZodType = z
  .object({
    fullName: z.string().optional(),
    filterCondition: z.string().optional(),
    transformationSql: z.string().optional(),
    dataframeSchema: z.string().optional(),
    datePartition: z.lazy(() => marshalDatePartitionSchema).optional(),
  })
  .transform(d => ({
    full_name: d.fullName,
    filter_condition: d.filterCondition,
    transformation_sql: d.transformationSql,
    dataframe_schema: d.dataframeSchema,
    date_partition: d.datePartition,
  }));

export const marshalStreamSourceConfigSchema: z.ZodType = z
  .object({
    sourceConfig: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('kafkaStreamConfig'),
          kafkaStreamConfig: z.lazy(() => marshalKafkaStreamConfigSchema),
        }),
        z.object({
          $case: z.literal('kinesisStreamConfig'),
          kinesisStreamConfig: z.lazy(() => marshalKinesisStreamConfigSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.sourceConfig?.$case === 'kafkaStreamConfig' && {
      kafka_stream_config: d.sourceConfig.kafkaStreamConfig,
    }),
    ...(d.sourceConfig?.$case === 'kinesisStreamConfig' && {
      kinesis_stream_config: d.sourceConfig.kinesisStreamConfig,
    }),
  }));

export const marshalStreamingModeSchema: z.ZodType = z
  .object({
    mode: z.string().optional(),
    freshnessTarget: z.string().optional(),
    shufflePartitions: z.number().int().optional(),
    maxRowsPerSecond: z.number().int().optional(),
  })
  .transform(d => ({
    mode: d.mode,
    freshness_target: d.freshnessTarget,
    shuffle_partitions: d.shufflePartitions,
    max_rows_per_second: d.maxRowsPerSecond,
  }));

export const marshalSubscriptionModeSchema: z.ZodType = z
  .object({
    subscriptionMode: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('assign'), assign: z.string()}),
        z.object({$case: z.literal('subscribe'), subscribe: z.string()}),
        z.object({
          $case: z.literal('subscribePattern'),
          subscribePattern: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.subscriptionMode?.$case === 'assign' && {
      assign: d.subscriptionMode.assign,
    }),
    ...(d.subscriptionMode?.$case === 'subscribe' && {
      subscribe: d.subscriptionMode.subscribe,
    }),
    ...(d.subscriptionMode?.$case === 'subscribePattern' && {
      subscribe_pattern: d.subscriptionMode.subscribePattern,
    }),
  }));

export const marshalSumFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
  })
  .transform(d => ({
    input: d.input,
  }));

export const marshalTableTriggerSchema: z.ZodType = z
  .object({
    minTimeBetweenTriggers: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    waitAfterLastChange: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    condition: z.string().optional(),
    paused: z.boolean().optional(),
  })
  .transform(d => ({
    min_time_between_triggers: d.minTimeBetweenTriggers,
    wait_after_last_change: d.waitAfterLastChange,
    condition: d.condition,
    paused: d.paused,
  }));

export const marshalTimeWindowSchema: z.ZodType = z
  .object({
    windowType: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('continuous'),
          continuous: z.lazy(() => marshalContinuousWindowSchema),
        }),
        z.object({
          $case: z.literal('tumbling'),
          tumbling: z.lazy(() => marshalTumblingWindowSchema),
        }),
        z.object({
          $case: z.literal('sliding'),
          sliding: z.lazy(() => marshalSlidingWindowSchema),
        }),
        z.object({
          $case: z.literal('rolling'),
          rolling: z.lazy(() => marshalRollingWindowSchema),
        }),
        z.object({
          $case: z.literal('sawtooth'),
          sawtooth: z.lazy(() => marshalSawtoothWindowSchema),
        }),
      ])
      .optional(),
    startTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    ...(d.windowType?.$case === 'continuous' && {
      continuous: d.windowType.continuous,
    }),
    ...(d.windowType?.$case === 'tumbling' && {
      tumbling: d.windowType.tumbling,
    }),
    ...(d.windowType?.$case === 'sliding' && {sliding: d.windowType.sliding}),
    ...(d.windowType?.$case === 'rolling' && {rolling: d.windowType.rolling}),
    ...(d.windowType?.$case === 'sawtooth' && {
      sawtooth: d.windowType.sawtooth,
    }),
    start_time: d.startTime,
  }));

export const marshalTimeseriesColumnSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalTriggerMaterializationSetRequestSchema: z.ZodType = z
  .object({
    materializationSetId: z.string().optional(),
    requestId: z.string().optional(),
    materializationTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    materialization_set_id: d.materializationSetId,
    request_id: d.requestId,
    materialization_time: d.materializationTime,
  }));

export const marshalTriggerMaterializationSetResponseSchema: z.ZodType =
  z.object({});

export const marshalTumblingWindowSchema: z.ZodType = z
  .object({
    windowDuration: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    delay: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    offset: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
  })
  .transform(d => ({
    window_duration: d.windowDuration,
    delay: d.delay,
    offset: d.offset,
  }));

export const marshalUpdateFeatureRequestSchema: z.ZodType = z
  .object({
    feature: z.lazy(() => marshalFeatureSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    feature: d.feature,
    update_mask: d.updateMask,
  }));

export const marshalUpdateKafkaConfigRequestSchema: z.ZodType = z
  .object({
    kafkaConfig: z.lazy(() => marshalKafkaConfigSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    kafka_config: d.kafkaConfig,
    update_mask: d.updateMask,
  }));

export const marshalUpdateMaterializationSetRequestSchema: z.ZodType = z
  .object({
    materializationSet: z
      .lazy(() => marshalMaterializationSetSchema)
      .optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    requestId: z.string().optional(),
  })
  .transform(d => ({
    materialization_set: d.materializationSet,
    update_mask: d.updateMask,
    request_id: d.requestId,
  }));

export const marshalUpdateMaterializedFeatureRequestSchema: z.ZodType = z
  .object({
    materializedFeature: z
      .lazy(() => marshalMaterializedFeatureSchema)
      .optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    materialized_feature: d.materializedFeature,
    update_mask: d.updateMask,
  }));

export const marshalUpdateStreamRequestSchema: z.ZodType = z
  .object({
    stream: z.lazy(() => marshalStreamSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    stream: d.stream,
    update_mask: d.updateMask,
  }));

export const marshalVarPopFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
  })
  .transform(d => ({
    input: d.input,
  }));

export const marshalVarSampFunctionSchema: z.ZodType = z
  .object({
    input: z.string().optional(),
  })
  .transform(d => ({
    input: d.input,
  }));

const aggregationFunctionFieldMaskSchema: FieldMaskSchema = {
  approxCountDistinct: {
    wire: 'approx_count_distinct',
    children: () => approxCountDistinctFunctionFieldMaskSchema,
  },
  approxPercentile: {
    wire: 'approx_percentile',
    children: () => approxPercentileFunctionFieldMaskSchema,
  },
  avg: {wire: 'avg', children: () => avgFunctionFieldMaskSchema},
  countFunction: {
    wire: 'count_function',
    children: () => countFunctionFieldMaskSchema,
  },
  first: {wire: 'first', children: () => firstFunctionFieldMaskSchema},
  firstDistinct: {
    wire: 'first_distinct',
    children: () => firstDistinctFunctionFieldMaskSchema,
  },
  firstN: {wire: 'first_n', children: () => firstNFunctionFieldMaskSchema},
  last: {wire: 'last', children: () => lastFunctionFieldMaskSchema},
  lastDistinct: {
    wire: 'last_distinct',
    children: () => lastDistinctFunctionFieldMaskSchema,
  },
  lastN: {wire: 'last_n', children: () => lastNFunctionFieldMaskSchema},
  max: {wire: 'max', children: () => maxFunctionFieldMaskSchema},
  min: {wire: 'min', children: () => minFunctionFieldMaskSchema},
  stddevPop: {
    wire: 'stddev_pop',
    children: () => stddevPopFunctionFieldMaskSchema,
  },
  stddevSamp: {
    wire: 'stddev_samp',
    children: () => stddevSampFunctionFieldMaskSchema,
  },
  sum: {wire: 'sum', children: () => sumFunctionFieldMaskSchema},
  timeWindow: {wire: 'time_window', children: () => timeWindowFieldMaskSchema},
  varPop: {wire: 'var_pop', children: () => varPopFunctionFieldMaskSchema},
  varSamp: {wire: 'var_samp', children: () => varSampFunctionFieldMaskSchema},
};

const approxCountDistinctFunctionFieldMaskSchema: FieldMaskSchema = {
  input: {wire: 'input'},
  relativeError: {wire: 'relative_error'},
  relativeSd: {wire: 'relative_sd'},
};

const approxPercentileFunctionFieldMaskSchema: FieldMaskSchema = {
  accuracy: {wire: 'accuracy'},
  input: {wire: 'input'},
  percentile: {wire: 'percentile'},
  relativeError: {wire: 'relative_error'},
};

const authConfigFieldMaskSchema: FieldMaskSchema = {
  mtlsConfig: {wire: 'mtls_config', children: () => mtlsConfigFieldMaskSchema},
  ucServiceCredentialName: {wire: 'uc_service_credential_name'},
};

const avgFunctionFieldMaskSchema: FieldMaskSchema = {
  input: {wire: 'input'},
};

const backfillSourceFieldMaskSchema: FieldMaskSchema = {
  deltaTableName: {wire: 'delta_table_name'},
  deltaTableSource: {
    wire: 'delta_table_source',
    children: () => deltaTableSourceFieldMaskSchema,
  },
};

const columnIdentifierFieldMaskSchema: FieldMaskSchema = {
  variantExprPath: {wire: 'variant_expr_path'},
};

const columnSelectionFieldMaskSchema: FieldMaskSchema = {
  column: {wire: 'column'},
};

const continuousWindowFieldMaskSchema: FieldMaskSchema = {
  offset: {wire: 'offset'},
  windowDuration: {wire: 'window_duration'},
};

const countFunctionFieldMaskSchema: FieldMaskSchema = {
  input: {wire: 'input'},
};

const cronScheduleFieldMaskSchema: FieldMaskSchema = {
  cronExpression: {wire: 'cron_expression'},
  mode: {wire: 'mode'},
  paused: {wire: 'paused'},
  timezoneId: {wire: 'timezone_id'},
};

const customUdfFieldMaskSchema: FieldMaskSchema = {
  functionPath: {wire: 'function_path'},
  inputBindings: {wire: 'input_bindings'},
};

const dataSourceFieldMaskSchema: FieldMaskSchema = {
  deltaTableSource: {
    wire: 'delta_table_source',
    children: () => deltaTableSourceFieldMaskSchema,
  },
  featureViewSource: {
    wire: 'feature_view_source',
    children: () => featureViewSourceFieldMaskSchema,
  },
  icebergTableSource: {
    wire: 'iceberg_table_source',
    children: () => icebergTableSourceFieldMaskSchema,
  },
  kafkaSource: {
    wire: 'kafka_source',
    children: () => kafkaSourceFieldMaskSchema,
  },
  lateness: {wire: 'lateness', children: () => sourceLatenessFieldMaskSchema},
  requestSource: {
    wire: 'request_source',
    children: () => requestSourceFieldMaskSchema,
  },
  sdpSource: {wire: 'sdp_source', children: () => sdpSourceFieldMaskSchema},
  streamSource: {
    wire: 'stream_source',
    children: () => streamSourceFieldMaskSchema,
  },
};

const datePartitionFieldMaskSchema: FieldMaskSchema = {
  column: {wire: 'column'},
  sparkDatetimeFormat: {wire: 'spark_datetime_format'},
};

const deltaTableSourceFieldMaskSchema: FieldMaskSchema = {
  dataframeSchema: {wire: 'dataframe_schema'},
  datePartition: {
    wire: 'date_partition',
    children: () => datePartitionFieldMaskSchema,
  },
  entityColumns: {wire: 'entity_columns'},
  filterCondition: {wire: 'filter_condition'},
  fullName: {wire: 'full_name'},
  timeseriesColumn: {wire: 'timeseries_column'},
  transformationSql: {wire: 'transformation_sql'},
};

const directMtlsConfigFieldMaskSchema: FieldMaskSchema = {
  bootstrapServers: {wire: 'bootstrap_servers'},
  mtlsConfig: {wire: 'mtls_config', children: () => mtlsConfigFieldMaskSchema},
};

const directSchemasFieldMaskSchema: FieldMaskSchema = {
  keySchema: {wire: 'key_schema', children: () => schemaConfigFieldMaskSchema},
  payloadSchema: {
    wire: 'payload_schema',
    children: () => schemaConfigFieldMaskSchema,
  },
};

const externalTriggerFieldMaskSchema: FieldMaskSchema = {};

const featureFieldMaskSchema: FieldMaskSchema = {
  catalogName: {wire: 'catalog_name'},
  createdAt: {wire: 'created_at'},
  createdBy: {wire: 'created_by'},
  description: {wire: 'description'},
  entities: {wire: 'entities'},
  filterCondition: {wire: 'filter_condition'},
  fullName: {wire: 'full_name'},
  function: {wire: 'function', children: () => functionFieldMaskSchema},
  inputs: {wire: 'inputs'},
  lineageContext: {
    wire: 'lineage_context',
    children: () => lineageContextFieldMaskSchema,
  },
  name: {wire: 'name'},
  outputTypeText: {wire: 'output_type_text'},
  schemaName: {wire: 'schema_name'},
  source: {wire: 'source', children: () => dataSourceFieldMaskSchema},
  timeWindow: {wire: 'time_window', children: () => timeWindowFieldMaskSchema},
  timeseriesColumn: {
    wire: 'timeseries_column',
    children: () => timeseriesColumnFieldMaskSchema,
  },
};

export function featureFieldMask(...paths: string[]): FieldMask<Feature> {
  return FieldMask.build<Feature>(paths, featureFieldMaskSchema);
}

const featureReferenceFieldMaskSchema: FieldMaskSchema = {
  feature: {wire: 'feature'},
};

const featureViewSourceFieldMaskSchema: FieldMaskSchema = {
  featureReferences: {wire: 'feature_references'},
};

const firstDistinctFunctionFieldMaskSchema: FieldMaskSchema = {
  ignoreNulls: {wire: 'ignore_nulls'},
  input: {wire: 'input'},
  n: {wire: 'n'},
};

const firstFunctionFieldMaskSchema: FieldMaskSchema = {
  ignoreNulls: {wire: 'ignore_nulls'},
  input: {wire: 'input'},
};

const firstNFunctionFieldMaskSchema: FieldMaskSchema = {
  ignoreNulls: {wire: 'ignore_nulls'},
  input: {wire: 'input'},
  n: {wire: 'n'},
};

const flatSchemaFieldMaskSchema: FieldMaskSchema = {
  fields: {wire: 'fields'},
};

const functionFieldMaskSchema: FieldMaskSchema = {
  aggregationFunction: {
    wire: 'aggregation_function',
    children: () => aggregationFunctionFieldMaskSchema,
  },
  columnSelection: {
    wire: 'column_selection',
    children: () => columnSelectionFieldMaskSchema,
  },
  customUdf: {wire: 'custom_udf', children: () => customUdfFieldMaskSchema},
  extraParameters: {wire: 'extra_parameters'},
  functionType: {wire: 'function_type'},
  lookup: {wire: 'lookup', children: () => lookupFieldMaskSchema},
  secondaryKeys: {
    wire: 'secondary_keys',
    children: () => secondaryKeysFieldMaskSchema,
  },
};

const icebergTableSourceFieldMaskSchema: FieldMaskSchema = {
  dataframeSchema: {wire: 'dataframe_schema'},
  datePartition: {
    wire: 'date_partition',
    children: () => datePartitionFieldMaskSchema,
  },
  filterCondition: {wire: 'filter_condition'},
  fullName: {wire: 'full_name'},
  transformationSql: {wire: 'transformation_sql'},
};

const ingestionConfigFieldMaskSchema: FieldMaskSchema = {
  backfillJobId: {wire: 'backfill_job_id'},
  backfillSource: {
    wire: 'backfill_source',
    children: () => backfillSourceFieldMaskSchema,
  },
  budgetPolicyId: {wire: 'budget_policy_id'},
  deduplicationColumns: {wire: 'deduplication_columns'},
  ingestionDestination: {
    wire: 'ingestion_destination',
    children: () => ingestionDestinationFieldMaskSchema,
  },
  ingestionJobId: {wire: 'ingestion_job_id'},
  ingestionPipelineId: {wire: 'ingestion_pipeline_id'},
  tags: {wire: 'tags'},
};

const ingestionDestinationFieldMaskSchema: FieldMaskSchema = {
  deltaTableName: {wire: 'delta_table_name'},
  viewName: {wire: 'view_name'},
};

const jobContextFieldMaskSchema: FieldMaskSchema = {
  jobId: {wire: 'job_id'},
  jobRunId: {wire: 'job_run_id'},
};

const kafkaConfigFieldMaskSchema: FieldMaskSchema = {
  authConfig: {wire: 'auth_config', children: () => authConfigFieldMaskSchema},
  backfillSource: {
    wire: 'backfill_source',
    children: () => backfillSourceFieldMaskSchema,
  },
  bootstrapServers: {wire: 'bootstrap_servers'},
  extraOptions: {wire: 'extra_options'},
  ingestionConfig: {
    wire: 'ingestion_config',
    children: () => ingestionConfigFieldMaskSchema,
  },
  keySchema: {wire: 'key_schema', children: () => schemaConfigFieldMaskSchema},
  name: {wire: 'name'},
  subscriptionMode: {
    wire: 'subscription_mode',
    children: () => subscriptionModeFieldMaskSchema,
  },
  valueSchema: {
    wire: 'value_schema',
    children: () => schemaConfigFieldMaskSchema,
  },
};

export function kafkaConfigFieldMask(
  ...paths: string[]
): FieldMask<KafkaConfig> {
  return FieldMask.build<KafkaConfig>(paths, kafkaConfigFieldMaskSchema);
}

const kafkaSourceFieldMaskSchema: FieldMaskSchema = {
  entityColumnIdentifiers: {wire: 'entity_column_identifiers'},
  filterCondition: {wire: 'filter_condition'},
  name: {wire: 'name'},
  timeseriesColumnIdentifier: {
    wire: 'timeseries_column_identifier',
    children: () => columnIdentifierFieldMaskSchema,
  },
};

const kafkaStreamConfigFieldMaskSchema: FieldMaskSchema = {
  extraOptions: {wire: 'extra_options'},
  subscriptionMode: {
    wire: 'subscription_mode',
    children: () => kafkaSubscriptionModeFieldMaskSchema,
  },
};

const kafkaSubscriptionModeFieldMaskSchema: FieldMaskSchema = {
  assign: {wire: 'assign'},
  subscribe: {wire: 'subscribe'},
  subscribePattern: {wire: 'subscribe_pattern'},
};

const kinesisStreamConfigFieldMaskSchema: FieldMaskSchema = {
  extraOptions: {wire: 'extra_options'},
  streamArns: {
    wire: 'stream_arns',
    children: () => streamArnListFieldMaskSchema,
  },
  streamNames: {
    wire: 'stream_names',
    children: () => streamNameListFieldMaskSchema,
  },
};

const lastDistinctFunctionFieldMaskSchema: FieldMaskSchema = {
  ignoreNulls: {wire: 'ignore_nulls'},
  input: {wire: 'input'},
  n: {wire: 'n'},
};

const lastFunctionFieldMaskSchema: FieldMaskSchema = {
  ignoreNulls: {wire: 'ignore_nulls'},
  input: {wire: 'input'},
};

const lastNFunctionFieldMaskSchema: FieldMaskSchema = {
  ignoreNulls: {wire: 'ignore_nulls'},
  input: {wire: 'input'},
  n: {wire: 'n'},
};

const lineageContextFieldMaskSchema: FieldMaskSchema = {
  jobContext: {wire: 'job_context', children: () => jobContextFieldMaskSchema},
  notebookId: {wire: 'notebook_id'},
};

const lookupFieldMaskSchema: FieldMaskSchema = {
  entities: {wire: 'entities'},
  feature: {wire: 'feature', children: () => featureReferenceFieldMaskSchema},
};

const materializationDurationWarningNotificationFieldMaskSchema: FieldMaskSchema =
  {
    destinationIds: {wire: 'destination_ids'},
    emailAddresses: {wire: 'email_addresses'},
    threshold: {wire: 'threshold'},
  };

const materializationFailureNotificationFieldMaskSchema: FieldMaskSchema = {
  destinationIds: {wire: 'destination_ids'},
  emailAddresses: {wire: 'email_addresses'},
};

const materializationNotificationsFieldMaskSchema: FieldMaskSchema = {
  onDurationWarning: {
    wire: 'on_duration_warning',
    children: () => materializationDurationWarningNotificationFieldMaskSchema,
  },
  onFailure: {
    wire: 'on_failure',
    children: () => materializationFailureNotificationFieldMaskSchema,
  },
  onSuccess: {
    wire: 'on_success',
    children: () => materializationSuccessNotificationFieldMaskSchema,
  },
};

const materializationSetFieldMaskSchema: FieldMaskSchema = {
  materializationSetId: {wire: 'materialization_set_id'},
  materializedFeatures: {wire: 'materialized_features'},
};

export function materializationSetFieldMask(
  ...paths: string[]
): FieldMask<MaterializationSet> {
  return FieldMask.build<MaterializationSet>(
    paths,
    materializationSetFieldMaskSchema
  );
}

const materializationSuccessNotificationFieldMaskSchema: FieldMaskSchema = {
  destinationIds: {wire: 'destination_ids'},
  emailAddresses: {wire: 'email_addresses'},
};

const materializedFeatureFieldMaskSchema: FieldMaskSchema = {
  budgetPolicyId: {wire: 'budget_policy_id'},
  cronSchedule: {wire: 'cron_schedule'},
  cronScheduleTrigger: {
    wire: 'cron_schedule_trigger',
    children: () => cronScheduleFieldMaskSchema,
  },
  externalTrigger: {
    wire: 'external_trigger',
    children: () => externalTriggerFieldMaskSchema,
  },
  featureName: {wire: 'feature_name'},
  isOnline: {wire: 'is_online'},
  jobId: {wire: 'job_id'},
  lastMaterializationTime: {wire: 'last_materialization_time'},
  latestBackfillOperation: {wire: 'latest_backfill_operation'},
  materializationSetId: {wire: 'materialization_set_id'},
  materializedFeatureId: {wire: 'materialized_feature_id'},
  notifications: {
    wire: 'notifications',
    children: () => materializationNotificationsFieldMaskSchema,
  },
  offlineStoreConfig: {
    wire: 'offline_store_config',
    children: () => offlineStoreConfigFieldMaskSchema,
  },
  onlineStoreConfig: {
    wire: 'online_store_config',
    children: () => onlineStoreConfigFieldMaskSchema,
  },
  operations: {
    wire: 'operations',
    children: () => materializedFeatureOperationsFieldMaskSchema,
  },
  pipelineId: {wire: 'pipeline_id'},
  pipelineScheduleState: {wire: 'pipeline_schedule_state'},
  streamingMode: {
    wire: 'streaming_mode',
    children: () => streamingModeFieldMaskSchema,
  },
  tableName: {wire: 'table_name'},
  tableTrigger: {
    wire: 'table_trigger',
    children: () => tableTriggerFieldMaskSchema,
  },
  tags: {wire: 'tags'},
};

export function materializedFeatureFieldMask(
  ...paths: string[]
): FieldMask<MaterializedFeature> {
  return FieldMask.build<MaterializedFeature>(
    paths,
    materializedFeatureFieldMaskSchema
  );
}

const materializedFeatureOperationsFieldMaskSchema: FieldMaskSchema = {
  latestEntityPurgeOperation: {wire: 'latest_entity_purge_operation'},
};

const maxFunctionFieldMaskSchema: FieldMaskSchema = {
  input: {wire: 'input'},
};

const minFunctionFieldMaskSchema: FieldMaskSchema = {
  input: {wire: 'input'},
};

const mtlsConfigFieldMaskSchema: FieldMaskSchema = {
  disableHostnameVerification: {wire: 'disable_hostname_verification'},
  keyPasswordRef: {
    wire: 'key_password_ref',
    children: () => secretScopeReferenceFieldMaskSchema,
  },
  keystoreLocation: {wire: 'keystore_location'},
  keystorePasswordRef: {
    wire: 'keystore_password_ref',
    children: () => secretScopeReferenceFieldMaskSchema,
  },
  truststoreLocation: {wire: 'truststore_location'},
  truststorePasswordRef: {
    wire: 'truststore_password_ref',
    children: () => secretScopeReferenceFieldMaskSchema,
  },
};

const offlineStoreConfigFieldMaskSchema: FieldMaskSchema = {
  catalogName: {wire: 'catalog_name'},
  schemaName: {wire: 'schema_name'},
  tableNamePrefix: {wire: 'table_name_prefix'},
};

const onlineStoreConfigFieldMaskSchema: FieldMaskSchema = {
  catalogName: {wire: 'catalog_name'},
  onlineStoreName: {wire: 'online_store_name'},
  schemaName: {wire: 'schema_name'},
  servingOptimizations: {
    wire: 'serving_optimizations',
    children: () => onlineStoreConfig_ServingOptimizationsFieldMaskSchema,
  },
  tableNamePrefix: {wire: 'table_name_prefix'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const onlineStoreConfig_ServingOptimizationsFieldMaskSchema: FieldMaskSchema = {
  secondaryKeyIndex: {wire: 'secondary_key_index'},
};

const protoSchemaSpecFieldMaskSchema: FieldMaskSchema = {
  messageName: {wire: 'message_name'},
  schemaText: {wire: 'schema_text'},
};

const requestSourceFieldMaskSchema: FieldMaskSchema = {
  dataframeSchema: {wire: 'dataframe_schema'},
  flatSchema: {wire: 'flat_schema', children: () => flatSchemaFieldMaskSchema},
};

const rollingWindowFieldMaskSchema: FieldMaskSchema = {
  delay: {wire: 'delay'},
  windowDuration: {wire: 'window_duration'},
};

const sawtoothWindowFieldMaskSchema: FieldMaskSchema = {
  delay: {wire: 'delay'},
  effectiveStepDuration: {wire: 'effective_step_duration'},
  refreshCutoffOffset: {wire: 'refresh_cutoff_offset'},
  stepDuration: {wire: 'step_duration'},
  stepPolicy: {wire: 'step_policy'},
  windowDuration: {wire: 'window_duration'},
};

const schemaConfigFieldMaskSchema: FieldMaskSchema = {
  avroSchema: {wire: 'avro_schema'},
  jsonSchema: {wire: 'json_schema'},
  protoSchema: {
    wire: 'proto_schema',
    children: () => protoSchemaSpecFieldMaskSchema,
  },
};

const schemaLocatorFieldMaskSchema: FieldMaskSchema = {
  confluentSchema: {
    wire: 'confluent_schema',
    children: () => schemaLocator_ConfluentSchemaFieldMaskSchema,
  },
  format: {wire: 'format'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const schemaLocator_ConfluentSchemaFieldMaskSchema: FieldMaskSchema = {
  subject: {wire: 'subject'},
};

const schemaRegistryConfigFieldMaskSchema: FieldMaskSchema = {
  apiSecretRef: {
    wire: 'api_secret_ref',
    children: () => secretScopeReferenceFieldMaskSchema,
  },
  keySchemaLocator: {
    wire: 'key_schema_locator',
    children: () => schemaLocatorFieldMaskSchema,
  },
  payloadSchemaLocator: {
    wire: 'payload_schema_locator',
    children: () => schemaLocatorFieldMaskSchema,
  },
  ucConnection: {wire: 'uc_connection'},
};

const sdpSourceFieldMaskSchema: FieldMaskSchema = {
  dataframeSchema: {wire: 'dataframe_schema'},
  datePartition: {
    wire: 'date_partition',
    children: () => datePartitionFieldMaskSchema,
  },
  filterCondition: {wire: 'filter_condition'},
  inputTables: {wire: 'input_tables'},
  outputTable: {wire: 'output_table'},
  pipelineId: {wire: 'pipeline_id'},
  pipelineState: {wire: 'pipeline_state'},
  transformationSql: {wire: 'transformation_sql'},
};

const secondaryKeysFieldMaskSchema: FieldMaskSchema = {
  feature: {wire: 'feature', children: () => featureReferenceFieldMaskSchema},
  key: {wire: 'key'},
  maxKeys: {wire: 'max_keys'},
};

const secretScopeReferenceFieldMaskSchema: FieldMaskSchema = {
  key: {wire: 'key'},
  scope: {wire: 'scope'},
};

const slidingWindowFieldMaskSchema: FieldMaskSchema = {
  delay: {wire: 'delay'},
  offset: {wire: 'offset'},
  slideDuration: {wire: 'slide_duration'},
  windowDuration: {wire: 'window_duration'},
};

const sourceLatenessFieldMaskSchema: FieldMaskSchema = {
  settlingDelay: {wire: 'settling_delay'},
};

const stddevPopFunctionFieldMaskSchema: FieldMaskSchema = {
  input: {wire: 'input'},
};

const stddevSampFunctionFieldMaskSchema: FieldMaskSchema = {
  input: {wire: 'input'},
};

const streamFieldMaskSchema: FieldMaskSchema = {
  browseOnly: {wire: 'browse_only'},
  connectionConfig: {
    wire: 'connection_config',
    children: () => streamConnectionConfigFieldMaskSchema,
  },
  createTime: {wire: 'create_time'},
  createdBy: {wire: 'created_by'},
  description: {wire: 'description'},
  excludedColumns: {wire: 'excluded_columns'},
  ingestionConfig: {
    wire: 'ingestion_config',
    children: () => ingestionConfigFieldMaskSchema,
  },
  name: {wire: 'name'},
  recordTypeFilter: {wire: 'record_type_filter'},
  schemaConfig: {
    wire: 'schema_config',
    children: () => streamSchemaConfigFieldMaskSchema,
  },
  sourceConfig: {
    wire: 'source_config',
    children: () => streamSourceConfigFieldMaskSchema,
  },
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by'},
};

export function streamFieldMask(...paths: string[]): FieldMask<Stream> {
  return FieldMask.build<Stream>(paths, streamFieldMaskSchema);
}

const streamArnListFieldMaskSchema: FieldMaskSchema = {
  arns: {wire: 'arns'},
};

const streamConnectionConfigFieldMaskSchema: FieldMaskSchema = {
  directMtlsConfig: {
    wire: 'direct_mtls_config',
    children: () => directMtlsConfigFieldMaskSchema,
  },
  ucConnectionName: {wire: 'uc_connection_name'},
};

const streamNameListFieldMaskSchema: FieldMaskSchema = {
  names: {wire: 'names'},
};

const streamSchemaConfigFieldMaskSchema: FieldMaskSchema = {
  directSchemas: {
    wire: 'direct_schemas',
    children: () => directSchemasFieldMaskSchema,
  },
  schemaRegistryConfig: {
    wire: 'schema_registry_config',
    children: () => schemaRegistryConfigFieldMaskSchema,
  },
};

const streamSourceFieldMaskSchema: FieldMaskSchema = {
  dataframeSchema: {wire: 'dataframe_schema'},
  datePartition: {
    wire: 'date_partition',
    children: () => datePartitionFieldMaskSchema,
  },
  filterCondition: {wire: 'filter_condition'},
  fullName: {wire: 'full_name'},
  transformationSql: {wire: 'transformation_sql'},
};

const streamSourceConfigFieldMaskSchema: FieldMaskSchema = {
  kafkaStreamConfig: {
    wire: 'kafka_stream_config',
    children: () => kafkaStreamConfigFieldMaskSchema,
  },
  kinesisStreamConfig: {
    wire: 'kinesis_stream_config',
    children: () => kinesisStreamConfigFieldMaskSchema,
  },
};

const streamingModeFieldMaskSchema: FieldMaskSchema = {
  freshnessTarget: {wire: 'freshness_target'},
  maxRowsPerSecond: {wire: 'max_rows_per_second'},
  mode: {wire: 'mode'},
  shufflePartitions: {wire: 'shuffle_partitions'},
};

const subscriptionModeFieldMaskSchema: FieldMaskSchema = {
  assign: {wire: 'assign'},
  subscribe: {wire: 'subscribe'},
  subscribePattern: {wire: 'subscribe_pattern'},
};

const sumFunctionFieldMaskSchema: FieldMaskSchema = {
  input: {wire: 'input'},
};

const tableTriggerFieldMaskSchema: FieldMaskSchema = {
  condition: {wire: 'condition'},
  minTimeBetweenTriggers: {wire: 'min_time_between_triggers'},
  paused: {wire: 'paused'},
  waitAfterLastChange: {wire: 'wait_after_last_change'},
};

const timeWindowFieldMaskSchema: FieldMaskSchema = {
  continuous: {
    wire: 'continuous',
    children: () => continuousWindowFieldMaskSchema,
  },
  rolling: {wire: 'rolling', children: () => rollingWindowFieldMaskSchema},
  sawtooth: {wire: 'sawtooth', children: () => sawtoothWindowFieldMaskSchema},
  sliding: {wire: 'sliding', children: () => slidingWindowFieldMaskSchema},
  startTime: {wire: 'start_time'},
  tumbling: {wire: 'tumbling', children: () => tumblingWindowFieldMaskSchema},
};

const timeseriesColumnFieldMaskSchema: FieldMaskSchema = {
  name: {wire: 'name'},
};

const tumblingWindowFieldMaskSchema: FieldMaskSchema = {
  delay: {wire: 'delay'},
  offset: {wire: 'offset'},
  windowDuration: {wire: 'window_duration'},
};

const varPopFunctionFieldMaskSchema: FieldMaskSchema = {
  input: {wire: 'input'},
};

const varSampFunctionFieldMaskSchema: FieldMaskSchema = {
  input: {wire: 'input'},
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

/** Converts AggregationFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AggregationFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: AggregationFunction): string =>
    jsonBigint.stringify(marshalAggregationFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AggregationFunction =>
    unmarshalAggregationFunctionSchema.parse(parseJson(json)),
};

/** Converts ApiError messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ApiError = {
  /** Returns the JSON of the message. */
  toJson: (message: ApiError): string =>
    jsonBigint.stringify(marshalApiErrorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ApiError =>
    unmarshalApiErrorSchema.parse(parseJson(json)),
};

/** Converts ApproxCountDistinctFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ApproxCountDistinctFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: ApproxCountDistinctFunction): string =>
    jsonBigint.stringify(
      marshalApproxCountDistinctFunctionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ApproxCountDistinctFunction =>
    unmarshalApproxCountDistinctFunctionSchema.parse(parseJson(json)),
};

/** Converts ApproxPercentileFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ApproxPercentileFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: ApproxPercentileFunction): string =>
    jsonBigint.stringify(marshalApproxPercentileFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ApproxPercentileFunction =>
    unmarshalApproxPercentileFunctionSchema.parse(parseJson(json)),
};

/** Converts AuthConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AuthConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: AuthConfig): string =>
    jsonBigint.stringify(marshalAuthConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AuthConfig =>
    unmarshalAuthConfigSchema.parse(parseJson(json)),
};

/** Converts AvgFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AvgFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: AvgFunction): string =>
    jsonBigint.stringify(marshalAvgFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AvgFunction =>
    unmarshalAvgFunctionSchema.parse(parseJson(json)),
};

/** Converts BackfillDateRangeStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BackfillDateRangeStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: BackfillDateRangeStatus): string =>
    jsonBigint.stringify(marshalBackfillDateRangeStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BackfillDateRangeStatus =>
    unmarshalBackfillDateRangeStatusSchema.parse(parseJson(json)),
};

/** Converts BackfillFeaturesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BackfillFeaturesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: BackfillFeaturesRequest): string =>
    jsonBigint.stringify(marshalBackfillFeaturesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BackfillFeaturesRequest =>
    unmarshalBackfillFeaturesRequestSchema.parse(parseJson(json)),
};

/** Converts BackfillFeaturesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BackfillFeaturesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: BackfillFeaturesResponse): string =>
    jsonBigint.stringify(marshalBackfillFeaturesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BackfillFeaturesResponse =>
    unmarshalBackfillFeaturesResponseSchema.parse(parseJson(json)),
};

/** Converts BackfillOperationMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BackfillOperationMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: BackfillOperationMetadata): string =>
    jsonBigint.stringify(marshalBackfillOperationMetadataSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BackfillOperationMetadata =>
    unmarshalBackfillOperationMetadataSchema.parse(parseJson(json)),
};

/** Converts BackfillRange messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BackfillRange = {
  /** Returns the JSON of the message. */
  toJson: (message: BackfillRange): string =>
    jsonBigint.stringify(marshalBackfillRangeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BackfillRange =>
    unmarshalBackfillRangeSchema.parse(parseJson(json)),
};

/** Converts BackfillSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BackfillSource = {
  /** Returns the JSON of the message. */
  toJson: (message: BackfillSource): string =>
    jsonBigint.stringify(marshalBackfillSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BackfillSource =>
    unmarshalBackfillSourceSchema.parse(parseJson(json)),
};

/** Converts BatchCreateMaterializedFeaturesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BatchCreateMaterializedFeaturesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: BatchCreateMaterializedFeaturesRequest): string =>
    jsonBigint.stringify(
      marshalBatchCreateMaterializedFeaturesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BatchCreateMaterializedFeaturesRequest =>
    unmarshalBatchCreateMaterializedFeaturesRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts BatchCreateMaterializedFeaturesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BatchCreateMaterializedFeaturesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: BatchCreateMaterializedFeaturesResponse): string =>
    jsonBigint.stringify(
      marshalBatchCreateMaterializedFeaturesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BatchCreateMaterializedFeaturesResponse =>
    unmarshalBatchCreateMaterializedFeaturesResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts CancelOperationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelOperationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelOperationRequest): string =>
    jsonBigint.stringify(marshalCancelOperationRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelOperationRequest =>
    unmarshalCancelOperationRequestSchema.parse(parseJson(json)),
};

/** Converts ColumnIdentifier messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ColumnIdentifier = {
  /** Returns the JSON of the message. */
  toJson: (message: ColumnIdentifier): string =>
    jsonBigint.stringify(marshalColumnIdentifierSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ColumnIdentifier =>
    unmarshalColumnIdentifierSchema.parse(parseJson(json)),
};

/** Converts ColumnSelection messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ColumnSelection = {
  /** Returns the JSON of the message. */
  toJson: (message: ColumnSelection): string =>
    jsonBigint.stringify(marshalColumnSelectionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ColumnSelection =>
    unmarshalColumnSelectionSchema.parse(parseJson(json)),
};

/** Converts ContinuousWindow messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ContinuousWindow = {
  /** Returns the JSON of the message. */
  toJson: (message: ContinuousWindow): string =>
    jsonBigint.stringify(marshalContinuousWindowSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ContinuousWindow =>
    unmarshalContinuousWindowSchema.parse(parseJson(json)),
};

/** Converts CountFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CountFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: CountFunction): string =>
    jsonBigint.stringify(marshalCountFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CountFunction =>
    unmarshalCountFunctionSchema.parse(parseJson(json)),
};

/** Converts CreateFeatureRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateFeatureRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateFeatureRequest): string =>
    jsonBigint.stringify(marshalCreateFeatureRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateFeatureRequest =>
    unmarshalCreateFeatureRequestSchema.parse(parseJson(json)),
};

/** Converts CreateFeatureSpecRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateFeatureSpecRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateFeatureSpecRequest): string =>
    jsonBigint.stringify(marshalCreateFeatureSpecRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateFeatureSpecRequest =>
    unmarshalCreateFeatureSpecRequestSchema.parse(parseJson(json)),
};

/** Converts CreateKafkaConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateKafkaConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateKafkaConfigRequest): string =>
    jsonBigint.stringify(marshalCreateKafkaConfigRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateKafkaConfigRequest =>
    unmarshalCreateKafkaConfigRequestSchema.parse(parseJson(json)),
};

/** Converts CreateMaterializationSetRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateMaterializationSetRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateMaterializationSetRequest): string =>
    jsonBigint.stringify(
      marshalCreateMaterializationSetRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateMaterializationSetRequest =>
    unmarshalCreateMaterializationSetRequestSchema.parse(parseJson(json)),
};

/** Converts CreateMaterializedFeatureRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateMaterializedFeatureRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateMaterializedFeatureRequest): string =>
    jsonBigint.stringify(
      marshalCreateMaterializedFeatureRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateMaterializedFeatureRequest =>
    unmarshalCreateMaterializedFeatureRequestSchema.parse(parseJson(json)),
};

/** Converts CreateStreamRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateStreamRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateStreamRequest): string =>
    jsonBigint.stringify(marshalCreateStreamRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateStreamRequest =>
    unmarshalCreateStreamRequestSchema.parse(parseJson(json)),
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

/** Converts CustomUdf messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CustomUdf = {
  /** Returns the JSON of the message. */
  toJson: (message: CustomUdf): string =>
    jsonBigint.stringify(marshalCustomUdfSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CustomUdf =>
    unmarshalCustomUdfSchema.parse(parseJson(json)),
};

/** Converts DataSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DataSource = {
  /** Returns the JSON of the message. */
  toJson: (message: DataSource): string =>
    jsonBigint.stringify(marshalDataSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DataSource =>
    unmarshalDataSourceSchema.parse(parseJson(json)),
};

/** Converts DatePartition messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatePartition = {
  /** Returns the JSON of the message. */
  toJson: (message: DatePartition): string =>
    jsonBigint.stringify(marshalDatePartitionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatePartition =>
    unmarshalDatePartitionSchema.parse(parseJson(json)),
};

/** Converts DeclarativeFeature messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeclarativeFeature = {
  /** Returns the JSON of the message. */
  toJson: (message: DeclarativeFeature): string =>
    jsonBigint.stringify(marshalDeclarativeFeatureSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeclarativeFeature =>
    unmarshalDeclarativeFeatureSchema.parse(parseJson(json)),
};

/** Converts DefaultValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DefaultValue = {
  /** Returns the JSON of the message. */
  toJson: (message: DefaultValue): string =>
    jsonBigint.stringify(marshalDefaultValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DefaultValue =>
    unmarshalDefaultValueSchema.parse(parseJson(json)),
};

/** Converts DeleteFeatureRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteFeatureRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteFeatureRequest): string =>
    jsonBigint.stringify(marshalDeleteFeatureRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteFeatureRequest =>
    unmarshalDeleteFeatureRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteFeatureSpecRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteFeatureSpecRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteFeatureSpecRequest): string =>
    jsonBigint.stringify(marshalDeleteFeatureSpecRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteFeatureSpecRequest =>
    unmarshalDeleteFeatureSpecRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteKafkaConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteKafkaConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteKafkaConfigRequest): string =>
    jsonBigint.stringify(marshalDeleteKafkaConfigRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteKafkaConfigRequest =>
    unmarshalDeleteKafkaConfigRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteMaterializationSetRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteMaterializationSetRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteMaterializationSetRequest): string =>
    jsonBigint.stringify(
      marshalDeleteMaterializationSetRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteMaterializationSetRequest =>
    unmarshalDeleteMaterializationSetRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteMaterializedFeatureRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteMaterializedFeatureRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteMaterializedFeatureRequest): string =>
    jsonBigint.stringify(
      marshalDeleteMaterializedFeatureRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteMaterializedFeatureRequest =>
    unmarshalDeleteMaterializedFeatureRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteStreamRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteStreamRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteStreamRequest): string =>
    jsonBigint.stringify(marshalDeleteStreamRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteStreamRequest =>
    unmarshalDeleteStreamRequestSchema.parse(parseJson(json)),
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

/** Converts DirectMtlsConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DirectMtlsConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: DirectMtlsConfig): string =>
    jsonBigint.stringify(marshalDirectMtlsConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DirectMtlsConfig =>
    unmarshalDirectMtlsConfigSchema.parse(parseJson(json)),
};

/** Converts DirectSchemas messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DirectSchemas = {
  /** Returns the JSON of the message. */
  toJson: (message: DirectSchemas): string =>
    jsonBigint.stringify(marshalDirectSchemasSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DirectSchemas =>
    unmarshalDirectSchemasSchema.parse(parseJson(json)),
};

/** Converts EntityBinding messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EntityBinding = {
  /** Returns the JSON of the message. */
  toJson: (message: EntityBinding): string =>
    jsonBigint.stringify(marshalEntityBindingSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EntityBinding =>
    unmarshalEntityBindingSchema.parse(parseJson(json)),
};

/** Converts EntityColumn messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EntityColumn = {
  /** Returns the JSON of the message. */
  toJson: (message: EntityColumn): string =>
    jsonBigint.stringify(marshalEntityColumnSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EntityColumn =>
    unmarshalEntityColumnSchema.parse(parseJson(json)),
};

/** Converts ExternalTrigger messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalTrigger = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalTrigger): string =>
    jsonBigint.stringify(marshalExternalTriggerSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalTrigger =>
    unmarshalExternalTriggerSchema.parse(parseJson(json)),
};

/** Converts Feature messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Feature = {
  /** Returns the JSON of the message. */
  toJson: (message: Feature): string =>
    jsonBigint.stringify(marshalFeatureSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Feature =>
    unmarshalFeatureSchema.parse(parseJson(json)),
};

/** Converts FeatureBackfillStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FeatureBackfillStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: FeatureBackfillStatus): string =>
    jsonBigint.stringify(marshalFeatureBackfillStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FeatureBackfillStatus =>
    unmarshalFeatureBackfillStatusSchema.parse(parseJson(json)),
};

/** Converts FeatureFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FeatureFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: FeatureFunction): string =>
    jsonBigint.stringify(marshalFeatureFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FeatureFunction =>
    unmarshalFeatureFunctionSchema.parse(parseJson(json)),
};

/** Converts FeatureFunction_InputBinding messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FeatureFunction_InputBinding = {
  /** Returns the JSON of the message. */
  toJson: (message: FeatureFunction_InputBinding): string =>
    jsonBigint.stringify(
      marshalFeatureFunction_InputBindingSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FeatureFunction_InputBinding =>
    unmarshalFeatureFunction_InputBindingSchema.parse(parseJson(json)),
};

/** Converts FeatureLookup messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FeatureLookup = {
  /** Returns the JSON of the message. */
  toJson: (message: FeatureLookup): string =>
    jsonBigint.stringify(marshalFeatureLookupSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FeatureLookup =>
    unmarshalFeatureLookupSchema.parse(parseJson(json)),
};

/** Converts FeatureReference messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FeatureReference = {
  /** Returns the JSON of the message. */
  toJson: (message: FeatureReference): string =>
    jsonBigint.stringify(marshalFeatureReferenceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FeatureReference =>
    unmarshalFeatureReferenceSchema.parse(parseJson(json)),
};

/** Converts FeatureSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FeatureSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: FeatureSpec): string =>
    jsonBigint.stringify(marshalFeatureSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FeatureSpec =>
    unmarshalFeatureSpecSchema.parse(parseJson(json)),
};

/** Converts FeatureViewSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FeatureViewSource = {
  /** Returns the JSON of the message. */
  toJson: (message: FeatureViewSource): string =>
    jsonBigint.stringify(marshalFeatureViewSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FeatureViewSource =>
    unmarshalFeatureViewSourceSchema.parse(parseJson(json)),
};

/** Converts Features messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Features = {
  /** Returns the JSON of the message. */
  toJson: (message: Features): string =>
    jsonBigint.stringify(marshalFeaturesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Features =>
    unmarshalFeaturesSchema.parse(parseJson(json)),
};

/** Converts FieldDefinition messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FieldDefinition = {
  /** Returns the JSON of the message. */
  toJson: (message: FieldDefinition): string =>
    jsonBigint.stringify(marshalFieldDefinitionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FieldDefinition =>
    unmarshalFieldDefinitionSchema.parse(parseJson(json)),
};

/** Converts FirstDistinctFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FirstDistinctFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: FirstDistinctFunction): string =>
    jsonBigint.stringify(marshalFirstDistinctFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FirstDistinctFunction =>
    unmarshalFirstDistinctFunctionSchema.parse(parseJson(json)),
};

/** Converts FirstFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FirstFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: FirstFunction): string =>
    jsonBigint.stringify(marshalFirstFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FirstFunction =>
    unmarshalFirstFunctionSchema.parse(parseJson(json)),
};

/** Converts FirstNFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FirstNFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: FirstNFunction): string =>
    jsonBigint.stringify(marshalFirstNFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FirstNFunction =>
    unmarshalFirstNFunctionSchema.parse(parseJson(json)),
};

/** Converts FlatSchema messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FlatSchema = {
  /** Returns the JSON of the message. */
  toJson: (message: FlatSchema): string =>
    jsonBigint.stringify(marshalFlatSchemaSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FlatSchema =>
    unmarshalFlatSchemaSchema.parse(parseJson(json)),
};

/** Converts Function messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Function = {
  /** Returns the JSON of the message. */
  toJson: (message: Function): string =>
    jsonBigint.stringify(marshalFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Function =>
    unmarshalFunctionSchema.parse(parseJson(json)),
};

/** Converts FunctionExtraParameter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FunctionExtraParameter = {
  /** Returns the JSON of the message. */
  toJson: (message: FunctionExtraParameter): string =>
    jsonBigint.stringify(marshalFunctionExtraParameterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FunctionExtraParameter =>
    unmarshalFunctionExtraParameterSchema.parse(parseJson(json)),
};

/** Converts GetFeatureRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetFeatureRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetFeatureRequest): string =>
    jsonBigint.stringify(marshalGetFeatureRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetFeatureRequest =>
    unmarshalGetFeatureRequestSchema.parse(parseJson(json)),
};

/** Converts GetFeatureSpecRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetFeatureSpecRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetFeatureSpecRequest): string =>
    jsonBigint.stringify(marshalGetFeatureSpecRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetFeatureSpecRequest =>
    unmarshalGetFeatureSpecRequestSchema.parse(parseJson(json)),
};

/** Converts GetKafkaConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetKafkaConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetKafkaConfigRequest): string =>
    jsonBigint.stringify(marshalGetKafkaConfigRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetKafkaConfigRequest =>
    unmarshalGetKafkaConfigRequestSchema.parse(parseJson(json)),
};

/** Converts GetMaterializationSetRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMaterializationSetRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMaterializationSetRequest): string =>
    jsonBigint.stringify(
      marshalGetMaterializationSetRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMaterializationSetRequest =>
    unmarshalGetMaterializationSetRequestSchema.parse(parseJson(json)),
};

/** Converts GetMaterializedFeatureRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMaterializedFeatureRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMaterializedFeatureRequest): string =>
    jsonBigint.stringify(
      marshalGetMaterializedFeatureRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMaterializedFeatureRequest =>
    unmarshalGetMaterializedFeatureRequestSchema.parse(parseJson(json)),
};

/** Converts GetOperationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetOperationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetOperationRequest): string =>
    jsonBigint.stringify(marshalGetOperationRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetOperationRequest =>
    unmarshalGetOperationRequestSchema.parse(parseJson(json)),
};

/** Converts GetStreamRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetStreamRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetStreamRequest): string =>
    jsonBigint.stringify(marshalGetStreamRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetStreamRequest =>
    unmarshalGetStreamRequestSchema.parse(parseJson(json)),
};

/** Converts IcebergTableSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IcebergTableSource = {
  /** Returns the JSON of the message. */
  toJson: (message: IcebergTableSource): string =>
    jsonBigint.stringify(marshalIcebergTableSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IcebergTableSource =>
    unmarshalIcebergTableSourceSchema.parse(parseJson(json)),
};

/** Converts IngestionConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: IngestionConfig): string =>
    jsonBigint.stringify(marshalIngestionConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngestionConfig =>
    unmarshalIngestionConfigSchema.parse(parseJson(json)),
};

/** Converts IngestionDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngestionDestination = {
  /** Returns the JSON of the message. */
  toJson: (message: IngestionDestination): string =>
    jsonBigint.stringify(marshalIngestionDestinationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngestionDestination =>
    unmarshalIngestionDestinationSchema.parse(parseJson(json)),
};

/** Converts InputBinding messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InputBinding = {
  /** Returns the JSON of the message. */
  toJson: (message: InputBinding): string =>
    jsonBigint.stringify(marshalInputBindingSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InputBinding =>
    unmarshalInputBindingSchema.parse(parseJson(json)),
};

/** Converts InputReference messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InputReference = {
  /** Returns the JSON of the message. */
  toJson: (message: InputReference): string =>
    jsonBigint.stringify(marshalInputReferenceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InputReference =>
    unmarshalInputReferenceSchema.parse(parseJson(json)),
};

/** Converts JobContext messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobContext = {
  /** Returns the JSON of the message. */
  toJson: (message: JobContext): string =>
    jsonBigint.stringify(marshalJobContextSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobContext =>
    unmarshalJobContextSchema.parse(parseJson(json)),
};

/** Converts KafkaConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const KafkaConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: KafkaConfig): string =>
    jsonBigint.stringify(marshalKafkaConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): KafkaConfig =>
    unmarshalKafkaConfigSchema.parse(parseJson(json)),
};

/** Converts KafkaSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const KafkaSource = {
  /** Returns the JSON of the message. */
  toJson: (message: KafkaSource): string =>
    jsonBigint.stringify(marshalKafkaSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): KafkaSource =>
    unmarshalKafkaSourceSchema.parse(parseJson(json)),
};

/** Converts KafkaStreamConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const KafkaStreamConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: KafkaStreamConfig): string =>
    jsonBigint.stringify(marshalKafkaStreamConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): KafkaStreamConfig =>
    unmarshalKafkaStreamConfigSchema.parse(parseJson(json)),
};

/** Converts KafkaSubscriptionMode messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const KafkaSubscriptionMode = {
  /** Returns the JSON of the message. */
  toJson: (message: KafkaSubscriptionMode): string =>
    jsonBigint.stringify(marshalKafkaSubscriptionModeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): KafkaSubscriptionMode =>
    unmarshalKafkaSubscriptionModeSchema.parse(parseJson(json)),
};

/** Converts KinesisStreamConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const KinesisStreamConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: KinesisStreamConfig): string =>
    jsonBigint.stringify(marshalKinesisStreamConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): KinesisStreamConfig =>
    unmarshalKinesisStreamConfigSchema.parse(parseJson(json)),
};

/** Converts LastDistinctFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LastDistinctFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: LastDistinctFunction): string =>
    jsonBigint.stringify(marshalLastDistinctFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LastDistinctFunction =>
    unmarshalLastDistinctFunctionSchema.parse(parseJson(json)),
};

/** Converts LastFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LastFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: LastFunction): string =>
    jsonBigint.stringify(marshalLastFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LastFunction =>
    unmarshalLastFunctionSchema.parse(parseJson(json)),
};

/** Converts LastNFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LastNFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: LastNFunction): string =>
    jsonBigint.stringify(marshalLastNFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LastNFunction =>
    unmarshalLastNFunctionSchema.parse(parseJson(json)),
};

/** Converts LineageContext messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LineageContext = {
  /** Returns the JSON of the message. */
  toJson: (message: LineageContext): string =>
    jsonBigint.stringify(marshalLineageContextSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LineageContext =>
    unmarshalLineageContextSchema.parse(parseJson(json)),
};

/** Converts ListFeaturesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListFeaturesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListFeaturesRequest): string =>
    jsonBigint.stringify(marshalListFeaturesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListFeaturesRequest =>
    unmarshalListFeaturesRequestSchema.parse(parseJson(json)),
};

/** Converts ListFeaturesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListFeaturesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListFeaturesResponse): string =>
    jsonBigint.stringify(marshalListFeaturesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListFeaturesResponse =>
    unmarshalListFeaturesResponseSchema.parse(parseJson(json)),
};

/** Converts ListKafkaConfigsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListKafkaConfigsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListKafkaConfigsRequest): string =>
    jsonBigint.stringify(marshalListKafkaConfigsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListKafkaConfigsRequest =>
    unmarshalListKafkaConfigsRequestSchema.parse(parseJson(json)),
};

/** Converts ListKafkaConfigsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListKafkaConfigsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListKafkaConfigsResponse): string =>
    jsonBigint.stringify(marshalListKafkaConfigsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListKafkaConfigsResponse =>
    unmarshalListKafkaConfigsResponseSchema.parse(parseJson(json)),
};

/** Converts ListMaterializedFeaturesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListMaterializedFeaturesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListMaterializedFeaturesRequest): string =>
    jsonBigint.stringify(
      marshalListMaterializedFeaturesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListMaterializedFeaturesRequest =>
    unmarshalListMaterializedFeaturesRequestSchema.parse(parseJson(json)),
};

/** Converts ListMaterializedFeaturesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListMaterializedFeaturesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListMaterializedFeaturesResponse): string =>
    jsonBigint.stringify(
      marshalListMaterializedFeaturesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListMaterializedFeaturesResponse =>
    unmarshalListMaterializedFeaturesResponseSchema.parse(parseJson(json)),
};

/** Converts ListStreamsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListStreamsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListStreamsRequest): string =>
    jsonBigint.stringify(marshalListStreamsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListStreamsRequest =>
    unmarshalListStreamsRequestSchema.parse(parseJson(json)),
};

/** Converts ListStreamsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListStreamsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListStreamsResponse): string =>
    jsonBigint.stringify(marshalListStreamsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListStreamsResponse =>
    unmarshalListStreamsResponseSchema.parse(parseJson(json)),
};

/** Converts Lookup messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Lookup = {
  /** Returns the JSON of the message. */
  toJson: (message: Lookup): string =>
    jsonBigint.stringify(marshalLookupSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Lookup =>
    unmarshalLookupSchema.parse(parseJson(json)),
};

/** Converts MaterializationDurationWarningNotification messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializationDurationWarningNotification = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializationDurationWarningNotification): string =>
    jsonBigint.stringify(
      marshalMaterializationDurationWarningNotificationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializationDurationWarningNotification =>
    unmarshalMaterializationDurationWarningNotificationSchema.parse(
      parseJson(json)
    ),
};

/** Converts MaterializationFailureNotification messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializationFailureNotification = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializationFailureNotification): string =>
    jsonBigint.stringify(
      marshalMaterializationFailureNotificationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializationFailureNotification =>
    unmarshalMaterializationFailureNotificationSchema.parse(parseJson(json)),
};

/** Converts MaterializationNotifications messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializationNotifications = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializationNotifications): string =>
    jsonBigint.stringify(
      marshalMaterializationNotificationsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializationNotifications =>
    unmarshalMaterializationNotificationsSchema.parse(parseJson(json)),
};

/** Converts MaterializationRunProgress messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializationRunProgress = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializationRunProgress): string =>
    jsonBigint.stringify(
      marshalMaterializationRunProgressSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializationRunProgress =>
    unmarshalMaterializationRunProgressSchema.parse(parseJson(json)),
};

/** Converts MaterializationSet messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializationSet = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializationSet): string =>
    jsonBigint.stringify(marshalMaterializationSetSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializationSet =>
    unmarshalMaterializationSetSchema.parse(parseJson(json)),
};

/** Converts MaterializationSetDeletionProgress messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializationSetDeletionProgress = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializationSetDeletionProgress): string =>
    jsonBigint.stringify(
      marshalMaterializationSetDeletionProgressSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializationSetDeletionProgress =>
    unmarshalMaterializationSetDeletionProgressSchema.parse(parseJson(json)),
};

/** Converts MaterializationSetOperationMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializationSetOperationMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializationSetOperationMetadata): string =>
    jsonBigint.stringify(
      marshalMaterializationSetOperationMetadataSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializationSetOperationMetadata =>
    unmarshalMaterializationSetOperationMetadataSchema.parse(parseJson(json)),
};

/** Converts MaterializationSetTriggerProgress messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializationSetTriggerProgress = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializationSetTriggerProgress): string =>
    jsonBigint.stringify(
      marshalMaterializationSetTriggerProgressSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializationSetTriggerProgress =>
    unmarshalMaterializationSetTriggerProgressSchema.parse(parseJson(json)),
};

/** Converts MaterializationSetUpdateProgress messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializationSetUpdateProgress = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializationSetUpdateProgress): string =>
    jsonBigint.stringify(
      marshalMaterializationSetUpdateProgressSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializationSetUpdateProgress =>
    unmarshalMaterializationSetUpdateProgressSchema.parse(parseJson(json)),
};

/** Converts MaterializationSuccessNotification messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializationSuccessNotification = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializationSuccessNotification): string =>
    jsonBigint.stringify(
      marshalMaterializationSuccessNotificationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializationSuccessNotification =>
    unmarshalMaterializationSuccessNotificationSchema.parse(parseJson(json)),
};

/** Converts MaterializedFeature messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializedFeature = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializedFeature): string =>
    jsonBigint.stringify(marshalMaterializedFeatureSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializedFeature =>
    unmarshalMaterializedFeatureSchema.parse(parseJson(json)),
};

/** Converts MaterializedFeatureChangeFailure messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializedFeatureChangeFailure = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializedFeatureChangeFailure): string =>
    jsonBigint.stringify(
      marshalMaterializedFeatureChangeFailureSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializedFeatureChangeFailure =>
    unmarshalMaterializedFeatureChangeFailureSchema.parse(parseJson(json)),
};

/** Converts MaterializedFeatureOperations messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaterializedFeatureOperations = {
  /** Returns the JSON of the message. */
  toJson: (message: MaterializedFeatureOperations): string =>
    jsonBigint.stringify(
      marshalMaterializedFeatureOperationsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaterializedFeatureOperations =>
    unmarshalMaterializedFeatureOperationsSchema.parse(parseJson(json)),
};

/** Converts MaxFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MaxFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: MaxFunction): string =>
    jsonBigint.stringify(marshalMaxFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MaxFunction =>
    unmarshalMaxFunctionSchema.parse(parseJson(json)),
};

/** Converts MinFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MinFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: MinFunction): string =>
    jsonBigint.stringify(marshalMinFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MinFunction =>
    unmarshalMinFunctionSchema.parse(parseJson(json)),
};

/** Converts MtlsConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MtlsConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: MtlsConfig): string =>
    jsonBigint.stringify(marshalMtlsConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MtlsConfig =>
    unmarshalMtlsConfigSchema.parse(parseJson(json)),
};

/** Converts OfflineStoreConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OfflineStoreConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: OfflineStoreConfig): string =>
    jsonBigint.stringify(marshalOfflineStoreConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OfflineStoreConfig =>
    unmarshalOfflineStoreConfigSchema.parse(parseJson(json)),
};

/** Converts OnlineStoreConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OnlineStoreConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: OnlineStoreConfig): string =>
    jsonBigint.stringify(marshalOnlineStoreConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OnlineStoreConfig =>
    unmarshalOnlineStoreConfigSchema.parse(parseJson(json)),
};

/** Converts OnlineStoreConfig_ServingOptimizations messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OnlineStoreConfig_ServingOptimizations = {
  /** Returns the JSON of the message. */
  toJson: (message: OnlineStoreConfig_ServingOptimizations): string =>
    jsonBigint.stringify(
      marshalOnlineStoreConfig_ServingOptimizationsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OnlineStoreConfig_ServingOptimizations =>
    unmarshalOnlineStoreConfig_ServingOptimizationsSchema.parse(
      parseJson(json)
    ),
};

/** Converts Operation messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Operation = {
  /** Returns the JSON of the message. */
  toJson: (message: Operation): string =>
    jsonBigint.stringify(marshalOperationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Operation =>
    unmarshalOperationSchema.parse(parseJson(json)),
};

/** Converts PipRequirements messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PipRequirements = {
  /** Returns the JSON of the message. */
  toJson: (message: PipRequirements): string =>
    jsonBigint.stringify(marshalPipRequirementsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PipRequirements =>
    unmarshalPipRequirementsSchema.parse(parseJson(json)),
};

/** Converts ProtoSchemaSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ProtoSchemaSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: ProtoSchemaSpec): string =>
    jsonBigint.stringify(marshalProtoSchemaSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ProtoSchemaSpec =>
    unmarshalProtoSchemaSpecSchema.parse(parseJson(json)),
};

/** Converts PurgeFeatureEntitiesMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PurgeFeatureEntitiesMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: PurgeFeatureEntitiesMetadata): string =>
    jsonBigint.stringify(
      marshalPurgeFeatureEntitiesMetadataSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PurgeFeatureEntitiesMetadata =>
    unmarshalPurgeFeatureEntitiesMetadataSchema.parse(parseJson(json)),
};

/** Converts PurgeFeatureEntitiesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PurgeFeatureEntitiesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PurgeFeatureEntitiesRequest): string =>
    jsonBigint.stringify(
      marshalPurgeFeatureEntitiesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PurgeFeatureEntitiesRequest =>
    unmarshalPurgeFeatureEntitiesRequestSchema.parse(parseJson(json)),
};

/** Converts PurgeFeatureEntitiesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PurgeFeatureEntitiesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: PurgeFeatureEntitiesResponse): string =>
    jsonBigint.stringify(
      marshalPurgeFeatureEntitiesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PurgeFeatureEntitiesResponse =>
    unmarshalPurgeFeatureEntitiesResponseSchema.parse(parseJson(json)),
};

/** Converts PurgeFeatureEntitiesResult messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PurgeFeatureEntitiesResult = {
  /** Returns the JSON of the message. */
  toJson: (message: PurgeFeatureEntitiesResult): string =>
    jsonBigint.stringify(
      marshalPurgeFeatureEntitiesResultSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PurgeFeatureEntitiesResult =>
    unmarshalPurgeFeatureEntitiesResultSchema.parse(parseJson(json)),
};

/** Converts RenameOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RenameOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: RenameOutput): string =>
    jsonBigint.stringify(marshalRenameOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RenameOutput =>
    unmarshalRenameOutputSchema.parse(parseJson(json)),
};

/** Converts RequestSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RequestSource = {
  /** Returns the JSON of the message. */
  toJson: (message: RequestSource): string =>
    jsonBigint.stringify(marshalRequestSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RequestSource =>
    unmarshalRequestSourceSchema.parse(parseJson(json)),
};

/** Converts RollingWindow messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RollingWindow = {
  /** Returns the JSON of the message. */
  toJson: (message: RollingWindow): string =>
    jsonBigint.stringify(marshalRollingWindowSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RollingWindow =>
    unmarshalRollingWindowSchema.parse(parseJson(json)),
};

/** Converts SawtoothWindow messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SawtoothWindow = {
  /** Returns the JSON of the message. */
  toJson: (message: SawtoothWindow): string =>
    jsonBigint.stringify(marshalSawtoothWindowSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SawtoothWindow =>
    unmarshalSawtoothWindowSchema.parse(parseJson(json)),
};

/** Converts SchemaConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SchemaConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: SchemaConfig): string =>
    jsonBigint.stringify(marshalSchemaConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SchemaConfig =>
    unmarshalSchemaConfigSchema.parse(parseJson(json)),
};

/** Converts SchemaLocator messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SchemaLocator = {
  /** Returns the JSON of the message. */
  toJson: (message: SchemaLocator): string =>
    jsonBigint.stringify(marshalSchemaLocatorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SchemaLocator =>
    unmarshalSchemaLocatorSchema.parse(parseJson(json)),
};

/** Converts SchemaLocator_ConfluentSchema messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SchemaLocator_ConfluentSchema = {
  /** Returns the JSON of the message. */
  toJson: (message: SchemaLocator_ConfluentSchema): string =>
    jsonBigint.stringify(
      marshalSchemaLocator_ConfluentSchemaSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SchemaLocator_ConfluentSchema =>
    unmarshalSchemaLocator_ConfluentSchemaSchema.parse(parseJson(json)),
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

/** Converts SdpSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SdpSource = {
  /** Returns the JSON of the message. */
  toJson: (message: SdpSource): string =>
    jsonBigint.stringify(marshalSdpSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SdpSource =>
    unmarshalSdpSourceSchema.parse(parseJson(json)),
};

/** Converts SecondaryKeys messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SecondaryKeys = {
  /** Returns the JSON of the message. */
  toJson: (message: SecondaryKeys): string =>
    jsonBigint.stringify(marshalSecondaryKeysSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SecondaryKeys =>
    unmarshalSecondaryKeysSchema.parse(parseJson(json)),
};

/** Converts SecretScopeReference messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SecretScopeReference = {
  /** Returns the JSON of the message. */
  toJson: (message: SecretScopeReference): string =>
    jsonBigint.stringify(marshalSecretScopeReferenceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SecretScopeReference =>
    unmarshalSecretScopeReferenceSchema.parse(parseJson(json)),
};

/** Converts SlidingWindow messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SlidingWindow = {
  /** Returns the JSON of the message. */
  toJson: (message: SlidingWindow): string =>
    jsonBigint.stringify(marshalSlidingWindowSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SlidingWindow =>
    unmarshalSlidingWindowSchema.parse(parseJson(json)),
};

/** Converts SourceLateness messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SourceLateness = {
  /** Returns the JSON of the message. */
  toJson: (message: SourceLateness): string =>
    jsonBigint.stringify(marshalSourceLatenessSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SourceLateness =>
    unmarshalSourceLatenessSchema.parse(parseJson(json)),
};

/** Converts StddevPopFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StddevPopFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: StddevPopFunction): string =>
    jsonBigint.stringify(marshalStddevPopFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StddevPopFunction =>
    unmarshalStddevPopFunctionSchema.parse(parseJson(json)),
};

/** Converts StddevSampFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StddevSampFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: StddevSampFunction): string =>
    jsonBigint.stringify(marshalStddevSampFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StddevSampFunction =>
    unmarshalStddevSampFunctionSchema.parse(parseJson(json)),
};

/** Converts Stream messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Stream = {
  /** Returns the JSON of the message. */
  toJson: (message: Stream): string =>
    jsonBigint.stringify(marshalStreamSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Stream =>
    unmarshalStreamSchema.parse(parseJson(json)),
};

/** Converts StreamArnList messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StreamArnList = {
  /** Returns the JSON of the message. */
  toJson: (message: StreamArnList): string =>
    jsonBigint.stringify(marshalStreamArnListSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StreamArnList =>
    unmarshalStreamArnListSchema.parse(parseJson(json)),
};

/** Converts StreamConnectionConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StreamConnectionConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: StreamConnectionConfig): string =>
    jsonBigint.stringify(marshalStreamConnectionConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StreamConnectionConfig =>
    unmarshalStreamConnectionConfigSchema.parse(parseJson(json)),
};

/** Converts StreamNameList messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StreamNameList = {
  /** Returns the JSON of the message. */
  toJson: (message: StreamNameList): string =>
    jsonBigint.stringify(marshalStreamNameListSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StreamNameList =>
    unmarshalStreamNameListSchema.parse(parseJson(json)),
};

/** Converts StreamSchemaConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StreamSchemaConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: StreamSchemaConfig): string =>
    jsonBigint.stringify(marshalStreamSchemaConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StreamSchemaConfig =>
    unmarshalStreamSchemaConfigSchema.parse(parseJson(json)),
};

/** Converts StreamSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StreamSource = {
  /** Returns the JSON of the message. */
  toJson: (message: StreamSource): string =>
    jsonBigint.stringify(marshalStreamSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StreamSource =>
    unmarshalStreamSourceSchema.parse(parseJson(json)),
};

/** Converts StreamSourceConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StreamSourceConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: StreamSourceConfig): string =>
    jsonBigint.stringify(marshalStreamSourceConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StreamSourceConfig =>
    unmarshalStreamSourceConfigSchema.parse(parseJson(json)),
};

/** Converts StreamingMode messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StreamingMode = {
  /** Returns the JSON of the message. */
  toJson: (message: StreamingMode): string =>
    jsonBigint.stringify(marshalStreamingModeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StreamingMode =>
    unmarshalStreamingModeSchema.parse(parseJson(json)),
};

/** Converts SubscriptionMode messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SubscriptionMode = {
  /** Returns the JSON of the message. */
  toJson: (message: SubscriptionMode): string =>
    jsonBigint.stringify(marshalSubscriptionModeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SubscriptionMode =>
    unmarshalSubscriptionModeSchema.parse(parseJson(json)),
};

/** Converts SumFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SumFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: SumFunction): string =>
    jsonBigint.stringify(marshalSumFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SumFunction =>
    unmarshalSumFunctionSchema.parse(parseJson(json)),
};

/** Converts TableTrigger messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TableTrigger = {
  /** Returns the JSON of the message. */
  toJson: (message: TableTrigger): string =>
    jsonBigint.stringify(marshalTableTriggerSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TableTrigger =>
    unmarshalTableTriggerSchema.parse(parseJson(json)),
};

/** Converts TimeWindow messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TimeWindow = {
  /** Returns the JSON of the message. */
  toJson: (message: TimeWindow): string =>
    jsonBigint.stringify(marshalTimeWindowSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TimeWindow =>
    unmarshalTimeWindowSchema.parse(parseJson(json)),
};

/** Converts TimeseriesColumn messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TimeseriesColumn = {
  /** Returns the JSON of the message. */
  toJson: (message: TimeseriesColumn): string =>
    jsonBigint.stringify(marshalTimeseriesColumnSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TimeseriesColumn =>
    unmarshalTimeseriesColumnSchema.parse(parseJson(json)),
};

/** Converts TriggerMaterializationSetRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TriggerMaterializationSetRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: TriggerMaterializationSetRequest): string =>
    jsonBigint.stringify(
      marshalTriggerMaterializationSetRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TriggerMaterializationSetRequest =>
    unmarshalTriggerMaterializationSetRequestSchema.parse(parseJson(json)),
};

/** Converts TriggerMaterializationSetResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TriggerMaterializationSetResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: TriggerMaterializationSetResponse): string =>
    jsonBigint.stringify(
      marshalTriggerMaterializationSetResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TriggerMaterializationSetResponse =>
    unmarshalTriggerMaterializationSetResponseSchema.parse(parseJson(json)),
};

/** Converts TumblingWindow messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TumblingWindow = {
  /** Returns the JSON of the message. */
  toJson: (message: TumblingWindow): string =>
    jsonBigint.stringify(marshalTumblingWindowSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TumblingWindow =>
    unmarshalTumblingWindowSchema.parse(parseJson(json)),
};

/** Converts UpdateFeatureRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateFeatureRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateFeatureRequest): string =>
    jsonBigint.stringify(marshalUpdateFeatureRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateFeatureRequest =>
    unmarshalUpdateFeatureRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateKafkaConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateKafkaConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateKafkaConfigRequest): string =>
    jsonBigint.stringify(marshalUpdateKafkaConfigRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateKafkaConfigRequest =>
    unmarshalUpdateKafkaConfigRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateMaterializationSetRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateMaterializationSetRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateMaterializationSetRequest): string =>
    jsonBigint.stringify(
      marshalUpdateMaterializationSetRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateMaterializationSetRequest =>
    unmarshalUpdateMaterializationSetRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateMaterializedFeatureRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateMaterializedFeatureRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateMaterializedFeatureRequest): string =>
    jsonBigint.stringify(
      marshalUpdateMaterializedFeatureRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateMaterializedFeatureRequest =>
    unmarshalUpdateMaterializedFeatureRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateStreamRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateStreamRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateStreamRequest): string =>
    jsonBigint.stringify(marshalUpdateStreamRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateStreamRequest =>
    unmarshalUpdateStreamRequestSchema.parse(parseJson(json)),
};

/** Converts VarPopFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const VarPopFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: VarPopFunction): string =>
    jsonBigint.stringify(marshalVarPopFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): VarPopFunction =>
    unmarshalVarPopFunctionSchema.parse(parseJson(json)),
};

/** Converts VarSampFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const VarSampFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: VarSampFunction): string =>
    jsonBigint.stringify(marshalVarSampFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): VarSampFunction =>
    unmarshalVarSampFunctionSchema.parse(parseJson(json)),
};
