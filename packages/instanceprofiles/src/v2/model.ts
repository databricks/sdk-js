// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import JSONBig from 'json-bigint';
import {z} from 'zod';

// JSON codec that preserves int64 precision, as in utils.ts.
const jsonBigint = JSONBig({useNativeBigInt: true});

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

/** Converts AddInstanceProfileRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AddInstanceProfileRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AddInstanceProfileRequest): string =>
    jsonBigint.stringify(marshalAddInstanceProfileRequestSchema.parse(message)),
};

/** Converts AddInstanceProfileResponse messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AddInstanceProfileResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AddInstanceProfileResponse): string =>
    jsonBigint.stringify(
      marshalAddInstanceProfileResponseSchema.parse(message)
    ),
};

/** Converts EditInstanceProfileRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EditInstanceProfileRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: EditInstanceProfileRequest): string =>
    jsonBigint.stringify(
      marshalEditInstanceProfileRequestSchema.parse(message)
    ),
};

/** Converts EditInstanceProfileResponse messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EditInstanceProfileResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: EditInstanceProfileResponse): string =>
    jsonBigint.stringify(
      marshalEditInstanceProfileResponseSchema.parse(message)
    ),
};

/** Converts InstanceProfile messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InstanceProfile = {
  /** Returns the JSON of the message. */
  toJson: (message: InstanceProfile): string =>
    jsonBigint.stringify(marshalInstanceProfileSchema.parse(message)),
};

/** Converts ListInstanceProfilesRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListInstanceProfilesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListInstanceProfilesRequest): string =>
    jsonBigint.stringify(
      marshalListInstanceProfilesRequestSchema.parse(message)
    ),
};

/** Converts ListInstanceProfilesResponse messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListInstanceProfilesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListInstanceProfilesResponse): string =>
    jsonBigint.stringify(
      marshalListInstanceProfilesResponseSchema.parse(message)
    ),
};

/** Converts RemoveInstanceProfileRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RemoveInstanceProfileRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RemoveInstanceProfileRequest): string =>
    jsonBigint.stringify(
      marshalRemoveInstanceProfileRequestSchema.parse(message)
    ),
};

/** Converts RemoveInstanceProfileResponse messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RemoveInstanceProfileResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RemoveInstanceProfileResponse): string =>
    jsonBigint.stringify(
      marshalRemoveInstanceProfileResponseSchema.parse(message)
    ),
};
