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

/** Terminal status of a command execution. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ExecuteCommandStatus = {
  /** Default; never set on a response. */
  EXECUTE_COMMAND_STATUS_UNSPECIFIED: 'EXECUTE_COMMAND_STATUS_UNSPECIFIED',
  /** The command exited normally, including with a nonzero exit code. */
  EXECUTE_COMMAND_STATUS_COMPLETED: 'EXECUTE_COMMAND_STATUS_COMPLETED',
  /** The command exceeded execution_timeout. */
  EXECUTE_COMMAND_STATUS_TIMED_OUT: 'EXECUTE_COMMAND_STATUS_TIMED_OUT',
  /** The command failed to start or terminated without a normal exit. */
  EXECUTE_COMMAND_STATUS_FAILED: 'EXECUTE_COMMAND_STATUS_FAILED',
} as const;
export type ExecuteCommandStatus =
  | (typeof ExecuteCommandStatus)[keyof typeof ExecuteCommandStatus]
  | (string & {});

/** Type of a sandbox filesystem entry without following its final symlink. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SandboxFileType = {
  SANDBOX_FILE_TYPE_UNSPECIFIED: 'SANDBOX_FILE_TYPE_UNSPECIFIED',
  SANDBOX_FILE_TYPE_FILE: 'SANDBOX_FILE_TYPE_FILE',
  SANDBOX_FILE_TYPE_DIRECTORY: 'SANDBOX_FILE_TYPE_DIRECTORY',
  SANDBOX_FILE_TYPE_SYMLINK: 'SANDBOX_FILE_TYPE_SYMLINK',
  SANDBOX_FILE_TYPE_OTHER: 'SANDBOX_FILE_TYPE_OTHER',
} as const;
export type SandboxFileType =
  | (typeof SandboxFileType)[keyof typeof SandboxFileType]
  | (string & {});

/**
 * Lifecycle state of a Sandbox resource. STOPPING is the transient state while the
 * sandbox is being stopped -- by a Stop request or inactivity auto-termination
 * -- and settles to STOPPED once the operation completes.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SandboxState = {
  SANDBOX_STATE_UNSPECIFIED: 'SANDBOX_STATE_UNSPECIFIED',
  SANDBOX_STATE_PENDING: 'SANDBOX_STATE_PENDING',
  SANDBOX_STATE_RUNNING: 'SANDBOX_STATE_RUNNING',
  SANDBOX_STATE_STOPPED: 'SANDBOX_STATE_STOPPED',
  SANDBOX_STATE_STOPPING: 'SANDBOX_STATE_STOPPING',
} as const;
export type SandboxState =
  | (typeof SandboxState)[keyof typeof SandboxState]
  | (string & {});

/** A single command execution. */
export interface Command {
  /** Stable identifier for this command. */
  commandId?: string | undefined;
  /** The program that was executed. */
  cmd?: string | undefined;
  /** Arguments passed to the program. */
  args?: string[] | undefined;
  /** PID of the spawned process. Absent if the process failed to start. */
  pid?: bigint | undefined;
  /** Whether the command has finished executing. */
  finished?: boolean | undefined;
  /**
   * Process exit code. Only present when finished is true and the process
   * exited normally (not killed by signal or failed to start).
   */
  exitCode?: number | undefined;
}

export interface ComputeSpec {
  /**
   * Idle time after which the sandbox is automatically stopped. Unset or 0 disables inactivity
   * auto-stop. Otherwise the minimum is 30s; shorter and negative values are rejected. Can be
   * changed on an existing sandbox with UpdateSandbox.
   */
  inactivityTimeout?: Temporal.Duration | undefined;
  /**
   * Number of vCPUs, set at creation. See
   * [compute sizes](https://docs.databricks.com/en/compute/serverless/sandbox#compute-size).
   */
  cpu?: number | undefined;
  /**
   * Memory in MiB, set at creation. See
   * [compute sizes](https://docs.databricks.com/en/compute/serverless/sandbox#compute-size).
   */
  memoryMib?: number | undefined;
}

/** Selects a sandbox directory to create and whether to create its parents. */
export interface CreateDirectoryRequest {
  /** Sandbox resource name, for example `sandboxes/my-sandbox`. */
  parent?: string | undefined;
  /** Absolute UTF-8 path of the directory. */
  path?: string | undefined;
  /**
   * Whether to create missing parent directories. Defaults to true.
   * When true, succeeds if the directory already exists.
   */
  parents?: boolean | undefined;
}

/** Confirms that the requested directory exists. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CreateDirectoryResponse {}

/** A request to create a Sandbox. */
export interface CreateSandboxRequest {
  /** The sandbox to create. An empty body creates a sandbox with the default configuration. */
  sandbox?: Sandbox | undefined;
  /**
   * Client-supplied ID that becomes the final path segment of the resource name. It must
   * start with a lowercase letter, contain only lowercase letters, digits and hyphens, end
   * with a letter or digit, and be at most 63 characters long. Values shaped like a UUID are
   * rejected.
   */
  sandboxId?: string | undefined;
}

/** Selects a sandbox path to delete and whether to delete its contents. */
export interface DeletePathRequest {
  /** Sandbox resource name, for example `sandboxes/my-sandbox`. */
  parent?: string | undefined;
  /** Absolute UTF-8 path of the entry to delete. */
  path?: string | undefined;
  /** Required for a non-empty directory. */
  recursive?: boolean | undefined;
}

/** Confirms that the requested path is absent. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeletePathResponse {}

/** A request to delete a Sandbox. */
export interface DeleteSandboxRequest {
  /** Resource name of the sandbox to delete, in the form `sandboxes/{sandbox_id}`. */
  name?: string | undefined;
}

/**
 * Parameters for a file download. Range and conditional parameters are aliases
 * for the corresponding HTTP headers.
 */
