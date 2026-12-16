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

/** Image acceleration status for a software artifact version. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ImageAccelerationDetail_Status = {
  /** Image acceleration has not been recorded for this version. */
  UNSPECIFIED: 'UNSPECIFIED',
  /** Image acceleration completed successfully for this version. */
  SUCCESS: 'SUCCESS',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ImageAccelerationDetail_Status =
  | (typeof ImageAccelerationDetail_Status)[keyof typeof ImageAccelerationDetail_Status]
  | (string & {});

/** Request to delete a software artifact. */
export interface DeleteSoftwareArtifactRequest {
  /**
   * Resource name of the software artifact, of the form
   * `software-artifacts/{catalog}.{schema}.{artifact}`.
   */
  name?: string | undefined;
  /**
   * Force deletion even if the software artifact has versions, deleting them with it. Default is
   * false.
   */
  force?: boolean | undefined;
}

/** Request to delete a software artifact version. */
export interface DeleteSoftwareArtifactVersionRequest {
  /**
   * Resource name of the version, of the form
   * `software-artifacts/{catalog}.{schema}.{artifact}/versions/{version}`, where `{version}` is the
   * version's content digest, for example `sha256:<hex>`.
   */
  name?: string | undefined;
}

/** Request to get a software artifact. */
export interface GetSoftwareArtifactRequest {
  /**
   * Resource name of the artifact, of the form
   * `software-artifacts/{catalog}.{schema}.{artifact}`.
   */
  name?: string | undefined;
}

/** Request to get a software artifact version. */
export interface GetSoftwareArtifactVersionRequest {
  /**
   * Resource name of the version, of the form
   * `software-artifacts/{catalog}.{schema}.{artifact}/versions/{version}`, where `{version}` is the
   * version's content digest.
   */
  name?: string | undefined;
}

/** Image acceleration information for a software artifact version. */
export interface ImageAccelerationDetail {
  /** Image acceleration status for the version. */
  status?: ImageAccelerationDetail_Status | undefined;
}

/** Request to list the versions of a software artifact. */
export interface ListSoftwareArtifactVersionsRequest {
  /**
   * Resource name of the parent artifact, of the form
   * `software-artifacts/{catalog}.{schema}.{artifact}`.
   */
  parent?: string | undefined;
  /** Opaque continuation token from a previous response's next_page_token. Omit for the first page. */
  pageToken?: string | undefined;
  /**
   * Maximum number of versions to return. If omitted or set to 0, the page size defaults to 50.
   * The maximum value is 50; values above 50 or below 0 are rejected.
   */
  pageSize?: number | undefined;
}

/** Response containing a page of software artifact versions. */
export interface ListSoftwareArtifactVersionsResponse {
  /** The versions of the requested software artifact. */
  softwareArtifactVersions?: SoftwareArtifactVersion[] | undefined;
  /** Opaque token to pass as the next request's page_token. Empty when there are no more pages. */
  nextPageToken?: string | undefined;
}

/** Request to list the software artifacts under a schema. */
export interface ListSoftwareArtifactsRequest {
  /** Resource name of the parent schema, of the form `schemas/{catalog}.{schema}`. */
  parent?: string | undefined;
  /** Opaque continuation token from a previous response's next_page_token. Omit for the first page. */
  pageToken?: string | undefined;
  /**
   * Maximum number of software artifacts to return. If omitted or set to 0, the page size defaults
   * to 50. The maximum value is 50; values above 50 or below 0 are rejected.
   */
  pageSize?: number | undefined;
}

/** Response containing a page of software artifacts. */
export interface ListSoftwareArtifactsResponse {
  /** The software artifacts under the requested schema. */
  softwareArtifacts?: SoftwareArtifact[] | undefined;
  /** Opaque token to pass as the next request's page_token. Empty when there are no more pages. */
  nextPageToken?: string | undefined;
}

/** Request to resolve a software artifact version from its tag alias. */
export interface ResolveSoftwareArtifactVersionRequest {
  /**
   * Resource name of the software artifact containing the alias, of the form
   * `software-artifacts/{catalog}.{schema}.{artifact}`.
   */
  parent?: string | undefined;
  /**
   * Image tag alias selecting the version. The alias must be a valid OCI image tag of at most 128
   * characters, made of letters, digits, underscores, periods, and hyphens, and must not start with
   * a period or hyphen.
   */
  alias?: string | undefined;
}

/** Response containing the resolved software artifact version. */
export interface ResolveSoftwareArtifactVersionResponse {
  /** The software artifact version selected by the alias. */
  softwareArtifactVersion?: SoftwareArtifactVersion | undefined;
}

