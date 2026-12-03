// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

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

export interface EffectivePrivilege {
  /** The privilege assigned to the principal. */
  privilege?: string | undefined;
  /**
   * The type of the object that conveys this privilege via inheritance.
   * This field is omitted when privilege is not inherited (it's assigned to the securable itself).
   */
  inheritedFromType?: string | undefined;
  /**
   * The full name of the object that conveys this privilege via inheritance.
   * This field is omitted when privilege is not inherited (it's assigned to the securable itself).
   */
  inheritedFromName?: string | undefined;
}

export interface EffectivePrivilegeAssignment {
  /** The principal (user email address or group name). */
  principal?: string | undefined;
  /** The privileges conveyed to the principal (either directly or via inheritance). */
  privileges?: EffectivePrivilege[] | undefined;
}

export interface GetEffectivePermissionsRequest {
  /** Type of securable. */
  securableType?: string | undefined;
  /** Full name of securable. */
  securableFullName?: string | undefined;
  /** If provided, only the effective permissions for the specified principal (user or group) are returned. */
  principal?: string | undefined;
  /**
   * Specifies the maximum number of privileges to return (page length).
   * Every EffectivePrivilegeAssignment present in a single page response is guaranteed to contain all the effective
   * privileges granted on (or inherited by) the requested Securable for the respective principal.
   *
   * If not set, all the effective permissions are returned.
   * If set to
   * - lesser than 0: invalid parameter error
   * - 0: page length is set to a server configured value
   * - lesser than 150 but greater than 0: invalid parameter error (this is to ensure that server is able to return at
   * least one complete EffectivePrivilegeAssignment in a single page response)
   * - greater than (or equal to) 150: page length is the minimum of this value and a server configured value
   */
  maxResults?: number | undefined;
  /** Opaque token for the next page of results (pagination). */
  pageToken?: string | undefined;
}

export interface GetEffectivePermissionsResponse {
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
  /** The privileges conveyed to each principal (either directly or via inheritance) */
  privilegeAssignments?: EffectivePrivilegeAssignment[] | undefined;
}

export interface GetPermissionsRequest {
  /** Type of the securable, such as `catalog`, `schema`, `table` or `volume`. The value is case-insensitive. */
  securableType?: string | undefined;
  /**
   * Full name of the securable. Tables, views, volumes and functions use the three-level name
   * `catalog.schema.object`; a metastore uses its metastore ID.
   */
  securableFullName?: string | undefined;
  /** If provided, only the permissions for the specified principal (user or group) are returned. */
  principal?: string | undefined;
  /**
   * Specifies the maximum number of privileges to return (page length).
   * Every PrivilegeAssignment present in a single page response is guaranteed to contain all the privileges granted on
   * the requested Securable for the respective principal.
   *
   * If not set, all the permissions are returned.
   * If set to
   * - lesser than 0: invalid parameter error
   * - 0: page length is set to a server configured value
   * - lesser than 150 but greater than 0: invalid parameter error (this is to ensure that server is able to return at
   * least one complete PrivilegeAssignment in a single page response)
   * - greater than (or equal to) 150: page length is the minimum of this value and a server configured value
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface GetPermissionsResponse {
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
  /** The privileges assigned to each principal */
  privilegeAssignments?: PrivilegeAssignment[] | undefined;
}

