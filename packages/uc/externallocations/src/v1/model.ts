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
export const IsolationMode = {
  ISOLATION_MODE_UNSPECIFIED: 'ISOLATION_MODE_UNSPECIFIED',
  ISOLATION_MODE_OPEN: 'ISOLATION_MODE_OPEN',
  ISOLATION_MODE_ISOLATED: 'ISOLATION_MODE_ISOLATED',
} as const;
export type IsolationMode =
  | (typeof IsolationMode)[keyof typeof IsolationMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SseEncryptionAlgorithm = {
  SSE_ENCRYPTION_ALGORITHM_UNSPECIFIED: 'SSE_ENCRYPTION_ALGORITHM_UNSPECIFIED',
  AWS_SSE_S3: 'AWS_SSE_S3',
  AWS_SSE_KMS: 'AWS_SSE_KMS',
} as const;
export type SseEncryptionAlgorithm =
  | (typeof SseEncryptionAlgorithm)[keyof typeof SseEncryptionAlgorithm]
  | (string & {});

export interface AwsSqsQueue {
  /**
   * The SQS queue URL in the format `https://sqs.{region}.amazonaws.com/{account id}/{queue name}`.
   * Only required for provided_sqs.
   */
  queueUrl?: string | undefined;
  /** Unique identifier included in the name of file events managed cloud resources. */
  managedResourceId?: string | undefined;
}

export interface AzureQueueStorage {
  /**
   * The AQS queue URL in the format `https://{storage account}.queue.core.windows.net/{queue name}`.
   * Only required for provided_aqs.
   */
  queueUrl?: string | undefined;
  /**
   * Optional subscription id for the queue, event grid subscription, and external location storage
   * account.
   * Required for locations with a service principal storage credential
   */
  subscriptionId?: string | undefined;
  /**
   * Optional resource group for the queue, event grid subscription, and external location storage
   * account.
   * Only required for locations with a service principal storage credential
   */
  resourceGroup?: string | undefined;
  /** Unique identifier included in the name of file events managed cloud resources. */
  managedResourceId?: string | undefined;
}

export interface CreateExternalLocationRequest {
  /** Skips validation of the storage credential associated with the external location. */
  skipValidation?: boolean | undefined;
  /** Name of the external location. */
  name?: string | undefined;
  /**
   * URL of the cloud storage path that the external location points to, including the scheme
   * (for example `s3://`, `abfss://`, or `gs://`).
   */
  url?: string | undefined;
  /** Name of the storage credential used with this location. */
  credentialName?: string | undefined;
  /** Indicates whether the external location is read-only. */
  readOnly?: boolean | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Whether to enable file events on this external location. Defaults to `true`. Set to `false` to disable file events.
   * The actual applied value may differ due to server-side defaults; check `effective_enable_file_events` for the effective state.
   */
  enableFileEvents?: boolean | undefined;
  /**
   * File event queue settings. When `enable_file_events` is `true`, exactly one of the queue options
   * must be set. Must be omitted when `enable_file_events` is `false`.
   */
  fileEventQueue?: FileEventQueue | undefined;
  /** The owner of the external location. */
  owner?: string | undefined;
  /** Encryption options that apply to clients connecting to cloud storage. */
  encryptionDetails?: EncryptionDetails | undefined;
  /** Unique identifier of metastore hosting the external location. */
  metastoreId?: string | undefined;
  /** Unique ID of the location's storage credential. */
  credentialId?: string | undefined;
  /** Time at which this external location was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of external location creator. */
  createdBy?: string | undefined;
  /** Time at which this external location was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the external location. */
  updatedBy?: string | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
  /**
   * Whether the current securable is accessible from all workspaces or a specific set of
   * workspaces. Cannot be set when creating an external location.
   */
  isolationMode?: IsolationMode | undefined;
  /** Indicates whether fallback mode is enabled for this external location. When fallback mode is enabled, the access to the location falls back to cluster credentials if UC credentials are not sufficient. */
  fallback?: boolean | undefined;
  /** The effective value of `enable_file_events` after applying server-side defaults. */
  effectiveEnableFileEvents?: boolean | undefined;
  /**
   * The effective file event queue configuration after applying server-side defaults.
   * Always populated when a queue is provisioned, regardless of whether the user explicitly
   * set `enable_file_events`. Use this field instead of `file_event_queue` for reading
   * the actual queue state.
   */
  effectiveFileEventQueue?: FileEventQueue | undefined;
}

export interface DeleteExternalLocationRequest {
  /** Name of the external location. */
  nameArg?: string | undefined;
  /** Force deletion even if there are dependent external tables or mounts. */
  force?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteExternalLocationResponse {}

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

/**
 * An external location combines a cloud storage path with a storage credential that authorizes
 * access to that path. Privileges granted on the external location control which users and groups
 * can access the cloud storage path, for example to create external tables, external volumes, or
 * managed storage locations under it.
 */
export interface ExternalLocationInfo {
  /** Name of the external location. */
  name?: string | undefined;
  /**
   * URL of the cloud storage path that the external location points to, including the scheme
   * (for example `s3://`, `abfss://`, or `gs://`).
   */
  url?: string | undefined;
  /** Name of the storage credential used with this location. */
  credentialName?: string | undefined;
  /** Indicates whether the external location is read-only. */
  readOnly?: boolean | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Whether to enable file events on this external location. Defaults to `true`. Set to `false` to disable file events.
   * The actual applied value may differ due to server-side defaults; check `effective_enable_file_events` for the effective state.
   */
  enableFileEvents?: boolean | undefined;
  /**
   * File event queue settings. When `enable_file_events` is `true`, exactly one of the queue options
   * must be set. Must be omitted when `enable_file_events` is `false`.
   */
  fileEventQueue?: FileEventQueue | undefined;
  /** The owner of the external location. */
  owner?: string | undefined;
  /** Encryption options that apply to clients connecting to cloud storage. */
  encryptionDetails?: EncryptionDetails | undefined;
  /** Unique identifier of metastore hosting the external location. */
  metastoreId?: string | undefined;
  /** Unique ID of the location's storage credential. */
  credentialId?: string | undefined;
  /** Time at which this external location was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of external location creator. */
  createdBy?: string | undefined;
  /** Time at which this external location was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the external location. */
  updatedBy?: string | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
  /**
   * Whether the current securable is accessible from all workspaces or a specific set of
   * workspaces. Cannot be set when creating an external location.
   */
  isolationMode?: IsolationMode | undefined;
  /** Indicates whether fallback mode is enabled for this external location. When fallback mode is enabled, the access to the location falls back to cluster credentials if UC credentials are not sufficient. */
  fallback?: boolean | undefined;
  /** The effective value of `enable_file_events` after applying server-side defaults. */
  effectiveEnableFileEvents?: boolean | undefined;
  /**
   * The effective file event queue configuration after applying server-side defaults.
   * Always populated when a queue is provisioned, regardless of whether the user explicitly
   * set `enable_file_events`. Use this field instead of `file_event_queue` for reading
   * the actual queue state.
   */
  effectiveFileEventQueue?: FileEventQueue | undefined;
}

export interface FileEventQueue {
  provided?:
    | {$case: 'providedAqs'; providedAqs: AzureQueueStorage}
    | {$case: 'providedSqs'; providedSqs: AwsSqsQueue}
    | {$case: 'providedPubsub'; providedPubsub: GcpPubsub}
    | undefined;
  managed?:
    | {$case: 'managedAqs'; managedAqs: AzureQueueStorage}
    | {$case: 'managedSqs'; managedSqs: AwsSqsQueue}
    | {$case: 'managedPubsub'; managedPubsub: GcpPubsub}
    | undefined;
}

export interface GcpPubsub {
  /**
   * The Pub/Sub subscription name in the format `projects/{project}/subscriptions/{subscription name}`.
   * Only required for provided_pubsub.
   */
  subscriptionName?: string | undefined;
  /** Unique identifier included in the name of file events managed cloud resources. */
  managedResourceId?: string | undefined;
}

export interface GetExternalLocationRequest {
  /** Name of the external location. */
  nameArg?: string | undefined;
  /** Whether to include external locations in the response for which the principal can only access selective metadata. */
  includeBrowse?: boolean | undefined;
}

export interface ListExternalLocationsRequest {
  /** Whether to include external locations in the response for which the principal can only access selective metadata. */
  includeBrowse?: boolean | undefined;
  /**
   * Maximum number of external locations to return.
   * If not set, all the external locations are returned (not recommended).
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - when set to 0, the page length is set to a server configured value (recommended);
   * - when set to a value less than 0, an invalid parameter error is returned;
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
  /**
   * Whether to include external locations not bound to the workspace.
   * Effective only if the user has permission to update the location–workspace binding.
   */
  includeUnbound?: boolean | undefined;
}

export interface ListExternalLocationsResponse {
  /** An array of external locations. */
  externalLocations?: ExternalLocationInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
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

export interface UpdateExternalLocationRequest {
  /** Name of the external location. */
  nameArg?: string | undefined;
  /** New name for the external location. */
  newName?: string | undefined;
  /** Force update even if changing url invalidates dependent external tables or mounts. */
  force?: boolean | undefined;
  /** Skips validation of the storage credential associated with the external location. */
  skipValidation?: boolean | undefined;
  /** Name of the external location. */
  name?: string | undefined;
  /**
   * URL of the cloud storage path that the external location points to, including the scheme
   * (for example `s3://`, `abfss://`, or `gs://`).
   */
  url?: string | undefined;
  /** Name of the storage credential used with this location. */
  credentialName?: string | undefined;
  /** Indicates whether the external location is read-only. */
  readOnly?: boolean | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Whether to enable file events on this external location. Defaults to `true`. Set to `false` to disable file events.
   * The actual applied value may differ due to server-side defaults; check `effective_enable_file_events` for the effective state.
   */
  enableFileEvents?: boolean | undefined;
  /**
   * File event queue settings. When `enable_file_events` is `true`, exactly one of the queue options
   * must be set. Must be omitted when `enable_file_events` is `false`.
   */
  fileEventQueue?: FileEventQueue | undefined;
  /** The owner of the external location. */
  owner?: string | undefined;
  /** Encryption options that apply to clients connecting to cloud storage. */
  encryptionDetails?: EncryptionDetails | undefined;
  /** Unique identifier of metastore hosting the external location. */
  metastoreId?: string | undefined;
  /** Unique ID of the location's storage credential. */
  credentialId?: string | undefined;
  /** Time at which this external location was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of external location creator. */
  createdBy?: string | undefined;
  /** Time at which this external location was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified the external location. */
  updatedBy?: string | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
  /**
   * Whether the current securable is accessible from all workspaces or a specific set of
   * workspaces. Cannot be set when creating an external location.
   */
  isolationMode?: IsolationMode | undefined;
  /** Indicates whether fallback mode is enabled for this external location. When fallback mode is enabled, the access to the location falls back to cluster credentials if UC credentials are not sufficient. */
  fallback?: boolean | undefined;
  /** The effective value of `enable_file_events` after applying server-side defaults. */
  effectiveEnableFileEvents?: boolean | undefined;
  /**
   * The effective file event queue configuration after applying server-side defaults.
   * Always populated when a queue is provisioned, regardless of whether the user explicitly
   * set `enable_file_events`. Use this field instead of `file_event_queue` for reading
   * the actual queue state.
   */
  effectiveFileEventQueue?: FileEventQueue | undefined;
}

export const unmarshalAwsSqsQueueSchema: z.ZodType<AwsSqsQueue> = z
  .object({
    queue_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    managed_resource_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    queueUrl: d.queue_url,
    managedResourceId: d.managed_resource_id,
  }));

export const unmarshalAzureQueueStorageSchema: z.ZodType<AzureQueueStorage> = z
  .object({
    queue_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subscription_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    resource_group: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    managed_resource_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    queueUrl: d.queue_url,
    subscriptionId: d.subscription_id,
    resourceGroup: d.resource_group,
    managedResourceId: d.managed_resource_id,
  }));

export const unmarshalCreateExternalLocationRequestSchema: z.ZodType<CreateExternalLocationRequest> =
  z
    .object({
      skip_validation: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enable_file_events: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      file_event_queue: z
        .lazy(() => unmarshalFileEventQueueSchema)
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      encryption_details: z
        .lazy(() => unmarshalEncryptionDetailsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_id: z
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
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      fallback: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      effective_enable_file_events: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      effective_file_event_queue: z
        .lazy(() => unmarshalFileEventQueueSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      skipValidation: d.skip_validation,
      name: d.name,
      url: d.url,
      credentialName: d.credential_name,
      readOnly: d.read_only,
      comment: d.comment,
      enableFileEvents: d.enable_file_events,
      fileEventQueue: d.file_event_queue,
      owner: d.owner,
      encryptionDetails: d.encryption_details,
      metastoreId: d.metastore_id,
      credentialId: d.credential_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      browseOnly: d.browse_only,
      isolationMode: d.isolation_mode,
      fallback: d.fallback,
      effectiveEnableFileEvents: d.effective_enable_file_events,
      effectiveFileEventQueue: d.effective_file_event_queue,
    }));

export const unmarshalDeleteExternalLocationRequestSchema: z.ZodType<DeleteExternalLocationRequest> =
  z
    .object({
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
      force: d.force,
    }));

export const unmarshalDeleteExternalLocationResponseSchema: z.ZodType<DeleteExternalLocationResponse> =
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

export const unmarshalExternalLocationInfoSchema: z.ZodType<ExternalLocationInfo> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enable_file_events: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      file_event_queue: z
        .lazy(() => unmarshalFileEventQueueSchema)
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      encryption_details: z
        .lazy(() => unmarshalEncryptionDetailsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_id: z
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
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      fallback: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      effective_enable_file_events: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      effective_file_event_queue: z
        .lazy(() => unmarshalFileEventQueueSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      url: d.url,
      credentialName: d.credential_name,
      readOnly: d.read_only,
      comment: d.comment,
      enableFileEvents: d.enable_file_events,
      fileEventQueue: d.file_event_queue,
      owner: d.owner,
      encryptionDetails: d.encryption_details,
      metastoreId: d.metastore_id,
      credentialId: d.credential_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      browseOnly: d.browse_only,
      isolationMode: d.isolation_mode,
      fallback: d.fallback,
      effectiveEnableFileEvents: d.effective_enable_file_events,
      effectiveFileEventQueue: d.effective_file_event_queue,
    }));