/**
 * A software artifact is a named container image stored in a Unity Catalog schema and governed by
 * Unity Catalog privileges. Images are pushed through Databricks Artifact Registry; each pushed
 * image digest becomes an immutable version of the artifact, exposed as a SoftwareArtifactVersion.
 * See https://docs.databricks.com/aws/en/artifact-registry/ for concepts, naming rules, and the
 * privileges each operation requires.
 */
export interface SoftwareArtifact {
  /**
   * Resource name of the artifact, of the form
   * `software-artifacts/{catalog}.{schema}.{artifact}`.
   */
  name?: string | undefined;
  /**
   * Principal that owns the artifact, given as a user's email address, a service principal's
   * application ID, or a group name.
   */
  owner?: string | undefined;
  /** Time at which the artifact was created, formatted as an RFC 3339 timestamp in JSON. */
  createTime?: Temporal.Instant | undefined;
  /** Principal name of the software artifact creator. */
  createdBy?: string | undefined;
  /** Time at which the artifact was last updated, formatted as an RFC 3339 timestamp in JSON. */
  updateTime?: Temporal.Instant | undefined;
  /** Principal name that last updated this software artifact. */
  updatedBy?: string | undefined;
}

/** An immutable version of a software artifact, identified by its content digest. */
export interface SoftwareArtifactVersion {
  /** Content digest of the version's image manifest, of the form `{algorithm}:{hex}`. */
  digest?: string | undefined;
  /**
   * Resource name of the version, of the form
   * `software-artifacts/{catalog}.{schema}.{artifact}/versions/{version}`, where `{version}` is the
   * version's content digest.
   */
  name?: string | undefined;
  /**
   * Tags (aliases) that currently point at this version, for example `latest` or `v1.2.3`.
   * Bounded at 10 per version; a version pointed at by more tags returns an arbitrary 10 of them.
   */
  tags?: string[] | undefined;
  /** Image acceleration information for this version. */
  imageAccelerationDetails?: ImageAccelerationDetail | undefined;
  /**
   * Time at which this software artifact version was created, formatted as an RFC 3339 timestamp in
   * JSON.
   */
  createTime?: Temporal.Instant | undefined;
  /** Principal name of the software artifact version creator. */
  createdBy?: string | undefined;
  /**
   * Time at which this software artifact version was last updated, formatted as an RFC 3339
   * timestamp in JSON.
   */
  updateTime?: Temporal.Instant | undefined;
  /** Principal name that last updated this software artifact version. */
  updatedBy?: string | undefined;
}

/** Request to update a software artifact. The name is immutable; only the owner may be changed. */
export interface UpdateSoftwareArtifactRequest {
  /**
   * The software artifact to update. Its name identifies the existing artifact; only owner may be
   * changed.
   */
  softwareArtifact?: SoftwareArtifact | undefined;
  /**
   * Fields to update, relative to `software_artifact`. Accepts `owner` or `*`; owner is the only
   * mutable field, so both select the same update. Output-only values in the resource are ignored.
   */
  updateMask?: FieldMask<SoftwareArtifact> | undefined;
}

export const unmarshalDeleteSoftwareArtifactRequestSchema: z.ZodType<DeleteSoftwareArtifactRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      force: d.force,
    }));

export const unmarshalDeleteSoftwareArtifactVersionRequestSchema: z.ZodType<DeleteSoftwareArtifactVersionRequest> =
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

export const unmarshalGetSoftwareArtifactRequestSchema: z.ZodType<GetSoftwareArtifactRequest> =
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

export const unmarshalGetSoftwareArtifactVersionRequestSchema: z.ZodType<GetSoftwareArtifactVersionRequest> =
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

export const unmarshalImageAccelerationDetailSchema: z.ZodType<ImageAccelerationDetail> =
  z
    .object({
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      status: d.status,
    }));

