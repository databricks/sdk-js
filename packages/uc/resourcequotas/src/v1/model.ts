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

/** The type of Unity Catalog securable. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SecurableType = {
  CATALOG: 'CATALOG',
  SCHEMA: 'SCHEMA',
  TABLE: 'TABLE',
  STORAGE_CREDENTIAL: 'STORAGE_CREDENTIAL',
  EXTERNAL_LOCATION: 'EXTERNAL_LOCATION',
  FUNCTION: 'FUNCTION',
  SHARE: 'SHARE',
  PROVIDER: 'PROVIDER',
  RECIPIENT: 'RECIPIENT',
  CLEAN_ROOM: 'CLEAN_ROOM',
  METASTORE: 'METASTORE',
  PIPELINE: 'PIPELINE',
  VOLUME: 'VOLUME',
  CONNECTION: 'CONNECTION',
  CREDENTIAL: 'CREDENTIAL',
  EXTERNAL_METADATA: 'EXTERNAL_METADATA',
  /** TODO: [UC-2980] Staging tables aren't full-fleged securables yet. */
  STAGING_TABLE: 'STAGING_TABLE',
  MODEL: 'MODEL',
  MODEL_SERVICE: 'MODEL_SERVICE',
  MCP_SERVICE: 'MCP_SERVICE',
  MODEL_PROVIDER_SERVICE: 'MODEL_PROVIDER_SERVICE',
  AGENT_SERVICE: 'AGENT_SERVICE',
  SKILL: 'SKILL',
  /** A Feature Store feature in Unity Catalog. Three-level namespace catalog.schema.feature. */
  FEATURE: 'FEATURE',
} as const;
export type SecurableType =
  | (typeof SecurableType)[keyof typeof SecurableType]
  | (string & {});

export interface GetQuotaRequest {
  /** Securable type of the quota parent, in lowercase, such as schema or metastore. */
  parentSecurableType?: string | undefined;
  /** Full name of the parent resource. Provide the metastore ID if the parent is a metastore. */
  parentFullName?: string | undefined;
  /** Name of the quota: the lowercase securable type followed by "-quota", such as table-quota or schema-quota. */
  quotaName?: string | undefined;
}

export interface GetQuotaResponse {
  /** The returned QuotaInfo. */
  quotaInfo?: QuotaInfo | undefined;
}

export interface ListQuotasRequest {
  /**
   * The maximum number of quotas to return in one page. Defaults to 100 when not set, and the server caps
   * the page size at 500.
   */
  maxResults?: number | undefined;
  /** Opaque token for the next page of results. */
  pageToken?: string | undefined;
}

export interface ListQuotasResponse {
  /** An array of returned QuotaInfos. */
  quotas?: QuotaInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request.
   */
  nextPageToken?: string | undefined;
}

/** A usage count and limit for one resource quota, identified by its parent and its quota name. */
export interface QuotaInfo {
  /** The quota parent securable type. */
  parentSecurableType?: SecurableType | undefined;
  /** Name of the parent resource. Returns metastore ID if the parent is a metastore. */
  parentFullName?: string | undefined;
  /** The name of the quota: the lowercase securable type followed by "-quota". */
  quotaName?: string | undefined;
  /**
   * The number of resources counted against the quota. The count is refreshed asynchronously, so it can lag
   * behind recent changes.
   */
  quotaCount?: number | undefined;
  /** The maximum number of resources allowed under the quota. */
  quotaLimit?: number | undefined;
  /** The time, in epoch milliseconds, when the quota count was last updated. */
  lastRefreshedAt?: bigint | undefined;
}

export const unmarshalGetQuotaRequestSchema: z.ZodType<GetQuotaRequest> = z
  .object({
    parent_securable_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    quota_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    parentSecurableType: d.parent_securable_type,
    parentFullName: d.parent_full_name,
    quotaName: d.quota_name,
  }));

