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

export interface AddBlockRequest {
  /** The handle on an open stream. */
  handle?: bigint | undefined;
  /** The base64-encoded data to append to the stream. This has a limit of 1 MB. */
  data?: Uint8Array | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AddBlockResponse {}

export interface CloseRequest {
  /** The handle on an open stream. */
  handle?: bigint | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CloseResponse {}

/** Create a directory */
export interface CreateDirectoryRequest {
  /** The absolute path of a directory. */
  directoryPath?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CreateDirectoryResponse {}

export interface CreateRequest {
  /** The path of the new file. The path should be the absolute DBFS path. */
  path?: string | undefined;
  /** The flag that specifies whether to overwrite existing file/files. */
  overwrite?: boolean | undefined;
}

export interface CreateResponse {
  /** Handle which should subsequently be passed into the AddBlock and Close calls when writing to a file through a stream. */
  handle?: bigint | undefined;
}

/** Delete a directory */
export interface DeleteDirectoryRequest {
  /** The absolute path of a directory. */
  directoryPath?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteDirectoryResponse {}

/** Delete a file */
export interface DeleteFileRequest {
  /** The absolute path of the file. */
  filePath?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteFileResponse {}

export interface DeleteRequest {
  /** The path of the file or directory to delete. The path should be the absolute DBFS path. */
  path?: string | undefined;
  /** Whether or not to recursively delete the directory's contents. Deleting empty directories can be done without providing the recursive flag. */
  recursive?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteResponse {}

export interface DirectoryEntry {
  /** The length of the file in bytes. This field is omitted for directories. */
  fileSize?: number | undefined;
  /** True if the path is a directory. */
  isDirectory?: boolean | undefined;
  /**
   * Last modification time of the file in milliseconds since the Unix epoch. This field is omitted
   * for directories.
   */
  lastModified?: number | undefined;
  /** The name of the file or directory. This is the last component of the path. */
  name?: string | undefined;
  /** The absolute path of the file or directory. */
  path?: string | undefined;
}

/** Download a file */
export interface DownloadFileRequest {
  /** The absolute path of the file. */
  filePath?: string | undefined;
  /**
   * The range of bytes to retrieve.
   * The range is inclusive and zero-based, see
   * [RFC 9110](https://datatracker.ietf.org/doc/html/rfc9110#name-range) for further details.
   */
  range?: string | undefined;
  /**
   * Download the file only if it has not been modified since the specified timestamp.
   * If it has, a 412 Precondition Failed error will be returned.
   * See [RFC 9110](https://datatracker.ietf.org/doc/html/rfc9110#name-if-unmodified-since) for further details.
   */
  ifUnmodifiedSince?: string | undefined;
}

export interface DownloadFileResponse {
  /** The length of the HTTP response body in bytes. */
  contentLength?: bigint | undefined;
  contentType?: string | undefined;
  contents?: ReadableStream | undefined;
  /** The last modified time of the file in HTTP-date (RFC 7231) format. */
  lastModified?: string | undefined;
}

/** Stores the attributes of a file or directory. */
export interface FileInfo {
  /** The absolute path of the file or directory. */
  path?: string | undefined;
  /** True if the path is a directory. */
  isDir?: boolean | undefined;
  /** The length of the file in bytes. Set to 0 for directories. */
  fileSize?: bigint | undefined;
  /** Last modification time of given file in milliseconds since epoch. */
  modificationTime?: bigint | undefined;
}

/** Get directory metadata */
export interface GetDirectoryMetadataRequest {
  /** The absolute path of a directory. */
  directoryPath?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetDirectoryMetadataResponse {}

/** Get file metadata */
export interface GetFileMetadataRequest {
  /** The absolute path of the file. */
  filePath?: string | undefined;
  /**
   * The range of bytes to retrieve.
   * The range is inclusive and zero-based, see
   * [RFC 9110](https://datatracker.ietf.org/doc/html/rfc9110#name-range) for further details.
   */
  range?: string | undefined;
  /**
   * Download the file only if it has not been modified since the specified timestamp.
   * If it has, a 412 Precondition Failed error will be returned.
   * See [RFC 9110](https://datatracker.ietf.org/doc/html/rfc9110#name-if-unmodified-since) for further details.
   */
  ifUnmodifiedSince?: string | undefined;
}

export interface GetFileMetadataResponse {
  /** The length of the HTTP response body in bytes. */
  contentLength?: bigint | undefined;
  contentType?: string | undefined;
  /** The last modified time of the file in HTTP-date (RFC 7231) format. */
  lastModified?: string | undefined;
}

export interface GetStatusRequest {
  /** The path of the file or directory. The path should be the absolute DBFS path. */
  path?: string | undefined;
}

export interface GetStatusResponse {
  /** The absolute path of the file or directory. */
  path?: string | undefined;
  /** True if the path is a directory. */
  isDir?: boolean | undefined;
  /** The length of the file in bytes. Set to 0 for directories. */
  fileSize?: bigint | undefined;
  /** Last modification time of given file in milliseconds since epoch. */
  modificationTime?: bigint | undefined;
}

/** List directory contents */
export interface ListDirectoryContentsRequest {
  /** The absolute path of a directory. */
  directoryPath?: string | undefined;
  /**
   * The maximum number of directory entries to return. The response may contain fewer
   * entries. If the response contains a `next_page_token`, there may be more entries,
   * even if fewer than `page_size` entries are in the response.
   *
   * We recommend not to set this value unless you are intentionally listing less than
   * the complete directory contents.
   *
   * If unspecified, at most 1000 directory entries will be returned.
   * The maximum value is 1000. Values above 1000 will be coerced to 1000.
   */
  pageSize?: bigint | undefined;
  /**
   * An opaque page token which was the `next_page_token` in the response of the previous
   * request to list the contents of this directory. Provide this token to retrieve the
   * next page of directory entries.
   * When providing a `page_token`, all other parameters provided to the request must match
   * the previous request.
   * To list all of the entries in a directory, it is necessary to continue requesting
   * pages of entries until the response contains no `next_page_token`. Note that the
   * number of entries returned must not be used to determine when the listing is complete.
   */
  pageToken?: string | undefined;
}

export interface ListDirectoryResponse {
  /** Array of DirectoryEntry. */
  contents?: DirectoryEntry[] | undefined;
  /** A token, which can be sent as `page_token` to retrieve the next page. */
  nextPageToken?: string | undefined;
}

export interface ListStatusRequest {
  /** The path of the file or directory. The path should be the absolute DBFS path. */
  path?: string | undefined;
}

export interface ListStatusResponse {
  /** A list of FileInfo's that describe contents of directory or file. See example above. */
  files?: FileInfo[] | undefined;
}

export interface MkDirsRequest {
  /** The path of the new directory. The path should be the absolute DBFS path. */
  path?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface MkDirsResponse {}

export interface MoveRequest {
  /** The source path of the file or directory. The path should be the absolute DBFS path. */
  sourcePath?: string | undefined;
  /** The destination path of the file or directory. The path should be the absolute DBFS path. */
  destinationPath?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface MoveResponse {}

export interface PutRequest {
  /** The path of the new file. The path should be the absolute DBFS path. */
  path?: string | undefined;
  /** This parameter might be absent, and instead a posted file will be used. */
  contents?: Uint8Array | undefined;
  /** The flag that specifies whether to overwrite existing file/files. */
  overwrite?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface PutResponse {}

export interface ReadRequest {
  /** The path of the file to read. The path should be the absolute DBFS path. */
  path?: string | undefined;
  /** The offset to read from in bytes. */
  offset?: bigint | undefined;
  /**
   * The number of bytes to read starting from the offset. This has a limit of 1 MB, and a default
   * value of 0.5 MB.
   */
  length?: bigint | undefined;
}

export interface ReadResponse {
  /**
   * The number of bytes read (could be less than ``length`` if we hit end of file). This refers to
   * number of bytes read in unencoded version (response data is base64-encoded).
   */
  bytesRead?: bigint | undefined;
  /** The base64-encoded contents of the file read. */
  data?: Uint8Array | undefined;
}

/** Upload a file */
export interface UploadFileRequest {
  /** The absolute path of the file. */
  filePath?: string | undefined;
  contents?: ReadableStream | undefined;
  /** If true or unspecified, an existing file will be overwritten. If false, an error will be returned if the path points to an existing file. */
  overwrite?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UploadFileResponse {}

export const unmarshalAddBlockRequestSchema: z.ZodType<AddBlockRequest> = z
  .object({
    handle: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    data: z
      .string()
      .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    handle: d.handle,
    data: d.data,
  }));

export const unmarshalAddBlockResponseSchema: z.ZodType<AddBlockResponse> =
  z.object({});

export const unmarshalCloseRequestSchema: z.ZodType<CloseRequest> = z
  .object({
    handle: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    handle: d.handle,
  }));

export const unmarshalCloseResponseSchema: z.ZodType<CloseResponse> = z.object(
  {}
);

export const unmarshalCreateDirectoryRequestSchema: z.ZodType<CreateDirectoryRequest> =
  z
    .object({
      directory_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      directoryPath: d.directory_path,
    }));

export const unmarshalCreateDirectoryResponseSchema: z.ZodType<CreateDirectoryResponse> =
  z.object({});

export const unmarshalCreateRequestSchema: z.ZodType<CreateRequest> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    overwrite: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
    overwrite: d.overwrite,
  }));

export const unmarshalCreateResponseSchema: z.ZodType<CreateResponse> = z
  .object({
    handle: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    handle: d.handle,
  }));

export const unmarshalDeleteDirectoryRequestSchema: z.ZodType<DeleteDirectoryRequest> =
  z
    .object({
      directory_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      directoryPath: d.directory_path,
    }));

export const unmarshalDeleteDirectoryResponseSchema: z.ZodType<DeleteDirectoryResponse> =
  z.object({});

export const unmarshalDeleteFileRequestSchema: z.ZodType<DeleteFileRequest> = z
  .object({
    file_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    filePath: d.file_path,
  }));

export const unmarshalDeleteFileResponseSchema: z.ZodType<DeleteFileResponse> =
  z.object({});

export const unmarshalDeleteRequestSchema: z.ZodType<DeleteRequest> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    recursive: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
    recursive: d.recursive,
  }));