export interface DownloadFileRequest {
  /** The sandbox resource name, in the form sandboxes/{sandbox_id}. */
  parent?: string | undefined;
  /** The absolute UTF-8 path of the file inside the sandbox. */
  path?: string | undefined;
  /**
   * A single byte range, such as `bytes=0-1023` or `bytes=-1024`. Equivalent to the Range header.
   * Returns 206 for a partial download, 416 for an unsatisfiable range, or 400 for multiple ranges.
   * Invalid ranges and ranges for empty files are ignored.
   */
  range?: string | undefined;
  /**
   * A strong entity tag. A mismatch, weak entity tag, or HTTP-date causes a full download.
   * Equivalent to the If-Range header.
   */
  ifRange?: string | undefined;
  /**
   * Entity tags or *. A mismatch returns 412 Precondition Failed.
   * Equivalent to the If-Match header.
   */
  ifMatch?: string | undefined;
  /**
   * Entity tags or *. A match returns 304 Not Modified.
   * Equivalent to the If-None-Match header.
   */
  ifNoneMatch?: string | undefined;
  /**
   * An HTTP-date. Returns 304 if the file has not changed since this time.
   * Ignored when If-None-Match is present. Equivalent to the If-Modified-Since header.
   */
  ifModifiedSince?: string | undefined;
  /**
   * An HTTP-date. Returns 412 if the file has changed since this time.
   * Ignored when If-Match is present. Equivalent to the If-Unmodified-Since header.
   */
  ifUnmodifiedSince?: string | undefined;
}

/** A streamed file body and its HTTP response headers. */
export interface DownloadFileResponse {
  /** The file contents or requested byte range, as raw bytes. */
  contents?: ReadableStream | undefined;
  /** The length of the response body in bytes. */
  contentLength?: bigint | undefined;
  /** The entity tag used for conditional requests. */
  etag?: string | undefined;
  /** The modification time as an HTTP-date, when representable. */
  lastModified?: string | undefined;
  /** The returned byte range and full file length, for a partial response. */
  contentRange?: string | undefined;
  /** The supported range unit: bytes. */
  acceptRanges?: string | undefined;
  /** The media type of the response body: application/octet-stream. */
  contentType?: string | undefined;
}

export interface EnvironmentSpec {
  /**
   * The Unity Catalog container image to run the sandbox from, in the form
   * `catalog.schema.artifact:tag`, or `catalog.schema.artifact@sha256:<digest>` to pin an
   * exact version. When omitted, the sandbox runs the default sandbox image. See
   * [custom images](https://docs.databricks.com/en/compute/serverless/sandbox-custom-image).
   */
  imageUri?: string | undefined;
}

/** Request to run a command in the given sandbox and wait for it to finish. */
export interface ExecuteCommandSyncRequest {
  /**
   * Resource name of the sandbox to run the command in, in the form
   * `sandboxes/{sandbox_id}`. Bound from the URL path.
   */
  name?: string | undefined;
  /** Program to execute (e.g. `/bin/echo`). */
  cmd?: string | undefined;
  /** Arguments passed to `cmd`. */
  args?: string[] | undefined;
  /**
   * Extra environment variables for the command's process, merged over the
   * sandbox's default environment.
   */
  envs?: Record<string, string> | undefined;
  /**
   * Maximum execution duration. If omitted, the service default applies.
   * The whole request, including sandbox startup, is limited to 55 seconds.
   * Larger values are not rejected. They are lowered automatically to fit the
   * time left in that limit.
   * Expiration returns TIMED_OUT and terminates the command.
   * The execution limit is separate from transport deadlines and cleanup.
   * Zero, negative or invalid durations are rejected with INVALID_ARGUMENT.
   */
  executionTimeout?: Temporal.Duration | undefined;
}

/**
 * Result of a completed unary command execution: captured output, exit code,
 * and terminal status.
 */
export interface ExecuteCommandSyncResponse {
  /**
   * Process exit code. Unset for signal termination (e.g. TIMED_OUT) or failure
   * to start (FAILED).
   */
  exitCode?: number | undefined;
  /**
   * Terminal status of the command execution. Always set on a successful
   * response; never `EXECUTE_COMMAND_STATUS_UNSPECIFIED`.
   */
  status?: ExecuteCommandStatus | undefined;
  /**
   * Captured standard output as UTF-8 text. Invalid UTF-8 bytes are replaced
   * with the Unicode replacement character (U+FFFD).
   */
  stdout?: string | undefined;
  /** Captured standard error, with the same UTF-8 semantics as `stdout`. */
  stderr?: string | undefined;
  /** Identifier for this execution, for correlation (for example in ListCommands). */
  commandId?: string | undefined;
  /**
   * True if any output was omitted. Stdout and stderr each retain at most
   * 512 KiB, independently.
   */
  truncated?: boolean | undefined;
}

/** Selects a sandbox path for metadata inspection. */
export interface GetMetadataRequest {
  /** Sandbox resource name, for example `sandboxes/my-sandbox`. */
  parent?: string | undefined;
  /** Absolute UTF-8 path of the entry to inspect. */
  path?: string | undefined;
}

/** Contains metadata for the requested path without following its final symlink. */
export interface GetMetadataResponse {
  file?: SandboxFileInfo | undefined;
}

/** A request to retrieve a Sandbox. */
export interface GetSandboxRequest {
  /** Resource name of the sandbox to retrieve, in the form `sandboxes/{sandbox_id}`. */
  name?: string | undefined;
}

/** Identity configuration for the sandbox: the credentials/tokens it is provisioned with. */
export interface IdentitySpec {
  /**
   * API scopes for the sandbox's workspace access token, such as `sql` or `workspace`. Each scope
   * must already be in your token. The sandbox mounts `/Workspace` only if the list includes
   * `workspace`, and `/Volumes` only if it includes `unity-catalog`.
   * Supported only for Lakebox sandboxes. This setting is fixed when the sandbox is created.
   */
  apiScopes?: string[] | undefined;
}

