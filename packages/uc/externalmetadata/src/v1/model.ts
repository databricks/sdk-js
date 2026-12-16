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

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SystemType = {
  SYSTEM_TYPE_UNSPECIFIED: 'SYSTEM_TYPE_UNSPECIFIED',
  OTHER: 'OTHER',
  TABLEAU: 'TABLEAU',
  POWER_BI: 'POWER_BI',
  LOOKER: 'LOOKER',
  KAFKA: 'KAFKA',
  SAP: 'SAP',
  ORACLE: 'ORACLE',
  SALESFORCE: 'SALESFORCE',
  WORKDAY: 'WORKDAY',
  MYSQL: 'MYSQL',
  POSTGRESQL: 'POSTGRESQL',
  MICROSOFT_SQL_SERVER: 'MICROSOFT_SQL_SERVER',
  SERVICENOW: 'SERVICENOW',
  AMAZON_REDSHIFT: 'AMAZON_REDSHIFT',
  AZURE_SYNAPSE: 'AZURE_SYNAPSE',
  SNOWFLAKE: 'SNOWFLAKE',
  GOOGLE_BIGQUERY: 'GOOGLE_BIGQUERY',
  MICROSOFT_FABRIC: 'MICROSOFT_FABRIC',
  MONGODB: 'MONGODB',
  TERADATA: 'TERADATA',
  CONFLUENT: 'CONFLUENT',
  DATABRICKS: 'DATABRICKS',
  STREAM_NATIVE: 'STREAM_NATIVE',
} as const;
export type SystemType =
  | (typeof SystemType)[keyof typeof SystemType]
  | (string & {});

export interface CreateExternalMetadataRequest {
  externalMetadata?: ExternalMetadata | undefined;
}

export interface DeleteExternalMetadataRequest {
  /** Name of the external metadata object to delete. */
  name?: string | undefined;
}

/**
 * Metadata about an object that lives outside of <Databricks>, such as a Kafka topic, a Tableau dashboard,
 * or a Salesforce table. An external metadata object is a Unity Catalog securable that can be the source or
 * the target of external lineage relationships, so that data flows into and out of <Databricks> appear in the
 * Unity Catalog lineage graph. See
 * [External lineage](https://docs.databricks.com/aws/en/data-governance/unity-catalog/external-lineage).
 */
export interface ExternalMetadata {
  /**
   * Name of the external metadata object. The name is unique within the metastore, must follow the
   * [Unity Catalog naming requirements](https://docs.databricks.com/aws/en/data-governance/unity-catalog/requirements#naming-requirements),
   * and is stored in lowercase. It cannot be changed after creation, and external lineage relationships
   * refer to the object by this name.
   */
  name?: string | undefined;
  /** Type of the external system that holds the object. Use `OTHER` for a system that is not in the list. */
  systemType?: SystemType | undefined;
  /**
   * Type of the object within the external system, such as a table, a report, or a dashboard. The value is
   * free-form text of at most 255 characters.
   */
  entityType?: string | undefined;
  /**
   * URL of the object in the external system. When set, lineage graph viewers can follow it to the external
   * asset. The URL must not exceed 2048 characters.
   */
  url?: string | undefined;
  /** User-provided free-form text description of the object. The description must not exceed 5000 characters. */
  description?: string | undefined;
  /**
   * Names of the columns of the object, used for column-level mappings in external lineage relationships.
   * Column names must be unique within the list, and the combined size of all column names is limited.
   */
  columns?: string[] | undefined;
  /**
   * Key-value properties attached to the object. Keys and values must be non-empty, and the combined length
   * of all keys and values must not exceed 5000 characters.
   */
  properties?: Record<string, string> | undefined;
  /**
   * Owner of the external metadata object. Defaults to the creator. To change the owner, send an update whose
   * update mask includes `owner`.
   */
  owner?: string | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this external metadata object was created. */
  createTime?: Temporal.Instant | undefined;
  /** Username of external metadata object creator. */
  createdBy?: string | undefined;
  /** Time at which this external metadata object was last modified. */
  updateTime?: Temporal.Instant | undefined;
  /** Username of user who last modified external metadata object. */
  updatedBy?: string | undefined;
  /** Unique identifier of the external metadata object. The ID is a UUID that the system assigns on creation. */
  id?: string | undefined;
}

export interface GetExternalMetadataRequest {
  /** Name of the external metadata object to get. */
  name?: string | undefined;
}

export interface ListExternalMetadataRequest {
  /**
   * Specifies the maximum number of external metadata objects to return in a single response.
   * The value must be less than or equal to 1000. Defaults to 1000 when omitted.
   */
  pageSize?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListExternalMetadataResponseV2 {
  externalMetadata?: ExternalMetadata[] | undefined;
  nextPageToken?: string | undefined;
}

export interface UpdateExternalMetadataRequest {
  externalMetadata?: ExternalMetadata | undefined;
  /**
   * Comma-separated list of the fields to update, for example `description,properties`. Only the listed
   * fields change. The other fields keep their current values. The mask must not be empty.
   */
  updateMask?: FieldMask<ExternalMetadata> | undefined;
}

export const unmarshalCreateExternalMetadataRequestSchema: z.ZodType<CreateExternalMetadataRequest> =
  z
    .object({
      external_metadata: z
        .lazy(() => unmarshalExternalMetadataSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      externalMetadata: d.external_metadata,
    }));

export const unmarshalDeleteExternalMetadataRequestSchema: z.ZodType<DeleteExternalMetadataRequest> =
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

export const unmarshalExternalMetadataSchema: z.ZodType<ExternalMetadata> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    system_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entity_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    columns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    properties: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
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
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    systemType: d.system_type,
    entityType: d.entity_type,
    url: d.url,
    description: d.description,
    columns: d.columns,
    properties: d.properties,
    owner: d.owner,
    metastoreId: d.metastore_id,
    createTime: d.create_time,
    createdBy: d.created_by,
    updateTime: d.update_time,
    updatedBy: d.updated_by,
    id: d.id,
  }));

