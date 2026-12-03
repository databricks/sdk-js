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

export interface CreateStorageConfigurationRequest {
  accountId?: string | undefined;
  /** The human-readable name of the storage configuration. */
  storageConfigurationName?: string | undefined;
  /** Root S3 bucket information. */
  rootBucketInfo?: RootBucketInfo | undefined;
  /**
   * Optional IAM role that is used to access the workspace catalog which is created during workspace creation
   * for UC by Default. If a storage configuration with this field populated is used to create a workspace,
   * then a workspace catalog is created together with the workspace. The workspace catalog shares the root
   * bucket with internal workspace storage (including DBFS root) but uses a dedicated bucket path prefix.
   */
  roleArn?: string | undefined;
}

export interface DeleteStorageConfigurationRequest {
  storageConfigurationId?: string | undefined;
  accountId?: string | undefined;
}

export interface GetStorageConfigurationRequest {
  storageConfigurationId?: string | undefined;
  accountId?: string | undefined;
}

export interface ListStorageConfigurationRequest {
  accountId?: string | undefined;
}

export interface ListStorageConfigurationResponse {
  storageConfigurations?: StorageConfiguration[] | undefined;
}

export interface RootBucketInfo {
  /** Name of the S3 bucket */
  bucketName?: string | undefined;
}

export interface StorageConfiguration {
  /** <Databricks> storage configuration ID. */
  storageConfigurationId?: string | undefined;
  /** The <Databricks> account ID associated with this storage configuration. */
  accountId?: string | undefined;
  /** The root bucket information for the storage configuration. */
  rootBucketInfo?: RootBucketInfo | undefined;
  /** The human-readable name of the storage configuration. */
  storageConfigurationName?: string | undefined;
  /** Time in epoch milliseconds when the storage configuration was created. */
  creationTime?: bigint | undefined;
  /**
   * Optional IAM role that is used to access the workspace catalog which is created during workspace creation
   * for UC by Default. If a storage configuration with this field populated is used to create a workspace,
   * then a workspace catalog is created together with the workspace. The workspace catalog shares the root
   * bucket with internal workspace storage (including DBFS root) but uses a dedicated bucket path prefix.
   */
  roleArn?: string | undefined;
}

export const unmarshalCreateStorageConfigurationRequestSchema: z.ZodType<CreateStorageConfigurationRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_configuration_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      root_bucket_info: z
        .lazy(() => unmarshalRootBucketInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      role_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      storageConfigurationName: d.storage_configuration_name,
      rootBucketInfo: d.root_bucket_info,
      roleArn: d.role_arn,
    }));

export const unmarshalDeleteStorageConfigurationRequestSchema: z.ZodType<DeleteStorageConfigurationRequest> =
  z
    .object({
      storage_configuration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      storageConfigurationId: d.storage_configuration_id,
      accountId: d.account_id,
    }));

export const unmarshalGetStorageConfigurationRequestSchema: z.ZodType<GetStorageConfigurationRequest> =
  z
    .object({
      storage_configuration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      storageConfigurationId: d.storage_configuration_id,
      accountId: d.account_id,
    }));

export const unmarshalListStorageConfigurationRequestSchema: z.ZodType<ListStorageConfigurationRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
    }));

export const unmarshalListStorageConfigurationResponseSchema: z.ZodType<ListStorageConfigurationResponse> =
  z
    .object({
      storage_configurations: z
        .array(z.lazy(() => unmarshalStorageConfigurationSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      storageConfigurations: d.storage_configurations,
    }));

export const unmarshalRootBucketInfoSchema: z.ZodType<RootBucketInfo> = z
  .object({
    bucket_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    bucketName: d.bucket_name,
  }));

export const unmarshalStorageConfigurationSchema: z.ZodType<StorageConfiguration> =
  z
    .object({
      storage_configuration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      root_bucket_info: z
        .lazy(() => unmarshalRootBucketInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      storage_configuration_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      creation_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      role_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      storageConfigurationId: d.storage_configuration_id,
      accountId: d.account_id,
      rootBucketInfo: d.root_bucket_info,
      storageConfigurationName: d.storage_configuration_name,
      creationTime: d.creation_time,
      roleArn: d.role_arn,
    }));

export const marshalCreateStorageConfigurationRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    storageConfigurationName: z.string().optional(),
    rootBucketInfo: z.lazy(() => marshalRootBucketInfoSchema).optional(),
    roleArn: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    storage_configuration_name: d.storageConfigurationName,
    root_bucket_info: d.rootBucketInfo,
    role_arn: d.roleArn,
  }));

export const marshalDeleteStorageConfigurationRequestSchema: z.ZodType = z
  .object({
    storageConfigurationId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    storage_configuration_id: d.storageConfigurationId,
    account_id: d.accountId,
  }));

export const marshalGetStorageConfigurationRequestSchema: z.ZodType = z
  .object({
    storageConfigurationId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    storage_configuration_id: d.storageConfigurationId,
    account_id: d.accountId,
  }));

export const marshalListStorageConfigurationRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
  }));

export const marshalListStorageConfigurationResponseSchema: z.ZodType = z
  .object({
    storageConfigurations: z
      .array(z.lazy(() => marshalStorageConfigurationSchema))
      .optional(),
  })
  .transform(d => ({
    storage_configurations: d.storageConfigurations,
  }));

export const marshalRootBucketInfoSchema: z.ZodType = z
  .object({
    bucketName: z.string().optional(),
  })
  .transform(d => ({
    bucket_name: d.bucketName,
  }));

export const marshalStorageConfigurationSchema: z.ZodType = z
  .object({
    storageConfigurationId: z.string().optional(),
    accountId: z.string().optional(),
    rootBucketInfo: z.lazy(() => marshalRootBucketInfoSchema).optional(),
    storageConfigurationName: z.string().optional(),
    creationTime: z.bigint().optional(),
    roleArn: z.string().optional(),
  })
  .transform(d => ({
    storage_configuration_id: d.storageConfigurationId,
    account_id: d.accountId,
    root_bucket_info: d.rootBucketInfo,
    storage_configuration_name: d.storageConfigurationName,
    creation_time: d.creationTime,
    role_arn: d.roleArn,
  }));

/** Converts CreateStorageConfigurationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateStorageConfigurationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateStorageConfigurationRequest): string =>
    jsonBigint.stringify(
      marshalCreateStorageConfigurationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateStorageConfigurationRequest =>
    unmarshalCreateStorageConfigurationRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteStorageConfigurationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteStorageConfigurationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteStorageConfigurationRequest): string =>
    jsonBigint.stringify(
      marshalDeleteStorageConfigurationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteStorageConfigurationRequest =>
    unmarshalDeleteStorageConfigurationRequestSchema.parse(parseJson(json)),
};

/** Converts GetStorageConfigurationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetStorageConfigurationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetStorageConfigurationRequest): string =>
    jsonBigint.stringify(
      marshalGetStorageConfigurationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetStorageConfigurationRequest =>
    unmarshalGetStorageConfigurationRequestSchema.parse(parseJson(json)),
};

/** Converts ListStorageConfigurationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListStorageConfigurationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListStorageConfigurationRequest): string =>
    jsonBigint.stringify(
      marshalListStorageConfigurationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListStorageConfigurationRequest =>
    unmarshalListStorageConfigurationRequestSchema.parse(parseJson(json)),
};

/** Converts ListStorageConfigurationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListStorageConfigurationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListStorageConfigurationResponse): string =>
    jsonBigint.stringify(
      marshalListStorageConfigurationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListStorageConfigurationResponse =>
    unmarshalListStorageConfigurationResponseSchema.parse(parseJson(json)),
};

/** Converts RootBucketInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RootBucketInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: RootBucketInfo): string =>
    jsonBigint.stringify(marshalRootBucketInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RootBucketInfo =>
    unmarshalRootBucketInfoSchema.parse(parseJson(json)),
};

/** Converts StorageConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StorageConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: StorageConfiguration): string =>
    jsonBigint.stringify(marshalStorageConfigurationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StorageConfiguration =>
    unmarshalStorageConfigurationSchema.parse(parseJson(json)),
};