/** Request to list tracked command executions, newest first. */
export interface ListCommandsRequest {
  /**
   * Maximum number of commands to return. The server may return fewer, even
   * when more commands remain. If unspecified or 0, the server chooses a
   * default. The server coerces larger values to its maximum. Must not be
   * negative.
   */
  pageSize?: number | undefined;
  /**
   * Page token returned by a previous ListCommands call. Use this to
   * retrieve the next page of results.
   */
  pageToken?: string | undefined;
  /** The sandbox whose commands to list, in the form `sandboxes/{sandbox_id}`. */
  parent?: string | undefined;
}

/** Response listing tracked command executions. */
export interface ListCommandsResponse {
  /** Commands in this page of results. */
  commands?: Command[] | undefined;
  /**
   * Token to retrieve the next page. Empty when there are no more results.
   * To list every command, repeat the request with `page_token` set to this
   * value until it is empty.
   */
  nextPageToken?: string | undefined;
}

/** Selects a page of immediate entries from a sandbox directory. */
export interface ListDirectoryContentsRequest {
  /** Sandbox resource name, for example `sandboxes/my-sandbox`. */
  parent?: string | undefined;
  /** Absolute UTF-8 path of the directory. */
  path?: string | undefined;
  /** The token from a prior response. Keep parent and path unchanged between pages. */
  pageToken?: string | undefined;
  /** Zero uses the default of 1000; values above 1000 are clamped to 1000. */
  pageSize?: number | undefined;
}

/**
 * Contains a page of immediate directory entries and an optional continuation token.
 * An empty token marks the final page. Pages reflect concurrent directory changes.
 */
export interface ListDirectoryContentsResponse {
  contents?: SandboxFileInfo[] | undefined;
  /** Token for the next page. Empty on the final page. */
  nextPageToken?: string | undefined;
}

/** A request to list Sandboxes. */
export interface ListSandboxesRequest {
  /**
   * Page token from the `next_page_token` of a previous ListSandboxes response. Omit it to
   * retrieve the first page.
   */
  pageToken?: string | undefined;
  /**
   * Maximum number of sandboxes to return in one page. When unset or 0 the server returns
   * up to 1000 sandboxes; values above 5000 are reduced to 5000.
   */
  pageSize?: number | undefined;
}

/** A list of Sandboxes. */
export interface ListSandboxesResponse {
  /** Sandboxes in this page of results. */
  sandboxes?: Sandbox[] | undefined;
  /** Token for retrieving the next page of results. Empty when there are no more results. */
  nextPageToken?: string | undefined;
}

/** Network configuration for the sandbox. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface NetworkSpec {}

/** Identifies the source and exact destination for a sandbox path rename. */
export interface RenamePathRequest {
  /** Sandbox resource name, for example `sandboxes/my-sandbox`. */
  parent?: string | undefined;
  /** Absolute UTF-8 path to move. */
  source?: string | undefined;
  /** Exact absolute UTF-8 destination; it must not already exist. */
  destination?: string | undefined;
}

/** Confirms that the sandbox path was renamed. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RenamePathResponse {}

/**
 * An isolated environment for running code. See
 * [Databricks Sandbox](https://docs.databricks.com/en/compute/serverless/sandbox).
 */
export interface Sandbox {
  /** Tags and other metadata associated with the sandbox. */
  metadata?: SandboxMetadata | undefined;
  /** The desired configuration of the sandbox, supplied by the caller at creation time. */
  spec?: SandboxSpec | undefined;
  /** The observed runtime state of the sandbox, populated by the server. */
  status?: SandboxStatus | undefined;
  /**
   * The sandbox resource name, in the form `sandboxes/{sandbox_id}`. Derived from
   * `sandbox_id`; any value supplied in a create or update request body is ignored.
   */
  name?: string | undefined;
  /** Output only. The creation time of the sandbox. */
  createTime?: Temporal.Instant | undefined;
  /** Output only. The last update time of the sandbox metadata and spec. */
  updateTime?: Temporal.Instant | undefined;
  /** Human-readable display label for the sandbox. At most 256 characters. */
  displayName?: string | undefined;
}

/** Metadata for a sandbox filesystem entry, describing a final symlink itself. */
export interface SandboxFileInfo {
  /** Final component of the entry's path. */
  name?: string | undefined;
  /** Absolute path of the entry. */
  path?: string | undefined;
  /** Type of the entry. A symlink is reported as a symlink, not as the type of its target. */
  fileType?: SandboxFileType | undefined;
  /** Size of the entry in bytes. */
  size?: bigint | undefined;
  /** Permission bits of the entry as an integer, for example 420 for `0644`. */
  mode?: number | undefined;
  /** Type and permissions in `ls -l` form, for example `-rw-r--r--`. */
  permissions?: string | undefined;
  /** Name of the owning user, or the numeric user ID when the sandbox has no name for it. */
  owner?: string | undefined;
  /** Name of the owning group, or the numeric group ID when the sandbox has no name for it. */
  group?: string | undefined;
  /**
   * Last modification time of the entry itself, not of a symlink's target. Nanosecond precision
   * is preserved on the wire.
   */
  modifyTime?: Temporal.Instant | undefined;
  /** Target of a symlink, as stored in the link. Set only for symlinks. */
  symlinkTarget?: string | undefined;
}

/** Metadata associated with a sandbox. */
export interface SandboxMetadata {
  /**
   * Key-value tags associated with the sandbox. Supports up to 54 tags. Keys must be between
   * 1 and 512 characters, and values must not exceed 256 characters.
   */
  customTags?: Record<string, string> | undefined;
}

export interface SandboxSpec {
  /** Compute settings requested for the sandbox, such as the inactivity timeout. */
  compute?: ComputeSpec | undefined;
  /** Software environment for the sandbox, such as the container image it runs. */
  environment?: EnvironmentSpec | undefined;
  /** Network configuration requested for the sandbox. */
  network?: NetworkSpec | undefined;
  /** Persistence configuration requested for the sandbox at creation time. */
  storage?: StorageSpec | undefined;
  /**
   * The sandbox's <Databricks> credentials. Omit this field to give the sandbox a workspace access
   * token with your permissions. List `api_scopes` to limit that token to specific APIs. Set it
   * with no `api_scopes` for a sandbox with no <Databricks> credentials.
   * This setting is fixed when the sandbox is created.
   */
  identity?: IdentitySpec | undefined;
}