export const unmarshalGetExternalMetadataRequestSchema: z.ZodType<GetExternalMetadataRequest> =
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

export const unmarshalListExternalMetadataRequestSchema: z.ZodType<ListExternalMetadataRequest> =
  z
    .object({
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
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListExternalMetadataResponseV2Schema: z.ZodType<ListExternalMetadataResponseV2> =
  z
    .object({
      external_metadata: z
        .array(z.lazy(() => unmarshalExternalMetadataSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      externalMetadata: d.external_metadata,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalUpdateExternalMetadataRequestSchema: z.ZodType<UpdateExternalMetadataRequest> =
  z
    .object({
      external_metadata: z
        .lazy(() => unmarshalExternalMetadataSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<ExternalMetadata>(
            s,
            externalMetadataFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      externalMetadata: d.external_metadata,
      updateMask: d.update_mask,
    }));

export const marshalCreateExternalMetadataRequestSchema: z.ZodType = z
  .object({
    externalMetadata: z.lazy(() => marshalExternalMetadataSchema).optional(),
  })
  .transform(d => ({
    external_metadata: d.externalMetadata,
  }));

export const marshalDeleteExternalMetadataRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalExternalMetadataSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    systemType: z.string().optional(),
    entityType: z.string().optional(),
    url: z.string().optional(),
    description: z.string().optional(),
    columns: z.array(z.string()).optional(),
    properties: z.record(z.string(), z.string()).optional(),
    owner: z.string().optional(),
    metastoreId: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createdBy: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updatedBy: z.string().optional(),
    id: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    system_type: d.systemType,
    entity_type: d.entityType,
    url: d.url,
    description: d.description,
    columns: d.columns,
    properties: d.properties,
    owner: d.owner,
    metastore_id: d.metastoreId,
    create_time: d.createTime,
    created_by: d.createdBy,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
    id: d.id,
  }));

export const marshalGetExternalMetadataRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalListExternalMetadataRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListExternalMetadataResponseV2Schema: z.ZodType = z
  .object({
    externalMetadata: z
      .array(z.lazy(() => marshalExternalMetadataSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    external_metadata: d.externalMetadata,
    next_page_token: d.nextPageToken,
  }));

export const marshalUpdateExternalMetadataRequestSchema: z.ZodType = z
  .object({
    externalMetadata: z.lazy(() => marshalExternalMetadataSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    external_metadata: d.externalMetadata,
    update_mask: d.updateMask,
  }));

const externalMetadataFieldMaskSchema: FieldMaskSchema = {
  columns: {wire: 'columns'},
  createTime: {wire: 'create_time'},
  createdBy: {wire: 'created_by'},
  description: {wire: 'description'},
  entityType: {wire: 'entity_type'},
  id: {wire: 'id'},
  metastoreId: {wire: 'metastore_id'},
  name: {wire: 'name'},
  owner: {wire: 'owner'},
  properties: {wire: 'properties'},
  systemType: {wire: 'system_type'},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by'},
  url: {wire: 'url'},
};

export function externalMetadataFieldMask(
  ...paths: string[]
): FieldMask<ExternalMetadata> {
  return FieldMask.build<ExternalMetadata>(
    paths,
    externalMetadataFieldMaskSchema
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

/** Converts CreateExternalMetadataRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateExternalMetadataRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateExternalMetadataRequest): string =>
    jsonBigint.stringify(
      marshalCreateExternalMetadataRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateExternalMetadataRequest =>
    unmarshalCreateExternalMetadataRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteExternalMetadataRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteExternalMetadataRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteExternalMetadataRequest): string =>
    jsonBigint.stringify(
      marshalDeleteExternalMetadataRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteExternalMetadataRequest =>
    unmarshalDeleteExternalMetadataRequestSchema.parse(parseJson(json)),
};

/** Converts ExternalMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalMetadata): string =>
    jsonBigint.stringify(marshalExternalMetadataSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalMetadata =>
    unmarshalExternalMetadataSchema.parse(parseJson(json)),
};

/** Converts GetExternalMetadataRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetExternalMetadataRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetExternalMetadataRequest): string =>
    jsonBigint.stringify(
      marshalGetExternalMetadataRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetExternalMetadataRequest =>
    unmarshalGetExternalMetadataRequestSchema.parse(parseJson(json)),
};

/** Converts ListExternalMetadataRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExternalMetadataRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExternalMetadataRequest): string =>
    jsonBigint.stringify(
      marshalListExternalMetadataRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExternalMetadataRequest =>
    unmarshalListExternalMetadataRequestSchema.parse(parseJson(json)),
};

/** Converts ListExternalMetadataResponseV2 messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExternalMetadataResponseV2 = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExternalMetadataResponseV2): string =>
    jsonBigint.stringify(
      marshalListExternalMetadataResponseV2Schema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExternalMetadataResponseV2 =>
    unmarshalListExternalMetadataResponseV2Schema.parse(parseJson(json)),
};

/** Converts UpdateExternalMetadataRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateExternalMetadataRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateExternalMetadataRequest): string =>
    jsonBigint.stringify(
      marshalUpdateExternalMetadataRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateExternalMetadataRequest =>
    unmarshalUpdateExternalMetadataRequestSchema.parse(parseJson(json)),
};
