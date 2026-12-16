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

/** If changed, also update estore/namespaces/defaultbaseenvironments/latest.proto */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const BaseEnvironmentType = {
  BASE_ENVIRONMENT_TYPE_UNSPECIFIED: 'BASE_ENVIRONMENT_TYPE_UNSPECIFIED',
  CPU: 'CPU',
  GPU: 'GPU',
} as const;
export type BaseEnvironmentType =
  | (typeof BaseEnvironmentType)[keyof typeof BaseEnvironmentType]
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

/** Status of the environment materialization. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const WorkspaceBaseEnvironmentCache_Status = {
  STATUS_UNSPECIFIED: 'STATUS_UNSPECIFIED',
  /** Materialized environment creation is pending. */
  PENDING: 'PENDING',
  /** Materialized environment has been successfully created. */
  CREATED: 'CREATED',
  /** Materialized environment creation failed. */
  FAILED: 'FAILED',
  /** Materialized environment has expired. */
  EXPIRED: 'EXPIRED',
  /** Materialized environment is invalid. */
  INVALID: 'INVALID',
  /** Materialized environment is being refreshed. */
  REFRESHING: 'REFRESHING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type WorkspaceBaseEnvironmentCache_Status =
  | (typeof WorkspaceBaseEnvironmentCache_Status)[keyof typeof WorkspaceBaseEnvironmentCache_Status]
  | (string & {});

/** Databricks Error that is returned by all Databricks APIs. */
export interface ApiError {
  errorCode?: ErrorCode | undefined;
  message?: string | undefined;
  stackTrace?: string | undefined;
  details?: Record<string, unknown>[] | undefined;
}

/** Request message for CreateWorkspaceBaseEnvironment. */
export interface CreateWorkspaceBaseEnvironmentRequest {
  /** Required. The workspace base environment to create. */
  workspaceBaseEnvironment?: WorkspaceBaseEnvironment | undefined;
  /**
   * The ID to use for the workspace base environment, which will become the final component of
   * the resource name.
   * This value should be 4-63 characters, and valid characters are /[a-z][0-9]-/.
   */
  workspaceBaseEnvironmentId?: string | undefined;
  /**
   * A unique identifier for this request. A random UUID is recommended.
   * This request is only idempotent if a request_id is provided.
   */
  requestId?: string | undefined;
}

/**
 * A singleton resource representing the default workspace base environment configuration.
 * This resource contains the workspace base environments that are used as defaults
 * for serverless notebooks and jobs in the workspace, for both CPU and GPU compute types.
 * Each default can reference a Databricks-provided base environment or a base environment created in the workspace.
 *
 * When cpu_workspace_base_environment or gpu_workspace_base_environment is unset, new serverless
 * notebooks for that compute type use the Databricks Standard base environment: the latest
 * stable standard environment version provided by Databricks, with no workspace base environment
 * applied. The workspace settings page shows this as Standard Latest.
 */
export interface DefaultWorkspaceBaseEnvironment {
  /**
   * The resource name of this singleton resource.
   * Format: default-workspace-base-environment
   */
  name?: string | undefined;
  /**
   * The default workspace base environment for CPU compute.
   * If unset, CPU compute defaults to the Databricks Standard base environment (Standard Latest).
   * Format: workspace-base-environments/{workspace_base_environment}
   */
  cpuWorkspaceBaseEnvironment?: string | undefined;
  /**
   * The default workspace base environment for GPU compute.
   * If unset, GPU compute defaults to the Databricks Standard base environment (Standard Latest).
   * Format: workspace-base-environments/{workspace_base_environment}
   */
  gpuWorkspaceBaseEnvironment?: string | undefined;
}

/** Request message for DeleteWorkspaceBaseEnvironment. */
export interface DeleteWorkspaceBaseEnvironmentRequest {
  /**
   * Required. The resource name of the workspace base environment to delete.
   * Format: workspace-base-environments/{workspace_base_environment}
   */
  name?: string | undefined;
}

/**
 * Environment specification for a WorkspaceBaseEnvironment.
 * Contains the environment version and dependencies configuration.
 */
