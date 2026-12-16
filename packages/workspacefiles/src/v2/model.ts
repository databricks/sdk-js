// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {Temporal} from '@js-temporal/polyfill';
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

/** The type of a workspace object. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ObjectType = {
  /** The object's type has no value in this enum yet. The object is still returned. */
  TYPE_UNSPECIFIED: 'TYPE_UNSPECIFIED',
  /** Notebook. */
  NOTEBOOK: 'NOTEBOOK',
  /** Directory. */
  DIRECTORY: 'DIRECTORY',
  /** Library. */
  LIBRARY: 'LIBRARY',
  /** File. */
  FILE: 'FILE',
  /** MLflow experiment. */
  MLFLOW_EXPERIMENT: 'MLFLOW_EXPERIMENT',
  /** AI/BI dashboard. */
  DASHBOARD: 'DASHBOARD',
  /** Symlink to another workspace path. */
  SYMLINK: 'SYMLINK',
  /** Alert. */
  ALERT: 'ALERT',
  /** Lakeflow Designer file. */
  DESIGNER_FILE: 'DESIGNER_FILE',
  /** Community connector. */
  COMMUNITY_CONNECTOR: 'COMMUNITY_CONNECTOR',
  /** Databricks Asset Bundles deployment. */
  BUNDLE_DEPLOYMENT: 'BUNDLE_DEPLOYMENT',
  /** Profile Agents project. */
  CDP_PROFILE_AGENTS: 'CDP_PROFILE_AGENTS',
} as const;
export type ObjectType =
  | (typeof ObjectType)[keyof typeof ObjectType]
  | (string & {});

/** Parameters for listing one page of the objects in a workspace directory. */
export interface ListObjectsRequest {
  /**
   * Absolute path of the directory to list, for example `/Users/user@example.com/project`. A file
   * or notebook returns `INVALID_PARAMETER_VALUE`.
   */
  parent?: string | undefined;
  /**
   * Maximum number of objects to return. If unset or 0, defaults to 100. Values above 1000 are
   * lowered to 1000, and negative values return `INVALID_PARAMETER_VALUE`. The service may return
   * fewer objects than this value, even when more pages remain.
   */
  pageSize?: number | undefined;
  /**
   * Page token from a previous ListObjects call. Provide this to retrieve the next page.
   * `parent` must match the call that returned the token.
   */
  pageToken?: string | undefined;
}

/** One page of the objects in a workspace directory, and a token for the next page. */
export interface ListObjectsResponse {
  /** Objects in the directory that the caller can read. The order is not guaranteed. */
  objects?: ObjectInfo[] | undefined;
  /** Token for the next page. Empty when there are no more objects. */
  nextPageToken?: string | undefined;
}

/** An object in a workspace directory, as returned by ListObjects. */
export interface ObjectInfo {
  /** The type of the object. */
  objectType?: ObjectType | undefined;
  /**
   * Absolute path of the object, for example `/Users/user@example.com/project/notebook`. Starts
   * with `/Workspace` when `parent` does.
   */
  path?: string | undefined;
  /** Unique identifier of the object. */
  objectId?: bigint | undefined;
  /** Time the object was created. */
  createTime?: Temporal.Instant | undefined;
  /** Time the object was last changed, including a content change, rename, or move. */
  updateTime?: Temporal.Instant | undefined;
  /** Additional metadata about the directory. Only set for objects of type `DIRECTORY`. */
  directoryInfo?: ObjectInfo_DirectoryInfo | undefined;
}

/** Additional metadata about a directory. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ObjectInfo_DirectoryInfo {
  /**
   * Whether the directory is a Git folder, whose contents are version-controlled by a remote Git
   * repository.
   */
  isGitFolder?: boolean | undefined;
}

export const unmarshalListObjectsRequestSchema: z.ZodType<ListObjectsRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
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
      parent: d.parent,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListObjectsResponseSchema: z.ZodType<ListObjectsResponse> =
  z
    .object({
      objects: z
        .array(z.lazy(() => unmarshalObjectInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      objects: d.objects,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalObjectInfoSchema: z.ZodType<ObjectInfo> = z
  .object({
    object_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    object_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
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
    directory_info: z
      .lazy(() => unmarshalObjectInfo_DirectoryInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    objectType: d.object_type,
    path: d.path,
    objectId: d.object_id,
    createTime: d.create_time,
    updateTime: d.update_time,
    directoryInfo: d.directory_info,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalObjectInfo_DirectoryInfoSchema: z.ZodType<ObjectInfo_DirectoryInfo> =
  z
    .object({
      is_git_folder: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      isGitFolder: d.is_git_folder,
    }));

export const marshalListObjectsRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListObjectsResponseSchema: z.ZodType = z
  .object({
    objects: z.array(z.lazy(() => marshalObjectInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    objects: d.objects,
    next_page_token: d.nextPageToken,
  }));

export const marshalObjectInfoSchema: z.ZodType = z
  .object({
    objectType: z.string().optional(),
    path: z.string().optional(),
    objectId: z.bigint().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    directoryInfo: z
      .lazy(() => marshalObjectInfo_DirectoryInfoSchema)
      .optional(),
  })
  .transform(d => ({
    object_type: d.objectType,
    path: d.path,
    object_id: d.objectId,
    create_time: d.createTime,
    update_time: d.updateTime,
    directory_info: d.directoryInfo,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalObjectInfo_DirectoryInfoSchema: z.ZodType = z
  .object({
    isGitFolder: z.boolean().optional(),
  })
  .transform(d => ({
    is_git_folder: d.isGitFolder,
  }));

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

/** Converts ListObjectsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListObjectsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListObjectsRequest): string =>
    jsonBigint.stringify(marshalListObjectsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListObjectsRequest =>
    unmarshalListObjectsRequestSchema.parse(parseJson(json)),
};

/** Converts ListObjectsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListObjectsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListObjectsResponse): string =>
    jsonBigint.stringify(marshalListObjectsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListObjectsResponse =>
    unmarshalListObjectsResponseSchema.parse(parseJson(json)),
};

/** Converts ObjectInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ObjectInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ObjectInfo): string =>
    jsonBigint.stringify(marshalObjectInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ObjectInfo =>
    unmarshalObjectInfoSchema.parse(parseJson(json)),
};

/** Converts ObjectInfo_DirectoryInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ObjectInfo_DirectoryInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ObjectInfo_DirectoryInfo): string =>
    jsonBigint.stringify(marshalObjectInfo_DirectoryInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ObjectInfo_DirectoryInfo =>
    unmarshalObjectInfo_DirectoryInfoSchema.parse(parseJson(json)),
};