export const unmarshalDeleteResponseSchema: z.ZodType<DeleteResponse> =
  z.object({});

export const unmarshalDirectoryEntrySchema: z.ZodType<DirectoryEntry> = z
  .object({
    file_size: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    is_directory: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    last_modified: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fileSize: d.file_size,
    isDirectory: d.is_directory,
    lastModified: d.last_modified,
    name: d.name,
    path: d.path,
  }));

export const unmarshalFileInfoSchema: z.ZodType<FileInfo> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    is_dir: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    file_size: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    modification_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
    isDir: d.is_dir,
    fileSize: d.file_size,
    modificationTime: d.modification_time,
  }));

export const unmarshalGetDirectoryMetadataRequestSchema: z.ZodType<GetDirectoryMetadataRequest> =
  z
    .object({
      directory_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      directoryPath: d.directory_path,
    }));

export const unmarshalGetDirectoryMetadataResponseSchema: z.ZodType<GetDirectoryMetadataResponse> =
  z.object({});

export const unmarshalGetFileMetadataResponseSchema: z.ZodType<GetFileMetadataResponse> =
  z
    .object({
      'content-length': z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      'content-type': z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      'last-modified': z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      contentLength: d['content-length'],
      contentType: d['content-type'],
      lastModified: d['last-modified'],
    }));