export interface EnvironmentSpec {
  /**
   * List of pip dependencies, as supported by the version of pip in this environment.
   * Each dependency is a valid pip requirements file line per https://pip.pypa.io/en/stable/reference/requirements-file-format/.
   * Allowed dependencies include a requirement specifier, an archive URL, a local project path (such as WSFS or UC Volumes in <Databricks>), or a VCS project URL.
   */
  dependencies?: string[] | undefined;
  /**
   * Environment version used by the environment.
   * Each version comes with a specific Python version and a set of Python packages.
   * The version is a string, consisting of an integer.
   */
  environmentVersion?: string | undefined;
}

/** Request message for GetDefaultWorkspaceBaseEnvironment. */
export interface GetDefaultWorkspaceBaseEnvironmentRequest {
  /**
   * A static resource name of the default workspace base environment.
   * Format: default-workspace-base-environment
   */
  name?: string | undefined;
}

/** The request message for `GetOperation` method. */
export interface GetOperationRequest {
  /** The name of the operation resource. */
  name?: string | undefined;
}

/** Request message for GetWorkspaceBaseEnvironment. */
export interface GetWorkspaceBaseEnvironmentRequest {
  /**
   * Required. The resource name of the workspace base environment to retrieve.
   * Format: workspace-base-environments/{workspace_base_environment}
   */
  name?: string | undefined;
}

/** Request message for ListWorkspaceBaseEnvironments. */
export interface ListWorkspaceBaseEnvironmentsRequest {
  /**
   * The maximum number of environments to return per page.
   * Default is 1000.
   */
  pageSize?: number | undefined;
  /** Page token for pagination. Received from a previous ListWorkspaceBaseEnvironments call. */
  pageToken?: string | undefined;
}

