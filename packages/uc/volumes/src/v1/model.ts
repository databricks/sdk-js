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

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SseEncryptionAlgorithm = {
  SSE_ENCRYPTION_ALGORITHM_UNSPECIFIED: 'SSE_ENCRYPTION_ALGORITHM_UNSPECIFIED',
  AWS_SSE_S3: 'AWS_SSE_S3',
  AWS_SSE_KMS: 'AWS_SSE_KMS',
} as const;
export type SseEncryptionAlgorithm =
  | (typeof SseEncryptionAlgorithm)[keyof typeof SseEncryptionAlgorithm]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const VolumeType = {
  MANAGED: 'MANAGED',
  EXTERNAL: 'EXTERNAL',
} as const;
export type VolumeType =
  | (typeof VolumeType)[keyof typeof VolumeType]
  | (string & {});

export interface CreateVolumeRequest {
  /** The name of the volume */
  name?: string | undefined;
  /** The name of the catalog where the schema and the volume are */
  catalogName?: string | undefined;
  /** The name of the schema where the volume is */
  schemaName?: string | undefined;
  /**
   * The type of the volume. An external volume is located in the specified external location.
   * A managed volume is located in the default location which is specified by the parent schema, or the parent catalog, or the Metastore.
   * [Learn more](https://docs.databricks.com/aws/en/volumes/managed-vs-external)
   */
  volumeType?: VolumeType | undefined;
  /**
   * The cloud storage URL where the files of the volume are stored.
   * For an external volume, it must be set on creation to a path within an existing external location.
   * For a managed volume, it must be omitted on creation; the volume is placed under the managed storage
   * location of the parent schema, catalog, or metastore, and the assigned path is returned in this field.
   */
  storageLocation?: string | undefined;
  /**
   * The user or group that owns the volume. The user who creates a volume becomes its owner;
   * the owner can be changed afterwards with an update.
   */
  owner?: string | undefined;
  /** The comment attached to the volume */
  comment?: string | undefined;
  /** The three-level (fully qualified) name of the volume, in the form catalog_name.schema_name.name. */
  fullName?: string | undefined;
  /** The unique identifier of the volume */
  volumeId?: string | undefined;
  /** The unique identifier of the metastore */
  metastoreId?: string | undefined;
  /** Time at which the volume was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** The identifier of the user who created the volume */
  createdBy?: string | undefined;
  /** Time at which the volume was last updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** The identifier of the user who updated the volume last time */
  updatedBy?: string | undefined;
  /** The AWS access point to use when accessing S3 for the storage location of this volume. */
  accessPoint?: string | undefined;
  encryptionDetails?: EncryptionDetails | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
}