export const unmarshalGetStatusRequestSchema: z.ZodType<GetStatusRequest> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
  }));

export const unmarshalGetStatusResponseSchema: z.ZodType<GetStatusResponse> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    is_dir: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    file_size: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    modification_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
    isDir: d.is_dir,
    fileSize: d.file_size,
    modificationTime: d.modification_time,
  }));

export const unmarshalListDirectoryContentsRequestSchema: z.ZodType<ListDirectoryContentsRequest> =
  z
    .object({
      directory_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_size: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      directoryPath: d.directory_path,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListDirectoryResponseSchema: z.ZodType<ListDirectoryResponse> =
  z
    .object({
      contents: z
        .array(z.lazy(() => unmarshalDirectoryEntrySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      contents: d.contents,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListStatusRequestSchema: z.ZodType<ListStatusRequest> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
  }));

export const unmarshalListStatusResponseSchema: z.ZodType<ListStatusResponse> =
  z
    .object({
      files: z
        .array(z.lazy(() => unmarshalFileInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      files: d.files,
    }));

export const unmarshalMkDirsRequestSchema: z.ZodType<MkDirsRequest> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
  }));

export const unmarshalMkDirsResponseSchema: z.ZodType<MkDirsResponse> =
  z.object({});

export const unmarshalMoveRequestSchema: z.ZodType<MoveRequest> = z
  .object({
    source_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    destination_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    sourcePath: d.source_path,
    destinationPath: d.destination_path,
  }));

export const unmarshalMoveResponseSchema: z.ZodType<MoveResponse> = z.object(
  {}
);

export const unmarshalPutRequestSchema: z.ZodType<PutRequest> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    contents: z
      .string()
      .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
      .nullish()
      .transform(v => v ?? undefined),
    overwrite: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
    contents: d.contents,
    overwrite: d.overwrite,
  }));

