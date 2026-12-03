// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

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

export interface CreateTagAssignmentRequest {
  tagAssignment?: TagAssignment | undefined;
}

export interface DeleteTagAssignmentRequest {
  /** The type of entity to which the tag is assigned. Allowed values are apps, dashboards, geniespaces, notebooks */
  entityType?: string | undefined;
  /** The identifier of the entity to which the tag is assigned. For apps, the entity_id is the app name */
  entityId?: string | undefined;
  /** The key of the tag. The characters , . : / - = and leading/trailing spaces are not allowed */
  tagKey?: string | undefined;
}

export interface GetTagAssignmentRequest {
  /** The type of entity to which the tag is assigned. Allowed values are apps, dashboards, geniespaces, notebooks */
  entityType?: string | undefined;
  /** The identifier of the entity to which the tag is assigned. For apps, the entity_id is the app name */
  entityId?: string | undefined;
  /** The key of the tag. The characters , . : / - = and leading/trailing spaces are not allowed */
  tagKey?: string | undefined;
}

export interface ListTagAssignmentsRequest {
  /** The type of entity to which the tag is assigned. Allowed values are apps, dashboards, geniespaces, notebooks */
  entityType?: string | undefined;
  /** The identifier of the entity to which the tag is assigned. For apps, the entity_id is the app name */
  entityId?: string | undefined;
  /** Optional. Maximum number of tag assignments to return in a single page */
  pageSize?: number | undefined;
  /** Pagination token to go to the next page of tag assignments. Requests first page if absent. */
  pageToken?: string | undefined;
}

export interface ListTagAssignmentsResponse {
  tagAssignments?: TagAssignment[] | undefined;
  /** Pagination token to request the next page of tag assignments */
  nextPageToken?: string | undefined;
}

/**
 * A tag assignment attaches a tag, which is a key with an optional value, to a workspace object such
 * as a dashboard, notebook, Genie space or app. An object can have at most one assignment for each tag
 * key. If the key belongs to a governed tag, the caller needs the ASSIGN permission on that governed
 * tag, and the value must be one of its allowed values. See
 * https://docs.databricks.com/aws/en/admin/governed-tags/.
 */
export interface TagAssignment {
  /** The type of entity to which the tag is assigned. Allowed values are apps, dashboards, geniespaces, notebooks */
  entityType?: string | undefined;
  /** The identifier of the entity to which the tag is assigned. For apps, the entity_id is the app name */
  entityId?: string | undefined;
  /** The key of the tag. The characters , . : / - = and leading/trailing spaces are not allowed */
  tagKey?: string | undefined;
  /** The value of the tag. If the value is omitted, the tag is assigned with its key only. */
  tagValue?: string | undefined;
}

export interface UpdateTagAssignmentRequest {
  tagAssignment?: TagAssignment | undefined;
  /**
   * The comma-separated list of fields to update. Only `tag_value` can be updated, because the entity
   * type, entity ID and tag key identify the tag assignment.
   */
  updateMask?: FieldMask<TagAssignment> | undefined;
}

export const unmarshalCreateTagAssignmentRequestSchema: z.ZodType<CreateTagAssignmentRequest> =
  z
    .object({
      tag_assignment: z
        .lazy(() => unmarshalTagAssignmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagAssignment: d.tag_assignment,
    }));

export const unmarshalDeleteTagAssignmentRequestSchema: z.ZodType<DeleteTagAssignmentRequest> =
  z
    .object({
      entity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entity_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      entityType: d.entity_type,
      entityId: d.entity_id,
      tagKey: d.tag_key,
    }));

export const unmarshalGetTagAssignmentRequestSchema: z.ZodType<GetTagAssignmentRequest> =
  z
    .object({
      entity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entity_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      entityType: d.entity_type,
      entityId: d.entity_id,
      tagKey: d.tag_key,
    }));

