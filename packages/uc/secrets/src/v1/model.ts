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

/** Request message for CreateSecret. */
export interface CreateSecretRequest {
  /**
   * The secret object to create. The **name**, **catalog_name**, **schema_name**, and **value**
   * fields are required.
   */
  secret?: Secret | undefined;
}

/** Request message for DeleteSecret. */
export interface DeleteSecretRequest {
  /**
   * The three-level (fully qualified) name of the secret
   * (for example, **catalog_name.schema_name.secret_name**).
   */
  fullName?: string | undefined;
}

/** Request message for GetSecret. */
export interface GetSecretRequest {
  /**
   * The three-level (fully qualified) name of the secret
   * (for example, **catalog_name.schema_name.secret_name**).
   */
  fullName?: string | undefined;
  /**
   * Whether to include the secret value in the response. Defaults to false. Requires the
   * **READ_SECRET** privilege.
   */
  includeValue?: boolean | undefined;
}

/** Request message for ListSecrets. */
export interface ListSecretsRequest {
  /**
   * The name of the catalog under which to list secrets. Both **catalog_name** and
   * **schema_name** must be specified together.
   */
  catalogName?: string | undefined;
  /**
   * The name of the schema under which to list secrets. Both **catalog_name** and
   * **schema_name** must be specified together.
   */
  schemaName?: string | undefined;
  /**
   * Opaque pagination token for the next page of results. Set it to the **next_page_token** value
   * from the previous response.
   */
  pageToken?: string | undefined;
  /**
   * Maximum number of secrets to return.
   *
   * - If not specified, at most 1000 secrets are returned.
   * - If set to a value greater than 0, the page length is the minimum of this value and 1000.
   * - If set to 0, the page length is set to 1000.
   * - If set to a value less than 0, an invalid parameter error is returned.
   */
  pageSize?: number | undefined;
}

/** Response message for ListSecrets. */
export interface ListSecretsResponse {
  /** An array of secret objects. */
  secrets?: Secret[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * **page_token** should be set to this value for the next request.
   */
  nextPageToken?: string | undefined;
}

/**
 * A secret stored in Unity Catalog. Secrets are three-level namespace objects
 * (catalog.schema.secret) that securely store sensitive credential data such as
 * passwords, tokens, and keys.
 */
export interface Secret {
  /** The name of the secret, relative to its parent schema. */
  name?: string | undefined;
  /**
   * The owner of the secret. It cannot be set when creating a secret and defaults to the creating
   * principal. Set it in UpdateSecret to transfer ownership of the secret to another principal.
   */
  owner?: string | undefined;
  /**
   * The effective owner of the secret, which may differ from the directly-set **owner** due to
   * inheritance.
   */
  effectiveOwner?: string | undefined;
  /** Unique identifier of the metastore hosting the secret. */
  metastoreId?: string | undefined;
  /** The time at which this secret was created. */
  createTime?: Temporal.Instant | undefined;
  /** The principal that created the secret. */
  createdBy?: string | undefined;
  /** The time at which this secret was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /** The principal that last updated the secret. */
  updatedBy?: string | undefined;
  /** User-provided free-form text description of the secret. */
  comment?: string | undefined;
  /** The three-level (fully qualified) name of the secret, in the form of **catalog_name.schema_name.secret_name**. */
  fullName?: string | undefined;
  /** The name of the catalog where the schema and the secret reside. */
  catalogName?: string | undefined;
  /** The name of the schema where the secret resides. */
  schemaName?: string | undefined;
  /**
   * The secret value to store, such as a password, token, or key. It is never returned in
   * responses. To read it, call GetSecret with **include_value** set to true and use the
   * **effective_value** field. The maximum size is 60 KiB before encryption.
   */
  value?: string | undefined;
  /**
   * The secret value. Only populated in responses when you have the **READ_SECRET**
   * privilege and **include_value** is set to true in the request. The maximum size is 60 KiB.
   */
  effectiveValue?: string | undefined;
  /**
   * User-provided expiration time of the secret. This field indicates when the secret should no
   * longer be used and may be displayed as a warning in the UI. It is purely informational and
   * does not trigger any automatic actions or affect the secret's lifecycle.
   */
  expireTime?: Temporal.Instant | undefined;
}

/** Request message for UpdateSecret. */
export interface UpdateSecretRequest {
  /**
   * The three-level (fully qualified) name of the secret
   * (for example, **catalog_name.schema_name.secret_name**).
   */
  fullName?: string | undefined;
  /**
   * The secret object containing the fields to update. Only fields specified in **update_mask**
   * will be updated.
   */
  secret?: Secret | undefined;
  /**
   * The field mask specifying which fields of the secret to update.
   * - If **update_mask** is **"*"**, all fields specified in **secret** are updated.
   * - To update individual fields, list them in **update_mask** and supply their values in
   * **secret**.
   * Supported fields: **value**, **comment**, **owner**, **expire_time**. To change the secret
   * name, delete and recreate the secret.
   */
  updateMask?: FieldMask<Secret> | undefined;
}

export const unmarshalCreateSecretRequestSchema: z.ZodType<CreateSecretRequest> =
  z
    .object({
      secret: z
        .lazy(() => unmarshalSecretSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      secret: d.secret,
    }));

export const unmarshalDeleteSecretRequestSchema: z.ZodType<DeleteSecretRequest> =
  z
    .object({
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullName: d.full_name,
    }));