export interface SandboxStatus {
  /** The current lifecycle state of the sandbox. */
  state?: SandboxState | undefined;
}

/** A request to start a Sandbox. */
export interface StartSandboxRequest {
  /** Resource name of the sandbox to start, in the form `sandboxes/{sandbox_id}`. */
  name?: string | undefined;
}

/** A request to stop a Sandbox. */
export interface StopSandboxRequest {
  /** Resource name of the sandbox to stop, in the form `sandboxes/{sandbox_id}`. */
  name?: string | undefined;
}

/** Storage configuration for the sandbox. */
export interface StorageSpec {
  /**
   * Whether the home directory persists when the sandbox stops. Set at creation.
   * See [storage](https://docs.databricks.com/en/compute/serverless/sandbox#storage).
   */
  persistenceEnabled?: boolean | undefined;
}

/** A request to update mutable fields on a Sandbox. */
export interface UpdateSandboxRequest {
  /** Resource name of the sandbox to update, in the form `sandboxes/{sandbox_id}`. */
  name?: string | undefined;
  /**
   * The Sandbox resource carrying new field values. Only fields named in
   * `update_mask` are read; unmasked fields are ignored.
   */
  sandbox?: Sandbox | undefined;
  /**
   * Field paths to update. Must be a non-empty subset of:
   * - display_name
   * - spec.compute.inactivity_timeout
   * Any other path returns INVALID_PARAMETER_VALUE.
   */
  updateMask?: FieldMask<Sandbox> | undefined;
}

/** Parameters and streamed HTTP body for a whole-file upload. */
export interface UploadFileRequest {
  /** The sandbox resource name, in the form sandboxes/{sandbox_id}. */
  parent?: string | undefined;
  /** The absolute UTF-8 destination path inside the sandbox. */
  path?: string | undefined;
  /** The file contents as raw bytes. An empty body creates an empty file. */
  contents?: ReadableStream | undefined;
  /**
   * Whether to replace an existing file. Defaults to true.
   * When false, an existing destination returns 412 Precondition Failed.
   * Equivalent to `If-None-Match: *`; conflicting options return 400.
   */
  overwrite?: boolean | undefined;
}

