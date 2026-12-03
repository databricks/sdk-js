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

/** Using `BINDING_TYPE_` prefix here to avoid conflict with `TableOperation` enum in `credentials_common.proto`. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const BindingType = {
  BINDING_TYPE_UNSPECIFIED: 'BINDING_TYPE_UNSPECIFIED',
  BINDING_TYPE_READ_WRITE: 'BINDING_TYPE_READ_WRITE',
  BINDING_TYPE_READ_ONLY: 'BINDING_TYPE_READ_ONLY',
} as const;
export type BindingType =
  | (typeof BindingType)[keyof typeof BindingType]
  | (string & {});

export interface GetCatalogWorkspaceBindingsRequest {
  /** The name of the catalog. */
  catalogName?: string | undefined;
}

export interface GetCatalogWorkspaceBindingsResponse {
  /** The IDs of the workspaces that are bound to the catalog. */
  workspaces?: bigint[] | undefined;
}

export interface GetWorkspaceBindingsRequest {
  /** The type of the securable to bind to a workspace (catalog, storage_credential, credential, or external_location). */
  securableType?: string | undefined;
  /** The name of the securable. */
  securableFullName?: string | undefined;
  /**
   * Maximum number of workspace bindings to return.
   * - When set to 0, the page length is set to a server configured value (recommended);
   * - When set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - When set to a value less than 0, an invalid parameter error is returned;
   * - If not set, all the workspace bindings are returned (not recommended).
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface GetWorkspaceBindingsResponse {
  /** List of workspace bindings */
  bindings?: WorkspaceBindingInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface UpdateCatalogWorkspaceBindingsRequest {
  /** The name of the catalog. */
  catalogName?: string | undefined;
  /** The IDs of the workspaces to bind to the catalog. */
  assignWorkspaces?: bigint[] | undefined;
  /** The IDs of the workspaces to unbind from the catalog. */
  unassignWorkspaces?: bigint[] | undefined;
}

export interface UpdateCatalogWorkspaceBindingsResponse {
  /** The IDs of the workspaces that are bound to the catalog. */
  workspaces?: bigint[] | undefined;
}

export interface UpdateWorkspaceBindingsRequest {
  /** The type of the securable to bind to a workspace (catalog, storage_credential, credential, or external_location). */
  securableType?: string | undefined;
  /** The name of the securable. */
  securableFullName?: string | undefined;
  /**
   * List of workspace bindings to add. If a binding for the workspace already exists with a
   * different binding_type, adding it again with a new binding_type will update the existing
   * binding (e.g., from READ_WRITE to READ_ONLY).
   */
  add?: WorkspaceBindingInfo[] | undefined;
  /** List of workspace bindings to remove. */
  remove?: WorkspaceBindingInfo[] | undefined;
}

/** A list of workspace IDs that are bound to the securable */
export interface UpdateWorkspaceBindingsResponse {
  /** List of workspace bindings. */
  bindings?: WorkspaceBindingInfo[] | undefined;
}

/**
 * A binding between a workspace and a securable. When the isolation mode of the securable is `ISOLATED`, only bound
 * workspaces can access it.
 */
export interface WorkspaceBindingInfo {
  /** The ID of the workspace that the binding applies to. */
  workspaceId?: bigint | undefined;
  /**
   * One of READ_WRITE/READ_ONLY. Default is READ_WRITE.
   * Only catalogs support `BINDING_TYPE_READ_ONLY`; other securable types accept only `BINDING_TYPE_READ_WRITE`.
   */
  bindingType?: BindingType | undefined;
}

export const unmarshalGetCatalogWorkspaceBindingsRequestSchema: z.ZodType<GetCatalogWorkspaceBindingsRequest> =
  z
    .object({
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      catalogName: d.catalog_name,
    }));

export const unmarshalGetCatalogWorkspaceBindingsResponseSchema: z.ZodType<GetCatalogWorkspaceBindingsResponse> =
  z
    .object({
      workspaces: z
        .array(
          z
            .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
            .transform(v => BigInt(v))
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaces: d.workspaces,
    }));