export const unmarshalFileEventQueueSchema: z.ZodType<FileEventQueue> = z
  .object({
    provided_aqs: z
      .lazy(() => unmarshalAzureQueueStorageSchema)
      .nullish()
      .transform(v => v ?? undefined),
    provided_sqs: z
      .lazy(() => unmarshalAwsSqsQueueSchema)
      .nullish()
      .transform(v => v ?? undefined),
    provided_pubsub: z
      .lazy(() => unmarshalGcpPubsubSchema)
      .nullish()
      .transform(v => v ?? undefined),
    managed_aqs: z
      .lazy(() => unmarshalAzureQueueStorageSchema)
      .nullish()
      .transform(v => v ?? undefined),
    managed_sqs: z
      .lazy(() => unmarshalAwsSqsQueueSchema)
      .nullish()
      .transform(v => v ?? undefined),
    managed_pubsub: z
      .lazy(() => unmarshalGcpPubsubSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.provided_aqs, d.provided_sqs, d.provided_pubsub].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'FileEventQueue.Provided: multiple oneof members set'}
  )
  .refine(
    d =>
      [d.managed_aqs, d.managed_sqs, d.managed_pubsub].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'FileEventQueue.Managed: multiple oneof members set'}
  )
  .transform(d => ({
    provided:
      d.provided_aqs !== undefined
        ? {$case: 'providedAqs' as const, providedAqs: d.provided_aqs}
        : d.provided_sqs !== undefined
          ? {$case: 'providedSqs' as const, providedSqs: d.provided_sqs}
          : d.provided_pubsub !== undefined
            ? {
                $case: 'providedPubsub' as const,
                providedPubsub: d.provided_pubsub,
              }
            : undefined,
    managed:
      d.managed_aqs !== undefined
        ? {$case: 'managedAqs' as const, managedAqs: d.managed_aqs}
        : d.managed_sqs !== undefined
          ? {$case: 'managedSqs' as const, managedSqs: d.managed_sqs}
          : d.managed_pubsub !== undefined
            ? {$case: 'managedPubsub' as const, managedPubsub: d.managed_pubsub}
            : undefined,
  }));

