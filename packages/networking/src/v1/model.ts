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

/**
 * The target resources that are supported by Network Connectivity Config.
 * Note: some egress types can support general types that are not defined in EgressResourceType.
 * E.g.: Azure private endpoint supports private link enabled Azure services.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressResourceType = {
  EGRESS_RESOURCE_TYPE_UNSPECIFIED: 'EGRESS_RESOURCE_TYPE_UNSPECIFIED',
  AZURE_BLOB_STORAGE: 'AZURE_BLOB_STORAGE',
} as const;
export type EgressResourceType =
  | (typeof EgressResourceType)[keyof typeof EgressResourceType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EndpointState = {
  /** The endpoint is pending approval. */
  PENDING: 'PENDING',
  /** The endpoint has been approved and is ready for use. */
  APPROVED: 'APPROVED',
  /** The endpoint encountered some issues during setup. */
  FAILED: 'FAILED',
  /** The endpoint was once established but later disconnected. This endpoint doesn't provide connectivity. */
  DISCONNECTED: 'DISCONNECTED',
} as const;
export type EndpointState =
  | (typeof EndpointState)[keyof typeof EndpointState]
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

/**
 * Type of IP access list. Valid values are as follows and are case-sensitive:
 *
 * * `ALLOW`: An allow list. Include this IP or range.
 * * `BLOCK`: A block list. Exclude this IP or range. IP addresses in the block list are excluded even if they are included in an allow list.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IpAccessListType = {
  ALLOW: 'ALLOW',
  /** Blocks the associated CIDRs. */
  BLOCK: 'BLOCK',
} as const;
export type IpAccessListType =
  | (typeof IpAccessListType)[keyof typeof IpAccessListType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PrivateAccessLevel = {
  /** Only specifically listed endpoints can access my workspace */
  ENDPOINT: 'ENDPOINT',
  /** Only endpoints in the same account can access my workspace */
  ACCOUNT: 'ACCOUNT',
} as const;
export type PrivateAccessLevel =
  | (typeof PrivateAccessLevel)[keyof typeof PrivateAccessLevel]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const VpcEndpointUseCase = {
  WORKSPACE_ACCESS: 'WORKSPACE_ACCESS',
  DATAPLANE_RELAY_ACCESS: 'DATAPLANE_RELAY_ACCESS',
  /** General access, replaces WORKSPACE_ACCESS in customer-facing API. */
  GENERAL_ACCESS: 'GENERAL_ACCESS',
} as const;
export type VpcEndpointUseCase =
  | (typeof VpcEndpointUseCase)[keyof typeof VpcEndpointUseCase]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const VpcStatus = {
  VALID: 'VALID',
  BROKEN: 'BROKEN',
  UNATTACHED: 'UNATTACHED',
  /** Some optional tests are failing for this Vpc, see NetworkWarning for more information */
  WARNED: 'WARNED',
} as const;
export type VpcStatus =
  | (typeof VpcStatus)[keyof typeof VpcStatus]
  | (string & {});

/**
 * Type of IP access list. Valid values are as follows and are case-sensitive:
 *
 * * `ALLOW`: An allow list. Include this IP or range.
 * * `BLOCK`: A block list. Exclude this IP or range. IP addresses in the block list are excluded even if they are included in an allow list.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AccountIpAccessListType_IpAccessListType = {
  /** Allows the associated CIDRs. */
  ALLOW: 'ALLOW',
  /** Blocks the associated CIDRs. */
  BLOCK: 'BLOCK',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AccountIpAccessListType_IpAccessListType =
  | (typeof AccountIpAccessListType_IpAccessListType)[keyof typeof AccountIpAccessListType_IpAccessListType]
  | (string & {});

/** Controls ingress and egress together; rules apply only in restricted mode. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CrossWorkspacePolicy_RestrictionMode = {
  /** Preserves legacy cross-workspace behavior, like COMPATIBILITY_MODE. */
  RESTRICTION_MODE_UNSPECIFIED: 'RESTRICTION_MODE_UNSPECIFIED',
  /** Allows cross-workspace traffic, subject to the other workspace's controls. */
  FULL_ACCESS: 'FULL_ACCESS',
  /** Allows only traffic matched by allow rules and not by ingress deny rules. */
  RESTRICTED_ACCESS: 'RESTRICTED_ACCESS',
  /** Preserves legacy ingress checks and internet-derived egress behavior. */
  COMPATIBILITY_MODE: 'COMPATIBILITY_MODE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CrossWorkspacePolicy_RestrictionMode =
  | (typeof CrossWorkspacePolicy_RestrictionMode)[keyof typeof CrossWorkspacePolicy_RestrictionMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination_InternetDestinationType =
  {
    INTERNET_DESTINATION_TYPE_UNSPECIFIED:
      'INTERNET_DESTINATION_TYPE_UNSPECIFIED',
    /** This is defined as `FQDN` in settings-policy/api/proto/messages.proto. Translation is done in accounts-lake-net-manager/src/util/NetworkPolicySettingUtil.scala. */
    DNS_NAME: 'DNS_NAME',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination_InternetDestinationType =

    | (typeof EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination_InternetDestinationType)[keyof typeof EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination_InternetDestinationType]
    | (string & {});

/** The values should match the list of workloads used in networkconfig.proto */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement_DryRunModeProductFilter =
  {
    DRY_RUN_MODE_PRODUCT_FILTER_UNSPECIFIED:
      'DRY_RUN_MODE_PRODUCT_FILTER_UNSPECIFIED',
    /** SQL Warehouse product */
    DBSQL: 'DBSQL',
    /** Machine Learning serving product */
    ML_SERVING: 'ML_SERVING',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement_DryRunModeProductFilter =

    | (typeof EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement_DryRunModeProductFilter)[keyof typeof EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement_DryRunModeProductFilter]
    | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement_EnforcementMode =
  {
    ENFORCEMENT_MODE_UNSPECIFIED: 'ENFORCEMENT_MODE_UNSPECIFIED',
    /** Blocks traffic that violates network policy. This is the default mode. */
    ENFORCED: 'ENFORCED',
    /** Logs violations without blocking traffic. Useful for testing policies before enforcement. */
    DRY_RUN: 'DRY_RUN',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement_EnforcementMode =

    | (typeof EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement_EnforcementMode)[keyof typeof EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement_EnforcementMode]
    | (string & {});

/**
 * At which level can <Databricks> and <Databricks> managed compute access Internet.
 * FULL_ACCESS: <Databricks> can access Internet. No blocking rules will apply.
 * RESTRICTED_ACCESS: <Databricks> can only access explicitly allowed internet and storage destinations,
 * as well as UC connections and external locations.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressNetworkPolicy_NetworkAccessPolicy_RestrictionMode = {
  RESTRICTION_MODE_UNSPECIFIED: 'RESTRICTION_MODE_UNSPECIFIED',
  FULL_ACCESS: 'FULL_ACCESS',
  RESTRICTED_ACCESS: 'RESTRICTED_ACCESS',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EgressNetworkPolicy_NetworkAccessPolicy_RestrictionMode =
  | (typeof EgressNetworkPolicy_NetworkAccessPolicy_RestrictionMode)[keyof typeof EgressNetworkPolicy_NetworkAccessPolicy_RestrictionMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination_StorageDestinationType =
  {
    STORAGE_DESTINATION_TYPE_UNSPECIFIED:
      'STORAGE_DESTINATION_TYPE_UNSPECIFIED',
    /**
     * AWS_S3 can be used both for direct AWS S3 access and for cross-cloud access from Azure and GCP
     * When used in an Azure/GCP context, this indicates cross-cloud access from Azure/GCP to the specified S3 bucket
     */
    AWS_S3: 'AWS_S3',
    AZURE_STORAGE: 'AZURE_STORAGE',
    GOOGLE_CLOUD_STORAGE: 'GOOGLE_CLOUD_STORAGE',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination_StorageDestinationType =

    | (typeof EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination_StorageDestinationType)[keyof typeof EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination_StorageDestinationType]
    | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EndpointUseCase_EndpointUseCase = {
  /** service-direct frontend private link connectivity. */
  SERVICE_DIRECT: 'SERVICE_DIRECT',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EndpointUseCase_EndpointUseCase =
  | (typeof EndpointUseCase_EndpointUseCase)[keyof typeof EndpointUseCase_EndpointUseCase]
  | (string & {});

/**
 * Qualifies the breadth of API access permitted by an ingress network policy rule.
 * API_SCOPE_QUALIFIER_READ narrows matching to read-only variants of the listed scopes;
 * API_SCOPE_QUALIFIER_ALL matches any scope. When unset, scopes match exactly as listed.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IngressNetworkPolicy_ApiScopeQualifier = {
  /** Narrows matching to read-only variants of the listed scopes (e.g. GET/HEAD requests). */
  API_SCOPE_QUALIFIER_READ: 'API_SCOPE_QUALIFIER_READ',
  /** Matches any scope regardless of access level. */
  API_SCOPE_QUALIFIER_ALL: 'API_SCOPE_QUALIFIER_ALL',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type IngressNetworkPolicy_ApiScopeQualifier =
  | (typeof IngressNetworkPolicy_ApiScopeQualifier)[keyof typeof IngressNetworkPolicy_ApiScopeQualifier]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IngressNetworkPolicy_Authentication_IdentityType = {
  IDENTITY_TYPE_UNSPECIFIED: 'IDENTITY_TYPE_UNSPECIFIED',
  IDENTITY_TYPE_ALL_USERS: 'IDENTITY_TYPE_ALL_USERS',
  IDENTITY_TYPE_ALL_SERVICE_PRINCIPALS: 'IDENTITY_TYPE_ALL_SERVICE_PRINCIPALS',
  IDENTITY_TYPE_SELECTED_IDENTITIES: 'IDENTITY_TYPE_SELECTED_IDENTITIES',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type IngressNetworkPolicy_Authentication_IdentityType =
  | (typeof IngressNetworkPolicy_Authentication_IdentityType)[keyof typeof IngressNetworkPolicy_Authentication_IdentityType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IngressNetworkPolicy_AuthenticationIdentity_PrincipalType = {
  PRINCIPAL_TYPE_UNSPECIFIED: 'PRINCIPAL_TYPE_UNSPECIFIED',
  PRINCIPAL_TYPE_USER: 'PRINCIPAL_TYPE_USER',
  PRINCIPAL_TYPE_SERVICE_PRINCIPAL: 'PRINCIPAL_TYPE_SERVICE_PRINCIPAL',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type IngressNetworkPolicy_AuthenticationIdentity_PrincipalType =
  | (typeof IngressNetworkPolicy_AuthenticationIdentity_PrincipalType)[keyof typeof IngressNetworkPolicy_AuthenticationIdentity_PrincipalType]
  | (string & {});

/**
 * The restriction mode for cross-workspace access. In FULL_ACCESS mode, requests from any
 * source workspace (in any account) are allowed, and deny rules and allow rules cannot be set.
 * In RESTRICTED_ACCESS mode, access is restricted based on deny rules and allow rules;
 * requests that do not match any allow rule are denied. In LEGACY_MODE, cross-workspace
 * ingress is not governed by this policy.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IngressNetworkPolicy_CrossWorkspaceAccess_RestrictionMode = {
  /**
   * Allows requests from any source workspace, regardless of account. Deny rules and allow
   * rules cannot be set in this mode.
   */
  FULL_ACCESS: 'FULL_ACCESS',
  /**
   * Restricts access based on deny rules and allow rules. Requests that do not match any
   * allow rule are denied.
   */
  RESTRICTED_ACCESS: 'RESTRICTED_ACCESS',
  /**
   * Cross-workspace ingress is not governed by this policy. Traffic from other workspaces is
   * subject only to the workspace's pre-existing network controls, not to the allow and deny
   * rules configured here.
   */
  LEGACY_MODE: 'LEGACY_MODE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type IngressNetworkPolicy_CrossWorkspaceAccess_RestrictionMode =
  | (typeof IngressNetworkPolicy_CrossWorkspaceAccess_RestrictionMode)[keyof typeof IngressNetworkPolicy_CrossWorkspaceAccess_RestrictionMode]
  | (string & {});

/**
 * The restriction mode for private access. In ALLOW_ALL_REGISTERED_ENDPOINTS mode,
 * requests arriving through any endpoint registered to the account are allowed, and
 * deny rules and allow rules cannot be set. In RESTRICTED_ACCESS mode, access is
 * restricted based on deny rules and allow rules; requests that do not match any
 * allow rule are denied.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IngressNetworkPolicy_PrivateAccess_RestrictionMode = {
  /**
   * Allows requests arriving through any endpoint registered to the account.
   * Deny rules and allow rules cannot be set in this mode.
   */
  ALLOW_ALL_REGISTERED_ENDPOINTS: 'ALLOW_ALL_REGISTERED_ENDPOINTS',
  /**
   * Restricts access based on deny rules and allow rules. Requests that do not
   * match any allow rule are denied.
   */
  RESTRICTED_ACCESS: 'RESTRICTED_ACCESS',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type IngressNetworkPolicy_PrivateAccess_RestrictionMode =
  | (typeof IngressNetworkPolicy_PrivateAccess_RestrictionMode)[keyof typeof IngressNetworkPolicy_PrivateAccess_RestrictionMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const IngressNetworkPolicy_PublicAccess_RestrictionMode = {
  FULL_ACCESS: 'FULL_ACCESS',
  RESTRICTED_ACCESS: 'RESTRICTED_ACCESS',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type IngressNetworkPolicy_PublicAccess_RestrictionMode =
  | (typeof IngressNetworkPolicy_PublicAccess_RestrictionMode)[keyof typeof IngressNetworkPolicy_PublicAccess_RestrictionMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const NccPrivateEndpointRule_PrivateLinkConnectionState = {
  PRIVATE_LINK_CONNECTION_STATE_UNSPECIFIED:
    'PRIVATE_LINK_CONNECTION_STATE_UNSPECIFIED',
  /** The endpoint has been approved and is ready to use in your serverless compute resources. */
  ESTABLISHED: 'ESTABLISHED',
  /** Connection was rejected by the private link resource owner. */
  REJECTED: 'REJECTED',
  /**
   * Connection was removed by the private link resource owner, the private endpoint becomes informative and should
   * be deleted for clean-up.
   */
  DISCONNECTED: 'DISCONNECTED',
  /** If the endpoint was created but not approved in 14 days, it will be EXPIRED. */
  EXPIRED: 'EXPIRED',
  /** The endpoint has been created and pending approval. */
  PENDING: 'PENDING',
  /** The endpoint creation is in progress. */
  CREATING: 'CREATING',
  /** The endpoint creation failed. */
  CREATE_FAILED: 'CREATE_FAILED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type NccPrivateEndpointRule_PrivateLinkConnectionState =
  | (typeof NccPrivateEndpointRule_PrivateLinkConnectionState)[keyof typeof NccPrivateEndpointRule_PrivateLinkConnectionState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const NetworkConnectivityConfigAwsPrivateEndpointRule_PrivateLinkConnectionState =
  {
    PRIVATE_LINK_CONNECTION_STATE_UNSPECIFIED:
      'PRIVATE_LINK_CONNECTION_STATE_UNSPECIFIED',
    /** The endpoint has been approved and is ready to use in your serverless compute resources. */
    ESTABLISHED: 'ESTABLISHED',
    /** Connection was rejected by the private link resource owner. */
    REJECTED: 'REJECTED',
    /**
     * Connection was removed by the private link resource owner, the private endpoint becomes informative and should
     * be deleted for clean-up.
     */
    DISCONNECTED: 'DISCONNECTED',
    /** If the endpoint is created but not approved in 14 days, it is EXPIRED. */
    EXPIRED: 'EXPIRED',
    /** The endpoint has been created and pending approval. */
    PENDING: 'PENDING',
    /** The endpoint creation is in progress. */
    CREATING: 'CREATING',
    /** The endpoint creation failed. */
    CREATE_FAILED: 'CREATE_FAILED',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type NetworkConnectivityConfigAwsPrivateEndpointRule_PrivateLinkConnectionState =

    | (typeof NetworkConnectivityConfigAwsPrivateEndpointRule_PrivateLinkConnectionState)[keyof typeof NetworkConnectivityConfigAwsPrivateEndpointRule_PrivateLinkConnectionState]
    | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const NetworkConnectivityConfigAzurePrivateEndpointRule_PrivateLinkConnectionState =
  {
    PRIVATE_LINK_CONNECTION_STATE_UNSPECIFIED:
      'PRIVATE_LINK_CONNECTION_STATE_UNSPECIFIED',
    /** The endpoint has been created and pending approval. */
    INIT: 'INIT',
    /** The endpoint has been approved and is ready to use in your serverless compute resources. */
    ESTABLISHED: 'ESTABLISHED',
    /** Connection was rejected by the private link resource owner. */
    REJECTED: 'REJECTED',
    /**
     * Connection was removed by the private link resource owner, the private endpoint becomes informative and should
     * be deleted for clean-up.
     */
    DISCONNECTED: 'DISCONNECTED',
    /** If the endpoint was created but not approved in 14 days, it will be EXPIRED. */
    EXPIRED: 'EXPIRED',
    /** The endpoint has been created and pending approval. */
    PENDING: 'PENDING',
    /** The endpoint creation is in progress. */
    CREATING: 'CREATING',
    /** The endpoint creation failed. */
    CREATE_FAILED: 'CREATE_FAILED',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type NetworkConnectivityConfigAzurePrivateEndpointRule_PrivateLinkConnectionState =

    | (typeof NetworkConnectivityConfigAzurePrivateEndpointRule_PrivateLinkConnectionState)[keyof typeof NetworkConnectivityConfigAzurePrivateEndpointRule_PrivateLinkConnectionState]
    | (string & {});

/** The supported destination types. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PrivateNetworkGateway_Destination_DestinationType = {
  /** No destination type was specified. */
  DESTINATION_TYPE_UNSPECIFIED: 'DESTINATION_TYPE_UNSPECIFIED',
  /** A DNS name such as `database.internal`. */
  DNS_NAME: 'DNS_NAME',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PrivateNetworkGateway_Destination_DestinationType =
  | (typeof PrivateNetworkGateway_Destination_DestinationType)[keyof typeof PrivateNetworkGateway_Destination_DestinationType]
  | (string & {});

/** The lifecycle state of the gateway. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PrivateNetworkGateway_GatewayState = {
  /** The gateway lifecycle state is not specified. */
  GATEWAY_STATE_UNSPECIFIED: 'GATEWAY_STATE_UNSPECIFIED',
  /** The gateway is being provisioned. */
  CREATING: 'CREATING',
  /** The gateway is ready to route traffic. */
  ESTABLISHED: 'ESTABLISHED',
  /** The gateway could not be provisioned or encountered an unrecoverable error. */
  FAILED: 'FAILED',
  /** The gateway is being permanently deleted. */
  DELETING: 'DELETING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PrivateNetworkGateway_GatewayState =
  | (typeof PrivateNetworkGateway_GatewayState)[keyof typeof PrivateNetworkGateway_GatewayState]
  | (string & {});

/** The supported resolver types. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PrivateNetworkGateway_PrivateDnsResolver_ResolverType = {
  /** No DNS resolver type was specified. */
  RESOLVER_TYPE_UNSPECIFIED: 'RESOLVER_TYPE_UNSPECIFIED',
  /** An IPv4 address. */
  IP_ADDRESS: 'IP_ADDRESS',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PrivateNetworkGateway_PrivateDnsResolver_ResolverType =
  | (typeof PrivateNetworkGateway_PrivateDnsResolver_ResolverType)[keyof typeof PrivateNetworkGateway_PrivateDnsResolver_ResolverType]
  | (string & {});

/** The traffic routed through the gateway. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PrivateNetworkGateway_TrafficMode = {
  /** No traffic routing mode was specified. */
  TRAFFIC_MODE_UNSPECIFIED: 'TRAFFIC_MODE_UNSPECIFIED',
  /** Route only the destinations configured on the gateway. */
  SPECIFIC_DESTINATIONS: 'SPECIFIC_DESTINATIONS',
  /** Route all traffic through the gateway. */
  ALL_TRAFFIC: 'ALL_TRAFFIC',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PrivateNetworkGateway_TrafficMode =
  | (typeof PrivateNetworkGateway_TrafficMode)[keyof typeof PrivateNetworkGateway_TrafficMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PrivateNetworkGatewayOperationMetadata_OperationType = {
  /** The operation type is not specified. */
  OPERATION_TYPE_UNSPECIFIED: 'OPERATION_TYPE_UNSPECIFIED',
  /** A gateway create operation. */
  CREATE: 'CREATE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PrivateNetworkGatewayOperationMetadata_OperationType =
  | (typeof PrivateNetworkGatewayOperationMetadata_OperationType)[keyof typeof PrivateNetworkGatewayOperationMetadata_OperationType]
  | (string & {});

/** Definition of an IP Access list */
export interface AccountIpAccessList {
  /** Universally unique identifier (UUID) of the IP access list. */
  listId?: string | undefined;
  /** Label for the IP access list. This **cannot** be empty. */
  label?: string | undefined;
  /** IP addresses or CIDR ranges in the IP access list. */
  ipAddresses?: string[] | undefined;
  /** Total number of IP or CIDR values. */
  addressCount?: number | undefined;
  /** Whether the list allows or blocks its IP addresses. */
  listType?: AccountIpAccessListType_IpAccessListType | undefined;
  /** Creation timestamp in milliseconds. */
  createdAt?: bigint | undefined;
  /** The ID of the user that created this list. */
  createdBy?: bigint | undefined;
  /** Update timestamp in milliseconds. */
  updatedAt?: bigint | undefined;
  /** The ID of the user that last updated this list. */
  updatedBy?: bigint | undefined;
  /** Specifies whether this IP access list is enabled. */
  enabled?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AccountIpAccessListType {}

export interface AccountNetworkPolicy {
  /** The unique identifier for the network policy. */
  networkPolicyId?: string | undefined;
  /** The associated account ID for this Network Policy object. */
  accountId?: string | undefined;
  /** The network policies applying for egress traffic. */
  egress?: EgressNetworkPolicy | undefined;
  /** The network policies applying for ingress traffic. */
  ingress?: IngressNetworkPolicy | undefined;
  /**
   * The ingress policy for dry run mode. Dry run will always run even if the request
   * is allowed by the ingress policy. When this field is set, the policy will be evaluated
   * and emit logs only without blocking requests.
   */
  ingressDryRun?: IngressNetworkPolicy | undefined;
  /** Access between workspaces, controlled independently from internet access. */
  crossWorkspacePolicy?: CrossWorkspacePolicy | undefined;
}

/** Databricks Error that is returned by all Databricks APIs. */
export interface ApiError {
  errorCode?: ErrorCode | undefined;
  message?: string | undefined;
  stackTrace?: string | undefined;
  details?: Record<string, unknown>[] | undefined;
}

export interface AwsVpcEndpointInfo {
  /**
   * The ID of the underlying VPC endpoint in AWS. Provided by the customer when
   * registering an existing AWS VPC endpoint.
   */
  awsVpcEndpointId?: string | undefined;
  /** The ID of the Databricks VPC endpoint service that this endpoint connects to. */
  awsEndpointServiceId?: string | undefined;
  /** The AWS account ID in which this VPC endpoint lives. */
  awsAccountId?: string | undefined;
}

export interface AzurePrivateEndpointInfo {
  /** The name of the Private Endpoint in the Azure subscription. */
  privateEndpointName?: string | undefined;
  /**
   * The GUID of the Private Endpoint resource in the Azure subscription.
   * This is assigned by Azure when the user sets up the Private Endpoint.
   */
  privateEndpointResourceGuid?: string | undefined;
  /** The full resource ID of the Private Endpoint. */
  privateEndpointResourceId?: string | undefined;
  /** The resource ID of the Databricks Private Link Service that this Private Endpoint connects to. */
  privateLinkServiceId?: string | undefined;
}

/** Details required to configure a block list or allow list. */
export interface CreateAccountIpAccessListRequest {
  accountId?: string | undefined;
  /** Label for the IP access list. This **cannot** be empty. */
  label?: string | undefined;
  /** Whether the list allows or blocks its IP addresses. */
  listType?: AccountIpAccessListType_IpAccessListType | undefined;
  /** IP addresses or CIDR ranges to include in the IP access list. */
  ipAddresses?: string[] | undefined;
}

/** An IP access list was successfully created. */
export interface CreateAccountIpAccessListResponse {
  /** The IP access list that was created. */
  ipAccessList?: AccountIpAccessList | undefined;
}

export interface CreateEndpointRequest {
  /**
   * The parent resource name of the account under which the endpoint is created.
   * Format: `accounts/{account_id}`.
   */
  parent?: string | undefined;
  endpoint?: Endpoint | undefined;
}

/** Details required to configure a block list or allow list. */
export interface CreateIpAccessListRequest {
  /** Label for the IP access list. This **cannot** be empty. */
  label?: string | undefined;
  listType?: IpAccessListType | undefined;
  ipAddresses?: string[] | undefined;
}

/** An IP access list was successfully created. */
export interface CreateIpAccessListResponse {
  ipAccessList?: IpAccessList | undefined;
}

/** Properties of the new private endpoint rule. */
export interface CreateNccPrivateEndpointRuleRequest {
  /** Your Network Connectivity Configuration ID. */
  networkConnectivityConfigId?: string | undefined;
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  privateEndpointRule?: CreatePrivateEndpointRule | undefined;
}

/** Properties of the new network connectivity configuration. */
export interface CreateNetworkConnectivityConfigRequest {
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  networkConnectivityConfig?:
    | CreateNetworkConnectivityConfiguration
    | undefined;
}

/** Properties of the new network connectivity configuration. */
export interface CreateNetworkConnectivityConfiguration {
  /** <Databricks> network connectivity configuration ID. */
  networkConnectivityConfigId?: string | undefined;
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /**
   * The name of the network connectivity configuration. The name can contain alphanumeric characters, hyphens,
   * and underscores. The length must be between 3 and 30 characters. The name must match the regular
   * expression ^[0-9a-zA-Z-_]{3,30}$
   */
  name?: string | undefined;
  /**
   * The region for the network connectivity configuration.
   * Only workspaces in the same region can be attached to the network connectivity configuration.
   */
  region?: string | undefined;
  /** The network connectivity rules that apply to network traffic from your serverless compute resources. */
  egressConfig?:
    | CustomerFacingNetworkConnectivityConfigEgressConfig
    | undefined;
  /** Time in epoch milliseconds when this object was updated. */
  updatedTime?: bigint | undefined;
  /** Time in epoch milliseconds when this object was created. */
  creationTime?: bigint | undefined;
}

export interface CreateNetworkPolicyRequest {
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** Network policy configuration details. */
  networkPolicy?: AccountNetworkPolicy | undefined;
}

export interface CreateNetworkRequest {
  /** The <Databricks> account ID. */
  accountId?: string | undefined;
  /** The human-readable name of the network configuration. */
  networkName?: string | undefined;
  /** The ID of the VPC associated with this network configuration. VPC IDs can be used in multiple networks. */
  vpcId?: string | undefined;
  /** IDs of at least two subnets associated with this network. Subnet IDs **cannot** be used in multiple network configurations. */
  subnetIds?: string[] | undefined;
  /** IDs of one to five security groups associated with this network. Security group IDs **cannot** be used in multiple network configurations. */
  securityGroupIds?: string[] | undefined;
  vpcEndpoints?: NetworkVpcEndpoints | undefined;
  /** The Google Cloud VPC and subnet that the network configuration registers. */
  gcpNetworkInfo?: GcpNetworkInfo | undefined;
}

export interface CreatePrivateAccessSettingsRequest {
  accountId?: string | undefined;
  /** The human-readable name of the private access settings object. */
  privateAccessSettingsName?: string | undefined;
  /** The AWS region for workspaces attached to this private access settings object. */
  region?: string | undefined;
  /** Determines if the workspace can be accessed over public internet. For fully private workspaces, you can optionally specify false, but only if you implement both the front-end and the back-end PrivateLink connections. Otherwise, specify true, which means that public access is enabled. */
  publicAccessEnabled?: boolean | undefined;
  /**
   * The private access level controls which VPC endpoints can connect to the UI or API of any workspace that attaches this private access settings object.
   * `ACCOUNT` level access (the default) allows only VPC endpoints that are registered in your <Databricks> account connect to your workspace.
   * `ENDPOINT` level access allows only specified VPC endpoints connect to your workspace. For details, see allowed_vpc_endpoint_ids.
   */
  privateAccessLevel?: PrivateAccessLevel | undefined;
  /**
   * An array of Databricks VPC endpoint IDs. This is the <Databricks> ID returned when registering the VPC endpoint configuration in your <Databricks> account. This is not the ID of the VPC endpoint in AWS.
   * Only used when private_access_level is set to ENDPOINT. This is an allow list of VPC endpoints registered in your <Databricks> account that can connect to your workspace over AWS PrivateLink.
   * Note: If hybrid access to your workspace is enabled by setting public_access_enabled to true, this control only works for PrivateLink connections. To control how your workspace is accessed via public internet, see IP access lists.
   */
  allowedVpcEndpointIds?: string[] | undefined;
}

/**
 * Properties of the new private endpoint rule.
 * Note that you must approve the endpoint in Azure portal after initialization.
 */
export interface CreatePrivateEndpointRule {
  /** The ID of a private endpoint rule. */
  ruleId?: string | undefined;
  /** The ID of a network connectivity configuration, which is the parent resource of this private endpoint rule object. */
  networkConnectivityConfigId?: string | undefined;
  /**
   * The current status of this private endpoint. The private endpoint rules are effective only if the connection state
   * is ESTABLISHED. Remember that you must approve new endpoints on your resources in the Cloud console
   * before they take effect.
   * The possible values are:
   * - PENDING: The endpoint has been created and pending approval.
   * - ESTABLISHED: The endpoint has been approved and is ready to use in your serverless compute resources.
   * - REJECTED: Connection was rejected by the private link resource owner.
   * - DISCONNECTED: Connection was removed by the private link resource owner, the private endpoint becomes informative and should be deleted for clean-up.
   * - EXPIRED: If the endpoint was created but not approved in 14 days, it will be EXPIRED.
   * - CREATING: The endpoint creation is in progress. Once successfully created, the state will transition to PENDING.
   * - CREATE_FAILED: The endpoint creation failed. You can check the error_message field for more details.
   */
  connectionState?:
    | NccPrivateEndpointRule_PrivateLinkConnectionState
    | undefined;
  /**
   * Only used by private endpoints to customer-managed private endpoint services.
   *
   * Domain names of target private link service.
   * When updating this field, the full list of target domain_names must be specified.
   */
  domainNames?: string[] | undefined;
  /** Time in epoch milliseconds when this object was created. */
  creationTime?: bigint | undefined;
  /** Time in epoch milliseconds when this object was updated. */
  updatedTime?: bigint | undefined;
  /** Whether this private endpoint is deactivated. */
  deactivated?: boolean | undefined;
  /** Time in epoch milliseconds when this object was deactivated. */
  deactivatedAt?: bigint | undefined;
  errorMessage?: string | undefined;
  /** The Azure resource ID of the target resource. */
  resourceId?: string | undefined;
  /**
   * Not used by customer-managed private endpoint services.
   *
   * The sub-resource type (group ID) of the target resource.
   * Note that to connect to workspace root storage (root DBFS), you need two endpoints, one for blob and one for dfs.
   */
  groupId?: string | undefined;
  /** The name of the Azure private endpoint resource. */
  endpointName?: string | undefined;
  /** <Databricks> account ID. You can find your account ID from the Accounts Console. */
  accountId?: string | undefined;
  /** The full target AWS endpoint service name that connects to the destination resources of the private endpoint. */
  endpointService?: string | undefined;
  /**
   * Only used by private endpoints towards AWS S3 service.
   *
   * The globally unique S3 bucket names that will be accessed via the VPC endpoint.
   * The bucket names must be in the same region as the NCC/endpoint service.
   * When updating this field, we perform full update on this field. Please ensure a full list of desired
   * resource_names is provided.
   */
  resourceNames?: string[] | undefined;
  /** The AWS VPC endpoint ID. You can use this ID to identify the VPC endpoint created by <Databricks>. */
  vpcEndpointId?: string | undefined;
  /**
   * Update this field to activate/deactivate this private endpoint to allow egress access from
   * serverless compute resources. Only honored for first-party services on each cloud (e.g. AWS S3).
   */
  enabled?: boolean | undefined;
  endpoint?: {$case: 'gcpEndpoint'; gcpEndpoint: GcpEndpoint} | undefined;
}

export interface CreatePrivateNetworkGatewayRequest {
  /** The network connectivity configuration that will contain the gateway. */
  parent?: string | undefined;
  /** The gateway to create. */
  privateNetworkGateway?: PrivateNetworkGateway | undefined;
  /** A unique identifier for this request. The request is idempotent when this is provided. */
  requestId?: string | undefined;
}

export interface CreateVpcEndpointRequest {
  accountId?: string | undefined;
  /** The human-readable name of the storage configuration. */
  vpcEndpointName?: string | undefined;
  /** The region in which this VPC endpoint object exists. */
  region?: string | undefined;
  /** The ID of the VPC endpoint object in AWS. */
  awsVpcEndpointId?: string | undefined;
  vpcEndpointInfo?:
    | {
        $case: 'gcpVpcEndpointInfo';
        /** The cloud info of this vpc endpoint. */
        gcpVpcEndpointInfo: GcpVpcEndpointInfo;
      }
    | undefined;
}

/** Cross-workspace controls for the workspaces bound to this account network policy. */
export interface CrossWorkspacePolicy {
  /** One mode for ingress and egress. Absent or unspecified means compatibility mode. */
  restrictionMode?: CrossWorkspacePolicy_RestrictionMode | undefined;
  /** Evaluated in restricted mode; compatibility permits only its backfilled egress rule. */
  allowRules?: CrossWorkspacePolicy_CrossWorkspaceRule[] | undefined;
  /** Evaluated at ingress only, before allow rules. */
  denyRules?: CrossWorkspacePolicy_CrossWorkspaceRule[] | undefined;
}

/** Matches a directed source-to-destination relationship with optional ingress constraints. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CrossWorkspacePolicy_CrossWorkspaceRule {
  /** Source workspaces to which the rule applies. */
  sourceWorkspaces?: CrossWorkspacePolicy_SourceWorkspaces | undefined;
  /** Destination workspaces to which the rule applies. */
  destinationWorkspaces?:
    | CrossWorkspacePolicy_DestinationWorkspaces
    | undefined;
  /** API constraint, evaluated only at ingress. */
  destinationScope?: IngressNetworkPolicy_RequestDestination | undefined;
  /** Principal constraint, evaluated only at ingress. */
  authentication?: IngressNetworkPolicy_Authentication | undefined;
  /** Optional label identifying the rule in policy logs. */
  label?: string | undefined;
}

/** Selects the destination workspaces matched by a rule. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CrossWorkspacePolicy_DestinationWorkspaces {
  destination?:
    | {
        $case: 'allWorkspaces';
        /** Match all destination workspaces. Must be true when selected. */
        allWorkspaces: boolean;
      }
    | {
        $case: 'selectedWorkspaces';
        /** Match an explicit list of destination workspaces. */
        selectedWorkspaces: CrossWorkspacePolicy_WorkspaceIdList;
      }
    | {
        $case: 'attachedWorkspaces';
        /** Match workspaces currently bound to this policy. Must be true when selected. */
        attachedWorkspaces: boolean;
      }
    | undefined;
}

/** Selects the source workspaces matched by a rule. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CrossWorkspacePolicy_SourceWorkspaces {
  source?:
    | {
        $case: 'allWorkspaces';
        /** Match all source workspaces. Must be true when selected. */
        allWorkspaces: boolean;
      }
    | {
        $case: 'selectedWorkspaces';
        /** Match an explicit list of source workspaces. */
        selectedWorkspaces: CrossWorkspacePolicy_WorkspaceIdList;
      }
    | {
        $case: 'attachedWorkspaces';
        /** Match workspaces currently bound to this policy. Must be true when selected. */
        attachedWorkspaces: boolean;
      }
    | undefined;
}

/** An explicit list of workspace IDs selected by a rule. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CrossWorkspacePolicy_WorkspaceIdList {
  /** Workspace IDs selected by this rule. */
  workspaceIds?: bigint[] | undefined;
}

export interface CustomerFacingNetworkConnectivityConfigEgressConfig {
  /**
   * Deprecated. This field is retained for compatibility with existing clients.
   * Avoid using it in new integrations.
   */
  defaultRules?: NetworkConnectivityConfigEgressConfig_DefaultRule | undefined;
  /** The network connectivity rules that configured for each destinations. These rules override default rules. */
  targetRules?:
    | CustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRule
    | undefined;
}

/** Target rule controls the egress rules that are dedicated to specific resources. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRule {
  /** Deprecated. This field is not supported anymore and kept purely for interface stability. */
  azurePrivateEndpointRules?:
    | NetworkConnectivityConfigAzurePrivateEndpointRule[]
    | undefined;
  /** Deprecated. This field is not supported anymore and kept purely for interface stability. */
  awsPrivateEndpointRules?:
    | NetworkConnectivityConfigAwsPrivateEndpointRule[]
    | undefined;
}

export interface DeleteAccountIpAccessListRequest {
  accountId?: string | undefined;
  /** The ID for the corresponding IP access list */
  listId?: string | undefined;
}

/** The IP access list was successfully deleted. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteAccountIpAccessListResponse {}

export interface DeleteEndpointRequest {
  name?: string | undefined;
}

export interface DeleteIpAccessListRequest {
  /** The ID for the corresponding IP access list */
  listId?: string | undefined;
}

/** The IP access list was successfully deleted. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteIpAccessListResponse {}

/**
 * Initiates deleting a private endpoint rule. If the connection state is PENDING or EXPIRED, the private endpoint is
 * immediately deleted. Otherwise, the private endpoint is deactivated and will be deleted after one day of
 * deactivation. When a private endpoint is deactivated, the deactivated field is set to true and the private endpoint
 * is not available to your serverless compute resources.
 */
export interface DeleteNccPrivateEndpointRuleRequest {
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** Your Network Connectvity Configuration ID. */
  networkConnectivityConfigId?: string | undefined;
  /** Your private endpoint rule ID. */
  privateEndpointRuleId?: string | undefined;
}

export interface DeleteNetworkConnectivityConfigRequest {
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** Your Network Connectivity Configuration ID. */
  networkConnectivityConfigId?: string | undefined;
}

export interface DeleteNetworkPolicyRequest {
  /** The unique identifier of the network policy to delete. */
  networkPolicyId?: string | undefined;
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
}

export interface DeleteNetworkRequest {
  /** Databricks Account API network configuration ID. */
  networkId?: string | undefined;
  /** The <Databricks> account ID. */
  accountId?: string | undefined;
}

export interface DeletePrivateAccessSettingsRequest {
  privateAccessSettingsId?: string | undefined;
  accountId?: string | undefined;
}

export interface DeletePrivateNetworkGatewayRequest {
  /** The canonical resource name of the gateway. */
  name?: string | undefined;
}

export interface DeleteVpcEndpointRequest {
  vpcEndpointId?: string | undefined;
  accountId?: string | undefined;
}

/** The network policies applying for egress traffic. */
export interface EgressNetworkPolicy {
  /** The access policy enforced for egress traffic to the internet. */
  networkAccess?: EgressNetworkPolicy_NetworkAccessPolicy | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface EgressNetworkPolicy_NetworkAccessPolicy {
  /** The restriction mode that controls how serverless workloads can access the internet. */
  restrictionMode?:
    | EgressNetworkPolicy_NetworkAccessPolicy_RestrictionMode
    | undefined;
  /** List of internet destinations that serverless workloads are allowed to access when in RESTRICTED_ACCESS mode. */
  allowedInternetDestinations?:
    | EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination[]
    | undefined;
  /** List of storage destinations that serverless workloads are allowed to access when in RESTRICTED_ACCESS mode. */
  allowedStorageDestinations?:
    | EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination[]
    | undefined;
  /** Optional. When policy_enforcement is not provided, we default to ENFORCE_MODE_ALL_SERVICES */
  policyEnforcement?:
    | EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement
    | undefined;
  /**
   * List of internet destinations that serverless workloads are blocked from accessing.
   * These destinations are enforced when restriction mode is RESTRICTED_ACCESS or DRY_RUN.
   * Currently supports DNS_NAME type only; IP_RANGE support is planned.
   */
  blockedInternetDestinations?:
    | EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination[]
    | undefined;
  /**
   * List of <Databricks> workspace destinations that serverless workloads are
   * allowed to access when in RESTRICTED_ACCESS mode.
   */
  allowedDatabricksDestinations?:
    | EgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestination[]
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface EgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestination {
  /** The workspace IDs to allow egress traffic to. */
  workspaceIds?: bigint[] | undefined;
}

/**
 * Users can specify accessible internet destinations when outbound access is restricted.
 * We only support DNS_NAME (FQDN format) destinations for the time being.
 * Going forward we may extend support to host names and IP addresses.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination {
  /** The internet destination to which access will be allowed. Format dependent on the destination type. */
  destination?: string | undefined;
  /** The type of internet destination. Currently only DNS_NAME is supported. */
  internetDestinationType?:
    | EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination_InternetDestinationType
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement {
  /**
   * The mode of policy enforcement. ENFORCED blocks traffic that violates policy,
   * while DRY_RUN only logs violations without blocking. When not specified,
   * defaults to ENFORCED.
   */
  enforcementMode?:
    | EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement_EnforcementMode
    | undefined;
  /**
   * When empty, it means dry run for all products.
   * When non-empty, it means dry run for specific products and for the other products, they will run in enforced mode.
   */
  dryRunModeProductFilter?:
    | EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement_DryRunModeProductFilter[]
    | undefined;
}

/** Users can specify accessible storage destinations. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination {
  bucketName?: string | undefined;
  region?: string | undefined;
  /** The type of storage destination. */
  storageDestinationType?:
    | EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination_StorageDestinationType
    | undefined;
  /** The Azure storage account name. */
  azureStorageAccount?: string | undefined;
  /** The Azure storage service type (blob, dfs, etc.). */
  azureStorageService?: string | undefined;
}

/** Endpoint represents a cloud networking resource in a user's cloud account and binds it to the <Databricks> account. */
export interface Endpoint {
  /** The resource name of the endpoint, which uniquely identifies the endpoint. */
  name?: string | undefined;
  /** The unique identifier for this endpoint under the account. This field is a UUID generated by <Databricks>. */
  endpointId?: string | undefined;
  /** The Databricks Account in which the endpoint object exists. */
  accountId?: string | undefined;
  /**
   * The human-readable display name of this endpoint.
   * The input should conform to RFC-1034, which restricts to letters, numbers, and hyphens,
   * with the first character a letter, the last a letter or a number, and a 63 character maximum.
   */
  displayName?: string | undefined;
  /**
   * The use case that determines the type of network connectivity this endpoint provides.
   * This field is automatically determined based on the endpoint configuration and cloud-specific settings.
   */
  useCase?: EndpointUseCase_EndpointUseCase | undefined;
  /** The cloud provider region where this endpoint is located. */
  region?: string | undefined;
  /** The state of the endpoint. The endpoint can only be used if the state is `APPROVED`. */
  state?: EndpointState | undefined;
  /**
   * The cloud info of this endpoint.
   * (-- Azure is GA; AWS and GCP added for PLAT-165656 (Private Preview). --)
   */
  endpointInfo?:
    | {
        $case: 'azurePrivateEndpointInfo';
        /** Info for an Azure private endpoint. */
        azurePrivateEndpointInfo: AzurePrivateEndpointInfo;
      }
    | {
        $case: 'awsVpcEndpointInfo';
        /** Info for an AWS VPC endpoint. */
        awsVpcEndpointInfo: AwsVpcEndpointInfo;
      }
    | {
        $case: 'gcpPscEndpointInfo';
        /** Info for a GCP Private Service Connect endpoint. */
        gcpPscEndpointInfo: GcpPscEndpointInfo;
      }
    | undefined;
  /** The timestamp when the endpoint was created. The timestamp is in RFC 3339 format in UTC timezone. */
  createTime?: Temporal.Instant | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface EndpointUseCase {}

export interface GcpEndpoint {
  /** Output only. The URI of the created PSC endpoint. */
  pscEndpointUri?: string | undefined;
  /** Selects which target services this private endpoint reaches. */
  targetServices?:
    | {
        $case: 'serviceAttachment';
        /**
         * The full url of the target service attachment.
         * Example:
         * projects/my-gcp-project/regions/us-east4/serviceAttachments/my-service-attachment
         */
        serviceAttachment: string;
      }
    | {
        $case: 'googleApiEndpoints';
        /** Selected Google API hostnames, e.g. "storage.googleapis.com", "bigquery.googleapis.com". */
        googleApiEndpoints: GoogleApiEndpoints;
      }
    | {
        $case: 'allVpcScServices';
        /** All Google APIs that support VPC Service Controls (a subset of all Google APIs). */
        allVpcScServices: boolean;
      }
    | undefined;
}

export interface GcpNetworkInfo {
  /** The GCP project ID for network resources. This project is where the VPC and subnet resides. */
  networkProjectId?: string | undefined;
  /** The customer-provided VPC ID. */
  vpcId?: string | undefined;
  /**
   * The customer-provided Subnet ID that will be available to Clusters in Workspaces using this
   * Network.
   */
  subnetId?: string | undefined;
  /** The region of the subnet. It must match the region of the workspace that uses this network configuration. */
  subnetRegion?: string | undefined;
  /** Name of the secondary range within the subnet that will be used by GKE as Pod IP range. */
  podIpRangeName?: string | undefined;
  /** Name of the secondary range within the subnet that will be used by GKE as Service IP range. */
  serviceIpRangeName?: string | undefined;
}

export interface GcpPscEndpointInfo {
  /**
   * The ID of the underlying Private Service Connect connection in the GCP consumer project,
   * assigned by GCP when the PSC connection is created.
   */
  pscConnectionId?: string | undefined;
  /**
   * The GCP consumer project ID in which this PSC endpoint is created. Provided by the customer
   * when registering an existing PSC endpoint.
   */
  projectId?: string | undefined;
  /**
   * The name of this PSC connection in the GCP consumer project. Provided by the customer when
   * registering an existing PSC endpoint.
   */
  pscEndpoint?: string | undefined;
  /**
   * The GCP region of the PSC connection endpoint. Provided by the customer when registering an
   * existing PSC endpoint. GCP supports only same-region PSC, so this must match the workspace
   * region.
   */
  endpointRegion?: string | undefined;
  /** The ID of the <Databricks> service attachment this PSC endpoint connects to. */
  serviceAttachmentId?: string | undefined;
}

export interface GcpVpcEndpointInfo {
  pscConnectionId?: string | undefined;
  projectId?: string | undefined;
  pscEndpointName?: string | undefined;
  endpointRegion?: string | undefined;
  serviceAttachmentId?: string | undefined;
}

export interface GetAccountIpAccessListRequest {
  accountId?: string | undefined;
  /** The ID for the corresponding IP access list */
  listId?: string | undefined;
}

export interface GetAccountIpAccessListResponse {
  ipAccessList?: AccountIpAccessList | undefined;
}

export interface GetEndpointRequest {
  name?: string | undefined;
}

export interface GetIpAccessListRequest {
  /** The ID for the corresponding IP access list */
  listId?: string | undefined;
}

/** An IP access list was successfully returned. */
export interface GetIpAccessListResponse {
  ipAccessList?: IpAccessList | undefined;
}

export interface GetNccPrivateEndpointRuleRequest {
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** Your Network Connectvity Configuration ID. */
  networkConnectivityConfigId?: string | undefined;
  /** Your private endpoint rule ID. */
  privateEndpointRuleId?: string | undefined;
}

/** ***************************** Public facing RPC requests and responses *****************************\// */
export interface GetNetworkConnectivityConfigRequest {
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** Your Network Connectivity Configuration ID. */
  networkConnectivityConfigId?: string | undefined;
}

export interface GetNetworkPolicyRequest {
  /** The unique identifier of the network policy to retrieve. */
  networkPolicyId?: string | undefined;
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
}

export interface GetNetworkRequest {
  /** Databricks Account API network configuration ID. */
  networkId?: string | undefined;
  /** The <Databricks> account ID. */
  accountId?: string | undefined;
}

/** The request message for `GetOperation` method. */
export interface GetOperationRequest {
  /** The name of the operation resource. */
  name?: string | undefined;
}

export interface GetPrivateAccessSettingsRequest {
  privateAccessSettingsId?: string | undefined;
  accountId?: string | undefined;
}

export interface GetPrivateNetworkGatewayRequest {
  /** The canonical resource name of the gateway. */
  name?: string | undefined;
}

export interface GetVpcEndpointRequest {
  /** Databricks VPC endpoint ID. */
  vpcEndpointId?: string | undefined;
  accountId?: string | undefined;
}

export interface GetWorkspaceNetworkOptionRequest {
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** The workspace ID. */
  workspaceId?: bigint | undefined;
}

/**
 * Wrapper for a list of Google API hostnames. Wrapped in a message because
 * proto3 oneof does not support repeated fields directly.
 */
export interface GoogleApiEndpoints {
  /**
   * Google API hostnames, e.g. "storage.googleapis.com",
   * "bigquery.googleapis.com". Use "googleapis.com" to cover all Google APIs.
   */
  endpoints?: string[] | undefined;
}

/** The network policies applying for ingress traffic. */
export interface IngressNetworkPolicy {
  /**
   * The network policy restrictions for public access to the workspace.
   * Configures how public internet traffic is allowed or denied access.
   */
  publicAccess?: IngressNetworkPolicy_PublicAccess | undefined;
  /**
   * The network policy restrictions for private access.
   * Configures how requests arriving over private connectivity are governed.
   */
  privateAccess?: IngressNetworkPolicy_PrivateAccess | undefined;
  /**
   * The network policy restrictions for cross-workspace access: which other workspaces may
   * access this workspace.
   */
  crossWorkspaceAccess?: IngressNetworkPolicy_CrossWorkspaceAccess | undefined;
}

/** Matches account-level Databricks API endpoints for an ingress network policy rule. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_AccountApiDestination {
  /** The API scopes to match. Use "all-apis" to match any account-level API. */
  scopes?: string[] | undefined;
  /** Qualifies the breadth of API access for the listed scopes. See ApiScopeQualifier. */
  scopeQualifier?: IngressNetworkPolicy_ApiScopeQualifier | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_AccountDatabricksOneDestination {
  /** Must be set to true. */
  allDestinations?: boolean | undefined;
}

/** The account console UI destination. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_AccountUiDestination {
  /** Must be set to true. */
  allDestinations?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_AppsRuntimeDestination {
  /** Must be set to true. */
  allDestinations?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_Authentication {
  identityType?: IngressNetworkPolicy_Authentication_IdentityType | undefined;
  /** Valid only when IdentityType is IDENTITY_TYPE_SELECTED_IDENTITIES. */
  identities?: IngressNetworkPolicy_AuthenticationIdentity[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_AuthenticationIdentity {
  principalType?:
    | IngressNetworkPolicy_AuthenticationIdentity_PrincipalType
    | undefined;
  principalId?: bigint | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_CrossWorkspaceAccess {
  /** The restriction mode for cross-workspace access. */
  restrictionMode?:
    | IngressNetworkPolicy_CrossWorkspaceAccess_RestrictionMode
    | undefined;
  /**
   * Deny rules are evaluated first. A request matching any deny rule is denied,
   * regardless of allow rules. Only applies when restriction_mode is RESTRICTED_ACCESS.
   */
  denyRules?: IngressNetworkPolicy_CrossWorkspaceIngressRule[] | undefined;
  /**
   * Allow rules are evaluated after deny rules. A request matching any allow rule is
   * allowed; a request matching no rule is denied by default. Only applies when
   * restriction_mode is RESTRICTED_ACCESS.
   */
  allowRules?: IngressNetworkPolicy_CrossWorkspaceIngressRule[] | undefined;
}

/**
 * An ingress rule is enforced when a request satisfies all
 * specified attributes — including request origin, destination, and authentication.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_CrossWorkspaceIngressRule {
  /**
   * The origin the request must match — the source workspace the request comes from,
   * either specific source workspaces or any source workspace in any account. See
   * CrossWorkspaceRequestOrigin.
   */
  origin?: IngressNetworkPolicy_CrossWorkspaceRequestOrigin | undefined;
  /**
   * The destination the request must match — the resource being accessed, for example
   * the workspace UI or workspace APIs. See RequestDestination.
   */
  destination?: IngressNetworkPolicy_RequestDestination | undefined;
  /**
   * The authenticated identity the request must match. When unset, the rule matches
   * all users and service principals.
   */
  authentication?: IngressNetworkPolicy_Authentication | undefined;
  /** The label for this ingress rule. */
  label?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_CrossWorkspaceRequestOrigin {
  source?:
    | {
        $case: 'allSourceWorkspaces';
        /** Matches all source workspaces. */
        allSourceWorkspaces: boolean;
      }
    | {
        $case: 'selectedWorkspaces';
        /** Specific source workspace IDs to match. */
        selectedWorkspaces: IngressNetworkPolicy_WorkspaceIdList;
      }
    | undefined;
}

/** A set of registered endpoints, identified by their endpoint IDs. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_Endpoints {
  /** The IDs of the registered endpoints. Must contain at least one endpoint ID. */
  endpointIds?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_IpRanges {
  /** We only support IPv4 and IPv4 CIDR notation for now. */
  ipRanges?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_LakebaseRuntimeDestination {
  /** Must be set to true. */
  allDestinations?: boolean | undefined;
}

/**
 * A <Databricks>-managed partner platform identified by name (e.g., "databricks-slack-app", "powerbi").
 * Customers reference a partner by name; <Databricks> keeps the underlying application
 * identifiers or IP ranges current.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_ManagedClientApplication {
  /** Name of the partner platform. Examples include "databricks-slack-app" and "powerbi". */
  name?: string | undefined;
  /**
   * Partner regions to allow, e.g., ["EastUS", "WestEurope"]. Only supported for partners that
   * connect from published IP ranges; must be empty for partners that connect through a
   * <Databricks>-hosted integration, such as Slack and Microsoft Teams. Each region must belong
   * to the partner named in `name`. Region casing matches the partner's source, so values are
   * stored verbatim, not lowercased.
   */
  regions?: string[] | undefined;
}

/**
 * Configures how requests arriving over private connectivity, such as
 * registered endpoints, are allowed or denied access.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_PrivateAccess {
  /** The restriction mode for private access. */
  restrictionMode?:
    | IngressNetworkPolicy_PrivateAccess_RestrictionMode
    | undefined;
  /**
   * Deny rules are evaluated first. A request matching any deny rule is denied,
   * regardless of allow rules. Only applies when restriction_mode is RESTRICTED_ACCESS.
   */
  denyRules?: IngressNetworkPolicy_PrivateIngressRule[] | undefined;
  /**
   * Allow rules are evaluated after deny rules. A request matching any allow rule is
   * allowed; a request matching no rule is denied by default. Only applies when
   * restriction_mode is RESTRICTED_ACCESS.
   */
  allowRules?: IngressNetworkPolicy_PrivateIngressRule[] | undefined;
}

/**
 * An ingress rule is enforced when a request satisfies all
 * specified attributes — including request origin, destination, and authentication.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_PrivateIngressRule {
  /**
   * The origin the request must match — the private connectivity the request arrives
   * through, for example a specific set of registered endpoints or any endpoint
   * registered to the account. See PrivateRequestOrigin.
   */
  origin?: IngressNetworkPolicy_PrivateRequestOrigin | undefined;
  /**
   * The destination the request must match — the resource being accessed, for example
   * the workspace UI, workspace APIs, or account-level APIs. See RequestDestination.
   */
  destination?: IngressNetworkPolicy_RequestDestination | undefined;
  /**
   * The authenticated identity the request must match. When unset, the rule matches
   * all users and service principals.
   */
  authentication?: IngressNetworkPolicy_Authentication | undefined;
  /** The label for this ingress rule. */
  label?: string | undefined;
}

/**
 * A private access rule matches requests that arrive through a private endpoint, or
 * requests from the Databricks Slack App or Teams App that reach the workspace through
 * Databricks' own network.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_PrivateRequestOrigin {
  source?:
    | {
        $case: 'endpoints';
        /** Matches requests arriving through any of the specified registered endpoints. */
        endpoints: IngressNetworkPolicy_Endpoints;
      }
    | {
        $case: 'allRegisteredEndpoints';
        /**
         * Matches requests arriving through any endpoint registered to the account.
         * Must be set to true when specified.
         */
        allRegisteredEndpoints: boolean;
      }
    | {
        $case: 'azureWorkspacePrivateLink';
        /**
         * Matches requests arriving through the workspace's Azure Private Link (ui-api)
         * endpoints. Can only be used in deny rules of workspace-level network policies.
         * Must be set to true when specified.
         */
        azureWorkspacePrivateLink: boolean;
      }
    | {
        $case: 'allPrivateAccess';
        /**
         * Matches requests arriving over any private connectivity, including registered
         * endpoints and the workspace's Azure Private Link (ui-api) endpoints.
         * Can only be used in deny rules of workspace-level network policies.
         * Must be set to true when specified.
         */
        allPrivateAccess: boolean;
      }
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_PublicAccess {
  restrictionMode?:
    | IngressNetworkPolicy_PublicAccess_RestrictionMode
    | undefined;
  denyRules?: IngressNetworkPolicy_PublicIngressRule[] | undefined;
  allowRules?: IngressNetworkPolicy_PublicIngressRule[] | undefined;
}

/**
 * An ingress rule is enforced when a request satisfies all
 * specified attributes — including request origin, destination, and authentication.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_PublicIngressRule {
  origin?: IngressNetworkPolicy_PublicRequestOrigin | undefined;
  destination?: IngressNetworkPolicy_RequestDestination | undefined;
  authentication?: IngressNetworkPolicy_Authentication | undefined;
  /** The label for this ingress rule. */
  label?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_PublicRequestOrigin {
  source?:
    | {
        $case: 'allIpRanges';
        /** Matches all IPv4 and IPv6 ranges (both public and private). */
        allIpRanges: boolean;
      }
    | {
        $case: 'includedIpRanges';
        /** Will not allow IP ranges with private IPs. */
        includedIpRanges: IngressNetworkPolicy_IpRanges;
      }
    | {
        $case: 'excludedIpRanges';
        /** Excluded means: all public IP ranges except this one. */
        excludedIpRanges: IngressNetworkPolicy_IpRanges;
      }
    | {
        $case: 'managedClientApplication';
        /**
         * A <Databricks>-managed partner platform (e.g., Slack, Power BI), identified by name.
         * OAuth-based partners (e.g., Slack, Microsoft Teams) are matched by their OAuth application
         * and are supported in workspace-attached policies only. IP-based partners are matched by
         * their published ranges and are supported in both workspace-attached policies and the
         * account-policy. Supported in allow rules only.
         */
        managedClientApplication: IngressNetworkPolicy_ManagedClientApplication;
      }
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_RequestDestination {
  /**
   * When true, match all destinations, no other destination fields can be set.
   * When not set or false, at least one specific destination must be provided.
   */
  allDestinations?: boolean | undefined;
  workspaceUi?: IngressNetworkPolicy_WorkspaceUiDestination | undefined;
  workspaceApi?: IngressNetworkPolicy_WorkspaceApiDestination | undefined;
  appsRuntime?: IngressNetworkPolicy_AppsRuntimeDestination | undefined;
  lakebaseRuntime?: IngressNetworkPolicy_LakebaseRuntimeDestination | undefined;
  /**
   * Matches requests to the account console UI.
   * Can only be used in the account-level network policy.
   */
  accountUi?: IngressNetworkPolicy_AccountUiDestination | undefined;
  /**
   * Matches requests to account-level APIs.
   * Can only be used in the account-level network policy.
   */
  accountApi?: IngressNetworkPolicy_AccountApiDestination | undefined;
  /** Account DatabricksOne destination is not supported. */
  accountDatabricksOne?:
    | IngressNetworkPolicy_AccountDatabricksOneDestination
    | undefined;
}

/** Matches workspace-level Databricks API endpoints for an ingress network policy rule. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_WorkspaceApiDestination {
  scopes?: string[] | undefined;
  /** Qualifies the breadth of API access for the listed scopes. See ApiScopeQualifier. */
  scopeQualifier?: IngressNetworkPolicy_ApiScopeQualifier | undefined;
  /**
   * Inverse of `scopes`: matches every API scope EXCEPT those listed here
   * ("allow all except"). Mutually exclusive with `scopes` — a single
   * destination may set at most one of the two.
   */
  excludedScopes?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_WorkspaceIdList {
  workspaceIds?: bigint[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface IngressNetworkPolicy_WorkspaceUiDestination {
  /** Must be set to true. */
  allDestinations?: boolean | undefined;
}

/** Definition of an IP Access list */
export interface IpAccessList {
  /** Universally unique identifier (UUID) of the IP access list. */
  listId?: string | undefined;
  /** Label for the IP access list. This **cannot** be empty. */
  label?: string | undefined;
  ipAddresses?: string[] | undefined;
  /** Total number of IP or CIDR values. */
  addressCount?: number | undefined;
  listType?: IpAccessListType | undefined;
  /** Creation timestamp in milliseconds. */
  createdAt?: bigint | undefined;
  /** User ID of the user who created this list. */
  createdBy?: bigint | undefined;
  /** Update timestamp in milliseconds. */
  updatedAt?: bigint | undefined;
  /** User ID of the user who updated this list. */
  updatedBy?: bigint | undefined;
  /** Specifies whether this IP access list is enabled. */
  enabled?: boolean | undefined;
}

export interface ListAccountIpAccessListsRequest {
  accountId?: string | undefined;
}

/** IP access lists were successfully returned. */
export interface ListAccountIpAccessListsResponse {
  ipAccessLists?: AccountIpAccessList[] | undefined;
}

export interface ListEndpointsRequest {
  /**
   * The parent resource name of the account to list endpoints for.
   * Format: `accounts/{account_id}`.
   */
  parent?: string | undefined;
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

export interface ListEndpointsResponse {
  items?: Endpoint[] | undefined;
  nextPageToken?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ListIpAccessLists {}

/** IP access lists were successfully returned. */
export interface ListIpAccessListsResponse {
  ipAccessLists?: IpAccessList[] | undefined;
}

/** Gets an array of private endpoint rules. */
export interface ListNccPrivateEndpointRulesRequest {
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** Your Network Connectvity Configuration ID. */
  networkConnectivityConfigId?: string | undefined;
  /** Pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

/** The private endpoint rule list was successfully retrieved. */
export interface ListNccPrivateEndpointRulesResponse {
  items?: NccPrivateEndpointRule[] | undefined;
  /** A token that can be used to get the next page of results. If null, there are no more results to show. */
  nextPageToken?: string | undefined;
}

export interface ListNetworkConnectivityConfigsRequest {
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** Pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

/** The network connectivity configuration list was successfully retrieved. */
export interface ListNetworkConnectivityConfigsResponse {
  items?: NetworkConnectivityConfig[] | undefined;
  /** A token that can be used to get the next page of results. If null, there are no more results to show. */
  nextPageToken?: string | undefined;
}

export interface ListNetworkPoliciesRequest {
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** Pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListNetworkPoliciesResponse {
  /** List of network policies. */
  items?: AccountNetworkPolicy[] | undefined;
  /** A token that can be used to get the next page of results. If null, there are no more results to show. */
  nextPageToken?: string | undefined;
}

export interface ListNetworkRequest {
  /** The <Databricks> account ID. */
  accountId?: string | undefined;
}

export interface ListNetworkResponse {
  networks?: Network[] | undefined;
}

export interface ListPrivateAccessSettingsRequest {
  accountId?: string | undefined;
}

export interface ListPrivateAccessSettingsResponse {
  privateAccessSettings?: PrivateAccessSettings[] | undefined;
}

export interface ListPrivateNetworkGatewaysRequest {
  /** The network connectivity configuration containing the gateways. */
  parent?: string | undefined;
  /** An opaque token returned by a previous list request. */
  pageToken?: string | undefined;
}

export interface ListPrivateNetworkGatewaysResponse {
  privateNetworkGateways?: PrivateNetworkGateway[] | undefined;
  /** An opaque token for the next page, or empty when there are no more results. */
  nextPageToken?: string | undefined;
}

export interface ListVpcEndpointRequest {
  accountId?: string | undefined;
}

export interface ListVpcEndpointResponse {
  vpcEndpoints?: VpcEndpoint[] | undefined;
}

/**
 * Properties of the new private endpoint rule.
 * Note that you must approve the endpoint in Azure portal after initialization.
 */
export interface NccPrivateEndpointRule {
  /** The ID of a private endpoint rule. */
  ruleId?: string | undefined;
  /** The ID of a network connectivity configuration, which is the parent resource of this private endpoint rule object. */
  networkConnectivityConfigId?: string | undefined;
  /**
   * The current status of this private endpoint. The private endpoint rules are effective only if the connection state
   * is ESTABLISHED. Remember that you must approve new endpoints on your resources in the Cloud console
   * before they take effect.
   * The possible values are:
   * - PENDING: The endpoint has been created and pending approval.
   * - ESTABLISHED: The endpoint has been approved and is ready to use in your serverless compute resources.
   * - REJECTED: Connection was rejected by the private link resource owner.
   * - DISCONNECTED: Connection was removed by the private link resource owner, the private endpoint becomes informative and should be deleted for clean-up.
   * - EXPIRED: If the endpoint was created but not approved in 14 days, it will be EXPIRED.
   * - CREATING: The endpoint creation is in progress. Once successfully created, the state will transition to PENDING.
   * - CREATE_FAILED: The endpoint creation failed. You can check the error_message field for more details.
   */
  connectionState?:
    | NccPrivateEndpointRule_PrivateLinkConnectionState
    | undefined;
  /**
   * Only used by private endpoints to customer-managed private endpoint services.
   *
   * Domain names of target private link service.
   * When updating this field, the full list of target domain_names must be specified.
   */
  domainNames?: string[] | undefined;
  /** Time in epoch milliseconds when this object was created. */
  creationTime?: bigint | undefined;
  /** Time in epoch milliseconds when this object was updated. */
  updatedTime?: bigint | undefined;
  /** Whether this private endpoint is deactivated. */
  deactivated?: boolean | undefined;
  /** Time in epoch milliseconds when this object was deactivated. */
  deactivatedAt?: bigint | undefined;
  errorMessage?: string | undefined;
  /** The Azure resource ID of the target resource. */
  resourceId?: string | undefined;
  /**
   * Not used by customer-managed private endpoint services.
   *
   * The sub-resource type (group ID) of the target resource.
   * Note that to connect to workspace root storage (root DBFS), you need two endpoints, one for blob and one for dfs.
   */
  groupId?: string | undefined;
  /** The name of the Azure private endpoint resource. */
  endpointName?: string | undefined;
  /** <Databricks> account ID. You can find your account ID from the Accounts Console. */
  accountId?: string | undefined;
  /** The full target AWS endpoint service name that connects to the destination resources of the private endpoint. */
  endpointService?: string | undefined;
  /**
   * Only used by private endpoints towards AWS S3 service.
   *
   * The globally unique S3 bucket names that will be accessed via the VPC endpoint.
   * The bucket names must be in the same region as the NCC/endpoint service.
   * When updating this field, we perform full update on this field. Please ensure a full list of desired
   * resource_names is provided.
   */
  resourceNames?: string[] | undefined;
  /** The AWS VPC endpoint ID. You can use this ID to identify the VPC endpoint created by <Databricks>. */
  vpcEndpointId?: string | undefined;
  /**
   * Update this field to activate/deactivate this private endpoint to allow egress access from
   * serverless compute resources. Only honored for first-party services on each cloud (e.g. AWS S3).
   */
  enabled?: boolean | undefined;
  endpoint?: {$case: 'gcpEndpoint'; gcpEndpoint: GcpEndpoint} | undefined;
}

/**
 * A network configuration registers a customer-managed VPC with <Databricks>. On AWS, it holds the VPC, subnets, and
 * security groups. On Google Cloud, it holds the VPC and subnet in `gcp_network_info`. To deploy a workspace's compute
 * resources into the VPC, pass the `network_id` when you create the workspace. See
 * https://docs.databricks.com/aws/en/security/network/classic/customer-managed-vpc.
 */
export interface Network {
  /** The <Databricks> network configuration ID. */
  networkId?: string | undefined;
  /** The <Databricks> account ID associated with this network configuration. */
  accountId?: string | undefined;
  /**
   * The ID of the workspace that uses this network configuration. It is empty until a workspace uses the network
   * configuration.
   */
  workspaceId?: bigint | undefined;
  /** The ID of the VPC associated with this network configuration. VPC IDs can be used in multiple networks. */
  vpcId?: string | undefined;
  /** IDs of at least two subnets associated with this network. Subnet IDs **cannot** be used in multiple network configurations. */
  subnetIds?: string[] | undefined;
  /** IDs of one to five security groups associated with this network. Security group IDs **cannot** be used in multiple network configurations. */
  securityGroupIds?: string[] | undefined;
  /**
   * The validation status of the network configuration. A new network configuration is `UNATTACHED` until a workspace
   * uses it. `BROKEN` means that `error_messages` lists the validation errors, and `WARNED` means that
   * `warning_messages` lists the warnings.
   */
  vpcStatus?: VpcStatus | undefined;
  /** Array of error messages about the network configuration. */
  errorMessages?: NetworkHealth[] | undefined;
  /** The human-readable name of the network configuration. */
  networkName?: string | undefined;
  /** Time in epoch milliseconds when the network was created. */
  creationTime?: bigint | undefined;
  /** Array of warning messages about the network configuration. */
  warningMessages?: NetworkWarning[] | undefined;
  vpcEndpoints?: NetworkVpcEndpoints | undefined;
  networkInfo?:
    | {
        $case: 'gcpNetworkInfo';
        /** The Google Cloud VPC and subnet that the network configuration registers. */
        gcpNetworkInfo: GcpNetworkInfo;
      }
    | undefined;
}

/** Properties of the new network connectivity configuration. */
export interface NetworkConnectivityConfig {
  /** <Databricks> network connectivity configuration ID. */
  networkConnectivityConfigId?: string | undefined;
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /**
   * The name of the network connectivity configuration. The name can contain alphanumeric characters, hyphens,
   * and underscores. The length must be between 3 and 30 characters. The name must match the regular
   * expression ^[0-9a-zA-Z-_]{3,30}$
   */
  name?: string | undefined;
  /**
   * The region for the network connectivity configuration.
   * Only workspaces in the same region can be attached to the network connectivity configuration.
   */
  region?: string | undefined;
  /** The network connectivity rules that apply to network traffic from your serverless compute resources. */
  egressConfig?:
    | CustomerFacingNetworkConnectivityConfigEgressConfig
    | undefined;
  /** Time in epoch milliseconds when this object was updated. */
  updatedTime?: bigint | undefined;
  /** Time in epoch milliseconds when this object was created. */
  creationTime?: bigint | undefined;
  /**
   * The workspace to which charges for this network connectivity configuration are attributed.
   * The workspace must be active and attached to this network connectivity configuration when set.
   */
  billingWorkspaceId?: bigint | undefined;
}

/**
 * Properties of the new private endpoint rule.
 * Note that for private endpoints towards a VPC endpoint service behind a customer-managed NLB,
 * you must approve the endpoint in AWS console after initialization.
 */
export interface NetworkConnectivityConfigAwsPrivateEndpointRule {
  /** The ID of a private endpoint rule. */
  ruleId?: string | undefined;
  /** The ID of a network connectivity configuration, which is the parent resource of this private endpoint rule object. */
  networkConnectivityConfigId?: string | undefined;
  /** <Databricks> account ID. You can find your account ID from the Accounts Console. */
  accountId?: string | undefined;
  /** The full target AWS endpoint service name that connects to the destination resources of the private endpoint. */
  endpointService?: string | undefined;
  /**
   * Only used by private endpoints towards a VPC endpoint service for customer-managed VPC endpoint service.
   *
   * The target AWS resource FQDNs accessible via the VPC endpoint service.
   * When updating this field, we perform full update on this field. Please ensure a full list of desired domain_names is provided.
   */
  domainNames?: string[] | undefined;
  /**
   * Only used by private endpoints towards AWS S3 service.
   *
   * The globally unique S3 bucket names that will be accessed via the VPC endpoint.
   * The bucket names must be in the same region as the NCC/endpoint service.
   * When updating this field, we perform full update on this field.
   * Please ensure a full list of desired resource_names is provided.
   */
  resourceNames?: string[] | undefined;
  /** The AWS VPC endpoint ID. You can use this ID to identify VPC endpoint created by <Databricks>. */
  vpcEndpointId?: string | undefined;
  /**
   * The current status of this private endpoint. The private endpoint rules are effective only if the connection state
   * is ESTABLISHED. Remember that you must approve new endpoints on your resources in the AWS console
   * before they take effect.
   * The possible values are:
   * - PENDING: The endpoint has been created and pending approval.
   * - ESTABLISHED: The endpoint has been approved and is ready to use in your serverless compute resources.
   * - REJECTED: Connection was rejected by the private link resource owner.
   * - DISCONNECTED: Connection was removed by the private link resource owner, the private endpoint becomes informative and should be deleted for clean-up.
   * - EXPIRED: If the endpoint is created but not approved in 14 days, it is EXPIRED.
   */
  connectionState?:
    | NetworkConnectivityConfigAwsPrivateEndpointRule_PrivateLinkConnectionState
    | undefined;
  /** Time in epoch milliseconds when this object was created. */
  creationTime?: bigint | undefined;
  /** Time in epoch milliseconds when this object was updated. */
  updatedTime?: bigint | undefined;
  /** Whether this private endpoint is deactivated. */
  deactivated?: boolean | undefined;
  /** Time in epoch milliseconds when this object was deactivated. */
  deactivatedAt?: bigint | undefined;
  /**
   * Only used by private endpoints towards an AWS S3 service.
   *
   * Update this field to activate/deactivate this private endpoint to allow egress access from serverless compute resources.
   */
  enabled?: boolean | undefined;
  errorMessage?: string | undefined;
}

/**
 * Properties of the new private endpoint rule.
 * Note that you must approve the endpoint in Azure portal after initialization.
 */
export interface NetworkConnectivityConfigAzurePrivateEndpointRule {
  /** The ID of a private endpoint rule. */
  ruleId?: string | undefined;
  /** The ID of a network connectivity configuration, which is the parent resource of this private endpoint rule object. */
  networkConnectivityConfigId?: string | undefined;
  /** The Azure resource ID of the target resource. */
  resourceId?: string | undefined;
  /**
   * Only used by private endpoints to Azure first-party services.
   *
   * The sub-resource type (group ID) of the target resource.
   * Note that to connect to workspace root storage (root DBFS), you need two endpoints, one for blob and one for dfs.
   */
  groupId?: string | undefined;
  /** The name of the Azure private endpoint resource. */
  endpointName?: string | undefined;
  /**
   * The current status of this private endpoint. The private endpoint rules are effective only if the connection state
   * is ESTABLISHED. Remember that you must approve new endpoints on your resources in the Azure portal
   * before they take effect.
   * The possible values are:
   * - INIT: (deprecated) The endpoint has been created and pending approval.
   * - PENDING: The endpoint has been created and pending approval.
   * - ESTABLISHED: The endpoint has been approved and is ready to use in your serverless compute resources.
   * - REJECTED: Connection was rejected by the private link resource owner.
   * - DISCONNECTED: Connection was removed by the private link resource owner, the private endpoint becomes informative and should be deleted for clean-up.
   * - EXPIRED: If the endpoint was created but not approved in 14 days, it will be EXPIRED.
   */
  connectionState?:
    | NetworkConnectivityConfigAzurePrivateEndpointRule_PrivateLinkConnectionState
    | undefined;
  /** Time in epoch milliseconds when this object was created. */
  creationTime?: bigint | undefined;
  /** Time in epoch milliseconds when this object was updated. */
  updatedTime?: bigint | undefined;
  /** Whether this private endpoint is deactivated. */
  deactivated?: boolean | undefined;
  /** Time in epoch milliseconds when this object was deactivated. */
  deactivatedAt?: bigint | undefined;
  /**
   * Not used by customer-managed private endpoint services.
   *
   * Domain names of target private link service.
   * When updating this field, the full list of target domain_names must be specified.
   */
  domainNames?: string[] | undefined;
  errorMessage?: string | undefined;
}

/**
 * Egress network configurations. Provides network configurations for Databricks -> Customer
 * traffic.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface NetworkConnectivityConfigEgressConfig {}

/** Default rules don't have specific targets. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface NetworkConnectivityConfigEgressConfig_DefaultRule {
  azureServiceEndpointRule?:
    | NetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRule
    | undefined;
  awsStableIpRule?:
    | NetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRule
    | undefined;
}

/** The stable AWS IP CIDR blocks. You can use these to configure the firewall of your resources to allow traffic from your <Databricks> workspace. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface NetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRule {
  /** The list of stable IP CIDR blocks from which <Databricks> network traffic originates when accessing your resources. */
  cidrBlocks?: string[] | undefined;
}

/**
 * The stable Azure service endpoints. You can configure the firewall of your Azure resources
 * to allow traffic from your <Databricks> serverless compute resources.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface NetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRule {
  /** The Azure region in which this service endpoint rule applies.. */
  targetRegion?: string | undefined;
  /** The Azure services to which this service endpoint rule applies to. */
  targetServices?: EgressResourceType[] | undefined;
  /** The list of subnets from which <Databricks> network traffic originates when accessing your Azure resources. */
  subnets?: string[] | undefined;
}

export interface NetworkHealth {
  /** The type of the network validation error. */
  errorType?: string | undefined;
  /** Details of the error. */
  errorMessage?: string | undefined;
}

export interface NetworkVpcEndpoints {
  /** The VPC endpoint ID used by this network to access the Databricks REST API. */
  restApi?: string[] | undefined;
  /** The VPC endpoint ID used by this network to access the <Databricks> secure cluster connectivity relay. */
  dataplaneRelay?: string[] | undefined;
}

export interface NetworkWarning {
  /** The type of the network validation warning. */
  warningType?: string | undefined;
  /** Details of the warning. */
  warningMessage?: string | undefined;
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

/** * */
export interface PrivateAccessSettings {
  /** <Databricks> private access settings ID. */
  privateAccessSettingsId?: string | undefined;
  /** The <Databricks> account ID that hosts the private access settings. */
  accountId?: string | undefined;
  /** The human-readable name of the private access settings object. */
  privateAccessSettingsName?: string | undefined;
  /** The AWS region for workspaces attached to this private access settings object. */
  region?: string | undefined;
  /** Determines if the workspace can be accessed over public internet. For fully private workspaces, you can optionally specify false, but only if you implement both the front-end and the back-end PrivateLink connections. Otherwise, specify true, which means that public access is enabled. */
  publicAccessEnabled?: boolean | undefined;
  /**
   * The private access level controls which VPC endpoints can connect to the UI or API of any workspace that attaches this private access settings object.
   * `ACCOUNT` level access (the default) allows only VPC endpoints that are registered in your <Databricks> account connect to your workspace.
   * `ENDPOINT` level access allows only specified VPC endpoints connect to your workspace. For details, see allowed_vpc_endpoint_ids.
   */
  privateAccessLevel?: PrivateAccessLevel | undefined;
  /**
   * An array of Databricks VPC endpoint IDs. This is the <Databricks> ID that is returned when registering the VPC endpoint configuration in your <Databricks> account. This is not the ID of the VPC endpoint in AWS.
   * Only used when private_access_level is set to ENDPOINT. This is an allow list of VPC endpoints that in your account that can connect to your workspace over AWS PrivateLink.
   * If hybrid access to your workspace is enabled by setting public_access_enabled to true, this control only works for PrivateLink connections. To control how your workspace is accessed via public internet, see IP access lists.
   */
  allowedVpcEndpointIds?: string[] | undefined;
}

/**
 * A private network gateway connects serverless compute to destinations in a
 * customer-managed VPC or VNet.
 */
export interface PrivateNetworkGateway {
  /**
   * The canonical resource name of the gateway, in the form
   * `accounts/{account_id}/network-connectivity-configs/{ncc_id}/private-network-gateways/{gateway_id}`.
   */
  name?: string | undefined;
  /** The human-readable name of the gateway. */
  displayName?: string | undefined;
  /** Exactly one cloud connection must be provided when creating a gateway. */
  cloudConnection?:
    | {
        $case: 'azureCloudConnection';
        /** The Azure connection used by the gateway. */
        azureCloudConnection: PrivateNetworkGateway_AzureCloudConnection;
      }
    | {
        $case: 'awsCloudConnection';
        /** The AWS connection used by the gateway. */
        awsCloudConnection: PrivateNetworkGateway_AwsCloudConnection;
      }
    | undefined;
  /** The destinations routed through this gateway. */
  destinations?: PrivateNetworkGateway_Destination[] | undefined;
  /** The DNS resolvers used for private name resolution. */
  privateDnsResolvers?: PrivateNetworkGateway_PrivateDnsResolver[] | undefined;
  /** The traffic routed through this gateway. */
  trafficMode?: PrivateNetworkGateway_TrafficMode | undefined;
  /** The time when the gateway was created. */
  createTime?: Temporal.Instant | undefined;
  /** The time when the gateway was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /** The current lifecycle state of the gateway. */
  state?: PrivateNetworkGateway_GatewayState | undefined;
  /** The failure reason when the gateway is in the FAILED state. */
  errorMessage?: string | undefined;
  /**
   * The provisioned bandwidth tier for an Azure gateway, in gigabits per second.
   * Required when creating an Azure gateway.
   */
  bandwidthTierGigabitsPerSecond?: number | undefined;
}

/** AWS connection configuration. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PrivateNetworkGateway_AwsCloudConnection {
  /** The subnets where the gateway establishes connectivity. */
  gatewaySubnets?:
    | PrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnet[]
    | undefined;
  /** The IAM role that <Databricks> assumes to manage gateway resources. */
  crossAccountRole?:
    | PrivateNetworkGateway_AwsCloudConnection_CrossAccountRole
    | undefined;
  /** The security groups attached to the gateway network interface. */
  securityGroupIds?: string[] | undefined;
}

/** An AWS subnet used by the gateway. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnet {
  /** The AWS subnet ID. */
  subnetId?: string | undefined;
}

/** A cross-account IAM role used to manage gateway resources. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PrivateNetworkGateway_AwsCloudConnection_CrossAccountRole {
  /** The ARN of the IAM role. */
  roleArn?: string | undefined;
}

/** Azure connection configuration. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PrivateNetworkGateway_AzureCloudConnection {
  /** The subnet where the gateway establishes connectivity. */
  gatewaySubnet?:
    | PrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnet
    | undefined;
}

/** An Azure subnet used by the gateway. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnet {
  /** The full Azure resource ID of the subnet. */
  resourceId?: string | undefined;
}

/** A destination routed through the gateway. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PrivateNetworkGateway_Destination {
  /** The destination type. */
  destinationType?:
    | PrivateNetworkGateway_Destination_DestinationType
    | undefined;
  /** The destination value. */
  value?: string | undefined;
}

/** A private DNS resolver used by the gateway. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PrivateNetworkGateway_PrivateDnsResolver {
  /** The resolver type. */
  resolverType?:
    | PrivateNetworkGateway_PrivateDnsResolver_ResolverType
    | undefined;
  /** The resolver value. */
  value?: string | undefined;
}

export interface PrivateNetworkGatewayOperationMetadata {
  /** The operation performed on the gateway. */
  operationType?:
    | PrivateNetworkGatewayOperationMetadata_OperationType
    | undefined;
}

/** Details required to replace an IP access list. */
export interface ReplaceAccountIpAccessListRequest {
  accountId?: string | undefined;
  /** The ID for the corresponding IP access list */
  listId?: string | undefined;
  /** Label for the IP access list. This **cannot** be empty. */
  label?: string | undefined;
  listType?: AccountIpAccessListType_IpAccessListType | undefined;
  ipAddresses?: string[] | undefined;
  /** Specifies whether this IP access list is enabled. */
  enabled?: boolean | undefined;
}

/** The IP access list was successfully replaced. */
export interface ReplaceAccountIpAccessListResponse {
  ipAccessList?: AccountIpAccessList | undefined;
}

/** Details required to replace an IP access list. */
export interface ReplaceIpAccessListRequest {
  /** The ID for the corresponding IP access list */
  listId?: string | undefined;
  /** Label for the IP access list. This **cannot** be empty. */
  label?: string | undefined;
  listType?: IpAccessListType | undefined;
  ipAddresses?: string[] | undefined;
  /** Specifies whether this IP access list is enabled. */
  enabled?: boolean | undefined;
}

/** The IP access list was successfully replaced. */
export interface ReplaceIpAccessListResponse {
  ipAccessList?: IpAccessList | undefined;
}

/** Details required to update an IP access list. */
export interface UpdateAccountIpAccessListRequest {
  accountId?: string | undefined;
  /** The ID for the corresponding IP access list */
  listId?: string | undefined;
  /** Label for the IP access list. This **cannot** be empty. */
  label?: string | undefined;
  listType?: AccountIpAccessListType_IpAccessListType | undefined;
  ipAddresses?: string[] | undefined;
  /** Specifies whether this IP access list is enabled. */
  enabled?: boolean | undefined;
}

/** The IP access list was successfully updated. */
export interface UpdateAccountIpAccessListResponse {
  ipAccessList?: AccountIpAccessList | undefined;
}

/** Details required to update an IP access list. */
export interface UpdateIpAccessListRequest {
  /** The ID for the corresponding IP access list */
  listId?: string | undefined;
  /** Label for the IP access list. This **cannot** be empty. */
  label?: string | undefined;
  listType?: IpAccessListType | undefined;
  ipAddresses?: string[] | undefined;
  /** Specifies whether this IP access list is enabled. */
  enabled?: boolean | undefined;
}

/** The IP access list was successfully updated. */
export interface UpdateIpAccessListResponse {
  ipAccessList?: IpAccessList | undefined;
}

/** Your Network Connectivity Configuration ID. */
export interface UpdateNccPrivateEndpointRuleRequest {
  /** The ID of a network connectivity configuration, which is the parent resource of this private endpoint rule object. */
  networkConnectivityConfigId?: string | undefined;
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** Your private endpoint rule ID. */
  privateEndpointRuleId?: string | undefined;
  privateEndpointRule?: UpdatePrivateEndpointRule | undefined;
  updateMask?: FieldMask<UpdatePrivateEndpointRule> | undefined;
}

/** Request to update a network connectivity configuration. */
export interface UpdateNetworkConnectivityConfigRequest {
  /** Your <Databricks> account ID. */
  accountId?: string | undefined;
  /** Your Network Connectivity Configuration ID. */
  networkConnectivityConfigId?: string | undefined;
  /** The network connectivity configuration fields to update. */
  networkConnectivityConfig?: NetworkConnectivityConfig | undefined;
  /** Must contain at least one of `name` or `billing_workspace_id`. */
  updateMask?: FieldMask<NetworkConnectivityConfig> | undefined;
}

export interface UpdateNetworkPolicyRequest {
  /** The unique identifier for the network policy. */
  networkPolicyId?: string | undefined;
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** Updated network policy configuration details. */
  networkPolicy?: AccountNetworkPolicy | undefined;
}

export interface UpdatePrivateAccessSettingsRequest {
  /** Properties of the new private access settings object. */
  customerFacingPrivateAccessSettings?: PrivateAccessSettings | undefined;
}

/**
 * Properties of the new private endpoint rule.
 * Note that you must approve the endpoint in Azure portal after initialization.
 */
export interface UpdatePrivateEndpointRule {
  /** The ID of a private endpoint rule. */
  ruleId?: string | undefined;
  /** The ID of a network connectivity configuration, which is the parent resource of this private endpoint rule object. */
  networkConnectivityConfigId?: string | undefined;
  /**
   * The current status of this private endpoint. The private endpoint rules are effective only if the connection state
   * is ESTABLISHED. Remember that you must approve new endpoints on your resources in the Cloud console
   * before they take effect.
   * The possible values are:
   * - PENDING: The endpoint has been created and pending approval.
   * - ESTABLISHED: The endpoint has been approved and is ready to use in your serverless compute resources.
   * - REJECTED: Connection was rejected by the private link resource owner.
   * - DISCONNECTED: Connection was removed by the private link resource owner, the private endpoint becomes informative and should be deleted for clean-up.
   * - EXPIRED: If the endpoint was created but not approved in 14 days, it will be EXPIRED.
   * - CREATING: The endpoint creation is in progress. Once successfully created, the state will transition to PENDING.
   * - CREATE_FAILED: The endpoint creation failed. You can check the error_message field for more details.
   */
  connectionState?:
    | NccPrivateEndpointRule_PrivateLinkConnectionState
    | undefined;
  /**
   * Only used by private endpoints to customer-managed private endpoint services.
   *
   * Domain names of target private link service.
   * When updating this field, the full list of target domain_names must be specified.
   */
  domainNames?: string[] | undefined;
  /** Time in epoch milliseconds when this object was created. */
  creationTime?: bigint | undefined;
  /** Time in epoch milliseconds when this object was updated. */
  updatedTime?: bigint | undefined;
  /** Whether this private endpoint is deactivated. */
  deactivated?: boolean | undefined;
  /** Time in epoch milliseconds when this object was deactivated. */
  deactivatedAt?: bigint | undefined;
  errorMessage?: string | undefined;
  /** The Azure resource ID of the target resource. */
  resourceId?: string | undefined;
  /**
   * Not used by customer-managed private endpoint services.
   *
   * The sub-resource type (group ID) of the target resource.
   * Note that to connect to workspace root storage (root DBFS), you need two endpoints, one for blob and one for dfs.
   */
  groupId?: string | undefined;
  /** The name of the Azure private endpoint resource. */
  endpointName?: string | undefined;
  /** <Databricks> account ID. You can find your account ID from the Accounts Console. */
  accountId?: string | undefined;
  /** The full target AWS endpoint service name that connects to the destination resources of the private endpoint. */
  endpointService?: string | undefined;
  /**
   * Only used by private endpoints towards AWS S3 service.
   *
   * The globally unique S3 bucket names that will be accessed via the VPC endpoint.
   * The bucket names must be in the same region as the NCC/endpoint service.
   * When updating this field, we perform full update on this field. Please ensure a full list of desired
   * resource_names is provided.
   */
  resourceNames?: string[] | undefined;
  /** The AWS VPC endpoint ID. You can use this ID to identify the VPC endpoint created by <Databricks>. */
  vpcEndpointId?: string | undefined;
  /**
   * Update this field to activate/deactivate this private endpoint to allow egress access from
   * serverless compute resources. Only honored for first-party services on each cloud (e.g. AWS S3).
   */
  enabled?: boolean | undefined;
  endpoint?: {$case: 'gcpEndpoint'; gcpEndpoint: GcpEndpoint} | undefined;
}

export interface UpdatePrivateNetworkGatewayRequest {
  /** The gateway containing the desired mutable field values. */
  privateNetworkGateway?: PrivateNetworkGateway | undefined;
  /** The fields to update. */
  updateMask?: FieldMask<PrivateNetworkGateway> | undefined;
}

export interface UpdateWorkspaceNetworkOptionRequest {
  /** Your <Databricks> account ID. You can find your account ID in your <Databricks> accounts console. */
  accountId?: string | undefined;
  /** The workspace ID. */
  workspaceId?: bigint | undefined;
  /** The network option details for the workspace. */
  workspaceNetworkOption?: WorkspaceNetworkOption | undefined;
}

/** * */
export interface VpcEndpoint {
  /** Databricks VPC endpoint ID. This is the <Databricks>-specific name of the VPC endpoint. Do not confuse this with the `aws_vpc_endpoint_id`, which is the ID within AWS of the VPC endpoint. */
  vpcEndpointId?: string | undefined;
  /** The <Databricks> account ID that hosts the VPC endpoint configuration. */
  accountId?: string | undefined;
  /** The human-readable name of the storage configuration. */
  vpcEndpointName?: string | undefined;
  /** The ID of the VPC endpoint object in AWS. */
  awsVpcEndpointId?: string | undefined;
  /** The ID of the <Databricks> [endpoint service](https://docs.aws.amazon.com/vpc/latest/privatelink/endpoint-service.html) that this VPC endpoint is connected to. For a list of endpoint service IDs for each supported AWS region, see the [Databricks PrivateLink documentation](https://docs.databricks.com/administration-guide/cloud-configurations/aws/privatelink.html). */
  awsEndpointServiceId?: string | undefined;
  /**
   * This enumeration represents the type of Databricks VPC endpoint service that was used when creating this VPC endpoint.
   * If the VPC endpoint connects to the <Databricks> control plane for either the front-end connection or the back-end REST API connection, the value is GENERAL_ACCESS.
   * If the VPC endpoint connects to the <Databricks> workspace for the back-end secure cluster connectivity relay, the value is DATAPLANE_RELAY_ACCESS.
   */
  useCase?: VpcEndpointUseCase | undefined;
  /** The AWS region in which this VPC endpoint object exists. */
  region?: string | undefined;
  /** The AWS Account in which the VPC endpoint object exists. */
  awsAccountId?: string | undefined;
  /** The current state (such as `available` or `rejected`) of the VPC endpoint. Derived from AWS. For the full set of values, see [AWS DescribeVpcEndpoint documentation](https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-endpoints.html). */
  state?: string | undefined;
  vpcEndpointInfo?:
    | {
        $case: 'gcpVpcEndpointInfo';
        /**
         * The cloud info of this vpc endpoint.
         * Info for a GCP vpc endpoint.
         */
        gcpVpcEndpointInfo: GcpVpcEndpointInfo;
      }
    | undefined;
}

export interface WorkspaceNetworkOption {
  /**
   * The network policy ID to apply to the workspace. This controls the network access rules
   * for all serverless compute resources in the workspace. Each workspace can only be
   * linked to one policy at a time. If no policy is explicitly assigned,
   * the workspace will use 'default-policy'.
   */
  networkPolicyId?: string | undefined;
  /** The workspace ID. */
  workspaceId?: bigint | undefined;
}

export const unmarshalAccountIpAccessListSchema: z.ZodType<AccountIpAccessList> =
  z
    .object({
      list_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      label: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ip_addresses: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      address_count: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      list_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listId: d.list_id,
      label: d.label,
      ipAddresses: d.ip_addresses,
      addressCount: d.address_count,
      listType: d.list_type,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      enabled: d.enabled,
    }));

export const unmarshalAccountIpAccessListTypeSchema: z.ZodType<AccountIpAccessListType> =
  z.object({});

export const unmarshalAccountNetworkPolicySchema: z.ZodType<AccountNetworkPolicy> =
  z
    .object({
      network_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      egress: z
        .lazy(() => unmarshalEgressNetworkPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      ingress: z
        .lazy(() => unmarshalIngressNetworkPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      ingress_dry_run: z
        .lazy(() => unmarshalIngressNetworkPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      cross_workspace_policy: z
        .lazy(() => unmarshalCrossWorkspacePolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networkPolicyId: d.network_policy_id,
      accountId: d.account_id,
      egress: d.egress,
      ingress: d.ingress,
      ingressDryRun: d.ingress_dry_run,
      crossWorkspacePolicy: d.cross_workspace_policy,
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

export const unmarshalAwsVpcEndpointInfoSchema: z.ZodType<AwsVpcEndpointInfo> =
  z
    .object({
      aws_vpc_endpoint_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_endpoint_service_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      awsVpcEndpointId: d.aws_vpc_endpoint_id,
      awsEndpointServiceId: d.aws_endpoint_service_id,
      awsAccountId: d.aws_account_id,
    }));

export const unmarshalAzurePrivateEndpointInfoSchema: z.ZodType<AzurePrivateEndpointInfo> =
  z
    .object({
      private_endpoint_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_endpoint_resource_guid: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_endpoint_resource_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_link_service_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privateEndpointName: d.private_endpoint_name,
      privateEndpointResourceGuid: d.private_endpoint_resource_guid,
      privateEndpointResourceId: d.private_endpoint_resource_id,
      privateLinkServiceId: d.private_link_service_id,
    }));

export const unmarshalCreateAccountIpAccessListRequestSchema: z.ZodType<CreateAccountIpAccessListRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      label: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      list_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ip_addresses: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      label: d.label,
      listType: d.list_type,
      ipAddresses: d.ip_addresses,
    }));

export const unmarshalCreateAccountIpAccessListResponseSchema: z.ZodType<CreateAccountIpAccessListResponse> =
  z
    .object({
      ip_access_list: z
        .lazy(() => unmarshalAccountIpAccessListSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ipAccessList: d.ip_access_list,
    }));

export const unmarshalCreateEndpointRequestSchema: z.ZodType<CreateEndpointRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint: z
        .lazy(() => unmarshalEndpointSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      endpoint: d.endpoint,
    }));

export const unmarshalCreateIpAccessListRequestSchema: z.ZodType<CreateIpAccessListRequest> =
  z
    .object({
      label: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      list_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ip_addresses: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      label: d.label,
      listType: d.list_type,
      ipAddresses: d.ip_addresses,
    }));

export const unmarshalCreateIpAccessListResponseSchema: z.ZodType<CreateIpAccessListResponse> =
  z
    .object({
      ip_access_list: z
        .lazy(() => unmarshalIpAccessListSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ipAccessList: d.ip_access_list,
    }));

export const unmarshalCreateNccPrivateEndpointRuleRequestSchema: z.ZodType<CreateNccPrivateEndpointRuleRequest> =
  z
    .object({
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_endpoint_rule: z
        .lazy(() => unmarshalCreatePrivateEndpointRuleSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networkConnectivityConfigId: d.network_connectivity_config_id,
      accountId: d.account_id,
      privateEndpointRule: d.private_endpoint_rule,
    }));

export const unmarshalCreateNetworkConnectivityConfigRequestSchema: z.ZodType<CreateNetworkConnectivityConfigRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config: z
        .lazy(() => unmarshalCreateNetworkConnectivityConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      networkConnectivityConfig: d.network_connectivity_config,
    }));

export const unmarshalCreateNetworkConnectivityConfigurationSchema: z.ZodType<CreateNetworkConnectivityConfiguration> =
  z
    .object({
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      egress_config: z
        .lazy(
          () =>
            unmarshalCustomerFacingNetworkConnectivityConfigEgressConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      updated_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      creation_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networkConnectivityConfigId: d.network_connectivity_config_id,
      accountId: d.account_id,
      name: d.name,
      region: d.region,
      egressConfig: d.egress_config,
      updatedTime: d.updated_time,
      creationTime: d.creation_time,
    }));

export const unmarshalCreateNetworkPolicyRequestSchema: z.ZodType<CreateNetworkPolicyRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_policy: z
        .lazy(() => unmarshalAccountNetworkPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      networkPolicy: d.network_policy,
    }));

export const unmarshalCreateNetworkRequestSchema: z.ZodType<CreateNetworkRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      vpc_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      subnet_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      security_group_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      vpc_endpoints: z
        .lazy(() => unmarshalNetworkVpcEndpointsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_network_info: z
        .lazy(() => unmarshalGcpNetworkInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      networkName: d.network_name,
      vpcId: d.vpc_id,
      subnetIds: d.subnet_ids,
      securityGroupIds: d.security_group_ids,
      vpcEndpoints: d.vpc_endpoints,
      gcpNetworkInfo: d.gcp_network_info,
    }));

export const unmarshalCreatePrivateAccessSettingsRequestSchema: z.ZodType<CreatePrivateAccessSettingsRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_access_settings_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      public_access_enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      private_access_level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      allowed_vpc_endpoint_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      privateAccessSettingsName: d.private_access_settings_name,
      region: d.region,
      publicAccessEnabled: d.public_access_enabled,
      privateAccessLevel: d.private_access_level,
      allowedVpcEndpointIds: d.allowed_vpc_endpoint_ids,
    }));

export const unmarshalCreatePrivateEndpointRuleSchema: z.ZodType<CreatePrivateEndpointRule> =
  z
    .object({
      rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      domain_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      creation_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      deactivated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      deactivated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      error_message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      group_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_service: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      vpc_endpoint_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      gcp_endpoint: z
        .lazy(() => unmarshalGcpEndpointSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ruleId: d.rule_id,
      networkConnectivityConfigId: d.network_connectivity_config_id,
      connectionState: d.connection_state,
      domainNames: d.domain_names,
      creationTime: d.creation_time,
      updatedTime: d.updated_time,
      deactivated: d.deactivated,
      deactivatedAt: d.deactivated_at,
      errorMessage: d.error_message,
      resourceId: d.resource_id,
      groupId: d.group_id,
      endpointName: d.endpoint_name,
      accountId: d.account_id,
      endpointService: d.endpoint_service,
      resourceNames: d.resource_names,
      vpcEndpointId: d.vpc_endpoint_id,
      enabled: d.enabled,
      endpoint:
        d.gcp_endpoint !== undefined
          ? {$case: 'gcpEndpoint' as const, gcpEndpoint: d.gcp_endpoint}
          : undefined,
    }));

export const unmarshalCreatePrivateNetworkGatewayRequestSchema: z.ZodType<CreatePrivateNetworkGatewayRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_network_gateway: z
        .lazy(() => unmarshalPrivateNetworkGatewaySchema)
        .nullish()
        .transform(v => v ?? undefined),
      request_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      privateNetworkGateway: d.private_network_gateway,
      requestId: d.request_id,
    }));