export const unmarshalGetSecretRequestSchema: z.ZodType<GetSecretRequest> = z
  .object({
    full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    include_value: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fullName: d.full_name,
    includeValue: d.include_value,
  }));

export const unmarshalListSecretsRequestSchema: z.ZodType<ListSecretsRequest> =
  z
    .object({
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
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
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListSecretsResponseSchema: z.ZodType<ListSecretsResponse> =
  z
    .object({
      secrets: z
        .array(z.lazy(() => unmarshalSecretSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      secrets: d.secrets,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalSecretSchema: z.ZodType<Secret> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_owner: z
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
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    expire_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    owner: d.owner,
    effectiveOwner: d.effective_owner,
    metastoreId: d.metastore_id,
    createTime: d.create_time,
    createdBy: d.created_by,
    updateTime: d.update_time,
    updatedBy: d.updated_by,
    comment: d.comment,
    fullName: d.full_name,
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    value: d.value,
    effectiveValue: d.effective_value,
    expireTime: d.expire_time,
  }));

export const unmarshalUpdateSecretRequestSchema: z.ZodType<UpdateSecretRequest> =
  z
    .object({
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secret: z
        .lazy(() => unmarshalSecretSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Secret>(s, secretFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullName: d.full_name,
      secret: d.secret,
      updateMask: d.update_mask,
    }));

export const marshalCreateSecretRequestSchema: z.ZodType = z
  .object({
    secret: z.lazy(() => marshalSecretSchema).optional(),
  })
  .transform(d => ({
    secret: d.secret,
  }));

export const marshalDeleteSecretRequestSchema: z.ZodType = z
  .object({
    fullName: z.string().optional(),
  })
  .transform(d => ({
    full_name: d.fullName,
  }));

export const marshalGetSecretRequestSchema: z.ZodType = z
  .object({
    fullName: z.string().optional(),
    includeValue: z.boolean().optional(),
  })
  .transform(d => ({
    full_name: d.fullName,
    include_value: d.includeValue,
  }));

export const marshalListSecretsRequestSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListSecretsResponseSchema: z.ZodType = z
  .object({
    secrets: z.array(z.lazy(() => marshalSecretSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    secrets: d.secrets,
    next_page_token: d.nextPageToken,
  }));

export const marshalSecretSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    owner: z.string().optional(),
    effectiveOwner: z.string().optional(),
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
    comment: z.string().optional(),
    fullName: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    value: z.string().optional(),
    effectiveValue: z.string().optional(),
    expireTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    owner: d.owner,
    effective_owner: d.effectiveOwner,
    metastore_id: d.metastoreId,
    create_time: d.createTime,
    created_by: d.createdBy,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
    comment: d.comment,
    full_name: d.fullName,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    value: d.value,
    effective_value: d.effectiveValue,
    expire_time: d.expireTime,
  }));

export const marshalUpdateSecretRequestSchema: z.ZodType = z
  .object({
    fullName: z.string().optional(),
    secret: z.lazy(() => marshalSecretSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    full_name: d.fullName,
    secret: d.secret,
    update_mask: d.updateMask,
  }));

const secretFieldMaskSchema: FieldMaskSchema = {
  catalogName: {wire: 'catalog_name'},
  comment: {wire: 'comment'},
  createTime: {wire: 'create_time'},
  createdBy: {wire: 'created_by'},
  effectiveOwner: {wire: 'effective_owner'},
  effectiveValue: {wire: 'effective_value'},
  expireTime: {wire: 'expire_time'},
  fullName: {wire: 'full_name'},
  metastoreId: {wire: 'metastore_id'},
  name: {wire: 'name'},
  owner: {wire: 'owner'},
  schemaName: {wire: 'schema_name'},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by'},
  value: {wire: 'value'},
};

export function secretFieldMask(...paths: string[]): FieldMask<Secret> {
  return FieldMask.build<Secret>(paths, secretFieldMaskSchema);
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

/** Converts CreateSecretRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateSecretRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateSecretRequest): string =>
    jsonBigint.stringify(marshalCreateSecretRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateSecretRequest =>
    unmarshalCreateSecretRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSecretRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSecretRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSecretRequest): string =>
    jsonBigint.stringify(marshalDeleteSecretRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSecretRequest =>
    unmarshalDeleteSecretRequestSchema.parse(parseJson(json)),
};

/** Converts GetSecretRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSecretRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSecretRequest): string =>
    jsonBigint.stringify(marshalGetSecretRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSecretRequest =>
    unmarshalGetSecretRequestSchema.parse(parseJson(json)),
};

/** Converts ListSecretsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSecretsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSecretsRequest): string =>
    jsonBigint.stringify(marshalListSecretsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSecretsRequest =>
    unmarshalListSecretsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSecretsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSecretsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSecretsResponse): string =>
    jsonBigint.stringify(marshalListSecretsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSecretsResponse =>
    unmarshalListSecretsResponseSchema.parse(parseJson(json)),
};

/** Converts Secret messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Secret = {
  /** Returns the JSON of the message. */
  toJson: (message: Secret): string =>
    jsonBigint.stringify(marshalSecretSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Secret =>
    unmarshalSecretSchema.parse(parseJson(json)),
};

/** Converts UpdateSecretRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSecretRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSecretRequest): string =>
    jsonBigint.stringify(marshalUpdateSecretRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSecretRequest =>
    unmarshalUpdateSecretRequestSchema.parse(parseJson(json)),
};