export const unmarshalListTagAssignmentsRequestSchema: z.ZodType<ListTagAssignmentsRequest> =
  z
    .object({
      entity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entity_id: z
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
      entityType: d.entity_type,
      entityId: d.entity_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListTagAssignmentsResponseSchema: z.ZodType<ListTagAssignmentsResponse> =
  z
    .object({
      tag_assignments: z
        .array(z.lazy(() => unmarshalTagAssignmentSchema))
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

export const unmarshalTagAssignmentSchema: z.ZodType<TagAssignment> = z
  .object({
    entity_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entity_id: z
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
  })
  .transform(d => ({
    entityType: d.entity_type,
    entityId: d.entity_id,
    tagKey: d.tag_key,
    tagValue: d.tag_value,
  }));

export const unmarshalUpdateTagAssignmentRequestSchema: z.ZodType<UpdateTagAssignmentRequest> =
  z
    .object({
      tag_assignment: z
        .lazy(() => unmarshalTagAssignmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<TagAssignment>(s, tagAssignmentFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagAssignment: d.tag_assignment,
      updateMask: d.update_mask,
    }));

export const marshalCreateTagAssignmentRequestSchema: z.ZodType = z
  .object({
    tagAssignment: z.lazy(() => marshalTagAssignmentSchema).optional(),
  })
  .transform(d => ({
    tag_assignment: d.tagAssignment,
  }));

export const marshalDeleteTagAssignmentRequestSchema: z.ZodType = z
  .object({
    entityType: z.string().optional(),
    entityId: z.string().optional(),
    tagKey: z.string().optional(),
  })
  .transform(d => ({
    entity_type: d.entityType,
    entity_id: d.entityId,
    tag_key: d.tagKey,
  }));

export const marshalGetTagAssignmentRequestSchema: z.ZodType = z
  .object({
    entityType: z.string().optional(),
    entityId: z.string().optional(),
    tagKey: z.string().optional(),
  })
  .transform(d => ({
    entity_type: d.entityType,
    entity_id: d.entityId,
    tag_key: d.tagKey,
  }));

export const marshalListTagAssignmentsRequestSchema: z.ZodType = z
  .object({
    entityType: z.string().optional(),
    entityId: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    entity_type: d.entityType,
    entity_id: d.entityId,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListTagAssignmentsResponseSchema: z.ZodType = z
  .object({
    tagAssignments: z
      .array(z.lazy(() => marshalTagAssignmentSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    tag_assignments: d.tagAssignments,
    next_page_token: d.nextPageToken,
  }));

export const marshalTagAssignmentSchema: z.ZodType = z
  .object({
    entityType: z.string().optional(),
    entityId: z.string().optional(),
    tagKey: z.string().optional(),
    tagValue: z.string().optional(),
  })
  .transform(d => ({
    entity_type: d.entityType,
    entity_id: d.entityId,
    tag_key: d.tagKey,
    tag_value: d.tagValue,
  }));

export const marshalUpdateTagAssignmentRequestSchema: z.ZodType = z
  .object({
    tagAssignment: z.lazy(() => marshalTagAssignmentSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    tag_assignment: d.tagAssignment,
    update_mask: d.updateMask,
  }));

const tagAssignmentFieldMaskSchema: FieldMaskSchema = {
  entityId: {wire: 'entity_id'},
  entityType: {wire: 'entity_type'},
  tagKey: {wire: 'tag_key'},
  tagValue: {wire: 'tag_value'},
};

export function tagAssignmentFieldMask(
  ...paths: string[]
): FieldMask<TagAssignment> {
  return FieldMask.build<TagAssignment>(paths, tagAssignmentFieldMaskSchema);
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

/** Converts CreateTagAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateTagAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalCreateTagAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateTagAssignmentRequest =>
    unmarshalCreateTagAssignmentRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteTagAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteTagAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalDeleteTagAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteTagAssignmentRequest =>
    unmarshalDeleteTagAssignmentRequestSchema.parse(parseJson(json)),
};

/** Converts GetTagAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetTagAssignmentRequest): string =>
    jsonBigint.stringify(marshalGetTagAssignmentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetTagAssignmentRequest =>
    unmarshalGetTagAssignmentRequestSchema.parse(parseJson(json)),
};

/** Converts ListTagAssignmentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListTagAssignmentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListTagAssignmentsRequest): string =>
    jsonBigint.stringify(marshalListTagAssignmentsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListTagAssignmentsRequest =>
    unmarshalListTagAssignmentsRequestSchema.parse(parseJson(json)),
};

/** Converts ListTagAssignmentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListTagAssignmentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListTagAssignmentsResponse): string =>
    jsonBigint.stringify(
      marshalListTagAssignmentsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListTagAssignmentsResponse =>
    unmarshalListTagAssignmentsResponseSchema.parse(parseJson(json)),
};

/** Converts TagAssignment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TagAssignment = {
  /** Returns the JSON of the message. */
  toJson: (message: TagAssignment): string =>
    jsonBigint.stringify(marshalTagAssignmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TagAssignment =>
    unmarshalTagAssignmentSchema.parse(parseJson(json)),
};

/** Converts UpdateTagAssignmentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateTagAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalUpdateTagAssignmentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateTagAssignmentRequest =>
    unmarshalUpdateTagAssignmentRequestSchema.parse(parseJson(json)),
};