/** A successful upload returns no response body. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UploadFileResponse {}

export const unmarshalCommandSchema: z.ZodType<Command> = z
  .object({
    command_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cmd: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    args: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    pid: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    finished: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    exit_code: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    commandId: d.command_id,
    cmd: d.cmd,
    args: d.args,
    pid: d.pid,
    finished: d.finished,
    exitCode: d.exit_code,
  }));

export const unmarshalComputeSpecSchema: z.ZodType<ComputeSpec> = z
  .object({
    inactivity_timeout: z
      .string()
      .transform(s =>
        Temporal.Duration.from(
          s.startsWith('-')
            ? '-PT' + s.slice(1).toUpperCase()
            : 'PT' + s.toUpperCase()
        )
      )
      .nullish()
      .transform(v => v ?? undefined),
    cpu: z
      .union([z.number(), z.bigint()])
      .transform(v => Number(v))
      .nullish()
      .transform(v => v ?? undefined),
    memory_mib: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    inactivityTimeout: d.inactivity_timeout,
    cpu: d.cpu,
    memoryMib: d.memory_mib,
  }));

export const unmarshalCreateDirectoryRequestSchema: z.ZodType<CreateDirectoryRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parents: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      path: d.path,
      parents: d.parents,
    }));

export const unmarshalCreateDirectoryResponseSchema: z.ZodType<CreateDirectoryResponse> =
  z.object({});

export const unmarshalCreateSandboxRequestSchema: z.ZodType<CreateSandboxRequest> =
  z
    .object({
      sandbox: z
        .lazy(() => unmarshalSandboxSchema)
        .nullish()
        .transform(v => v ?? undefined),
      sandbox_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sandbox: d.sandbox,
      sandboxId: d.sandbox_id,
    }));

export const unmarshalDeletePathRequestSchema: z.ZodType<DeletePathRequest> = z
  .object({
    parent: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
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
    parent: d.parent,
    path: d.path,
    recursive: d.recursive,
  }));

export const unmarshalDeletePathResponseSchema: z.ZodType<DeletePathResponse> =
  z.object({});

export const unmarshalDeleteSandboxRequestSchema: z.ZodType<DeleteSandboxRequest> =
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

export const unmarshalDownloadFileRequestSchema: z.ZodType<DownloadFileRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      byte_range: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      if_range: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      if_match: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      if_none_match: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      if_modified_since: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      if_unmodified_since: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      path: d.path,
      range: d.byte_range,
      ifRange: d.if_range,
      ifMatch: d.if_match,
      ifNoneMatch: d.if_none_match,
      ifModifiedSince: d.if_modified_since,
      ifUnmodifiedSince: d.if_unmodified_since,
    }));

export const unmarshalEnvironmentSpecSchema: z.ZodType<EnvironmentSpec> = z
  .object({
    image_uri: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    imageUri: d.image_uri,
  }));

export const unmarshalExecuteCommandSyncRequestSchema: z.ZodType<ExecuteCommandSyncRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      cmd: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      args: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      envs: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      execution_timeout: z
        .string()
        .transform(s =>
          Temporal.Duration.from(
            s.startsWith('-')
              ? '-PT' + s.slice(1).toUpperCase()
              : 'PT' + s.toUpperCase()
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      cmd: d.cmd,
      args: d.args,
      envs: d.envs,
      executionTimeout: d.execution_timeout,
    }));

export const unmarshalExecuteCommandSyncResponseSchema: z.ZodType<ExecuteCommandSyncResponse> =
  z
    .object({
      exit_code: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      stdout: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      stderr: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      command_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      truncated: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      exitCode: d.exit_code,
      status: d.status,
      stdout: d.stdout,
      stderr: d.stderr,
      commandId: d.command_id,
      truncated: d.truncated,
    }));

export const unmarshalGetMetadataRequestSchema: z.ZodType<GetMetadataRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      path: d.path,
    }));

export const unmarshalGetMetadataResponseSchema: z.ZodType<GetMetadataResponse> =
  z
    .object({
      file: z
        .lazy(() => unmarshalSandboxFileInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      file: d.file,
    }));

export const unmarshalGetSandboxRequestSchema: z.ZodType<GetSandboxRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalIdentitySpecSchema: z.ZodType<IdentitySpec> = z
  .object({
    api_scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    apiScopes: d.api_scopes,
  }));

export const unmarshalListCommandsRequestSchema: z.ZodType<ListCommandsRequest> =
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
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageSize: d.page_size,
      pageToken: d.page_token,
      parent: d.parent,
    }));

export const unmarshalListCommandsResponseSchema: z.ZodType<ListCommandsResponse> =
  z
    .object({
      commands: z
        .array(z.lazy(() => unmarshalCommandSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      commands: d.commands,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListDirectoryContentsRequestSchema: z.ZodType<ListDirectoryContentsRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      path: z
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
      path: d.path,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListDirectoryContentsResponseSchema: z.ZodType<ListDirectoryContentsResponse> =
  z
    .object({
      contents: z
        .array(z.lazy(() => unmarshalSandboxFileInfoSchema))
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

export const unmarshalListSandboxesRequestSchema: z.ZodType<ListSandboxesRequest> =
  z
    .object({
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
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListSandboxesResponseSchema: z.ZodType<ListSandboxesResponse> =
  z
    .object({
      sandboxes: z
        .array(z.lazy(() => unmarshalSandboxSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sandboxes: d.sandboxes,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalNetworkSpecSchema: z.ZodType<NetworkSpec> = z.object({});

export const unmarshalRenamePathRequestSchema: z.ZodType<RenamePathRequest> = z
  .object({
    parent: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    destination: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    parent: d.parent,
    source: d.source,
    destination: d.destination,
  }));

export const unmarshalRenamePathResponseSchema: z.ZodType<RenamePathResponse> =
  z.object({});

export const unmarshalSandboxSchema: z.ZodType<Sandbox> = z
  .object({
    metadata: z
      .lazy(() => unmarshalSandboxMetadataSchema)
      .nullish()
      .transform(v => v ?? undefined),
    spec: z
      .lazy(() => unmarshalSandboxSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .lazy(() => unmarshalSandboxStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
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
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    metadata: d.metadata,
    spec: d.spec,
    status: d.status,
    name: d.name,
    createTime: d.create_time,
    updateTime: d.update_time,
    displayName: d.display_name,
  }));

export const unmarshalSandboxFileInfoSchema: z.ZodType<SandboxFileInfo> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    file_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    size: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    mode: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    permissions: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    group: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    modify_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    symlink_target: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    path: d.path,
    fileType: d.file_type,
    size: d.size,
    mode: d.mode,
    permissions: d.permissions,
    owner: d.owner,
    group: d.group,
    modifyTime: d.modify_time,
    symlinkTarget: d.symlink_target,
  }));

export const unmarshalSandboxMetadataSchema: z.ZodType<SandboxMetadata> = z
  .object({
    custom_tags: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    customTags: d.custom_tags,
  }));

export const unmarshalSandboxSpecSchema: z.ZodType<SandboxSpec> = z
  .object({
    compute: z
      .lazy(() => unmarshalComputeSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    environment: z
      .lazy(() => unmarshalEnvironmentSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    network: z
      .lazy(() => unmarshalNetworkSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    storage: z
      .lazy(() => unmarshalStorageSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    identity: z
      .lazy(() => unmarshalIdentitySpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    compute: d.compute,
    environment: d.environment,
    network: d.network,
    storage: d.storage,
    identity: d.identity,
  }));

export const unmarshalSandboxStatusSchema: z.ZodType<SandboxStatus> = z
  .object({
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    state: d.state,
  }));

export const unmarshalStartSandboxRequestSchema: z.ZodType<StartSandboxRequest> =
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

export const unmarshalStopSandboxRequestSchema: z.ZodType<StopSandboxRequest> =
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

export const unmarshalStorageSpecSchema: z.ZodType<StorageSpec> = z
  .object({
    persistence_enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    persistenceEnabled: d.persistence_enabled,
  }));

export const unmarshalUpdateSandboxRequestSchema: z.ZodType<UpdateSandboxRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sandbox: z
        .lazy(() => unmarshalSandboxSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Sandbox>(s, sandboxFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      sandbox: d.sandbox,
      updateMask: d.update_mask,
    }));

export const unmarshalUploadFileResponseSchema: z.ZodType<UploadFileResponse> =
  z.object({});

export const marshalCommandSchema: z.ZodType = z
  .object({
    commandId: z.string().optional(),
    cmd: z.string().optional(),
    args: z.array(z.string()).optional(),
    pid: z.bigint().optional(),
    finished: z.boolean().optional(),
    exitCode: z.number().int().optional(),
  })
  .transform(d => ({
    command_id: d.commandId,
    cmd: d.cmd,
    args: d.args,
    pid: d.pid,
    finished: d.finished,
    exit_code: d.exitCode,
  }));

export const marshalComputeSpecSchema: z.ZodType = z
  .object({
    inactivityTimeout: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    cpu: z.number().optional(),
    memoryMib: z.number().int().optional(),
  })
  .transform(d => ({
    inactivity_timeout: d.inactivityTimeout,
    cpu: d.cpu,
    memory_mib: d.memoryMib,
  }));

export const marshalCreateDirectoryRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    path: z.string().optional(),
    parents: z.boolean().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    path: d.path,
    parents: d.parents,
  }));

export const marshalCreateDirectoryResponseSchema: z.ZodType = z.object({});

export const marshalCreateSandboxRequestSchema: z.ZodType = z
  .object({
    sandbox: z.lazy(() => marshalSandboxSchema).optional(),
    sandboxId: z.string().optional(),
  })
  .transform(d => ({
    sandbox: d.sandbox,
    sandbox_id: d.sandboxId,
  }));

export const marshalDeletePathRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    path: z.string().optional(),
    recursive: z.boolean().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    path: d.path,
    recursive: d.recursive,
  }));

export const marshalDeletePathResponseSchema: z.ZodType = z.object({});

export const marshalDeleteSandboxRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDownloadFileRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    path: z.string().optional(),
    range: z.string().optional(),
    ifRange: z.string().optional(),
    ifMatch: z.string().optional(),
    ifNoneMatch: z.string().optional(),
    ifModifiedSince: z.string().optional(),
    ifUnmodifiedSince: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    path: d.path,
    byte_range: d.range,
    if_range: d.ifRange,
    if_match: d.ifMatch,
    if_none_match: d.ifNoneMatch,
    if_modified_since: d.ifModifiedSince,
    if_unmodified_since: d.ifUnmodifiedSince,
  }));

export const marshalEnvironmentSpecSchema: z.ZodType = z
  .object({
    imageUri: z.string().optional(),
  })
  .transform(d => ({
    image_uri: d.imageUri,
  }));

export const marshalExecuteCommandSyncRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    cmd: z.string().optional(),
    args: z.array(z.string()).optional(),
    envs: z.record(z.string(), z.string()).optional(),
    executionTimeout: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    cmd: d.cmd,
    args: d.args,
    envs: d.envs,
    execution_timeout: d.executionTimeout,
  }));

export const marshalExecuteCommandSyncResponseSchema: z.ZodType = z
  .object({
    exitCode: z.number().int().optional(),
    status: z.string().optional(),
    stdout: z.string().optional(),
    stderr: z.string().optional(),
    commandId: z.string().optional(),
    truncated: z.boolean().optional(),
  })
  .transform(d => ({
    exit_code: d.exitCode,
    status: d.status,
    stdout: d.stdout,
    stderr: d.stderr,
    command_id: d.commandId,
    truncated: d.truncated,
  }));

export const marshalGetMetadataRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    path: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    path: d.path,
  }));

export const marshalGetMetadataResponseSchema: z.ZodType = z
  .object({
    file: z.lazy(() => marshalSandboxFileInfoSchema).optional(),
  })
  .transform(d => ({
    file: d.file,
  }));

export const marshalGetSandboxRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalIdentitySpecSchema: z.ZodType = z
  .object({
    apiScopes: z.array(z.string()).optional(),
  })
  .transform(d => ({
    api_scopes: d.apiScopes,
  }));

export const marshalListCommandsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    parent: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
    parent: d.parent,
  }));

export const marshalListCommandsResponseSchema: z.ZodType = z
  .object({
    commands: z.array(z.lazy(() => marshalCommandSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    commands: d.commands,
    next_page_token: d.nextPageToken,
  }));

export const marshalListDirectoryContentsRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    path: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    path: d.path,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListDirectoryContentsResponseSchema: z.ZodType = z
  .object({
    contents: z.array(z.lazy(() => marshalSandboxFileInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    contents: d.contents,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSandboxesRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListSandboxesResponseSchema: z.ZodType = z
  .object({
    sandboxes: z.array(z.lazy(() => marshalSandboxSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    sandboxes: d.sandboxes,
    next_page_token: d.nextPageToken,
  }));

export const marshalNetworkSpecSchema: z.ZodType = z.object({});

export const marshalRenamePathRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    source: z.string().optional(),
    destination: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    source: d.source,
    destination: d.destination,
  }));

export const marshalRenamePathResponseSchema: z.ZodType = z.object({});

export const marshalSandboxSchema: z.ZodType = z
  .object({
    metadata: z.lazy(() => marshalSandboxMetadataSchema).optional(),
    spec: z.lazy(() => marshalSandboxSpecSchema).optional(),
    status: z.lazy(() => marshalSandboxStatusSchema).optional(),
    name: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    displayName: z.string().optional(),
  })
  .transform(d => ({
    metadata: d.metadata,
    spec: d.spec,
    status: d.status,
    name: d.name,
    create_time: d.createTime,
    update_time: d.updateTime,
    display_name: d.displayName,
  }));

export const marshalSandboxFileInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    path: z.string().optional(),
    fileType: z.string().optional(),
    size: z.bigint().optional(),
    mode: z.number().int().optional(),
    permissions: z.string().optional(),
    owner: z.string().optional(),
    group: z.string().optional(),
    modifyTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    symlinkTarget: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    path: d.path,
    file_type: d.fileType,
    size: d.size,
    mode: d.mode,
    permissions: d.permissions,
    owner: d.owner,
    group: d.group,
    modify_time: d.modifyTime,
    symlink_target: d.symlinkTarget,
  }));

export const marshalSandboxMetadataSchema: z.ZodType = z
  .object({
    customTags: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    custom_tags: d.customTags,
  }));

export const marshalSandboxSpecSchema: z.ZodType = z
  .object({
    compute: z.lazy(() => marshalComputeSpecSchema).optional(),
    environment: z.lazy(() => marshalEnvironmentSpecSchema).optional(),
    network: z.lazy(() => marshalNetworkSpecSchema).optional(),
    storage: z.lazy(() => marshalStorageSpecSchema).optional(),
    identity: z.lazy(() => marshalIdentitySpecSchema).optional(),
  })
  .transform(d => ({
    compute: d.compute,
    environment: d.environment,
    network: d.network,
    storage: d.storage,
    identity: d.identity,
  }));

export const marshalSandboxStatusSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
  })
  .transform(d => ({
    state: d.state,
  }));

export const marshalStartSandboxRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalStopSandboxRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalStorageSpecSchema: z.ZodType = z
  .object({
    persistenceEnabled: z.boolean().optional(),
  })
  .transform(d => ({
    persistence_enabled: d.persistenceEnabled,
  }));

export const marshalUpdateSandboxRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    sandbox: z.lazy(() => marshalSandboxSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    sandbox: d.sandbox,
    update_mask: d.updateMask,
  }));

export const marshalUploadFileResponseSchema: z.ZodType = z.object({});

const computeSpecFieldMaskSchema: FieldMaskSchema = {
  cpu: {wire: 'cpu'},
  inactivityTimeout: {wire: 'inactivity_timeout'},
  memoryMib: {wire: 'memory_mib'},
};

const environmentSpecFieldMaskSchema: FieldMaskSchema = {
  imageUri: {wire: 'image_uri'},
};

const identitySpecFieldMaskSchema: FieldMaskSchema = {
  apiScopes: {wire: 'api_scopes'},
};

const networkSpecFieldMaskSchema: FieldMaskSchema = {};

const sandboxFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  displayName: {wire: 'display_name'},
  metadata: {wire: 'metadata', children: () => sandboxMetadataFieldMaskSchema},
  name: {wire: 'name'},
  spec: {wire: 'spec', children: () => sandboxSpecFieldMaskSchema},
  status: {wire: 'status', children: () => sandboxStatusFieldMaskSchema},
  updateTime: {wire: 'update_time'},
};

export function sandboxFieldMask(...paths: string[]): FieldMask<Sandbox> {
  return FieldMask.build<Sandbox>(paths, sandboxFieldMaskSchema);
}

const sandboxMetadataFieldMaskSchema: FieldMaskSchema = {
  customTags: {wire: 'custom_tags'},
};

const sandboxSpecFieldMaskSchema: FieldMaskSchema = {
  compute: {wire: 'compute', children: () => computeSpecFieldMaskSchema},
  environment: {
    wire: 'environment',
    children: () => environmentSpecFieldMaskSchema,
  },
  identity: {wire: 'identity', children: () => identitySpecFieldMaskSchema},
  network: {wire: 'network', children: () => networkSpecFieldMaskSchema},
  storage: {wire: 'storage', children: () => storageSpecFieldMaskSchema},
};

const sandboxStatusFieldMaskSchema: FieldMaskSchema = {
  state: {wire: 'state'},
};

const storageSpecFieldMaskSchema: FieldMaskSchema = {
  persistenceEnabled: {wire: 'persistence_enabled'},
};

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

// Returns a duration's total nanoseconds. A day counts as 24 hours, as in Temporal without
// a reference date. Throws a RangeError on years, months, or weeks, and on more seconds
// than a ProtoJSON duration holds.
export function checkDuration(d: Temporal.Duration): bigint {
  if (d.years !== 0 || d.months !== 0 || d.weeks !== 0) {
    throw new RangeError(
      `Duration ${d.toString()} has years, months, or weeks, which a JSON duration cannot hold`
    );
  }
  const nanos =
    (((BigInt(d.days) * 24n + BigInt(d.hours)) * 60n + BigInt(d.minutes)) *
      60n +
      BigInt(d.seconds)) *
      1_000_000_000n +
    BigInt(d.milliseconds) * 1_000_000n +
    BigInt(d.microseconds) * 1_000n +
    BigInt(d.nanoseconds);
  if ((nanos < 0n ? -nanos : nanos) / 1_000_000_000n > 315_576_000_000n) {
    throw new RangeError(
      `Duration ${d.toString()} is longer than the 315576000000 seconds of a JSON duration`
    );
  }
  return nanos;
}

// Writes a duration as ProtoJSON does: its total seconds, with 0, 3, 6, or 9 fractional
// digits.
function durationToWire(d: Temporal.Duration): string {
  const nanos = checkDuration(d);
  const abs = nanos < 0n ? -nanos : nanos;
  const seconds = abs / 1_000_000_000n;
  const fraction = (abs % 1_000_000_000n).toString().padStart(9, '0');
  let text = seconds.toString();
  if (fraction !== '000000000') {
    text +=
      '.' +
      fraction.slice(
        0,
        fraction.endsWith('000000') ? 3 : fraction.endsWith('000') ? 6 : 9
      );
  }
  return (nanos < 0n ? '-' : '') + text + 's';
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

/** Converts Command messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Command = {
  /** Returns the JSON of the message. */
  toJson: (message: Command): string =>
    jsonBigint.stringify(marshalCommandSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Command =>
    unmarshalCommandSchema.parse(parseJson(json)),
};