/** Response message for ListWorkspaceBaseEnvironments. */
export interface ListWorkspaceBaseEnvironmentsResponse {
  /** The list of workspace base environments. */
  workspaceBaseEnvironments?: WorkspaceBaseEnvironment[] | undefined;
  /**
   * Token to retrieve the next page of results.
   * Empty if there are no more results.
   */
  nextPageToken?: string | undefined;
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

/** Request message for RefreshWorkspaceBaseEnvironments. */
export interface RefreshWorkspaceBaseEnvironmentRequest {
  /**
   * Required. The resource name of the workspace base environment to refresh.
   * Format: workspace-base-environments/{workspace_base_environment}
   */
  name?: string | undefined;
}

/** Request message for UpdateDefaultWorkspaceBaseEnvironment. */
export interface UpdateDefaultWorkspaceBaseEnvironmentRequest {
  /** Required. The default workspace base environment configuration to update. */
  defaultWorkspaceBaseEnvironment?: DefaultWorkspaceBaseEnvironment | undefined;
  /**
   * Field mask specifying which fields to update. Use comma as the separator for multiple fields (no space).
   * The special value '*' indicates that all fields should be updated (full replacement).
   * Valid field paths: cpu_workspace_base_environment, gpu_workspace_base_environment
   *
   * To unset one or both defaults, include the field path(s) in the mask and omit them from the request body.
   * To unset both, you must list both paths explicitly — the wildcard '*' cannot be used to unset fields.
   * Unsetting a default makes that compute type use the Databricks Standard base environment.
   * The Standard base environment has no resource name, so unsetting the field is the only way
   * to select it.
   */
  updateMask?: FieldMask<DefaultWorkspaceBaseEnvironment> | undefined;
}

/** Request message for UpdateWorkspaceBaseEnvironment. */
export interface UpdateWorkspaceBaseEnvironmentRequest {
  /**
   * The resource name of the workspace base environment to update.
   * Format: workspace-base-environments/{workspace_base_environment}
   */
  name?: string | undefined;
  /**
   * The workspace base environment with its new configuration.
   * The `name` path parameter identifies the environment to update. Set `display_name` and `filepath` on every
   * update, even when they do not change. An update keeps the stored `base_environment_type`, but the YAML file is
   * validated against the type in the request, which defaults to `CPU`, so also set it for a GPU environment.
   */
  workspaceBaseEnvironment?: WorkspaceBaseEnvironment | undefined;
}

/**
 * A WorkspaceBaseEnvironment defines a workspace-level environment configuration
 * consisting of an environment version and a list of dependencies.
 */
export interface WorkspaceBaseEnvironment {
  /**
   * The resource name of the workspace base environment.
   * Format: workspace-base-environments/{workspace-base-environment}
   * The server ignores this field on create and builds the name from `workspace_base_environment_id`, or from
   * `display_name` plus a random suffix when no ID is given.
   */
  name?: string | undefined;
  /** Human-readable display name for the workspace base environment. */
  displayName?: string | undefined;
  /**
   * The workspace file or Unity Catalog volume path to the YAML file that defines the environment version and
   * dependencies. The file name must end in `.yaml` or `.yml`. Create and update requests must set this field.
   */
  filepath?: string | undefined;
  /** User ID of the creator. */
  creatorUserId?: string | undefined;
  /** Timestamp when the environment was created. */
  createTime?: Temporal.Instant | undefined;
  /** User ID of the last user who updated the environment. */
  lastUpdatedUserId?: string | undefined;
  /** Timestamp when the environment was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /**
   * The status of the materialized workspace base environment, which the server builds from the YAML file.
   * The status is `CREATED` once the build has succeeded.
   */
  status?: WorkspaceBaseEnvironmentCache_Status | undefined;
  /**
   * Status message providing additional details about the environment status.
   * When the status is `FAILED`, the message contains the build error.
   */
  message?: string | undefined;
  /** Whether this is the default environment for the workspace. */
  isDefault?: boolean | undefined;
  /** The type of base environment (CPU or GPU). The default is `CPU`. */
  baseEnvironmentType?: BaseEnvironmentType | undefined;
  /** The environment specification containing version and dependencies, read from the YAML file at `filepath`. */
  spec?: EnvironmentSpec | undefined;
}

/** Materialized environment information for a WorkspaceBaseEnvironment. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface WorkspaceBaseEnvironmentCache {}

/**
 * Metadata for the WorkspaceBaseEnvironment long-running operations.
 * This message tracks the progress of the workspace base environment long-running process.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface WorkspaceBaseEnvironmentOperationMetadata {}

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

export const unmarshalCreateWorkspaceBaseEnvironmentRequestSchema: z.ZodType<CreateWorkspaceBaseEnvironmentRequest> =
  z
    .object({
      workspace_base_environment: z
        .lazy(() => unmarshalWorkspaceBaseEnvironmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      workspace_base_environment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      request_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceBaseEnvironment: d.workspace_base_environment,
      workspaceBaseEnvironmentId: d.workspace_base_environment_id,
      requestId: d.request_id,
    }));

export const unmarshalDefaultWorkspaceBaseEnvironmentSchema: z.ZodType<DefaultWorkspaceBaseEnvironment> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      cpu_workspace_base_environment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      gpu_workspace_base_environment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      cpuWorkspaceBaseEnvironment: d.cpu_workspace_base_environment,
      gpuWorkspaceBaseEnvironment: d.gpu_workspace_base_environment,
    }));

export const unmarshalDeleteWorkspaceBaseEnvironmentRequestSchema: z.ZodType<DeleteWorkspaceBaseEnvironmentRequest> =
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

export const unmarshalEnvironmentSpecSchema: z.ZodType<EnvironmentSpec> = z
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

export const unmarshalGetDefaultWorkspaceBaseEnvironmentRequestSchema: z.ZodType<GetDefaultWorkspaceBaseEnvironmentRequest> =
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

export const unmarshalGetWorkspaceBaseEnvironmentRequestSchema: z.ZodType<GetWorkspaceBaseEnvironmentRequest> =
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

export const unmarshalListWorkspaceBaseEnvironmentsRequestSchema: z.ZodType<ListWorkspaceBaseEnvironmentsRequest> =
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

export const unmarshalListWorkspaceBaseEnvironmentsResponseSchema: z.ZodType<ListWorkspaceBaseEnvironmentsResponse> =
  z
    .object({
      workspace_base_environments: z
        .array(z.lazy(() => unmarshalWorkspaceBaseEnvironmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceBaseEnvironments: d.workspace_base_environments,
      nextPageToken: d.next_page_token,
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

export const unmarshalRefreshWorkspaceBaseEnvironmentRequestSchema: z.ZodType<RefreshWorkspaceBaseEnvironmentRequest> =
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

export const unmarshalUpdateDefaultWorkspaceBaseEnvironmentRequestSchema: z.ZodType<UpdateDefaultWorkspaceBaseEnvironmentRequest> =
  z
    .object({
      default_workspace_base_environment: z
        .lazy(() => unmarshalDefaultWorkspaceBaseEnvironmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<DefaultWorkspaceBaseEnvironment>(
            s,
            defaultWorkspaceBaseEnvironmentFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      defaultWorkspaceBaseEnvironment: d.default_workspace_base_environment,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateWorkspaceBaseEnvironmentRequestSchema: z.ZodType<UpdateWorkspaceBaseEnvironmentRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      workspace_base_environment: z
        .lazy(() => unmarshalWorkspaceBaseEnvironmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      workspaceBaseEnvironment: d.workspace_base_environment,
    }));

export const unmarshalWorkspaceBaseEnvironmentSchema: z.ZodType<WorkspaceBaseEnvironment> =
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
      filepath: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      creator_user_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      create_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      last_updated_user_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      update_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_default: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      base_environment_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      spec: z
        .lazy(() => unmarshalEnvironmentSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      displayName: d.display_name,
      filepath: d.filepath,
      creatorUserId: d.creator_user_id,
      createTime: d.create_time,
      lastUpdatedUserId: d.last_updated_user_id,
      updateTime: d.update_time,
      status: d.status,
      message: d.message,
      isDefault: d.is_default,
      baseEnvironmentType: d.base_environment_type,
      spec: d.spec,
    }));

export const unmarshalWorkspaceBaseEnvironmentCacheSchema: z.ZodType<WorkspaceBaseEnvironmentCache> =
  z.object({});

export const unmarshalWorkspaceBaseEnvironmentOperationMetadataSchema: z.ZodType<WorkspaceBaseEnvironmentOperationMetadata> =
  z.object({});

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

export const marshalCreateWorkspaceBaseEnvironmentRequestSchema: z.ZodType = z
  .object({
    workspaceBaseEnvironment: z
      .lazy(() => marshalWorkspaceBaseEnvironmentSchema)
      .optional(),
    workspaceBaseEnvironmentId: z.string().optional(),
    requestId: z.string().optional(),
  })
  .transform(d => ({
    workspace_base_environment: d.workspaceBaseEnvironment,
    workspace_base_environment_id: d.workspaceBaseEnvironmentId,
    request_id: d.requestId,
  }));

export const marshalDefaultWorkspaceBaseEnvironmentSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    cpuWorkspaceBaseEnvironment: z.string().optional(),
    gpuWorkspaceBaseEnvironment: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    cpu_workspace_base_environment: d.cpuWorkspaceBaseEnvironment,
    gpu_workspace_base_environment: d.gpuWorkspaceBaseEnvironment,
  }));

export const marshalDeleteWorkspaceBaseEnvironmentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalEnvironmentSpecSchema: z.ZodType = z
  .object({
    dependencies: z.array(z.string()).optional(),
    environmentVersion: z.string().optional(),
  })
  .transform(d => ({
    dependencies: d.dependencies,
    environment_version: d.environmentVersion,
  }));

export const marshalGetDefaultWorkspaceBaseEnvironmentRequestSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
    })
    .transform(d => ({
      name: d.name,
    }));

export const marshalGetOperationRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetWorkspaceBaseEnvironmentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalListWorkspaceBaseEnvironmentsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListWorkspaceBaseEnvironmentsResponseSchema: z.ZodType = z
  .object({
    workspaceBaseEnvironments: z
      .array(z.lazy(() => marshalWorkspaceBaseEnvironmentSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    workspace_base_environments: d.workspaceBaseEnvironments,
    next_page_token: d.nextPageToken,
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

export const marshalRefreshWorkspaceBaseEnvironmentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalUpdateDefaultWorkspaceBaseEnvironmentRequestSchema: z.ZodType =
  z
    .object({
      defaultWorkspaceBaseEnvironment: z
        .lazy(() => marshalDefaultWorkspaceBaseEnvironmentSchema)
        .optional(),
      updateMask: z
        .any()
        .transform((m: FieldMask) => m.toString())
        .optional(),
    })
    .transform(d => ({
      default_workspace_base_environment: d.defaultWorkspaceBaseEnvironment,
      update_mask: d.updateMask,
    }));

export const marshalUpdateWorkspaceBaseEnvironmentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    workspaceBaseEnvironment: z
      .lazy(() => marshalWorkspaceBaseEnvironmentSchema)
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    workspace_base_environment: d.workspaceBaseEnvironment,
  }));

export const marshalWorkspaceBaseEnvironmentSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    displayName: z.string().optional(),
    filepath: z.string().optional(),
    creatorUserId: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    lastUpdatedUserId: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    status: z.string().optional(),
    message: z.string().optional(),
    isDefault: z.boolean().optional(),
    baseEnvironmentType: z.string().optional(),
    spec: z.lazy(() => marshalEnvironmentSpecSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    display_name: d.displayName,
    filepath: d.filepath,
    creator_user_id: d.creatorUserId,
    create_time: d.createTime,
    last_updated_user_id: d.lastUpdatedUserId,
    update_time: d.updateTime,
    status: d.status,
    message: d.message,
    is_default: d.isDefault,
    base_environment_type: d.baseEnvironmentType,
    spec: d.spec,
  }));

export const marshalWorkspaceBaseEnvironmentCacheSchema: z.ZodType = z.object(
  {}
);

export const marshalWorkspaceBaseEnvironmentOperationMetadataSchema: z.ZodType =
  z.object({});

const defaultWorkspaceBaseEnvironmentFieldMaskSchema: FieldMaskSchema = {
  cpuWorkspaceBaseEnvironment: {wire: 'cpu_workspace_base_environment'},
  gpuWorkspaceBaseEnvironment: {wire: 'gpu_workspace_base_environment'},
  name: {wire: 'name'},
};

export function defaultWorkspaceBaseEnvironmentFieldMask(
  ...paths: string[]
): FieldMask<DefaultWorkspaceBaseEnvironment> {
  return FieldMask.build<DefaultWorkspaceBaseEnvironment>(
    paths,
    defaultWorkspaceBaseEnvironmentFieldMaskSchema
  );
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

/** Converts CreateWorkspaceBaseEnvironmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateWorkspaceBaseEnvironmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateWorkspaceBaseEnvironmentRequest): string =>
    jsonBigint.stringify(
      marshalCreateWorkspaceBaseEnvironmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateWorkspaceBaseEnvironmentRequest =>
    unmarshalCreateWorkspaceBaseEnvironmentRequestSchema.parse(parseJson(json)),
};

/** Converts DefaultWorkspaceBaseEnvironment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DefaultWorkspaceBaseEnvironment = {
  /** Returns the JSON of the message. */
  toJson: (message: DefaultWorkspaceBaseEnvironment): string =>
    jsonBigint.stringify(
      marshalDefaultWorkspaceBaseEnvironmentSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DefaultWorkspaceBaseEnvironment =>
    unmarshalDefaultWorkspaceBaseEnvironmentSchema.parse(parseJson(json)),
};

/** Converts DeleteWorkspaceBaseEnvironmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteWorkspaceBaseEnvironmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteWorkspaceBaseEnvironmentRequest): string =>
    jsonBigint.stringify(
      marshalDeleteWorkspaceBaseEnvironmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteWorkspaceBaseEnvironmentRequest =>
    unmarshalDeleteWorkspaceBaseEnvironmentRequestSchema.parse(parseJson(json)),
};

/** Converts EnvironmentSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EnvironmentSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: EnvironmentSpec): string =>
    jsonBigint.stringify(marshalEnvironmentSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EnvironmentSpec =>
    unmarshalEnvironmentSpecSchema.parse(parseJson(json)),
};

/** Converts GetDefaultWorkspaceBaseEnvironmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetDefaultWorkspaceBaseEnvironmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetDefaultWorkspaceBaseEnvironmentRequest): string =>
    jsonBigint.stringify(
      marshalGetDefaultWorkspaceBaseEnvironmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetDefaultWorkspaceBaseEnvironmentRequest =>
    unmarshalGetDefaultWorkspaceBaseEnvironmentRequestSchema.parse(
      parseJson(json)
    ),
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

/** Converts GetWorkspaceBaseEnvironmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetWorkspaceBaseEnvironmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetWorkspaceBaseEnvironmentRequest): string =>
    jsonBigint.stringify(
      marshalGetWorkspaceBaseEnvironmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetWorkspaceBaseEnvironmentRequest =>
    unmarshalGetWorkspaceBaseEnvironmentRequestSchema.parse(parseJson(json)),
};

/** Converts ListWorkspaceBaseEnvironmentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListWorkspaceBaseEnvironmentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListWorkspaceBaseEnvironmentsRequest): string =>
    jsonBigint.stringify(
      marshalListWorkspaceBaseEnvironmentsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListWorkspaceBaseEnvironmentsRequest =>
    unmarshalListWorkspaceBaseEnvironmentsRequestSchema.parse(parseJson(json)),
};

/** Converts ListWorkspaceBaseEnvironmentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListWorkspaceBaseEnvironmentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListWorkspaceBaseEnvironmentsResponse): string =>
    jsonBigint.stringify(
      marshalListWorkspaceBaseEnvironmentsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListWorkspaceBaseEnvironmentsResponse =>
    unmarshalListWorkspaceBaseEnvironmentsResponseSchema.parse(parseJson(json)),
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

/** Converts RefreshWorkspaceBaseEnvironmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RefreshWorkspaceBaseEnvironmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RefreshWorkspaceBaseEnvironmentRequest): string =>
    jsonBigint.stringify(
      marshalRefreshWorkspaceBaseEnvironmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RefreshWorkspaceBaseEnvironmentRequest =>
    unmarshalRefreshWorkspaceBaseEnvironmentRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateDefaultWorkspaceBaseEnvironmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateDefaultWorkspaceBaseEnvironmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateDefaultWorkspaceBaseEnvironmentRequest): string =>
    jsonBigint.stringify(
      marshalUpdateDefaultWorkspaceBaseEnvironmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateDefaultWorkspaceBaseEnvironmentRequest =>
    unmarshalUpdateDefaultWorkspaceBaseEnvironmentRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateWorkspaceBaseEnvironmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateWorkspaceBaseEnvironmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateWorkspaceBaseEnvironmentRequest): string =>
    jsonBigint.stringify(
      marshalUpdateWorkspaceBaseEnvironmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateWorkspaceBaseEnvironmentRequest =>
    unmarshalUpdateWorkspaceBaseEnvironmentRequestSchema.parse(parseJson(json)),
};

/** Converts WorkspaceBaseEnvironment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WorkspaceBaseEnvironment = {
  /** Returns the JSON of the message. */
  toJson: (message: WorkspaceBaseEnvironment): string =>
    jsonBigint.stringify(marshalWorkspaceBaseEnvironmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WorkspaceBaseEnvironment =>
    unmarshalWorkspaceBaseEnvironmentSchema.parse(parseJson(json)),
};

/** Converts WorkspaceBaseEnvironmentCache messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WorkspaceBaseEnvironmentCache = {
  /** Returns the JSON of the message. */
  toJson: (message: WorkspaceBaseEnvironmentCache): string =>
    jsonBigint.stringify(
      marshalWorkspaceBaseEnvironmentCacheSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WorkspaceBaseEnvironmentCache =>
    unmarshalWorkspaceBaseEnvironmentCacheSchema.parse(parseJson(json)),
};

/** Converts WorkspaceBaseEnvironmentOperationMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WorkspaceBaseEnvironmentOperationMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: WorkspaceBaseEnvironmentOperationMetadata): string =>
    jsonBigint.stringify(
      marshalWorkspaceBaseEnvironmentOperationMetadataSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WorkspaceBaseEnvironmentOperationMetadata =>
    unmarshalWorkspaceBaseEnvironmentOperationMetadataSchema.parse(
      parseJson(json)
    ),
};