export interface DeleteVolumeRequest {
  /** The three-level (fully qualified) name of the volume */
  fullNameArg?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteVolumeResponse {}

/** Encryption options that apply to clients connecting to cloud storage. */
export interface EncryptionDetails {
  encryptionDetailsType?:
    | {
        $case: 'sseEncryptionDetails';
        /** Server-Side Encryption properties for clients communicating with AWS s3. */
        sseEncryptionDetails: SseEncryptionDetails;
      }
    | undefined;
}

export interface GetVolumeRequest {
  /** The fully qualified name of the volume. */
  fullNameArg?: string | undefined;
  /** Whether to include volumes for which the principal can only access selective metadata through the BROWSE privilege. */
  includeBrowse?: boolean | undefined;
}

export interface ListVolumesRequest {
  /** The name of the catalog that contains the schema. */
  catalogName?: string | undefined;
  /** The name of the schema whose volumes are listed. */
  schemaName?: string | undefined;
  /** Whether to include volumes for which the principal can only access selective metadata through the BROWSE privilege. */
  includeBrowse?: boolean | undefined;
  /**
   * Maximum number of volumes to return (page length).
   *
   * If not set, the page length is set to a server configured value (10000, as of 1/29/2024).
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value (10000, as of 1/29/2024);
   * - when set to 0, the page length is set to a server configured value (10000, as of 1/29/2024) (recommended);
   * - when set to a value less than 0, an invalid parameter error is returned;
   *
   * Note: this parameter controls only the maximum number of volumes to return. The actual number of volumes returned in a page
   * may be smaller than this value, including 0, even if there are more pages.
   */
  maxResults?: number | undefined;
  /** Opaque token returned by a previous request. It must be included in the request to retrieve the next page of results (pagination). */
  pageToken?: string | undefined;
}

export interface ListVolumesResponse {
  volumes?: VolumeInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request to retrieve the next page of results.
   */
  nextPageToken?: string | undefined;
}

/** Server-Side Encryption properties for clients communicating with AWS s3. */
export interface SseEncryptionDetails {
  /** Sets the value of the 'x-amz-server-side-encryption' header in S3 request. */
  algorithm?: SseEncryptionAlgorithm | undefined;
  /**
   * Optional. The ARN of the SSE-KMS key used with the S3 location, when algorithm = "SSE-KMS".
   * Sets the value of the 'x-amz-server-side-encryption-aws-kms-key-id' header.
   */
  awsKmsKeyArn?: string | undefined;
}

export interface UpdateVolumeRequest {
  /** The three-level (fully qualified) name of the volume */
  fullNameArg?: string | undefined;
  /** The new name for the volume. Set it to rename the volume. */
  newName?: string | undefined;
  /** The name of the volume */
  name?: string | undefined;
  /** The name of the catalog where the schema and the volume are */
  catalogName?: string | undefined;
  /** The name of the schema where the volume is */
  schemaName?: string | undefined;
  /**
   * The type of the volume. An external volume is located in the specified external location.
   * A managed volume is located in the default location which is specified by the parent schema, or the parent catalog, or the Metastore.
   * [Learn more](https://docs.databricks.com/aws/en/volumes/managed-vs-external)
   */
  volumeType?: VolumeType | undefined;
  /**
   * The cloud storage URL where the files of the volume are stored.
   * For an external volume, it must be set on creation to a path within an existing external location.
   * For a managed volume, it must be omitted on creation; the volume is placed under the managed storage
   * location of the parent schema, catalog, or metastore, and the assigned path is returned in this field.
   */
  storageLocation?: string | undefined;
  /**
   * The user or group that owns the volume. The user who creates a volume becomes its owner;
   * the owner can be changed afterwards with an update.
   */
  owner?: string | undefined;
  /** The comment attached to the volume */
  comment?: string | undefined;
  /** The three-level (fully qualified) name of the volume, in the form catalog_name.schema_name.name. */
  fullName?: string | undefined;
  /** The unique identifier of the volume */
  volumeId?: string | undefined;
  /** The unique identifier of the metastore */
  metastoreId?: string | undefined;
  /** Time at which the volume was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** The identifier of the user who created the volume */
  createdBy?: string | undefined;
  /** Time at which the volume was last updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** The identifier of the user who updated the volume last time */
  updatedBy?: string | undefined;
  /** The AWS access point to use when accessing S3 for the storage location of this volume. */
  accessPoint?: string | undefined;
  encryptionDetails?: EncryptionDetails | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
}

export interface VolumeInfo {
  /** The name of the volume */
  name?: string | undefined;
  /** The name of the catalog where the schema and the volume are */
  catalogName?: string | undefined;
  /** The name of the schema where the volume is */
  schemaName?: string | undefined;
  /**
   * The type of the volume. An external volume is located in the specified external location.
   * A managed volume is located in the default location which is specified by the parent schema, or the parent catalog, or the Metastore.
   * [Learn more](https://docs.databricks.com/aws/en/volumes/managed-vs-external)
   */
  volumeType?: VolumeType | undefined;
  /**
   * The cloud storage URL where the files of the volume are stored.
   * For an external volume, it must be set on creation to a path within an existing external location.
   * For a managed volume, it must be omitted on creation; the volume is placed under the managed storage
   * location of the parent schema, catalog, or metastore, and the assigned path is returned in this field.
   */
  storageLocation?: string | undefined;
  /**
   * The user or group that owns the volume. The user who creates a volume becomes its owner;
   * the owner can be changed afterwards with an update.
   */
  owner?: string | undefined;
  /** The comment attached to the volume */
  comment?: string | undefined;
  /** The three-level (fully qualified) name of the volume, in the form catalog_name.schema_name.name. */
  fullName?: string | undefined;
  /** The unique identifier of the volume */
  volumeId?: string | undefined;
  /** The unique identifier of the metastore */
  metastoreId?: string | undefined;
  /** Time at which the volume was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** The identifier of the user who created the volume */
  createdBy?: string | undefined;
  /** Time at which the volume was last updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** The identifier of the user who updated the volume last time */
  updatedBy?: string | undefined;
  /** The AWS access point to use when accessing S3 for the storage location of this volume. */
  accessPoint?: string | undefined;
  encryptionDetails?: EncryptionDetails | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
}

export const unmarshalCreateVolumeRequestSchema: z.ZodType<CreateVolumeRequest> =
  z
    .object({
      name: z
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
      volume_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_location: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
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
      volume_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      access_point: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      encryption_details: z
        .lazy(() => unmarshalEncryptionDetailsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      volumeType: d.volume_type,
      storageLocation: d.storage_location,
      owner: d.owner,
      comment: d.comment,
      fullName: d.full_name,
      volumeId: d.volume_id,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      accessPoint: d.access_point,
      encryptionDetails: d.encryption_details,
      browseOnly: d.browse_only,
    }));

export const unmarshalDeleteVolumeRequestSchema: z.ZodType<DeleteVolumeRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
    }));

