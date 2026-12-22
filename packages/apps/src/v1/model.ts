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

/** The security scan outcome for an app deployment, mirrored from the durable scan record. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppDeploymentScanStatus = {
  /** No scan result recorded. The scan may still be in flight, or it ended without recording one. */
  APP_DEPLOYMENT_SCAN_STATUS_UNSPECIFIED:
    'APP_DEPLOYMENT_SCAN_STATUS_UNSPECIFIED',
  /** The scan completed and found nothing. */
  APP_DEPLOYMENT_SCAN_STATUS_CLEAN: 'APP_DEPLOYMENT_SCAN_STATUS_CLEAN',
  /** The scan completed and reported findings. */
  APP_DEPLOYMENT_SCAN_STATUS_FINDINGS: 'APP_DEPLOYMENT_SCAN_STATUS_FINDINGS',
  /** The scan ran but only covered part of the source. */
  APP_DEPLOYMENT_SCAN_STATUS_PARTIAL: 'APP_DEPLOYMENT_SCAN_STATUS_PARTIAL',
  /** The scan did not produce a usable result. Redeploy to scan again. */
  APP_DEPLOYMENT_SCAN_STATUS_UNAVAILABLE:
    'APP_DEPLOYMENT_SCAN_STATUS_UNAVAILABLE',
  /** The deployment was never scanned (e.g. no source change, so no scan ran). */
  APP_DEPLOYMENT_SCAN_STATUS_NOT_SCANNED:
    'APP_DEPLOYMENT_SCAN_STATUS_NOT_SCANNED',
} as const;
export type AppDeploymentScanStatus =
  | (typeof AppDeploymentScanStatus)[keyof typeof AppDeploymentScanStatus]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ComputeSize = {
  MEDIUM: 'MEDIUM',
  LARGE: 'LARGE',
  XLARGE: 'XLARGE',
} as const;
export type ComputeSize =
  | (typeof ComputeSize)[keyof typeof ComputeSize]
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

/** The category of a scan finding. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ScanFindingCategory = {
  /** Default value. Never returned: the category field is left unset instead. */
  SCAN_FINDING_CATEGORY_UNSPECIFIED: 'SCAN_FINDING_CATEGORY_UNSPECIFIED',
  /** Static analysis of the app's source code. */
  SCAN_FINDING_CATEGORY_CODE_ANALYSIS: 'SCAN_FINDING_CATEGORY_CODE_ANALYSIS',
  /** Hardcoded credentials such as tokens and keys. */
  SCAN_FINDING_CATEGORY_SECRETS: 'SCAN_FINDING_CATEGORY_SECRETS',
  /** Known-vulnerable package versions in the app's lockfiles. */
  SCAN_FINDING_CATEGORY_DEPENDENCIES: 'SCAN_FINDING_CATEGORY_DEPENDENCIES',
} as const;
export type ScanFindingCategory =
  | (typeof ScanFindingCategory)[keyof typeof ScanFindingCategory]
  | (string & {});

/** The scanner that produced a finding. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ScanFindingScannerType = {
  /** Default value. Never returned: the scanner_type field is left unset instead. */
  SCAN_FINDING_SCANNER_TYPE_UNSPECIFIED:
    'SCAN_FINDING_SCANNER_TYPE_UNSPECIFIED',
  /** The finding was produced by the Semgrep static analysis scanner. */
  SCAN_FINDING_SCANNER_TYPE_SEMGREP: 'SCAN_FINDING_SCANNER_TYPE_SEMGREP',
} as const;
export type ScanFindingScannerType =
  | (typeof ScanFindingScannerType)[keyof typeof ScanFindingScannerType]
  | (string & {});

/** Severity of a scan finding, as reported by the scanner. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ScanFindingSeverity = {
  /** Default value. Never returned: the severity field is left unset instead. */
  SCAN_FINDING_SEVERITY_UNSPECIFIED: 'SCAN_FINDING_SEVERITY_UNSPECIFIED',
  /** Informational finding that does not indicate a likely vulnerability. */
  SCAN_FINDING_SEVERITY_INFO: 'SCAN_FINDING_SEVERITY_INFO',
  /** Potential security issue that should be reviewed. */
  SCAN_FINDING_SEVERITY_WARNING: 'SCAN_FINDING_SEVERITY_WARNING',
  /** High-confidence security issue that should be fixed. */
  SCAN_FINDING_SEVERITY_ERROR: 'SCAN_FINDING_SEVERITY_ERROR',
} as const;
export type ScanFindingSeverity =
  | (typeof ScanFindingSeverity)[keyof typeof ScanFindingSeverity]
  | (string & {});

/** User triage state for a single scan finding. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ScanFindingStatus = {
  /** Default value. Treated as IN_PROGRESS when set on an update. */
  SCAN_FINDING_STATUS_UNSPECIFIED: 'SCAN_FINDING_STATUS_UNSPECIFIED',
  /** The finding is open: new findings start here until they are resolved or ignored. */
  SCAN_FINDING_STATUS_IN_PROGRESS: 'SCAN_FINDING_STATUS_IN_PROGRESS',
  /** The finding was fixed or otherwise addressed. */
  SCAN_FINDING_STATUS_RESOLVED: 'SCAN_FINDING_STATUS_RESOLVED',
  /** The finding was reviewed and deliberately ignored. */
  SCAN_FINDING_STATUS_IGNORED: 'SCAN_FINDING_STATUS_IGNORED',
} as const;
export type ScanFindingStatus =
  | (typeof ScanFindingStatus)[keyof typeof ScanFindingStatus]
  | (string & {});