export const unmarshalPutResponseSchema: z.ZodType<PutResponse> = z.object({});

export const unmarshalReadRequestSchema: z.ZodType<ReadRequest> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    offset: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    length: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
    offset: d.offset,
    length: d.length,
  }));

export const unmarshalReadResponseSchema: z.ZodType<ReadResponse> = z
  .object({
    bytes_read: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    data: z
      .string()
      .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    bytesRead: d.bytes_read,
    data: d.data,
  }));

export const unmarshalUploadFileResponseSchema: z.ZodType<UploadFileResponse> =
  z.object({});

export const marshalAddBlockRequestSchema: z.ZodType = z
  .object({
    handle: z.bigint().optional(),
    data: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    handle: d.handle,
    data: d.data,
  }));

export const marshalAddBlockResponseSchema: z.ZodType = z.object({});

export const marshalCloseRequestSchema: z.ZodType = z
  .object({
    handle: z.bigint().optional(),
  })
  .transform(d => ({
    handle: d.handle,
  }));

export const marshalCloseResponseSchema: z.ZodType = z.object({});

export const marshalCreateDirectoryRequestSchema: z.ZodType = z
  .object({
    directoryPath: z.string().optional(),
  })
  .transform(d => ({
    directory_path: d.directoryPath,
  }));

export const marshalCreateDirectoryResponseSchema: z.ZodType = z.object({});

export const marshalCreateRequestSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    overwrite: z.boolean().optional(),
  })
  .transform(d => ({
    path: d.path,
    overwrite: d.overwrite,
  }));

export const marshalCreateResponseSchema: z.ZodType = z
  .object({
    handle: z.bigint().optional(),
  })
  .transform(d => ({
    handle: d.handle,
  }));

export const marshalDeleteDirectoryRequestSchema: z.ZodType = z
  .object({
    directoryPath: z.string().optional(),
  })
  .transform(d => ({
    directory_path: d.directoryPath,
  }));

export const marshalDeleteDirectoryResponseSchema: z.ZodType = z.object({});

export const marshalDeleteFileRequestSchema: z.ZodType = z
  .object({
    filePath: z.string().optional(),
  })
  .transform(d => ({
    file_path: d.filePath,
  }));

export const marshalDeleteFileResponseSchema: z.ZodType = z.object({});

export const marshalDeleteRequestSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    recursive: z.boolean().optional(),
  })
  .transform(d => ({
    path: d.path,
    recursive: d.recursive,
  }));

export const marshalDeleteResponseSchema: z.ZodType = z.object({});

export const marshalDirectoryEntrySchema: z.ZodType = z
  .object({
    fileSize: z.number().int().optional(),
    isDirectory: z.boolean().optional(),
    lastModified: z.number().int().optional(),
    name: z.string().optional(),
    path: z.string().optional(),
  })
  .transform(d => ({
    file_size: d.fileSize,
    is_directory: d.isDirectory,
    last_modified: d.lastModified,
    name: d.name,
    path: d.path,
  }));

export const marshalFileInfoSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    isDir: z.boolean().optional(),
    fileSize: z.bigint().optional(),
    modificationTime: z.bigint().optional(),
  })
  .transform(d => ({
    path: d.path,
    is_dir: d.isDir,
    file_size: d.fileSize,
    modification_time: d.modificationTime,
  }));

export const marshalGetDirectoryMetadataRequestSchema: z.ZodType = z
  .object({
    directoryPath: z.string().optional(),
  })
  .transform(d => ({
    directory_path: d.directoryPath,
  }));

export const marshalGetDirectoryMetadataResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalGetStatusRequestSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
  })
  .transform(d => ({
    path: d.path,
  }));

export const marshalGetStatusResponseSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    isDir: z.boolean().optional(),
    fileSize: z.bigint().optional(),
    modificationTime: z.bigint().optional(),
  })
  .transform(d => ({
    path: d.path,
    is_dir: d.isDir,
    file_size: d.fileSize,
    modification_time: d.modificationTime,
  }));

export const marshalListDirectoryContentsRequestSchema: z.ZodType = z
  .object({
    directoryPath: z.string().optional(),
    pageSize: z.bigint().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    directory_path: d.directoryPath,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListDirectoryResponseSchema: z.ZodType = z
  .object({
    contents: z.array(z.lazy(() => marshalDirectoryEntrySchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    contents: d.contents,
    next_page_token: d.nextPageToken,
  }));

export const marshalListStatusRequestSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
  })
  .transform(d => ({
    path: d.path,
  }));

export const marshalListStatusResponseSchema: z.ZodType = z
  .object({
    files: z.array(z.lazy(() => marshalFileInfoSchema)).optional(),
  })
  .transform(d => ({
    files: d.files,
  }));

export const marshalMkDirsRequestSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
  })
  .transform(d => ({
    path: d.path,
  }));