/** Converts ComputeSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ComputeSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: ComputeSpec): string =>
    jsonBigint.stringify(marshalComputeSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ComputeSpec =>
    unmarshalComputeSpecSchema.parse(parseJson(json)),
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

/** Converts CreateSandboxRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateSandboxRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateSandboxRequest): string =>
    jsonBigint.stringify(marshalCreateSandboxRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateSandboxRequest =>
    unmarshalCreateSandboxRequestSchema.parse(parseJson(json)),
};

/** Converts DeletePathRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePathRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePathRequest): string =>
    jsonBigint.stringify(marshalDeletePathRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeletePathRequest =>
    unmarshalDeletePathRequestSchema.parse(parseJson(json)),
};

/** Converts DeletePathResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePathResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePathResponse): string =>
    jsonBigint.stringify(marshalDeletePathResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeletePathResponse =>
    unmarshalDeletePathResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteSandboxRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSandboxRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSandboxRequest): string =>
    jsonBigint.stringify(marshalDeleteSandboxRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSandboxRequest =>
    unmarshalDeleteSandboxRequestSchema.parse(parseJson(json)),
};

/** Converts DownloadFileRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DownloadFileRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DownloadFileRequest): string =>
    jsonBigint.stringify(marshalDownloadFileRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DownloadFileRequest =>
    unmarshalDownloadFileRequestSchema.parse(parseJson(json)),
};

/** Converts EnvironmentSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EnvironmentSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: EnvironmentSpec): string =>
    jsonBigint.stringify(marshalEnvironmentSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EnvironmentSpec =>
    unmarshalEnvironmentSpecSchema.parse(parseJson(json)),
};

/** Converts ExecuteCommandSyncRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExecuteCommandSyncRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ExecuteCommandSyncRequest): string =>
    jsonBigint.stringify(marshalExecuteCommandSyncRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExecuteCommandSyncRequest =>
    unmarshalExecuteCommandSyncRequestSchema.parse(parseJson(json)),
};

/** Converts ExecuteCommandSyncResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExecuteCommandSyncResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ExecuteCommandSyncResponse): string =>
    jsonBigint.stringify(
      marshalExecuteCommandSyncResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExecuteCommandSyncResponse =>
    unmarshalExecuteCommandSyncResponseSchema.parse(parseJson(json)),
};

/** Converts GetMetadataRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMetadataRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMetadataRequest): string =>
    jsonBigint.stringify(marshalGetMetadataRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMetadataRequest =>
    unmarshalGetMetadataRequestSchema.parse(parseJson(json)),
};

/** Converts GetMetadataResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMetadataResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMetadataResponse): string =>
    jsonBigint.stringify(marshalGetMetadataResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMetadataResponse =>
    unmarshalGetMetadataResponseSchema.parse(parseJson(json)),
};

/** Converts GetSandboxRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSandboxRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSandboxRequest): string =>
    jsonBigint.stringify(marshalGetSandboxRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSandboxRequest =>
    unmarshalGetSandboxRequestSchema.parse(parseJson(json)),
};

/** Converts IdentitySpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IdentitySpec = {
  /** Returns the JSON of the message. */
  toJson: (message: IdentitySpec): string =>
    jsonBigint.stringify(marshalIdentitySpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IdentitySpec =>
    unmarshalIdentitySpecSchema.parse(parseJson(json)),
};

