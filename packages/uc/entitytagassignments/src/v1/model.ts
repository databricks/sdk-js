// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {Temporal} from '@js-temporal/polyfill';
import {FieldMask} from '@databricks/sdk-core/wkt';
import type {FieldMaskSchema} from '@databricks/sdk-core/wkt';
import JSONBig from 'json-bigint';
import {z} from 'zod';

// JSON codec that preserves int64 precision, as in utils.ts.
const jsonBigint = JSONBig({useNativeBigInt: true});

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
  /** The type of the entity to which the tag is assigned. */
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
  /** The type of the entity to which the tag is assigned. */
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
  /** The type of the entity to which the tag is assigned. */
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
  /** The type of the entity to which the tag is assigned. */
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
      .transform((d: Temporal.Instant) => d.toString())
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
// path that names no field.
function fieldMaskFromWire<T>(
  wire: string,
  schema: FieldMaskSchema
): FieldMask<T> {
  const paths: string[] = [];
  for (const wirePath of wire === '' ? [] : wire.split(',')) {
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

/** Converts CreateEntityTagAssignmentRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateEntityTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateEntityTagAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalCreateEntityTagAssignmentRequestSchema.parse(message)
    ),
};

/** Converts DeleteEntityTagAssignmentRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteEntityTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteEntityTagAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalDeleteEntityTagAssignmentRequestSchema.parse(message)
    ),
};

/** Converts EntityTagAssignment messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EntityTagAssignment = {
  /** Returns the JSON of the message. */
  toJson: (message: EntityTagAssignment): string =>
    jsonBigint.stringify(marshalEntityTagAssignmentSchema.parse(message)),
};

/** Converts GetEntityTagAssignmentRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetEntityTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetEntityTagAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalGetEntityTagAssignmentRequestSchema.parse(message)
    ),
};

/** Converts ListEntityTagAssignmentsRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListEntityTagAssignmentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListEntityTagAssignmentsRequest): string =>
    jsonBigint.stringify(
      marshalListEntityTagAssignmentsRequestSchema.parse(message)
    ),
};

/** Converts ListEntityTagAssignmentsResponse messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListEntityTagAssignmentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListEntityTagAssignmentsResponse): string =>
    jsonBigint.stringify(
      marshalListEntityTagAssignmentsResponseSchema.parse(message)
    ),
};

/** Converts UpdateEntityTagAssignmentRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateEntityTagAssignmentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateEntityTagAssignmentRequest): string =>
    jsonBigint.stringify(
      marshalUpdateEntityTagAssignmentRequestSchema.parse(message)
    ),
};
