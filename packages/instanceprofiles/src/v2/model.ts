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

export interface AddInstanceProfileRequest {
  /**
   * By default, <Databricks> validates that it has sufficient permissions to launch
   * instances with the instance profile. This validation uses AWS dry-run mode for
   * the RunInstances API. If validation fails with an error message that does not
   * indicate an IAM related permission issue,
   * (e.g. “Your requested instance type is not supported in your requested availability zone”),
   * you can pass this flag to skip the validation and forcibly add the instance profile.
   */
  skipValidation?: boolean | undefined;
  /** The AWS ARN of the instance profile to register with <Databricks>. This field is required. */
  instanceProfileArn?: string | undefined;
  /**
   * Boolean flag indicating whether the instance profile should only be used in credential
   * passthrough scenarios. If true, it means the instance profile contains an meta IAM role
   * which could assume a wide range of roles. Therefore it should always be used with
   * authorization.
   * This field is optional, the default value is `false`.
   */
  isMetaInstanceProfile?: boolean | undefined;
  /**
   * The AWS IAM role ARN of the role associated with the instance profile.
   * This field is required if your role name and instance profile name do
   * not match and you want to use the instance profile with
   * [Databricks SQL Serverless](/sql/admin/serverless.html).
   *
   * Otherwise, this field is optional.
   */
  iamRoleArn?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AddInstanceProfileResponse {}

export interface EditInstanceProfileRequest {
  /** The AWS ARN of the instance profile to register with <Databricks>. This field is required. */
  instanceProfileArn?: string | undefined;
  /**
   * Boolean flag indicating whether the instance profile should only be used in credential
   * passthrough scenarios. If true, it means the instance profile contains an meta IAM role
   * which could assume a wide range of roles. Therefore it should always be used with
   * authorization.
   * This field is optional, the default value is `false`.
   */
  isMetaInstanceProfile?: boolean | undefined;
  /**
   * The AWS IAM role ARN of the role associated with the instance profile.
   * This field is required if your role name and instance profile name do
   * not match and you want to use the instance profile with
   * [Databricks SQL Serverless](/sql/admin/serverless.html).
   *
   * Otherwise, this field is optional.
   */
  iamRoleArn?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface EditInstanceProfileResponse {}

export interface InstanceProfile {
  /** The AWS ARN of the instance profile to register with <Databricks>. This field is required. */
  instanceProfileArn?: string | undefined;
  /**
   * Boolean flag indicating whether the instance profile should only be used in credential
   * passthrough scenarios. If true, it means the instance profile contains an meta IAM role
   * which could assume a wide range of roles. Therefore it should always be used with
   * authorization.
   * This field is optional, the default value is `false`.
   */
  isMetaInstanceProfile?: boolean | undefined;
  /**
   * The AWS IAM role ARN of the role associated with the instance profile.
   * This field is required if your role name and instance profile name do
   * not match and you want to use the instance profile with
   * [Databricks SQL Serverless](/sql/admin/serverless.html).
   *
   * Otherwise, this field is optional.
   */
  iamRoleArn?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ListInstanceProfilesRequest {}

export interface ListInstanceProfilesResponse {
  /** A list of instance profiles that the user can access. */
  instanceProfiles?: InstanceProfile[] | undefined;
}

export interface RemoveInstanceProfileRequest {
  /** The ARN of the instance profile to remove. This field is required. */
  instanceProfileArn?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RemoveInstanceProfileResponse {}

export const unmarshalAddInstanceProfileRequestSchema: z.ZodType<AddInstanceProfileRequest> =
  z
    .object({
      skip_validation: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      instance_profile_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_meta_instance_profile: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      iam_role_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      skipValidation: d.skip_validation,
      instanceProfileArn: d.instance_profile_arn,
      isMetaInstanceProfile: d.is_meta_instance_profile,
      iamRoleArn: d.iam_role_arn,
    }));

export const unmarshalAddInstanceProfileResponseSchema: z.ZodType<AddInstanceProfileResponse> =
  z.object({});

export const unmarshalEditInstanceProfileRequestSchema: z.ZodType<EditInstanceProfileRequest> =
  z
    .object({
      instance_profile_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_meta_instance_profile: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      iam_role_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instanceProfileArn: d.instance_profile_arn,
      isMetaInstanceProfile: d.is_meta_instance_profile,
      iamRoleArn: d.iam_role_arn,
    }));

export const unmarshalEditInstanceProfileResponseSchema: z.ZodType<EditInstanceProfileResponse> =
  z.object({});

export const unmarshalInstanceProfileSchema: z.ZodType<InstanceProfile> = z
  .object({
    instance_profile_arn: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    is_meta_instance_profile: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    iam_role_arn: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    instanceProfileArn: d.instance_profile_arn,
    isMetaInstanceProfile: d.is_meta_instance_profile,
    iamRoleArn: d.iam_role_arn,
  }));

export const unmarshalListInstanceProfilesRequestSchema: z.ZodType<ListInstanceProfilesRequest> =
  z.object({});

export const unmarshalListInstanceProfilesResponseSchema: z.ZodType<ListInstanceProfilesResponse> =
  z
    .object({
      instance_profiles: z
        .array(z.lazy(() => unmarshalInstanceProfileSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instanceProfiles: d.instance_profiles,
    }));

export const unmarshalRemoveInstanceProfileRequestSchema: z.ZodType<RemoveInstanceProfileRequest> =
  z
    .object({
      instance_profile_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instanceProfileArn: d.instance_profile_arn,
    }));

export const unmarshalRemoveInstanceProfileResponseSchema: z.ZodType<RemoveInstanceProfileResponse> =
  z.object({});

export const marshalAddInstanceProfileRequestSchema: z.ZodType = z
  .object({
    skipValidation: z.boolean().optional(),
    instanceProfileArn: z.string().optional(),
    isMetaInstanceProfile: z.boolean().optional(),
    iamRoleArn: z.string().optional(),
  })
  .transform(d => ({
    skip_validation: d.skipValidation,
    instance_profile_arn: d.instanceProfileArn,
    is_meta_instance_profile: d.isMetaInstanceProfile,
    iam_role_arn: d.iamRoleArn,
  }));

export const marshalAddInstanceProfileResponseSchema: z.ZodType = z.object({});

export const marshalEditInstanceProfileRequestSchema: z.ZodType = z
  .object({
    instanceProfileArn: z.string().optional(),
    isMetaInstanceProfile: z.boolean().optional(),
    iamRoleArn: z.string().optional(),
  })
  .transform(d => ({
    instance_profile_arn: d.instanceProfileArn,
    is_meta_instance_profile: d.isMetaInstanceProfile,
    iam_role_arn: d.iamRoleArn,
  }));

export const marshalEditInstanceProfileResponseSchema: z.ZodType = z.object({});

export const marshalInstanceProfileSchema: z.ZodType = z
  .object({
    instanceProfileArn: z.string().optional(),
    isMetaInstanceProfile: z.boolean().optional(),
    iamRoleArn: z.string().optional(),
  })
  .transform(d => ({
    instance_profile_arn: d.instanceProfileArn,
    is_meta_instance_profile: d.isMetaInstanceProfile,
    iam_role_arn: d.iamRoleArn,
  }));

export const marshalListInstanceProfilesRequestSchema: z.ZodType = z.object({});

export const marshalListInstanceProfilesResponseSchema: z.ZodType = z
  .object({
    instanceProfiles: z
      .array(z.lazy(() => marshalInstanceProfileSchema))
      .optional(),
  })
  .transform(d => ({
    instance_profiles: d.instanceProfiles,
  }));

export const marshalRemoveInstanceProfileRequestSchema: z.ZodType = z
  .object({
    instanceProfileArn: z.string().optional(),
  })
  .transform(d => ({
    instance_profile_arn: d.instanceProfileArn,
  }));

export const marshalRemoveInstanceProfileResponseSchema: z.ZodType = z.object(
  {}
);

/** Converts AddInstanceProfileRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AddInstanceProfileRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AddInstanceProfileRequest): string =>
    jsonBigint.stringify(marshalAddInstanceProfileRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AddInstanceProfileRequest =>
    unmarshalAddInstanceProfileRequestSchema.parse(parseJson(json)),
};

/** Converts AddInstanceProfileResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AddInstanceProfileResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AddInstanceProfileResponse): string =>
    jsonBigint.stringify(
      marshalAddInstanceProfileResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AddInstanceProfileResponse =>
    unmarshalAddInstanceProfileResponseSchema.parse(parseJson(json)),
};

/** Converts EditInstanceProfileRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EditInstanceProfileRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: EditInstanceProfileRequest): string =>
    jsonBigint.stringify(
      marshalEditInstanceProfileRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EditInstanceProfileRequest =>
    unmarshalEditInstanceProfileRequestSchema.parse(parseJson(json)),
};

/** Converts EditInstanceProfileResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EditInstanceProfileResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: EditInstanceProfileResponse): string =>
    jsonBigint.stringify(
      marshalEditInstanceProfileResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EditInstanceProfileResponse =>
    unmarshalEditInstanceProfileResponseSchema.parse(parseJson(json)),
};

/** Converts InstanceProfile messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InstanceProfile = {
  /** Returns the JSON of the message. */
  toJson: (message: InstanceProfile): string =>
    jsonBigint.stringify(marshalInstanceProfileSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InstanceProfile =>
    unmarshalInstanceProfileSchema.parse(parseJson(json)),
};

/** Converts ListInstanceProfilesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListInstanceProfilesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListInstanceProfilesRequest): string =>
    jsonBigint.stringify(
      marshalListInstanceProfilesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListInstanceProfilesRequest =>
    unmarshalListInstanceProfilesRequestSchema.parse(parseJson(json)),
};

/** Converts ListInstanceProfilesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListInstanceProfilesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListInstanceProfilesResponse): string =>
    jsonBigint.stringify(
      marshalListInstanceProfilesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListInstanceProfilesResponse =>
    unmarshalListInstanceProfilesResponseSchema.parse(parseJson(json)),
};

/** Converts RemoveInstanceProfileRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RemoveInstanceProfileRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RemoveInstanceProfileRequest): string =>
    jsonBigint.stringify(
      marshalRemoveInstanceProfileRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RemoveInstanceProfileRequest =>
    unmarshalRemoveInstanceProfileRequestSchema.parse(parseJson(json)),
};

/** Converts RemoveInstanceProfileResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RemoveInstanceProfileResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RemoveInstanceProfileResponse): string =>
    jsonBigint.stringify(
      marshalRemoveInstanceProfileResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RemoveInstanceProfileResponse =>
    unmarshalRemoveInstanceProfileResponseSchema.parse(parseJson(json)),
};