export interface ListEffectivePrivilegeAssignmentsRequest {
  /** Type of securable. */
  securableType?: string | undefined;
  /** Full name of securable. */
  fullName?: string | undefined;
  /** If provided, only the effective permissions for the specified principal (user or group) are returned. */
  principal?: string | undefined;
  /**
   * Specifies the maximum number of privilege assignments to return (page length).
   * Every EffectivePrivilegeAssignment present in a single page response is guaranteed to contain all the effective
   * privileges granted on (or inherited by) the requested Securable for the respective principal.
   *
   * If not set, a server-configured default is used.
   * If set to
   * - lesser than 0: invalid parameter error
   * - 0: page length is set to a server configured value
   * - lesser than 150 but greater than 0: invalid parameter error (this is to ensure that server is able to return at
   * least one complete EffectivePrivilegeAssignment in a single page response)
   * - greater than (or equal to) 150: page length is the minimum of this value and a server configured value
   */
  pageSize?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListEffectivePrivilegeAssignmentsResponse {
  /** The effective privilege assignments for the securable (and optional principal). */
  effectivePrivilegeAssignments?: EffectivePrivilegeAssignment[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface ListPrivilegeAssignmentsRequest {
  /** Type of securable. */
  securableType?: string | undefined;
  /** Full name of securable. */
  fullName?: string | undefined;
  /** If provided, only the permissions for the specified principal (user or group) are returned. */
  principal?: string | undefined;
  /**
   * Specifies the maximum number of privilege assignments to return (page length).
   * Every PrivilegeAssignment present in a single page response is guaranteed to contain all the privileges granted on
   * the requested Securable for the respective principal.
   *
   * If not set, page length is the server configured value.
   * If set to
   * - lesser than 0: invalid parameter error
   * - 0: page length is set to a server configured value
   * - lesser than 150 but greater than 0: invalid parameter error (this is to ensure that server is able to return at
   * least one complete PrivilegeAssignment in a single page response)
   * - greater than (or equal to) 150: page length is the minimum of this value and a server configured value
   */
  pageSize?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListPrivilegeAssignmentsResponse {
  privilegeAssignments?: PrivilegeAssignment[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface PermissionsChange {
  /** The principal whose privileges we are changing. */
  principal?: string | undefined;
  /** The set of privileges to add. */
  add?: string[] | undefined;
  /** The set of privileges to remove. */
  remove?: string[] | undefined;
}

export interface PrivilegeAssignment {
  /** The principal (user email address or group name). */
  principal?: string | undefined;
  /** The privileges assigned to the principal. */
  privileges?: string[] | undefined;
}

export interface UpdatePermissionsRequest {
  /** Type of the securable, such as `catalog`, `schema`, `table` or `volume`. The value is case-insensitive. */
  securableType?: string | undefined;
  /**
   * Full name of the securable. Tables, views, volumes and functions use the three-level name
   * `catalog.schema.object`; a metastore uses its metastore ID.
   */
  securableFullName?: string | undefined;
  /**
   * Whether to omit the privilege assignments from the response. When false, the response lists all direct privilege
   * assignments on the securable after the update.
   */
  omitPermissionsInResponse?: boolean | undefined;
  /** Array of permissions change objects. */
  changes?: PermissionsChange[] | undefined;
}

export interface UpdatePermissionsResponse {
  /** The privileges assigned to each principal */
  privilegeAssignments?: PrivilegeAssignment[] | undefined;
}

export const unmarshalEffectivePrivilegeSchema: z.ZodType<EffectivePrivilege> =
  z
    .object({
      privilege: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      inherited_from_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      inherited_from_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privilege: d.privilege,
      inheritedFromType: d.inherited_from_type,
      inheritedFromName: d.inherited_from_name,
    }));

export const unmarshalEffectivePrivilegeAssignmentSchema: z.ZodType<EffectivePrivilegeAssignment> =
  z
    .object({
      principal: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privileges: z
        .array(z.lazy(() => unmarshalEffectivePrivilegeSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      principal: d.principal,
      privileges: d.privileges,
    }));

export const unmarshalGetEffectivePermissionsRequestSchema: z.ZodType<GetEffectivePermissionsRequest> =
  z
    .object({
      securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      securable_full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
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
      securableType: d.securable_type,
      securableFullName: d.securable_full_name,
      principal: d.principal,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalGetEffectivePermissionsResponseSchema: z.ZodType<GetEffectivePermissionsResponse> =
  z
    .object({
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privilege_assignments: z
        .array(z.lazy(() => unmarshalEffectivePrivilegeAssignmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nextPageToken: d.next_page_token,
      privilegeAssignments: d.privilege_assignments,
    }));

export const unmarshalGetPermissionsRequestSchema: z.ZodType<GetPermissionsRequest> =
  z
    .object({
      securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      securable_full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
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
      securableType: d.securable_type,
      securableFullName: d.securable_full_name,
      principal: d.principal,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalGetPermissionsResponseSchema: z.ZodType<GetPermissionsResponse> =
  z
    .object({
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privilege_assignments: z
        .array(z.lazy(() => unmarshalPrivilegeAssignmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nextPageToken: d.next_page_token,
      privilegeAssignments: d.privilege_assignments,
    }));

export const unmarshalListEffectivePrivilegeAssignmentsRequestSchema: z.ZodType<ListEffectivePrivilegeAssignmentsRequest> =
  z
    .object({
      securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal: z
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
      securableType: d.securable_type,
      fullName: d.full_name,
      principal: d.principal,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListEffectivePrivilegeAssignmentsResponseSchema: z.ZodType<ListEffectivePrivilegeAssignmentsResponse> =
  z
    .object({
      effective_privilege_assignments: z
        .array(z.lazy(() => unmarshalEffectivePrivilegeAssignmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      effectivePrivilegeAssignments: d.effective_privilege_assignments,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListPrivilegeAssignmentsRequestSchema: z.ZodType<ListPrivilegeAssignmentsRequest> =
  z
    .object({
      securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal: z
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
      securableType: d.securable_type,
      fullName: d.full_name,
      principal: d.principal,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListPrivilegeAssignmentsResponseSchema: z.ZodType<ListPrivilegeAssignmentsResponse> =
  z
    .object({
      privilege_assignments: z
        .array(z.lazy(() => unmarshalPrivilegeAssignmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privilegeAssignments: d.privilege_assignments,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalPermissionsChangeSchema: z.ZodType<PermissionsChange> = z
  .object({
    principal: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    add: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    remove: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    principal: d.principal,
    add: d.add,
    remove: d.remove,
  }));

export const unmarshalPrivilegeAssignmentSchema: z.ZodType<PrivilegeAssignment> =
  z
    .object({
      principal: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      privileges: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      principal: d.principal,
      privileges: d.privileges,
    }));

export const unmarshalUpdatePermissionsRequestSchema: z.ZodType<UpdatePermissionsRequest> =
  z
    .object({
      securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      securable_full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      omit_permissions_in_response: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      changes: z
        .array(z.lazy(() => unmarshalPermissionsChangeSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      securableType: d.securable_type,
      securableFullName: d.securable_full_name,
      omitPermissionsInResponse: d.omit_permissions_in_response,
      changes: d.changes,
    }));

export const unmarshalUpdatePermissionsResponseSchema: z.ZodType<UpdatePermissionsResponse> =
  z
    .object({
      privilege_assignments: z
        .array(z.lazy(() => unmarshalPrivilegeAssignmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privilegeAssignments: d.privilege_assignments,
    }));

export const marshalEffectivePrivilegeSchema: z.ZodType = z
  .object({
    privilege: z.string().optional(),
    inheritedFromType: z.string().optional(),
    inheritedFromName: z.string().optional(),
  })
  .transform(d => ({
    privilege: d.privilege,
    inherited_from_type: d.inheritedFromType,
    inherited_from_name: d.inheritedFromName,
  }));

export const marshalEffectivePrivilegeAssignmentSchema: z.ZodType = z
  .object({
    principal: z.string().optional(),
    privileges: z
      .array(z.lazy(() => marshalEffectivePrivilegeSchema))
      .optional(),
  })
  .transform(d => ({
    principal: d.principal,
    privileges: d.privileges,
  }));

export const marshalGetEffectivePermissionsRequestSchema: z.ZodType = z
  .object({
    securableType: z.string().optional(),
    securableFullName: z.string().optional(),
    principal: z.string().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    securable_type: d.securableType,
    securable_full_name: d.securableFullName,
    principal: d.principal,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalGetEffectivePermissionsResponseSchema: z.ZodType = z
  .object({
    nextPageToken: z.string().optional(),
    privilegeAssignments: z
      .array(z.lazy(() => marshalEffectivePrivilegeAssignmentSchema))
      .optional(),
  })
  .transform(d => ({
    next_page_token: d.nextPageToken,
    privilege_assignments: d.privilegeAssignments,
  }));

export const marshalGetPermissionsRequestSchema: z.ZodType = z
  .object({
    securableType: z.string().optional(),
    securableFullName: z.string().optional(),
    principal: z.string().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    securable_type: d.securableType,
    securable_full_name: d.securableFullName,
    principal: d.principal,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalGetPermissionsResponseSchema: z.ZodType = z
  .object({
    nextPageToken: z.string().optional(),
    privilegeAssignments: z
      .array(z.lazy(() => marshalPrivilegeAssignmentSchema))
      .optional(),
  })
  .transform(d => ({
    next_page_token: d.nextPageToken,
    privilege_assignments: d.privilegeAssignments,
  }));

export const marshalListEffectivePrivilegeAssignmentsRequestSchema: z.ZodType =
  z
    .object({
      securableType: z.string().optional(),
      fullName: z.string().optional(),
      principal: z.string().optional(),
      pageSize: z.number().int().optional(),
      pageToken: z.string().optional(),
    })
    .transform(d => ({
      securable_type: d.securableType,
      full_name: d.fullName,
      principal: d.principal,
      page_size: d.pageSize,
      page_token: d.pageToken,
    }));

export const marshalListEffectivePrivilegeAssignmentsResponseSchema: z.ZodType =
  z
    .object({
      effectivePrivilegeAssignments: z
        .array(z.lazy(() => marshalEffectivePrivilegeAssignmentSchema))
        .optional(),
      nextPageToken: z.string().optional(),
    })
    .transform(d => ({
      effective_privilege_assignments: d.effectivePrivilegeAssignments,
      next_page_token: d.nextPageToken,
    }));

export const marshalListPrivilegeAssignmentsRequestSchema: z.ZodType = z
  .object({
    securableType: z.string().optional(),
    fullName: z.string().optional(),
    principal: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    securable_type: d.securableType,
    full_name: d.fullName,
    principal: d.principal,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListPrivilegeAssignmentsResponseSchema: z.ZodType = z
  .object({
    privilegeAssignments: z
      .array(z.lazy(() => marshalPrivilegeAssignmentSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    privilege_assignments: d.privilegeAssignments,
    next_page_token: d.nextPageToken,
  }));

export const marshalPermissionsChangeSchema: z.ZodType = z
  .object({
    principal: z.string().optional(),
    add: z.array(z.string()).optional(),
    remove: z.array(z.string()).optional(),
  })
  .transform(d => ({
    principal: d.principal,
    add: d.add,
    remove: d.remove,
  }));

export const marshalPrivilegeAssignmentSchema: z.ZodType = z
  .object({
    principal: z.string().optional(),
    privileges: z.array(z.string()).optional(),
  })
  .transform(d => ({
    principal: d.principal,
    privileges: d.privileges,
  }));

export const marshalUpdatePermissionsRequestSchema: z.ZodType = z
  .object({
    securableType: z.string().optional(),
    securableFullName: z.string().optional(),
    omitPermissionsInResponse: z.boolean().optional(),
    changes: z.array(z.lazy(() => marshalPermissionsChangeSchema)).optional(),
  })
  .transform(d => ({
    securable_type: d.securableType,
    securable_full_name: d.securableFullName,
    omit_permissions_in_response: d.omitPermissionsInResponse,
    changes: d.changes,
  }));

export const marshalUpdatePermissionsResponseSchema: z.ZodType = z
  .object({
    privilegeAssignments: z
      .array(z.lazy(() => marshalPrivilegeAssignmentSchema))
      .optional(),
  })
  .transform(d => ({
    privilege_assignments: d.privilegeAssignments,
  }));

/** Converts EffectivePrivilege messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EffectivePrivilege = {
  /** Returns the JSON of the message. */
  toJson: (message: EffectivePrivilege): string =>
    jsonBigint.stringify(marshalEffectivePrivilegeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EffectivePrivilege =>
    unmarshalEffectivePrivilegeSchema.parse(parseJson(json)),
};

/** Converts EffectivePrivilegeAssignment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EffectivePrivilegeAssignment = {
  /** Returns the JSON of the message. */
  toJson: (message: EffectivePrivilegeAssignment): string =>
    jsonBigint.stringify(
      marshalEffectivePrivilegeAssignmentSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EffectivePrivilegeAssignment =>
    unmarshalEffectivePrivilegeAssignmentSchema.parse(parseJson(json)),
};

/** Converts GetEffectivePermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetEffectivePermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetEffectivePermissionsRequest): string =>
    jsonBigint.stringify(
      marshalGetEffectivePermissionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetEffectivePermissionsRequest =>
    unmarshalGetEffectivePermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts GetEffectivePermissionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetEffectivePermissionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetEffectivePermissionsResponse): string =>
    jsonBigint.stringify(
      marshalGetEffectivePermissionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetEffectivePermissionsResponse =>
    unmarshalGetEffectivePermissionsResponseSchema.parse(parseJson(json)),
};

/** Converts GetPermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPermissionsRequest): string =>
    jsonBigint.stringify(marshalGetPermissionsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPermissionsRequest =>
    unmarshalGetPermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts GetPermissionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPermissionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPermissionsResponse): string =>
    jsonBigint.stringify(marshalGetPermissionsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPermissionsResponse =>
    unmarshalGetPermissionsResponseSchema.parse(parseJson(json)),
};

/** Converts ListEffectivePrivilegeAssignmentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListEffectivePrivilegeAssignmentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListEffectivePrivilegeAssignmentsRequest): string =>
    jsonBigint.stringify(
      marshalListEffectivePrivilegeAssignmentsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListEffectivePrivilegeAssignmentsRequest =>
    unmarshalListEffectivePrivilegeAssignmentsRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListEffectivePrivilegeAssignmentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListEffectivePrivilegeAssignmentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListEffectivePrivilegeAssignmentsResponse): string =>
    jsonBigint.stringify(
      marshalListEffectivePrivilegeAssignmentsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListEffectivePrivilegeAssignmentsResponse =>
    unmarshalListEffectivePrivilegeAssignmentsResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListPrivilegeAssignmentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPrivilegeAssignmentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPrivilegeAssignmentsRequest): string =>
    jsonBigint.stringify(
      marshalListPrivilegeAssignmentsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPrivilegeAssignmentsRequest =>
    unmarshalListPrivilegeAssignmentsRequestSchema.parse(parseJson(json)),
};

/** Converts ListPrivilegeAssignmentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPrivilegeAssignmentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPrivilegeAssignmentsResponse): string =>
    jsonBigint.stringify(
      marshalListPrivilegeAssignmentsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPrivilegeAssignmentsResponse =>
    unmarshalListPrivilegeAssignmentsResponseSchema.parse(parseJson(json)),
};

/** Converts PermissionsChange messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PermissionsChange = {
  /** Returns the JSON of the message. */
  toJson: (message: PermissionsChange): string =>
    jsonBigint.stringify(marshalPermissionsChangeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PermissionsChange =>
    unmarshalPermissionsChangeSchema.parse(parseJson(json)),
};

/** Converts PrivilegeAssignment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrivilegeAssignment = {
  /** Returns the JSON of the message. */
  toJson: (message: PrivilegeAssignment): string =>
    jsonBigint.stringify(marshalPrivilegeAssignmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PrivilegeAssignment =>
    unmarshalPrivilegeAssignmentSchema.parse(parseJson(json)),
};

/** Converts UpdatePermissionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdatePermissionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdatePermissionsRequest): string =>
    jsonBigint.stringify(marshalUpdatePermissionsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdatePermissionsRequest =>
    unmarshalUpdatePermissionsRequestSchema.parse(parseJson(json)),
};

/** Converts UpdatePermissionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdatePermissionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdatePermissionsResponse): string =>
    jsonBigint.stringify(marshalUpdatePermissionsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdatePermissionsResponse =>
    unmarshalUpdatePermissionsResponseSchema.parse(parseJson(json)),
};
