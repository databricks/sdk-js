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

export interface CreateTagPolicyRequest {
  tagPolicy?: TagPolicy | undefined;
}

export interface DeleteTagPolicyRequest {
  /** The key of the governed tag whose policy to delete. */
  tagKey?: string | undefined;
}

export interface GetTagPolicyRequest {
  /** The key of the governed tag whose policy to get. */
  tagKey?: string | undefined;
}

export interface ListTagPoliciesRequest {
  /**
   * The maximum number of results to return in this request. Fewer results may be returned than requested. If
   * unspecified or set to 0, this defaults to 1000. The maximum value is 1000; values above 1000 will be coerced down
   * to 1000.
   */
  pageSize?: number | undefined;
  /** An optional page token received from a previous list tag policies call. */
  pageToken?: string | undefined;
}

export interface ListTagPoliciesResponse {
  tagPolicies?: TagPolicy[] | undefined;
  nextPageToken?: string | undefined;
}

/**
 * A tag policy makes a tag key governed and defines the values that can be assigned to it. Governed
 * tags are enforced across all workspaces in the account, and only users with the ASSIGN permission on
 * the governed tag can assign it. See https://docs.databricks.com/aws/en/admin/governed-tags/.
 */
export interface TagPolicy {
  /** The tag key that this policy governs. Tag keys are case-sensitive. */
  tagKey?: string | undefined;
  /** The unique identifier of the tag policy, generated when the policy is created. */
  id?: string | undefined;
  /** A description of the governed tag, such as its purpose or the meaning of its values. */
  description?: string | undefined;
  /**
   * The allowed values of the governed tag. Only these values can be assigned to the tag key, and each
   * value must be unique. A policy without values defines a key-only governed tag.
   */
  values?: Value[] | undefined;
  /** Timestamp when the tag policy was created */
  createTime?: Temporal.Instant | undefined;
  /** Timestamp when the tag policy was last updated */
  updateTime?: Temporal.Instant | undefined;
}

export interface UpdateTagPolicyRequest {
  tagPolicy?: TagPolicy | undefined;
  /**
   * The comma-separated list of tag policy fields to update. When the mask includes `values`, the
   * values in the request replace all existing allowed values.
   */
  updateMask?: FieldMask<TagPolicy> | undefined;
}

/** An allowed value of a governed tag. */
export interface Value {
  /** The value that can be assigned to the tag key. Values are case-sensitive. */
  name?: string | undefined;
}

export const unmarshalCreateTagPolicyRequestSchema: z.ZodType<CreateTagPolicyRequest> =
  z
    .object({
      tag_policy: z
        .lazy(() => unmarshalTagPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagPolicy: d.tag_policy,
    }));

export const unmarshalDeleteTagPolicyRequestSchema: z.ZodType<DeleteTagPolicyRequest> =
  z
    .object({
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagKey: d.tag_key,
    }));

export const unmarshalGetTagPolicyRequestSchema: z.ZodType<GetTagPolicyRequest> =
  z
    .object({
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagKey: d.tag_key,
    }));

export const unmarshalListTagPoliciesRequestSchema: z.ZodType<ListTagPoliciesRequest> =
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