export const unmarshalGcpPubsubSchema: z.ZodType<GcpPubsub> = z
  .object({
    subscription_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    managed_resource_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    subscriptionName: d.subscription_name,
    managedResourceId: d.managed_resource_id,
  }));

export const unmarshalGetExternalLocationRequestSchema: z.ZodType<GetExternalLocationRequest> =
  z
    .object({
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_browse: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
      includeBrowse: d.include_browse,
    }));

export const unmarshalListExternalLocationsRequestSchema: z.ZodType<ListExternalLocationsRequest> =
  z
    .object({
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
      include_unbound: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      includeBrowse: d.include_browse,
      maxResults: d.max_results,
      pageToken: d.page_token,
      includeUnbound: d.include_unbound,
    }));

export const unmarshalListExternalLocationsResponseSchema: z.ZodType<ListExternalLocationsResponse> =
  z
    .object({
      external_locations: z
        .array(z.lazy(() => unmarshalExternalLocationInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      externalLocations: d.external_locations,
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

export const unmarshalUpdateExternalLocationRequestSchema: z.ZodType<UpdateExternalLocationRequest> =
  z
    .object({
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      new_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      skip_validation: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enable_file_events: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      file_event_queue: z
        .lazy(() => unmarshalFileEventQueueSchema)
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      encryption_details: z
        .lazy(() => unmarshalEncryptionDetailsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_id: z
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
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      fallback: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      effective_enable_file_events: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      effective_file_event_queue: z
        .lazy(() => unmarshalFileEventQueueSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
      newName: d.new_name,
      force: d.force,
      skipValidation: d.skip_validation,
      name: d.name,
      url: d.url,
      credentialName: d.credential_name,
      readOnly: d.read_only,
      comment: d.comment,
      enableFileEvents: d.enable_file_events,
      fileEventQueue: d.file_event_queue,
      owner: d.owner,
      encryptionDetails: d.encryption_details,
      metastoreId: d.metastore_id,
      credentialId: d.credential_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      browseOnly: d.browse_only,
      isolationMode: d.isolation_mode,
      fallback: d.fallback,
      effectiveEnableFileEvents: d.effective_enable_file_events,
      effectiveFileEventQueue: d.effective_file_event_queue,
    }));

export const marshalAwsSqsQueueSchema: z.ZodType = z
  .object({
    queueUrl: z.string().optional(),
    managedResourceId: z.string().optional(),
  })
  .transform(d => ({
    queue_url: d.queueUrl,
    managed_resource_id: d.managedResourceId,
  }));

export const marshalAzureQueueStorageSchema: z.ZodType = z
  .object({
    queueUrl: z.string().optional(),
    subscriptionId: z.string().optional(),
    resourceGroup: z.string().optional(),
    managedResourceId: z.string().optional(),
  })
  .transform(d => ({
    queue_url: d.queueUrl,
    subscription_id: d.subscriptionId,
    resource_group: d.resourceGroup,
    managed_resource_id: d.managedResourceId,
  }));

export const marshalCreateExternalLocationRequestSchema: z.ZodType = z
  .object({
    skipValidation: z.boolean().optional(),
    name: z.string().optional(),
    url: z.string().optional(),
    credentialName: z.string().optional(),
    readOnly: z.boolean().optional(),
    comment: z.string().optional(),
    enableFileEvents: z.boolean().optional(),
    fileEventQueue: z.lazy(() => marshalFileEventQueueSchema).optional(),
    owner: z.string().optional(),
    encryptionDetails: z.lazy(() => marshalEncryptionDetailsSchema).optional(),
    metastoreId: z.string().optional(),
    credentialId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    browseOnly: z.boolean().optional(),
    isolationMode: z.string().optional(),
    fallback: z.boolean().optional(),
    effectiveEnableFileEvents: z.boolean().optional(),
    effectiveFileEventQueue: z
      .lazy(() => marshalFileEventQueueSchema)
      .optional(),
  })
  .transform(d => ({
    skip_validation: d.skipValidation,
    name: d.name,
    url: d.url,
    credential_name: d.credentialName,
    read_only: d.readOnly,
    comment: d.comment,
    enable_file_events: d.enableFileEvents,
    file_event_queue: d.fileEventQueue,
    owner: d.owner,
    encryption_details: d.encryptionDetails,
    metastore_id: d.metastoreId,
    credential_id: d.credentialId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    browse_only: d.browseOnly,
    isolation_mode: d.isolationMode,
    fallback: d.fallback,
    effective_enable_file_events: d.effectiveEnableFileEvents,
    effective_file_event_queue: d.effectiveFileEventQueue,
  }));

export const marshalDeleteExternalLocationRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    force: z.boolean().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    force: d.force,
  }));

export const marshalDeleteExternalLocationResponseSchema: z.ZodType = z.object(
  {}
);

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

export const marshalExternalLocationInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    url: z.string().optional(),
    credentialName: z.string().optional(),
    readOnly: z.boolean().optional(),
    comment: z.string().optional(),
    enableFileEvents: z.boolean().optional(),
    fileEventQueue: z.lazy(() => marshalFileEventQueueSchema).optional(),
    owner: z.string().optional(),
    encryptionDetails: z.lazy(() => marshalEncryptionDetailsSchema).optional(),
    metastoreId: z.string().optional(),
    credentialId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    browseOnly: z.boolean().optional(),
    isolationMode: z.string().optional(),
    fallback: z.boolean().optional(),
    effectiveEnableFileEvents: z.boolean().optional(),
    effectiveFileEventQueue: z
      .lazy(() => marshalFileEventQueueSchema)
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    url: d.url,
    credential_name: d.credentialName,
    read_only: d.readOnly,
    comment: d.comment,
    enable_file_events: d.enableFileEvents,
    file_event_queue: d.fileEventQueue,
    owner: d.owner,
    encryption_details: d.encryptionDetails,
    metastore_id: d.metastoreId,
    credential_id: d.credentialId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    browse_only: d.browseOnly,
    isolation_mode: d.isolationMode,
    fallback: d.fallback,
    effective_enable_file_events: d.effectiveEnableFileEvents,
    effective_file_event_queue: d.effectiveFileEventQueue,
  }));