export const unmarshalCreateVpcEndpointRequestSchema: z.ZodType<CreateVpcEndpointRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      vpc_endpoint_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_vpc_endpoint_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      gcp_vpc_endpoint_info: z
        .lazy(() => unmarshalGcpVpcEndpointInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      vpcEndpointName: d.vpc_endpoint_name,
      region: d.region,
      awsVpcEndpointId: d.aws_vpc_endpoint_id,
      vpcEndpointInfo:
        d.gcp_vpc_endpoint_info !== undefined
          ? {
              $case: 'gcpVpcEndpointInfo' as const,
              gcpVpcEndpointInfo: d.gcp_vpc_endpoint_info,
            }
          : undefined,
    }));

export const unmarshalCrossWorkspacePolicySchema: z.ZodType<CrossWorkspacePolicy> =
  z
    .object({
      restriction_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      allow_rules: z
        .array(
          z.lazy(() => unmarshalCrossWorkspacePolicy_CrossWorkspaceRuleSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      deny_rules: z
        .array(
          z.lazy(() => unmarshalCrossWorkspacePolicy_CrossWorkspaceRuleSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      restrictionMode: d.restriction_mode,
      allowRules: d.allow_rules,
      denyRules: d.deny_rules,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCrossWorkspacePolicy_CrossWorkspaceRuleSchema: z.ZodType<CrossWorkspacePolicy_CrossWorkspaceRule> =
  z
    .object({
      source_workspaces: z
        .lazy(() => unmarshalCrossWorkspacePolicy_SourceWorkspacesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      destination_workspaces: z
        .lazy(() => unmarshalCrossWorkspacePolicy_DestinationWorkspacesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      destination_scope: z
        .lazy(() => unmarshalIngressNetworkPolicy_RequestDestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      authentication: z
        .lazy(() => unmarshalIngressNetworkPolicy_AuthenticationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      label: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sourceWorkspaces: d.source_workspaces,
      destinationWorkspaces: d.destination_workspaces,
      destinationScope: d.destination_scope,
      authentication: d.authentication,
      label: d.label,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCrossWorkspacePolicy_DestinationWorkspacesSchema: z.ZodType<CrossWorkspacePolicy_DestinationWorkspaces> =
  z
    .object({
      all_workspaces: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      selected_workspaces: z
        .lazy(() => unmarshalCrossWorkspacePolicy_WorkspaceIdListSchema)
        .nullish()
        .transform(v => v ?? undefined),
      attached_workspaces: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.all_workspaces, d.selected_workspaces, d.attached_workspaces].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'CrossWorkspacePolicy_DestinationWorkspaces.Destination: multiple oneof members set',
      }
    )
    .transform(d => ({
      destination:
        d.all_workspaces !== undefined
          ? {$case: 'allWorkspaces' as const, allWorkspaces: d.all_workspaces}
          : d.selected_workspaces !== undefined
            ? {
                $case: 'selectedWorkspaces' as const,
                selectedWorkspaces: d.selected_workspaces,
              }
            : d.attached_workspaces !== undefined
              ? {
                  $case: 'attachedWorkspaces' as const,
                  attachedWorkspaces: d.attached_workspaces,
                }
              : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCrossWorkspacePolicy_SourceWorkspacesSchema: z.ZodType<CrossWorkspacePolicy_SourceWorkspaces> =
  z
    .object({
      all_workspaces: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      selected_workspaces: z
        .lazy(() => unmarshalCrossWorkspacePolicy_WorkspaceIdListSchema)
        .nullish()
        .transform(v => v ?? undefined),
      attached_workspaces: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.all_workspaces, d.selected_workspaces, d.attached_workspaces].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'CrossWorkspacePolicy_SourceWorkspaces.Source: multiple oneof members set',
      }
    )
    .transform(d => ({
      source:
        d.all_workspaces !== undefined
          ? {$case: 'allWorkspaces' as const, allWorkspaces: d.all_workspaces}
          : d.selected_workspaces !== undefined
            ? {
                $case: 'selectedWorkspaces' as const,
                selectedWorkspaces: d.selected_workspaces,
              }
            : d.attached_workspaces !== undefined
              ? {
                  $case: 'attachedWorkspaces' as const,
                  attachedWorkspaces: d.attached_workspaces,
                }
              : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCrossWorkspacePolicy_WorkspaceIdListSchema: z.ZodType<CrossWorkspacePolicy_WorkspaceIdList> =
  z
    .object({
      workspace_ids: z
        .array(
          z
            .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
            .transform(v => BigInt(v))
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceIds: d.workspace_ids,
    }));

export const unmarshalCustomerFacingNetworkConnectivityConfigEgressConfigSchema: z.ZodType<CustomerFacingNetworkConnectivityConfigEgressConfig> =
  z
    .object({
      default_rules: z
        .lazy(
          () => unmarshalNetworkConnectivityConfigEgressConfig_DefaultRuleSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      target_rules: z
        .lazy(
          () =>
            unmarshalCustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRuleSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      defaultRules: d.default_rules,
      targetRules: d.target_rules,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRuleSchema: z.ZodType<CustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRule> =
  z
    .object({
      azure_private_endpoint_rules: z
        .array(
          z.lazy(
            () =>
              unmarshalNetworkConnectivityConfigAzurePrivateEndpointRuleSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      aws_private_endpoint_rules: z
        .array(
          z.lazy(
            () => unmarshalNetworkConnectivityConfigAwsPrivateEndpointRuleSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      azurePrivateEndpointRules: d.azure_private_endpoint_rules,
      awsPrivateEndpointRules: d.aws_private_endpoint_rules,
    }));

export const unmarshalDeleteAccountIpAccessListRequestSchema: z.ZodType<DeleteAccountIpAccessListRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      list_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      listId: d.list_id,
    }));

export const unmarshalDeleteAccountIpAccessListResponseSchema: z.ZodType<DeleteAccountIpAccessListResponse> =
  z.object({});

export const unmarshalDeleteEndpointRequestSchema: z.ZodType<DeleteEndpointRequest> =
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

export const unmarshalDeleteIpAccessListRequestSchema: z.ZodType<DeleteIpAccessListRequest> =
  z
    .object({
      list_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listId: d.list_id,
    }));

export const unmarshalDeleteIpAccessListResponseSchema: z.ZodType<DeleteIpAccessListResponse> =
  z.object({});

export const unmarshalDeleteNccPrivateEndpointRuleRequestSchema: z.ZodType<DeleteNccPrivateEndpointRuleRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_endpoint_rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      networkConnectivityConfigId: d.network_connectivity_config_id,
      privateEndpointRuleId: d.private_endpoint_rule_id,
    }));

export const unmarshalDeleteNetworkConnectivityConfigRequestSchema: z.ZodType<DeleteNetworkConnectivityConfigRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      networkConnectivityConfigId: d.network_connectivity_config_id,
    }));

export const unmarshalDeleteNetworkPolicyRequestSchema: z.ZodType<DeleteNetworkPolicyRequest> =
  z
    .object({
      network_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networkPolicyId: d.network_policy_id,
      accountId: d.account_id,
    }));

export const unmarshalDeleteNetworkRequestSchema: z.ZodType<DeleteNetworkRequest> =
  z
    .object({
      network_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networkId: d.network_id,
      accountId: d.account_id,
    }));

export const unmarshalDeletePrivateAccessSettingsRequestSchema: z.ZodType<DeletePrivateAccessSettingsRequest> =
  z
    .object({
      private_access_settings_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privateAccessSettingsId: d.private_access_settings_id,
      accountId: d.account_id,
    }));

export const unmarshalDeletePrivateNetworkGatewayRequestSchema: z.ZodType<DeletePrivateNetworkGatewayRequest> =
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

export const unmarshalDeleteVpcEndpointRequestSchema: z.ZodType<DeleteVpcEndpointRequest> =
  z
    .object({
      vpc_endpoint_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      vpcEndpointId: d.vpc_endpoint_id,
      accountId: d.account_id,
    }));

export const unmarshalEgressNetworkPolicySchema: z.ZodType<EgressNetworkPolicy> =
  z
    .object({
      network_access: z
        .lazy(() => unmarshalEgressNetworkPolicy_NetworkAccessPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networkAccess: d.network_access,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalEgressNetworkPolicy_NetworkAccessPolicySchema: z.ZodType<EgressNetworkPolicy_NetworkAccessPolicy> =
  z
    .object({
      restriction_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      allowed_internet_destinations: z
        .array(
          z.lazy(
            () =>
              unmarshalEgressNetworkPolicy_NetworkAccessPolicy_InternetDestinationSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      allowed_storage_destinations: z
        .array(
          z.lazy(
            () =>
              unmarshalEgressNetworkPolicy_NetworkAccessPolicy_StorageDestinationSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      policy_enforcement: z
        .lazy(
          () =>
            unmarshalEgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcementSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      blocked_internet_destinations: z
        .array(
          z.lazy(
            () =>
              unmarshalEgressNetworkPolicy_NetworkAccessPolicy_InternetDestinationSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      allowed_databricks_destinations: z
        .array(
          z.lazy(
            () =>
              unmarshalEgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestinationSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      restrictionMode: d.restriction_mode,
      allowedInternetDestinations: d.allowed_internet_destinations,
      allowedStorageDestinations: d.allowed_storage_destinations,
      policyEnforcement: d.policy_enforcement,
      blockedInternetDestinations: d.blocked_internet_destinations,
      allowedDatabricksDestinations: d.allowed_databricks_destinations,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalEgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestinationSchema: z.ZodType<EgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestination> =
  z
    .object({
      workspace_ids: z
        .array(
          z
            .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
            .transform(v => BigInt(v))
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceIds: d.workspace_ids,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalEgressNetworkPolicy_NetworkAccessPolicy_InternetDestinationSchema: z.ZodType<EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination> =
  z
    .object({
      destination: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      internet_destination_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      destination: d.destination,
      internetDestinationType: d.internet_destination_type,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalEgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcementSchema: z.ZodType<EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement> =
  z
    .object({
      enforcement_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dry_run_mode_product_filter: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      enforcementMode: d.enforcement_mode,
      dryRunModeProductFilter: d.dry_run_mode_product_filter,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalEgressNetworkPolicy_NetworkAccessPolicy_StorageDestinationSchema: z.ZodType<EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination> =
  z
    .object({
      bucket_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_destination_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      azure_storage_account: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      azure_storage_service: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      bucketName: d.bucket_name,
      region: d.region,
      storageDestinationType: d.storage_destination_type,
      azureStorageAccount: d.azure_storage_account,
      azureStorageService: d.azure_storage_service,
    }));

export const unmarshalEndpointSchema: z.ZodType<Endpoint> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    endpoint_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    account_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    use_case: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    region: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    azure_private_endpoint_info: z
      .lazy(() => unmarshalAzurePrivateEndpointInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    aws_vpc_endpoint_info: z
      .lazy(() => unmarshalAwsVpcEndpointInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    gcp_psc_endpoint_info: z
      .lazy(() => unmarshalGcpPscEndpointInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.azure_private_endpoint_info,
        d.aws_vpc_endpoint_info,
        d.gcp_psc_endpoint_info,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'Endpoint.EndpointInfo: multiple oneof members set'}
  )
  .transform(d => ({
    name: d.name,
    endpointId: d.endpoint_id,
    accountId: d.account_id,
    displayName: d.display_name,
    useCase: d.use_case,
    region: d.region,
    state: d.state,
    endpointInfo:
      d.azure_private_endpoint_info !== undefined
        ? {
            $case: 'azurePrivateEndpointInfo' as const,
            azurePrivateEndpointInfo: d.azure_private_endpoint_info,
          }
        : d.aws_vpc_endpoint_info !== undefined
          ? {
              $case: 'awsVpcEndpointInfo' as const,
              awsVpcEndpointInfo: d.aws_vpc_endpoint_info,
            }
          : d.gcp_psc_endpoint_info !== undefined
            ? {
                $case: 'gcpPscEndpointInfo' as const,
                gcpPscEndpointInfo: d.gcp_psc_endpoint_info,
              }
            : undefined,
    createTime: d.create_time,
  }));

export const unmarshalEndpointUseCaseSchema: z.ZodType<EndpointUseCase> =
  z.object({});

export const unmarshalGcpEndpointSchema: z.ZodType<GcpEndpoint> = z
  .object({
    psc_endpoint_uri: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    service_attachment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    google_api_endpoints: z
      .lazy(() => unmarshalGoogleApiEndpointsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    all_vpc_sc_services: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.service_attachment,
        d.google_api_endpoints,
        d.all_vpc_sc_services,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'GcpEndpoint.TargetServices: multiple oneof members set'}
  )
  .transform(d => ({
    pscEndpointUri: d.psc_endpoint_uri,
    targetServices:
      d.service_attachment !== undefined
        ? {
            $case: 'serviceAttachment' as const,
            serviceAttachment: d.service_attachment,
          }
        : d.google_api_endpoints !== undefined
          ? {
              $case: 'googleApiEndpoints' as const,
              googleApiEndpoints: d.google_api_endpoints,
            }
          : d.all_vpc_sc_services !== undefined
            ? {
                $case: 'allVpcScServices' as const,
                allVpcScServices: d.all_vpc_sc_services,
              }
            : undefined,
  }));

export const unmarshalGcpNetworkInfoSchema: z.ZodType<GcpNetworkInfo> = z
  .object({
    network_project_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    vpc_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subnet_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subnet_region: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pod_ip_range_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    service_ip_range_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    networkProjectId: d.network_project_id,
    vpcId: d.vpc_id,
    subnetId: d.subnet_id,
    subnetRegion: d.subnet_region,
    podIpRangeName: d.pod_ip_range_name,
    serviceIpRangeName: d.service_ip_range_name,
  }));

export const unmarshalGcpPscEndpointInfoSchema: z.ZodType<GcpPscEndpointInfo> =
  z
    .object({
      psc_connection_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      project_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      psc_endpoint: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_attachment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pscConnectionId: d.psc_connection_id,
      projectId: d.project_id,
      pscEndpoint: d.psc_endpoint,
      endpointRegion: d.endpoint_region,
      serviceAttachmentId: d.service_attachment_id,
    }));

export const unmarshalGcpVpcEndpointInfoSchema: z.ZodType<GcpVpcEndpointInfo> =
  z
    .object({
      psc_connection_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      project_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      psc_endpoint_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_attachment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pscConnectionId: d.psc_connection_id,
      projectId: d.project_id,
      pscEndpointName: d.psc_endpoint_name,
      endpointRegion: d.endpoint_region,
      serviceAttachmentId: d.service_attachment_id,
    }));

export const unmarshalGetAccountIpAccessListRequestSchema: z.ZodType<GetAccountIpAccessListRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      list_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      listId: d.list_id,
    }));

export const unmarshalGetAccountIpAccessListResponseSchema: z.ZodType<GetAccountIpAccessListResponse> =
  z
    .object({
      ip_access_list: z
        .lazy(() => unmarshalAccountIpAccessListSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ipAccessList: d.ip_access_list,
    }));

export const unmarshalGetEndpointRequestSchema: z.ZodType<GetEndpointRequest> =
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

export const unmarshalGetIpAccessListRequestSchema: z.ZodType<GetIpAccessListRequest> =
  z
    .object({
      list_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listId: d.list_id,
    }));

export const unmarshalGetIpAccessListResponseSchema: z.ZodType<GetIpAccessListResponse> =
  z
    .object({
      ip_access_list: z
        .lazy(() => unmarshalIpAccessListSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ipAccessList: d.ip_access_list,
    }));

export const unmarshalGetNccPrivateEndpointRuleRequestSchema: z.ZodType<GetNccPrivateEndpointRuleRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_endpoint_rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      networkConnectivityConfigId: d.network_connectivity_config_id,
      privateEndpointRuleId: d.private_endpoint_rule_id,
    }));

export const unmarshalGetNetworkConnectivityConfigRequestSchema: z.ZodType<GetNetworkConnectivityConfigRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      networkConnectivityConfigId: d.network_connectivity_config_id,
    }));

export const unmarshalGetNetworkPolicyRequestSchema: z.ZodType<GetNetworkPolicyRequest> =
  z
    .object({
      network_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networkPolicyId: d.network_policy_id,
      accountId: d.account_id,
    }));

export const unmarshalGetNetworkRequestSchema: z.ZodType<GetNetworkRequest> = z
  .object({
    network_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    account_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    networkId: d.network_id,
    accountId: d.account_id,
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

export const unmarshalGetPrivateAccessSettingsRequestSchema: z.ZodType<GetPrivateAccessSettingsRequest> =
  z
    .object({
      private_access_settings_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privateAccessSettingsId: d.private_access_settings_id,
      accountId: d.account_id,
    }));

export const unmarshalGetPrivateNetworkGatewayRequestSchema: z.ZodType<GetPrivateNetworkGatewayRequest> =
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

export const unmarshalGetVpcEndpointRequestSchema: z.ZodType<GetVpcEndpointRequest> =
  z
    .object({
      vpc_endpoint_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      vpcEndpointId: d.vpc_endpoint_id,
      accountId: d.account_id,
    }));

export const unmarshalGetWorkspaceNetworkOptionRequestSchema: z.ZodType<GetWorkspaceNetworkOptionRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      workspaceId: d.workspace_id,
    }));

export const unmarshalGoogleApiEndpointsSchema: z.ZodType<GoogleApiEndpoints> =
  z
    .object({
      endpoints: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      endpoints: d.endpoints,
    }));

export const unmarshalIngressNetworkPolicySchema: z.ZodType<IngressNetworkPolicy> =
  z
    .object({
      public_access: z
        .lazy(() => unmarshalIngressNetworkPolicy_PublicAccessSchema)
        .nullish()
        .transform(v => v ?? undefined),
      private_access: z
        .lazy(() => unmarshalIngressNetworkPolicy_PrivateAccessSchema)
        .nullish()
        .transform(v => v ?? undefined),
      cross_workspace_access: z
        .lazy(() => unmarshalIngressNetworkPolicy_CrossWorkspaceAccessSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      publicAccess: d.public_access,
      privateAccess: d.private_access,
      crossWorkspaceAccess: d.cross_workspace_access,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_AccountApiDestinationSchema: z.ZodType<IngressNetworkPolicy_AccountApiDestination> =
  z
    .object({
      scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      scope_qualifier: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scopes: d.scopes,
      scopeQualifier: d.scope_qualifier,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_AccountDatabricksOneDestinationSchema: z.ZodType<IngressNetworkPolicy_AccountDatabricksOneDestination> =
  z
    .object({
      all_destinations: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      allDestinations: d.all_destinations,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_AccountUiDestinationSchema: z.ZodType<IngressNetworkPolicy_AccountUiDestination> =
  z
    .object({
      all_destinations: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      allDestinations: d.all_destinations,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_AppsRuntimeDestinationSchema: z.ZodType<IngressNetworkPolicy_AppsRuntimeDestination> =
  z
    .object({
      all_destinations: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      allDestinations: d.all_destinations,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_AuthenticationSchema: z.ZodType<IngressNetworkPolicy_Authentication> =
  z
    .object({
      identity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      identities: z
        .array(
          z.lazy(
            () => unmarshalIngressNetworkPolicy_AuthenticationIdentitySchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      identityType: d.identity_type,
      identities: d.identities,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_AuthenticationIdentitySchema: z.ZodType<IngressNetworkPolicy_AuthenticationIdentity> =
  z
    .object({
      principal_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      principalType: d.principal_type,
      principalId: d.principal_id,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_CrossWorkspaceAccessSchema: z.ZodType<IngressNetworkPolicy_CrossWorkspaceAccess> =
  z
    .object({
      restriction_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      deny_rules: z
        .array(
          z.lazy(
            () => unmarshalIngressNetworkPolicy_CrossWorkspaceIngressRuleSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      allow_rules: z
        .array(
          z.lazy(
            () => unmarshalIngressNetworkPolicy_CrossWorkspaceIngressRuleSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      restrictionMode: d.restriction_mode,
      denyRules: d.deny_rules,
      allowRules: d.allow_rules,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_CrossWorkspaceIngressRuleSchema: z.ZodType<IngressNetworkPolicy_CrossWorkspaceIngressRule> =
  z
    .object({
      origin: z
        .lazy(
          () => unmarshalIngressNetworkPolicy_CrossWorkspaceRequestOriginSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      destination: z
        .lazy(() => unmarshalIngressNetworkPolicy_RequestDestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      authentication: z
        .lazy(() => unmarshalIngressNetworkPolicy_AuthenticationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      label: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      origin: d.origin,
      destination: d.destination,
      authentication: d.authentication,
      label: d.label,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_CrossWorkspaceRequestOriginSchema: z.ZodType<IngressNetworkPolicy_CrossWorkspaceRequestOrigin> =
  z
    .object({
      all_source_workspaces: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      selected_workspaces: z
        .lazy(() => unmarshalIngressNetworkPolicy_WorkspaceIdListSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.all_source_workspaces, d.selected_workspaces].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'IngressNetworkPolicy_CrossWorkspaceRequestOrigin.Source: multiple oneof members set',
      }
    )
    .transform(d => ({
      source:
        d.all_source_workspaces !== undefined
          ? {
              $case: 'allSourceWorkspaces' as const,
              allSourceWorkspaces: d.all_source_workspaces,
            }
          : d.selected_workspaces !== undefined
            ? {
                $case: 'selectedWorkspaces' as const,
                selectedWorkspaces: d.selected_workspaces,
              }
            : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_EndpointsSchema: z.ZodType<IngressNetworkPolicy_Endpoints> =
  z
    .object({
      endpoint_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      endpointIds: d.endpoint_ids,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_IpRangesSchema: z.ZodType<IngressNetworkPolicy_IpRanges> =
  z
    .object({
      ip_ranges: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ipRanges: d.ip_ranges,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_LakebaseRuntimeDestinationSchema: z.ZodType<IngressNetworkPolicy_LakebaseRuntimeDestination> =
  z
    .object({
      all_destinations: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      allDestinations: d.all_destinations,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_ManagedClientApplicationSchema: z.ZodType<IngressNetworkPolicy_ManagedClientApplication> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      regions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      regions: d.regions,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_PrivateAccessSchema: z.ZodType<IngressNetworkPolicy_PrivateAccess> =
  z
    .object({
      restriction_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      deny_rules: z
        .array(
          z.lazy(() => unmarshalIngressNetworkPolicy_PrivateIngressRuleSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      allow_rules: z
        .array(
          z.lazy(() => unmarshalIngressNetworkPolicy_PrivateIngressRuleSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      restrictionMode: d.restriction_mode,
      denyRules: d.deny_rules,
      allowRules: d.allow_rules,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_PrivateIngressRuleSchema: z.ZodType<IngressNetworkPolicy_PrivateIngressRule> =
  z
    .object({
      origin: z
        .lazy(() => unmarshalIngressNetworkPolicy_PrivateRequestOriginSchema)
        .nullish()
        .transform(v => v ?? undefined),
      destination: z
        .lazy(() => unmarshalIngressNetworkPolicy_RequestDestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      authentication: z
        .lazy(() => unmarshalIngressNetworkPolicy_AuthenticationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      label: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      origin: d.origin,
      destination: d.destination,
      authentication: d.authentication,
      label: d.label,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_PrivateRequestOriginSchema: z.ZodType<IngressNetworkPolicy_PrivateRequestOrigin> =
  z
    .object({
      endpoints: z
        .lazy(() => unmarshalIngressNetworkPolicy_EndpointsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      all_registered_endpoints: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      azure_workspace_private_link: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      all_private_access: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.endpoints,
          d.all_registered_endpoints,
          d.azure_workspace_private_link,
          d.all_private_access,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'IngressNetworkPolicy_PrivateRequestOrigin.Source: multiple oneof members set',
      }
    )
    .transform(d => ({
      source:
        d.endpoints !== undefined
          ? {$case: 'endpoints' as const, endpoints: d.endpoints}
          : d.all_registered_endpoints !== undefined
            ? {
                $case: 'allRegisteredEndpoints' as const,
                allRegisteredEndpoints: d.all_registered_endpoints,
              }
            : d.azure_workspace_private_link !== undefined
              ? {
                  $case: 'azureWorkspacePrivateLink' as const,
                  azureWorkspacePrivateLink: d.azure_workspace_private_link,
                }
              : d.all_private_access !== undefined
                ? {
                    $case: 'allPrivateAccess' as const,
                    allPrivateAccess: d.all_private_access,
                  }
                : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_PublicAccessSchema: z.ZodType<IngressNetworkPolicy_PublicAccess> =
  z
    .object({
      restriction_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      deny_rules: z
        .array(
          z.lazy(() => unmarshalIngressNetworkPolicy_PublicIngressRuleSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      allow_rules: z
        .array(
          z.lazy(() => unmarshalIngressNetworkPolicy_PublicIngressRuleSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      restrictionMode: d.restriction_mode,
      denyRules: d.deny_rules,
      allowRules: d.allow_rules,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_PublicIngressRuleSchema: z.ZodType<IngressNetworkPolicy_PublicIngressRule> =
  z
    .object({
      origin: z
        .lazy(() => unmarshalIngressNetworkPolicy_PublicRequestOriginSchema)
        .nullish()
        .transform(v => v ?? undefined),
      destination: z
        .lazy(() => unmarshalIngressNetworkPolicy_RequestDestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      authentication: z
        .lazy(() => unmarshalIngressNetworkPolicy_AuthenticationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      label: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      origin: d.origin,
      destination: d.destination,
      authentication: d.authentication,
      label: d.label,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_PublicRequestOriginSchema: z.ZodType<IngressNetworkPolicy_PublicRequestOrigin> =
  z
    .object({
      all_ip_ranges: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      included_ip_ranges: z
        .lazy(() => unmarshalIngressNetworkPolicy_IpRangesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      excluded_ip_ranges: z
        .lazy(() => unmarshalIngressNetworkPolicy_IpRangesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      managed_client_application: z
        .lazy(
          () => unmarshalIngressNetworkPolicy_ManagedClientApplicationSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.all_ip_ranges,
          d.included_ip_ranges,
          d.excluded_ip_ranges,
          d.managed_client_application,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'IngressNetworkPolicy_PublicRequestOrigin.Source: multiple oneof members set',
      }
    )
    .transform(d => ({
      source:
        d.all_ip_ranges !== undefined
          ? {$case: 'allIpRanges' as const, allIpRanges: d.all_ip_ranges}
          : d.included_ip_ranges !== undefined
            ? {
                $case: 'includedIpRanges' as const,
                includedIpRanges: d.included_ip_ranges,
              }
            : d.excluded_ip_ranges !== undefined
              ? {
                  $case: 'excludedIpRanges' as const,
                  excludedIpRanges: d.excluded_ip_ranges,
                }
              : d.managed_client_application !== undefined
                ? {
                    $case: 'managedClientApplication' as const,
                    managedClientApplication: d.managed_client_application,
                  }
                : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_RequestDestinationSchema: z.ZodType<IngressNetworkPolicy_RequestDestination> =
  z
    .object({
      all_destinations: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      workspace_ui: z
        .lazy(() => unmarshalIngressNetworkPolicy_WorkspaceUiDestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      workspace_api: z
        .lazy(() => unmarshalIngressNetworkPolicy_WorkspaceApiDestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      apps_runtime: z
        .lazy(() => unmarshalIngressNetworkPolicy_AppsRuntimeDestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      lakebase_runtime: z
        .lazy(
          () => unmarshalIngressNetworkPolicy_LakebaseRuntimeDestinationSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      account_ui: z
        .lazy(() => unmarshalIngressNetworkPolicy_AccountUiDestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      account_api: z
        .lazy(() => unmarshalIngressNetworkPolicy_AccountApiDestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      account_databricks_one: z
        .lazy(
          () =>
            unmarshalIngressNetworkPolicy_AccountDatabricksOneDestinationSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      allDestinations: d.all_destinations,
      workspaceUi: d.workspace_ui,
      workspaceApi: d.workspace_api,
      appsRuntime: d.apps_runtime,
      lakebaseRuntime: d.lakebase_runtime,
      accountUi: d.account_ui,
      accountApi: d.account_api,
      accountDatabricksOne: d.account_databricks_one,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_WorkspaceApiDestinationSchema: z.ZodType<IngressNetworkPolicy_WorkspaceApiDestination> =
  z
    .object({
      scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      scope_qualifier: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      excluded_scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scopes: d.scopes,
      scopeQualifier: d.scope_qualifier,
      excludedScopes: d.excluded_scopes,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_WorkspaceIdListSchema: z.ZodType<IngressNetworkPolicy_WorkspaceIdList> =
  z
    .object({
      workspace_ids: z
        .array(
          z
            .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
            .transform(v => BigInt(v))
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceIds: d.workspace_ids,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalIngressNetworkPolicy_WorkspaceUiDestinationSchema: z.ZodType<IngressNetworkPolicy_WorkspaceUiDestination> =
  z
    .object({
      all_destinations: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      allDestinations: d.all_destinations,
    }));

export const unmarshalIpAccessListSchema: z.ZodType<IpAccessList> = z
  .object({
    list_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    label: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ip_addresses: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    address_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    list_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    listId: d.list_id,
    label: d.label,
    ipAddresses: d.ip_addresses,
    addressCount: d.address_count,
    listType: d.list_type,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    enabled: d.enabled,
  }));

export const unmarshalListAccountIpAccessListsRequestSchema: z.ZodType<ListAccountIpAccessListsRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
    }));

export const unmarshalListAccountIpAccessListsResponseSchema: z.ZodType<ListAccountIpAccessListsResponse> =
  z
    .object({
      ip_access_lists: z
        .array(z.lazy(() => unmarshalAccountIpAccessListSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ipAccessLists: d.ip_access_lists,
    }));

export const unmarshalListEndpointsRequestSchema: z.ZodType<ListEndpointsRequest> =
  z
    .object({
      parent: z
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
      parent: d.parent,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListEndpointsResponseSchema: z.ZodType<ListEndpointsResponse> =
  z
    .object({
      items: z
        .array(z.lazy(() => unmarshalEndpointSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      items: d.items,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListIpAccessListsSchema: z.ZodType<ListIpAccessLists> =
  z.object({});

export const unmarshalListIpAccessListsResponseSchema: z.ZodType<ListIpAccessListsResponse> =
  z
    .object({
      ip_access_lists: z
        .array(z.lazy(() => unmarshalIpAccessListSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ipAccessLists: d.ip_access_lists,
    }));

export const unmarshalListNccPrivateEndpointRulesRequestSchema: z.ZodType<ListNccPrivateEndpointRulesRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      networkConnectivityConfigId: d.network_connectivity_config_id,
      pageToken: d.page_token,
    }));

export const unmarshalListNccPrivateEndpointRulesResponseSchema: z.ZodType<ListNccPrivateEndpointRulesResponse> =
  z
    .object({
      items: z
        .array(z.lazy(() => unmarshalNccPrivateEndpointRuleSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      items: d.items,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListNetworkConnectivityConfigsRequestSchema: z.ZodType<ListNetworkConnectivityConfigsRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      pageToken: d.page_token,
    }));

export const unmarshalListNetworkConnectivityConfigsResponseSchema: z.ZodType<ListNetworkConnectivityConfigsResponse> =
  z
    .object({
      items: z
        .array(z.lazy(() => unmarshalNetworkConnectivityConfigSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      items: d.items,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListNetworkPoliciesRequestSchema: z.ZodType<ListNetworkPoliciesRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      pageToken: d.page_token,
    }));

export const unmarshalListNetworkPoliciesResponseSchema: z.ZodType<ListNetworkPoliciesResponse> =
  z
    .object({
      items: z
        .array(z.lazy(() => unmarshalAccountNetworkPolicySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      items: d.items,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListNetworkRequestSchema: z.ZodType<ListNetworkRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
    }));

export const unmarshalListNetworkResponseSchema: z.ZodType<ListNetworkResponse> =
  z
    .object({
      networks: z
        .array(z.lazy(() => unmarshalNetworkSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networks: d.networks,
    }));

export const unmarshalListPrivateAccessSettingsRequestSchema: z.ZodType<ListPrivateAccessSettingsRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
    }));

export const unmarshalListPrivateAccessSettingsResponseSchema: z.ZodType<ListPrivateAccessSettingsResponse> =
  z
    .object({
      private_access_settings: z
        .array(z.lazy(() => unmarshalPrivateAccessSettingsSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privateAccessSettings: d.private_access_settings,
    }));

export const unmarshalListPrivateNetworkGatewaysRequestSchema: z.ZodType<ListPrivateNetworkGatewaysRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      pageToken: d.page_token,
    }));

export const unmarshalListPrivateNetworkGatewaysResponseSchema: z.ZodType<ListPrivateNetworkGatewaysResponse> =
  z
    .object({
      private_network_gateways: z
        .array(z.lazy(() => unmarshalPrivateNetworkGatewaySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privateNetworkGateways: d.private_network_gateways,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListVpcEndpointRequestSchema: z.ZodType<ListVpcEndpointRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
    }));

export const unmarshalListVpcEndpointResponseSchema: z.ZodType<ListVpcEndpointResponse> =
  z
    .object({
      vpc_endpoints: z
        .array(z.lazy(() => unmarshalVpcEndpointSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      vpcEndpoints: d.vpc_endpoints,
    }));

export const unmarshalNccPrivateEndpointRuleSchema: z.ZodType<NccPrivateEndpointRule> =
  z
    .object({
      rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      domain_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      creation_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      deactivated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      deactivated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      error_message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      group_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_service: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      vpc_endpoint_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      gcp_endpoint: z
        .lazy(() => unmarshalGcpEndpointSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ruleId: d.rule_id,
      networkConnectivityConfigId: d.network_connectivity_config_id,
      connectionState: d.connection_state,
      domainNames: d.domain_names,
      creationTime: d.creation_time,
      updatedTime: d.updated_time,
      deactivated: d.deactivated,
      deactivatedAt: d.deactivated_at,
      errorMessage: d.error_message,
      resourceId: d.resource_id,
      groupId: d.group_id,
      endpointName: d.endpoint_name,
      accountId: d.account_id,
      endpointService: d.endpoint_service,
      resourceNames: d.resource_names,
      vpcEndpointId: d.vpc_endpoint_id,
      enabled: d.enabled,
      endpoint:
        d.gcp_endpoint !== undefined
          ? {$case: 'gcpEndpoint' as const, gcpEndpoint: d.gcp_endpoint}
          : undefined,
    }));

export const unmarshalNetworkSchema: z.ZodType<Network> = z
  .object({
    network_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    account_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    workspace_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    vpc_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subnet_ids: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    security_group_ids: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    vpc_status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    error_messages: z
      .array(z.lazy(() => unmarshalNetworkHealthSchema))
      .nullish()
      .transform(v => v ?? undefined),
    network_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creation_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    warning_messages: z
      .array(z.lazy(() => unmarshalNetworkWarningSchema))
      .nullish()
      .transform(v => v ?? undefined),
    vpc_endpoints: z
      .lazy(() => unmarshalNetworkVpcEndpointsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    gcp_network_info: z
      .lazy(() => unmarshalGcpNetworkInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    networkId: d.network_id,
    accountId: d.account_id,
    workspaceId: d.workspace_id,
    vpcId: d.vpc_id,
    subnetIds: d.subnet_ids,
    securityGroupIds: d.security_group_ids,
    vpcStatus: d.vpc_status,
    errorMessages: d.error_messages,
    networkName: d.network_name,
    creationTime: d.creation_time,
    warningMessages: d.warning_messages,
    vpcEndpoints: d.vpc_endpoints,
    networkInfo:
      d.gcp_network_info !== undefined
        ? {$case: 'gcpNetworkInfo' as const, gcpNetworkInfo: d.gcp_network_info}
        : undefined,
  }));

export const unmarshalNetworkConnectivityConfigSchema: z.ZodType<NetworkConnectivityConfig> =
  z
    .object({
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      egress_config: z
        .lazy(
          () =>
            unmarshalCustomerFacingNetworkConnectivityConfigEgressConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      updated_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      creation_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      billing_workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networkConnectivityConfigId: d.network_connectivity_config_id,
      accountId: d.account_id,
      name: d.name,
      region: d.region,
      egressConfig: d.egress_config,
      updatedTime: d.updated_time,
      creationTime: d.creation_time,
      billingWorkspaceId: d.billing_workspace_id,
    }));

export const unmarshalNetworkConnectivityConfigAwsPrivateEndpointRuleSchema: z.ZodType<NetworkConnectivityConfigAwsPrivateEndpointRule> =
  z
    .object({
      rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_service: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      domain_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      resource_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      vpc_endpoint_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      creation_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      deactivated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      deactivated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      error_message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ruleId: d.rule_id,
      networkConnectivityConfigId: d.network_connectivity_config_id,
      accountId: d.account_id,
      endpointService: d.endpoint_service,
      domainNames: d.domain_names,
      resourceNames: d.resource_names,
      vpcEndpointId: d.vpc_endpoint_id,
      connectionState: d.connection_state,
      creationTime: d.creation_time,
      updatedTime: d.updated_time,
      deactivated: d.deactivated,
      deactivatedAt: d.deactivated_at,
      enabled: d.enabled,
      errorMessage: d.error_message,
    }));

export const unmarshalNetworkConnectivityConfigAzurePrivateEndpointRuleSchema: z.ZodType<NetworkConnectivityConfigAzurePrivateEndpointRule> =
  z
    .object({
      rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      group_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      creation_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      deactivated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      deactivated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      domain_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      error_message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ruleId: d.rule_id,
      networkConnectivityConfigId: d.network_connectivity_config_id,
      resourceId: d.resource_id,
      groupId: d.group_id,
      endpointName: d.endpoint_name,
      connectionState: d.connection_state,
      creationTime: d.creation_time,
      updatedTime: d.updated_time,
      deactivated: d.deactivated,
      deactivatedAt: d.deactivated_at,
      domainNames: d.domain_names,
      errorMessage: d.error_message,
    }));

export const unmarshalNetworkConnectivityConfigEgressConfigSchema: z.ZodType<NetworkConnectivityConfigEgressConfig> =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalNetworkConnectivityConfigEgressConfig_DefaultRuleSchema: z.ZodType<NetworkConnectivityConfigEgressConfig_DefaultRule> =
  z
    .object({
      azure_service_endpoint_rule: z
        .lazy(
          () =>
            unmarshalNetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRuleSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      aws_stable_ip_rule: z
        .lazy(
          () =>
            unmarshalNetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRuleSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      azureServiceEndpointRule: d.azure_service_endpoint_rule,
      awsStableIpRule: d.aws_stable_ip_rule,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalNetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRuleSchema: z.ZodType<NetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRule> =
  z
    .object({
      cidr_blocks: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cidrBlocks: d.cidr_blocks,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalNetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRuleSchema: z.ZodType<NetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRule> =
  z
    .object({
      target_region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      target_services: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      subnets: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      targetRegion: d.target_region,
      targetServices: d.target_services,
      subnets: d.subnets,
    }));

export const unmarshalNetworkHealthSchema: z.ZodType<NetworkHealth> = z
  .object({
    error_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    error_message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    errorType: d.error_type,
    errorMessage: d.error_message,
  }));

export const unmarshalNetworkVpcEndpointsSchema: z.ZodType<NetworkVpcEndpoints> =
  z
    .object({
      rest_api: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      dataplane_relay: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      restApi: d.rest_api,
      dataplaneRelay: d.dataplane_relay,
    }));

export const unmarshalNetworkWarningSchema: z.ZodType<NetworkWarning> = z
  .object({
    warning_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    warning_message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    warningType: d.warning_type,
    warningMessage: d.warning_message,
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

export const unmarshalPrivateAccessSettingsSchema: z.ZodType<PrivateAccessSettings> =
  z
    .object({
      private_access_settings_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_access_settings_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      public_access_enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      private_access_level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      allowed_vpc_endpoint_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privateAccessSettingsId: d.private_access_settings_id,
      accountId: d.account_id,
      privateAccessSettingsName: d.private_access_settings_name,
      region: d.region,
      publicAccessEnabled: d.public_access_enabled,
      privateAccessLevel: d.private_access_level,
      allowedVpcEndpointIds: d.allowed_vpc_endpoint_ids,
    }));

export const unmarshalPrivateNetworkGatewaySchema: z.ZodType<PrivateNetworkGateway> =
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
      azure_cloud_connection: z
        .lazy(() => unmarshalPrivateNetworkGateway_AzureCloudConnectionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      aws_cloud_connection: z
        .lazy(() => unmarshalPrivateNetworkGateway_AwsCloudConnectionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      destinations: z
        .array(z.lazy(() => unmarshalPrivateNetworkGateway_DestinationSchema))
        .nullish()
        .transform(v => v ?? undefined),
      private_dns_resolvers: z
        .array(
          z.lazy(() => unmarshalPrivateNetworkGateway_PrivateDnsResolverSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      traffic_mode: z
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
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      error_message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      bandwidth_tier_gigabits_per_second: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.azure_cloud_connection, d.aws_cloud_connection].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'PrivateNetworkGateway.CloudConnection: multiple oneof members set',
      }
    )
    .transform(d => ({
      name: d.name,
      displayName: d.display_name,
      cloudConnection:
        d.azure_cloud_connection !== undefined
          ? {
              $case: 'azureCloudConnection' as const,
              azureCloudConnection: d.azure_cloud_connection,
            }
          : d.aws_cloud_connection !== undefined
            ? {
                $case: 'awsCloudConnection' as const,
                awsCloudConnection: d.aws_cloud_connection,
              }
            : undefined,
      destinations: d.destinations,
      privateDnsResolvers: d.private_dns_resolvers,
      trafficMode: d.traffic_mode,
      createTime: d.create_time,
      updateTime: d.update_time,
      state: d.state,
      errorMessage: d.error_message,
      bandwidthTierGigabitsPerSecond: d.bandwidth_tier_gigabits_per_second,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPrivateNetworkGateway_AwsCloudConnectionSchema: z.ZodType<PrivateNetworkGateway_AwsCloudConnection> =
  z
    .object({
      gateway_subnets: z
        .array(
          z.lazy(
            () =>
              unmarshalPrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnetSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      cross_account_role: z
        .lazy(
          () =>
            unmarshalPrivateNetworkGateway_AwsCloudConnection_CrossAccountRoleSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      security_group_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      gatewaySubnets: d.gateway_subnets,
      crossAccountRole: d.cross_account_role,
      securityGroupIds: d.security_group_ids,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnetSchema: z.ZodType<PrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnet> =
  z
    .object({
      subnet_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      subnetId: d.subnet_id,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPrivateNetworkGateway_AwsCloudConnection_CrossAccountRoleSchema: z.ZodType<PrivateNetworkGateway_AwsCloudConnection_CrossAccountRole> =
  z
    .object({
      role_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      roleArn: d.role_arn,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPrivateNetworkGateway_AzureCloudConnectionSchema: z.ZodType<PrivateNetworkGateway_AzureCloudConnection> =
  z
    .object({
      gateway_subnet: z
        .lazy(
          () =>
            unmarshalPrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnetSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      gatewaySubnet: d.gateway_subnet,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnetSchema: z.ZodType<PrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnet> =
  z
    .object({
      resource_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      resourceId: d.resource_id,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPrivateNetworkGateway_DestinationSchema: z.ZodType<PrivateNetworkGateway_Destination> =
  z
    .object({
      destination_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      destinationType: d.destination_type,
      value: d.value,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPrivateNetworkGateway_PrivateDnsResolverSchema: z.ZodType<PrivateNetworkGateway_PrivateDnsResolver> =
  z
    .object({
      resolver_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      resolverType: d.resolver_type,
      value: d.value,
    }));

export const unmarshalPrivateNetworkGatewayOperationMetadataSchema: z.ZodType<PrivateNetworkGatewayOperationMetadata> =
  z
    .object({
      operation_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      operationType: d.operation_type,
    }));

export const unmarshalReplaceAccountIpAccessListRequestSchema: z.ZodType<ReplaceAccountIpAccessListRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      list_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      label: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      list_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ip_addresses: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      listId: d.list_id,
      label: d.label,
      listType: d.list_type,
      ipAddresses: d.ip_addresses,
      enabled: d.enabled,
    }));

export const unmarshalReplaceAccountIpAccessListResponseSchema: z.ZodType<ReplaceAccountIpAccessListResponse> =
  z
    .object({
      ip_access_list: z
        .lazy(() => unmarshalAccountIpAccessListSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ipAccessList: d.ip_access_list,
    }));

export const unmarshalReplaceIpAccessListRequestSchema: z.ZodType<ReplaceIpAccessListRequest> =
  z
    .object({
      list_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      label: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      list_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ip_addresses: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listId: d.list_id,
      label: d.label,
      listType: d.list_type,
      ipAddresses: d.ip_addresses,
      enabled: d.enabled,
    }));

export const unmarshalReplaceIpAccessListResponseSchema: z.ZodType<ReplaceIpAccessListResponse> =
  z
    .object({
      ip_access_list: z
        .lazy(() => unmarshalIpAccessListSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ipAccessList: d.ip_access_list,
    }));

export const unmarshalUpdateAccountIpAccessListRequestSchema: z.ZodType<UpdateAccountIpAccessListRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      list_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      label: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      list_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ip_addresses: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      listId: d.list_id,
      label: d.label,
      listType: d.list_type,
      ipAddresses: d.ip_addresses,
      enabled: d.enabled,
    }));

export const unmarshalUpdateAccountIpAccessListResponseSchema: z.ZodType<UpdateAccountIpAccessListResponse> =
  z
    .object({
      ip_access_list: z
        .lazy(() => unmarshalAccountIpAccessListSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ipAccessList: d.ip_access_list,
    }));

export const unmarshalUpdateIpAccessListRequestSchema: z.ZodType<UpdateIpAccessListRequest> =
  z
    .object({
      list_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      label: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      list_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      ip_addresses: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listId: d.list_id,
      label: d.label,
      listType: d.list_type,
      ipAddresses: d.ip_addresses,
      enabled: d.enabled,
    }));

export const unmarshalUpdateIpAccessListResponseSchema: z.ZodType<UpdateIpAccessListResponse> =
  z
    .object({
      ip_access_list: z
        .lazy(() => unmarshalIpAccessListSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ipAccessList: d.ip_access_list,
    }));

export const unmarshalUpdateNccPrivateEndpointRuleRequestSchema: z.ZodType<UpdateNccPrivateEndpointRuleRequest> =
  z
    .object({
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_endpoint_rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      private_endpoint_rule: z
        .lazy(() => unmarshalUpdatePrivateEndpointRuleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<UpdatePrivateEndpointRule>(
            s,
            updatePrivateEndpointRuleFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networkConnectivityConfigId: d.network_connectivity_config_id,
      accountId: d.account_id,
      privateEndpointRuleId: d.private_endpoint_rule_id,
      privateEndpointRule: d.private_endpoint_rule,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateNetworkConnectivityConfigRequestSchema: z.ZodType<UpdateNetworkConnectivityConfigRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config: z
        .lazy(() => unmarshalNetworkConnectivityConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<NetworkConnectivityConfig>(
            s,
            networkConnectivityConfigFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      networkConnectivityConfigId: d.network_connectivity_config_id,
      networkConnectivityConfig: d.network_connectivity_config,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateNetworkPolicyRequestSchema: z.ZodType<UpdateNetworkPolicyRequest> =
  z
    .object({
      network_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_policy: z
        .lazy(() => unmarshalAccountNetworkPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networkPolicyId: d.network_policy_id,
      accountId: d.account_id,
      networkPolicy: d.network_policy,
    }));

export const unmarshalUpdatePrivateAccessSettingsRequestSchema: z.ZodType<UpdatePrivateAccessSettingsRequest> =
  z
    .object({
      customer_facing_private_access_settings: z
        .lazy(() => unmarshalPrivateAccessSettingsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      customerFacingPrivateAccessSettings:
        d.customer_facing_private_access_settings,
    }));

export const unmarshalUpdatePrivateEndpointRuleSchema: z.ZodType<UpdatePrivateEndpointRule> =
  z
    .object({
      rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      network_connectivity_config_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      domain_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      creation_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      deactivated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      deactivated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      error_message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      group_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_service: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      vpc_endpoint_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      gcp_endpoint: z
        .lazy(() => unmarshalGcpEndpointSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ruleId: d.rule_id,
      networkConnectivityConfigId: d.network_connectivity_config_id,
      connectionState: d.connection_state,
      domainNames: d.domain_names,
      creationTime: d.creation_time,
      updatedTime: d.updated_time,
      deactivated: d.deactivated,
      deactivatedAt: d.deactivated_at,
      errorMessage: d.error_message,
      resourceId: d.resource_id,
      groupId: d.group_id,
      endpointName: d.endpoint_name,
      accountId: d.account_id,
      endpointService: d.endpoint_service,
      resourceNames: d.resource_names,
      vpcEndpointId: d.vpc_endpoint_id,
      enabled: d.enabled,
      endpoint:
        d.gcp_endpoint !== undefined
          ? {$case: 'gcpEndpoint' as const, gcpEndpoint: d.gcp_endpoint}
          : undefined,
    }));

export const unmarshalUpdatePrivateNetworkGatewayRequestSchema: z.ZodType<UpdatePrivateNetworkGatewayRequest> =
  z
    .object({
      private_network_gateway: z
        .lazy(() => unmarshalPrivateNetworkGatewaySchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<PrivateNetworkGateway>(
            s,
            privateNetworkGatewayFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privateNetworkGateway: d.private_network_gateway,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateWorkspaceNetworkOptionRequestSchema: z.ZodType<UpdateWorkspaceNetworkOptionRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      workspace_network_option: z
        .lazy(() => unmarshalWorkspaceNetworkOptionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      workspaceId: d.workspace_id,
      workspaceNetworkOption: d.workspace_network_option,
    }));

export const unmarshalVpcEndpointSchema: z.ZodType<VpcEndpoint> = z
  .object({
    vpc_endpoint_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    account_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    vpc_endpoint_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    aws_vpc_endpoint_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    aws_endpoint_service_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    use_case: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    region: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    aws_account_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    gcp_vpc_endpoint_info: z
      .lazy(() => unmarshalGcpVpcEndpointInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    vpcEndpointId: d.vpc_endpoint_id,
    accountId: d.account_id,
    vpcEndpointName: d.vpc_endpoint_name,
    awsVpcEndpointId: d.aws_vpc_endpoint_id,
    awsEndpointServiceId: d.aws_endpoint_service_id,
    useCase: d.use_case,
    region: d.region,
    awsAccountId: d.aws_account_id,
    state: d.state,
    vpcEndpointInfo:
      d.gcp_vpc_endpoint_info !== undefined
        ? {
            $case: 'gcpVpcEndpointInfo' as const,
            gcpVpcEndpointInfo: d.gcp_vpc_endpoint_info,
          }
        : undefined,
  }));

export const unmarshalWorkspaceNetworkOptionSchema: z.ZodType<WorkspaceNetworkOption> =
  z
    .object({
      network_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      networkPolicyId: d.network_policy_id,
      workspaceId: d.workspace_id,
    }));

export const marshalAccountIpAccessListSchema: z.ZodType = z
  .object({
    listId: z.string().optional(),
    label: z.string().optional(),
    ipAddresses: z.array(z.string()).optional(),
    addressCount: z.number().int().optional(),
    listType: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.bigint().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.bigint().optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    list_id: d.listId,
    label: d.label,
    ip_addresses: d.ipAddresses,
    address_count: d.addressCount,
    list_type: d.listType,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    enabled: d.enabled,
  }));

export const marshalAccountIpAccessListTypeSchema: z.ZodType = z.object({});

export const marshalAccountNetworkPolicySchema: z.ZodType = z
  .object({
    networkPolicyId: z.string().optional(),
    accountId: z.string().optional(),
    egress: z.lazy(() => marshalEgressNetworkPolicySchema).optional(),
    ingress: z.lazy(() => marshalIngressNetworkPolicySchema).optional(),
    ingressDryRun: z.lazy(() => marshalIngressNetworkPolicySchema).optional(),
    crossWorkspacePolicy: z
      .lazy(() => marshalCrossWorkspacePolicySchema)
      .optional(),
  })
  .transform(d => ({
    network_policy_id: d.networkPolicyId,
    account_id: d.accountId,
    egress: d.egress,
    ingress: d.ingress,
    ingress_dry_run: d.ingressDryRun,
    cross_workspace_policy: d.crossWorkspacePolicy,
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

export const marshalAwsVpcEndpointInfoSchema: z.ZodType = z
  .object({
    awsVpcEndpointId: z.string().optional(),
    awsEndpointServiceId: z.string().optional(),
    awsAccountId: z.string().optional(),
  })
  .transform(d => ({
    aws_vpc_endpoint_id: d.awsVpcEndpointId,
    aws_endpoint_service_id: d.awsEndpointServiceId,
    aws_account_id: d.awsAccountId,
  }));

export const marshalAzurePrivateEndpointInfoSchema: z.ZodType = z
  .object({
    privateEndpointName: z.string().optional(),
    privateEndpointResourceGuid: z.string().optional(),
    privateEndpointResourceId: z.string().optional(),
    privateLinkServiceId: z.string().optional(),
  })
  .transform(d => ({
    private_endpoint_name: d.privateEndpointName,
    private_endpoint_resource_guid: d.privateEndpointResourceGuid,
    private_endpoint_resource_id: d.privateEndpointResourceId,
    private_link_service_id: d.privateLinkServiceId,
  }));

export const marshalCreateAccountIpAccessListRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    label: z.string().optional(),
    listType: z.string().optional(),
    ipAddresses: z.array(z.string()).optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    label: d.label,
    list_type: d.listType,
    ip_addresses: d.ipAddresses,
  }));

export const marshalCreateAccountIpAccessListResponseSchema: z.ZodType = z
  .object({
    ipAccessList: z.lazy(() => marshalAccountIpAccessListSchema).optional(),
  })
  .transform(d => ({
    ip_access_list: d.ipAccessList,
  }));

export const marshalCreateEndpointRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    endpoint: z.lazy(() => marshalEndpointSchema).optional(),
  })
  .transform(d => ({
    parent: d.parent,
    endpoint: d.endpoint,
  }));

export const marshalCreateIpAccessListRequestSchema: z.ZodType = z
  .object({
    label: z.string().optional(),
    listType: z.string().optional(),
    ipAddresses: z.array(z.string()).optional(),
  })
  .transform(d => ({
    label: d.label,
    list_type: d.listType,
    ip_addresses: d.ipAddresses,
  }));

export const marshalCreateIpAccessListResponseSchema: z.ZodType = z
  .object({
    ipAccessList: z.lazy(() => marshalIpAccessListSchema).optional(),
  })
  .transform(d => ({
    ip_access_list: d.ipAccessList,
  }));

export const marshalCreateNccPrivateEndpointRuleRequestSchema: z.ZodType = z
  .object({
    networkConnectivityConfigId: z.string().optional(),
    accountId: z.string().optional(),
    privateEndpointRule: z
      .lazy(() => marshalCreatePrivateEndpointRuleSchema)
      .optional(),
  })
  .transform(d => ({
    network_connectivity_config_id: d.networkConnectivityConfigId,
    account_id: d.accountId,
    private_endpoint_rule: d.privateEndpointRule,
  }));

export const marshalCreateNetworkConnectivityConfigRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    networkConnectivityConfig: z
      .lazy(() => marshalCreateNetworkConnectivityConfigurationSchema)
      .optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    network_connectivity_config: d.networkConnectivityConfig,
  }));

export const marshalCreateNetworkConnectivityConfigurationSchema: z.ZodType = z
  .object({
    networkConnectivityConfigId: z.string().optional(),
    accountId: z.string().optional(),
    name: z.string().optional(),
    region: z.string().optional(),
    egressConfig: z
      .lazy(
        () => marshalCustomerFacingNetworkConnectivityConfigEgressConfigSchema
      )
      .optional(),
    updatedTime: z.bigint().optional(),
    creationTime: z.bigint().optional(),
  })
  .transform(d => ({
    network_connectivity_config_id: d.networkConnectivityConfigId,
    account_id: d.accountId,
    name: d.name,
    region: d.region,
    egress_config: d.egressConfig,
    updated_time: d.updatedTime,
    creation_time: d.creationTime,
  }));

export const marshalCreateNetworkPolicyRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    networkPolicy: z.lazy(() => marshalAccountNetworkPolicySchema).optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    network_policy: d.networkPolicy,
  }));

export const marshalCreateNetworkRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    networkName: z.string().optional(),
    vpcId: z.string().optional(),
    subnetIds: z.array(z.string()).optional(),
    securityGroupIds: z.array(z.string()).optional(),
    vpcEndpoints: z.lazy(() => marshalNetworkVpcEndpointsSchema).optional(),
    gcpNetworkInfo: z.lazy(() => marshalGcpNetworkInfoSchema).optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    network_name: d.networkName,
    vpc_id: d.vpcId,
    subnet_ids: d.subnetIds,
    security_group_ids: d.securityGroupIds,
    vpc_endpoints: d.vpcEndpoints,
    gcp_network_info: d.gcpNetworkInfo,
  }));

export const marshalCreatePrivateAccessSettingsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    privateAccessSettingsName: z.string().optional(),
    region: z.string().optional(),
    publicAccessEnabled: z.boolean().optional(),
    privateAccessLevel: z.string().optional(),
    allowedVpcEndpointIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    private_access_settings_name: d.privateAccessSettingsName,
    region: d.region,
    public_access_enabled: d.publicAccessEnabled,
    private_access_level: d.privateAccessLevel,
    allowed_vpc_endpoint_ids: d.allowedVpcEndpointIds,
  }));

export const marshalCreatePrivateEndpointRuleSchema: z.ZodType = z
  .object({
    ruleId: z.string().optional(),
    networkConnectivityConfigId: z.string().optional(),
    connectionState: z.string().optional(),
    domainNames: z.array(z.string()).optional(),
    creationTime: z.bigint().optional(),
    updatedTime: z.bigint().optional(),
    deactivated: z.boolean().optional(),
    deactivatedAt: z.bigint().optional(),
    errorMessage: z.string().optional(),
    resourceId: z.string().optional(),
    groupId: z.string().optional(),
    endpointName: z.string().optional(),
    accountId: z.string().optional(),
    endpointService: z.string().optional(),
    resourceNames: z.array(z.string()).optional(),
    vpcEndpointId: z.string().optional(),
    enabled: z.boolean().optional(),
    endpoint: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('gcpEndpoint'),
          gcpEndpoint: z.lazy(() => marshalGcpEndpointSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    rule_id: d.ruleId,
    network_connectivity_config_id: d.networkConnectivityConfigId,
    connection_state: d.connectionState,
    domain_names: d.domainNames,
    creation_time: d.creationTime,
    updated_time: d.updatedTime,
    deactivated: d.deactivated,
    deactivated_at: d.deactivatedAt,
    error_message: d.errorMessage,
    resource_id: d.resourceId,
    group_id: d.groupId,
    endpoint_name: d.endpointName,
    account_id: d.accountId,
    endpoint_service: d.endpointService,
    resource_names: d.resourceNames,
    vpc_endpoint_id: d.vpcEndpointId,
    enabled: d.enabled,
    ...(d.endpoint?.$case === 'gcpEndpoint' && {
      gcp_endpoint: d.endpoint.gcpEndpoint,
    }),
  }));

export const marshalCreatePrivateNetworkGatewayRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    privateNetworkGateway: z
      .lazy(() => marshalPrivateNetworkGatewaySchema)
      .optional(),
    requestId: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    private_network_gateway: d.privateNetworkGateway,
    request_id: d.requestId,
  }));

export const marshalCreateVpcEndpointRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    vpcEndpointName: z.string().optional(),
    region: z.string().optional(),
    awsVpcEndpointId: z.string().optional(),
    vpcEndpointInfo: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('gcpVpcEndpointInfo'),
          gcpVpcEndpointInfo: z.lazy(() => marshalGcpVpcEndpointInfoSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    vpc_endpoint_name: d.vpcEndpointName,
    region: d.region,
    aws_vpc_endpoint_id: d.awsVpcEndpointId,
    ...(d.vpcEndpointInfo?.$case === 'gcpVpcEndpointInfo' && {
      gcp_vpc_endpoint_info: d.vpcEndpointInfo.gcpVpcEndpointInfo,
    }),
  }));

export const marshalCrossWorkspacePolicySchema: z.ZodType = z
  .object({
    restrictionMode: z.string().optional(),
    allowRules: z
      .array(z.lazy(() => marshalCrossWorkspacePolicy_CrossWorkspaceRuleSchema))
      .optional(),
    denyRules: z
      .array(z.lazy(() => marshalCrossWorkspacePolicy_CrossWorkspaceRuleSchema))
      .optional(),
  })
  .transform(d => ({
    restriction_mode: d.restrictionMode,
    allow_rules: d.allowRules,
    deny_rules: d.denyRules,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCrossWorkspacePolicy_CrossWorkspaceRuleSchema: z.ZodType = z
  .object({
    sourceWorkspaces: z
      .lazy(() => marshalCrossWorkspacePolicy_SourceWorkspacesSchema)
      .optional(),
    destinationWorkspaces: z
      .lazy(() => marshalCrossWorkspacePolicy_DestinationWorkspacesSchema)
      .optional(),
    destinationScope: z
      .lazy(() => marshalIngressNetworkPolicy_RequestDestinationSchema)
      .optional(),
    authentication: z
      .lazy(() => marshalIngressNetworkPolicy_AuthenticationSchema)
      .optional(),
    label: z.string().optional(),
  })
  .transform(d => ({
    source_workspaces: d.sourceWorkspaces,
    destination_workspaces: d.destinationWorkspaces,
    destination_scope: d.destinationScope,
    authentication: d.authentication,
    label: d.label,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCrossWorkspacePolicy_DestinationWorkspacesSchema: z.ZodType =
  z
    .object({
      destination: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('allWorkspaces'),
            allWorkspaces: z.boolean(),
          }),
          z.object({
            $case: z.literal('selectedWorkspaces'),
            selectedWorkspaces: z.lazy(
              () => marshalCrossWorkspacePolicy_WorkspaceIdListSchema
            ),
          }),
          z.object({
            $case: z.literal('attachedWorkspaces'),
            attachedWorkspaces: z.boolean(),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.destination?.$case === 'allWorkspaces' && {
        all_workspaces: d.destination.allWorkspaces,
      }),
      ...(d.destination?.$case === 'selectedWorkspaces' && {
        selected_workspaces: d.destination.selectedWorkspaces,
      }),
      ...(d.destination?.$case === 'attachedWorkspaces' && {
        attached_workspaces: d.destination.attachedWorkspaces,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCrossWorkspacePolicy_SourceWorkspacesSchema: z.ZodType = z
  .object({
    source: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('allWorkspaces'),
          allWorkspaces: z.boolean(),
        }),
        z.object({
          $case: z.literal('selectedWorkspaces'),
          selectedWorkspaces: z.lazy(
            () => marshalCrossWorkspacePolicy_WorkspaceIdListSchema
          ),
        }),
        z.object({
          $case: z.literal('attachedWorkspaces'),
          attachedWorkspaces: z.boolean(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.source?.$case === 'allWorkspaces' && {
      all_workspaces: d.source.allWorkspaces,
    }),
    ...(d.source?.$case === 'selectedWorkspaces' && {
      selected_workspaces: d.source.selectedWorkspaces,
    }),
    ...(d.source?.$case === 'attachedWorkspaces' && {
      attached_workspaces: d.source.attachedWorkspaces,
    }),
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCrossWorkspacePolicy_WorkspaceIdListSchema: z.ZodType = z
  .object({
    workspaceIds: z.array(z.bigint()).optional(),
  })
  .transform(d => ({
    workspace_ids: d.workspaceIds,
  }));

export const marshalCustomerFacingNetworkConnectivityConfigEgressConfigSchema: z.ZodType =
  z
    .object({
      defaultRules: z
        .lazy(
          () => marshalNetworkConnectivityConfigEgressConfig_DefaultRuleSchema
        )
        .optional(),
      targetRules: z
        .lazy(
          () =>
            marshalCustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRuleSchema
        )
        .optional(),
    })
    .transform(d => ({
      default_rules: d.defaultRules,
      target_rules: d.targetRules,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRuleSchema: z.ZodType =
  z
    .object({
      azurePrivateEndpointRules: z
        .array(
          z.lazy(
            () => marshalNetworkConnectivityConfigAzurePrivateEndpointRuleSchema
          )
        )
        .optional(),
      awsPrivateEndpointRules: z
        .array(
          z.lazy(
            () => marshalNetworkConnectivityConfigAwsPrivateEndpointRuleSchema
          )
        )
        .optional(),
    })
    .transform(d => ({
      azure_private_endpoint_rules: d.azurePrivateEndpointRules,
      aws_private_endpoint_rules: d.awsPrivateEndpointRules,
    }));

export const marshalDeleteAccountIpAccessListRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    listId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    list_id: d.listId,
  }));

export const marshalDeleteAccountIpAccessListResponseSchema: z.ZodType =
  z.object({});

export const marshalDeleteEndpointRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteIpAccessListRequestSchema: z.ZodType = z
  .object({
    listId: z.string().optional(),
  })
  .transform(d => ({
    list_id: d.listId,
  }));

export const marshalDeleteIpAccessListResponseSchema: z.ZodType = z.object({});

export const marshalDeleteNccPrivateEndpointRuleRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    networkConnectivityConfigId: z.string().optional(),
    privateEndpointRuleId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    network_connectivity_config_id: d.networkConnectivityConfigId,
    private_endpoint_rule_id: d.privateEndpointRuleId,
  }));

export const marshalDeleteNetworkConnectivityConfigRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    networkConnectivityConfigId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    network_connectivity_config_id: d.networkConnectivityConfigId,
  }));

export const marshalDeleteNetworkPolicyRequestSchema: z.ZodType = z
  .object({
    networkPolicyId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    network_policy_id: d.networkPolicyId,
    account_id: d.accountId,
  }));

export const marshalDeleteNetworkRequestSchema: z.ZodType = z
  .object({
    networkId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    network_id: d.networkId,
    account_id: d.accountId,
  }));

export const marshalDeletePrivateAccessSettingsRequestSchema: z.ZodType = z
  .object({
    privateAccessSettingsId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    private_access_settings_id: d.privateAccessSettingsId,
    account_id: d.accountId,
  }));

export const marshalDeletePrivateNetworkGatewayRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteVpcEndpointRequestSchema: z.ZodType = z
  .object({
    vpcEndpointId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    vpc_endpoint_id: d.vpcEndpointId,
    account_id: d.accountId,
  }));

export const marshalEgressNetworkPolicySchema: z.ZodType = z
  .object({
    networkAccess: z
      .lazy(() => marshalEgressNetworkPolicy_NetworkAccessPolicySchema)
      .optional(),
  })
  .transform(d => ({
    network_access: d.networkAccess,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalEgressNetworkPolicy_NetworkAccessPolicySchema: z.ZodType = z
  .object({
    restrictionMode: z.string().optional(),
    allowedInternetDestinations: z
      .array(
        z.lazy(
          () =>
            marshalEgressNetworkPolicy_NetworkAccessPolicy_InternetDestinationSchema
        )
      )
      .optional(),
    allowedStorageDestinations: z
      .array(
        z.lazy(
          () =>
            marshalEgressNetworkPolicy_NetworkAccessPolicy_StorageDestinationSchema
        )
      )
      .optional(),
    policyEnforcement: z
      .lazy(
        () =>
          marshalEgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcementSchema
      )
      .optional(),
    blockedInternetDestinations: z
      .array(
        z.lazy(
          () =>
            marshalEgressNetworkPolicy_NetworkAccessPolicy_InternetDestinationSchema
        )
      )
      .optional(),
    allowedDatabricksDestinations: z
      .array(
        z.lazy(
          () =>
            marshalEgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestinationSchema
        )
      )
      .optional(),
  })
  .transform(d => ({
    restriction_mode: d.restrictionMode,
    allowed_internet_destinations: d.allowedInternetDestinations,
    allowed_storage_destinations: d.allowedStorageDestinations,
    policy_enforcement: d.policyEnforcement,
    blocked_internet_destinations: d.blockedInternetDestinations,
    allowed_databricks_destinations: d.allowedDatabricksDestinations,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalEgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestinationSchema: z.ZodType =
  z
    .object({
      workspaceIds: z.array(z.bigint()).optional(),
    })
    .transform(d => ({
      workspace_ids: d.workspaceIds,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalEgressNetworkPolicy_NetworkAccessPolicy_InternetDestinationSchema: z.ZodType =
  z
    .object({
      destination: z.string().optional(),
      internetDestinationType: z.string().optional(),
    })
    .transform(d => ({
      destination: d.destination,
      internet_destination_type: d.internetDestinationType,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalEgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcementSchema: z.ZodType =
  z
    .object({
      enforcementMode: z.string().optional(),
      dryRunModeProductFilter: z.array(z.string()).optional(),
    })
    .transform(d => ({
      enforcement_mode: d.enforcementMode,
      dry_run_mode_product_filter: d.dryRunModeProductFilter,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalEgressNetworkPolicy_NetworkAccessPolicy_StorageDestinationSchema: z.ZodType =
  z
    .object({
      bucketName: z.string().optional(),
      region: z.string().optional(),
      storageDestinationType: z.string().optional(),
      azureStorageAccount: z.string().optional(),
      azureStorageService: z.string().optional(),
    })
    .transform(d => ({
      bucket_name: d.bucketName,
      region: d.region,
      storage_destination_type: d.storageDestinationType,
      azure_storage_account: d.azureStorageAccount,
      azure_storage_service: d.azureStorageService,
    }));

export const marshalEndpointSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    endpointId: z.string().optional(),
    accountId: z.string().optional(),
    displayName: z.string().optional(),
    useCase: z.string().optional(),
    region: z.string().optional(),
    state: z.string().optional(),
    endpointInfo: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('azurePrivateEndpointInfo'),
          azurePrivateEndpointInfo: z.lazy(
            () => marshalAzurePrivateEndpointInfoSchema
          ),
        }),
        z.object({
          $case: z.literal('awsVpcEndpointInfo'),
          awsVpcEndpointInfo: z.lazy(() => marshalAwsVpcEndpointInfoSchema),
        }),
        z.object({
          $case: z.literal('gcpPscEndpointInfo'),
          gcpPscEndpointInfo: z.lazy(() => marshalGcpPscEndpointInfoSchema),
        }),
      ])
      .optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    endpoint_id: d.endpointId,
    account_id: d.accountId,
    display_name: d.displayName,
    use_case: d.useCase,
    region: d.region,
    state: d.state,
    ...(d.endpointInfo?.$case === 'azurePrivateEndpointInfo' && {
      azure_private_endpoint_info: d.endpointInfo.azurePrivateEndpointInfo,
    }),
    ...(d.endpointInfo?.$case === 'awsVpcEndpointInfo' && {
      aws_vpc_endpoint_info: d.endpointInfo.awsVpcEndpointInfo,
    }),
    ...(d.endpointInfo?.$case === 'gcpPscEndpointInfo' && {
      gcp_psc_endpoint_info: d.endpointInfo.gcpPscEndpointInfo,
    }),
    create_time: d.createTime,
  }));

export const marshalEndpointUseCaseSchema: z.ZodType = z.object({});

export const marshalGcpEndpointSchema: z.ZodType = z
  .object({
    pscEndpointUri: z.string().optional(),
    targetServices: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('serviceAttachment'),
          serviceAttachment: z.string(),
        }),
        z.object({
          $case: z.literal('googleApiEndpoints'),
          googleApiEndpoints: z.lazy(() => marshalGoogleApiEndpointsSchema),
        }),
        z.object({
          $case: z.literal('allVpcScServices'),
          allVpcScServices: z.boolean(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    psc_endpoint_uri: d.pscEndpointUri,
    ...(d.targetServices?.$case === 'serviceAttachment' && {
      service_attachment: d.targetServices.serviceAttachment,
    }),
    ...(d.targetServices?.$case === 'googleApiEndpoints' && {
      google_api_endpoints: d.targetServices.googleApiEndpoints,
    }),
    ...(d.targetServices?.$case === 'allVpcScServices' && {
      all_vpc_sc_services: d.targetServices.allVpcScServices,
    }),
  }));

export const marshalGcpNetworkInfoSchema: z.ZodType = z
  .object({
    networkProjectId: z.string().optional(),
    vpcId: z.string().optional(),
    subnetId: z.string().optional(),
    subnetRegion: z.string().optional(),
    podIpRangeName: z.string().optional(),
    serviceIpRangeName: z.string().optional(),
  })
  .transform(d => ({
    network_project_id: d.networkProjectId,
    vpc_id: d.vpcId,
    subnet_id: d.subnetId,
    subnet_region: d.subnetRegion,
    pod_ip_range_name: d.podIpRangeName,
    service_ip_range_name: d.serviceIpRangeName,
  }));

export const marshalGcpPscEndpointInfoSchema: z.ZodType = z
  .object({
    pscConnectionId: z.string().optional(),
    projectId: z.string().optional(),
    pscEndpoint: z.string().optional(),
    endpointRegion: z.string().optional(),
    serviceAttachmentId: z.string().optional(),
  })
  .transform(d => ({
    psc_connection_id: d.pscConnectionId,
    project_id: d.projectId,
    psc_endpoint: d.pscEndpoint,
    endpoint_region: d.endpointRegion,
    service_attachment_id: d.serviceAttachmentId,
  }));

export const marshalGcpVpcEndpointInfoSchema: z.ZodType = z
  .object({
    pscConnectionId: z.string().optional(),
    projectId: z.string().optional(),
    pscEndpointName: z.string().optional(),
    endpointRegion: z.string().optional(),
    serviceAttachmentId: z.string().optional(),
  })
  .transform(d => ({
    psc_connection_id: d.pscConnectionId,
    project_id: d.projectId,
    psc_endpoint_name: d.pscEndpointName,
    endpoint_region: d.endpointRegion,
    service_attachment_id: d.serviceAttachmentId,
  }));

export const marshalGetAccountIpAccessListRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    listId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    list_id: d.listId,
  }));

export const marshalGetAccountIpAccessListResponseSchema: z.ZodType = z
  .object({
    ipAccessList: z.lazy(() => marshalAccountIpAccessListSchema).optional(),
  })
  .transform(d => ({
    ip_access_list: d.ipAccessList,
  }));

export const marshalGetEndpointRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetIpAccessListRequestSchema: z.ZodType = z
  .object({
    listId: z.string().optional(),
  })
  .transform(d => ({
    list_id: d.listId,
  }));

export const marshalGetIpAccessListResponseSchema: z.ZodType = z
  .object({
    ipAccessList: z.lazy(() => marshalIpAccessListSchema).optional(),
  })
  .transform(d => ({
    ip_access_list: d.ipAccessList,
  }));

export const marshalGetNccPrivateEndpointRuleRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    networkConnectivityConfigId: z.string().optional(),
    privateEndpointRuleId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    network_connectivity_config_id: d.networkConnectivityConfigId,
    private_endpoint_rule_id: d.privateEndpointRuleId,
  }));

export const marshalGetNetworkConnectivityConfigRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    networkConnectivityConfigId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    network_connectivity_config_id: d.networkConnectivityConfigId,
  }));

export const marshalGetNetworkPolicyRequestSchema: z.ZodType = z
  .object({
    networkPolicyId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    network_policy_id: d.networkPolicyId,
    account_id: d.accountId,
  }));

export const marshalGetNetworkRequestSchema: z.ZodType = z
  .object({
    networkId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    network_id: d.networkId,
    account_id: d.accountId,
  }));

export const marshalGetOperationRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetPrivateAccessSettingsRequestSchema: z.ZodType = z
  .object({
    privateAccessSettingsId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    private_access_settings_id: d.privateAccessSettingsId,
    account_id: d.accountId,
  }));

export const marshalGetPrivateNetworkGatewayRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetVpcEndpointRequestSchema: z.ZodType = z
  .object({
    vpcEndpointId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    vpc_endpoint_id: d.vpcEndpointId,
    account_id: d.accountId,
  }));

export const marshalGetWorkspaceNetworkOptionRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    workspaceId: z.bigint().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    workspace_id: d.workspaceId,
  }));

export const marshalGoogleApiEndpointsSchema: z.ZodType = z
  .object({
    endpoints: z.array(z.string()).optional(),
  })
  .transform(d => ({
    endpoints: d.endpoints,
  }));

export const marshalIngressNetworkPolicySchema: z.ZodType = z
  .object({
    publicAccess: z
      .lazy(() => marshalIngressNetworkPolicy_PublicAccessSchema)
      .optional(),
    privateAccess: z
      .lazy(() => marshalIngressNetworkPolicy_PrivateAccessSchema)
      .optional(),
    crossWorkspaceAccess: z
      .lazy(() => marshalIngressNetworkPolicy_CrossWorkspaceAccessSchema)
      .optional(),
  })
  .transform(d => ({
    public_access: d.publicAccess,
    private_access: d.privateAccess,
    cross_workspace_access: d.crossWorkspaceAccess,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_AccountApiDestinationSchema: z.ZodType =
  z
    .object({
      scopes: z.array(z.string()).optional(),
      scopeQualifier: z.string().optional(),
    })
    .transform(d => ({
      scopes: d.scopes,
      scope_qualifier: d.scopeQualifier,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_AccountDatabricksOneDestinationSchema: z.ZodType =
  z
    .object({
      allDestinations: z.boolean().optional(),
    })
    .transform(d => ({
      all_destinations: d.allDestinations,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_AccountUiDestinationSchema: z.ZodType =
  z
    .object({
      allDestinations: z.boolean().optional(),
    })
    .transform(d => ({
      all_destinations: d.allDestinations,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_AppsRuntimeDestinationSchema: z.ZodType =
  z
    .object({
      allDestinations: z.boolean().optional(),
    })
    .transform(d => ({
      all_destinations: d.allDestinations,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_AuthenticationSchema: z.ZodType = z
  .object({
    identityType: z.string().optional(),
    identities: z
      .array(
        z.lazy(() => marshalIngressNetworkPolicy_AuthenticationIdentitySchema)
      )
      .optional(),
  })
  .transform(d => ({
    identity_type: d.identityType,
    identities: d.identities,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_AuthenticationIdentitySchema: z.ZodType =
  z
    .object({
      principalType: z.string().optional(),
      principalId: z.bigint().optional(),
    })
    .transform(d => ({
      principal_type: d.principalType,
      principal_id: d.principalId,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_CrossWorkspaceAccessSchema: z.ZodType =
  z
    .object({
      restrictionMode: z.string().optional(),
      denyRules: z
        .array(
          z.lazy(
            () => marshalIngressNetworkPolicy_CrossWorkspaceIngressRuleSchema
          )
        )
        .optional(),
      allowRules: z
        .array(
          z.lazy(
            () => marshalIngressNetworkPolicy_CrossWorkspaceIngressRuleSchema
          )
        )
        .optional(),
    })
    .transform(d => ({
      restriction_mode: d.restrictionMode,
      deny_rules: d.denyRules,
      allow_rules: d.allowRules,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_CrossWorkspaceIngressRuleSchema: z.ZodType =
  z
    .object({
      origin: z
        .lazy(
          () => marshalIngressNetworkPolicy_CrossWorkspaceRequestOriginSchema
        )
        .optional(),
      destination: z
        .lazy(() => marshalIngressNetworkPolicy_RequestDestinationSchema)
        .optional(),
      authentication: z
        .lazy(() => marshalIngressNetworkPolicy_AuthenticationSchema)
        .optional(),
      label: z.string().optional(),
    })
    .transform(d => ({
      origin: d.origin,
      destination: d.destination,
      authentication: d.authentication,
      label: d.label,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_CrossWorkspaceRequestOriginSchema: z.ZodType =
  z
    .object({
      source: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('allSourceWorkspaces'),
            allSourceWorkspaces: z.boolean(),
          }),
          z.object({
            $case: z.literal('selectedWorkspaces'),
            selectedWorkspaces: z.lazy(
              () => marshalIngressNetworkPolicy_WorkspaceIdListSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.source?.$case === 'allSourceWorkspaces' && {
        all_source_workspaces: d.source.allSourceWorkspaces,
      }),
      ...(d.source?.$case === 'selectedWorkspaces' && {
        selected_workspaces: d.source.selectedWorkspaces,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_EndpointsSchema: z.ZodType = z
  .object({
    endpointIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    endpoint_ids: d.endpointIds,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_IpRangesSchema: z.ZodType = z
  .object({
    ipRanges: z.array(z.string()).optional(),
  })
  .transform(d => ({
    ip_ranges: d.ipRanges,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_LakebaseRuntimeDestinationSchema: z.ZodType =
  z
    .object({
      allDestinations: z.boolean().optional(),
    })
    .transform(d => ({
      all_destinations: d.allDestinations,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_ManagedClientApplicationSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
      regions: z.array(z.string()).optional(),
    })
    .transform(d => ({
      name: d.name,
      regions: d.regions,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_PrivateAccessSchema: z.ZodType = z
  .object({
    restrictionMode: z.string().optional(),
    denyRules: z
      .array(z.lazy(() => marshalIngressNetworkPolicy_PrivateIngressRuleSchema))
      .optional(),
    allowRules: z
      .array(z.lazy(() => marshalIngressNetworkPolicy_PrivateIngressRuleSchema))
      .optional(),
  })
  .transform(d => ({
    restriction_mode: d.restrictionMode,
    deny_rules: d.denyRules,
    allow_rules: d.allowRules,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_PrivateIngressRuleSchema: z.ZodType = z
  .object({
    origin: z
      .lazy(() => marshalIngressNetworkPolicy_PrivateRequestOriginSchema)
      .optional(),
    destination: z
      .lazy(() => marshalIngressNetworkPolicy_RequestDestinationSchema)
      .optional(),
    authentication: z
      .lazy(() => marshalIngressNetworkPolicy_AuthenticationSchema)
      .optional(),
    label: z.string().optional(),
  })
  .transform(d => ({
    origin: d.origin,
    destination: d.destination,
    authentication: d.authentication,
    label: d.label,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_PrivateRequestOriginSchema: z.ZodType =
  z
    .object({
      source: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('endpoints'),
            endpoints: z.lazy(
              () => marshalIngressNetworkPolicy_EndpointsSchema
            ),
          }),
          z.object({
            $case: z.literal('allRegisteredEndpoints'),
            allRegisteredEndpoints: z.boolean(),
          }),
          z.object({
            $case: z.literal('azureWorkspacePrivateLink'),
            azureWorkspacePrivateLink: z.boolean(),
          }),
          z.object({
            $case: z.literal('allPrivateAccess'),
            allPrivateAccess: z.boolean(),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.source?.$case === 'endpoints' && {endpoints: d.source.endpoints}),
      ...(d.source?.$case === 'allRegisteredEndpoints' && {
        all_registered_endpoints: d.source.allRegisteredEndpoints,
      }),
      ...(d.source?.$case === 'azureWorkspacePrivateLink' && {
        azure_workspace_private_link: d.source.azureWorkspacePrivateLink,
      }),
      ...(d.source?.$case === 'allPrivateAccess' && {
        all_private_access: d.source.allPrivateAccess,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_PublicAccessSchema: z.ZodType = z
  .object({
    restrictionMode: z.string().optional(),
    denyRules: z
      .array(z.lazy(() => marshalIngressNetworkPolicy_PublicIngressRuleSchema))
      .optional(),
    allowRules: z
      .array(z.lazy(() => marshalIngressNetworkPolicy_PublicIngressRuleSchema))
      .optional(),
  })
  .transform(d => ({
    restriction_mode: d.restrictionMode,
    deny_rules: d.denyRules,
    allow_rules: d.allowRules,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_PublicIngressRuleSchema: z.ZodType = z
  .object({
    origin: z
      .lazy(() => marshalIngressNetworkPolicy_PublicRequestOriginSchema)
      .optional(),
    destination: z
      .lazy(() => marshalIngressNetworkPolicy_RequestDestinationSchema)
      .optional(),
    authentication: z
      .lazy(() => marshalIngressNetworkPolicy_AuthenticationSchema)
      .optional(),
    label: z.string().optional(),
  })
  .transform(d => ({
    origin: d.origin,
    destination: d.destination,
    authentication: d.authentication,
    label: d.label,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_PublicRequestOriginSchema: z.ZodType =
  z
    .object({
      source: z
        .discriminatedUnion('$case', [
          z.object({$case: z.literal('allIpRanges'), allIpRanges: z.boolean()}),
          z.object({
            $case: z.literal('includedIpRanges'),
            includedIpRanges: z.lazy(
              () => marshalIngressNetworkPolicy_IpRangesSchema
            ),
          }),
          z.object({
            $case: z.literal('excludedIpRanges'),
            excludedIpRanges: z.lazy(
              () => marshalIngressNetworkPolicy_IpRangesSchema
            ),
          }),
          z.object({
            $case: z.literal('managedClientApplication'),
            managedClientApplication: z.lazy(
              () => marshalIngressNetworkPolicy_ManagedClientApplicationSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.source?.$case === 'allIpRanges' && {
        all_ip_ranges: d.source.allIpRanges,
      }),
      ...(d.source?.$case === 'includedIpRanges' && {
        included_ip_ranges: d.source.includedIpRanges,
      }),
      ...(d.source?.$case === 'excludedIpRanges' && {
        excluded_ip_ranges: d.source.excludedIpRanges,
      }),
      ...(d.source?.$case === 'managedClientApplication' && {
        managed_client_application: d.source.managedClientApplication,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_RequestDestinationSchema: z.ZodType = z
  .object({
    allDestinations: z.boolean().optional(),
    workspaceUi: z
      .lazy(() => marshalIngressNetworkPolicy_WorkspaceUiDestinationSchema)
      .optional(),
    workspaceApi: z
      .lazy(() => marshalIngressNetworkPolicy_WorkspaceApiDestinationSchema)
      .optional(),
    appsRuntime: z
      .lazy(() => marshalIngressNetworkPolicy_AppsRuntimeDestinationSchema)
      .optional(),
    lakebaseRuntime: z
      .lazy(() => marshalIngressNetworkPolicy_LakebaseRuntimeDestinationSchema)
      .optional(),
    accountUi: z
      .lazy(() => marshalIngressNetworkPolicy_AccountUiDestinationSchema)
      .optional(),
    accountApi: z
      .lazy(() => marshalIngressNetworkPolicy_AccountApiDestinationSchema)
      .optional(),
    accountDatabricksOne: z
      .lazy(
        () => marshalIngressNetworkPolicy_AccountDatabricksOneDestinationSchema
      )
      .optional(),
  })
  .transform(d => ({
    all_destinations: d.allDestinations,
    workspace_ui: d.workspaceUi,
    workspace_api: d.workspaceApi,
    apps_runtime: d.appsRuntime,
    lakebase_runtime: d.lakebaseRuntime,
    account_ui: d.accountUi,
    account_api: d.accountApi,
    account_databricks_one: d.accountDatabricksOne,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_WorkspaceApiDestinationSchema: z.ZodType =
  z
    .object({
      scopes: z.array(z.string()).optional(),
      scopeQualifier: z.string().optional(),
      excludedScopes: z.array(z.string()).optional(),
    })
    .transform(d => ({
      scopes: d.scopes,
      scope_qualifier: d.scopeQualifier,
      excluded_scopes: d.excludedScopes,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_WorkspaceIdListSchema: z.ZodType = z
  .object({
    workspaceIds: z.array(z.bigint()).optional(),
  })
  .transform(d => ({
    workspace_ids: d.workspaceIds,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalIngressNetworkPolicy_WorkspaceUiDestinationSchema: z.ZodType =
  z
    .object({
      allDestinations: z.boolean().optional(),
    })
    .transform(d => ({
      all_destinations: d.allDestinations,
    }));

export const marshalIpAccessListSchema: z.ZodType = z
  .object({
    listId: z.string().optional(),
    label: z.string().optional(),
    ipAddresses: z.array(z.string()).optional(),
    addressCount: z.number().int().optional(),
    listType: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.bigint().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.bigint().optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    list_id: d.listId,
    label: d.label,
    ip_addresses: d.ipAddresses,
    address_count: d.addressCount,
    list_type: d.listType,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    enabled: d.enabled,
  }));

export const marshalListAccountIpAccessListsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
  }));

export const marshalListAccountIpAccessListsResponseSchema: z.ZodType = z
  .object({
    ipAccessLists: z
      .array(z.lazy(() => marshalAccountIpAccessListSchema))
      .optional(),
  })
  .transform(d => ({
    ip_access_lists: d.ipAccessLists,
  }));

export const marshalListEndpointsRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListEndpointsResponseSchema: z.ZodType = z
  .object({
    items: z.array(z.lazy(() => marshalEndpointSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    items: d.items,
    next_page_token: d.nextPageToken,
  }));

export const marshalListIpAccessListsSchema: z.ZodType = z.object({});

export const marshalListIpAccessListsResponseSchema: z.ZodType = z
  .object({
    ipAccessLists: z.array(z.lazy(() => marshalIpAccessListSchema)).optional(),
  })
  .transform(d => ({
    ip_access_lists: d.ipAccessLists,
  }));

export const marshalListNccPrivateEndpointRulesRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    networkConnectivityConfigId: z.string().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    network_connectivity_config_id: d.networkConnectivityConfigId,
    page_token: d.pageToken,
  }));

export const marshalListNccPrivateEndpointRulesResponseSchema: z.ZodType = z
  .object({
    items: z
      .array(z.lazy(() => marshalNccPrivateEndpointRuleSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    items: d.items,
    next_page_token: d.nextPageToken,
  }));

export const marshalListNetworkConnectivityConfigsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    page_token: d.pageToken,
  }));

export const marshalListNetworkConnectivityConfigsResponseSchema: z.ZodType = z
  .object({
    items: z
      .array(z.lazy(() => marshalNetworkConnectivityConfigSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    items: d.items,
    next_page_token: d.nextPageToken,
  }));

export const marshalListNetworkPoliciesRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    page_token: d.pageToken,
  }));

export const marshalListNetworkPoliciesResponseSchema: z.ZodType = z
  .object({
    items: z.array(z.lazy(() => marshalAccountNetworkPolicySchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    items: d.items,
    next_page_token: d.nextPageToken,
  }));

export const marshalListNetworkRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
  }));

export const marshalListNetworkResponseSchema: z.ZodType = z
  .object({
    networks: z.array(z.lazy(() => marshalNetworkSchema)).optional(),
  })
  .transform(d => ({
    networks: d.networks,
  }));

export const marshalListPrivateAccessSettingsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
  }));

export const marshalListPrivateAccessSettingsResponseSchema: z.ZodType = z
  .object({
    privateAccessSettings: z
      .array(z.lazy(() => marshalPrivateAccessSettingsSchema))
      .optional(),
  })
  .transform(d => ({
    private_access_settings: d.privateAccessSettings,
  }));

export const marshalListPrivateNetworkGatewaysRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_token: d.pageToken,
  }));

export const marshalListPrivateNetworkGatewaysResponseSchema: z.ZodType = z
  .object({
    privateNetworkGateways: z
      .array(z.lazy(() => marshalPrivateNetworkGatewaySchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    private_network_gateways: d.privateNetworkGateways,
    next_page_token: d.nextPageToken,
  }));

export const marshalListVpcEndpointRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
  }));

export const marshalListVpcEndpointResponseSchema: z.ZodType = z
  .object({
    vpcEndpoints: z.array(z.lazy(() => marshalVpcEndpointSchema)).optional(),
  })
  .transform(d => ({
    vpc_endpoints: d.vpcEndpoints,
  }));

export const marshalNccPrivateEndpointRuleSchema: z.ZodType = z
  .object({
    ruleId: z.string().optional(),
    networkConnectivityConfigId: z.string().optional(),
    connectionState: z.string().optional(),
    domainNames: z.array(z.string()).optional(),
    creationTime: z.bigint().optional(),
    updatedTime: z.bigint().optional(),
    deactivated: z.boolean().optional(),
    deactivatedAt: z.bigint().optional(),
    errorMessage: z.string().optional(),
    resourceId: z.string().optional(),
    groupId: z.string().optional(),
    endpointName: z.string().optional(),
    accountId: z.string().optional(),
    endpointService: z.string().optional(),
    resourceNames: z.array(z.string()).optional(),
    vpcEndpointId: z.string().optional(),
    enabled: z.boolean().optional(),
    endpoint: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('gcpEndpoint'),
          gcpEndpoint: z.lazy(() => marshalGcpEndpointSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    rule_id: d.ruleId,
    network_connectivity_config_id: d.networkConnectivityConfigId,
    connection_state: d.connectionState,
    domain_names: d.domainNames,
    creation_time: d.creationTime,
    updated_time: d.updatedTime,
    deactivated: d.deactivated,
    deactivated_at: d.deactivatedAt,
    error_message: d.errorMessage,
    resource_id: d.resourceId,
    group_id: d.groupId,
    endpoint_name: d.endpointName,
    account_id: d.accountId,
    endpoint_service: d.endpointService,
    resource_names: d.resourceNames,
    vpc_endpoint_id: d.vpcEndpointId,
    enabled: d.enabled,
    ...(d.endpoint?.$case === 'gcpEndpoint' && {
      gcp_endpoint: d.endpoint.gcpEndpoint,
    }),
  }));

export const marshalNetworkSchema: z.ZodType = z
  .object({
    networkId: z.string().optional(),
    accountId: z.string().optional(),
    workspaceId: z.bigint().optional(),
    vpcId: z.string().optional(),
    subnetIds: z.array(z.string()).optional(),
    securityGroupIds: z.array(z.string()).optional(),
    vpcStatus: z.string().optional(),
    errorMessages: z.array(z.lazy(() => marshalNetworkHealthSchema)).optional(),
    networkName: z.string().optional(),
    creationTime: z.bigint().optional(),
    warningMessages: z
      .array(z.lazy(() => marshalNetworkWarningSchema))
      .optional(),
    vpcEndpoints: z.lazy(() => marshalNetworkVpcEndpointsSchema).optional(),
    networkInfo: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('gcpNetworkInfo'),
          gcpNetworkInfo: z.lazy(() => marshalGcpNetworkInfoSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    network_id: d.networkId,
    account_id: d.accountId,
    workspace_id: d.workspaceId,
    vpc_id: d.vpcId,
    subnet_ids: d.subnetIds,
    security_group_ids: d.securityGroupIds,
    vpc_status: d.vpcStatus,
    error_messages: d.errorMessages,
    network_name: d.networkName,
    creation_time: d.creationTime,
    warning_messages: d.warningMessages,
    vpc_endpoints: d.vpcEndpoints,
    ...(d.networkInfo?.$case === 'gcpNetworkInfo' && {
      gcp_network_info: d.networkInfo.gcpNetworkInfo,
    }),
  }));

export const marshalNetworkConnectivityConfigSchema: z.ZodType = z
  .object({
    networkConnectivityConfigId: z.string().optional(),
    accountId: z.string().optional(),
    name: z.string().optional(),
    region: z.string().optional(),
    egressConfig: z
      .lazy(
        () => marshalCustomerFacingNetworkConnectivityConfigEgressConfigSchema
      )
      .optional(),
    updatedTime: z.bigint().optional(),
    creationTime: z.bigint().optional(),
    billingWorkspaceId: z.bigint().optional(),
  })
  .transform(d => ({
    network_connectivity_config_id: d.networkConnectivityConfigId,
    account_id: d.accountId,
    name: d.name,
    region: d.region,
    egress_config: d.egressConfig,
    updated_time: d.updatedTime,
    creation_time: d.creationTime,
    billing_workspace_id: d.billingWorkspaceId,
  }));

export const marshalNetworkConnectivityConfigAwsPrivateEndpointRuleSchema: z.ZodType =
  z
    .object({
      ruleId: z.string().optional(),
      networkConnectivityConfigId: z.string().optional(),
      accountId: z.string().optional(),
      endpointService: z.string().optional(),
      domainNames: z.array(z.string()).optional(),
      resourceNames: z.array(z.string()).optional(),
      vpcEndpointId: z.string().optional(),
      connectionState: z.string().optional(),
      creationTime: z.bigint().optional(),
      updatedTime: z.bigint().optional(),
      deactivated: z.boolean().optional(),
      deactivatedAt: z.bigint().optional(),
      enabled: z.boolean().optional(),
      errorMessage: z.string().optional(),
    })
    .transform(d => ({
      rule_id: d.ruleId,
      network_connectivity_config_id: d.networkConnectivityConfigId,
      account_id: d.accountId,
      endpoint_service: d.endpointService,
      domain_names: d.domainNames,
      resource_names: d.resourceNames,
      vpc_endpoint_id: d.vpcEndpointId,
      connection_state: d.connectionState,
      creation_time: d.creationTime,
      updated_time: d.updatedTime,
      deactivated: d.deactivated,
      deactivated_at: d.deactivatedAt,
      enabled: d.enabled,
      error_message: d.errorMessage,
    }));

export const marshalNetworkConnectivityConfigAzurePrivateEndpointRuleSchema: z.ZodType =
  z
    .object({
      ruleId: z.string().optional(),
      networkConnectivityConfigId: z.string().optional(),
      resourceId: z.string().optional(),
      groupId: z.string().optional(),
      endpointName: z.string().optional(),
      connectionState: z.string().optional(),
      creationTime: z.bigint().optional(),
      updatedTime: z.bigint().optional(),
      deactivated: z.boolean().optional(),
      deactivatedAt: z.bigint().optional(),
      domainNames: z.array(z.string()).optional(),
      errorMessage: z.string().optional(),
    })
    .transform(d => ({
      rule_id: d.ruleId,
      network_connectivity_config_id: d.networkConnectivityConfigId,
      resource_id: d.resourceId,
      group_id: d.groupId,
      endpoint_name: d.endpointName,
      connection_state: d.connectionState,
      creation_time: d.creationTime,
      updated_time: d.updatedTime,
      deactivated: d.deactivated,
      deactivated_at: d.deactivatedAt,
      domain_names: d.domainNames,
      error_message: d.errorMessage,
    }));

export const marshalNetworkConnectivityConfigEgressConfigSchema: z.ZodType =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalNetworkConnectivityConfigEgressConfig_DefaultRuleSchema: z.ZodType =
  z
    .object({
      azureServiceEndpointRule: z
        .lazy(
          () =>
            marshalNetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRuleSchema
        )
        .optional(),
      awsStableIpRule: z
        .lazy(
          () =>
            marshalNetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRuleSchema
        )
        .optional(),
    })
    .transform(d => ({
      azure_service_endpoint_rule: d.azureServiceEndpointRule,
      aws_stable_ip_rule: d.awsStableIpRule,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalNetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRuleSchema: z.ZodType =
  z
    .object({
      cidrBlocks: z.array(z.string()).optional(),
    })
    .transform(d => ({
      cidr_blocks: d.cidrBlocks,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalNetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRuleSchema: z.ZodType =
  z
    .object({
      targetRegion: z.string().optional(),
      targetServices: z.array(z.string()).optional(),
      subnets: z.array(z.string()).optional(),
    })
    .transform(d => ({
      target_region: d.targetRegion,
      target_services: d.targetServices,
      subnets: d.subnets,
    }));

export const marshalNetworkHealthSchema: z.ZodType = z
  .object({
    errorType: z.string().optional(),
    errorMessage: z.string().optional(),
  })
  .transform(d => ({
    error_type: d.errorType,
    error_message: d.errorMessage,
  }));

export const marshalNetworkVpcEndpointsSchema: z.ZodType = z
  .object({
    restApi: z.array(z.string()).optional(),
    dataplaneRelay: z.array(z.string()).optional(),
  })
  .transform(d => ({
    rest_api: d.restApi,
    dataplane_relay: d.dataplaneRelay,
  }));

export const marshalNetworkWarningSchema: z.ZodType = z
  .object({
    warningType: z.string().optional(),
    warningMessage: z.string().optional(),
  })
  .transform(d => ({
    warning_type: d.warningType,
    warning_message: d.warningMessage,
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

export const marshalPrivateAccessSettingsSchema: z.ZodType = z
  .object({
    privateAccessSettingsId: z.string().optional(),
    accountId: z.string().optional(),
    privateAccessSettingsName: z.string().optional(),
    region: z.string().optional(),
    publicAccessEnabled: z.boolean().optional(),
    privateAccessLevel: z.string().optional(),
    allowedVpcEndpointIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    private_access_settings_id: d.privateAccessSettingsId,
    account_id: d.accountId,
    private_access_settings_name: d.privateAccessSettingsName,
    region: d.region,
    public_access_enabled: d.publicAccessEnabled,
    private_access_level: d.privateAccessLevel,
    allowed_vpc_endpoint_ids: d.allowedVpcEndpointIds,
  }));

export const marshalPrivateNetworkGatewaySchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    displayName: z.string().optional(),
    cloudConnection: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('azureCloudConnection'),
          azureCloudConnection: z.lazy(
            () => marshalPrivateNetworkGateway_AzureCloudConnectionSchema
          ),
        }),
        z.object({
          $case: z.literal('awsCloudConnection'),
          awsCloudConnection: z.lazy(
            () => marshalPrivateNetworkGateway_AwsCloudConnectionSchema
          ),
        }),
      ])
      .optional(),
    destinations: z
      .array(z.lazy(() => marshalPrivateNetworkGateway_DestinationSchema))
      .optional(),
    privateDnsResolvers: z
      .array(
        z.lazy(() => marshalPrivateNetworkGateway_PrivateDnsResolverSchema)
      )
      .optional(),
    trafficMode: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    state: z.string().optional(),
    errorMessage: z.string().optional(),
    bandwidthTierGigabitsPerSecond: z.number().int().optional(),
  })
  .transform(d => ({
    name: d.name,
    display_name: d.displayName,
    ...(d.cloudConnection?.$case === 'azureCloudConnection' && {
      azure_cloud_connection: d.cloudConnection.azureCloudConnection,
    }),
    ...(d.cloudConnection?.$case === 'awsCloudConnection' && {
      aws_cloud_connection: d.cloudConnection.awsCloudConnection,
    }),
    destinations: d.destinations,
    private_dns_resolvers: d.privateDnsResolvers,
    traffic_mode: d.trafficMode,
    create_time: d.createTime,
    update_time: d.updateTime,
    state: d.state,
    error_message: d.errorMessage,
    bandwidth_tier_gigabits_per_second: d.bandwidthTierGigabitsPerSecond,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPrivateNetworkGateway_AwsCloudConnectionSchema: z.ZodType =
  z
    .object({
      gatewaySubnets: z
        .array(
          z.lazy(
            () =>
              marshalPrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnetSchema
          )
        )
        .optional(),
      crossAccountRole: z
        .lazy(
          () =>
            marshalPrivateNetworkGateway_AwsCloudConnection_CrossAccountRoleSchema
        )
        .optional(),
      securityGroupIds: z.array(z.string()).optional(),
    })
    .transform(d => ({
      gateway_subnets: d.gatewaySubnets,
      cross_account_role: d.crossAccountRole,
      security_group_ids: d.securityGroupIds,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnetSchema: z.ZodType =
  z
    .object({
      subnetId: z.string().optional(),
    })
    .transform(d => ({
      subnet_id: d.subnetId,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPrivateNetworkGateway_AwsCloudConnection_CrossAccountRoleSchema: z.ZodType =
  z
    .object({
      roleArn: z.string().optional(),
    })
    .transform(d => ({
      role_arn: d.roleArn,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPrivateNetworkGateway_AzureCloudConnectionSchema: z.ZodType =
  z
    .object({
      gatewaySubnet: z
        .lazy(
          () =>
            marshalPrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnetSchema
        )
        .optional(),
    })
    .transform(d => ({
      gateway_subnet: d.gatewaySubnet,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnetSchema: z.ZodType =
  z
    .object({
      resourceId: z.string().optional(),
    })
    .transform(d => ({
      resource_id: d.resourceId,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPrivateNetworkGateway_DestinationSchema: z.ZodType = z
  .object({
    destinationType: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    destination_type: d.destinationType,
    value: d.value,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPrivateNetworkGateway_PrivateDnsResolverSchema: z.ZodType =
  z
    .object({
      resolverType: z.string().optional(),
      value: z.string().optional(),
    })
    .transform(d => ({
      resolver_type: d.resolverType,
      value: d.value,
    }));

export const marshalPrivateNetworkGatewayOperationMetadataSchema: z.ZodType = z
  .object({
    operationType: z.string().optional(),
  })
  .transform(d => ({
    operation_type: d.operationType,
  }));

export const marshalReplaceAccountIpAccessListRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    listId: z.string().optional(),
    label: z.string().optional(),
    listType: z.string().optional(),
    ipAddresses: z.array(z.string()).optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    list_id: d.listId,
    label: d.label,
    list_type: d.listType,
    ip_addresses: d.ipAddresses,
    enabled: d.enabled,
  }));

export const marshalReplaceAccountIpAccessListResponseSchema: z.ZodType = z
  .object({
    ipAccessList: z.lazy(() => marshalAccountIpAccessListSchema).optional(),
  })
  .transform(d => ({
    ip_access_list: d.ipAccessList,
  }));

export const marshalReplaceIpAccessListRequestSchema: z.ZodType = z
  .object({
    listId: z.string().optional(),
    label: z.string().optional(),
    listType: z.string().optional(),
    ipAddresses: z.array(z.string()).optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    list_id: d.listId,
    label: d.label,
    list_type: d.listType,
    ip_addresses: d.ipAddresses,
    enabled: d.enabled,
  }));

export const marshalReplaceIpAccessListResponseSchema: z.ZodType = z
  .object({
    ipAccessList: z.lazy(() => marshalIpAccessListSchema).optional(),
  })
  .transform(d => ({
    ip_access_list: d.ipAccessList,
  }));

export const marshalUpdateAccountIpAccessListRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    listId: z.string().optional(),
    label: z.string().optional(),
    listType: z.string().optional(),
    ipAddresses: z.array(z.string()).optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    list_id: d.listId,
    label: d.label,
    list_type: d.listType,
    ip_addresses: d.ipAddresses,
    enabled: d.enabled,
  }));

export const marshalUpdateAccountIpAccessListResponseSchema: z.ZodType = z
  .object({
    ipAccessList: z.lazy(() => marshalAccountIpAccessListSchema).optional(),
  })
  .transform(d => ({
    ip_access_list: d.ipAccessList,
  }));

export const marshalUpdateIpAccessListRequestSchema: z.ZodType = z
  .object({
    listId: z.string().optional(),
    label: z.string().optional(),
    listType: z.string().optional(),
    ipAddresses: z.array(z.string()).optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    list_id: d.listId,
    label: d.label,
    list_type: d.listType,
    ip_addresses: d.ipAddresses,
    enabled: d.enabled,
  }));

export const marshalUpdateIpAccessListResponseSchema: z.ZodType = z
  .object({
    ipAccessList: z.lazy(() => marshalIpAccessListSchema).optional(),
  })
  .transform(d => ({
    ip_access_list: d.ipAccessList,
  }));

export const marshalUpdateNccPrivateEndpointRuleRequestSchema: z.ZodType = z
  .object({
    networkConnectivityConfigId: z.string().optional(),
    accountId: z.string().optional(),
    privateEndpointRuleId: z.string().optional(),
    privateEndpointRule: z
      .lazy(() => marshalUpdatePrivateEndpointRuleSchema)
      .optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    network_connectivity_config_id: d.networkConnectivityConfigId,
    account_id: d.accountId,
    private_endpoint_rule_id: d.privateEndpointRuleId,
    private_endpoint_rule: d.privateEndpointRule,
    update_mask: d.updateMask,
  }));

export const marshalUpdateNetworkConnectivityConfigRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    networkConnectivityConfigId: z.string().optional(),
    networkConnectivityConfig: z
      .lazy(() => marshalNetworkConnectivityConfigSchema)
      .optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    network_connectivity_config_id: d.networkConnectivityConfigId,
    network_connectivity_config: d.networkConnectivityConfig,
    update_mask: d.updateMask,
  }));

export const marshalUpdateNetworkPolicyRequestSchema: z.ZodType = z
  .object({
    networkPolicyId: z.string().optional(),
    accountId: z.string().optional(),
    networkPolicy: z.lazy(() => marshalAccountNetworkPolicySchema).optional(),
  })
  .transform(d => ({
    network_policy_id: d.networkPolicyId,
    account_id: d.accountId,
    network_policy: d.networkPolicy,
  }));

export const marshalUpdatePrivateAccessSettingsRequestSchema: z.ZodType = z
  .object({
    customerFacingPrivateAccessSettings: z
      .lazy(() => marshalPrivateAccessSettingsSchema)
      .optional(),
  })
  .transform(d => ({
    customer_facing_private_access_settings:
      d.customerFacingPrivateAccessSettings,
  }));

export const marshalUpdatePrivateEndpointRuleSchema: z.ZodType = z
  .object({
    ruleId: z.string().optional(),
    networkConnectivityConfigId: z.string().optional(),
    connectionState: z.string().optional(),
    domainNames: z.array(z.string()).optional(),
    creationTime: z.bigint().optional(),
    updatedTime: z.bigint().optional(),
    deactivated: z.boolean().optional(),
    deactivatedAt: z.bigint().optional(),
    errorMessage: z.string().optional(),
    resourceId: z.string().optional(),
    groupId: z.string().optional(),
    endpointName: z.string().optional(),
    accountId: z.string().optional(),
    endpointService: z.string().optional(),
    resourceNames: z.array(z.string()).optional(),
    vpcEndpointId: z.string().optional(),
    enabled: z.boolean().optional(),
    endpoint: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('gcpEndpoint'),
          gcpEndpoint: z.lazy(() => marshalGcpEndpointSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    rule_id: d.ruleId,
    network_connectivity_config_id: d.networkConnectivityConfigId,
    connection_state: d.connectionState,
    domain_names: d.domainNames,
    creation_time: d.creationTime,
    updated_time: d.updatedTime,
    deactivated: d.deactivated,
    deactivated_at: d.deactivatedAt,
    error_message: d.errorMessage,
    resource_id: d.resourceId,
    group_id: d.groupId,
    endpoint_name: d.endpointName,
    account_id: d.accountId,
    endpoint_service: d.endpointService,
    resource_names: d.resourceNames,
    vpc_endpoint_id: d.vpcEndpointId,
    enabled: d.enabled,
    ...(d.endpoint?.$case === 'gcpEndpoint' && {
      gcp_endpoint: d.endpoint.gcpEndpoint,
    }),
  }));

export const marshalUpdatePrivateNetworkGatewayRequestSchema: z.ZodType = z
  .object({
    privateNetworkGateway: z
      .lazy(() => marshalPrivateNetworkGatewaySchema)
      .optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    private_network_gateway: d.privateNetworkGateway,
    update_mask: d.updateMask,
  }));

export const marshalUpdateWorkspaceNetworkOptionRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    workspaceId: z.bigint().optional(),
    workspaceNetworkOption: z
      .lazy(() => marshalWorkspaceNetworkOptionSchema)
      .optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    workspace_id: d.workspaceId,
    workspace_network_option: d.workspaceNetworkOption,
  }));

export const marshalVpcEndpointSchema: z.ZodType = z
  .object({
    vpcEndpointId: z.string().optional(),
    accountId: z.string().optional(),
    vpcEndpointName: z.string().optional(),
    awsVpcEndpointId: z.string().optional(),
    awsEndpointServiceId: z.string().optional(),
    useCase: z.string().optional(),
    region: z.string().optional(),
    awsAccountId: z.string().optional(),
    state: z.string().optional(),
    vpcEndpointInfo: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('gcpVpcEndpointInfo'),
          gcpVpcEndpointInfo: z.lazy(() => marshalGcpVpcEndpointInfoSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    vpc_endpoint_id: d.vpcEndpointId,
    account_id: d.accountId,
    vpc_endpoint_name: d.vpcEndpointName,
    aws_vpc_endpoint_id: d.awsVpcEndpointId,
    aws_endpoint_service_id: d.awsEndpointServiceId,
    use_case: d.useCase,
    region: d.region,
    aws_account_id: d.awsAccountId,
    state: d.state,
    ...(d.vpcEndpointInfo?.$case === 'gcpVpcEndpointInfo' && {
      gcp_vpc_endpoint_info: d.vpcEndpointInfo.gcpVpcEndpointInfo,
    }),
  }));

export const marshalWorkspaceNetworkOptionSchema: z.ZodType = z
  .object({
    networkPolicyId: z.string().optional(),
    workspaceId: z.bigint().optional(),
  })
  .transform(d => ({
    network_policy_id: d.networkPolicyId,
    workspace_id: d.workspaceId,
  }));

const customerFacingNetworkConnectivityConfigEgressConfigFieldMaskSchema: FieldMaskSchema =
  {
    defaultRules: {
      wire: 'default_rules',
      children: () =>
        networkConnectivityConfigEgressConfig_DefaultRuleFieldMaskSchema,
    },
    targetRules: {
      wire: 'target_rules',
      children: () =>
        customerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRuleFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const customerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRuleFieldMaskSchema: FieldMaskSchema =
  {
    awsPrivateEndpointRules: {wire: 'aws_private_endpoint_rules'},
    azurePrivateEndpointRules: {wire: 'azure_private_endpoint_rules'},
  };

const gcpEndpointFieldMaskSchema: FieldMaskSchema = {
  allVpcScServices: {wire: 'all_vpc_sc_services'},
  googleApiEndpoints: {
    wire: 'google_api_endpoints',
    children: () => googleApiEndpointsFieldMaskSchema,
  },
  pscEndpointUri: {wire: 'psc_endpoint_uri'},
  serviceAttachment: {wire: 'service_attachment'},
};

const googleApiEndpointsFieldMaskSchema: FieldMaskSchema = {
  endpoints: {wire: 'endpoints'},
};

const networkConnectivityConfigFieldMaskSchema: FieldMaskSchema = {
  accountId: {wire: 'account_id'},
  billingWorkspaceId: {wire: 'billing_workspace_id'},
  creationTime: {wire: 'creation_time'},
  egressConfig: {
    wire: 'egress_config',
    children: () =>
      customerFacingNetworkConnectivityConfigEgressConfigFieldMaskSchema,
  },
  name: {wire: 'name'},
  networkConnectivityConfigId: {wire: 'network_connectivity_config_id'},
  region: {wire: 'region'},
  updatedTime: {wire: 'updated_time'},
};

export function networkConnectivityConfigFieldMask(
  ...paths: string[]
): FieldMask<NetworkConnectivityConfig> {
  return FieldMask.build<NetworkConnectivityConfig>(
    paths,
    networkConnectivityConfigFieldMaskSchema
  );
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const networkConnectivityConfigEgressConfig_DefaultRuleFieldMaskSchema: FieldMaskSchema =
  {
    awsStableIpRule: {
      wire: 'aws_stable_ip_rule',
      children: () =>
        networkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRuleFieldMaskSchema,
    },
    azureServiceEndpointRule: {
      wire: 'azure_service_endpoint_rule',
      children: () =>
        networkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRuleFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const networkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRuleFieldMaskSchema: FieldMaskSchema =
  {
    cidrBlocks: {wire: 'cidr_blocks'},
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const networkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRuleFieldMaskSchema: FieldMaskSchema =
  {
    subnets: {wire: 'subnets'},
    targetRegion: {wire: 'target_region'},
    targetServices: {wire: 'target_services'},
  };

const privateNetworkGatewayFieldMaskSchema: FieldMaskSchema = {
  awsCloudConnection: {
    wire: 'aws_cloud_connection',
    children: () => privateNetworkGateway_AwsCloudConnectionFieldMaskSchema,
  },
  azureCloudConnection: {
    wire: 'azure_cloud_connection',
    children: () => privateNetworkGateway_AzureCloudConnectionFieldMaskSchema,
  },
  bandwidthTierGigabitsPerSecond: {wire: 'bandwidth_tier_gigabits_per_second'},
  createTime: {wire: 'create_time'},
  destinations: {wire: 'destinations'},
  displayName: {wire: 'display_name'},
  errorMessage: {wire: 'error_message'},
  name: {wire: 'name'},
  privateDnsResolvers: {wire: 'private_dns_resolvers'},
  state: {wire: 'state'},
  trafficMode: {wire: 'traffic_mode'},
  updateTime: {wire: 'update_time'},
};

export function privateNetworkGatewayFieldMask(
  ...paths: string[]
): FieldMask<PrivateNetworkGateway> {
  return FieldMask.build<PrivateNetworkGateway>(
    paths,
    privateNetworkGatewayFieldMaskSchema
  );
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const privateNetworkGateway_AwsCloudConnectionFieldMaskSchema: FieldMaskSchema =
  {
    crossAccountRole: {
      wire: 'cross_account_role',
      children: () =>
        privateNetworkGateway_AwsCloudConnection_CrossAccountRoleFieldMaskSchema,
    },
    gatewaySubnets: {wire: 'gateway_subnets'},
    securityGroupIds: {wire: 'security_group_ids'},
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const privateNetworkGateway_AwsCloudConnection_CrossAccountRoleFieldMaskSchema: FieldMaskSchema =
  {
    roleArn: {wire: 'role_arn'},
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const privateNetworkGateway_AzureCloudConnectionFieldMaskSchema: FieldMaskSchema =
  {
    gatewaySubnet: {
      wire: 'gateway_subnet',
      children: () =>
        privateNetworkGateway_AzureCloudConnection_AzureGatewaySubnetFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const privateNetworkGateway_AzureCloudConnection_AzureGatewaySubnetFieldMaskSchema: FieldMaskSchema =
  {
    resourceId: {wire: 'resource_id'},
  };

const updatePrivateEndpointRuleFieldMaskSchema: FieldMaskSchema = {
  accountId: {wire: 'account_id'},
  connectionState: {wire: 'connection_state'},
  creationTime: {wire: 'creation_time'},
  deactivated: {wire: 'deactivated'},
  deactivatedAt: {wire: 'deactivated_at'},
  domainNames: {wire: 'domain_names'},
  enabled: {wire: 'enabled'},
  endpointName: {wire: 'endpoint_name'},
  endpointService: {wire: 'endpoint_service'},
  errorMessage: {wire: 'error_message'},
  gcpEndpoint: {
    wire: 'gcp_endpoint',
    children: () => gcpEndpointFieldMaskSchema,
  },
  groupId: {wire: 'group_id'},
  networkConnectivityConfigId: {wire: 'network_connectivity_config_id'},
  resourceId: {wire: 'resource_id'},
  resourceNames: {wire: 'resource_names'},
  ruleId: {wire: 'rule_id'},
  updatedTime: {wire: 'updated_time'},
  vpcEndpointId: {wire: 'vpc_endpoint_id'},
};

export function updatePrivateEndpointRuleFieldMask(
  ...paths: string[]
): FieldMask<UpdatePrivateEndpointRule> {
  return FieldMask.build<UpdatePrivateEndpointRule>(
    paths,
    updatePrivateEndpointRuleFieldMaskSchema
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

/** Converts AccountIpAccessList messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountIpAccessList = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountIpAccessList): string =>
    jsonBigint.stringify(marshalAccountIpAccessListSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountIpAccessList =>
    unmarshalAccountIpAccessListSchema.parse(parseJson(json)),
};

/** Converts AccountIpAccessListType messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountIpAccessListType = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountIpAccessListType): string =>
    jsonBigint.stringify(marshalAccountIpAccessListTypeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountIpAccessListType =>
    unmarshalAccountIpAccessListTypeSchema.parse(parseJson(json)),
};

/** Converts AccountNetworkPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AccountNetworkPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: AccountNetworkPolicy): string =>
    jsonBigint.stringify(marshalAccountNetworkPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AccountNetworkPolicy =>
    unmarshalAccountNetworkPolicySchema.parse(parseJson(json)),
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

/** Converts AwsVpcEndpointInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AwsVpcEndpointInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: AwsVpcEndpointInfo): string =>
    jsonBigint.stringify(marshalAwsVpcEndpointInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AwsVpcEndpointInfo =>
    unmarshalAwsVpcEndpointInfoSchema.parse(parseJson(json)),
};

/** Converts AzurePrivateEndpointInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AzurePrivateEndpointInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: AzurePrivateEndpointInfo): string =>
    jsonBigint.stringify(marshalAzurePrivateEndpointInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AzurePrivateEndpointInfo =>
    unmarshalAzurePrivateEndpointInfoSchema.parse(parseJson(json)),
};

/** Converts CreateAccountIpAccessListRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAccountIpAccessListRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAccountIpAccessListRequest): string =>
    jsonBigint.stringify(
      marshalCreateAccountIpAccessListRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAccountIpAccessListRequest =>
    unmarshalCreateAccountIpAccessListRequestSchema.parse(parseJson(json)),
};

/** Converts CreateAccountIpAccessListResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAccountIpAccessListResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAccountIpAccessListResponse): string =>
    jsonBigint.stringify(
      marshalCreateAccountIpAccessListResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAccountIpAccessListResponse =>
    unmarshalCreateAccountIpAccessListResponseSchema.parse(parseJson(json)),
};

/** Converts CreateEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateEndpointRequest): string =>
    jsonBigint.stringify(marshalCreateEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateEndpointRequest =>
    unmarshalCreateEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts CreateIpAccessListRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateIpAccessListRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateIpAccessListRequest): string =>
    jsonBigint.stringify(marshalCreateIpAccessListRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateIpAccessListRequest =>
    unmarshalCreateIpAccessListRequestSchema.parse(parseJson(json)),
};

/** Converts CreateIpAccessListResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateIpAccessListResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateIpAccessListResponse): string =>
    jsonBigint.stringify(
      marshalCreateIpAccessListResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateIpAccessListResponse =>
    unmarshalCreateIpAccessListResponseSchema.parse(parseJson(json)),
};

/** Converts CreateNccPrivateEndpointRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateNccPrivateEndpointRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateNccPrivateEndpointRuleRequest): string =>
    jsonBigint.stringify(
      marshalCreateNccPrivateEndpointRuleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateNccPrivateEndpointRuleRequest =>
    unmarshalCreateNccPrivateEndpointRuleRequestSchema.parse(parseJson(json)),
};

/** Converts CreateNetworkConnectivityConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateNetworkConnectivityConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateNetworkConnectivityConfigRequest): string =>
    jsonBigint.stringify(
      marshalCreateNetworkConnectivityConfigRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateNetworkConnectivityConfigRequest =>
    unmarshalCreateNetworkConnectivityConfigRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreateNetworkConnectivityConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateNetworkConnectivityConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateNetworkConnectivityConfiguration): string =>
    jsonBigint.stringify(
      marshalCreateNetworkConnectivityConfigurationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateNetworkConnectivityConfiguration =>
    unmarshalCreateNetworkConnectivityConfigurationSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreateNetworkPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateNetworkPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateNetworkPolicyRequest): string =>
    jsonBigint.stringify(
      marshalCreateNetworkPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateNetworkPolicyRequest =>
    unmarshalCreateNetworkPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts CreateNetworkRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateNetworkRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateNetworkRequest): string =>
    jsonBigint.stringify(marshalCreateNetworkRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateNetworkRequest =>
    unmarshalCreateNetworkRequestSchema.parse(parseJson(json)),
};

/** Converts CreatePrivateAccessSettingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePrivateAccessSettingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePrivateAccessSettingsRequest): string =>
    jsonBigint.stringify(
      marshalCreatePrivateAccessSettingsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePrivateAccessSettingsRequest =>
    unmarshalCreatePrivateAccessSettingsRequestSchema.parse(parseJson(json)),
};

/** Converts CreatePrivateEndpointRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePrivateEndpointRule = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePrivateEndpointRule): string =>
    jsonBigint.stringify(marshalCreatePrivateEndpointRuleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePrivateEndpointRule =>
    unmarshalCreatePrivateEndpointRuleSchema.parse(parseJson(json)),
};

/** Converts CreatePrivateNetworkGatewayRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePrivateNetworkGatewayRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePrivateNetworkGatewayRequest): string =>
    jsonBigint.stringify(
      marshalCreatePrivateNetworkGatewayRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePrivateNetworkGatewayRequest =>
    unmarshalCreatePrivateNetworkGatewayRequestSchema.parse(parseJson(json)),
};

/** Converts CreateVpcEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateVpcEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateVpcEndpointRequest): string =>
    jsonBigint.stringify(marshalCreateVpcEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateVpcEndpointRequest =>
    unmarshalCreateVpcEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts CrossWorkspacePolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CrossWorkspacePolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: CrossWorkspacePolicy): string =>
    jsonBigint.stringify(marshalCrossWorkspacePolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CrossWorkspacePolicy =>
    unmarshalCrossWorkspacePolicySchema.parse(parseJson(json)),
};

/** Converts CrossWorkspacePolicy_CrossWorkspaceRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CrossWorkspacePolicy_CrossWorkspaceRule = {
  /** Returns the JSON of the message. */
  toJson: (message: CrossWorkspacePolicy_CrossWorkspaceRule): string =>
    jsonBigint.stringify(
      marshalCrossWorkspacePolicy_CrossWorkspaceRuleSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CrossWorkspacePolicy_CrossWorkspaceRule =>
    unmarshalCrossWorkspacePolicy_CrossWorkspaceRuleSchema.parse(
      parseJson(json)
    ),
};

/** Converts CrossWorkspacePolicy_DestinationWorkspaces messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CrossWorkspacePolicy_DestinationWorkspaces = {
  /** Returns the JSON of the message. */
  toJson: (message: CrossWorkspacePolicy_DestinationWorkspaces): string =>
    jsonBigint.stringify(
      marshalCrossWorkspacePolicy_DestinationWorkspacesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CrossWorkspacePolicy_DestinationWorkspaces =>
    unmarshalCrossWorkspacePolicy_DestinationWorkspacesSchema.parse(
      parseJson(json)
    ),
};

/** Converts CrossWorkspacePolicy_SourceWorkspaces messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CrossWorkspacePolicy_SourceWorkspaces = {
  /** Returns the JSON of the message. */
  toJson: (message: CrossWorkspacePolicy_SourceWorkspaces): string =>
    jsonBigint.stringify(
      marshalCrossWorkspacePolicy_SourceWorkspacesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CrossWorkspacePolicy_SourceWorkspaces =>
    unmarshalCrossWorkspacePolicy_SourceWorkspacesSchema.parse(parseJson(json)),
};

/** Converts CrossWorkspacePolicy_WorkspaceIdList messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CrossWorkspacePolicy_WorkspaceIdList = {
  /** Returns the JSON of the message. */
  toJson: (message: CrossWorkspacePolicy_WorkspaceIdList): string =>
    jsonBigint.stringify(
      marshalCrossWorkspacePolicy_WorkspaceIdListSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CrossWorkspacePolicy_WorkspaceIdList =>
    unmarshalCrossWorkspacePolicy_WorkspaceIdListSchema.parse(parseJson(json)),
};

/** Converts CustomerFacingNetworkConnectivityConfigEgressConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CustomerFacingNetworkConnectivityConfigEgressConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: CustomerFacingNetworkConnectivityConfigEgressConfig
  ): string =>
    jsonBigint.stringify(
      marshalCustomerFacingNetworkConnectivityConfigEgressConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): CustomerFacingNetworkConnectivityConfigEgressConfig =>
    unmarshalCustomerFacingNetworkConnectivityConfigEgressConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts CustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRule =
  {
    /** Returns the JSON of the message. */
    toJson: (
      message: CustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRule
    ): string =>
      jsonBigint.stringify(
        marshalCustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRuleSchema.parse(
          message
        )
      ),
    /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
    fromJson: (
      json: string
    ): CustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRule =>
      unmarshalCustomerFacingNetworkConnectivityConfigEgressConfig_CustomerFacingTargetRuleSchema.parse(
        parseJson(json)
      ),
  };

/** Converts DeleteAccountIpAccessListRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteAccountIpAccessListRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteAccountIpAccessListRequest): string =>
    jsonBigint.stringify(
      marshalDeleteAccountIpAccessListRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteAccountIpAccessListRequest =>
    unmarshalDeleteAccountIpAccessListRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteAccountIpAccessListResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteAccountIpAccessListResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteAccountIpAccessListResponse): string =>
    jsonBigint.stringify(
      marshalDeleteAccountIpAccessListResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteAccountIpAccessListResponse =>
    unmarshalDeleteAccountIpAccessListResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteEndpointRequest): string =>
    jsonBigint.stringify(marshalDeleteEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteEndpointRequest =>
    unmarshalDeleteEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteIpAccessListRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteIpAccessListRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteIpAccessListRequest): string =>
    jsonBigint.stringify(marshalDeleteIpAccessListRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteIpAccessListRequest =>
    unmarshalDeleteIpAccessListRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteIpAccessListResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteIpAccessListResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteIpAccessListResponse): string =>
    jsonBigint.stringify(
      marshalDeleteIpAccessListResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteIpAccessListResponse =>
    unmarshalDeleteIpAccessListResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteNccPrivateEndpointRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteNccPrivateEndpointRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteNccPrivateEndpointRuleRequest): string =>
    jsonBigint.stringify(
      marshalDeleteNccPrivateEndpointRuleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteNccPrivateEndpointRuleRequest =>
    unmarshalDeleteNccPrivateEndpointRuleRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteNetworkConnectivityConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteNetworkConnectivityConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteNetworkConnectivityConfigRequest): string =>
    jsonBigint.stringify(
      marshalDeleteNetworkConnectivityConfigRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteNetworkConnectivityConfigRequest =>
    unmarshalDeleteNetworkConnectivityConfigRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts DeleteNetworkPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteNetworkPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteNetworkPolicyRequest): string =>
    jsonBigint.stringify(
      marshalDeleteNetworkPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteNetworkPolicyRequest =>
    unmarshalDeleteNetworkPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteNetworkRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteNetworkRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteNetworkRequest): string =>
    jsonBigint.stringify(marshalDeleteNetworkRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteNetworkRequest =>
    unmarshalDeleteNetworkRequestSchema.parse(parseJson(json)),
};

/** Converts DeletePrivateAccessSettingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePrivateAccessSettingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePrivateAccessSettingsRequest): string =>
    jsonBigint.stringify(
      marshalDeletePrivateAccessSettingsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeletePrivateAccessSettingsRequest =>
    unmarshalDeletePrivateAccessSettingsRequestSchema.parse(parseJson(json)),
};

/** Converts DeletePrivateNetworkGatewayRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePrivateNetworkGatewayRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePrivateNetworkGatewayRequest): string =>
    jsonBigint.stringify(
      marshalDeletePrivateNetworkGatewayRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeletePrivateNetworkGatewayRequest =>
    unmarshalDeletePrivateNetworkGatewayRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteVpcEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteVpcEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteVpcEndpointRequest): string =>
    jsonBigint.stringify(marshalDeleteVpcEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteVpcEndpointRequest =>
    unmarshalDeleteVpcEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts EgressNetworkPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EgressNetworkPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: EgressNetworkPolicy): string =>
    jsonBigint.stringify(marshalEgressNetworkPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EgressNetworkPolicy =>
    unmarshalEgressNetworkPolicySchema.parse(parseJson(json)),
};

/** Converts EgressNetworkPolicy_NetworkAccessPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EgressNetworkPolicy_NetworkAccessPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: EgressNetworkPolicy_NetworkAccessPolicy): string =>
    jsonBigint.stringify(
      marshalEgressNetworkPolicy_NetworkAccessPolicySchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EgressNetworkPolicy_NetworkAccessPolicy =>
    unmarshalEgressNetworkPolicy_NetworkAccessPolicySchema.parse(
      parseJson(json)
    ),
};

/** Converts EgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestination = {
  /** Returns the JSON of the message. */
  toJson: (
    message: EgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestination
  ): string =>
    jsonBigint.stringify(
      marshalEgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestinationSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): EgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestination =>
    unmarshalEgressNetworkPolicy_NetworkAccessPolicy_DatabricksDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination = {
  /** Returns the JSON of the message. */
  toJson: (
    message: EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination
  ): string =>
    jsonBigint.stringify(
      marshalEgressNetworkPolicy_NetworkAccessPolicy_InternetDestinationSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): EgressNetworkPolicy_NetworkAccessPolicy_InternetDestination =>
    unmarshalEgressNetworkPolicy_NetworkAccessPolicy_InternetDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement = {
  /** Returns the JSON of the message. */
  toJson: (
    message: EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement
  ): string =>
    jsonBigint.stringify(
      marshalEgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcementSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): EgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcement =>
    unmarshalEgressNetworkPolicy_NetworkAccessPolicy_PolicyEnforcementSchema.parse(
      parseJson(json)
    ),
};

/** Converts EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination = {
  /** Returns the JSON of the message. */
  toJson: (
    message: EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination
  ): string =>
    jsonBigint.stringify(
      marshalEgressNetworkPolicy_NetworkAccessPolicy_StorageDestinationSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): EgressNetworkPolicy_NetworkAccessPolicy_StorageDestination =>
    unmarshalEgressNetworkPolicy_NetworkAccessPolicy_StorageDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts Endpoint messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Endpoint = {
  /** Returns the JSON of the message. */
  toJson: (message: Endpoint): string =>
    jsonBigint.stringify(marshalEndpointSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Endpoint =>
    unmarshalEndpointSchema.parse(parseJson(json)),
};

/** Converts EndpointUseCase messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointUseCase = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointUseCase): string =>
    jsonBigint.stringify(marshalEndpointUseCaseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointUseCase =>
    unmarshalEndpointUseCaseSchema.parse(parseJson(json)),
};

/** Converts GcpEndpoint messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GcpEndpoint = {
  /** Returns the JSON of the message. */
  toJson: (message: GcpEndpoint): string =>
    jsonBigint.stringify(marshalGcpEndpointSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GcpEndpoint =>
    unmarshalGcpEndpointSchema.parse(parseJson(json)),
};

/** Converts GcpNetworkInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GcpNetworkInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: GcpNetworkInfo): string =>
    jsonBigint.stringify(marshalGcpNetworkInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GcpNetworkInfo =>
    unmarshalGcpNetworkInfoSchema.parse(parseJson(json)),
};

/** Converts GcpPscEndpointInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GcpPscEndpointInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: GcpPscEndpointInfo): string =>
    jsonBigint.stringify(marshalGcpPscEndpointInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GcpPscEndpointInfo =>
    unmarshalGcpPscEndpointInfoSchema.parse(parseJson(json)),
};

/** Converts GcpVpcEndpointInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GcpVpcEndpointInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: GcpVpcEndpointInfo): string =>
    jsonBigint.stringify(marshalGcpVpcEndpointInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GcpVpcEndpointInfo =>
    unmarshalGcpVpcEndpointInfoSchema.parse(parseJson(json)),
};

/** Converts GetAccountIpAccessListRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAccountIpAccessListRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAccountIpAccessListRequest): string =>
    jsonBigint.stringify(
      marshalGetAccountIpAccessListRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAccountIpAccessListRequest =>
    unmarshalGetAccountIpAccessListRequestSchema.parse(parseJson(json)),
};

/** Converts GetAccountIpAccessListResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAccountIpAccessListResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAccountIpAccessListResponse): string =>
    jsonBigint.stringify(
      marshalGetAccountIpAccessListResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAccountIpAccessListResponse =>
    unmarshalGetAccountIpAccessListResponseSchema.parse(parseJson(json)),
};

/** Converts GetEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetEndpointRequest): string =>
    jsonBigint.stringify(marshalGetEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetEndpointRequest =>
    unmarshalGetEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts GetIpAccessListRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetIpAccessListRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetIpAccessListRequest): string =>
    jsonBigint.stringify(marshalGetIpAccessListRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetIpAccessListRequest =>
    unmarshalGetIpAccessListRequestSchema.parse(parseJson(json)),
};

/** Converts GetIpAccessListResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetIpAccessListResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetIpAccessListResponse): string =>
    jsonBigint.stringify(marshalGetIpAccessListResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetIpAccessListResponse =>
    unmarshalGetIpAccessListResponseSchema.parse(parseJson(json)),
};

/** Converts GetNccPrivateEndpointRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetNccPrivateEndpointRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetNccPrivateEndpointRuleRequest): string =>
    jsonBigint.stringify(
      marshalGetNccPrivateEndpointRuleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetNccPrivateEndpointRuleRequest =>
    unmarshalGetNccPrivateEndpointRuleRequestSchema.parse(parseJson(json)),
};

/** Converts GetNetworkConnectivityConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetNetworkConnectivityConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetNetworkConnectivityConfigRequest): string =>
    jsonBigint.stringify(
      marshalGetNetworkConnectivityConfigRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetNetworkConnectivityConfigRequest =>
    unmarshalGetNetworkConnectivityConfigRequestSchema.parse(parseJson(json)),
};

/** Converts GetNetworkPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetNetworkPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetNetworkPolicyRequest): string =>
    jsonBigint.stringify(marshalGetNetworkPolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetNetworkPolicyRequest =>
    unmarshalGetNetworkPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts GetNetworkRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetNetworkRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetNetworkRequest): string =>
    jsonBigint.stringify(marshalGetNetworkRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetNetworkRequest =>
    unmarshalGetNetworkRequestSchema.parse(parseJson(json)),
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

/** Converts GetPrivateAccessSettingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPrivateAccessSettingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPrivateAccessSettingsRequest): string =>
    jsonBigint.stringify(
      marshalGetPrivateAccessSettingsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPrivateAccessSettingsRequest =>
    unmarshalGetPrivateAccessSettingsRequestSchema.parse(parseJson(json)),
};

/** Converts GetPrivateNetworkGatewayRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPrivateNetworkGatewayRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPrivateNetworkGatewayRequest): string =>
    jsonBigint.stringify(
      marshalGetPrivateNetworkGatewayRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPrivateNetworkGatewayRequest =>
    unmarshalGetPrivateNetworkGatewayRequestSchema.parse(parseJson(json)),
};

/** Converts GetVpcEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetVpcEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetVpcEndpointRequest): string =>
    jsonBigint.stringify(marshalGetVpcEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetVpcEndpointRequest =>
    unmarshalGetVpcEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts GetWorkspaceNetworkOptionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetWorkspaceNetworkOptionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetWorkspaceNetworkOptionRequest): string =>
    jsonBigint.stringify(
      marshalGetWorkspaceNetworkOptionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetWorkspaceNetworkOptionRequest =>
    unmarshalGetWorkspaceNetworkOptionRequestSchema.parse(parseJson(json)),
};

/** Converts GoogleApiEndpoints messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GoogleApiEndpoints = {
  /** Returns the JSON of the message. */
  toJson: (message: GoogleApiEndpoints): string =>
    jsonBigint.stringify(marshalGoogleApiEndpointsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GoogleApiEndpoints =>
    unmarshalGoogleApiEndpointsSchema.parse(parseJson(json)),
};

/** Converts IngressNetworkPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy): string =>
    jsonBigint.stringify(marshalIngressNetworkPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy =>
    unmarshalIngressNetworkPolicySchema.parse(parseJson(json)),
};

/** Converts IngressNetworkPolicy_AccountApiDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_AccountApiDestination = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_AccountApiDestination): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_AccountApiDestinationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_AccountApiDestination =>
    unmarshalIngressNetworkPolicy_AccountApiDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_AccountDatabricksOneDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_AccountDatabricksOneDestination = {
  /** Returns the JSON of the message. */
  toJson: (
    message: IngressNetworkPolicy_AccountDatabricksOneDestination
  ): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_AccountDatabricksOneDestinationSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): IngressNetworkPolicy_AccountDatabricksOneDestination =>
    unmarshalIngressNetworkPolicy_AccountDatabricksOneDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_AccountUiDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_AccountUiDestination = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_AccountUiDestination): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_AccountUiDestinationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_AccountUiDestination =>
    unmarshalIngressNetworkPolicy_AccountUiDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_AppsRuntimeDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_AppsRuntimeDestination = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_AppsRuntimeDestination): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_AppsRuntimeDestinationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_AppsRuntimeDestination =>
    unmarshalIngressNetworkPolicy_AppsRuntimeDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_Authentication messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_Authentication = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_Authentication): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_AuthenticationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_Authentication =>
    unmarshalIngressNetworkPolicy_AuthenticationSchema.parse(parseJson(json)),
};

/** Converts IngressNetworkPolicy_AuthenticationIdentity messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_AuthenticationIdentity = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_AuthenticationIdentity): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_AuthenticationIdentitySchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_AuthenticationIdentity =>
    unmarshalIngressNetworkPolicy_AuthenticationIdentitySchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_CrossWorkspaceAccess messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_CrossWorkspaceAccess = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_CrossWorkspaceAccess): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_CrossWorkspaceAccessSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_CrossWorkspaceAccess =>
    unmarshalIngressNetworkPolicy_CrossWorkspaceAccessSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_CrossWorkspaceIngressRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_CrossWorkspaceIngressRule = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_CrossWorkspaceIngressRule): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_CrossWorkspaceIngressRuleSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_CrossWorkspaceIngressRule =>
    unmarshalIngressNetworkPolicy_CrossWorkspaceIngressRuleSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_CrossWorkspaceRequestOrigin messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_CrossWorkspaceRequestOrigin = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_CrossWorkspaceRequestOrigin): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_CrossWorkspaceRequestOriginSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_CrossWorkspaceRequestOrigin =>
    unmarshalIngressNetworkPolicy_CrossWorkspaceRequestOriginSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_Endpoints messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_Endpoints = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_Endpoints): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_EndpointsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_Endpoints =>
    unmarshalIngressNetworkPolicy_EndpointsSchema.parse(parseJson(json)),
};

/** Converts IngressNetworkPolicy_IpRanges messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_IpRanges = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_IpRanges): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_IpRangesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_IpRanges =>
    unmarshalIngressNetworkPolicy_IpRangesSchema.parse(parseJson(json)),
};

/** Converts IngressNetworkPolicy_LakebaseRuntimeDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_LakebaseRuntimeDestination = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_LakebaseRuntimeDestination): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_LakebaseRuntimeDestinationSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_LakebaseRuntimeDestination =>
    unmarshalIngressNetworkPolicy_LakebaseRuntimeDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_ManagedClientApplication messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_ManagedClientApplication = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_ManagedClientApplication): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_ManagedClientApplicationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_ManagedClientApplication =>
    unmarshalIngressNetworkPolicy_ManagedClientApplicationSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_PrivateAccess messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_PrivateAccess = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_PrivateAccess): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_PrivateAccessSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_PrivateAccess =>
    unmarshalIngressNetworkPolicy_PrivateAccessSchema.parse(parseJson(json)),
};

/** Converts IngressNetworkPolicy_PrivateIngressRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_PrivateIngressRule = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_PrivateIngressRule): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_PrivateIngressRuleSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_PrivateIngressRule =>
    unmarshalIngressNetworkPolicy_PrivateIngressRuleSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_PrivateRequestOrigin messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_PrivateRequestOrigin = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_PrivateRequestOrigin): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_PrivateRequestOriginSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_PrivateRequestOrigin =>
    unmarshalIngressNetworkPolicy_PrivateRequestOriginSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_PublicAccess messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_PublicAccess = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_PublicAccess): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_PublicAccessSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_PublicAccess =>
    unmarshalIngressNetworkPolicy_PublicAccessSchema.parse(parseJson(json)),
};

/** Converts IngressNetworkPolicy_PublicIngressRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_PublicIngressRule = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_PublicIngressRule): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_PublicIngressRuleSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_PublicIngressRule =>
    unmarshalIngressNetworkPolicy_PublicIngressRuleSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_PublicRequestOrigin messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_PublicRequestOrigin = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_PublicRequestOrigin): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_PublicRequestOriginSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_PublicRequestOrigin =>
    unmarshalIngressNetworkPolicy_PublicRequestOriginSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_RequestDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_RequestDestination = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_RequestDestination): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_RequestDestinationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_RequestDestination =>
    unmarshalIngressNetworkPolicy_RequestDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_WorkspaceApiDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_WorkspaceApiDestination = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_WorkspaceApiDestination): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_WorkspaceApiDestinationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_WorkspaceApiDestination =>
    unmarshalIngressNetworkPolicy_WorkspaceApiDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts IngressNetworkPolicy_WorkspaceIdList messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_WorkspaceIdList = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_WorkspaceIdList): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_WorkspaceIdListSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_WorkspaceIdList =>
    unmarshalIngressNetworkPolicy_WorkspaceIdListSchema.parse(parseJson(json)),
};

/** Converts IngressNetworkPolicy_WorkspaceUiDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IngressNetworkPolicy_WorkspaceUiDestination = {
  /** Returns the JSON of the message. */
  toJson: (message: IngressNetworkPolicy_WorkspaceUiDestination): string =>
    jsonBigint.stringify(
      marshalIngressNetworkPolicy_WorkspaceUiDestinationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IngressNetworkPolicy_WorkspaceUiDestination =>
    unmarshalIngressNetworkPolicy_WorkspaceUiDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts IpAccessList messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IpAccessList = {
  /** Returns the JSON of the message. */
  toJson: (message: IpAccessList): string =>
    jsonBigint.stringify(marshalIpAccessListSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IpAccessList =>
    unmarshalIpAccessListSchema.parse(parseJson(json)),
};

/** Converts ListAccountIpAccessListsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAccountIpAccessListsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAccountIpAccessListsRequest): string =>
    jsonBigint.stringify(
      marshalListAccountIpAccessListsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAccountIpAccessListsRequest =>
    unmarshalListAccountIpAccessListsRequestSchema.parse(parseJson(json)),
};

/** Converts ListAccountIpAccessListsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAccountIpAccessListsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAccountIpAccessListsResponse): string =>
    jsonBigint.stringify(
      marshalListAccountIpAccessListsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAccountIpAccessListsResponse =>
    unmarshalListAccountIpAccessListsResponseSchema.parse(parseJson(json)),
};

/** Converts ListEndpointsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListEndpointsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListEndpointsRequest): string =>
    jsonBigint.stringify(marshalListEndpointsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListEndpointsRequest =>
    unmarshalListEndpointsRequestSchema.parse(parseJson(json)),
};

/** Converts ListEndpointsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListEndpointsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListEndpointsResponse): string =>
    jsonBigint.stringify(marshalListEndpointsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListEndpointsResponse =>
    unmarshalListEndpointsResponseSchema.parse(parseJson(json)),
};

/** Converts ListIpAccessLists messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListIpAccessLists = {
  /** Returns the JSON of the message. */
  toJson: (message: ListIpAccessLists): string =>
    jsonBigint.stringify(marshalListIpAccessListsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListIpAccessLists =>
    unmarshalListIpAccessListsSchema.parse(parseJson(json)),
};

/** Converts ListIpAccessListsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListIpAccessListsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListIpAccessListsResponse): string =>
    jsonBigint.stringify(marshalListIpAccessListsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListIpAccessListsResponse =>
    unmarshalListIpAccessListsResponseSchema.parse(parseJson(json)),
};

/** Converts ListNccPrivateEndpointRulesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListNccPrivateEndpointRulesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListNccPrivateEndpointRulesRequest): string =>
    jsonBigint.stringify(
      marshalListNccPrivateEndpointRulesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListNccPrivateEndpointRulesRequest =>
    unmarshalListNccPrivateEndpointRulesRequestSchema.parse(parseJson(json)),
};

/** Converts ListNccPrivateEndpointRulesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListNccPrivateEndpointRulesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListNccPrivateEndpointRulesResponse): string =>
    jsonBigint.stringify(
      marshalListNccPrivateEndpointRulesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListNccPrivateEndpointRulesResponse =>
    unmarshalListNccPrivateEndpointRulesResponseSchema.parse(parseJson(json)),
};

/** Converts ListNetworkConnectivityConfigsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListNetworkConnectivityConfigsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListNetworkConnectivityConfigsRequest): string =>
    jsonBigint.stringify(
      marshalListNetworkConnectivityConfigsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListNetworkConnectivityConfigsRequest =>
    unmarshalListNetworkConnectivityConfigsRequestSchema.parse(parseJson(json)),
};

/** Converts ListNetworkConnectivityConfigsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListNetworkConnectivityConfigsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListNetworkConnectivityConfigsResponse): string =>
    jsonBigint.stringify(
      marshalListNetworkConnectivityConfigsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListNetworkConnectivityConfigsResponse =>
    unmarshalListNetworkConnectivityConfigsResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListNetworkPoliciesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListNetworkPoliciesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListNetworkPoliciesRequest): string =>
    jsonBigint.stringify(
      marshalListNetworkPoliciesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListNetworkPoliciesRequest =>
    unmarshalListNetworkPoliciesRequestSchema.parse(parseJson(json)),
};

/** Converts ListNetworkPoliciesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListNetworkPoliciesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListNetworkPoliciesResponse): string =>
    jsonBigint.stringify(
      marshalListNetworkPoliciesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListNetworkPoliciesResponse =>
    unmarshalListNetworkPoliciesResponseSchema.parse(parseJson(json)),
};

/** Converts ListNetworkRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListNetworkRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListNetworkRequest): string =>
    jsonBigint.stringify(marshalListNetworkRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListNetworkRequest =>
    unmarshalListNetworkRequestSchema.parse(parseJson(json)),
};

/** Converts ListNetworkResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListNetworkResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListNetworkResponse): string =>
    jsonBigint.stringify(marshalListNetworkResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListNetworkResponse =>
    unmarshalListNetworkResponseSchema.parse(parseJson(json)),
};

/** Converts ListPrivateAccessSettingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPrivateAccessSettingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPrivateAccessSettingsRequest): string =>
    jsonBigint.stringify(
      marshalListPrivateAccessSettingsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPrivateAccessSettingsRequest =>
    unmarshalListPrivateAccessSettingsRequestSchema.parse(parseJson(json)),
};

/** Converts ListPrivateAccessSettingsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPrivateAccessSettingsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPrivateAccessSettingsResponse): string =>
    jsonBigint.stringify(
      marshalListPrivateAccessSettingsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPrivateAccessSettingsResponse =>
    unmarshalListPrivateAccessSettingsResponseSchema.parse(parseJson(json)),
};

/** Converts ListPrivateNetworkGatewaysRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPrivateNetworkGatewaysRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPrivateNetworkGatewaysRequest): string =>
    jsonBigint.stringify(
      marshalListPrivateNetworkGatewaysRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPrivateNetworkGatewaysRequest =>
    unmarshalListPrivateNetworkGatewaysRequestSchema.parse(parseJson(json)),
};

/** Converts ListPrivateNetworkGatewaysResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPrivateNetworkGatewaysResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPrivateNetworkGatewaysResponse): string =>
    jsonBigint.stringify(
      marshalListPrivateNetworkGatewaysResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPrivateNetworkGatewaysResponse =>
    unmarshalListPrivateNetworkGatewaysResponseSchema.parse(parseJson(json)),
};

/** Converts ListVpcEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListVpcEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListVpcEndpointRequest): string =>
    jsonBigint.stringify(marshalListVpcEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListVpcEndpointRequest =>
    unmarshalListVpcEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts ListVpcEndpointResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListVpcEndpointResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListVpcEndpointResponse): string =>
    jsonBigint.stringify(marshalListVpcEndpointResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListVpcEndpointResponse =>
    unmarshalListVpcEndpointResponseSchema.parse(parseJson(json)),
};

/** Converts NccPrivateEndpointRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NccPrivateEndpointRule = {
  /** Returns the JSON of the message. */
  toJson: (message: NccPrivateEndpointRule): string =>
    jsonBigint.stringify(marshalNccPrivateEndpointRuleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NccPrivateEndpointRule =>
    unmarshalNccPrivateEndpointRuleSchema.parse(parseJson(json)),
};

/** Converts Network messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Network = {
  /** Returns the JSON of the message. */
  toJson: (message: Network): string =>
    jsonBigint.stringify(marshalNetworkSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Network =>
    unmarshalNetworkSchema.parse(parseJson(json)),
};

/** Converts NetworkConnectivityConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NetworkConnectivityConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: NetworkConnectivityConfig): string =>
    jsonBigint.stringify(marshalNetworkConnectivityConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NetworkConnectivityConfig =>
    unmarshalNetworkConnectivityConfigSchema.parse(parseJson(json)),
};

/** Converts NetworkConnectivityConfigAwsPrivateEndpointRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NetworkConnectivityConfigAwsPrivateEndpointRule = {
  /** Returns the JSON of the message. */
  toJson: (message: NetworkConnectivityConfigAwsPrivateEndpointRule): string =>
    jsonBigint.stringify(
      marshalNetworkConnectivityConfigAwsPrivateEndpointRuleSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NetworkConnectivityConfigAwsPrivateEndpointRule =>
    unmarshalNetworkConnectivityConfigAwsPrivateEndpointRuleSchema.parse(
      parseJson(json)
    ),
};

/** Converts NetworkConnectivityConfigAzurePrivateEndpointRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NetworkConnectivityConfigAzurePrivateEndpointRule = {
  /** Returns the JSON of the message. */
  toJson: (
    message: NetworkConnectivityConfigAzurePrivateEndpointRule
  ): string =>
    jsonBigint.stringify(
      marshalNetworkConnectivityConfigAzurePrivateEndpointRuleSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NetworkConnectivityConfigAzurePrivateEndpointRule =>
    unmarshalNetworkConnectivityConfigAzurePrivateEndpointRuleSchema.parse(
      parseJson(json)
    ),
};

/** Converts NetworkConnectivityConfigEgressConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NetworkConnectivityConfigEgressConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: NetworkConnectivityConfigEgressConfig): string =>
    jsonBigint.stringify(
      marshalNetworkConnectivityConfigEgressConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NetworkConnectivityConfigEgressConfig =>
    unmarshalNetworkConnectivityConfigEgressConfigSchema.parse(parseJson(json)),
};

/** Converts NetworkConnectivityConfigEgressConfig_DefaultRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NetworkConnectivityConfigEgressConfig_DefaultRule = {
  /** Returns the JSON of the message. */
  toJson: (
    message: NetworkConnectivityConfigEgressConfig_DefaultRule
  ): string =>
    jsonBigint.stringify(
      marshalNetworkConnectivityConfigEgressConfig_DefaultRuleSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NetworkConnectivityConfigEgressConfig_DefaultRule =>
    unmarshalNetworkConnectivityConfigEgressConfig_DefaultRuleSchema.parse(
      parseJson(json)
    ),
};

/** Converts NetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRule =
  {
    /** Returns the JSON of the message. */
    toJson: (
      message: NetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRule
    ): string =>
      jsonBigint.stringify(
        marshalNetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRuleSchema.parse(
          message
        )
      ),
    /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
    fromJson: (
      json: string
    ): NetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRule =>
      unmarshalNetworkConnectivityConfigEgressConfig_DefaultRule_AwsStableIpRuleSchema.parse(
        parseJson(json)
      ),
  };

/** Converts NetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRule =
  {
    /** Returns the JSON of the message. */
    toJson: (
      message: NetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRule
    ): string =>
      jsonBigint.stringify(
        marshalNetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRuleSchema.parse(
          message
        )
      ),
    /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
    fromJson: (
      json: string
    ): NetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRule =>
      unmarshalNetworkConnectivityConfigEgressConfig_DefaultRule_AzureServiceEndpointRuleSchema.parse(
        parseJson(json)
      ),
  };

/** Converts NetworkHealth messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NetworkHealth = {
  /** Returns the JSON of the message. */
  toJson: (message: NetworkHealth): string =>
    jsonBigint.stringify(marshalNetworkHealthSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NetworkHealth =>
    unmarshalNetworkHealthSchema.parse(parseJson(json)),
};

/** Converts NetworkVpcEndpoints messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NetworkVpcEndpoints = {
  /** Returns the JSON of the message. */
  toJson: (message: NetworkVpcEndpoints): string =>
    jsonBigint.stringify(marshalNetworkVpcEndpointsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NetworkVpcEndpoints =>
    unmarshalNetworkVpcEndpointsSchema.parse(parseJson(json)),
};

/** Converts NetworkWarning messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NetworkWarning = {
  /** Returns the JSON of the message. */
  toJson: (message: NetworkWarning): string =>
    jsonBigint.stringify(marshalNetworkWarningSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NetworkWarning =>
    unmarshalNetworkWarningSchema.parse(parseJson(json)),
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

/** Converts PrivateAccessSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivateAccessSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: PrivateAccessSettings): string =>
    jsonBigint.stringify(marshalPrivateAccessSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PrivateAccessSettings =>
    unmarshalPrivateAccessSettingsSchema.parse(parseJson(json)),
};

/** Converts PrivateNetworkGateway messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivateNetworkGateway = {
  /** Returns the JSON of the message. */
  toJson: (message: PrivateNetworkGateway): string =>
    jsonBigint.stringify(marshalPrivateNetworkGatewaySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PrivateNetworkGateway =>
    unmarshalPrivateNetworkGatewaySchema.parse(parseJson(json)),
};

/** Converts PrivateNetworkGateway_AwsCloudConnection messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivateNetworkGateway_AwsCloudConnection = {
  /** Returns the JSON of the message. */
  toJson: (message: PrivateNetworkGateway_AwsCloudConnection): string =>
    jsonBigint.stringify(
      marshalPrivateNetworkGateway_AwsCloudConnectionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PrivateNetworkGateway_AwsCloudConnection =>
    unmarshalPrivateNetworkGateway_AwsCloudConnectionSchema.parse(
      parseJson(json)
    ),
};

/** Converts PrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnet messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnet = {
  /** Returns the JSON of the message. */
  toJson: (
    message: PrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnet
  ): string =>
    jsonBigint.stringify(
      marshalPrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnetSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): PrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnet =>
    unmarshalPrivateNetworkGateway_AwsCloudConnection_AwsGatewaySubnetSchema.parse(
      parseJson(json)
    ),
};

/** Converts PrivateNetworkGateway_AwsCloudConnection_CrossAccountRole messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivateNetworkGateway_AwsCloudConnection_CrossAccountRole = {
  /** Returns the JSON of the message. */
  toJson: (
    message: PrivateNetworkGateway_AwsCloudConnection_CrossAccountRole
  ): string =>
    jsonBigint.stringify(
      marshalPrivateNetworkGateway_AwsCloudConnection_CrossAccountRoleSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): PrivateNetworkGateway_AwsCloudConnection_CrossAccountRole =>
    unmarshalPrivateNetworkGateway_AwsCloudConnection_CrossAccountRoleSchema.parse(
      parseJson(json)
    ),
};

/** Converts PrivateNetworkGateway_AzureCloudConnection messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivateNetworkGateway_AzureCloudConnection = {
  /** Returns the JSON of the message. */
  toJson: (message: PrivateNetworkGateway_AzureCloudConnection): string =>
    jsonBigint.stringify(
      marshalPrivateNetworkGateway_AzureCloudConnectionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PrivateNetworkGateway_AzureCloudConnection =>
    unmarshalPrivateNetworkGateway_AzureCloudConnectionSchema.parse(
      parseJson(json)
    ),
};

/** Converts PrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnet messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnet = {
  /** Returns the JSON of the message. */
  toJson: (
    message: PrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnet
  ): string =>
    jsonBigint.stringify(
      marshalPrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnetSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): PrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnet =>
    unmarshalPrivateNetworkGateway_AzureCloudConnection_AzureGatewaySubnetSchema.parse(
      parseJson(json)
    ),
};

/** Converts PrivateNetworkGateway_Destination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivateNetworkGateway_Destination = {
  /** Returns the JSON of the message. */
  toJson: (message: PrivateNetworkGateway_Destination): string =>
    jsonBigint.stringify(
      marshalPrivateNetworkGateway_DestinationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PrivateNetworkGateway_Destination =>
    unmarshalPrivateNetworkGateway_DestinationSchema.parse(parseJson(json)),
};

/** Converts PrivateNetworkGateway_PrivateDnsResolver messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivateNetworkGateway_PrivateDnsResolver = {
  /** Returns the JSON of the message. */
  toJson: (message: PrivateNetworkGateway_PrivateDnsResolver): string =>
    jsonBigint.stringify(
      marshalPrivateNetworkGateway_PrivateDnsResolverSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PrivateNetworkGateway_PrivateDnsResolver =>
    unmarshalPrivateNetworkGateway_PrivateDnsResolverSchema.parse(
      parseJson(json)
    ),
};

/** Converts PrivateNetworkGatewayOperationMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivateNetworkGatewayOperationMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: PrivateNetworkGatewayOperationMetadata): string =>
    jsonBigint.stringify(
      marshalPrivateNetworkGatewayOperationMetadataSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PrivateNetworkGatewayOperationMetadata =>
    unmarshalPrivateNetworkGatewayOperationMetadataSchema.parse(
      parseJson(json)
    ),
};

/** Converts ReplaceAccountIpAccessListRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ReplaceAccountIpAccessListRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ReplaceAccountIpAccessListRequest): string =>
    jsonBigint.stringify(
      marshalReplaceAccountIpAccessListRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ReplaceAccountIpAccessListRequest =>
    unmarshalReplaceAccountIpAccessListRequestSchema.parse(parseJson(json)),
};

/** Converts ReplaceAccountIpAccessListResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ReplaceAccountIpAccessListResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ReplaceAccountIpAccessListResponse): string =>
    jsonBigint.stringify(
      marshalReplaceAccountIpAccessListResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ReplaceAccountIpAccessListResponse =>
    unmarshalReplaceAccountIpAccessListResponseSchema.parse(parseJson(json)),
};

/** Converts ReplaceIpAccessListRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ReplaceIpAccessListRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ReplaceIpAccessListRequest): string =>
    jsonBigint.stringify(
      marshalReplaceIpAccessListRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ReplaceIpAccessListRequest =>
    unmarshalReplaceIpAccessListRequestSchema.parse(parseJson(json)),
};

/** Converts ReplaceIpAccessListResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ReplaceIpAccessListResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ReplaceIpAccessListResponse): string =>
    jsonBigint.stringify(
      marshalReplaceIpAccessListResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ReplaceIpAccessListResponse =>
    unmarshalReplaceIpAccessListResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateAccountIpAccessListRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAccountIpAccessListRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAccountIpAccessListRequest): string =>
    jsonBigint.stringify(
      marshalUpdateAccountIpAccessListRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAccountIpAccessListRequest =>
    unmarshalUpdateAccountIpAccessListRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateAccountIpAccessListResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAccountIpAccessListResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAccountIpAccessListResponse): string =>
    jsonBigint.stringify(
      marshalUpdateAccountIpAccessListResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAccountIpAccessListResponse =>
    unmarshalUpdateAccountIpAccessListResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateIpAccessListRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateIpAccessListRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateIpAccessListRequest): string =>
    jsonBigint.stringify(marshalUpdateIpAccessListRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateIpAccessListRequest =>
    unmarshalUpdateIpAccessListRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateIpAccessListResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateIpAccessListResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateIpAccessListResponse): string =>
    jsonBigint.stringify(
      marshalUpdateIpAccessListResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateIpAccessListResponse =>
    unmarshalUpdateIpAccessListResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateNccPrivateEndpointRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateNccPrivateEndpointRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateNccPrivateEndpointRuleRequest): string =>
    jsonBigint.stringify(
      marshalUpdateNccPrivateEndpointRuleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateNccPrivateEndpointRuleRequest =>
    unmarshalUpdateNccPrivateEndpointRuleRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateNetworkConnectivityConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateNetworkConnectivityConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateNetworkConnectivityConfigRequest): string =>
    jsonBigint.stringify(
      marshalUpdateNetworkConnectivityConfigRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateNetworkConnectivityConfigRequest =>
    unmarshalUpdateNetworkConnectivityConfigRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateNetworkPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateNetworkPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateNetworkPolicyRequest): string =>
    jsonBigint.stringify(
      marshalUpdateNetworkPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateNetworkPolicyRequest =>
    unmarshalUpdateNetworkPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts UpdatePrivateAccessSettingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdatePrivateAccessSettingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdatePrivateAccessSettingsRequest): string =>
    jsonBigint.stringify(
      marshalUpdatePrivateAccessSettingsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdatePrivateAccessSettingsRequest =>
    unmarshalUpdatePrivateAccessSettingsRequestSchema.parse(parseJson(json)),
};

/** Converts UpdatePrivateEndpointRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdatePrivateEndpointRule = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdatePrivateEndpointRule): string =>
    jsonBigint.stringify(marshalUpdatePrivateEndpointRuleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdatePrivateEndpointRule =>
    unmarshalUpdatePrivateEndpointRuleSchema.parse(parseJson(json)),
};

/** Converts UpdatePrivateNetworkGatewayRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdatePrivateNetworkGatewayRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdatePrivateNetworkGatewayRequest): string =>
    jsonBigint.stringify(
      marshalUpdatePrivateNetworkGatewayRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdatePrivateNetworkGatewayRequest =>
    unmarshalUpdatePrivateNetworkGatewayRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateWorkspaceNetworkOptionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateWorkspaceNetworkOptionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateWorkspaceNetworkOptionRequest): string =>
    jsonBigint.stringify(
      marshalUpdateWorkspaceNetworkOptionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateWorkspaceNetworkOptionRequest =>
    unmarshalUpdateWorkspaceNetworkOptionRequestSchema.parse(parseJson(json)),
};

/** Converts VpcEndpoint messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const VpcEndpoint = {
  /** Returns the JSON of the message. */
  toJson: (message: VpcEndpoint): string =>
    jsonBigint.stringify(marshalVpcEndpointSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): VpcEndpoint =>
    unmarshalVpcEndpointSchema.parse(parseJson(json)),
};

/** Converts WorkspaceNetworkOption messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WorkspaceNetworkOption = {
  /** Returns the JSON of the message. */
  toJson: (message: WorkspaceNetworkOption): string =>
    jsonBigint.stringify(marshalWorkspaceNetworkOptionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WorkspaceNetworkOption =>
    unmarshalWorkspaceNetworkOptionSchema.parse(parseJson(json)),
};