export const unmarshalGetWorkspaceBindingsRequestSchema: z.ZodType<GetWorkspaceBindingsRequest> =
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
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalGetWorkspaceBindingsResponseSchema: z.ZodType<GetWorkspaceBindingsResponse> =
  z
    .object({
      bindings: z
        .array(z.lazy(() => unmarshalWorkspaceBindingInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      bindings: d.bindings,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalUpdateCatalogWorkspaceBindingsRequestSchema: z.ZodType<UpdateCatalogWorkspaceBindingsRequest> =
  z
    .object({
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      assign_workspaces: z
        .array(
          z
            .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
            .transform(v => BigInt(v))
        )
        .nullish()
        .transform(v => v ?? undefined),
      unassign_workspaces: z
        .array(
          z
            .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
            .transform(v => BigInt(v))
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      catalogName: d.catalog_name,
      assignWorkspaces: d.assign_workspaces,
      unassignWorkspaces: d.unassign_workspaces,
    }));

export const unmarshalUpdateCatalogWorkspaceBindingsResponseSchema: z.ZodType<UpdateCatalogWorkspaceBindingsResponse> =
  z
    .object({
      workspaces: z
        .array(
          z
            .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
            .transform(v => BigInt(v))
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaces: d.workspaces,
    }));

export const unmarshalUpdateWorkspaceBindingsRequestSchema: z.ZodType<UpdateWorkspaceBindingsRequest> =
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
      add: z
        .array(z.lazy(() => unmarshalWorkspaceBindingInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      remove: z
        .array(z.lazy(() => unmarshalWorkspaceBindingInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      securableType: d.securable_type,
      securableFullName: d.securable_full_name,
      add: d.add,
      remove: d.remove,
    }));

export const unmarshalUpdateWorkspaceBindingsResponseSchema: z.ZodType<UpdateWorkspaceBindingsResponse> =
  z
    .object({
      bindings: z
        .array(z.lazy(() => unmarshalWorkspaceBindingInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      bindings: d.bindings,
    }));

export const unmarshalWorkspaceBindingInfoSchema: z.ZodType<WorkspaceBindingInfo> =
  z
    .object({
      workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      binding_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceId: d.workspace_id,
      bindingType: d.binding_type,
    }));

export const marshalGetCatalogWorkspaceBindingsRequestSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
  }));

export const marshalGetCatalogWorkspaceBindingsResponseSchema: z.ZodType = z
  .object({
    workspaces: z.array(z.bigint()).optional(),
  })
  .transform(d => ({
    workspaces: d.workspaces,
  }));

export const marshalGetWorkspaceBindingsRequestSchema: z.ZodType = z
  .object({
    securableType: z.string().optional(),
    securableFullName: z.string().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    securable_type: d.securableType,
    securable_full_name: d.securableFullName,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalGetWorkspaceBindingsResponseSchema: z.ZodType = z
  .object({
    bindings: z
      .array(z.lazy(() => marshalWorkspaceBindingInfoSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    bindings: d.bindings,
    next_page_token: d.nextPageToken,
  }));

export const marshalUpdateCatalogWorkspaceBindingsRequestSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    assignWorkspaces: z.array(z.bigint()).optional(),
    unassignWorkspaces: z.array(z.bigint()).optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    assign_workspaces: d.assignWorkspaces,
    unassign_workspaces: d.unassignWorkspaces,
  }));

export const marshalUpdateCatalogWorkspaceBindingsResponseSchema: z.ZodType = z
  .object({
    workspaces: z.array(z.bigint()).optional(),
  })
  .transform(d => ({
    workspaces: d.workspaces,
  }));

export const marshalUpdateWorkspaceBindingsRequestSchema: z.ZodType = z
  .object({
    securableType: z.string().optional(),
    securableFullName: z.string().optional(),
    add: z.array(z.lazy(() => marshalWorkspaceBindingInfoSchema)).optional(),
    remove: z.array(z.lazy(() => marshalWorkspaceBindingInfoSchema)).optional(),
  })
  .transform(d => ({
    securable_type: d.securableType,
    securable_full_name: d.securableFullName,
    add: d.add,
    remove: d.remove,
  }));

export const marshalUpdateWorkspaceBindingsResponseSchema: z.ZodType = z
  .object({
    bindings: z
      .array(z.lazy(() => marshalWorkspaceBindingInfoSchema))
      .optional(),
  })
  .transform(d => ({
    bindings: d.bindings,
  }));

export const marshalWorkspaceBindingInfoSchema: z.ZodType = z
  .object({
    workspaceId: z.bigint().optional(),
    bindingType: z.string().optional(),
  })
  .transform(d => ({
    workspace_id: d.workspaceId,
    binding_type: d.bindingType,
  }));

/** Converts GetCatalogWorkspaceBindingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCatalogWorkspaceBindingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCatalogWorkspaceBindingsRequest): string =>
    jsonBigint.stringify(
      marshalGetCatalogWorkspaceBindingsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCatalogWorkspaceBindingsRequest =>
    unmarshalGetCatalogWorkspaceBindingsRequestSchema.parse(parseJson(json)),
};

/** Converts GetCatalogWorkspaceBindingsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCatalogWorkspaceBindingsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCatalogWorkspaceBindingsResponse): string =>
    jsonBigint.stringify(
      marshalGetCatalogWorkspaceBindingsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCatalogWorkspaceBindingsResponse =>
    unmarshalGetCatalogWorkspaceBindingsResponseSchema.parse(parseJson(json)),
};

/** Converts GetWorkspaceBindingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetWorkspaceBindingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetWorkspaceBindingsRequest): string =>
    jsonBigint.stringify(
      marshalGetWorkspaceBindingsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetWorkspaceBindingsRequest =>
    unmarshalGetWorkspaceBindingsRequestSchema.parse(parseJson(json)),
};

/** Converts GetWorkspaceBindingsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetWorkspaceBindingsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetWorkspaceBindingsResponse): string =>
    jsonBigint.stringify(
      marshalGetWorkspaceBindingsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetWorkspaceBindingsResponse =>
    unmarshalGetWorkspaceBindingsResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateCatalogWorkspaceBindingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCatalogWorkspaceBindingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCatalogWorkspaceBindingsRequest): string =>
    jsonBigint.stringify(
      marshalUpdateCatalogWorkspaceBindingsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCatalogWorkspaceBindingsRequest =>
    unmarshalUpdateCatalogWorkspaceBindingsRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateCatalogWorkspaceBindingsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCatalogWorkspaceBindingsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCatalogWorkspaceBindingsResponse): string =>
    jsonBigint.stringify(
      marshalUpdateCatalogWorkspaceBindingsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCatalogWorkspaceBindingsResponse =>
    unmarshalUpdateCatalogWorkspaceBindingsResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateWorkspaceBindingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateWorkspaceBindingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateWorkspaceBindingsRequest): string =>
    jsonBigint.stringify(
      marshalUpdateWorkspaceBindingsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateWorkspaceBindingsRequest =>
    unmarshalUpdateWorkspaceBindingsRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateWorkspaceBindingsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateWorkspaceBindingsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateWorkspaceBindingsResponse): string =>
    jsonBigint.stringify(
      marshalUpdateWorkspaceBindingsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateWorkspaceBindingsResponse =>
    unmarshalUpdateWorkspaceBindingsResponseSchema.parse(parseJson(json)),
};

/** Converts WorkspaceBindingInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const WorkspaceBindingInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: WorkspaceBindingInfo): string =>
    jsonBigint.stringify(marshalWorkspaceBindingInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): WorkspaceBindingInfo =>
    unmarshalWorkspaceBindingInfoSchema.parse(parseJson(json)),
};