export const unmarshalListSoftwareArtifactVersionsRequestSchema: z.ZodType<ListSoftwareArtifactVersionsRequest> =
  z
    .object({
      parent: z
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
      parent: d.parent,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListSoftwareArtifactVersionsResponseSchema: z.ZodType<ListSoftwareArtifactVersionsResponse> =
  z
    .object({
      software_artifact_versions: z
        .array(z.lazy(() => unmarshalSoftwareArtifactVersionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      softwareArtifactVersions: d.software_artifact_versions,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSoftwareArtifactsRequestSchema: z.ZodType<ListSoftwareArtifactsRequest> =
  z
    .object({
      parent: z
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
      parent: d.parent,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListSoftwareArtifactsResponseSchema: z.ZodType<ListSoftwareArtifactsResponse> =
  z
    .object({
      software_artifacts: z
        .array(z.lazy(() => unmarshalSoftwareArtifactSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      softwareArtifacts: d.software_artifacts,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalResolveSoftwareArtifactVersionRequestSchema: z.ZodType<ResolveSoftwareArtifactVersionRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      alias: d.alias,
    }));

export const unmarshalResolveSoftwareArtifactVersionResponseSchema: z.ZodType<ResolveSoftwareArtifactVersionResponse> =
  z
    .object({
      software_artifact_version: z
        .lazy(() => unmarshalSoftwareArtifactVersionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      softwareArtifactVersion: d.software_artifact_version,
    }));

export const unmarshalSoftwareArtifactSchema: z.ZodType<SoftwareArtifact> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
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
  })
  .transform(d => ({
    name: d.name,
    owner: d.owner,
    createTime: d.create_time,
    createdBy: d.created_by,
    updateTime: d.update_time,
    updatedBy: d.updated_by,
  }));

export const unmarshalSoftwareArtifactVersionSchema: z.ZodType<SoftwareArtifactVersion> =
  z
    .object({
      digest: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      image_acceleration_details: z
        .lazy(() => unmarshalImageAccelerationDetailSchema)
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
    })
    .transform(d => ({
      digest: d.digest,
      name: d.name,
      tags: d.tags,
      imageAccelerationDetails: d.image_acceleration_details,
      createTime: d.create_time,
      createdBy: d.created_by,
      updateTime: d.update_time,
      updatedBy: d.updated_by,
    }));

export const unmarshalUpdateSoftwareArtifactRequestSchema: z.ZodType<UpdateSoftwareArtifactRequest> =
  z
    .object({
      software_artifact: z
        .lazy(() => unmarshalSoftwareArtifactSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<SoftwareArtifact>(
            s,
            softwareArtifactFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      softwareArtifact: d.software_artifact,
      updateMask: d.update_mask,
    }));

export const marshalDeleteSoftwareArtifactRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    force: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    force: d.force,
  }));

export const marshalDeleteSoftwareArtifactVersionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetSoftwareArtifactRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetSoftwareArtifactVersionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalImageAccelerationDetailSchema: z.ZodType = z
  .object({
    status: z.string().optional(),
  })
  .transform(d => ({
    status: d.status,
  }));

export const marshalListSoftwareArtifactVersionsRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListSoftwareArtifactVersionsResponseSchema: z.ZodType = z
  .object({
    softwareArtifactVersions: z
      .array(z.lazy(() => marshalSoftwareArtifactVersionSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    software_artifact_versions: d.softwareArtifactVersions,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSoftwareArtifactsRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListSoftwareArtifactsResponseSchema: z.ZodType = z
  .object({
    softwareArtifacts: z
      .array(z.lazy(() => marshalSoftwareArtifactSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    software_artifacts: d.softwareArtifacts,
    next_page_token: d.nextPageToken,
  }));

export const marshalResolveSoftwareArtifactVersionRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    alias: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    alias: d.alias,
  }));

export const marshalResolveSoftwareArtifactVersionResponseSchema: z.ZodType = z
  .object({
    softwareArtifactVersion: z
      .lazy(() => marshalSoftwareArtifactVersionSchema)
      .optional(),
  })
  .transform(d => ({
    software_artifact_version: d.softwareArtifactVersion,
  }));

export const marshalSoftwareArtifactSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    owner: z.string().optional(),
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
  })
  .transform(d => ({
    name: d.name,
    owner: d.owner,
    create_time: d.createTime,
    created_by: d.createdBy,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
  }));

export const marshalSoftwareArtifactVersionSchema: z.ZodType = z
  .object({
    digest: z.string().optional(),
    name: z.string().optional(),
    tags: z.array(z.string()).optional(),
    imageAccelerationDetails: z
      .lazy(() => marshalImageAccelerationDetailSchema)
      .optional(),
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
  })
  .transform(d => ({
    digest: d.digest,
    name: d.name,
    tags: d.tags,
    image_acceleration_details: d.imageAccelerationDetails,
    create_time: d.createTime,
    created_by: d.createdBy,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
  }));

export const marshalUpdateSoftwareArtifactRequestSchema: z.ZodType = z
  .object({
    softwareArtifact: z.lazy(() => marshalSoftwareArtifactSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    software_artifact: d.softwareArtifact,
    update_mask: d.updateMask,
  }));

const softwareArtifactFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  createdBy: {wire: 'created_by'},
  name: {wire: 'name'},
  owner: {wire: 'owner'},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by'},
};

export function softwareArtifactFieldMask(
  ...paths: string[]
): FieldMask<SoftwareArtifact> {
  return FieldMask.build<SoftwareArtifact>(
    paths,
    softwareArtifactFieldMaskSchema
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

/** Converts DeleteSoftwareArtifactRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSoftwareArtifactRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSoftwareArtifactRequest): string =>
    jsonBigint.stringify(
      marshalDeleteSoftwareArtifactRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSoftwareArtifactRequest =>
    unmarshalDeleteSoftwareArtifactRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSoftwareArtifactVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSoftwareArtifactVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSoftwareArtifactVersionRequest): string =>
    jsonBigint.stringify(
      marshalDeleteSoftwareArtifactVersionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSoftwareArtifactVersionRequest =>
    unmarshalDeleteSoftwareArtifactVersionRequestSchema.parse(parseJson(json)),
};

/** Converts GetSoftwareArtifactRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSoftwareArtifactRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSoftwareArtifactRequest): string =>
    jsonBigint.stringify(
      marshalGetSoftwareArtifactRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSoftwareArtifactRequest =>
    unmarshalGetSoftwareArtifactRequestSchema.parse(parseJson(json)),
};

/** Converts GetSoftwareArtifactVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSoftwareArtifactVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSoftwareArtifactVersionRequest): string =>
    jsonBigint.stringify(
      marshalGetSoftwareArtifactVersionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSoftwareArtifactVersionRequest =>
    unmarshalGetSoftwareArtifactVersionRequestSchema.parse(parseJson(json)),
};

/** Converts ImageAccelerationDetail messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ImageAccelerationDetail = {
  /** Returns the JSON of the message. */
  toJson: (message: ImageAccelerationDetail): string =>
    jsonBigint.stringify(marshalImageAccelerationDetailSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ImageAccelerationDetail =>
    unmarshalImageAccelerationDetailSchema.parse(parseJson(json)),
};

/** Converts ListSoftwareArtifactVersionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSoftwareArtifactVersionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSoftwareArtifactVersionsRequest): string =>
    jsonBigint.stringify(
      marshalListSoftwareArtifactVersionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSoftwareArtifactVersionsRequest =>
    unmarshalListSoftwareArtifactVersionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSoftwareArtifactVersionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSoftwareArtifactVersionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSoftwareArtifactVersionsResponse): string =>
    jsonBigint.stringify(
      marshalListSoftwareArtifactVersionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSoftwareArtifactVersionsResponse =>
    unmarshalListSoftwareArtifactVersionsResponseSchema.parse(parseJson(json)),
};

/** Converts ListSoftwareArtifactsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSoftwareArtifactsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSoftwareArtifactsRequest): string =>
    jsonBigint.stringify(
      marshalListSoftwareArtifactsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSoftwareArtifactsRequest =>
    unmarshalListSoftwareArtifactsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSoftwareArtifactsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSoftwareArtifactsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSoftwareArtifactsResponse): string =>
    jsonBigint.stringify(
      marshalListSoftwareArtifactsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSoftwareArtifactsResponse =>
    unmarshalListSoftwareArtifactsResponseSchema.parse(parseJson(json)),
};

/** Converts ResolveSoftwareArtifactVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolveSoftwareArtifactVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolveSoftwareArtifactVersionRequest): string =>
    jsonBigint.stringify(
      marshalResolveSoftwareArtifactVersionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolveSoftwareArtifactVersionRequest =>
    unmarshalResolveSoftwareArtifactVersionRequestSchema.parse(parseJson(json)),
};

/** Converts ResolveSoftwareArtifactVersionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ResolveSoftwareArtifactVersionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ResolveSoftwareArtifactVersionResponse): string =>
    jsonBigint.stringify(
      marshalResolveSoftwareArtifactVersionResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ResolveSoftwareArtifactVersionResponse =>
    unmarshalResolveSoftwareArtifactVersionResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts SoftwareArtifact messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SoftwareArtifact = {
  /** Returns the JSON of the message. */
  toJson: (message: SoftwareArtifact): string =>
    jsonBigint.stringify(marshalSoftwareArtifactSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SoftwareArtifact =>
    unmarshalSoftwareArtifactSchema.parse(parseJson(json)),
};

/** Converts SoftwareArtifactVersion messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SoftwareArtifactVersion = {
  /** Returns the JSON of the message. */
  toJson: (message: SoftwareArtifactVersion): string =>
    jsonBigint.stringify(marshalSoftwareArtifactVersionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SoftwareArtifactVersion =>
    unmarshalSoftwareArtifactVersionSchema.parse(parseJson(json)),
};

/** Converts UpdateSoftwareArtifactRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSoftwareArtifactRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSoftwareArtifactRequest): string =>
    jsonBigint.stringify(
      marshalUpdateSoftwareArtifactRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSoftwareArtifactRequest =>
    unmarshalUpdateSoftwareArtifactRequestSchema.parse(parseJson(json)),
};