export const unmarshalDeleteVolumeResponseSchema: z.ZodType<DeleteVolumeResponse> =
  z.object({});

export const unmarshalEncryptionDetailsSchema: z.ZodType<EncryptionDetails> = z
  .object({
    sse_encryption_details: z
      .lazy(() => unmarshalSseEncryptionDetailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    encryptionDetailsType:
      d.sse_encryption_details !== undefined
        ? {
            $case: 'sseEncryptionDetails' as const,
            sseEncryptionDetails: d.sse_encryption_details,
          }
        : undefined,
  }));

export const unmarshalGetVolumeRequestSchema: z.ZodType<GetVolumeRequest> = z
  .object({
    full_name_arg: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    include_browse: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fullNameArg: d.full_name_arg,
    includeBrowse: d.include_browse,
  }));

export const unmarshalListVolumesRequestSchema: z.ZodType<ListVolumesRequest> =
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
      include_browse: z
        .boolean()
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
    })
    .transform(d => ({
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      includeBrowse: d.include_browse,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListVolumesResponseSchema: z.ZodType<ListVolumesResponse> =
  z
    .object({
      volumes: z
        .array(z.lazy(() => unmarshalVolumeInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      volumes: d.volumes,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalSseEncryptionDetailsSchema: z.ZodType<SseEncryptionDetails> =
  z
    .object({
      algorithm: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_kms_key_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      algorithm: d.algorithm,
      awsKmsKeyArn: d.aws_kms_key_arn,
    }));

export const unmarshalUpdateVolumeRequestSchema: z.ZodType<UpdateVolumeRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      new_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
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
      volume_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_location: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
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
      volume_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      access_point: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      encryption_details: z
        .lazy(() => unmarshalEncryptionDetailsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
      newName: d.new_name,
      name: d.name,
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      volumeType: d.volume_type,
      storageLocation: d.storage_location,
      owner: d.owner,
      comment: d.comment,
      fullName: d.full_name,
      volumeId: d.volume_id,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      accessPoint: d.access_point,
      encryptionDetails: d.encryption_details,
      browseOnly: d.browse_only,
    }));

export const unmarshalVolumeInfoSchema: z.ZodType<VolumeInfo> = z
  .object({
    name: z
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
    volume_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    storage_location: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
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
    volume_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    updated_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    access_point: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    encryption_details: z
      .lazy(() => unmarshalEncryptionDetailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    browse_only: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    volumeType: d.volume_type,
    storageLocation: d.storage_location,
    owner: d.owner,
    comment: d.comment,
    fullName: d.full_name,
    volumeId: d.volume_id,
    metastoreId: d.metastore_id,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    accessPoint: d.access_point,
    encryptionDetails: d.encryption_details,
    browseOnly: d.browse_only,
  }));

export const marshalCreateVolumeRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    volumeType: z.string().optional(),
    storageLocation: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    fullName: z.string().optional(),
    volumeId: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    accessPoint: z.string().optional(),
    encryptionDetails: z.lazy(() => marshalEncryptionDetailsSchema).optional(),
    browseOnly: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    volume_type: d.volumeType,
    storage_location: d.storageLocation,
    owner: d.owner,
    comment: d.comment,
    full_name: d.fullName,
    volume_id: d.volumeId,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    access_point: d.accessPoint,
    encryption_details: d.encryptionDetails,
    browse_only: d.browseOnly,
  }));

export const marshalDeleteVolumeRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
  }));

export const marshalDeleteVolumeResponseSchema: z.ZodType = z.object({});

export const marshalEncryptionDetailsSchema: z.ZodType = z
  .object({
    encryptionDetailsType: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('sseEncryptionDetails'),
          sseEncryptionDetails: z.lazy(() => marshalSseEncryptionDetailsSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.encryptionDetailsType?.$case === 'sseEncryptionDetails' && {
      sse_encryption_details: d.encryptionDetailsType.sseEncryptionDetails,
    }),
  }));