export const marshalMkDirsResponseSchema: z.ZodType = z.object({});

export const marshalMoveRequestSchema: z.ZodType = z
  .object({
    sourcePath: z.string().optional(),
    destinationPath: z.string().optional(),
  })
  .transform(d => ({
    source_path: d.sourcePath,
    destination_path: d.destinationPath,
  }));

export const marshalMoveResponseSchema: z.ZodType = z.object({});

export const marshalPutRequestSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    contents: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
    overwrite: z.boolean().optional(),
  })
  .transform(d => ({
    path: d.path,
    contents: d.contents,
    overwrite: d.overwrite,
  }));

export const marshalPutResponseSchema: z.ZodType = z.object({});

export const marshalReadRequestSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    offset: z.bigint().optional(),
    length: z.bigint().optional(),
  })
  .transform(d => ({
    path: d.path,
    offset: d.offset,
    length: d.length,
  }));

export const marshalReadResponseSchema: z.ZodType = z
  .object({
    bytesRead: z.bigint().optional(),
    data: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    bytes_read: d.bytesRead,
    data: d.data,
  }));

export const marshalUploadFileResponseSchema: z.ZodType = z.object({});

/** Converts AddBlockRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AddBlockRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AddBlockRequest): string =>
    jsonBigint.stringify(marshalAddBlockRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AddBlockRequest =>
    unmarshalAddBlockRequestSchema.parse(parseJson(json)),
};

/** Converts AddBlockResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AddBlockResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AddBlockResponse): string =>
    jsonBigint.stringify(marshalAddBlockResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AddBlockResponse =>
    unmarshalAddBlockResponseSchema.parse(parseJson(json)),
};

/** Converts CloseRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CloseRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CloseRequest): string =>
    jsonBigint.stringify(marshalCloseRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CloseRequest =>
    unmarshalCloseRequestSchema.parse(parseJson(json)),
};

/** Converts CloseResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CloseResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CloseResponse): string =>
    jsonBigint.stringify(marshalCloseResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CloseResponse =>
    unmarshalCloseResponseSchema.parse(parseJson(json)),
};

/** Converts CreateDirectoryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateDirectoryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateDirectoryRequest): string =>
    jsonBigint.stringify(marshalCreateDirectoryRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateDirectoryRequest =>
    unmarshalCreateDirectoryRequestSchema.parse(parseJson(json)),
};

/** Converts CreateDirectoryResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateDirectoryResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateDirectoryResponse): string =>
    jsonBigint.stringify(marshalCreateDirectoryResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateDirectoryResponse =>
    unmarshalCreateDirectoryResponseSchema.parse(parseJson(json)),
};

/** Converts CreateRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRequest): string =>
    jsonBigint.stringify(marshalCreateRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRequest =>
    unmarshalCreateRequestSchema.parse(parseJson(json)),
};

/** Converts CreateResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateResponse): string =>
    jsonBigint.stringify(marshalCreateResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateResponse =>
    unmarshalCreateResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteDirectoryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteDirectoryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteDirectoryRequest): string =>
    jsonBigint.stringify(marshalDeleteDirectoryRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteDirectoryRequest =>
    unmarshalDeleteDirectoryRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteDirectoryResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteDirectoryResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteDirectoryResponse): string =>
    jsonBigint.stringify(marshalDeleteDirectoryResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteDirectoryResponse =>
    unmarshalDeleteDirectoryResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteFileRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteFileRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteFileRequest): string =>
    jsonBigint.stringify(marshalDeleteFileRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteFileRequest =>
    unmarshalDeleteFileRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteFileResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteFileResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteFileResponse): string =>
    jsonBigint.stringify(marshalDeleteFileResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteFileResponse =>
    unmarshalDeleteFileResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRequest): string =>
    jsonBigint.stringify(marshalDeleteRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRequest =>
    unmarshalDeleteRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteResponse): string =>
    jsonBigint.stringify(marshalDeleteResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteResponse =>
    unmarshalDeleteResponseSchema.parse(parseJson(json)),
};

/** Converts DirectoryEntry messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DirectoryEntry = {
  /** Returns the JSON of the message. */
  toJson: (message: DirectoryEntry): string =>
    jsonBigint.stringify(marshalDirectoryEntrySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DirectoryEntry =>
    unmarshalDirectoryEntrySchema.parse(parseJson(json)),
};