/** Converts ListCommandsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCommandsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCommandsRequest): string =>
    jsonBigint.stringify(marshalListCommandsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCommandsRequest =>
    unmarshalListCommandsRequestSchema.parse(parseJson(json)),
};

/** Converts ListCommandsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCommandsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCommandsResponse): string =>
    jsonBigint.stringify(marshalListCommandsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCommandsResponse =>
    unmarshalListCommandsResponseSchema.parse(parseJson(json)),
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

/** Converts ListDirectoryContentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDirectoryContentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDirectoryContentsResponse): string =>
    jsonBigint.stringify(
      marshalListDirectoryContentsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDirectoryContentsResponse =>
    unmarshalListDirectoryContentsResponseSchema.parse(parseJson(json)),
};

/** Converts ListSandboxesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSandboxesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSandboxesRequest): string =>
    jsonBigint.stringify(marshalListSandboxesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSandboxesRequest =>
    unmarshalListSandboxesRequestSchema.parse(parseJson(json)),
};

/** Converts ListSandboxesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSandboxesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSandboxesResponse): string =>
    jsonBigint.stringify(marshalListSandboxesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSandboxesResponse =>
    unmarshalListSandboxesResponseSchema.parse(parseJson(json)),
};

/** Converts NetworkSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NetworkSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: NetworkSpec): string =>
    jsonBigint.stringify(marshalNetworkSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NetworkSpec =>
    unmarshalNetworkSpecSchema.parse(parseJson(json)),
};

/** Converts RenamePathRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RenamePathRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RenamePathRequest): string =>
    jsonBigint.stringify(marshalRenamePathRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RenamePathRequest =>
    unmarshalRenamePathRequestSchema.parse(parseJson(json)),
};

/** Converts RenamePathResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RenamePathResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RenamePathResponse): string =>
    jsonBigint.stringify(marshalRenamePathResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RenamePathResponse =>
    unmarshalRenamePathResponseSchema.parse(parseJson(json)),
};

/** Converts Sandbox messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Sandbox = {
  /** Returns the JSON of the message. */
  toJson: (message: Sandbox): string =>
    jsonBigint.stringify(marshalSandboxSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Sandbox =>
    unmarshalSandboxSchema.parse(parseJson(json)),
};