export const marshalGetVolumeRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    includeBrowse: z.boolean().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    include_browse: d.includeBrowse,
  }));

export const marshalListVolumesRequestSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    includeBrowse: z.boolean().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    include_browse: d.includeBrowse,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListVolumesResponseSchema: z.ZodType = z
  .object({
    volumes: z.array(z.lazy(() => marshalVolumeInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    volumes: d.volumes,
    next_page_token: d.nextPageToken,
  }));

export const marshalSseEncryptionDetailsSchema: z.ZodType = z
  .object({
    algorithm: z.string().optional(),
    awsKmsKeyArn: z.string().optional(),
  })
  .transform(d => ({
    algorithm: d.algorithm,
    aws_kms_key_arn: d.awsKmsKeyArn,
  }));

export const marshalUpdateVolumeRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    newName: z.string().optional(),
    name: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    volumeType: z.string().optional(),
    storageLocation: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    fullName: z.string().optional(),
    volumeId: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    accessPoint: z.string().optional(),
    encryptionDetails: z.lazy(() => marshalEncryptionDetailsSchema).optional(),
    browseOnly: z.boolean().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    new_name: d.newName,
    name: d.name,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    volume_type: d.volumeType,
    storage_location: d.storageLocation,
    owner: d.owner,
    comment: d.comment,
    full_name: d.fullName,
    volume_id: d.volumeId,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    access_point: d.accessPoint,
    encryption_details: d.encryptionDetails,
    browse_only: d.browseOnly,
  }));

export const marshalVolumeInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    volumeType: z.string().optional(),
    storageLocation: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    fullName: z.string().optional(),
    volumeId: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    accessPoint: z.string().optional(),
    encryptionDetails: z.lazy(() => marshalEncryptionDetailsSchema).optional(),
    browseOnly: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    volume_type: d.volumeType,
    storage_location: d.storageLocation,
    owner: d.owner,
    comment: d.comment,
    full_name: d.fullName,
    volume_id: d.volumeId,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    access_point: d.accessPoint,
    encryption_details: d.encryptionDetails,
    browse_only: d.browseOnly,
  }));

/** Converts CreateVolumeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateVolumeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateVolumeRequest): string =>
    jsonBigint.stringify(marshalCreateVolumeRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateVolumeRequest =>
    unmarshalCreateVolumeRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteVolumeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteVolumeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteVolumeRequest): string =>
    jsonBigint.stringify(marshalDeleteVolumeRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteVolumeRequest =>
    unmarshalDeleteVolumeRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteVolumeResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteVolumeResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteVolumeResponse): string =>
    jsonBigint.stringify(marshalDeleteVolumeResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteVolumeResponse =>
    unmarshalDeleteVolumeResponseSchema.parse(parseJson(json)),
};

/** Converts EncryptionDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EncryptionDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: EncryptionDetails): string =>
    jsonBigint.stringify(marshalEncryptionDetailsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EncryptionDetails =>
    unmarshalEncryptionDetailsSchema.parse(parseJson(json)),
};

/** Converts GetVolumeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetVolumeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetVolumeRequest): string =>
    jsonBigint.stringify(marshalGetVolumeRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetVolumeRequest =>
    unmarshalGetVolumeRequestSchema.parse(parseJson(json)),
};

/** Converts ListVolumesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListVolumesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListVolumesRequest): string =>
    jsonBigint.stringify(marshalListVolumesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListVolumesRequest =>
    unmarshalListVolumesRequestSchema.parse(parseJson(json)),
};

/** Converts ListVolumesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListVolumesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListVolumesResponse): string =>
    jsonBigint.stringify(marshalListVolumesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListVolumesResponse =>
    unmarshalListVolumesResponseSchema.parse(parseJson(json)),
};

/** Converts SseEncryptionDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SseEncryptionDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: SseEncryptionDetails): string =>
    jsonBigint.stringify(marshalSseEncryptionDetailsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SseEncryptionDetails =>
    unmarshalSseEncryptionDetailsSchema.parse(parseJson(json)),
};

/** Converts UpdateVolumeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateVolumeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateVolumeRequest): string =>
    jsonBigint.stringify(marshalUpdateVolumeRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateVolumeRequest =>
    unmarshalUpdateVolumeRequestSchema.parse(parseJson(json)),
};

/** Converts VolumeInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const VolumeInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: VolumeInfo): string =>
    jsonBigint.stringify(marshalVolumeInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): VolumeInfo =>
    unmarshalVolumeInfoSchema.parse(parseJson(json)),
};