export const marshalFileEventQueueSchema: z.ZodType = z
  .object({
    provided: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('providedAqs'),
          providedAqs: z.lazy(() => marshalAzureQueueStorageSchema),
        }),
        z.object({
          $case: z.literal('providedSqs'),
          providedSqs: z.lazy(() => marshalAwsSqsQueueSchema),
        }),
        z.object({
          $case: z.literal('providedPubsub'),
          providedPubsub: z.lazy(() => marshalGcpPubsubSchema),
        }),
      ])
      .optional(),
    managed: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('managedAqs'),
          managedAqs: z.lazy(() => marshalAzureQueueStorageSchema),
        }),
        z.object({
          $case: z.literal('managedSqs'),
          managedSqs: z.lazy(() => marshalAwsSqsQueueSchema),
        }),
        z.object({
          $case: z.literal('managedPubsub'),
          managedPubsub: z.lazy(() => marshalGcpPubsubSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.provided?.$case === 'providedAqs' && {
      provided_aqs: d.provided.providedAqs,
    }),
    ...(d.provided?.$case === 'providedSqs' && {
      provided_sqs: d.provided.providedSqs,
    }),
    ...(d.provided?.$case === 'providedPubsub' && {
      provided_pubsub: d.provided.providedPubsub,
    }),
    ...(d.managed?.$case === 'managedAqs' && {
      managed_aqs: d.managed.managedAqs,
    }),
    ...(d.managed?.$case === 'managedSqs' && {
      managed_sqs: d.managed.managedSqs,
    }),
    ...(d.managed?.$case === 'managedPubsub' && {
      managed_pubsub: d.managed.managedPubsub,
    }),
  }));