export const unmarshalListTagPoliciesResponseSchema: z.ZodType<ListTagPoliciesResponse> =
  z
    .object({
      tag_policies: z
        .array(z.lazy(() => unmarshalTagPolicySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagPolicies: d.tag_policies,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalTagPolicySchema: z.ZodType<TagPolicy> = z
  .object({
    tag_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    values: z
      .array(z.lazy(() => unmarshalValueSchema))
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tagKey: d.tag_key,
    id: d.id,
    description: d.description,
    values: d.values,
    createTime: d.create_time,
    updateTime: d.update_time,
  }));

export const unmarshalUpdateTagPolicyRequestSchema: z.ZodType<UpdateTagPolicyRequest> =
  z
    .object({
      tag_policy: z
        .lazy(() => unmarshalTagPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<TagPolicy>(s, tagPolicyFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagPolicy: d.tag_policy,
      updateMask: d.update_mask,
    }));

export const unmarshalValueSchema: z.ZodType<Value> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalCreateTagPolicyRequestSchema: z.ZodType = z
  .object({
    tagPolicy: z.lazy(() => marshalTagPolicySchema).optional(),
  })
  .transform(d => ({
    tag_policy: d.tagPolicy,
  }));

export const marshalDeleteTagPolicyRequestSchema: z.ZodType = z
  .object({
    tagKey: z.string().optional(),
  })
  .transform(d => ({
    tag_key: d.tagKey,
  }));

export const marshalGetTagPolicyRequestSchema: z.ZodType = z
  .object({
    tagKey: z.string().optional(),
  })
  .transform(d => ({
    tag_key: d.tagKey,
  }));

export const marshalListTagPoliciesRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListTagPoliciesResponseSchema: z.ZodType = z
  .object({
    tagPolicies: z.array(z.lazy(() => marshalTagPolicySchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    tag_policies: d.tagPolicies,
    next_page_token: d.nextPageToken,
  }));

export const marshalTagPolicySchema: z.ZodType = z
  .object({
    tagKey: z.string().optional(),
    id: z.string().optional(),
    description: z.string().optional(),
    values: z.array(z.lazy(() => marshalValueSchema)).optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    tag_key: d.tagKey,
    id: d.id,
    description: d.description,
    values: d.values,
    create_time: d.createTime,
    update_time: d.updateTime,
  }));

export const marshalUpdateTagPolicyRequestSchema: z.ZodType = z
  .object({
    tagPolicy: z.lazy(() => marshalTagPolicySchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    tag_policy: d.tagPolicy,
    update_mask: d.updateMask,
  }));

export const marshalValueSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

const tagPolicyFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  description: {wire: 'description'},
  id: {wire: 'id'},
  tagKey: {wire: 'tag_key'},
  updateTime: {wire: 'update_time'},
  values: {wire: 'values'},
};

export function tagPolicyFieldMask(...paths: string[]): FieldMask<TagPolicy> {
  return FieldMask.build<TagPolicy>(paths, tagPolicyFieldMaskSchema);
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

/** Converts CreateTagPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateTagPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateTagPolicyRequest): string =>
    jsonBigint.stringify(marshalCreateTagPolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateTagPolicyRequest =>
    unmarshalCreateTagPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteTagPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteTagPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteTagPolicyRequest): string =>
    jsonBigint.stringify(marshalDeleteTagPolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteTagPolicyRequest =>
    unmarshalDeleteTagPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts GetTagPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetTagPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetTagPolicyRequest): string =>
    jsonBigint.stringify(marshalGetTagPolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetTagPolicyRequest =>
    unmarshalGetTagPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts ListTagPoliciesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListTagPoliciesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListTagPoliciesRequest): string =>
    jsonBigint.stringify(marshalListTagPoliciesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListTagPoliciesRequest =>
    unmarshalListTagPoliciesRequestSchema.parse(parseJson(json)),
};

/** Converts ListTagPoliciesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListTagPoliciesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListTagPoliciesResponse): string =>
    jsonBigint.stringify(marshalListTagPoliciesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListTagPoliciesResponse =>
    unmarshalListTagPoliciesResponseSchema.parse(parseJson(json)),
};

/** Converts TagPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TagPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: TagPolicy): string =>
    jsonBigint.stringify(marshalTagPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TagPolicy =>
    unmarshalTagPolicySchema.parse(parseJson(json)),
};

/** Converts UpdateTagPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateTagPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateTagPolicyRequest): string =>
    jsonBigint.stringify(marshalUpdateTagPolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateTagPolicyRequest =>
    unmarshalUpdateTagPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts Value messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Value = {
  /** Returns the JSON of the message. */
  toJson: (message: Value): string =>
    jsonBigint.stringify(marshalValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Value =>
    unmarshalValueSchema.parse(parseJson(json)),
};