export const unmarshalGetQuotaResponseSchema: z.ZodType<GetQuotaResponse> = z
  .object({
    quota_info: z
      .lazy(() => unmarshalQuotaInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    quotaInfo: d.quota_info,
  }));

export const unmarshalListQuotasRequestSchema: z.ZodType<ListQuotasRequest> = z
  .object({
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
    maxResults: d.max_results,
    pageToken: d.page_token,
  }));

export const unmarshalListQuotasResponseSchema: z.ZodType<ListQuotasResponse> =
  z
    .object({
      quotas: z
        .array(z.lazy(() => unmarshalQuotaInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      quotas: d.quotas,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalQuotaInfoSchema: z.ZodType<QuotaInfo> = z
  .object({
    parent_securable_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    quota_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    quota_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    quota_limit: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    last_refreshed_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    parentSecurableType: d.parent_securable_type,
    parentFullName: d.parent_full_name,
    quotaName: d.quota_name,
    quotaCount: d.quota_count,
    quotaLimit: d.quota_limit,
    lastRefreshedAt: d.last_refreshed_at,
  }));

export const marshalGetQuotaRequestSchema: z.ZodType = z
  .object({
    parentSecurableType: z.string().optional(),
    parentFullName: z.string().optional(),
    quotaName: z.string().optional(),
  })
  .transform(d => ({
    parent_securable_type: d.parentSecurableType,
    parent_full_name: d.parentFullName,
    quota_name: d.quotaName,
  }));

export const marshalGetQuotaResponseSchema: z.ZodType = z
  .object({
    quotaInfo: z.lazy(() => marshalQuotaInfoSchema).optional(),
  })
  .transform(d => ({
    quota_info: d.quotaInfo,
  }));

export const marshalListQuotasRequestSchema: z.ZodType = z
  .object({
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListQuotasResponseSchema: z.ZodType = z
  .object({
    quotas: z.array(z.lazy(() => marshalQuotaInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    quotas: d.quotas,
    next_page_token: d.nextPageToken,
  }));

export const marshalQuotaInfoSchema: z.ZodType = z
  .object({
    parentSecurableType: z.string().optional(),
    parentFullName: z.string().optional(),
    quotaName: z.string().optional(),
    quotaCount: z.number().int().optional(),
    quotaLimit: z.number().int().optional(),
    lastRefreshedAt: z.bigint().optional(),
  })
  .transform(d => ({
    parent_securable_type: d.parentSecurableType,
    parent_full_name: d.parentFullName,
    quota_name: d.quotaName,
    quota_count: d.quotaCount,
    quota_limit: d.quotaLimit,
    last_refreshed_at: d.lastRefreshedAt,
  }));

/** Converts GetQuotaRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetQuotaRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetQuotaRequest): string =>
    jsonBigint.stringify(marshalGetQuotaRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetQuotaRequest =>
    unmarshalGetQuotaRequestSchema.parse(parseJson(json)),
};

/** Converts GetQuotaResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetQuotaResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetQuotaResponse): string =>
    jsonBigint.stringify(marshalGetQuotaResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetQuotaResponse =>
    unmarshalGetQuotaResponseSchema.parse(parseJson(json)),
};

/** Converts ListQuotasRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListQuotasRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListQuotasRequest): string =>
    jsonBigint.stringify(marshalListQuotasRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListQuotasRequest =>
    unmarshalListQuotasRequestSchema.parse(parseJson(json)),
};

/** Converts ListQuotasResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListQuotasResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListQuotasResponse): string =>
    jsonBigint.stringify(marshalListQuotasResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListQuotasResponse =>
    unmarshalListQuotasResponseSchema.parse(parseJson(json)),
};

/** Converts QuotaInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const QuotaInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: QuotaInfo): string =>
    jsonBigint.stringify(marshalQuotaInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): QuotaInfo =>
    unmarshalQuotaInfoSchema.parse(parseJson(json)),
};
