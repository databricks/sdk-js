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

/** Returns the details of a policy family at a specific version */
export interface GetPolicyFamilyRequest {
  /** The family ID about which to retrieve information. */
  policyFamilyId?: string | undefined;
  /** The version number for the family to fetch. Defaults to the latest version. */
  version?: bigint | undefined;
}

/** Returns the list of policy families available to use at their latest version */
export interface ListPolicyFamiliesRequest {
  /** Maximum number of policy families to return. */
  maxResults?: bigint | undefined;
  /** A token that can be used to get the next page of results. */
  pageToken?: string | undefined;
}

export interface ListPolicyFamiliesResponse {
  /** List of policy families. */
  policyFamilies?: PolicyFamily[] | undefined;
  /** A token that can be used to get the next page of results. If not present, there are no more results to show. */
  nextPageToken?: string | undefined;
}

export interface PolicyFamily {
  /** Unique identifier for the policy family. */
  policyFamilyId?: string | undefined;
  /** Name of the policy family. */
  name?: string | undefined;
  /** Human-readable description of the purpose of the policy family. */
  description?: string | undefined;
  /** Policy definition document expressed in [Databricks Cluster Policy Definition Language](https://docs.databricks.com/administration-guide/clusters/policy-definition.html). */
  definition?: string | undefined;
}

export const unmarshalGetPolicyFamilyRequestSchema: z.ZodType<GetPolicyFamilyRequest> =
  z
    .object({
      policy_family_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      policyFamilyId: d.policy_family_id,
      version: d.version,
    }));

export const unmarshalListPolicyFamiliesRequestSchema: z.ZodType<ListPolicyFamiliesRequest> =
  z
    .object({
      max_results: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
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

export const unmarshalListPolicyFamiliesResponseSchema: z.ZodType<ListPolicyFamiliesResponse> =
  z
    .object({
      policy_families: z
        .array(z.lazy(() => unmarshalPolicyFamilySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      policyFamilies: d.policy_families,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalPolicyFamilySchema: z.ZodType<PolicyFamily> = z
  .object({
    policy_family_id: z
      .string()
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
    definition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    policyFamilyId: d.policy_family_id,
    name: d.name,
    description: d.description,
    definition: d.definition,
  }));

export const marshalGetPolicyFamilyRequestSchema: z.ZodType = z
  .object({
    policyFamilyId: z.string().optional(),
    version: z.bigint().optional(),
  })
  .transform(d => ({
    policy_family_id: d.policyFamilyId,
    version: d.version,
  }));

export const marshalListPolicyFamiliesRequestSchema: z.ZodType = z
  .object({
    maxResults: z.bigint().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListPolicyFamiliesResponseSchema: z.ZodType = z
  .object({
    policyFamilies: z.array(z.lazy(() => marshalPolicyFamilySchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    policy_families: d.policyFamilies,
    next_page_token: d.nextPageToken,
  }));

export const marshalPolicyFamilySchema: z.ZodType = z
  .object({
    policyFamilyId: z.string().optional(),
    name: z.string().optional(),
    description: z.string().optional(),
    definition: z.string().optional(),
  })
  .transform(d => ({
    policy_family_id: d.policyFamilyId,
    name: d.name,
    description: d.description,
    definition: d.definition,
  }));

/** Converts GetPolicyFamilyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPolicyFamilyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPolicyFamilyRequest): string =>
    jsonBigint.stringify(marshalGetPolicyFamilyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPolicyFamilyRequest =>
    unmarshalGetPolicyFamilyRequestSchema.parse(parseJson(json)),
};

/** Converts ListPolicyFamiliesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPolicyFamiliesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPolicyFamiliesRequest): string =>
    jsonBigint.stringify(marshalListPolicyFamiliesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPolicyFamiliesRequest =>
    unmarshalListPolicyFamiliesRequestSchema.parse(parseJson(json)),
};

/** Converts ListPolicyFamiliesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPolicyFamiliesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPolicyFamiliesResponse): string =>
    jsonBigint.stringify(
      marshalListPolicyFamiliesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPolicyFamiliesResponse =>
    unmarshalListPolicyFamiliesResponseSchema.parse(parseJson(json)),
};

/** Converts PolicyFamily messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PolicyFamily = {
  /** Returns the JSON of the message. */
  toJson: (message: PolicyFamily): string =>
    jsonBigint.stringify(marshalPolicyFamilySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PolicyFamily =>
    unmarshalPolicyFamilySchema.parse(parseJson(json)),
};