/** The kind of app space. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SpaceType = {
  /** Default value. Returned when the space type is not set. */
  SPACE_TYPE_UNSPECIFIED: 'SPACE_TYPE_UNSPECIFIED',
  /** A space created through CreateSpace. */
  SPACE_TYPE_STANDARD: 'SPACE_TYPE_STANDARD',
  /** The workspace's built-in default space. */
  SPACE_TYPE_DEFAULT: 'SPACE_TYPE_DEFAULT',
} as const;
export type SpaceType =
  | (typeof SpaceType)[keyof typeof SpaceType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SpaceUpdateState = {
  SPACE_UPDATE_STATE_UNSPECIFIED: 'SPACE_UPDATE_STATE_UNSPECIFIED',
  NOT_UPDATED: 'NOT_UPDATED',
  IN_PROGRESS: 'IN_PROGRESS',
  SUCCEEDED: 'SUCCEEDED',
  FAILED: 'FAILED',
} as const;
export type SpaceUpdateState =
  | (typeof SpaceUpdateState)[keyof typeof SpaceUpdateState]
  | (string & {});

/** The kind of compute an app runs on. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const App_ComputeType = {
  /** Starts on the first request and scales to zero when unused. Has no compute_size. */
  LIQUID: 'LIQUID',
  /** Runs on dedicated compute of the chosen compute_size while the app is started. */
  PROVISIONED: 'PROVISIONED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type App_ComputeType =
  | (typeof App_ComputeType)[keyof typeof App_ComputeType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppDeployment_Mode = {
  MODE_UNSPECIFIED: 'MODE_UNSPECIFIED',
  /** Captures a snapshot of the source code at deployment time. */
  SNAPSHOT: 'SNAPSHOT',
  /** Unsupported. Auto-sync deployments are not accepted. Use SNAPSHOT instead. */
  AUTO_SYNC: 'AUTO_SYNC',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppDeployment_Mode =
  | (typeof AppDeployment_Mode)[keyof typeof AppDeployment_Mode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppDeployment_State = {
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  SUCCEEDED: 'SUCCEEDED',
  FAILED: 'FAILED',
  IN_PROGRESS: 'IN_PROGRESS',
  CANCELLED: 'CANCELLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppDeployment_State =
  | (typeof AppDeployment_State)[keyof typeof AppDeployment_State]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppManifest_AppResourceExperimentSpec_ExperimentPermission = {
  CAN_MANAGE: 'CAN_MANAGE',
  CAN_EDIT: 'CAN_EDIT',
  CAN_READ: 'CAN_READ',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppManifest_AppResourceExperimentSpec_ExperimentPermission =
  | (typeof AppManifest_AppResourceExperimentSpec_ExperimentPermission)[keyof typeof AppManifest_AppResourceExperimentSpec_ExperimentPermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppManifest_AppResourceJobSpec_JobPermission = {
  CAN_MANAGE: 'CAN_MANAGE',
  IS_OWNER: 'IS_OWNER',
  CAN_MANAGE_RUN: 'CAN_MANAGE_RUN',
  CAN_VIEW: 'CAN_VIEW',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppManifest_AppResourceJobSpec_JobPermission =
  | (typeof AppManifest_AppResourceJobSpec_JobPermission)[keyof typeof AppManifest_AppResourceJobSpec_JobPermission]
  | (string & {});

/** Permission to grant on the secret scope. Supported permissions are: "READ", "WRITE", "MANAGE". */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppManifest_AppResourceSecretSpec_SecretPermission = {
  READ: 'READ',
  WRITE: 'WRITE',
  MANAGE: 'MANAGE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppManifest_AppResourceSecretSpec_SecretPermission =
  | (typeof AppManifest_AppResourceSecretSpec_SecretPermission)[keyof typeof AppManifest_AppResourceSecretSpec_SecretPermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppManifest_AppResourceServingEndpointSpec_ServingEndpointPermission =
  {
    CAN_MANAGE: 'CAN_MANAGE',
    CAN_QUERY: 'CAN_QUERY',
    CAN_VIEW: 'CAN_VIEW',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppManifest_AppResourceServingEndpointSpec_ServingEndpointPermission =

    | (typeof AppManifest_AppResourceServingEndpointSpec_ServingEndpointPermission)[keyof typeof AppManifest_AppResourceServingEndpointSpec_ServingEndpointPermission]
    | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppManifest_AppResourceSqlWarehouseSpec_SqlWarehousePermission = {
  CAN_MANAGE: 'CAN_MANAGE',
  CAN_USE: 'CAN_USE',
  IS_OWNER: 'IS_OWNER',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppManifest_AppResourceSqlWarehouseSpec_SqlWarehousePermission =
  | (typeof AppManifest_AppResourceSqlWarehouseSpec_SqlWarehousePermission)[keyof typeof AppManifest_AppResourceSqlWarehouseSpec_SqlWarehousePermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppManifest_AppResourceUcSecurableSpec_UcSecurablePermission = {
  READ_VOLUME: 'READ_VOLUME',
  WRITE_VOLUME: 'WRITE_VOLUME',
  MANAGE: 'MANAGE',
  SELECT: 'SELECT',
  EXECUTE: 'EXECUTE',
  USE_CONNECTION: 'USE_CONNECTION',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppManifest_AppResourceUcSecurableSpec_UcSecurablePermission =
  | (typeof AppManifest_AppResourceUcSecurableSpec_UcSecurablePermission)[keyof typeof AppManifest_AppResourceUcSecurableSpec_UcSecurablePermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppManifest_AppResourceUcSecurableSpec_UcSecurableType = {
  VOLUME: 'VOLUME',
  TABLE: 'TABLE',
  FUNCTION: 'FUNCTION',
  CONNECTION: 'CONNECTION',
  MODEL_SERVICE: 'MODEL_SERVICE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppManifest_AppResourceUcSecurableSpec_UcSecurableType =
  | (typeof AppManifest_AppResourceUcSecurableSpec_UcSecurableType)[keyof typeof AppManifest_AppResourceUcSecurableSpec_UcSecurableType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppResourceApp_AppPermission = {
  CAN_USE: 'CAN_USE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppResourceApp_AppPermission =
  | (typeof AppResourceApp_AppPermission)[keyof typeof AppResourceApp_AppPermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppResourceDatabase_DatabasePermission = {
  CAN_CONNECT_AND_CREATE: 'CAN_CONNECT_AND_CREATE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppResourceDatabase_DatabasePermission =
  | (typeof AppResourceDatabase_DatabasePermission)[keyof typeof AppResourceDatabase_DatabasePermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppResourceExperiment_ExperimentPermission = {
  CAN_MANAGE: 'CAN_MANAGE',
  CAN_EDIT: 'CAN_EDIT',
  CAN_READ: 'CAN_READ',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppResourceExperiment_ExperimentPermission =
  | (typeof AppResourceExperiment_ExperimentPermission)[keyof typeof AppResourceExperiment_ExperimentPermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppResourceGenieSpace_GenieSpacePermission = {
  CAN_MANAGE: 'CAN_MANAGE',
  CAN_EDIT: 'CAN_EDIT',
  CAN_RUN: 'CAN_RUN',
  CAN_VIEW: 'CAN_VIEW',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppResourceGenieSpace_GenieSpacePermission =
  | (typeof AppResourceGenieSpace_GenieSpacePermission)[keyof typeof AppResourceGenieSpace_GenieSpacePermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppResourceJob_JobPermission = {
  CAN_MANAGE: 'CAN_MANAGE',
  IS_OWNER: 'IS_OWNER',
  CAN_MANAGE_RUN: 'CAN_MANAGE_RUN',
  CAN_VIEW: 'CAN_VIEW',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppResourceJob_JobPermission =
  | (typeof AppResourceJob_JobPermission)[keyof typeof AppResourceJob_JobPermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppResourcePostgres_PostgresPermission = {
  CAN_CONNECT_AND_CREATE: 'CAN_CONNECT_AND_CREATE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppResourcePostgres_PostgresPermission =
  | (typeof AppResourcePostgres_PostgresPermission)[keyof typeof AppResourcePostgres_PostgresPermission]
  | (string & {});

/** Permission to grant on the secret scope. Supported permissions are: "READ", "WRITE", "MANAGE". */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppResourceSecret_SecretPermission = {
  READ: 'READ',
  WRITE: 'WRITE',
  MANAGE: 'MANAGE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppResourceSecret_SecretPermission =
  | (typeof AppResourceSecret_SecretPermission)[keyof typeof AppResourceSecret_SecretPermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppResourceServingEndpoint_ServingEndpointPermission = {
  CAN_MANAGE: 'CAN_MANAGE',
  CAN_QUERY: 'CAN_QUERY',
  CAN_VIEW: 'CAN_VIEW',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppResourceServingEndpoint_ServingEndpointPermission =
  | (typeof AppResourceServingEndpoint_ServingEndpointPermission)[keyof typeof AppResourceServingEndpoint_ServingEndpointPermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppResourceSqlWarehouse_SqlWarehousePermission = {
  CAN_MANAGE: 'CAN_MANAGE',
  CAN_USE: 'CAN_USE',
  IS_OWNER: 'IS_OWNER',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppResourceSqlWarehouse_SqlWarehousePermission =
  | (typeof AppResourceSqlWarehouse_SqlWarehousePermission)[keyof typeof AppResourceSqlWarehouse_SqlWarehousePermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppResourceUcSecurable_UcSecurablePermission = {
  READ_VOLUME: 'READ_VOLUME',
  WRITE_VOLUME: 'WRITE_VOLUME',
  SELECT: 'SELECT',
  EXECUTE: 'EXECUTE',
  USE_CONNECTION: 'USE_CONNECTION',
  MODIFY: 'MODIFY',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppResourceUcSecurable_UcSecurablePermission =
  | (typeof AppResourceUcSecurable_UcSecurablePermission)[keyof typeof AppResourceUcSecurable_UcSecurablePermission]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppResourceUcSecurable_UcSecurableType = {
  VOLUME: 'VOLUME',
  TABLE: 'TABLE',
  FUNCTION: 'FUNCTION',
  CONNECTION: 'CONNECTION',
  MODEL_SERVICE: 'MODEL_SERVICE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppResourceUcSecurable_UcSecurableType =
  | (typeof AppResourceUcSecurable_UcSecurableType)[keyof typeof AppResourceUcSecurable_UcSecurableType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AppUpdate_UpdateStatus_UpdateState = {
  UPDATE_STATE_UNSPECIFIED: 'UPDATE_STATE_UNSPECIFIED',
  NOT_UPDATED: 'NOT_UPDATED',
  IN_PROGRESS: 'IN_PROGRESS',
  SUCCEEDED: 'SUCCEEDED',
  FAILED: 'FAILED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AppUpdate_UpdateStatus_UpdateState =
  | (typeof AppUpdate_UpdateStatus_UpdateState)[keyof typeof AppUpdate_UpdateStatus_UpdateState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ApplicationStatus_ApplicationState = {
  APPLICATION_STATE_UNSPECIFIED: 'APPLICATION_STATE_UNSPECIFIED',
  DEPLOYING: 'DEPLOYING',
  RUNNING: 'RUNNING',
  CRASHED: 'CRASHED',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ApplicationStatus_ApplicationState =
  | (typeof ApplicationStatus_ApplicationState)[keyof typeof ApplicationStatus_ApplicationState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ComputeStatus_ComputeState = {
  COMPUTE_STATE_UNSPECIFIED: 'COMPUTE_STATE_UNSPECIFIED',
  ERROR: 'ERROR',
  DELETING: 'DELETING',
  STARTING: 'STARTING',
  STOPPING: 'STOPPING',
  UPDATING: 'UPDATING',
  STOPPED: 'STOPPED',
  ACTIVE: 'ACTIVE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ComputeStatus_ComputeState =
  | (typeof ComputeStatus_ComputeState)[keyof typeof ComputeStatus_ComputeState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SpaceStatus_SpaceState = {
  SPACE_STATE_UNSPECIFIED: 'SPACE_STATE_UNSPECIFIED',
  SPACE_CREATING: 'SPACE_CREATING',
  SPACE_ACTIVE: 'SPACE_ACTIVE',
  SPACE_ERROR: 'SPACE_ERROR',
  SPACE_DELETING: 'SPACE_DELETING',
  SPACE_DELETED: 'SPACE_DELETED',
  SPACE_UPDATING: 'SPACE_UPDATING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type SpaceStatus_SpaceState =
  | (typeof SpaceStatus_SpaceState)[keyof typeof SpaceStatus_SpaceState]
  | (string & {});

/** Databricks Error that is returned by all Databricks APIs. */
export interface ApiError {
  errorCode?: ErrorCode | undefined;
  message?: string | undefined;
  stackTrace?: string | undefined;
  details?: Record<string, unknown>[] | undefined;
}

/**
 * An app that runs on Databricks Apps. The app runs on managed compute in the workspace and is
 * deployed from a workspace folder or a Git repository. Each app acts as its own dedicated service
 * principal.
 */
export interface App {
  /**
   * The name of the app. The name must contain only lowercase alphanumeric characters and hyphens.
   * It must be unique within the workspace.
   */
  name?: string | undefined;
  /** The description of the app. */
  description?: string | undefined;
  /** Status of the compute that runs the app. */
  computeStatus?: ComputeStatus | undefined;
  /** Status of the application process on the app compute, as reported by the app runtime. */
  appStatus?: ApplicationStatus | undefined;
  /** The URL of the app once it is deployed. */
  url?: string | undefined;
  /**
   * The active deployment of the app. A deployment is considered active when it has been deployed
   * to the app compute.
   */
  activeDeployment?: AppDeployment | undefined;
  /** The creation time of the app. Formatted timestamp in ISO 8601. */
  createTime?: Temporal.Instant | undefined;
  /** The email of the user that created the app. */
  creator?: string | undefined;
  /** The update time of the app. Formatted timestamp in ISO 8601. */
  updateTime?: Temporal.Instant | undefined;
  /** The email of the user that last updated the app. */
  updater?: string | undefined;
  /**
   * The pending deployment of the app. A deployment is considered pending when it is being prepared
   * for deployment to the app compute.
   */
  pendingDeployment?: AppDeployment | undefined;
  /**
   * Databricks resources the app depends on. Each entry grants the app's service principal the
   * listed permission on one resource and makes that resource available to the app under the
   * entry's name.
   */
  resources?: AppResource[] | undefined;
  /**
   * Numeric ID of the service principal the app runs as. Databricks creates a dedicated service
   * principal for each app and deletes it with the app. Apps in some older spaces run as the
   * space's shared service principal instead.
   */
  servicePrincipalId?: bigint | undefined;
  /** Display name of the app's service principal. */
  servicePrincipalName?: string | undefined;
  /**
   * The default workspace file system path of the source code from which app deployment are
   * created. This field tracks the workspace source code path of the last active deployment.
   */
  defaultSourceCodePath?: string | undefined;
  /**
   * The Git source of the app's most recent active deployment, including the repository
   * configuration and the resolved reference. Populated by the system after a Git-based
   * deployment and used as the default reference when automatic deployments are enabled.
   */
  defaultGitSource?: GitSource | undefined;
  /**
   * ID of the serverless budget policy that the app's compute usage is attributed to. Budget
   * policies and usage policies are alternatives: set at most one of `budget_policy_id` and
   * `usage_policy_id`.
   */
  budgetPolicyId?: string | undefined;
  /** ID of the budget policy in effect for the app, after Databricks applies any defaults. */
  effectiveBudgetPolicyId?: string | undefined;
  /**
   * OAuth client ID of the app's service principal. The app runtime exposes it to the app as the
   * DATABRICKS_CLIENT_ID environment variable.
   */
  servicePrincipalClientId?: string | undefined;
  /**
   * API scopes the app requests for user authorization. The user access token that Databricks
   * forwards to the app is limited to these scopes plus the default identity scopes, so the app
   * can act on the user's behalf only within them. Workspace admins can restrict which scopes apps
   * in the workspace may request. See
   * https://docs.databricks.com/aws/en/dev-tools/databricks-apps/auth.
   */
  userApiScopes?: string[] | undefined;
  /** The unique identifier of the app. */
  id?: string | undefined;
  /** The effective api scopes granted to the user access token. */
  effectiveUserApiScopes?: string[] | undefined;
  /** ID of the OAuth app integration that Databricks creates for the app to sign in its users. */
  oauth2AppIntegrationId?: string | undefined;
  /** OAuth client ID of the app integration that signs in the app's users. */
  oauth2AppClientId?: string | undefined;
  /**
   * Size of the compute instances the app runs on. Defaults to MEDIUM. Larger sizes provide more
   * CPU and memory at a higher hourly cost. Leave unset for an app in a space: apps in a space always
   * run on space compute and reject any other size. See
   * https://docs.databricks.com/aws/en/dev-tools/databricks-apps/compute-size.
   */
  computeSize?: ComputeSize | undefined;
  /**
   * ID of the usage policy that the app's compute usage is attributed to. Alternative to
   * `budget_policy_id`.
   */
  usagePolicyId?: string | undefined;
  /** ID of the usage policy in effect for the app, after Databricks applies any defaults. */
  effectiveUsagePolicyId?: string | undefined;
  /** Minimum number of app instances the app is configured to run. Must be set together with `compute_max_instances`. */
  computeMinInstances?: number | undefined;
  /** Maximum number of app instances the app is configured to run. Must be set together with `compute_min_instances`. */
  computeMaxInstances?: number | undefined;
  /**
   * Git repository configuration for app deployments. When specified, deployments can
   * reference code from this repository by providing only the git reference (branch, tag, or commit).
   */
  gitRepository?: GitRepository | undefined;
  /**
   * Destinations that receive the app's OpenTelemetry logs, metrics and traces. Changes take
   * effect when the app is next deployed.
   */
  telemetryExportDestinations?: TelemetryExportDestination[] | undefined;
  /** The URL of the thumbnail image for the app. */
  thumbnailUrl?: string | undefined;
  /** Name of the space this app belongs to. */
  space?: string | undefined;
  deploymentSource?:
    | {
        $case: 'sourceCodePath';
        /**
         * Workspace file system path of the app source code. On create, the app is deployed from this
         * path. Alternative to `git_source`.
         */
        sourceCodePath: string;
      }
    | {
        $case: 'gitSource';
        /**
         * The Git source to deploy from, specifying the reference to check out (branch, tag, or
         * commit) and an optional path to the app source code within the repository configured in
         * git_repository.
         */
        gitSource: GitSource;
      }
    | undefined;
  /**
   * Resources added to the app, plus the resources it inherits from its space.
   * Empty for apps that are not in a space.
   */
  effectiveResources?: AppResource[] | undefined;
  /** Forward the user's access token to the app. Requires stopping and starting app compute to take effect. */
  forwardUserAccessToken?: boolean | undefined;
  /**
   * The kind of compute the app asks for. LIQUID requires a space. PROVISIONED is available
   * outside a space and is the default there. Omitting this field in a space creates a micro app.
   * The kind of compute can't change after the app is created. This field returns the last value
   * the client set and is omitted if the client never set it; effective_compute_type has the kind
   * of compute the app runs on.
   */
  computeType?: App_ComputeType | undefined;
  /** The kind of compute the app runs on. Omitted for a micro app created without compute_type. */
  effectiveComputeType?: App_ComputeType | undefined;
}

/**
 * A deployment of an app's source code, taken from a workspace path or a Git reference. When a
 * deployment succeeds, it becomes the app's active deployment. See
 * https://docs.databricks.com/aws/en/dev-tools/databricks-apps/deploy.
 */
export interface AppDeployment {
  /** The unique ID of the deployment. Databricks generates the ID when the deployment is created. */
  deploymentId?: string | undefined;
  /**
   * The workspace file system path of the source code used to create the app deployment. This is different from
   * `deployment_artifacts.source_code_path`, which is the path used by the deployed app. The former refers
   * to the original source code location of the app in the workspace during deployment creation, whereas
   * the latter provides a system generated stable snapshotted source code path used by the deployment.
   * Set either `source_code_path` or `git_source`, not both. If neither is set, the deployment reuses
   * the source of the app's active deployment.
   */
  sourceCodePath?: string | undefined;
  /**
   * Git repository to use as the source for the app deployment. The repository itself is configured
   * on the app, so set only the branch, tag or commit here, and optionally `source_code_path`.
   */
  gitSource?: GitSource | undefined;
  /**
   * The mode in which the deployment manages the source code. The mode defaults to `SNAPSHOT`, which
   * is the only supported mode.
   */
  mode?: AppDeployment_Mode | undefined;
  /** The deployment artifacts for an app. */
  deploymentArtifacts?: AppDeploymentArtifacts | undefined;
  /** The current state of the deployment and a message that describes its progress or failure. */
  status?: AppDeploymentStatus | undefined;
  /** The creation time of the deployment. Formatted timestamp in ISO 8601. */
  createTime?: Temporal.Instant | undefined;
  /** The email of the user that created the deployment. */
  creator?: string | undefined;
  /** The update time of the deployment. Formatted timestamp in ISO 8601. */
  updateTime?: Temporal.Instant | undefined;
  /** The command with which to run the app. This will override the command specified in the app.yaml file. */
  command?: string[] | undefined;
  /**
   * The environment variables to set in the app runtime environment. This will override the environment variables specified in the app.yaml file.
   * Responses return only the variable names, not their values.
   */
  envVars?: EnvVar[] | undefined;
  /** Deploy-time health check for the app. Verifies the app is responding to HTTP requests before considering the deployment successful. */
  healthCheck?: AppHealthCheck | undefined;
  /**
   * The security scan outcome for this deployment. Unset means no scan result has been recorded:
   * the scan may still be in flight, or it ended without recording one, so don't wait
   * indefinitely for it to change. The other values are terminal.
   */
  scanStatus?: AppDeploymentScanStatus | undefined;
  /**
   * The number of findings the scan reported but did not store, because the deployment hit
   * the per-deployment findings cap. Non-zero means the listed findings are incomplete.
   */
  scanOmittedFindingsCount?: number | undefined;
  /**
   * Whether `scan_omitted_findings_count` is a lower bound rather than an exact count, because
   * the scanner itself stopped counting.
   */
  scanOmittedCountIsLowerBound?: boolean | undefined;
  /**
   * The total number of findings the scan found suppressed inline in the app's source code,
   * counted before the per-deployment findings cap. It can exceed the number of listed findings
   * with `suppressed_in_source` set. Unset when suppressed findings aren't reported for the
   * workspace.
   */
  scanSuppressedFindingsCount?: number | undefined;
  /**
   * Whether the scan ran where app code could not tamper with its results: false when the scan
   * ran in the app's own environment (a classic app's pod), true in the secure sandbox.
   */
  scanIntegrityProtected?: boolean | undefined;
  /**
   * When the vulnerability database the dependency scan used was built. Unset when the scan did
   * not use one.
   */
  scanVulnerabilityDbUpdateTime?: Temporal.Instant | undefined;
}

export interface AppDeploymentArtifacts {
  /** The snapshotted workspace file system path of the source code loaded by the deployed app. */
  sourceCodePath?: string | undefined;
}

/**
 * A single security scan finding for an app deployment. Findings are produced when a
 * deployment's source code is scanned, and their triage `status` is preserved across
 * re-scans of the same deployment.
 */
export interface AppDeploymentScanFinding {
  /**
   * The resource name of the finding, in the form
   * `apps/{app}/deployments/{deployment}/scanFindings/{finding_id}`.
   */
  name?: string | undefined;
  /**
   * The triage status of the finding. This is the only client-writable field; set it to
   * resolve or ignore a finding.
   */
  status?: ScanFindingStatus | undefined;
  /**
   * The stable ID of the finding (the last segment of `name`). Code and secret IDs are derived
   * from the rule, file and line; dependency IDs use the rule, lockfile and full versioned package
   * URL. A dependency version change creates a new finding and does not carry over triage.
   */
  findingId?: string | undefined;
  /** The scanner rule that produced the finding. */
  ruleId?: string | undefined;
  /** The app-relative path of the file the finding was reported in. */
  filePath?: string | undefined;
  /** The line number the finding was reported at. */
  line?: number | undefined;
  /** A human-readable description of the finding. */
  message?: string | undefined;
  /**
   * The severity reported by the scanner. Unset when the scanner did not report a recognized
   * severity.
   */
  severity?: ScanFindingSeverity | undefined;
  /**
   * Deprecated: use `category`. Set to `SCAN_FINDING_SCANNER_TYPE_SEMGREP` only for code-analysis
   * findings; unset for other categories.
   */
  scannerType?: ScanFindingScannerType | undefined;
  /**
   * Whether the app's source code suppresses this finding inline, for example with a
   * `# noscan` or `# nosemgrep` comment. When suppressed findings are reported for the workspace,
   * they're listed with this set so that the suppression is visible, and their `status` can still
   * be updated like any other finding. Otherwise they aren't listed.
   */
  suppressedInSource?: boolean | undefined;
  /**
   * Other IDs of the same vulnerability (for example, the GHSA for a CVE). Set only for
   * dependency findings.
   */
  aliases?: string[] | undefined;
  /** The package URL of the vulnerable package. Set only for dependency findings. */
  purl?: string | undefined;
  /** The version of the package the app locks. Set only for dependency findings. */
  installedVersion?: string | undefined;
  /**
   * The first version that fixes the vulnerability, when one is known. Set only for dependency
   * findings.
   */
  fixedVersion?: string | undefined;
  /** The CVSS base score, from 0 to 10. Set only for dependency findings with a known score. */
  cvssScore?: number | undefined;
  /**
   * The CVSS base vector the score was computed from, for example
   * `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H`. Set only for dependency findings.
   */
  cvssVector?: string | undefined;
  /** The category of the finding. Unset when the category is not recognized. */
  category?: ScanFindingCategory | undefined;
}

export interface AppDeploymentStatus {
  /**
   * State of the deployment. A deployment starts in `IN_PROGRESS` and ends in `SUCCEEDED`, `FAILED`
   * or `CANCELLED`.
   */
  state?: AppDeployment_State | undefined;
  /** Message corresponding with the deployment state. */
  message?: string | undefined;
}

/** Deploy-time HTTP health check configuration for an app deployment. */
export interface AppHealthCheck {
  /** HTTP path to probe, e.g. "/health" or "/api/status". */
  path?: string | undefined;
  /** Timeout to wait for the health check to pass before failing the deployment. If not set, a default timeout is used. */
  timeout?: Temporal.Duration | undefined;
}

/** App manifest definition */
export interface AppManifest {
  /** The manifest schema version, for now only 1 is allowed */
  version?: number | undefined;
  /** Name of the app defined by manifest author / publisher */
  name?: string | undefined;
  /** Description of the app defined by manifest author / publisher */
  description?: string | undefined;
  resourceSpecs?: AppManifest_AppResourceSpec[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AppManifest_AppResourceExperimentSpec {
  permission?:
    | AppManifest_AppResourceExperimentSpec_ExperimentPermission
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AppManifest_AppResourceJobSpec {
  /** Permissions to grant on the Job. Supported permissions are: "CAN_MANAGE", "IS_OWNER", "CAN_MANAGE_RUN", "CAN_VIEW". */
  permission?: AppManifest_AppResourceJobSpec_JobPermission | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AppManifest_AppResourceSecretSpec {
  /** Permission to grant on the secret scope. For secrets, only one permission is allowed. Permission must be one of: "READ", "WRITE", "MANAGE". */
  permission?: AppManifest_AppResourceSecretSpec_SecretPermission | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AppManifest_AppResourceServingEndpointSpec {
  /** Permission to grant on the serving endpoint. Supported permissions are: "CAN_MANAGE", "CAN_QUERY", "CAN_VIEW". */
  permission?:
    | AppManifest_AppResourceServingEndpointSpec_ServingEndpointPermission
    | undefined;
}

/** AppResource related fields are copied from app.proto but excludes resource identifiers (e.g. name, id, key, scope, etc.) */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AppManifest_AppResourceSpec {
  /** Name of the App Resource. */
  name?: string | undefined;
  /** Description of the App Resource. */
  description?: string | undefined;
  resource?:
    | {$case: 'secretSpec'; secretSpec: AppManifest_AppResourceSecretSpec}
    | {
        $case: 'sqlWarehouseSpec';
        sqlWarehouseSpec: AppManifest_AppResourceSqlWarehouseSpec;
      }
    | {
        $case: 'servingEndpointSpec';
        servingEndpointSpec: AppManifest_AppResourceServingEndpointSpec;
      }
    | {$case: 'jobSpec'; jobSpec: AppManifest_AppResourceJobSpec}
    | {
        $case: 'ucSecurableSpec';
        ucSecurableSpec: AppManifest_AppResourceUcSecurableSpec;
      }
    | {
        $case: 'experimentSpec';
        experimentSpec: AppManifest_AppResourceExperimentSpec;
      }
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AppManifest_AppResourceSqlWarehouseSpec {
  /** Permission to grant on the SQL warehouse. Supported permissions are: "CAN_MANAGE", "CAN_USE", "IS_OWNER". */
  permission?:
    | AppManifest_AppResourceSqlWarehouseSpec_SqlWarehousePermission
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AppManifest_AppResourceUcSecurableSpec {
  securableType?:
    | AppManifest_AppResourceUcSecurableSpec_UcSecurableType
    | undefined;
  permission?:
    | AppManifest_AppResourceUcSecurableSpec_UcSecurablePermission
    | undefined;
}

export interface AppResource {
  /**
   * Key that identifies the resource within the app. The app configuration (app.yaml) references
   * the resource by this key.
   */
  name?: string | undefined;
  /** Description of the App Resource. */
  description?: string | undefined;
  resource?:
    | {
        $case: 'secret';
        /** Secret the app is granted access to. */
        secret: AppResourceSecret;
      }
    | {
        $case: 'sqlWarehouse';
        /** SQL warehouse the app is granted access to. */
        sqlWarehouse: AppResourceSqlWarehouse;
      }
    | {
        $case: 'servingEndpoint';
        /** Model serving endpoint the app is granted access to. */
        servingEndpoint: AppResourceServingEndpoint;
      }
    | {
        $case: 'job';
        /** Lakeflow job the app is granted access to. */
        job: AppResourceJob;
      }
    | {
        $case: 'ucSecurable';
        /**
         * Unity Catalog securable (volume, table, function, connection or model service) the app is
         * granted a privilege on.
         */
        ucSecurable: AppResourceUcSecurable;
      }
    | {
        $case: 'database';
        /** Lakebase Provisioned database the app is granted access to. */
        database: AppResourceDatabase;
      }
    | {
        $case: 'genieSpace';
        /** Genie space the app is granted access to. */
        genieSpace: AppResourceGenieSpace;
      }
    | {
        $case: 'experiment';
        /** MLflow experiment the app is granted access to. */
        experiment: AppResourceExperiment;
      }
    | {
        $case: 'app';
        /** Another app in the workspace that this app is granted access to. */
        app: AppResourceApp;
      }
    | {
        $case: 'postgres';
        /** Lakebase Autoscaling Postgres database the app is granted access to. */
        postgres: AppResourcePostgres;
      }
    | undefined;
}

export interface AppResourceApp {
  /** Name of the app to grant access to. */
  name?: string | undefined;
  /** Permission to grant on that app. */
  permission?: AppResourceApp_AppPermission | undefined;
}

export interface AppResourceDatabase {
  /** Name of the Lakebase database instance. */
  instanceName?: string | undefined;
  /** Name of the database within the instance. */
  databaseName?: string | undefined;
  /** Permission to grant the app on the database. */
  permission?: AppResourceDatabase_DatabasePermission | undefined;
}

export interface AppResourceExperiment {
  /** ID of the MLflow experiment. */
  experimentId?: string | undefined;
  /** Permission to grant the app on the experiment. */
  permission?: AppResourceExperiment_ExperimentPermission | undefined;
}

export interface AppResourceGenieSpace {
  name?: string | undefined;
  /** ID of the Genie space. */
  spaceId?: string | undefined;
  /** Permission to grant the app on the Genie space. */
  permission?: AppResourceGenieSpace_GenieSpacePermission | undefined;
}

export interface AppResourceJob {
  /** Id of the job to grant permission on. */
  id?: string | undefined;
  /** Permissions to grant on the Job. Supported permissions are: "CAN_MANAGE", "IS_OWNER", "CAN_MANAGE_RUN", "CAN_VIEW". */
  permission?: AppResourceJob_JobPermission | undefined;
}

export interface AppResourcePostgres {
  /**
   * Resource name of the Lakebase Autoscaling branch, in the form
   * `projects/{project}/branches/{branch}`.
   */
  branch?: string | undefined;
  /**
   * Resource name of the database within the branch, in the form
   * `projects/{project}/branches/{branch}/databases/{database}`.
   */
  database?: string | undefined;
  /** Permission to grant the app on the database. */
  permission?: AppResourcePostgres_PostgresPermission | undefined;
}

export interface AppResourceSecret {
  /** Scope of the secret to grant permission on. */
  scope?: string | undefined;
  /** Key of the secret to grant permission on. */
  key?: string | undefined;
  /** Permission to grant on the secret scope. For secrets, only one permission is allowed. Permission must be one of: "READ", "WRITE", "MANAGE". */
  permission?: AppResourceSecret_SecretPermission | undefined;
}

export interface AppResourceServingEndpoint {
  /** Name of the serving endpoint to grant permission on. */
  name?: string | undefined;
  /** Permission to grant on the serving endpoint. Supported permissions are: "CAN_MANAGE", "CAN_QUERY", "CAN_VIEW". */
  permission?: AppResourceServingEndpoint_ServingEndpointPermission | undefined;
}

export interface AppResourceSqlWarehouse {
  /** Id of the SQL warehouse to grant permission on. */
  id?: string | undefined;
  /** Permission to grant on the SQL warehouse. Supported permissions are: "CAN_MANAGE", "CAN_USE", "IS_OWNER". */
  permission?: AppResourceSqlWarehouse_SqlWarehousePermission | undefined;
}

export interface AppResourceUcSecurable {
  /**
   * Full name of the Unity Catalog securable. For volumes, tables and functions this is the
   * three-level catalog.schema.object name.
   */
  securableFullName?: string | undefined;
  /** Kind of Unity Catalog securable that `securable_full_name` refers to. */
  securableType?: AppResourceUcSecurable_UcSecurableType | undefined;
  /**
   * Privilege to grant the app on the securable. The privilege must be valid for the securable
   * type, such as READ_VOLUME for a volume or SELECT for a table.
   */
  permission?: AppResourceUcSecurable_UcSecurablePermission | undefined;
  /**
   * The securable kind from Unity Catalog.
   * See https://docs.databricks.com/api/workspace/tables/get#securable_kind_manifest-securable_kind.
   */
  securableKind?: string | undefined;
}

/** The thumbnail for an app. */
export interface AppThumbnail {
  /**
   * The thumbnail image file, such as a PNG or JPEG image. In JSON the bytes are base64-encoded. An
   * update request must include a non-empty image. The service stores the image as a PNG of at most
   * 320x180 pixels and crops an image that is not 16:9, so use a 16:9 image.
   */
  thumbnail?: Uint8Array | undefined;
}

/**
 * Progress of an app update started by AsyncUpdateApp, together with the values the update
 * requested.
 */
export interface AppUpdate {
  /** Progress of the update. */
  status?: AppUpdate_UpdateStatus | undefined;
  /** Description requested by the update. */
  description?: string | undefined;
  /** Budget policy ID requested by the update. */
  budgetPolicyId?: string | undefined;
  /** Resources requested by the update. */
  resources?: AppResource[] | undefined;
  /** User API scopes requested by the update. */
  userApiScopes?: string[] | undefined;
  /** Compute size requested by the update. */
  computeSize?: ComputeSize | undefined;
  /** Usage policy ID requested by the update. */
  usagePolicyId?: string | undefined;
  /** Minimum number of app instances the app is configured to run. Must be set together with `compute_max_instances`. */
  computeMinInstances?: number | undefined;
  /** Maximum number of app instances the app is configured to run. Must be set together with `compute_min_instances`. */
  computeMaxInstances?: number | undefined;
  /** Git repository configuration requested by the update. */
  gitRepository?: GitRepository | undefined;
  /** Telemetry export destinations requested by the update. */
  telemetryExportDestinations?: TelemetryExportDestination[] | undefined;
  /** Forward the user's access token to the app. Requires stopping and starting app compute to take effect. */
  forwardUserAccessToken?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AppUpdate_UpdateStatus {
  /** State of the update. */
  state?: AppUpdate_UpdateStatus_UpdateState | undefined;
  /** Human-readable detail about the update state. */
  message?: string | undefined;
}

export interface ApplicationStatus {
  /** State of the application. */
  state?: ApplicationStatus_ApplicationState | undefined;
  /** Human-readable detail about the application state. */
  message?: string | undefined;
  /** The number of app instances whose application process is running. */
  runningInstances?: number | undefined;
}

export interface AsyncUpdateAppRequest {
  /**
   * The new values for the app. Only the fields named in `update_mask` are applied; the others must
   * still be valid.
   */
  app?: App | undefined;
  /**
   * Comma-separated names of the `app` fields to update, such as `description` or `resources`.
   * A field named in the mask but absent from `app` is cleared, except `compute_size`, which resets
   * to `MEDIUM`. Sent in the request body together with `app`. Name `custom_domains` explicitly to
   * update it; a `*` mask excludes it. Apps in a space can update `description` and, when
   * supported by the space, `resources`.
   */
  updateMask?: FieldMask<App> | undefined;
  /** The name of the app to update. */
  appName?: string | undefined;
}

export interface ComputeStatus {
  /** State of the app compute. */
  state?: ComputeStatus_ComputeState | undefined;
  /** Human-readable detail about the compute state. */
  message?: string | undefined;
  /** The number of active compute instances currently used and billed for this application. */
  activeInstances?: number | undefined;
}

export interface CreateAppDeploymentRequest {
  /** The name of the app. */
  appName?: string | undefined;
  /** The app deployment configuration. */
  appDeployment?: AppDeployment | undefined;
}

export interface CreateAppRequest {
  app?: App | undefined;
  /** If true, the app will not be started after creation. */
  noCompute?: boolean | undefined;
}

export interface CreateCustomTemplateRequest {
  template?: CustomTemplate | undefined;
}

export interface CreateSpaceRequest {
  space?: Space | undefined;
}

export interface CustomTemplate {
  /**
   * The name of the template. It must contain only alphanumeric characters, hyphens, underscores, and whitespaces.
   * It must be unique within the workspace.
   */
  name?: string | undefined;
  /** The description of the template. */
  description?: string | undefined;
  /** The Git repository URL that the template resides in. */
  gitRepo?: string | undefined;
  /** The path to the template within the Git repository. */
  path?: string | undefined;
  /** The manifest of the template. It defines fields and default values when installing the template. */
  manifest?: AppManifest | undefined;
  /** The Git provider of the template. */
  gitProvider?: string | undefined;
  creator?: string | undefined;
}

export interface DeleteAppRequest {
  /** The name of the app. */
  name?: string | undefined;
}

export interface DeleteAppThumbnailRequest {
  /** The name of the app. */
  name?: string | undefined;
}

export interface DeleteCustomTemplateRequest {
  /** The name of the custom template. */
  name?: string | undefined;
}

export interface DeleteSpaceRequest {
  /** The name of the app space. */
  name?: string | undefined;
}

export interface EnvVar {
  /** The name of the environment variable. */
  name?: string | undefined;
  source?:
    | {
        $case: 'value';
        /** The value for the environment variable. */
        value: string;
      }
    | {
        $case: 'valueFrom';
        /** The name of an external <Databricks> resource that contains the value, such as a secret or a database table. */
        valueFrom: string;
      }
    | undefined;
}

export interface GetAppDeploymentRequest {
  /** The name of the app. */
  appName?: string | undefined;
  /** The unique id of the deployment. */
  deploymentId?: string | undefined;
}

/** Request message for GetAppDeploymentScanFinding. */
export interface GetAppDeploymentScanFindingRequest {
  /**
   * The resource name of the finding, in the form
   * `apps/{app}/deployments/{deployment}/scanFindings/{finding_id}`.
   */
  name?: string | undefined;
}

export interface GetAppRequest {
  /** The name of the app. */
  name?: string | undefined;
}

export interface GetAppUpdateRequest {
  /** The name of the app. */
  appName?: string | undefined;
}

export interface GetCustomTemplateRequest {
  /** The name of the custom template. */
  name?: string | undefined;
}

/** The request message for `GetOperation` method. */
export interface GetOperationRequest {
  /** The name of the operation resource. */
  name?: string | undefined;
}

export interface GetSpaceRequest {
  /** The name of the app space. */
  name?: string | undefined;
}

/** Git repository configuration specifying the location of the repository. */
export interface GitRepository {
  /** URL of the Git repository. */
  url?: string | undefined;
  /**
   * Git provider. Case insensitive. Supported values: gitHub, gitHubEnterprise, bitbucketCloud,
   * bitbucketServer, azureDevOpsServices, gitLab, gitLabEnterpriseEdition, awsCodeCommit.
   */
  provider?: string | undefined;
  /**
   * When true, automatically deploys the app on push events to the branch configured in
   * the app's deployment_source.git_source.
   */
  autoDeploy?: boolean | undefined;
  /**
   * ID of a personal access token Git credential owned by the caller, used to
   * grant the app's service principal access to this repository.
   */
  callerCredentialId?: bigint | undefined;
}

/** Complete git source specification including repository location and reference. */
export interface GitSource {
  /** Git repository configuration. Populated from the app's git_repository configuration. */
  gitRepository?: GitRepository | undefined;
  /** Git reference to checkout. Mutually exclusive: branch, tag, or commit. */
  reference?:
    | {
        $case: 'branch';
        /** Git branch to checkout. */
        branch: string;
      }
    | {
        $case: 'tag';
        /** Git tag to checkout. */
        tag: string;
      }
    | {
        $case: 'commit';
        /** Git commit SHA to checkout. */
        commit: string;
      }
    | undefined;
  /**
   * Relative path to the app source code within the Git repository. If not specified, the root
   * of the repository is used.
   */
  sourceCodePath?: string | undefined;
  /**
   * The resolved commit SHA that was actually used for the deployment. This is populated by the
   * system after resolving the reference (branch, tag, or commit). If commit is specified
   * directly, this will match commit. If a branch or tag is specified, this contains the
   * commit SHA that the branch or tag pointed to at deployment time.
   */
  resolvedCommit?: string | undefined;
}

/** Request message for ListAppDeploymentScanFindings. */
export interface ListAppDeploymentScanFindingsRequest {
  /**
   * The parent deployment whose findings to list, in the form
   * `apps/{app}/deployments/{deployment}`.
   */
  parent?: string | undefined;
  /** Upper bound for the number of findings returned. */
  pageSize?: number | undefined;
  /** Pagination token to request the next page. Requests the first page if absent. */
  pageToken?: string | undefined;
}

/** Response message for ListAppDeploymentScanFindings. */
export interface ListAppDeploymentScanFindingsResponse {
  /** The scan findings for the deployment. */
  appDeploymentScanFindings?: AppDeploymentScanFinding[] | undefined;
  /** Pagination token to request the next page of findings. */
  nextPageToken?: string | undefined;
}

export interface ListAppDeploymentsRequest {
  /** The name of the app. */
  appName?: string | undefined;
  /** Pagination token to go to the next page of deployments. Requests first page if absent. */
  pageToken?: string | undefined;
  /** Upper bound for items returned. The default is 100 and the maximum is 1000. */
  pageSize?: number | undefined;
}

export interface ListAppDeploymentsResponse {
  /** Deployment history of the app, most recent deployment first. */
  appDeployments?: AppDeployment[] | undefined;
  /** Pagination token to request the next page of deployments. */
  nextPageToken?: string | undefined;
}

/** Request to list all apps deployed in the workspace */
export interface ListAppsRequest {
  /**
   * Opaque token from a previous response. Omit it to request the first page. If a token is
   * rejected, restart the listing without it.
   */
  pageToken?: string | undefined;
  /** Upper bound for items returned. */
  pageSize?: number | undefined;
  /** Filter apps by app space name. When specified, only apps belonging to this space are returned. */
  space?: string | undefined;
}

/** A page of apps. ListApps does not return a total count. */
export interface ListAppsResponse {
  apps?: App[] | undefined;
  /** Opaque token to request the next page of apps. */
  nextPageToken?: string | undefined;
}

export interface ListCustomTemplatesRequest {
  /** Pagination token to go to the next page of custom templates. Requests first page if absent. */
  pageToken?: string | undefined;
  /** Upper bound for items returned. */
  pageSize?: number | undefined;
}

export interface ListCustomTemplatesResponse {
  templates?: CustomTemplate[] | undefined;
  /** Pagination token to request the next page of custom templates. */
  nextPageToken?: string | undefined;
}

export interface ListSpacesRequest {
  /** Pagination token to go to the next page of app spaces. Requests first page if absent. */
  pageToken?: string | undefined;
  /** Upper bound for items returned. */
  pageSize?: number | undefined;
}

export interface ListSpacesResponse {
  spaces?: Space[] | undefined;
  /** Pagination token to request the next page of app spaces. */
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

export interface RollbackAppDeploymentRequest {
  /** The name of the app to roll back. */
  name?: string | undefined;
  /** The id of the succeeded deployment to roll back to. */
  deploymentId?: string | undefined;
}

/**
 * An app space groups Databricks apps and shares configuration across them. Resources, user API
 * scopes and the usage policy configured on a space apply to every app in the space. See
 * https://docs.databricks.com/aws/en/dev-tools/databricks-apps/app-spaces.
 */
export interface Space {
  /**
   * The name of the app space. The name must contain only lowercase alphanumeric characters and hyphens.
   * It must be unique within the workspace.
   * It can't start or end with a hyphen, and it can't be changed after the space is created.
   */
  name?: string | undefined;
  /** The description of the app space. */
  description?: string | undefined;
  /** The status of the app space. */
  status?: SpaceStatus | undefined;
  /** The unique identifier of the app space. */
  id?: string | undefined;
  /** The creation time of the app space. Formatted timestamp in ISO 8601. */
  createTime?: Temporal.Instant | undefined;
  /** The email of the user that created the app space. */
  creator?: string | undefined;
  /** The update time of the app space. Formatted timestamp in ISO 8601. */
  updateTime?: Temporal.Instant | undefined;
  /** The email of the user that last updated the app space. */
  updater?: string | undefined;
  /** Resources for the app space. Resources configured at the space level are available to all apps in the space. */
  resources?: AppResource[] | undefined;
  /**
   * API scopes that apps in the space can request for user authorization. See
   * https://docs.databricks.com/aws/en/dev-tools/databricks-apps/auth.
   */
  userApiScopes?: string[] | undefined;
  /** The effective api scopes granted to the user access token. */
  effectiveUserApiScopes?: string[] | undefined;
  /** Numeric ID of the app space's service principal. */
  servicePrincipalId?: bigint | undefined;
  /** Display name of the app space's service principal. */
  servicePrincipalName?: string | undefined;
  /** OAuth client ID of the app space's service principal. */
  servicePrincipalClientId?: string | undefined;
  /** The usage policy ID for managing cost at the space level. */
  usagePolicyId?: string | undefined;
  /** The effective usage policy ID used by apps in the space. */
  effectiveUsagePolicyId?: string | undefined;
  /**
   * The group whose permissions users assume via Role Authorization for apps in this space. When
   * set, user tokens assume the role of this group instead of doing regular obo token downscoping.
   * Set only at space creation.
   */
  assumeGroupId?: string | undefined;
  /**
   * The kind of app space. A default space is available to every workspace user and can't be
   * updated or deleted.
   */
  spaceType?: SpaceType | undefined;
}

export interface SpaceStatus {
  /** The state of the app space. */
  state?: SpaceStatus_SpaceState | undefined;
  /** Message providing context about the current state. */
  message?: string | undefined;
}

/** Tracks app space update information. */
export interface SpaceUpdate {
  status?: SpaceUpdateStatus | undefined;
  description?: string | undefined;
  resources?: AppResource[] | undefined;
  userApiScopes?: string[] | undefined;
  usagePolicyId?: string | undefined;
}

/** Status of an app space update operation */
export interface SpaceUpdateStatus {
  state?: SpaceUpdateState | undefined;
  message?: string | undefined;
}

export interface StartAppRequest {
  /** The name of the app. */
  name?: string | undefined;
}

export interface StopAppRequest {
  /** The name of the app. */
  name?: string | undefined;
}

/** A single telemetry export destination with its configuration and status. */
export interface TelemetryExportDestination {
  /** Destination type and configuration (writable). */
  destination?:
    | {
        $case: 'unityCatalog';
        /** Unity Catalog tables that receive the telemetry. */
        unityCatalog: UnityCatalog;
      }
    | undefined;
}

/** Unity Catalog Destinations for OTEL telemetry export. */
export interface UnityCatalog {
  /**
   * Three-level name of the Unity Catalog table that receives OpenTelemetry logs. The table is
   * created if it does not exist.
   */
  logsTable?: string | undefined;
  /**
   * Three-level name of the Unity Catalog table that receives OpenTelemetry metrics. The table is
   * created if it does not exist.
   */
  metricsTable?: string | undefined;
  /**
   * Three-level name of the Unity Catalog table that receives OpenTelemetry traces (spans). The
   * table is created if it does not exist.
   */
  tracesTable?: string | undefined;
}

/** Request message for UpdateAppDeploymentScanFinding. */
export interface UpdateAppDeploymentScanFindingRequest {
  /** The finding to update. `name` identifies the finding and `status` is the new triage status. */
  appDeploymentScanFinding?: AppDeploymentScanFinding | undefined;
  /** The fields to update. Must be exactly `status`, the only updatable field on a scan finding. */
  updateMask?: FieldMask<AppDeploymentScanFinding> | undefined;
}

export interface UpdateAppRequest {
  app?: App | undefined;
}

export interface UpdateAppThumbnailRequest {
  /** The name of the app. */
  name?: string | undefined;
  /** The app thumbnail to set. */
  appThumbnail?: AppThumbnail | undefined;
}

export interface UpdateCustomTemplateRequest {
  template?: CustomTemplate | undefined;
}

export interface UpdateSpaceRequest {
  space?: Space | undefined;
  /**
   * Comma-separated names of the `space` fields to update, such as `description` or `resources`.
   * A field named in the mask but absent from `space` is cleared. Sent as a query parameter, not in the `space` body.
   */
  updateMask?: FieldMask<Space> | undefined;
}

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

export const unmarshalAppSchema: z.ZodType<App> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    compute_status: z
      .lazy(() => unmarshalComputeStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    app_status: z
      .lazy(() => unmarshalApplicationStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    active_deployment: z
      .lazy(() => unmarshalAppDeploymentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    updater: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pending_deployment: z
      .lazy(() => unmarshalAppDeploymentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    resources: z
      .array(z.lazy(() => unmarshalAppResourceSchema))
      .nullish()
      .transform(v => v ?? undefined),
    service_principal_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    service_principal_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_source_code_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    default_git_source: z
      .lazy(() => unmarshalGitSourceSchema)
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
    service_principal_client_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    user_api_scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_user_api_scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    oauth2_app_integration_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    oauth2_app_client_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    compute_size: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    compute_min_instances: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    compute_max_instances: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    git_repository: z
      .lazy(() => unmarshalGitRepositorySchema)
      .nullish()
      .transform(v => v ?? undefined),
    telemetry_export_destinations: z
      .array(z.lazy(() => unmarshalTelemetryExportDestinationSchema))
      .nullish()
      .transform(v => v ?? undefined),
    thumbnail_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    space: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source_code_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    git_source: z
      .lazy(() => unmarshalGitSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    effective_resources: z
      .array(z.lazy(() => unmarshalAppResourceSchema))
      .nullish()
      .transform(v => v ?? undefined),
    forward_user_access_token: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    compute_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_compute_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.source_code_path, d.git_source].filter(v => v !== undefined).length <=
      1,
    {message: 'App.DeploymentSource: multiple oneof members set'}
  )
  .transform(d => ({
    name: d.name,
    description: d.description,
    computeStatus: d.compute_status,
    appStatus: d.app_status,
    url: d.url,
    activeDeployment: d.active_deployment,
    createTime: d.create_time,
    creator: d.creator,
    updateTime: d.update_time,
    updater: d.updater,
    pendingDeployment: d.pending_deployment,
    resources: d.resources,
    servicePrincipalId: d.service_principal_id,
    servicePrincipalName: d.service_principal_name,
    defaultSourceCodePath: d.default_source_code_path,
    defaultGitSource: d.default_git_source,
    budgetPolicyId: d.budget_policy_id,
    effectiveBudgetPolicyId: d.effective_budget_policy_id,
    servicePrincipalClientId: d.service_principal_client_id,
    userApiScopes: d.user_api_scopes,
    id: d.id,
    effectiveUserApiScopes: d.effective_user_api_scopes,
    oauth2AppIntegrationId: d.oauth2_app_integration_id,
    oauth2AppClientId: d.oauth2_app_client_id,
    computeSize: d.compute_size,
    usagePolicyId: d.usage_policy_id,
    effectiveUsagePolicyId: d.effective_usage_policy_id,
    computeMinInstances: d.compute_min_instances,
    computeMaxInstances: d.compute_max_instances,
    gitRepository: d.git_repository,
    telemetryExportDestinations: d.telemetry_export_destinations,
    thumbnailUrl: d.thumbnail_url,
    space: d.space,
    deploymentSource:
      d.source_code_path !== undefined
        ? {$case: 'sourceCodePath' as const, sourceCodePath: d.source_code_path}
        : d.git_source !== undefined
          ? {$case: 'gitSource' as const, gitSource: d.git_source}
          : undefined,
    effectiveResources: d.effective_resources,
    forwardUserAccessToken: d.forward_user_access_token,
    computeType: d.compute_type,
    effectiveComputeType: d.effective_compute_type,
  }));

export const unmarshalAppDeploymentSchema: z.ZodType<AppDeployment> = z
  .object({
    deployment_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source_code_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    git_source: z
      .lazy(() => unmarshalGitSourceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    deployment_artifacts: z
      .lazy(() => unmarshalAppDeploymentArtifactsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalAppDeploymentStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    command: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    env_vars: z
      .array(z.lazy(() => unmarshalEnvVarSchema))
      .nullish()
      .transform(v => v ?? undefined),
    health_check: z
      .lazy(() => unmarshalAppHealthCheckSchema)
      .nullish()
      .transform(v => v ?? undefined),
    scan_status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    scan_omitted_findings_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    scan_omitted_count_is_lower_bound: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    scan_suppressed_findings_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    scan_integrity_protected: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    scan_vulnerability_db_update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    deploymentId: d.deployment_id,
    sourceCodePath: d.source_code_path,
    gitSource: d.git_source,
    mode: d.mode,
    deploymentArtifacts: d.deployment_artifacts,
    status: d.status,
    createTime: d.create_time,
    creator: d.creator,
    updateTime: d.update_time,
    command: d.command,
    envVars: d.env_vars,
    healthCheck: d.health_check,
    scanStatus: d.scan_status,
    scanOmittedFindingsCount: d.scan_omitted_findings_count,
    scanOmittedCountIsLowerBound: d.scan_omitted_count_is_lower_bound,
    scanSuppressedFindingsCount: d.scan_suppressed_findings_count,
    scanIntegrityProtected: d.scan_integrity_protected,
    scanVulnerabilityDbUpdateTime: d.scan_vulnerability_db_update_time,
  }));

export const unmarshalAppDeploymentArtifactsSchema: z.ZodType<AppDeploymentArtifacts> =
  z
    .object({
      source_code_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sourceCodePath: d.source_code_path,
    }));

export const unmarshalAppDeploymentScanFindingSchema: z.ZodType<AppDeploymentScanFinding> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      finding_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      file_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      line: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      severity: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      scanner_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      suppressed_in_source: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      aliases: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      purl: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      installed_version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      fixed_version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      cvss_score: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      cvss_vector: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      category: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      status: d.status,
      findingId: d.finding_id,
      ruleId: d.rule_id,
      filePath: d.file_path,
      line: d.line,
      message: d.message,
      severity: d.severity,
      scannerType: d.scanner_type,
      suppressedInSource: d.suppressed_in_source,
      aliases: d.aliases,
      purl: d.purl,
      installedVersion: d.installed_version,
      fixedVersion: d.fixed_version,
      cvssScore: d.cvss_score,
      cvssVector: d.cvss_vector,
      category: d.category,
    }));

export const unmarshalAppDeploymentStatusSchema: z.ZodType<AppDeploymentStatus> =
  z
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

export const unmarshalAppHealthCheckSchema: z.ZodType<AppHealthCheck> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timeout: z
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
    path: d.path,
    timeout: d.timeout,
  }));

export const unmarshalAppManifestSchema: z.ZodType<AppManifest> = z
  .object({
    version: z
      .number()
      .int()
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
    resource_specs: z
      .array(z.lazy(() => unmarshalAppManifest_AppResourceSpecSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    version: d.version,
    name: d.name,
    description: d.description,
    resourceSpecs: d.resource_specs,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAppManifest_AppResourceExperimentSpecSchema: z.ZodType<AppManifest_AppResourceExperimentSpec> =
  z
    .object({
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permission: d.permission,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAppManifest_AppResourceJobSpecSchema: z.ZodType<AppManifest_AppResourceJobSpec> =
  z
    .object({
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permission: d.permission,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAppManifest_AppResourceSecretSpecSchema: z.ZodType<AppManifest_AppResourceSecretSpec> =
  z
    .object({
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permission: d.permission,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAppManifest_AppResourceServingEndpointSpecSchema: z.ZodType<AppManifest_AppResourceServingEndpointSpec> =
  z
    .object({
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permission: d.permission,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAppManifest_AppResourceSpecSchema: z.ZodType<AppManifest_AppResourceSpec> =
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
      secret_spec: z
        .lazy(() => unmarshalAppManifest_AppResourceSecretSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      sql_warehouse_spec: z
        .lazy(() => unmarshalAppManifest_AppResourceSqlWarehouseSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      serving_endpoint_spec: z
        .lazy(() => unmarshalAppManifest_AppResourceServingEndpointSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      job_spec: z
        .lazy(() => unmarshalAppManifest_AppResourceJobSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      uc_securable_spec: z
        .lazy(() => unmarshalAppManifest_AppResourceUcSecurableSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      experiment_spec: z
        .lazy(() => unmarshalAppManifest_AppResourceExperimentSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.secret_spec,
          d.sql_warehouse_spec,
          d.serving_endpoint_spec,
          d.job_spec,
          d.uc_securable_spec,
          d.experiment_spec,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'AppManifest_AppResourceSpec.Resource: multiple oneof members set',
      }
    )
    .transform(d => ({
      name: d.name,
      description: d.description,
      resource:
        d.secret_spec !== undefined
          ? {$case: 'secretSpec' as const, secretSpec: d.secret_spec}
          : d.sql_warehouse_spec !== undefined
            ? {
                $case: 'sqlWarehouseSpec' as const,
                sqlWarehouseSpec: d.sql_warehouse_spec,
              }
            : d.serving_endpoint_spec !== undefined
              ? {
                  $case: 'servingEndpointSpec' as const,
                  servingEndpointSpec: d.serving_endpoint_spec,
                }
              : d.job_spec !== undefined
                ? {$case: 'jobSpec' as const, jobSpec: d.job_spec}
                : d.uc_securable_spec !== undefined
                  ? {
                      $case: 'ucSecurableSpec' as const,
                      ucSecurableSpec: d.uc_securable_spec,
                    }
                  : d.experiment_spec !== undefined
                    ? {
                        $case: 'experimentSpec' as const,
                        experimentSpec: d.experiment_spec,
                      }
                    : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAppManifest_AppResourceSqlWarehouseSpecSchema: z.ZodType<AppManifest_AppResourceSqlWarehouseSpec> =
  z
    .object({
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permission: d.permission,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAppManifest_AppResourceUcSecurableSpecSchema: z.ZodType<AppManifest_AppResourceUcSecurableSpec> =
  z
    .object({
      securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      securableType: d.securable_type,
      permission: d.permission,
    }));

export const unmarshalAppResourceSchema: z.ZodType<AppResource> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    secret: z
      .lazy(() => unmarshalAppResourceSecretSchema)
      .nullish()
      .transform(v => v ?? undefined),
    sql_warehouse: z
      .lazy(() => unmarshalAppResourceSqlWarehouseSchema)
      .nullish()
      .transform(v => v ?? undefined),
    serving_endpoint: z
      .lazy(() => unmarshalAppResourceServingEndpointSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job: z
      .lazy(() => unmarshalAppResourceJobSchema)
      .nullish()
      .transform(v => v ?? undefined),
    uc_securable: z
      .lazy(() => unmarshalAppResourceUcSecurableSchema)
      .nullish()
      .transform(v => v ?? undefined),
    database: z
      .lazy(() => unmarshalAppResourceDatabaseSchema)
      .nullish()
      .transform(v => v ?? undefined),
    genie_space: z
      .lazy(() => unmarshalAppResourceGenieSpaceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    experiment: z
      .lazy(() => unmarshalAppResourceExperimentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    app: z
      .lazy(() => unmarshalAppResourceAppSchema)
      .nullish()
      .transform(v => v ?? undefined),
    postgres: z
      .lazy(() => unmarshalAppResourcePostgresSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.secret,
        d.sql_warehouse,
        d.serving_endpoint,
        d.job,
        d.uc_securable,
        d.database,
        d.genie_space,
        d.experiment,
        d.app,
        d.postgres,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'AppResource.Resource: multiple oneof members set'}
  )
  .transform(d => ({
    name: d.name,
    description: d.description,
    resource:
      d.secret !== undefined
        ? {$case: 'secret' as const, secret: d.secret}
        : d.sql_warehouse !== undefined
          ? {$case: 'sqlWarehouse' as const, sqlWarehouse: d.sql_warehouse}
          : d.serving_endpoint !== undefined
            ? {
                $case: 'servingEndpoint' as const,
                servingEndpoint: d.serving_endpoint,
              }
            : d.job !== undefined
              ? {$case: 'job' as const, job: d.job}
              : d.uc_securable !== undefined
                ? {$case: 'ucSecurable' as const, ucSecurable: d.uc_securable}
                : d.database !== undefined
                  ? {$case: 'database' as const, database: d.database}
                  : d.genie_space !== undefined
                    ? {$case: 'genieSpace' as const, genieSpace: d.genie_space}
                    : d.experiment !== undefined
                      ? {$case: 'experiment' as const, experiment: d.experiment}
                      : d.app !== undefined
                        ? {$case: 'app' as const, app: d.app}
                        : d.postgres !== undefined
                          ? {$case: 'postgres' as const, postgres: d.postgres}
                          : undefined,
  }));

export const unmarshalAppResourceAppSchema: z.ZodType<AppResourceApp> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    permission: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    permission: d.permission,
  }));

export const unmarshalAppResourceDatabaseSchema: z.ZodType<AppResourceDatabase> =
  z
    .object({
      instance_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      database_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instanceName: d.instance_name,
      databaseName: d.database_name,
      permission: d.permission,
    }));

export const unmarshalAppResourceExperimentSchema: z.ZodType<AppResourceExperiment> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentId: d.experiment_id,
      permission: d.permission,
    }));

export const unmarshalAppResourceGenieSpaceSchema: z.ZodType<AppResourceGenieSpace> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      space_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      spaceId: d.space_id,
      permission: d.permission,
    }));

export const unmarshalAppResourceJobSchema: z.ZodType<AppResourceJob> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    permission: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    permission: d.permission,
  }));

export const unmarshalAppResourcePostgresSchema: z.ZodType<AppResourcePostgres> =
  z
    .object({
      branch: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      database: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      branch: d.branch,
      database: d.database,
      permission: d.permission,
    }));

export const unmarshalAppResourceSecretSchema: z.ZodType<AppResourceSecret> = z
  .object({
    scope: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    permission: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    scope: d.scope,
    key: d.key,
    permission: d.permission,
  }));

export const unmarshalAppResourceServingEndpointSchema: z.ZodType<AppResourceServingEndpoint> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      permission: d.permission,
    }));

export const unmarshalAppResourceSqlWarehouseSchema: z.ZodType<AppResourceSqlWarehouse> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      permission: d.permission,
    }));

export const unmarshalAppResourceUcSecurableSchema: z.ZodType<AppResourceUcSecurable> =
  z
    .object({
      securable_full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      permission: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      securable_kind: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      securableFullName: d.securable_full_name,
      securableType: d.securable_type,
      permission: d.permission,
      securableKind: d.securable_kind,
    }));

export const unmarshalAppThumbnailSchema: z.ZodType<AppThumbnail> = z
  .object({
    thumbnail: z
      .string()
      .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    thumbnail: d.thumbnail,
  }));

export const unmarshalAppUpdateSchema: z.ZodType<AppUpdate> = z
  .object({
    status: z
      .lazy(() => unmarshalAppUpdate_UpdateStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    resources: z
      .array(z.lazy(() => unmarshalAppResourceSchema))
      .nullish()
      .transform(v => v ?? undefined),
    user_api_scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    compute_size: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    compute_min_instances: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    compute_max_instances: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    git_repository: z
      .lazy(() => unmarshalGitRepositorySchema)
      .nullish()
      .transform(v => v ?? undefined),
    telemetry_export_destinations: z
      .array(z.lazy(() => unmarshalTelemetryExportDestinationSchema))
      .nullish()
      .transform(v => v ?? undefined),
    forward_user_access_token: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    status: d.status,
    description: d.description,
    budgetPolicyId: d.budget_policy_id,
    resources: d.resources,
    userApiScopes: d.user_api_scopes,
    computeSize: d.compute_size,
    usagePolicyId: d.usage_policy_id,
    computeMinInstances: d.compute_min_instances,
    computeMaxInstances: d.compute_max_instances,
    gitRepository: d.git_repository,
    telemetryExportDestinations: d.telemetry_export_destinations,
    forwardUserAccessToken: d.forward_user_access_token,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAppUpdate_UpdateStatusSchema: z.ZodType<AppUpdate_UpdateStatus> =
  z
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

export const unmarshalApplicationStatusSchema: z.ZodType<ApplicationStatus> = z
  .object({
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    running_instances: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    state: d.state,
    message: d.message,
    runningInstances: d.running_instances,
  }));

export const unmarshalAsyncUpdateAppRequestSchema: z.ZodType<AsyncUpdateAppRequest> =
  z
    .object({
      app: z
        .lazy(() => unmarshalAppSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<App>(s, appFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
      app_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      app: d.app,
      updateMask: d.update_mask,
      appName: d.app_name,
    }));

export const unmarshalComputeStatusSchema: z.ZodType<ComputeStatus> = z
  .object({
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    active_instances: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    state: d.state,
    message: d.message,
    activeInstances: d.active_instances,
  }));

export const unmarshalCreateAppDeploymentRequestSchema: z.ZodType<CreateAppDeploymentRequest> =
  z
    .object({
      app_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      app_deployment: z
        .lazy(() => unmarshalAppDeploymentSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      appName: d.app_name,
      appDeployment: d.app_deployment,
    }));

export const unmarshalCreateAppRequestSchema: z.ZodType<CreateAppRequest> = z
  .object({
    app: z
      .lazy(() => unmarshalAppSchema)
      .nullish()
      .transform(v => v ?? undefined),
    no_compute: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    app: d.app,
    noCompute: d.no_compute,
  }));

export const unmarshalCreateCustomTemplateRequestSchema: z.ZodType<CreateCustomTemplateRequest> =
  z
    .object({
      template: z
        .lazy(() => unmarshalCustomTemplateSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      template: d.template,
    }));

export const unmarshalCreateSpaceRequestSchema: z.ZodType<CreateSpaceRequest> =
  z
    .object({
      space: z
        .lazy(() => unmarshalSpaceSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      space: d.space,
    }));

export const unmarshalCustomTemplateSchema: z.ZodType<CustomTemplate> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    git_repo: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    manifest: z
      .lazy(() => unmarshalAppManifestSchema)
      .nullish()
      .transform(v => v ?? undefined),
    git_provider: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    gitRepo: d.git_repo,
    path: d.path,
    manifest: d.manifest,
    gitProvider: d.git_provider,
    creator: d.creator,
  }));

export const unmarshalDeleteAppRequestSchema: z.ZodType<DeleteAppRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalDeleteAppThumbnailRequestSchema: z.ZodType<DeleteAppThumbnailRequest> =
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

export const unmarshalDeleteCustomTemplateRequestSchema: z.ZodType<DeleteCustomTemplateRequest> =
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

export const unmarshalDeleteSpaceRequestSchema: z.ZodType<DeleteSpaceRequest> =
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

export const unmarshalEnvVarSchema: z.ZodType<EnvVar> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value_from: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d => [d.value, d.value_from].filter(v => v !== undefined).length <= 1,
    {message: 'EnvVar.Source: multiple oneof members set'}
  )
  .transform(d => ({
    name: d.name,
    source:
      d.value !== undefined
        ? {$case: 'value' as const, value: d.value}
        : d.value_from !== undefined
          ? {$case: 'valueFrom' as const, valueFrom: d.value_from}
          : undefined,
  }));

export const unmarshalGetAppDeploymentRequestSchema: z.ZodType<GetAppDeploymentRequest> =
  z
    .object({
      app_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      deployment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      appName: d.app_name,
      deploymentId: d.deployment_id,
    }));

export const unmarshalGetAppDeploymentScanFindingRequestSchema: z.ZodType<GetAppDeploymentScanFindingRequest> =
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

export const unmarshalGetAppRequestSchema: z.ZodType<GetAppRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalGetAppUpdateRequestSchema: z.ZodType<GetAppUpdateRequest> =
  z
    .object({
      app_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      appName: d.app_name,
    }));

export const unmarshalGetCustomTemplateRequestSchema: z.ZodType<GetCustomTemplateRequest> =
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

export const unmarshalGetSpaceRequestSchema: z.ZodType<GetSpaceRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalGitRepositorySchema: z.ZodType<GitRepository> = z
  .object({
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    provider: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    auto_deploy: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    caller_credential_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    url: d.url,
    provider: d.provider,
    autoDeploy: d.auto_deploy,
    callerCredentialId: d.caller_credential_id,
  }));

export const unmarshalGitSourceSchema: z.ZodType<GitSource> = z
  .object({
    git_repository: z
      .lazy(() => unmarshalGitRepositorySchema)
      .nullish()
      .transform(v => v ?? undefined),
    branch: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    commit: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source_code_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    resolved_commit: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d => [d.branch, d.tag, d.commit].filter(v => v !== undefined).length <= 1,
    {message: 'GitSource.Reference: multiple oneof members set'}
  )
  .transform(d => ({
    gitRepository: d.git_repository,
    reference:
      d.branch !== undefined
        ? {$case: 'branch' as const, branch: d.branch}
        : d.tag !== undefined
          ? {$case: 'tag' as const, tag: d.tag}
          : d.commit !== undefined
            ? {$case: 'commit' as const, commit: d.commit}
            : undefined,
    sourceCodePath: d.source_code_path,
    resolvedCommit: d.resolved_commit,
  }));

export const unmarshalListAppDeploymentScanFindingsRequestSchema: z.ZodType<ListAppDeploymentScanFindingsRequest> =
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

export const unmarshalListAppDeploymentScanFindingsResponseSchema: z.ZodType<ListAppDeploymentScanFindingsResponse> =
  z
    .object({
      app_deployment_scan_findings: z
        .array(z.lazy(() => unmarshalAppDeploymentScanFindingSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      appDeploymentScanFindings: d.app_deployment_scan_findings,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListAppDeploymentsRequestSchema: z.ZodType<ListAppDeploymentsRequest> =
  z
    .object({
      app_name: z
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
      appName: d.app_name,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListAppDeploymentsResponseSchema: z.ZodType<ListAppDeploymentsResponse> =
  z
    .object({
      app_deployments: z
        .array(z.lazy(() => unmarshalAppDeploymentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      appDeployments: d.app_deployments,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListAppsRequestSchema: z.ZodType<ListAppsRequest> = z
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
    space: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    pageToken: d.page_token,
    pageSize: d.page_size,
    space: d.space,
  }));

export const unmarshalListAppsResponseSchema: z.ZodType<ListAppsResponse> = z
  .object({
    apps: z
      .array(z.lazy(() => unmarshalAppSchema))
      .nullish()
      .transform(v => v ?? undefined),
    next_page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    apps: d.apps,
    nextPageToken: d.next_page_token,
  }));

export const unmarshalListCustomTemplatesRequestSchema: z.ZodType<ListCustomTemplatesRequest> =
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

export const unmarshalListCustomTemplatesResponseSchema: z.ZodType<ListCustomTemplatesResponse> =
  z
    .object({
      templates: z
        .array(z.lazy(() => unmarshalCustomTemplateSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      templates: d.templates,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSpacesRequestSchema: z.ZodType<ListSpacesRequest> = z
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

export const unmarshalListSpacesResponseSchema: z.ZodType<ListSpacesResponse> =
  z
    .object({
      spaces: z
        .array(z.lazy(() => unmarshalSpaceSchema))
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

export const unmarshalRollbackAppDeploymentRequestSchema: z.ZodType<RollbackAppDeploymentRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      deployment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      deploymentId: d.deployment_id,
    }));

export const unmarshalSpaceSchema: z.ZodType<Space> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalSpaceStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    updater: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    resources: z
      .array(z.lazy(() => unmarshalAppResourceSchema))
      .nullish()
      .transform(v => v ?? undefined),
    user_api_scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    effective_user_api_scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    service_principal_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    service_principal_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    service_principal_client_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    assume_group_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    space_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    status: d.status,
    id: d.id,
    createTime: d.create_time,
    creator: d.creator,
    updateTime: d.update_time,
    updater: d.updater,
    resources: d.resources,
    userApiScopes: d.user_api_scopes,
    effectiveUserApiScopes: d.effective_user_api_scopes,
    servicePrincipalId: d.service_principal_id,
    servicePrincipalName: d.service_principal_name,
    servicePrincipalClientId: d.service_principal_client_id,
    usagePolicyId: d.usage_policy_id,
    effectiveUsagePolicyId: d.effective_usage_policy_id,
    assumeGroupId: d.assume_group_id,
    spaceType: d.space_type,
  }));

export const unmarshalSpaceStatusSchema: z.ZodType<SpaceStatus> = z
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

export const unmarshalSpaceUpdateSchema: z.ZodType<SpaceUpdate> = z
  .object({
    status: z
      .lazy(() => unmarshalSpaceUpdateStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    resources: z
      .array(z.lazy(() => unmarshalAppResourceSchema))
      .nullish()
      .transform(v => v ?? undefined),
    user_api_scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    status: d.status,
    description: d.description,
    resources: d.resources,
    userApiScopes: d.user_api_scopes,
    usagePolicyId: d.usage_policy_id,
  }));

export const unmarshalSpaceUpdateStatusSchema: z.ZodType<SpaceUpdateStatus> = z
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

export const unmarshalStartAppRequestSchema: z.ZodType<StartAppRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalStopAppRequestSchema: z.ZodType<StopAppRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalTelemetryExportDestinationSchema: z.ZodType<TelemetryExportDestination> =
  z
    .object({
      unity_catalog: z
        .lazy(() => unmarshalUnityCatalogSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      destination:
        d.unity_catalog !== undefined
          ? {$case: 'unityCatalog' as const, unityCatalog: d.unity_catalog}
          : undefined,
    }));

export const unmarshalUnityCatalogSchema: z.ZodType<UnityCatalog> = z
  .object({
    logs_table: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metrics_table: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    traces_table: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    logsTable: d.logs_table,
    metricsTable: d.metrics_table,
    tracesTable: d.traces_table,
  }));

export const unmarshalUpdateAppDeploymentScanFindingRequestSchema: z.ZodType<UpdateAppDeploymentScanFindingRequest> =
  z
    .object({
      app_deployment_scan_finding: z
        .lazy(() => unmarshalAppDeploymentScanFindingSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<AppDeploymentScanFinding>(
            s,
            appDeploymentScanFindingFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      appDeploymentScanFinding: d.app_deployment_scan_finding,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateAppRequestSchema: z.ZodType<UpdateAppRequest> = z
  .object({
    app: z
      .lazy(() => unmarshalAppSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    app: d.app,
  }));

export const unmarshalUpdateAppThumbnailRequestSchema: z.ZodType<UpdateAppThumbnailRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      app_thumbnail: z
        .lazy(() => unmarshalAppThumbnailSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      appThumbnail: d.app_thumbnail,
    }));

export const unmarshalUpdateCustomTemplateRequestSchema: z.ZodType<UpdateCustomTemplateRequest> =
  z
    .object({
      template: z
        .lazy(() => unmarshalCustomTemplateSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      template: d.template,
    }));

export const unmarshalUpdateSpaceRequestSchema: z.ZodType<UpdateSpaceRequest> =
  z
    .object({
      space: z
        .lazy(() => unmarshalSpaceSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Space>(s, spaceFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      space: d.space,
      updateMask: d.update_mask,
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

export const marshalAppSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    description: z.string().optional(),
    computeStatus: z.lazy(() => marshalComputeStatusSchema).optional(),
    appStatus: z.lazy(() => marshalApplicationStatusSchema).optional(),
    url: z.string().optional(),
    activeDeployment: z.lazy(() => marshalAppDeploymentSchema).optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    creator: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updater: z.string().optional(),
    pendingDeployment: z.lazy(() => marshalAppDeploymentSchema).optional(),
    resources: z.array(z.lazy(() => marshalAppResourceSchema)).optional(),
    servicePrincipalId: z.bigint().optional(),
    servicePrincipalName: z.string().optional(),
    defaultSourceCodePath: z.string().optional(),
    defaultGitSource: z.lazy(() => marshalGitSourceSchema).optional(),
    budgetPolicyId: z.string().optional(),
    effectiveBudgetPolicyId: z.string().optional(),
    servicePrincipalClientId: z.string().optional(),
    userApiScopes: z.array(z.string()).optional(),
    id: z.string().optional(),
    effectiveUserApiScopes: z.array(z.string()).optional(),
    oauth2AppIntegrationId: z.string().optional(),
    oauth2AppClientId: z.string().optional(),
    computeSize: z.string().optional(),
    usagePolicyId: z.string().optional(),
    effectiveUsagePolicyId: z.string().optional(),
    computeMinInstances: z.number().int().optional(),
    computeMaxInstances: z.number().int().optional(),
    gitRepository: z.lazy(() => marshalGitRepositorySchema).optional(),
    telemetryExportDestinations: z
      .array(z.lazy(() => marshalTelemetryExportDestinationSchema))
      .optional(),
    thumbnailUrl: z.string().optional(),
    space: z.string().optional(),
    deploymentSource: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('sourceCodePath'),
          sourceCodePath: z.string(),
        }),
        z.object({
          $case: z.literal('gitSource'),
          gitSource: z.lazy(() => marshalGitSourceSchema),
        }),
      ])
      .optional(),
    effectiveResources: z
      .array(z.lazy(() => marshalAppResourceSchema))
      .optional(),
    forwardUserAccessToken: z.boolean().optional(),
    computeType: z.string().optional(),
    effectiveComputeType: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    compute_status: d.computeStatus,
    app_status: d.appStatus,
    url: d.url,
    active_deployment: d.activeDeployment,
    create_time: d.createTime,
    creator: d.creator,
    update_time: d.updateTime,
    updater: d.updater,
    pending_deployment: d.pendingDeployment,
    resources: d.resources,
    service_principal_id: d.servicePrincipalId,
    service_principal_name: d.servicePrincipalName,
    default_source_code_path: d.defaultSourceCodePath,
    default_git_source: d.defaultGitSource,
    budget_policy_id: d.budgetPolicyId,
    effective_budget_policy_id: d.effectiveBudgetPolicyId,
    service_principal_client_id: d.servicePrincipalClientId,
    user_api_scopes: d.userApiScopes,
    id: d.id,
    effective_user_api_scopes: d.effectiveUserApiScopes,
    oauth2_app_integration_id: d.oauth2AppIntegrationId,
    oauth2_app_client_id: d.oauth2AppClientId,
    compute_size: d.computeSize,
    usage_policy_id: d.usagePolicyId,
    effective_usage_policy_id: d.effectiveUsagePolicyId,
    compute_min_instances: d.computeMinInstances,
    compute_max_instances: d.computeMaxInstances,
    git_repository: d.gitRepository,
    telemetry_export_destinations: d.telemetryExportDestinations,
    thumbnail_url: d.thumbnailUrl,
    space: d.space,
    ...(d.deploymentSource?.$case === 'sourceCodePath' && {
      source_code_path: d.deploymentSource.sourceCodePath,
    }),
    ...(d.deploymentSource?.$case === 'gitSource' && {
      git_source: d.deploymentSource.gitSource,
    }),
    effective_resources: d.effectiveResources,
    forward_user_access_token: d.forwardUserAccessToken,
    compute_type: d.computeType,
    effective_compute_type: d.effectiveComputeType,
  }));

export const marshalAppDeploymentSchema: z.ZodType = z
  .object({
    deploymentId: z.string().optional(),
    sourceCodePath: z.string().optional(),
    gitSource: z.lazy(() => marshalGitSourceSchema).optional(),
    mode: z.string().optional(),
    deploymentArtifacts: z
      .lazy(() => marshalAppDeploymentArtifactsSchema)
      .optional(),
    status: z.lazy(() => marshalAppDeploymentStatusSchema).optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    creator: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    command: z.array(z.string()).optional(),
    envVars: z.array(z.lazy(() => marshalEnvVarSchema)).optional(),
    healthCheck: z.lazy(() => marshalAppHealthCheckSchema).optional(),
    scanStatus: z.string().optional(),
    scanOmittedFindingsCount: z.number().int().optional(),
    scanOmittedCountIsLowerBound: z.boolean().optional(),
    scanSuppressedFindingsCount: z.number().int().optional(),
    scanIntegrityProtected: z.boolean().optional(),
    scanVulnerabilityDbUpdateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    deployment_id: d.deploymentId,
    source_code_path: d.sourceCodePath,
    git_source: d.gitSource,
    mode: d.mode,
    deployment_artifacts: d.deploymentArtifacts,
    status: d.status,
    create_time: d.createTime,
    creator: d.creator,
    update_time: d.updateTime,
    command: d.command,
    env_vars: d.envVars,
    health_check: d.healthCheck,
    scan_status: d.scanStatus,
    scan_omitted_findings_count: d.scanOmittedFindingsCount,
    scan_omitted_count_is_lower_bound: d.scanOmittedCountIsLowerBound,
    scan_suppressed_findings_count: d.scanSuppressedFindingsCount,
    scan_integrity_protected: d.scanIntegrityProtected,
    scan_vulnerability_db_update_time: d.scanVulnerabilityDbUpdateTime,
  }));

export const marshalAppDeploymentArtifactsSchema: z.ZodType = z
  .object({
    sourceCodePath: z.string().optional(),
  })
  .transform(d => ({
    source_code_path: d.sourceCodePath,
  }));

export const marshalAppDeploymentScanFindingSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    status: z.string().optional(),
    findingId: z.string().optional(),
    ruleId: z.string().optional(),
    filePath: z.string().optional(),
    line: z.number().int().optional(),
    message: z.string().optional(),
    severity: z.string().optional(),
    scannerType: z.string().optional(),
    suppressedInSource: z.boolean().optional(),
    aliases: z.array(z.string()).optional(),
    purl: z.string().optional(),
    installedVersion: z.string().optional(),
    fixedVersion: z.string().optional(),
    cvssScore: z.number().optional(),
    cvssVector: z.string().optional(),
    category: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    status: d.status,
    finding_id: d.findingId,
    rule_id: d.ruleId,
    file_path: d.filePath,
    line: d.line,
    message: d.message,
    severity: d.severity,
    scanner_type: d.scannerType,
    suppressed_in_source: d.suppressedInSource,
    aliases: d.aliases,
    purl: d.purl,
    installed_version: d.installedVersion,
    fixed_version: d.fixedVersion,
    cvss_score: d.cvssScore,
    cvss_vector: d.cvssVector,
    category: d.category,
  }));

export const marshalAppDeploymentStatusSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
    message: z.string().optional(),
  })
  .transform(d => ({
    state: d.state,
    message: d.message,
  }));

export const marshalAppHealthCheckSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    timeout: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
  })
  .transform(d => ({
    path: d.path,
    timeout: d.timeout,
  }));

export const marshalAppManifestSchema: z.ZodType = z
  .object({
    version: z.number().int().optional(),
    name: z.string().optional(),
    description: z.string().optional(),
    resourceSpecs: z
      .array(z.lazy(() => marshalAppManifest_AppResourceSpecSchema))
      .optional(),
  })
  .transform(d => ({
    version: d.version,
    name: d.name,
    description: d.description,
    resource_specs: d.resourceSpecs,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAppManifest_AppResourceExperimentSpecSchema: z.ZodType = z
  .object({
    permission: z.string().optional(),
  })
  .transform(d => ({
    permission: d.permission,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAppManifest_AppResourceJobSpecSchema: z.ZodType = z
  .object({
    permission: z.string().optional(),
  })
  .transform(d => ({
    permission: d.permission,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAppManifest_AppResourceSecretSpecSchema: z.ZodType = z
  .object({
    permission: z.string().optional(),
  })
  .transform(d => ({
    permission: d.permission,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAppManifest_AppResourceServingEndpointSpecSchema: z.ZodType =
  z
    .object({
      permission: z.string().optional(),
    })
    .transform(d => ({
      permission: d.permission,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAppManifest_AppResourceSpecSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    description: z.string().optional(),
    resource: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('secretSpec'),
          secretSpec: z.lazy(
            () => marshalAppManifest_AppResourceSecretSpecSchema
          ),
        }),
        z.object({
          $case: z.literal('sqlWarehouseSpec'),
          sqlWarehouseSpec: z.lazy(
            () => marshalAppManifest_AppResourceSqlWarehouseSpecSchema
          ),
        }),
        z.object({
          $case: z.literal('servingEndpointSpec'),
          servingEndpointSpec: z.lazy(
            () => marshalAppManifest_AppResourceServingEndpointSpecSchema
          ),
        }),
        z.object({
          $case: z.literal('jobSpec'),
          jobSpec: z.lazy(() => marshalAppManifest_AppResourceJobSpecSchema),
        }),
        z.object({
          $case: z.literal('ucSecurableSpec'),
          ucSecurableSpec: z.lazy(
            () => marshalAppManifest_AppResourceUcSecurableSpecSchema
          ),
        }),
        z.object({
          $case: z.literal('experimentSpec'),
          experimentSpec: z.lazy(
            () => marshalAppManifest_AppResourceExperimentSpecSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    ...(d.resource?.$case === 'secretSpec' && {
      secret_spec: d.resource.secretSpec,
    }),
    ...(d.resource?.$case === 'sqlWarehouseSpec' && {
      sql_warehouse_spec: d.resource.sqlWarehouseSpec,
    }),
    ...(d.resource?.$case === 'servingEndpointSpec' && {
      serving_endpoint_spec: d.resource.servingEndpointSpec,
    }),
    ...(d.resource?.$case === 'jobSpec' && {job_spec: d.resource.jobSpec}),
    ...(d.resource?.$case === 'ucSecurableSpec' && {
      uc_securable_spec: d.resource.ucSecurableSpec,
    }),
    ...(d.resource?.$case === 'experimentSpec' && {
      experiment_spec: d.resource.experimentSpec,
    }),
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAppManifest_AppResourceSqlWarehouseSpecSchema: z.ZodType = z
  .object({
    permission: z.string().optional(),
  })
  .transform(d => ({
    permission: d.permission,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAppManifest_AppResourceUcSecurableSpecSchema: z.ZodType = z
  .object({
    securableType: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    securable_type: d.securableType,
    permission: d.permission,
  }));

export const marshalAppResourceSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    description: z.string().optional(),
    resource: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('secret'),
          secret: z.lazy(() => marshalAppResourceSecretSchema),
        }),
        z.object({
          $case: z.literal('sqlWarehouse'),
          sqlWarehouse: z.lazy(() => marshalAppResourceSqlWarehouseSchema),
        }),
        z.object({
          $case: z.literal('servingEndpoint'),
          servingEndpoint: z.lazy(
            () => marshalAppResourceServingEndpointSchema
          ),
        }),
        z.object({
          $case: z.literal('job'),
          job: z.lazy(() => marshalAppResourceJobSchema),
        }),
        z.object({
          $case: z.literal('ucSecurable'),
          ucSecurable: z.lazy(() => marshalAppResourceUcSecurableSchema),
        }),
        z.object({
          $case: z.literal('database'),
          database: z.lazy(() => marshalAppResourceDatabaseSchema),
        }),
        z.object({
          $case: z.literal('genieSpace'),
          genieSpace: z.lazy(() => marshalAppResourceGenieSpaceSchema),
        }),
        z.object({
          $case: z.literal('experiment'),
          experiment: z.lazy(() => marshalAppResourceExperimentSchema),
        }),
        z.object({
          $case: z.literal('app'),
          app: z.lazy(() => marshalAppResourceAppSchema),
        }),
        z.object({
          $case: z.literal('postgres'),
          postgres: z.lazy(() => marshalAppResourcePostgresSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    ...(d.resource?.$case === 'secret' && {secret: d.resource.secret}),
    ...(d.resource?.$case === 'sqlWarehouse' && {
      sql_warehouse: d.resource.sqlWarehouse,
    }),
    ...(d.resource?.$case === 'servingEndpoint' && {
      serving_endpoint: d.resource.servingEndpoint,
    }),
    ...(d.resource?.$case === 'job' && {job: d.resource.job}),
    ...(d.resource?.$case === 'ucSecurable' && {
      uc_securable: d.resource.ucSecurable,
    }),
    ...(d.resource?.$case === 'database' && {database: d.resource.database}),
    ...(d.resource?.$case === 'genieSpace' && {
      genie_space: d.resource.genieSpace,
    }),
    ...(d.resource?.$case === 'experiment' && {
      experiment: d.resource.experiment,
    }),
    ...(d.resource?.$case === 'app' && {app: d.resource.app}),
    ...(d.resource?.$case === 'postgres' && {postgres: d.resource.postgres}),
  }));

export const marshalAppResourceAppSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    permission: d.permission,
  }));

export const marshalAppResourceDatabaseSchema: z.ZodType = z
  .object({
    instanceName: z.string().optional(),
    databaseName: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    instance_name: d.instanceName,
    database_name: d.databaseName,
    permission: d.permission,
  }));

export const marshalAppResourceExperimentSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
    permission: d.permission,
  }));

export const marshalAppResourceGenieSpaceSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    spaceId: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    space_id: d.spaceId,
    permission: d.permission,
  }));

export const marshalAppResourceJobSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    permission: d.permission,
  }));

export const marshalAppResourcePostgresSchema: z.ZodType = z
  .object({
    branch: z.string().optional(),
    database: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    branch: d.branch,
    database: d.database,
    permission: d.permission,
  }));

export const marshalAppResourceSecretSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
    key: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    scope: d.scope,
    key: d.key,
    permission: d.permission,
  }));

export const marshalAppResourceServingEndpointSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    permission: d.permission,
  }));

export const marshalAppResourceSqlWarehouseSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    permission: d.permission,
  }));

export const marshalAppResourceUcSecurableSchema: z.ZodType = z
  .object({
    securableFullName: z.string().optional(),
    securableType: z.string().optional(),
    permission: z.string().optional(),
    securableKind: z.string().optional(),
  })
  .transform(d => ({
    securable_full_name: d.securableFullName,
    securable_type: d.securableType,
    permission: d.permission,
    securable_kind: d.securableKind,
  }));

export const marshalAppThumbnailSchema: z.ZodType = z
  .object({
    thumbnail: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    thumbnail: d.thumbnail,
  }));

export const marshalAppUpdateSchema: z.ZodType = z
  .object({
    status: z.lazy(() => marshalAppUpdate_UpdateStatusSchema).optional(),
    description: z.string().optional(),
    budgetPolicyId: z.string().optional(),
    resources: z.array(z.lazy(() => marshalAppResourceSchema)).optional(),
    userApiScopes: z.array(z.string()).optional(),
    computeSize: z.string().optional(),
    usagePolicyId: z.string().optional(),
    computeMinInstances: z.number().int().optional(),
    computeMaxInstances: z.number().int().optional(),
    gitRepository: z.lazy(() => marshalGitRepositorySchema).optional(),
    telemetryExportDestinations: z
      .array(z.lazy(() => marshalTelemetryExportDestinationSchema))
      .optional(),
    forwardUserAccessToken: z.boolean().optional(),
  })
  .transform(d => ({
    status: d.status,
    description: d.description,
    budget_policy_id: d.budgetPolicyId,
    resources: d.resources,
    user_api_scopes: d.userApiScopes,
    compute_size: d.computeSize,
    usage_policy_id: d.usagePolicyId,
    compute_min_instances: d.computeMinInstances,
    compute_max_instances: d.computeMaxInstances,
    git_repository: d.gitRepository,
    telemetry_export_destinations: d.telemetryExportDestinations,
    forward_user_access_token: d.forwardUserAccessToken,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAppUpdate_UpdateStatusSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
    message: z.string().optional(),
  })
  .transform(d => ({
    state: d.state,
    message: d.message,
  }));

export const marshalApplicationStatusSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
    message: z.string().optional(),
    runningInstances: z.number().int().optional(),
  })
  .transform(d => ({
    state: d.state,
    message: d.message,
    running_instances: d.runningInstances,
  }));

export const marshalAsyncUpdateAppRequestSchema: z.ZodType = z
  .object({
    app: z.lazy(() => marshalAppSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    appName: z.string().optional(),
  })
  .transform(d => ({
    app: d.app,
    update_mask: d.updateMask,
    app_name: d.appName,
  }));

export const marshalComputeStatusSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
    message: z.string().optional(),
    activeInstances: z.number().int().optional(),
  })
  .transform(d => ({
    state: d.state,
    message: d.message,
    active_instances: d.activeInstances,
  }));

export const marshalCreateAppDeploymentRequestSchema: z.ZodType = z
  .object({
    appName: z.string().optional(),
    appDeployment: z.lazy(() => marshalAppDeploymentSchema).optional(),
  })
  .transform(d => ({
    app_name: d.appName,
    app_deployment: d.appDeployment,
  }));

export const marshalCreateAppRequestSchema: z.ZodType = z
  .object({
    app: z.lazy(() => marshalAppSchema).optional(),
    noCompute: z.boolean().optional(),
  })
  .transform(d => ({
    app: d.app,
    no_compute: d.noCompute,
  }));

export const marshalCreateCustomTemplateRequestSchema: z.ZodType = z
  .object({
    template: z.lazy(() => marshalCustomTemplateSchema).optional(),
  })
  .transform(d => ({
    template: d.template,
  }));

export const marshalCreateSpaceRequestSchema: z.ZodType = z
  .object({
    space: z.lazy(() => marshalSpaceSchema).optional(),
  })
  .transform(d => ({
    space: d.space,
  }));

export const marshalCustomTemplateSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    description: z.string().optional(),
    gitRepo: z.string().optional(),
    path: z.string().optional(),
    manifest: z.lazy(() => marshalAppManifestSchema).optional(),
    gitProvider: z.string().optional(),
    creator: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    git_repo: d.gitRepo,
    path: d.path,
    manifest: d.manifest,
    git_provider: d.gitProvider,
    creator: d.creator,
  }));

export const marshalDeleteAppRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteAppThumbnailRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteCustomTemplateRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteSpaceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalEnvVarSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    source: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('value'), value: z.string()}),
        z.object({$case: z.literal('valueFrom'), valueFrom: z.string()}),
      ])
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    ...(d.source?.$case === 'value' && {value: d.source.value}),
    ...(d.source?.$case === 'valueFrom' && {value_from: d.source.valueFrom}),
  }));

export const marshalGetAppDeploymentRequestSchema: z.ZodType = z
  .object({
    appName: z.string().optional(),
    deploymentId: z.string().optional(),
  })
  .transform(d => ({
    app_name: d.appName,
    deployment_id: d.deploymentId,
  }));

export const marshalGetAppDeploymentScanFindingRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetAppRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetAppUpdateRequestSchema: z.ZodType = z
  .object({
    appName: z.string().optional(),
  })
  .transform(d => ({
    app_name: d.appName,
  }));

export const marshalGetCustomTemplateRequestSchema: z.ZodType = z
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

export const marshalGetSpaceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGitRepositorySchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    provider: z.string().optional(),
    autoDeploy: z.boolean().optional(),
    callerCredentialId: z.bigint().optional(),
  })
  .transform(d => ({
    url: d.url,
    provider: d.provider,
    auto_deploy: d.autoDeploy,
    caller_credential_id: d.callerCredentialId,
  }));

export const marshalGitSourceSchema: z.ZodType = z
  .object({
    gitRepository: z.lazy(() => marshalGitRepositorySchema).optional(),
    reference: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('branch'), branch: z.string()}),
        z.object({$case: z.literal('tag'), tag: z.string()}),
        z.object({$case: z.literal('commit'), commit: z.string()}),
      ])
      .optional(),
    sourceCodePath: z.string().optional(),
    resolvedCommit: z.string().optional(),
  })
  .transform(d => ({
    git_repository: d.gitRepository,
    ...(d.reference?.$case === 'branch' && {branch: d.reference.branch}),
    ...(d.reference?.$case === 'tag' && {tag: d.reference.tag}),
    ...(d.reference?.$case === 'commit' && {commit: d.reference.commit}),
    source_code_path: d.sourceCodePath,
    resolved_commit: d.resolvedCommit,
  }));

export const marshalListAppDeploymentScanFindingsRequestSchema: z.ZodType = z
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

export const marshalListAppDeploymentScanFindingsResponseSchema: z.ZodType = z
  .object({
    appDeploymentScanFindings: z
      .array(z.lazy(() => marshalAppDeploymentScanFindingSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    app_deployment_scan_findings: d.appDeploymentScanFindings,
    next_page_token: d.nextPageToken,
  }));

export const marshalListAppDeploymentsRequestSchema: z.ZodType = z
  .object({
    appName: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    app_name: d.appName,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListAppDeploymentsResponseSchema: z.ZodType = z
  .object({
    appDeployments: z
      .array(z.lazy(() => marshalAppDeploymentSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    app_deployments: d.appDeployments,
    next_page_token: d.nextPageToken,
  }));

export const marshalListAppsRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
    space: z.string().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
    space: d.space,
  }));

export const marshalListAppsResponseSchema: z.ZodType = z
  .object({
    apps: z.array(z.lazy(() => marshalAppSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    apps: d.apps,
    next_page_token: d.nextPageToken,
  }));

export const marshalListCustomTemplatesRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListCustomTemplatesResponseSchema: z.ZodType = z
  .object({
    templates: z.array(z.lazy(() => marshalCustomTemplateSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    templates: d.templates,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSpacesRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListSpacesResponseSchema: z.ZodType = z
  .object({
    spaces: z.array(z.lazy(() => marshalSpaceSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    spaces: d.spaces,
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

export const marshalRollbackAppDeploymentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    deploymentId: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    deployment_id: d.deploymentId,
  }));

export const marshalSpaceSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    description: z.string().optional(),
    status: z.lazy(() => marshalSpaceStatusSchema).optional(),
    id: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    creator: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updater: z.string().optional(),
    resources: z.array(z.lazy(() => marshalAppResourceSchema)).optional(),
    userApiScopes: z.array(z.string()).optional(),
    effectiveUserApiScopes: z.array(z.string()).optional(),
    servicePrincipalId: z.bigint().optional(),
    servicePrincipalName: z.string().optional(),
    servicePrincipalClientId: z.string().optional(),
    usagePolicyId: z.string().optional(),
    effectiveUsagePolicyId: z.string().optional(),
    assumeGroupId: z.string().optional(),
    spaceType: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    status: d.status,
    id: d.id,
    create_time: d.createTime,
    creator: d.creator,
    update_time: d.updateTime,
    updater: d.updater,
    resources: d.resources,
    user_api_scopes: d.userApiScopes,
    effective_user_api_scopes: d.effectiveUserApiScopes,
    service_principal_id: d.servicePrincipalId,
    service_principal_name: d.servicePrincipalName,
    service_principal_client_id: d.servicePrincipalClientId,
    usage_policy_id: d.usagePolicyId,
    effective_usage_policy_id: d.effectiveUsagePolicyId,
    assume_group_id: d.assumeGroupId,
    space_type: d.spaceType,
  }));

export const marshalSpaceStatusSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
    message: z.string().optional(),
  })
  .transform(d => ({
    state: d.state,
    message: d.message,
  }));

export const marshalSpaceUpdateSchema: z.ZodType = z
  .object({
    status: z.lazy(() => marshalSpaceUpdateStatusSchema).optional(),
    description: z.string().optional(),
    resources: z.array(z.lazy(() => marshalAppResourceSchema)).optional(),
    userApiScopes: z.array(z.string()).optional(),
    usagePolicyId: z.string().optional(),
  })
  .transform(d => ({
    status: d.status,
    description: d.description,
    resources: d.resources,
    user_api_scopes: d.userApiScopes,
    usage_policy_id: d.usagePolicyId,
  }));

export const marshalSpaceUpdateStatusSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
    message: z.string().optional(),
  })
  .transform(d => ({
    state: d.state,
    message: d.message,
  }));

export const marshalStartAppRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalStopAppRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalTelemetryExportDestinationSchema: z.ZodType = z
  .object({
    destination: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('unityCatalog'),
          unityCatalog: z.lazy(() => marshalUnityCatalogSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.destination?.$case === 'unityCatalog' && {
      unity_catalog: d.destination.unityCatalog,
    }),
  }));

export const marshalUnityCatalogSchema: z.ZodType = z
  .object({
    logsTable: z.string().optional(),
    metricsTable: z.string().optional(),
    tracesTable: z.string().optional(),
  })
  .transform(d => ({
    logs_table: d.logsTable,
    metrics_table: d.metricsTable,
    traces_table: d.tracesTable,
  }));

export const marshalUpdateAppDeploymentScanFindingRequestSchema: z.ZodType = z
  .object({
    appDeploymentScanFinding: z
      .lazy(() => marshalAppDeploymentScanFindingSchema)
      .optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    app_deployment_scan_finding: d.appDeploymentScanFinding,
    update_mask: d.updateMask,
  }));

export const marshalUpdateAppRequestSchema: z.ZodType = z
  .object({
    app: z.lazy(() => marshalAppSchema).optional(),
  })
  .transform(d => ({
    app: d.app,
  }));

export const marshalUpdateAppThumbnailRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    appThumbnail: z.lazy(() => marshalAppThumbnailSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    app_thumbnail: d.appThumbnail,
  }));

export const marshalUpdateCustomTemplateRequestSchema: z.ZodType = z
  .object({
    template: z.lazy(() => marshalCustomTemplateSchema).optional(),
  })
  .transform(d => ({
    template: d.template,
  }));

export const marshalUpdateSpaceRequestSchema: z.ZodType = z
  .object({
    space: z.lazy(() => marshalSpaceSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    space: d.space,
    update_mask: d.updateMask,
  }));

const appFieldMaskSchema: FieldMaskSchema = {
  activeDeployment: {
    wire: 'active_deployment',
    children: () => appDeploymentFieldMaskSchema,
  },
  appStatus: {
    wire: 'app_status',
    children: () => applicationStatusFieldMaskSchema,
  },
  budgetPolicyId: {wire: 'budget_policy_id'},
  computeMaxInstances: {wire: 'compute_max_instances'},
  computeMinInstances: {wire: 'compute_min_instances'},
  computeSize: {wire: 'compute_size'},
  computeStatus: {
    wire: 'compute_status',
    children: () => computeStatusFieldMaskSchema,
  },
  computeType: {wire: 'compute_type'},
  createTime: {wire: 'create_time'},
  creator: {wire: 'creator'},
  defaultGitSource: {
    wire: 'default_git_source',
    children: () => gitSourceFieldMaskSchema,
  },
  defaultSourceCodePath: {wire: 'default_source_code_path'},
  description: {wire: 'description'},
  effectiveBudgetPolicyId: {wire: 'effective_budget_policy_id'},
  effectiveComputeType: {wire: 'effective_compute_type'},
  effectiveResources: {wire: 'effective_resources'},
  effectiveUsagePolicyId: {wire: 'effective_usage_policy_id'},
  effectiveUserApiScopes: {wire: 'effective_user_api_scopes'},
  forwardUserAccessToken: {wire: 'forward_user_access_token'},
  gitRepository: {
    wire: 'git_repository',
    children: () => gitRepositoryFieldMaskSchema,
  },
  gitSource: {wire: 'git_source', children: () => gitSourceFieldMaskSchema},
  id: {wire: 'id'},
  name: {wire: 'name'},
  oauth2AppClientId: {wire: 'oauth2_app_client_id'},
  oauth2AppIntegrationId: {wire: 'oauth2_app_integration_id'},
  pendingDeployment: {
    wire: 'pending_deployment',
    children: () => appDeploymentFieldMaskSchema,
  },
  resources: {wire: 'resources'},
  servicePrincipalClientId: {wire: 'service_principal_client_id'},
  servicePrincipalId: {wire: 'service_principal_id'},
  servicePrincipalName: {wire: 'service_principal_name'},
  sourceCodePath: {wire: 'source_code_path'},
  space: {wire: 'space'},
  telemetryExportDestinations: {wire: 'telemetry_export_destinations'},
  thumbnailUrl: {wire: 'thumbnail_url'},
  updateTime: {wire: 'update_time'},
  updater: {wire: 'updater'},
  url: {wire: 'url'},
  usagePolicyId: {wire: 'usage_policy_id'},
  userApiScopes: {wire: 'user_api_scopes'},
};

export function appFieldMask(...paths: string[]): FieldMask<App> {
  return FieldMask.build<App>(paths, appFieldMaskSchema);
}

const appDeploymentFieldMaskSchema: FieldMaskSchema = {
  command: {wire: 'command'},
  createTime: {wire: 'create_time'},
  creator: {wire: 'creator'},
  deploymentArtifacts: {
    wire: 'deployment_artifacts',
    children: () => appDeploymentArtifactsFieldMaskSchema,
  },
  deploymentId: {wire: 'deployment_id'},
  envVars: {wire: 'env_vars'},
  gitSource: {wire: 'git_source', children: () => gitSourceFieldMaskSchema},
  healthCheck: {
    wire: 'health_check',
    children: () => appHealthCheckFieldMaskSchema,
  },
  mode: {wire: 'mode'},
  scanIntegrityProtected: {wire: 'scan_integrity_protected'},
  scanOmittedCountIsLowerBound: {wire: 'scan_omitted_count_is_lower_bound'},
  scanOmittedFindingsCount: {wire: 'scan_omitted_findings_count'},
  scanStatus: {wire: 'scan_status'},
  scanSuppressedFindingsCount: {wire: 'scan_suppressed_findings_count'},
  scanVulnerabilityDbUpdateTime: {wire: 'scan_vulnerability_db_update_time'},
  sourceCodePath: {wire: 'source_code_path'},
  status: {wire: 'status', children: () => appDeploymentStatusFieldMaskSchema},
  updateTime: {wire: 'update_time'},
};

const appDeploymentArtifactsFieldMaskSchema: FieldMaskSchema = {
  sourceCodePath: {wire: 'source_code_path'},
};

const appDeploymentScanFindingFieldMaskSchema: FieldMaskSchema = {
  aliases: {wire: 'aliases'},
  category: {wire: 'category'},
  cvssScore: {wire: 'cvss_score'},
  cvssVector: {wire: 'cvss_vector'},
  filePath: {wire: 'file_path'},
  findingId: {wire: 'finding_id'},
  fixedVersion: {wire: 'fixed_version'},
  installedVersion: {wire: 'installed_version'},
  line: {wire: 'line'},
  message: {wire: 'message'},
  name: {wire: 'name'},
  purl: {wire: 'purl'},
  ruleId: {wire: 'rule_id'},
  scannerType: {wire: 'scanner_type'},
  severity: {wire: 'severity'},
  status: {wire: 'status'},
  suppressedInSource: {wire: 'suppressed_in_source'},
};

export function appDeploymentScanFindingFieldMask(
  ...paths: string[]
): FieldMask<AppDeploymentScanFinding> {
  return FieldMask.build<AppDeploymentScanFinding>(
    paths,
    appDeploymentScanFindingFieldMaskSchema
  );
}

const appDeploymentStatusFieldMaskSchema: FieldMaskSchema = {
  message: {wire: 'message'},
  state: {wire: 'state'},
};

const appHealthCheckFieldMaskSchema: FieldMaskSchema = {
  path: {wire: 'path'},
  timeout: {wire: 'timeout'},
};

const applicationStatusFieldMaskSchema: FieldMaskSchema = {
  message: {wire: 'message'},
  runningInstances: {wire: 'running_instances'},
  state: {wire: 'state'},
};

const computeStatusFieldMaskSchema: FieldMaskSchema = {
  activeInstances: {wire: 'active_instances'},
  message: {wire: 'message'},
  state: {wire: 'state'},
};

const gitRepositoryFieldMaskSchema: FieldMaskSchema = {
  autoDeploy: {wire: 'auto_deploy'},
  callerCredentialId: {wire: 'caller_credential_id'},
  provider: {wire: 'provider'},
  url: {wire: 'url'},
};

const gitSourceFieldMaskSchema: FieldMaskSchema = {
  branch: {wire: 'branch'},
  commit: {wire: 'commit'},
  gitRepository: {
    wire: 'git_repository',
    children: () => gitRepositoryFieldMaskSchema,
  },
  resolvedCommit: {wire: 'resolved_commit'},
  sourceCodePath: {wire: 'source_code_path'},
  tag: {wire: 'tag'},
};

const spaceFieldMaskSchema: FieldMaskSchema = {
  assumeGroupId: {wire: 'assume_group_id'},
  createTime: {wire: 'create_time'},
  creator: {wire: 'creator'},
  description: {wire: 'description'},
  effectiveUsagePolicyId: {wire: 'effective_usage_policy_id'},
  effectiveUserApiScopes: {wire: 'effective_user_api_scopes'},
  id: {wire: 'id'},
  name: {wire: 'name'},
  resources: {wire: 'resources'},
  servicePrincipalClientId: {wire: 'service_principal_client_id'},
  servicePrincipalId: {wire: 'service_principal_id'},
  servicePrincipalName: {wire: 'service_principal_name'},
  spaceType: {wire: 'space_type'},
  status: {wire: 'status', children: () => spaceStatusFieldMaskSchema},
  updateTime: {wire: 'update_time'},
  updater: {wire: 'updater'},
  usagePolicyId: {wire: 'usage_policy_id'},
  userApiScopes: {wire: 'user_api_scopes'},
};

export function spaceFieldMask(...paths: string[]): FieldMask<Space> {
  return FieldMask.build<Space>(paths, spaceFieldMaskSchema);
}

const spaceStatusFieldMaskSchema: FieldMaskSchema = {
  message: {wire: 'message'},
  state: {wire: 'state'},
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

/** Converts App messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const App = {
  /** Returns the JSON of the message. */
  toJson: (message: App): string =>
    jsonBigint.stringify(marshalAppSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): App => unmarshalAppSchema.parse(parseJson(json)),
};

/** Converts AppDeployment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppDeployment = {
  /** Returns the JSON of the message. */
  toJson: (message: AppDeployment): string =>
    jsonBigint.stringify(marshalAppDeploymentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppDeployment =>
    unmarshalAppDeploymentSchema.parse(parseJson(json)),
};

/** Converts AppDeploymentArtifacts messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppDeploymentArtifacts = {
  /** Returns the JSON of the message. */
  toJson: (message: AppDeploymentArtifacts): string =>
    jsonBigint.stringify(marshalAppDeploymentArtifactsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppDeploymentArtifacts =>
    unmarshalAppDeploymentArtifactsSchema.parse(parseJson(json)),
};

/** Converts AppDeploymentScanFinding messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppDeploymentScanFinding = {
  /** Returns the JSON of the message. */
  toJson: (message: AppDeploymentScanFinding): string =>
    jsonBigint.stringify(marshalAppDeploymentScanFindingSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppDeploymentScanFinding =>
    unmarshalAppDeploymentScanFindingSchema.parse(parseJson(json)),
};

/** Converts AppDeploymentStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppDeploymentStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: AppDeploymentStatus): string =>
    jsonBigint.stringify(marshalAppDeploymentStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppDeploymentStatus =>
    unmarshalAppDeploymentStatusSchema.parse(parseJson(json)),
};

/** Converts AppHealthCheck messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppHealthCheck = {
  /** Returns the JSON of the message. */
  toJson: (message: AppHealthCheck): string =>
    jsonBigint.stringify(marshalAppHealthCheckSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppHealthCheck =>
    unmarshalAppHealthCheckSchema.parse(parseJson(json)),
};

/** Converts AppManifest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppManifest = {
  /** Returns the JSON of the message. */
  toJson: (message: AppManifest): string =>
    jsonBigint.stringify(marshalAppManifestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppManifest =>
    unmarshalAppManifestSchema.parse(parseJson(json)),
};

/** Converts AppManifest_AppResourceExperimentSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppManifest_AppResourceExperimentSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: AppManifest_AppResourceExperimentSpec): string =>
    jsonBigint.stringify(
      marshalAppManifest_AppResourceExperimentSpecSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppManifest_AppResourceExperimentSpec =>
    unmarshalAppManifest_AppResourceExperimentSpecSchema.parse(parseJson(json)),
};

/** Converts AppManifest_AppResourceJobSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppManifest_AppResourceJobSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: AppManifest_AppResourceJobSpec): string =>
    jsonBigint.stringify(
      marshalAppManifest_AppResourceJobSpecSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppManifest_AppResourceJobSpec =>
    unmarshalAppManifest_AppResourceJobSpecSchema.parse(parseJson(json)),
};

/** Converts AppManifest_AppResourceSecretSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppManifest_AppResourceSecretSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: AppManifest_AppResourceSecretSpec): string =>
    jsonBigint.stringify(
      marshalAppManifest_AppResourceSecretSpecSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppManifest_AppResourceSecretSpec =>
    unmarshalAppManifest_AppResourceSecretSpecSchema.parse(parseJson(json)),
};

/** Converts AppManifest_AppResourceServingEndpointSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppManifest_AppResourceServingEndpointSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: AppManifest_AppResourceServingEndpointSpec): string =>
    jsonBigint.stringify(
      marshalAppManifest_AppResourceServingEndpointSpecSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppManifest_AppResourceServingEndpointSpec =>
    unmarshalAppManifest_AppResourceServingEndpointSpecSchema.parse(
      parseJson(json)
    ),
};

/** Converts AppManifest_AppResourceSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppManifest_AppResourceSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: AppManifest_AppResourceSpec): string =>
    jsonBigint.stringify(
      marshalAppManifest_AppResourceSpecSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppManifest_AppResourceSpec =>
    unmarshalAppManifest_AppResourceSpecSchema.parse(parseJson(json)),
};

/** Converts AppManifest_AppResourceSqlWarehouseSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppManifest_AppResourceSqlWarehouseSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: AppManifest_AppResourceSqlWarehouseSpec): string =>
    jsonBigint.stringify(
      marshalAppManifest_AppResourceSqlWarehouseSpecSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppManifest_AppResourceSqlWarehouseSpec =>
    unmarshalAppManifest_AppResourceSqlWarehouseSpecSchema.parse(
      parseJson(json)
    ),
};

/** Converts AppManifest_AppResourceUcSecurableSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppManifest_AppResourceUcSecurableSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: AppManifest_AppResourceUcSecurableSpec): string =>
    jsonBigint.stringify(
      marshalAppManifest_AppResourceUcSecurableSpecSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppManifest_AppResourceUcSecurableSpec =>
    unmarshalAppManifest_AppResourceUcSecurableSpecSchema.parse(
      parseJson(json)
    ),
};

/** Converts AppResource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppResource = {
  /** Returns the JSON of the message. */
  toJson: (message: AppResource): string =>
    jsonBigint.stringify(marshalAppResourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppResource =>
    unmarshalAppResourceSchema.parse(parseJson(json)),
};

/** Converts AppResourceApp messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppResourceApp = {
  /** Returns the JSON of the message. */
  toJson: (message: AppResourceApp): string =>
    jsonBigint.stringify(marshalAppResourceAppSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppResourceApp =>
    unmarshalAppResourceAppSchema.parse(parseJson(json)),
};

/** Converts AppResourceDatabase messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppResourceDatabase = {
  /** Returns the JSON of the message. */
  toJson: (message: AppResourceDatabase): string =>
    jsonBigint.stringify(marshalAppResourceDatabaseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppResourceDatabase =>
    unmarshalAppResourceDatabaseSchema.parse(parseJson(json)),
};

/** Converts AppResourceExperiment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppResourceExperiment = {
  /** Returns the JSON of the message. */
  toJson: (message: AppResourceExperiment): string =>
    jsonBigint.stringify(marshalAppResourceExperimentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppResourceExperiment =>
    unmarshalAppResourceExperimentSchema.parse(parseJson(json)),
};

/** Converts AppResourceGenieSpace messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppResourceGenieSpace = {
  /** Returns the JSON of the message. */
  toJson: (message: AppResourceGenieSpace): string =>
    jsonBigint.stringify(marshalAppResourceGenieSpaceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppResourceGenieSpace =>
    unmarshalAppResourceGenieSpaceSchema.parse(parseJson(json)),
};

/** Converts AppResourceJob messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppResourceJob = {
  /** Returns the JSON of the message. */
  toJson: (message: AppResourceJob): string =>
    jsonBigint.stringify(marshalAppResourceJobSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppResourceJob =>
    unmarshalAppResourceJobSchema.parse(parseJson(json)),
};

/** Converts AppResourcePostgres messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppResourcePostgres = {
  /** Returns the JSON of the message. */
  toJson: (message: AppResourcePostgres): string =>
    jsonBigint.stringify(marshalAppResourcePostgresSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppResourcePostgres =>
    unmarshalAppResourcePostgresSchema.parse(parseJson(json)),
};

/** Converts AppResourceSecret messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppResourceSecret = {
  /** Returns the JSON of the message. */
  toJson: (message: AppResourceSecret): string =>
    jsonBigint.stringify(marshalAppResourceSecretSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppResourceSecret =>
    unmarshalAppResourceSecretSchema.parse(parseJson(json)),
};

/** Converts AppResourceServingEndpoint messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppResourceServingEndpoint = {
  /** Returns the JSON of the message. */
  toJson: (message: AppResourceServingEndpoint): string =>
    jsonBigint.stringify(
      marshalAppResourceServingEndpointSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppResourceServingEndpoint =>
    unmarshalAppResourceServingEndpointSchema.parse(parseJson(json)),
};

/** Converts AppResourceSqlWarehouse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppResourceSqlWarehouse = {
  /** Returns the JSON of the message. */
  toJson: (message: AppResourceSqlWarehouse): string =>
    jsonBigint.stringify(marshalAppResourceSqlWarehouseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppResourceSqlWarehouse =>
    unmarshalAppResourceSqlWarehouseSchema.parse(parseJson(json)),
};

/** Converts AppResourceUcSecurable messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppResourceUcSecurable = {
  /** Returns the JSON of the message. */
  toJson: (message: AppResourceUcSecurable): string =>
    jsonBigint.stringify(marshalAppResourceUcSecurableSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppResourceUcSecurable =>
    unmarshalAppResourceUcSecurableSchema.parse(parseJson(json)),
};

/** Converts AppThumbnail messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppThumbnail = {
  /** Returns the JSON of the message. */
  toJson: (message: AppThumbnail): string =>
    jsonBigint.stringify(marshalAppThumbnailSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppThumbnail =>
    unmarshalAppThumbnailSchema.parse(parseJson(json)),
};

/** Converts AppUpdate messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppUpdate = {
  /** Returns the JSON of the message. */
  toJson: (message: AppUpdate): string =>
    jsonBigint.stringify(marshalAppUpdateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppUpdate =>
    unmarshalAppUpdateSchema.parse(parseJson(json)),
};

/** Converts AppUpdate_UpdateStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AppUpdate_UpdateStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: AppUpdate_UpdateStatus): string =>
    jsonBigint.stringify(marshalAppUpdate_UpdateStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AppUpdate_UpdateStatus =>
    unmarshalAppUpdate_UpdateStatusSchema.parse(parseJson(json)),
};

/** Converts ApplicationStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ApplicationStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: ApplicationStatus): string =>
    jsonBigint.stringify(marshalApplicationStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ApplicationStatus =>
    unmarshalApplicationStatusSchema.parse(parseJson(json)),
};

/** Converts AsyncUpdateAppRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AsyncUpdateAppRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AsyncUpdateAppRequest): string =>
    jsonBigint.stringify(marshalAsyncUpdateAppRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AsyncUpdateAppRequest =>
    unmarshalAsyncUpdateAppRequestSchema.parse(parseJson(json)),
};

/** Converts ComputeStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ComputeStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: ComputeStatus): string =>
    jsonBigint.stringify(marshalComputeStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ComputeStatus =>
    unmarshalComputeStatusSchema.parse(parseJson(json)),
};

/** Converts CreateAppDeploymentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAppDeploymentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAppDeploymentRequest): string =>
    jsonBigint.stringify(
      marshalCreateAppDeploymentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAppDeploymentRequest =>
    unmarshalCreateAppDeploymentRequestSchema.parse(parseJson(json)),
};

/** Converts CreateAppRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAppRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAppRequest): string =>
    jsonBigint.stringify(marshalCreateAppRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAppRequest =>
    unmarshalCreateAppRequestSchema.parse(parseJson(json)),
};

/** Converts CreateCustomTemplateRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCustomTemplateRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCustomTemplateRequest): string =>
    jsonBigint.stringify(
      marshalCreateCustomTemplateRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCustomTemplateRequest =>
    unmarshalCreateCustomTemplateRequestSchema.parse(parseJson(json)),
};

/** Converts CreateSpaceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateSpaceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateSpaceRequest): string =>
    jsonBigint.stringify(marshalCreateSpaceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateSpaceRequest =>
    unmarshalCreateSpaceRequestSchema.parse(parseJson(json)),
};

/** Converts CustomTemplate messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CustomTemplate = {
  /** Returns the JSON of the message. */
  toJson: (message: CustomTemplate): string =>
    jsonBigint.stringify(marshalCustomTemplateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CustomTemplate =>
    unmarshalCustomTemplateSchema.parse(parseJson(json)),
};

/** Converts DeleteAppRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteAppRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteAppRequest): string =>
    jsonBigint.stringify(marshalDeleteAppRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteAppRequest =>
    unmarshalDeleteAppRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteAppThumbnailRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteAppThumbnailRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteAppThumbnailRequest): string =>
    jsonBigint.stringify(marshalDeleteAppThumbnailRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteAppThumbnailRequest =>
    unmarshalDeleteAppThumbnailRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteCustomTemplateRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCustomTemplateRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCustomTemplateRequest): string =>
    jsonBigint.stringify(
      marshalDeleteCustomTemplateRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCustomTemplateRequest =>
    unmarshalDeleteCustomTemplateRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSpaceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSpaceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSpaceRequest): string =>
    jsonBigint.stringify(marshalDeleteSpaceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSpaceRequest =>
    unmarshalDeleteSpaceRequestSchema.parse(parseJson(json)),
};

/** Converts EnvVar messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EnvVar = {
  /** Returns the JSON of the message. */
  toJson: (message: EnvVar): string =>
    jsonBigint.stringify(marshalEnvVarSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EnvVar =>
    unmarshalEnvVarSchema.parse(parseJson(json)),
};

/** Converts GetAppDeploymentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAppDeploymentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAppDeploymentRequest): string =>
    jsonBigint.stringify(marshalGetAppDeploymentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAppDeploymentRequest =>
    unmarshalGetAppDeploymentRequestSchema.parse(parseJson(json)),
};

/** Converts GetAppDeploymentScanFindingRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAppDeploymentScanFindingRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAppDeploymentScanFindingRequest): string =>
    jsonBigint.stringify(
      marshalGetAppDeploymentScanFindingRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAppDeploymentScanFindingRequest =>
    unmarshalGetAppDeploymentScanFindingRequestSchema.parse(parseJson(json)),
};

/** Converts GetAppRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAppRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAppRequest): string =>
    jsonBigint.stringify(marshalGetAppRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAppRequest =>
    unmarshalGetAppRequestSchema.parse(parseJson(json)),
};

/** Converts GetAppUpdateRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAppUpdateRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAppUpdateRequest): string =>
    jsonBigint.stringify(marshalGetAppUpdateRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAppUpdateRequest =>
    unmarshalGetAppUpdateRequestSchema.parse(parseJson(json)),
};

/** Converts GetCustomTemplateRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCustomTemplateRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCustomTemplateRequest): string =>
    jsonBigint.stringify(marshalGetCustomTemplateRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCustomTemplateRequest =>
    unmarshalGetCustomTemplateRequestSchema.parse(parseJson(json)),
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

/** Converts GetSpaceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSpaceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSpaceRequest): string =>
    jsonBigint.stringify(marshalGetSpaceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSpaceRequest =>
    unmarshalGetSpaceRequestSchema.parse(parseJson(json)),
};

/** Converts GitRepository messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GitRepository = {
  /** Returns the JSON of the message. */
  toJson: (message: GitRepository): string =>
    jsonBigint.stringify(marshalGitRepositorySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GitRepository =>
    unmarshalGitRepositorySchema.parse(parseJson(json)),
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

/** Converts ListAppDeploymentScanFindingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAppDeploymentScanFindingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAppDeploymentScanFindingsRequest): string =>
    jsonBigint.stringify(
      marshalListAppDeploymentScanFindingsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAppDeploymentScanFindingsRequest =>
    unmarshalListAppDeploymentScanFindingsRequestSchema.parse(parseJson(json)),
};

/** Converts ListAppDeploymentScanFindingsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAppDeploymentScanFindingsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAppDeploymentScanFindingsResponse): string =>
    jsonBigint.stringify(
      marshalListAppDeploymentScanFindingsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAppDeploymentScanFindingsResponse =>
    unmarshalListAppDeploymentScanFindingsResponseSchema.parse(parseJson(json)),
};

/** Converts ListAppDeploymentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAppDeploymentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAppDeploymentsRequest): string =>
    jsonBigint.stringify(marshalListAppDeploymentsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAppDeploymentsRequest =>
    unmarshalListAppDeploymentsRequestSchema.parse(parseJson(json)),
};

/** Converts ListAppDeploymentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAppDeploymentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAppDeploymentsResponse): string =>
    jsonBigint.stringify(
      marshalListAppDeploymentsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAppDeploymentsResponse =>
    unmarshalListAppDeploymentsResponseSchema.parse(parseJson(json)),
};

/** Converts ListAppsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAppsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAppsRequest): string =>
    jsonBigint.stringify(marshalListAppsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAppsRequest =>
    unmarshalListAppsRequestSchema.parse(parseJson(json)),
};

/** Converts ListAppsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAppsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAppsResponse): string =>
    jsonBigint.stringify(marshalListAppsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAppsResponse =>
    unmarshalListAppsResponseSchema.parse(parseJson(json)),
};

/** Converts ListCustomTemplatesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCustomTemplatesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCustomTemplatesRequest): string =>
    jsonBigint.stringify(
      marshalListCustomTemplatesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCustomTemplatesRequest =>
    unmarshalListCustomTemplatesRequestSchema.parse(parseJson(json)),
};

/** Converts ListCustomTemplatesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCustomTemplatesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCustomTemplatesResponse): string =>
    jsonBigint.stringify(
      marshalListCustomTemplatesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCustomTemplatesResponse =>
    unmarshalListCustomTemplatesResponseSchema.parse(parseJson(json)),
};

/** Converts ListSpacesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSpacesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSpacesRequest): string =>
    jsonBigint.stringify(marshalListSpacesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSpacesRequest =>
    unmarshalListSpacesRequestSchema.parse(parseJson(json)),
};

/** Converts ListSpacesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSpacesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSpacesResponse): string =>
    jsonBigint.stringify(marshalListSpacesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSpacesResponse =>
    unmarshalListSpacesResponseSchema.parse(parseJson(json)),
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

/** Converts RollbackAppDeploymentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RollbackAppDeploymentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RollbackAppDeploymentRequest): string =>
    jsonBigint.stringify(
      marshalRollbackAppDeploymentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RollbackAppDeploymentRequest =>
    unmarshalRollbackAppDeploymentRequestSchema.parse(parseJson(json)),
};

/** Converts Space messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Space = {
  /** Returns the JSON of the message. */
  toJson: (message: Space): string =>
    jsonBigint.stringify(marshalSpaceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Space =>
    unmarshalSpaceSchema.parse(parseJson(json)),
};

/** Converts SpaceStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SpaceStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: SpaceStatus): string =>
    jsonBigint.stringify(marshalSpaceStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SpaceStatus =>
    unmarshalSpaceStatusSchema.parse(parseJson(json)),
};

/** Converts SpaceUpdate messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SpaceUpdate = {
  /** Returns the JSON of the message. */
  toJson: (message: SpaceUpdate): string =>
    jsonBigint.stringify(marshalSpaceUpdateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SpaceUpdate =>
    unmarshalSpaceUpdateSchema.parse(parseJson(json)),
};

/** Converts SpaceUpdateStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SpaceUpdateStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: SpaceUpdateStatus): string =>
    jsonBigint.stringify(marshalSpaceUpdateStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SpaceUpdateStatus =>
    unmarshalSpaceUpdateStatusSchema.parse(parseJson(json)),
};

/** Converts StartAppRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StartAppRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: StartAppRequest): string =>
    jsonBigint.stringify(marshalStartAppRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StartAppRequest =>
    unmarshalStartAppRequestSchema.parse(parseJson(json)),
};

/** Converts StopAppRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StopAppRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: StopAppRequest): string =>
    jsonBigint.stringify(marshalStopAppRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StopAppRequest =>
    unmarshalStopAppRequestSchema.parse(parseJson(json)),
};

/** Converts TelemetryExportDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TelemetryExportDestination = {
  /** Returns the JSON of the message. */
  toJson: (message: TelemetryExportDestination): string =>
    jsonBigint.stringify(
      marshalTelemetryExportDestinationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TelemetryExportDestination =>
    unmarshalTelemetryExportDestinationSchema.parse(parseJson(json)),
};

/** Converts UnityCatalog messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UnityCatalog = {
  /** Returns the JSON of the message. */
  toJson: (message: UnityCatalog): string =>
    jsonBigint.stringify(marshalUnityCatalogSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UnityCatalog =>
    unmarshalUnityCatalogSchema.parse(parseJson(json)),
};

/** Converts UpdateAppDeploymentScanFindingRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAppDeploymentScanFindingRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAppDeploymentScanFindingRequest): string =>
    jsonBigint.stringify(
      marshalUpdateAppDeploymentScanFindingRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAppDeploymentScanFindingRequest =>
    unmarshalUpdateAppDeploymentScanFindingRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateAppRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAppRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAppRequest): string =>
    jsonBigint.stringify(marshalUpdateAppRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAppRequest =>
    unmarshalUpdateAppRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateAppThumbnailRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAppThumbnailRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAppThumbnailRequest): string =>
    jsonBigint.stringify(marshalUpdateAppThumbnailRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAppThumbnailRequest =>
    unmarshalUpdateAppThumbnailRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateCustomTemplateRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCustomTemplateRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCustomTemplateRequest): string =>
    jsonBigint.stringify(
      marshalUpdateCustomTemplateRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCustomTemplateRequest =>
    unmarshalUpdateCustomTemplateRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateSpaceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSpaceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSpaceRequest): string =>
    jsonBigint.stringify(marshalUpdateSpaceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSpaceRequest =>
    unmarshalUpdateSpaceRequestSchema.parse(parseJson(json)),
};
