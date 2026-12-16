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
export const OnlineStore_State = {
  /** Default value, not used */
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  /** The online store is being brought online. */
  STARTING: 'STARTING',
  /** The online store is active and ready to use. */
  AVAILABLE: 'AVAILABLE',
  /** The online store is being deleted. */
  DELETING: 'DELETING',
  /** The online store is stopped. */
  STOPPED: 'STOPPED',
  /** The online store is being updated. */
  UPDATING: 'UPDATING',
  /** The online store is failing over. */
  FAILING_OVER: 'FAILING_OVER',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type OnlineStore_State =
  | (typeof OnlineStore_State)[keyof typeof OnlineStore_State]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PublishSpec_PublishMode = {
  PUBLISH_MODE_UNSPECIFIED: 'PUBLISH_MODE_UNSPECIFIED',
  /**
   * Pipeline runs continuously after syncing the initial data.
   * Requires the source table to have Change Data Feed (CDF) enabled.
   */
  CONTINUOUS: 'CONTINUOUS',
  /**
   * Pipeline stops after syncing the initial data and can be triggered later (manually, through a cron job or through data triggers).
   * Requires the source table to have Change Data Feed (CDF) enabled.
   */
  TRIGGERED: 'TRIGGERED',
  /**
   * Pipeline stops after syncing the initial data and can be triggered later (manually, through a cron job or through data triggers).
   * Successive updates always perform a full copy of the source table data (no incremental updates).
   * Does not require the source table to have Change Data Feed (CDF) enabled.
   */
  SNAPSHOT: 'SNAPSHOT',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PublishSpec_PublishMode =
  | (typeof PublishSpec_PublishMode)[keyof typeof PublishSpec_PublishMode]
  | (string & {});

export interface CreateOnlineStoreRequest {
  /** Online store to create. */
  onlineStore?: OnlineStore | undefined;
}

export interface DeleteOnlineStoreRequest {
  /** Name of the online store to delete. */
  name?: string | undefined;
}

export interface DeleteOnlineTableRequest {
  /** The full three-part (catalog, schema, table) name of the online table. */
  onlineTableName?: string | undefined;
}

export interface GetOnlineStoreRequest {
  /** Name of the online store to get. */
  name?: string | undefined;
}

export interface ListOnlineStoresRequest {
  /** Pagination token to go to the next page based on a previous query. */
  pageToken?: string | undefined;
  /** The maximum number of results to return. Defaults to 100 if not specified. */
  pageSize?: number | undefined;
}

export interface ListOnlineStoresResponse {
  /** List of online stores. */
  onlineStores?: OnlineStore[] | undefined;
  /** Pagination token to request the next page of results for this query. */
  nextPageToken?: string | undefined;
}

/** An OnlineStore is a logical database instance that stores and serves features online. */
export interface OnlineStore {
  /** The name of the online store. This is the unique identifier for the online store. */
  name?: string | undefined;
  /** The email of the creator of the online store. */
  creator?: string | undefined;
  /** The timestamp when the online store was created. */
  creationTime?: Temporal.Instant | undefined;
  /** The current state of the online store. */
  state?: OnlineStore_State | undefined;
  /** The capacity of the online store. Valid values are "CU_1", "CU_2", "CU_4", "CU_8". */
  capacity?: string | undefined;
  /** The number of read replicas for the online store. Defaults to 0. */
  readReplicaCount?: number | undefined;
  /** The usage policy applied to the online store to track billing. */
  usagePolicyId?: string | undefined;
}

export interface PublishSpec {
  /** The name of the target online store. */
  onlineStore?: string | undefined;
  /** The full three-part (catalog, schema, table) name of the online table. */
  onlineTableName?: string | undefined;
  /** The publish mode of the pipeline that syncs the online table with the source table. */
  publishMode?: PublishSpec_PublishMode | undefined;
  /**
   * Full Unity Catalog name of one of the features materialized in the source table, used to
   * derive the synced online table's entity and timeseries columns. Required for view sources
   * without a UC PrimaryKeyConstraint; ignored when the source already has one.
   */
  fullFeatureName?: string | undefined;
  /**
   * Custom tags to apply to the synced online-table sync pipeline created for this publish. They
   * are forwarded to the pipeline's compute as cluster tags so its cost can be attributed in the
   * billing system tables. Applied only when the sync pipeline is first created (the initial
   * publish of a new online table); republishing to an existing online table does not update them.
   */
  tags?: Record<string, string> | undefined;
  /**
   * Budget policy id used to attribute the serverless compute cost of the synced online-table sync
   * pipeline. Applied only when the sync pipeline is first created (the initial publish of a new
   * online table); republishing to an existing online table does not update it.
   */
  budgetPolicyId?: string | undefined;
}

export interface PublishTableRequest {
  /** The full three-part (catalog, schema, table) name of the source table. */
  sourceTableName?: string | undefined;
  /** The specification for publishing the online table from the source table. */
  publishSpec?: PublishSpec | undefined;
}

export interface PublishTableResponse {
  /** The full three-part (catalog, schema, table) name of the online table. */
  onlineTableName?: string | undefined;
  /** The ID of the pipeline that syncs the online table with the source table. */
  pipelineId?: string | undefined;
}

export interface UpdateOnlineStoreRequest {
  /** Online store to update. */
  onlineStore?: OnlineStore | undefined;
  /** The list of fields to update. */
  updateMask?: FieldMask<OnlineStore> | undefined;
}

export const unmarshalCreateOnlineStoreRequestSchema: z.ZodType<CreateOnlineStoreRequest> =
  z
    .object({
      online_store: z
        .lazy(() => unmarshalOnlineStoreSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onlineStore: d.online_store,
    }));

export const unmarshalDeleteOnlineStoreRequestSchema: z.ZodType<DeleteOnlineStoreRequest> =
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

export const unmarshalDeleteOnlineTableRequestSchema: z.ZodType<DeleteOnlineTableRequest> =
  z
    .object({
      online_table_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onlineTableName: d.online_table_name,
    }));

export const unmarshalGetOnlineStoreRequestSchema: z.ZodType<GetOnlineStoreRequest> =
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

export const unmarshalListOnlineStoresRequestSchema: z.ZodType<ListOnlineStoresRequest> =
  z
    .object({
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
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListOnlineStoresResponseSchema: z.ZodType<ListOnlineStoresResponse> =
  z
    .object({
      online_stores: z
        .array(z.lazy(() => unmarshalOnlineStoreSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onlineStores: d.online_stores,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalOnlineStoreSchema: z.ZodType<OnlineStore> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creation_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    capacity: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    read_replica_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    creator: d.creator,
    creationTime: d.creation_time,
    state: d.state,
    capacity: d.capacity,
    readReplicaCount: d.read_replica_count,
    usagePolicyId: d.usage_policy_id,
  }));

export const unmarshalPublishSpecSchema: z.ZodType<PublishSpec> = z
  .object({
    online_store: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    online_table_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    publish_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    full_feature_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    onlineStore: d.online_store,
    onlineTableName: d.online_table_name,
    publishMode: d.publish_mode,
    fullFeatureName: d.full_feature_name,
    tags: d.tags,
    budgetPolicyId: d.budget_policy_id,
  }));

export const unmarshalPublishTableRequestSchema: z.ZodType<PublishTableRequest> =
  z
    .object({
      source_table_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      publish_spec: z
        .lazy(() => unmarshalPublishSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sourceTableName: d.source_table_name,
      publishSpec: d.publish_spec,
    }));

export const unmarshalPublishTableResponseSchema: z.ZodType<PublishTableResponse> =
  z
    .object({
      online_table_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      pipeline_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onlineTableName: d.online_table_name,
      pipelineId: d.pipeline_id,
    }));

export const unmarshalUpdateOnlineStoreRequestSchema: z.ZodType<UpdateOnlineStoreRequest> =
  z
    .object({
      online_store: z
        .lazy(() => unmarshalOnlineStoreSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<OnlineStore>(s, onlineStoreFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onlineStore: d.online_store,
      updateMask: d.update_mask,
    }));

export const marshalCreateOnlineStoreRequestSchema: z.ZodType = z
  .object({
    onlineStore: z.lazy(() => marshalOnlineStoreSchema).optional(),
  })
  .transform(d => ({
    online_store: d.onlineStore,
  }));

export const marshalDeleteOnlineStoreRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteOnlineTableRequestSchema: z.ZodType = z
  .object({
    onlineTableName: z.string().optional(),
  })
  .transform(d => ({
    online_table_name: d.onlineTableName,
  }));

export const marshalGetOnlineStoreRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalListOnlineStoresRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListOnlineStoresResponseSchema: z.ZodType = z
  .object({
    onlineStores: z.array(z.lazy(() => marshalOnlineStoreSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    online_stores: d.onlineStores,
    next_page_token: d.nextPageToken,
  }));

export const marshalOnlineStoreSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    creator: z.string().optional(),
    creationTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    state: z.string().optional(),
    capacity: z.string().optional(),
    readReplicaCount: z.number().int().optional(),
    usagePolicyId: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    creator: d.creator,
    creation_time: d.creationTime,
    state: d.state,
    capacity: d.capacity,
    read_replica_count: d.readReplicaCount,
    usage_policy_id: d.usagePolicyId,
  }));

export const marshalPublishSpecSchema: z.ZodType = z
  .object({
    onlineStore: z.string().optional(),
    onlineTableName: z.string().optional(),
    publishMode: z.string().optional(),
    fullFeatureName: z.string().optional(),
    tags: z.record(z.string(), z.string()).optional(),
    budgetPolicyId: z.string().optional(),
  })
  .transform(d => ({
    online_store: d.onlineStore,
    online_table_name: d.onlineTableName,
    publish_mode: d.publishMode,
    full_feature_name: d.fullFeatureName,
    tags: d.tags,
    budget_policy_id: d.budgetPolicyId,
  }));

export const marshalPublishTableRequestSchema: z.ZodType = z
  .object({
    sourceTableName: z.string().optional(),
    publishSpec: z.lazy(() => marshalPublishSpecSchema).optional(),
  })
  .transform(d => ({
    source_table_name: d.sourceTableName,
    publish_spec: d.publishSpec,
  }));

export const marshalPublishTableResponseSchema: z.ZodType = z
  .object({
    onlineTableName: z.string().optional(),
    pipelineId: z.string().optional(),
  })
  .transform(d => ({
    online_table_name: d.onlineTableName,
    pipeline_id: d.pipelineId,
  }));

export const marshalUpdateOnlineStoreRequestSchema: z.ZodType = z
  .object({
    onlineStore: z.lazy(() => marshalOnlineStoreSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    online_store: d.onlineStore,
    update_mask: d.updateMask,
  }));

const onlineStoreFieldMaskSchema: FieldMaskSchema = {
  capacity: {wire: 'capacity'},
  creationTime: {wire: 'creation_time'},
  creator: {wire: 'creator'},
  name: {wire: 'name'},
  readReplicaCount: {wire: 'read_replica_count'},
  state: {wire: 'state'},
  usagePolicyId: {wire: 'usage_policy_id'},
};

export function onlineStoreFieldMask(
  ...paths: string[]
): FieldMask<OnlineStore> {
  return FieldMask.build<OnlineStore>(paths, onlineStoreFieldMaskSchema);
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

/** Converts CreateOnlineStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateOnlineStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateOnlineStoreRequest): string =>
    jsonBigint.stringify(marshalCreateOnlineStoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateOnlineStoreRequest =>
    unmarshalCreateOnlineStoreRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteOnlineStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteOnlineStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteOnlineStoreRequest): string =>
    jsonBigint.stringify(marshalDeleteOnlineStoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteOnlineStoreRequest =>
    unmarshalDeleteOnlineStoreRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteOnlineTableRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteOnlineTableRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteOnlineTableRequest): string =>
    jsonBigint.stringify(marshalDeleteOnlineTableRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteOnlineTableRequest =>
    unmarshalDeleteOnlineTableRequestSchema.parse(parseJson(json)),
};

/** Converts GetOnlineStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetOnlineStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetOnlineStoreRequest): string =>
    jsonBigint.stringify(marshalGetOnlineStoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetOnlineStoreRequest =>
    unmarshalGetOnlineStoreRequestSchema.parse(parseJson(json)),
};

/** Converts ListOnlineStoresRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListOnlineStoresRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListOnlineStoresRequest): string =>
    jsonBigint.stringify(marshalListOnlineStoresRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListOnlineStoresRequest =>
    unmarshalListOnlineStoresRequestSchema.parse(parseJson(json)),
};

/** Converts ListOnlineStoresResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListOnlineStoresResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListOnlineStoresResponse): string =>
    jsonBigint.stringify(marshalListOnlineStoresResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListOnlineStoresResponse =>
    unmarshalListOnlineStoresResponseSchema.parse(parseJson(json)),
};

/** Converts OnlineStore messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OnlineStore = {
  /** Returns the JSON of the message. */
  toJson: (message: OnlineStore): string =>
    jsonBigint.stringify(marshalOnlineStoreSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OnlineStore =>
    unmarshalOnlineStoreSchema.parse(parseJson(json)),
};

/** Converts PublishSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PublishSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: PublishSpec): string =>
    jsonBigint.stringify(marshalPublishSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PublishSpec =>
    unmarshalPublishSpecSchema.parse(parseJson(json)),
};

/** Converts PublishTableRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PublishTableRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PublishTableRequest): string =>
    jsonBigint.stringify(marshalPublishTableRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PublishTableRequest =>
    unmarshalPublishTableRequestSchema.parse(parseJson(json)),
};

/** Converts PublishTableResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PublishTableResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: PublishTableResponse): string =>
    jsonBigint.stringify(marshalPublishTableResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PublishTableResponse =>
    unmarshalPublishTableResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateOnlineStoreRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateOnlineStoreRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateOnlineStoreRequest): string =>
    jsonBigint.stringify(marshalUpdateOnlineStoreRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateOnlineStoreRequest =>
    unmarshalUpdateOnlineStoreRequestSchema.parse(parseJson(json)),
};