/** Converts FileInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FileInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: FileInfo): string =>
    jsonBigint.stringify(marshalFileInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FileInfo =>
    unmarshalFileInfoSchema.parse(parseJson(json)),
};

/** Converts GetDirectoryMetadataRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetDirectoryMetadataRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetDirectoryMetadataRequest): string =>
    jsonBigint.stringify(
      marshalGetDirectoryMetadataRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetDirectoryMetadataRequest =>
    unmarshalGetDirectoryMetadataRequestSchema.parse(parseJson(json)),
};

/** Converts GetDirectoryMetadataResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetDirectoryMetadataResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetDirectoryMetadataResponse): string =>
    jsonBigint.stringify(
      marshalGetDirectoryMetadataResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetDirectoryMetadataResponse =>
    unmarshalGetDirectoryMetadataResponseSchema.parse(parseJson(json)),
};

/** Converts GetStatusRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetStatusRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetStatusRequest): string =>
    jsonBigint.stringify(marshalGetStatusRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetStatusRequest =>
    unmarshalGetStatusRequestSchema.parse(parseJson(json)),
};

/** Converts GetStatusResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetStatusResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetStatusResponse): string =>
    jsonBigint.stringify(marshalGetStatusResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetStatusResponse =>
    unmarshalGetStatusResponseSchema.parse(parseJson(json)),
};

/** Converts ListDirectoryContentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDirectoryContentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDirectoryContentsRequest): string =>
    jsonBigint.stringify(
      marshalListDirectoryContentsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDirectoryContentsRequest =>
    unmarshalListDirectoryContentsRequestSchema.parse(parseJson(json)),
};

/** Converts ListDirectoryResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDirectoryResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDirectoryResponse): string =>
    jsonBigint.stringify(marshalListDirectoryResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDirectoryResponse =>
    unmarshalListDirectoryResponseSchema.parse(parseJson(json)),
};

/** Converts ListStatusRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListStatusRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListStatusRequest): string =>
    jsonBigint.stringify(marshalListStatusRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListStatusRequest =>
    unmarshalListStatusRequestSchema.parse(parseJson(json)),
};

/** Converts ListStatusResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListStatusResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListStatusResponse): string =>
    jsonBigint.stringify(marshalListStatusResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListStatusResponse =>
    unmarshalListStatusResponseSchema.parse(parseJson(json)),
};

/** Converts MkDirsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MkDirsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: MkDirsRequest): string =>
    jsonBigint.stringify(marshalMkDirsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MkDirsRequest =>
    unmarshalMkDirsRequestSchema.parse(parseJson(json)),
};

/** Converts MkDirsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MkDirsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: MkDirsResponse): string =>
    jsonBigint.stringify(marshalMkDirsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MkDirsResponse =>
    unmarshalMkDirsResponseSchema.parse(parseJson(json)),
};

/** Converts MoveRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MoveRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: MoveRequest): string =>
    jsonBigint.stringify(marshalMoveRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MoveRequest =>
    unmarshalMoveRequestSchema.parse(parseJson(json)),
};

/** Converts MoveResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MoveResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: MoveResponse): string =>
    jsonBigint.stringify(marshalMoveResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MoveResponse =>
    unmarshalMoveResponseSchema.parse(parseJson(json)),
};

/** Converts PutRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PutRequest): string =>
    jsonBigint.stringify(marshalPutRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutRequest =>
    unmarshalPutRequestSchema.parse(parseJson(json)),
};

/** Converts PutResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: PutResponse): string =>
    jsonBigint.stringify(marshalPutResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutResponse =>
    unmarshalPutResponseSchema.parse(parseJson(json)),
};

/** Converts ReadRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ReadRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ReadRequest): string =>
    jsonBigint.stringify(marshalReadRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ReadRequest =>
    unmarshalReadRequestSchema.parse(parseJson(json)),
};

/** Converts ReadResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ReadResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ReadResponse): string =>
    jsonBigint.stringify(marshalReadResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ReadResponse =>
    unmarshalReadResponseSchema.parse(parseJson(json)),
};

/** Converts UploadFileResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UploadFileResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UploadFileResponse): string =>
    jsonBigint.stringify(marshalUploadFileResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UploadFileResponse =>
    unmarshalUploadFileResponseSchema.parse(parseJson(json)),
};
