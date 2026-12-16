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

/** The artifact type */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ArtifactType = {
  ARTIFACT_TYPE_UNSPECIFIED: 'ARTIFACT_TYPE_UNSPECIFIED',
  INIT_SCRIPT: 'INIT_SCRIPT',
  LIBRARY_JAR: 'LIBRARY_JAR',
  LIBRARY_MAVEN: 'LIBRARY_MAVEN',
} as const;
export type ArtifactType =
  | (typeof ArtifactType)[keyof typeof ArtifactType]
  | (string & {});

/** The artifact pattern matching type */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ArtifactMatcher_MatchType = {
  /** In the future, we will add EXACT_MATCH, WILDCARDS, and more types */
  MATCH_TYPE_UNSPECIFIED: 'MATCH_TYPE_UNSPECIFIED',
  PREFIX_MATCH: 'PREFIX_MATCH',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ArtifactMatcher_MatchType =
  | (typeof ArtifactMatcher_MatchType)[keyof typeof ArtifactMatcher_MatchType]
  | (string & {});

export interface ArtifactAllowlistInfo {
  /** A list of allowed artifact match patterns. The server caps the number of patterns in the list. */
  artifactMatchers?: ArtifactMatcher[] | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Username of the user who set the artifact allowlist. */
  createdBy?: string | undefined;
  /** Time at which this artifact allowlist was set, in epoch milliseconds. */
  createdAt?: bigint | undefined;
}

export interface ArtifactMatcher {
  /**
   * The artifact to allow, at most 1044 characters. For INIT_SCRIPT and LIBRARY_JAR, use a cloud storage URI
   * with an s3, abfss or gs scheme, such as s3://bucket/init-scripts/. For LIBRARY_MAVEN, use a Maven coordinate
   * in the form groupId, groupId:artifactId or groupId:artifactId:version.
   */
  artifact?: string | undefined;
  /**
   * The pattern matching type of the artifact. Only PREFIX_MATCH is supported, which allows any artifact
   * that starts with the artifact value.
   */
  matchType?: ArtifactMatcher_MatchType | undefined;
}

export interface GetArtifactAllowlistRequest {
  /** The artifact type of the allowlist. */
  artifactType?: ArtifactType | undefined;
}

export interface SetArtifactAllowlistRequest {
  /** The artifact type of the allowlist. */
  artifactType?: ArtifactType | undefined;
  /** A list of allowed artifact match patterns. The server caps the number of patterns in the list. */
  artifactMatchers?: ArtifactMatcher[] | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Username of the user who set the artifact allowlist. */
  createdBy?: string | undefined;
  /** Time at which this artifact allowlist was set, in epoch milliseconds. */
  createdAt?: bigint | undefined;
}

export const unmarshalArtifactAllowlistInfoSchema: z.ZodType<ArtifactAllowlistInfo> =
  z
    .object({
      artifact_matchers: z
        .array(z.lazy(() => unmarshalArtifactMatcherSchema))
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      artifactMatchers: d.artifact_matchers,
      metastoreId: d.metastore_id,
      createdBy: d.created_by,
      createdAt: d.created_at,
    }));

export const unmarshalArtifactMatcherSchema: z.ZodType<ArtifactMatcher> = z
  .object({
    artifact: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    match_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    artifact: d.artifact,
    matchType: d.match_type,
  }));

export const unmarshalGetArtifactAllowlistRequestSchema: z.ZodType<GetArtifactAllowlistRequest> =
  z
    .object({
      artifact_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      artifactType: d.artifact_type,
    }));

export const unmarshalSetArtifactAllowlistRequestSchema: z.ZodType<SetArtifactAllowlistRequest> =
  z
    .object({
      artifact_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      artifact_matchers: z
        .array(z.lazy(() => unmarshalArtifactMatcherSchema))
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      artifactType: d.artifact_type,
      artifactMatchers: d.artifact_matchers,
      metastoreId: d.metastore_id,
      createdBy: d.created_by,
      createdAt: d.created_at,
    }));

export const marshalArtifactAllowlistInfoSchema: z.ZodType = z
  .object({
    artifactMatchers: z
      .array(z.lazy(() => marshalArtifactMatcherSchema))
      .optional(),
    metastoreId: z.string().optional(),
    createdBy: z.string().optional(),
    createdAt: z.bigint().optional(),
  })
  .transform(d => ({
    artifact_matchers: d.artifactMatchers,
    metastore_id: d.metastoreId,
    created_by: d.createdBy,
    created_at: d.createdAt,
  }));

export const marshalArtifactMatcherSchema: z.ZodType = z
  .object({
    artifact: z.string().optional(),
    matchType: z.string().optional(),
  })
  .transform(d => ({
    artifact: d.artifact,
    match_type: d.matchType,
  }));

export const marshalGetArtifactAllowlistRequestSchema: z.ZodType = z
  .object({
    artifactType: z.string().optional(),
  })
  .transform(d => ({
    artifact_type: d.artifactType,
  }));

export const marshalSetArtifactAllowlistRequestSchema: z.ZodType = z
  .object({
    artifactType: z.string().optional(),
    artifactMatchers: z
      .array(z.lazy(() => marshalArtifactMatcherSchema))
      .optional(),
    metastoreId: z.string().optional(),
    createdBy: z.string().optional(),
    createdAt: z.bigint().optional(),
  })
  .transform(d => ({
    artifact_type: d.artifactType,
    artifact_matchers: d.artifactMatchers,
    metastore_id: d.metastoreId,
    created_by: d.createdBy,
    created_at: d.createdAt,
  }));

/** Converts ArtifactAllowlistInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ArtifactAllowlistInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ArtifactAllowlistInfo): string =>
    jsonBigint.stringify(marshalArtifactAllowlistInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ArtifactAllowlistInfo =>
    unmarshalArtifactAllowlistInfoSchema.parse(parseJson(json)),
};

/** Converts ArtifactMatcher messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ArtifactMatcher = {
  /** Returns the JSON of the message. */
  toJson: (message: ArtifactMatcher): string =>
    jsonBigint.stringify(marshalArtifactMatcherSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ArtifactMatcher =>
    unmarshalArtifactMatcherSchema.parse(parseJson(json)),
};

/** Converts GetArtifactAllowlistRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetArtifactAllowlistRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetArtifactAllowlistRequest): string =>
    jsonBigint.stringify(
      marshalGetArtifactAllowlistRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetArtifactAllowlistRequest =>
    unmarshalGetArtifactAllowlistRequestSchema.parse(parseJson(json)),
};

/** Converts SetArtifactAllowlistRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetArtifactAllowlistRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SetArtifactAllowlistRequest): string =>
    jsonBigint.stringify(
      marshalSetArtifactAllowlistRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetArtifactAllowlistRequest =>
    unmarshalSetArtifactAllowlistRequestSchema.parse(parseJson(json)),
};
