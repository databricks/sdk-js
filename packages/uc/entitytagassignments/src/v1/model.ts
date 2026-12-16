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

/** Enum representing the source type of a tag assignment */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TagAssignmentSourceType = {
  /** Includes (but not limited to) tags manually assigned by users */
  TAG_ASSIGNMENT_SOURCE_TYPE_UNSPECIFIED:
    'TAG_ASSIGNMENT_SOURCE_TYPE_UNSPECIFIED',
  /** Automatically assigned by Data Classification */
  TAG_ASSIGNMENT_SOURCE_TYPE_SYSTEM_DATA_CLASSIFICATION:
    'TAG_ASSIGNMENT_SOURCE_TYPE_SYSTEM_DATA_CLASSIFICATION',
} as const;
export type TagAssignmentSourceType =
  | (typeof TagAssignmentSourceType)[keyof typeof TagAssignmentSourceType]
  | (string & {});

/** Request to create a new entity tag assignment */
export interface CreateEntityTagAssignmentRequest {
  tagAssignment?: EntityTagAssignment | undefined;
}

/** Request to delete an entity tag assignment */
export interface DeleteEntityTagAssignmentRequest {
  /** The fully qualified name of the entity to which the tag is assigned */
  entityName?: string | undefined;
  /** Required. The key of the tag to delete */
  tagKey?: string | undefined;
  /**
   * The type of the entity to which the tag is assigned. Canonical values are
   * plural, kebab-case strings, e.g. "catalogs", "schemas", "tables",
   * "volumes", "model-versions", "model-services", "mcp-services".
   */
  entityType?: string | undefined;
}

/** Represents a tag assignment to an entity */
export interface EntityTagAssignment {
  /** The fully qualified name of the entity to which the tag is assigned */
  entityName?: string | undefined;
  /** The key of the tag */
  tagKey?: string | undefined;
  /** The value of the tag */
  tagValue?: string | undefined;
  /**
   * The type of the entity to which the tag is assigned. Canonical values are
   * plural, kebab-case strings, e.g. "catalogs", "schemas", "tables",
   * "volumes", "model-versions", "model-services", "mcp-services".
   */
  entityType?: string | undefined;
  /** The timestamp when the tag assignment was last updated */
  updateTime?: Temporal.Instant | undefined;
  /** The user or principal who updated the tag assignment */
  updatedBy?: string | undefined;
  /** The source type of the tag assignment, e.g., user-assigned or system-assigned */
  sourceType?: TagAssignmentSourceType | undefined;
}

/** Request to get an entity tag assignment */
export interface GetEntityTagAssignmentRequest {
  /** The fully qualified name of the entity to which the tag is assigned */
  entityName?: string | undefined;
  /** Required. The key of the tag */
  tagKey?: string | undefined;
  /**
   * The type of the entity to which the tag is assigned. Canonical values are
   * plural, kebab-case strings, e.g. "catalogs", "schemas", "tables",
   * "volumes", "model-versions", "model-services", "mcp-services".
   */
  entityType?: string | undefined;
}

/** Request to list entity tag assignments */
export interface ListEntityTagAssignmentsRequest {
  /** The fully qualified name of the entity to which the tag is assigned */
  entityName?: string | undefined;
  /** Optional. Maximum number of tag assignments to return in a single page */
  maxResults?: number | undefined;
  /** Optional. Pagination token to retrieve the next page of results */
  pageToken?: string | undefined;
  /**
   * The type of the entity to which the tag is assigned. Canonical values are
   * plural, kebab-case strings, e.g. "catalogs", "schemas", "tables",
   * "volumes", "model-versions", "model-services", "mcp-services".
   */
  entityType?: string | undefined;
}

export interface ListEntityTagAssignmentsResponse {
  /** The list of tag assignments */
  tagAssignments?: EntityTagAssignment[] | undefined;
  /** Optional. Pagination token for retrieving the next page of results */
  nextPageToken?: string | undefined;
}

/** Request to update an entity tag assignment */
export interface UpdateEntityTagAssignmentRequest {
  tagAssignment?: EntityTagAssignment | undefined;
  updateMask?: FieldMask<EntityTagAssignment> | undefined;
}

export const unmarshalCreateEntityTagAssignmentRequestSchema: z.ZodType<CreateEntityTagAssignmentRequest> =
  z
    .object({
      tag_assignment: z
        .lazy(() => unmarshalEntityTagAssignmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagAssignment: d.tag_assignment,
    }));

export const unmarshalDeleteEntityTagAssignmentRequestSchema: z.ZodType<DeleteEntityTagAssignmentRequest> =
  z
    .object({
      entity_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      entityName: d.entity_name,
      tagKey: d.tag_key,
      entityType: d.entity_type,
    }));

export const unmarshalEntityTagAssignmentSchema: z.ZodType<EntityTagAssignment> =
  z
    .object({
      entity_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag_value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entity_type: z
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
      source_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      entityName: d.entity_name,
      tagKey: d.tag_key,
      tagValue: d.tag_value,
      entityType: d.entity_type,
      updateTime: d.update_time,
      updatedBy: d.updated_by,
      sourceType: d.source_type,
    }));

export const unmarshalGetEntityTagAssignmentRequestSchema: z.ZodType<GetEntityTagAssignmentRequest> =
  z
    .object({
      entity_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      entityName: d.entity_name,
      tagKey: d.tag_key,
      entityType: d.entity_type,
    }));

export const unmarshalListEntityTagAssignmentsRequestSchema: z.ZodType<ListEntityTagAssignmentsRequest> =
  z
    .object({
      entity_name: z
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
      entity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      entityName: d.entity_name,
      maxResults: d.max_results,
      pageToken: d.page_token,
      entityType: d.entity_type,
    }));