export const marshalGcpPubsubSchema: z.ZodType = z
  .object({
    subscriptionName: z.string().optional(),
    managedResourceId: z.string().optional(),
  })
  .transform(d => ({
    subscription_name: d.subscriptionName,
    managed_resource_id: d.managedResourceId,
  }));

export const marshalGetExternalLocationRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    includeBrowse: z.boolean().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    include_browse: d.includeBrowse,
  }));

export const marshalListExternalLocationsRequestSchema: z.ZodType = z
  .object({
    includeBrowse: z.boolean().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
    includeUnbound: z.boolean().optional(),
  })
  .transform(d => ({
    include_browse: d.includeBrowse,
    max_results: d.maxResults,
    page_token: d.pageToken,
    include_unbound: d.includeUnbound,
  }));

export const marshalListExternalLocationsResponseSchema: z.ZodType = z
  .object({
    externalLocations: z
      .array(z.lazy(() => marshalExternalLocationInfoSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    external_locations: d.externalLocations,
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

export const marshalUpdateExternalLocationRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    newName: z.string().optional(),
    force: z.boolean().optional(),
    skipValidation: z.boolean().optional(),
    name: z.string().optional(),
    url: z.string().optional(),
    credentialName: z.string().optional(),
    readOnly: z.boolean().optional(),
    comment: z.string().optional(),
    enableFileEvents: z.boolean().optional(),
    fileEventQueue: z.lazy(() => marshalFileEventQueueSchema).optional(),
    owner: z.string().optional(),
    encryptionDetails: z.lazy(() => marshalEncryptionDetailsSchema).optional(),
    metastoreId: z.string().optional(),
    credentialId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    browseOnly: z.boolean().optional(),
    isolationMode: z.string().optional(),
    fallback: z.boolean().optional(),
    effectiveEnableFileEvents: z.boolean().optional(),
    effectiveFileEventQueue: z
      .lazy(() => marshalFileEventQueueSchema)
      .optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    new_name: d.newName,
    force: d.force,
    skip_validation: d.skipValidation,
    name: d.name,
    url: d.url,
    credential_name: d.credentialName,
    read_only: d.readOnly,
    comment: d.comment,
    enable_file_events: d.enableFileEvents,
    file_event_queue: d.fileEventQueue,
    owner: d.owner,
    encryption_details: d.encryptionDetails,
    metastore_id: d.metastoreId,
    credential_id: d.credentialId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    browse_only: d.browseOnly,
    isolation_mode: d.isolationMode,
    fallback: d.fallback,
    effective_enable_file_events: d.effectiveEnableFileEvents,
    effective_file_event_queue: d.effectiveFileEventQueue,
  }));

/** Converts AwsSqsQueue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AwsSqsQueue = {
  /** Returns the JSON of the message. */
  toJson: (message: AwsSqsQueue): string =>
    jsonBigint.stringify(marshalAwsSqsQueueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AwsSqsQueue =>
    unmarshalAwsSqsQueueSchema.parse(parseJson(json)),
};

/** Converts AzureQueueStorage messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AzureQueueStorage = {
  /** Returns the JSON of the message. */
  toJson: (message: AzureQueueStorage): string =>
    jsonBigint.stringify(marshalAzureQueueStorageSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AzureQueueStorage =>
    unmarshalAzureQueueStorageSchema.parse(parseJson(json)),
};

/** Converts CreateExternalLocationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateExternalLocationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateExternalLocationRequest): string =>
    jsonBigint.stringify(
      marshalCreateExternalLocationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateExternalLocationRequest =>
    unmarshalCreateExternalLocationRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteExternalLocationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteExternalLocationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteExternalLocationRequest): string =>
    jsonBigint.stringify(
      marshalDeleteExternalLocationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteExternalLocationRequest =>
    unmarshalDeleteExternalLocationRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteExternalLocationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteExternalLocationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteExternalLocationResponse): string =>
    jsonBigint.stringify(
      marshalDeleteExternalLocationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteExternalLocationResponse =>
    unmarshalDeleteExternalLocationResponseSchema.parse(parseJson(json)),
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

/** Converts ExternalLocationInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalLocationInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalLocationInfo): string =>
    jsonBigint.stringify(marshalExternalLocationInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalLocationInfo =>
    unmarshalExternalLocationInfoSchema.parse(parseJson(json)),
};

/** Converts FileEventQueue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FileEventQueue = {
  /** Returns the JSON of the message. */
  toJson: (message: FileEventQueue): string =>
    jsonBigint.stringify(marshalFileEventQueueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FileEventQueue =>
    unmarshalFileEventQueueSchema.parse(parseJson(json)),
};

/** Converts GcpPubsub messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GcpPubsub = {
  /** Returns the JSON of the message. */
  toJson: (message: GcpPubsub): string =>
    jsonBigint.stringify(marshalGcpPubsubSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GcpPubsub =>
    unmarshalGcpPubsubSchema.parse(parseJson(json)),
};

/** Converts GetExternalLocationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetExternalLocationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetExternalLocationRequest): string =>
    jsonBigint.stringify(
      marshalGetExternalLocationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetExternalLocationRequest =>
    unmarshalGetExternalLocationRequestSchema.parse(parseJson(json)),
};

/** Converts ListExternalLocationsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExternalLocationsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExternalLocationsRequest): string =>
    jsonBigint.stringify(
      marshalListExternalLocationsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExternalLocationsRequest =>
    unmarshalListExternalLocationsRequestSchema.parse(parseJson(json)),
};

/** Converts ListExternalLocationsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExternalLocationsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExternalLocationsResponse): string =>
    jsonBigint.stringify(
      marshalListExternalLocationsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExternalLocationsResponse =>
    unmarshalListExternalLocationsResponseSchema.parse(parseJson(json)),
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

/** Converts UpdateExternalLocationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateExternalLocationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateExternalLocationRequest): string =>
    jsonBigint.stringify(
      marshalUpdateExternalLocationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateExternalLocationRequest =>
    unmarshalUpdateExternalLocationRequestSchema.parse(parseJson(json)),
};