/** Converts SandboxFileInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SandboxFileInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: SandboxFileInfo): string =>
    jsonBigint.stringify(marshalSandboxFileInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SandboxFileInfo =>
    unmarshalSandboxFileInfoSchema.parse(parseJson(json)),
};

/** Converts SandboxMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SandboxMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: SandboxMetadata): string =>
    jsonBigint.stringify(marshalSandboxMetadataSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SandboxMetadata =>
    unmarshalSandboxMetadataSchema.parse(parseJson(json)),
};

/** Converts SandboxSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SandboxSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: SandboxSpec): string =>
    jsonBigint.stringify(marshalSandboxSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SandboxSpec =>
    unmarshalSandboxSpecSchema.parse(parseJson(json)),
};

/** Converts SandboxStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SandboxStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: SandboxStatus): string =>
    jsonBigint.stringify(marshalSandboxStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SandboxStatus =>
    unmarshalSandboxStatusSchema.parse(parseJson(json)),
};

/** Converts StartSandboxRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StartSandboxRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: StartSandboxRequest): string =>
    jsonBigint.stringify(marshalStartSandboxRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StartSandboxRequest =>
    unmarshalStartSandboxRequestSchema.parse(parseJson(json)),
};

/** Converts StopSandboxRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StopSandboxRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: StopSandboxRequest): string =>
    jsonBigint.stringify(marshalStopSandboxRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StopSandboxRequest =>
    unmarshalStopSandboxRequestSchema.parse(parseJson(json)),
};

/** Converts StorageSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StorageSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: StorageSpec): string =>
    jsonBigint.stringify(marshalStorageSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StorageSpec =>
    unmarshalStorageSpecSchema.parse(parseJson(json)),
};

/** Converts UpdateSandboxRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSandboxRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSandboxRequest): string =>
    jsonBigint.stringify(marshalUpdateSandboxRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSandboxRequest =>
    unmarshalUpdateSandboxRequestSchema.parse(parseJson(json)),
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