export const unmarshalListEntityTagAssignmentsResponseSchema: z.ZodType<ListEntityTagAssignmentsResponse> =
  z
    .object({
      tag_assignments: z
        .array(z.lazy(() => unmarshalEntityTagAssignmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagAssignments: d.tag_assignments,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalUpdateEntityTagAssignmentRequestSchema: z.ZodType<UpdateEntityTagAssignmentRequest> =
  z
    .object({
      tag_assignment: z
        .lazy(() => unmarshalEntityTagAssignmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<EntityTagAssignment>(
            s,
            entityTagAssignmentFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagAssignment: d.tag_assignment,
      updateMask: d.update_mask,
    }));

export const marshalCreateEntityTagAssignmentRequestSchema: z.ZodType = z
  .object({
    tagAssignment: z.lazy(() => marshalEntityTagAssignmentSchema).optional(),
  })
  .transform(d => ({
    tag_assignment: d.tagAssignment,
  }));

export const marshalDeleteEntityTagAssignmentRequestSchema: z.ZodType = z
  .object({
    entityName: z.string().optional(),
    tagKey: z.string().optional(),
    entityType: z.string().optional(),
  })
  .transform(d => ({
    entity_name: d.entityName,
    tag_key: d.tagKey,
    entity_type: d.entityType,
  }));

export const marshalEntityTagAssignmentSchema: z.ZodType = z
  .object({
    entityName: z.string().optional(),
    tagKey: z.string().optional(),
    tagValue: z.string().optional(),
    entityType: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updatedBy: z.string().optional(),
    sourceType: z.string().optional(),
  })
  .transform(d => ({
    entity_name: d.entityName,
    tag_key: d.tagKey,
    tag_value: d.tagValue,
    entity_type: d.entityType,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
    source_type: d.sourceType,
  }));

export const marshalGetEntityTagAssignmentRequestSchema: z.ZodType = z
  .object({
    entityName: z.string().optional(),
    tagKey: z.string().optional(),
    entityType: z.string().optional(),
  })
  .transform(d => ({
    entity_name: d.entityName,
    tag_key: d.tagKey,
    entity_type: d.entityType,
  }));

export const marshalListEntityTagAssignmentsRequestSchema: z.ZodType = z
  .object({
    entityName: z.string().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
    entityType: z.string().optional(),
  })
  .transform(d => ({
    entity_name: d.entityName,
    max_results: d.maxResults,
    page_token: d.pageToken,
    entity_type: d.entityType,
  }));

export const marshalListEntityTagAssignmentsResponseSchema: z.ZodType = z
  .object({
    tagAssignments: z
      .array(z.lazy(() => marshalEntityTagAssignmentSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    tag_assignments: d.tagAssignments,
    next_page_token: d.nextPageToken,
  }));

export const marshalUpdateEntityTagAssignmentRequestSchema: z.ZodType = z
  .object({
    tagAssignment: z.lazy(() => marshalEntityTagAssignmentSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    tag_assignment: d.tagAssignment,
    update_mask: d.updateMask,
  }));

const entityTagAssignmentFieldMaskSchema: FieldMaskSchema = {
  entityName: {wire: 'entity_name'},
  entityType: {wire: 'entity_type'},
  sourceType: {wire: 'source_type'},
  tagKey: {wire: 'tag_key'},
  tagValue: {wire: 'tag_value'},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by'},
};

export function entityTagAssignmentFieldMask(
  ...paths: string[]
): FieldMask<EntityTagAssignment> {
  return FieldMask.build<EntityTagAssignment>(
    paths,
    entityTagAssignmentFieldMaskSchema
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

/** Converts CreateEntityTagAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateEntityTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateEntityTagAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalCreateEntityTagAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateEntityTagAssignmentRequest =>
    unmarshalCreateEntityTagAssignmentRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteEntityTagAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteEntityTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteEntityTagAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalDeleteEntityTagAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteEntityTagAssignmentRequest =>
    unmarshalDeleteEntityTagAssignmentRequestSchema.parse(parseJson(json)),
};

/** Converts EntityTagAssignment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EntityTagAssignment = {
  /** Returns the JSON of the message. */
  toJson: (message: EntityTagAssignment): string =>
    jsonBigint.stringify(marshalEntityTagAssignmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EntityTagAssignment =>
    unmarshalEntityTagAssignmentSchema.parse(parseJson(json)),
};

/** Converts GetEntityTagAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetEntityTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetEntityTagAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalGetEntityTagAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetEntityTagAssignmentRequest =>
    unmarshalGetEntityTagAssignmentRequestSchema.parse(parseJson(json)),
};

/** Converts ListEntityTagAssignmentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListEntityTagAssignmentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListEntityTagAssignmentsRequest): string =>
    jsonBigint.stringify(
      marshalListEntityTagAssignmentsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListEntityTagAssignmentsRequest =>
    unmarshalListEntityTagAssignmentsRequestSchema.parse(parseJson(json)),
};

/** Converts ListEntityTagAssignmentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListEntityTagAssignmentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListEntityTagAssignmentsResponse): string =>
    jsonBigint.stringify(
      marshalListEntityTagAssignmentsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListEntityTagAssignmentsResponse =>
    unmarshalListEntityTagAssignmentsResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateEntityTagAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateEntityTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateEntityTagAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalUpdateEntityTagAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateEntityTagAssignmentRequest =>
    unmarshalUpdateEntityTagAssignmentRequestSchema.parse(parseJson(json)),
};
