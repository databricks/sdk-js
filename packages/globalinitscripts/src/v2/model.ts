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

export interface CreateGlobalInitScriptRequest {
  /** The name of the script. The name must be unique within the workspace. */
  name?: string | undefined;
  /** The Base64-encoded content of the script. The decoded content must not be empty and cannot exceed 64 KB. */
  script?: Uint8Array | undefined;
  /**
   * The position of a global init script, where 0 represents the first script to run, 1 is the second script to run, in ascending order.
   *
   * If you omit the numeric position for a new global init script, it defaults to last position. It will run after all current scripts.
   * Setting any value greater than the position of the last script is equivalent to the last position. Example: Take three existing scripts with positions 0, 1, and 2. Any position of (3) or greater puts the script in the last position.
   * If an explicit position value conflicts with an existing script value, your request succeeds, but the original script at that position and all later scripts have their positions incremented by 1.
   */
  position?: number | undefined;
  /** Specifies whether the script is enabled. The script runs only if enabled. */
  enabled?: boolean | undefined;
}

export interface CreateGlobalInitScriptResponse {
  /** The global init script ID. */
  scriptId?: string | undefined;
}

export interface DeleteGlobalInitScriptRequest {
  /** The ID of the global init script. */
  scriptId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteGlobalInitScriptResponse {}

export interface GetGlobalInitScriptRequest {
  /** The ID of the global init script. */
  scriptId?: string | undefined;
}

/** A global init script in the workspace. Only workspace admins can view and manage global init scripts. */
export interface GlobalInitScriptDetails {
  /** The global init script ID. */
  scriptId?: string | undefined;
  /** The name of the script. The name must be unique within the workspace. */
  name?: string | undefined;
  /** The position of a script, where 0 represents the first script to run, 1 is the second script to run, in ascending order. */
  position?: number | undefined;
  /** Specifies whether the script is enabled. The script runs only if enabled. */
  enabled?: boolean | undefined;
  /** The username of the user who created the script. */
  createdBy?: string | undefined;
  /** Time when the script was created, represented as a Unix timestamp in milliseconds. */
  createdAt?: bigint | undefined;
  /** The username of the user who last updated the script. */
  updatedBy?: string | undefined;
  /** Time when the script was updated, represented as a Unix timestamp in milliseconds. */
  updatedAt?: bigint | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ListGlobalInitScriptsRequest {}

export interface ListGlobalInitScriptsResponse {
  scripts?: GlobalInitScriptDetails[] | undefined;
}

export interface UpdateGlobalInitScriptRequest {
  /** The ID of the global init script. */
  scriptId?: string | undefined;
  /** The name of the script. The name must be unique within the workspace. */
  name?: string | undefined;
  /** The Base64-encoded content of the script. The decoded content must not be empty and cannot exceed 64 KB. */
  script?: Uint8Array | undefined;
  /**
   * The position of a script, where 0 represents the first script to run,
   * 1 is the second script to run, in ascending order.
   * To move the script to run first, set its position to 0.
   *
   * To move the script to the end, set its position to any value
   * greater or equal to the position of the last script.
   * Example, three existing scripts with positions 0, 1, and 2.
   * Any position value of 2 or greater puts the script in the last position (2).
   *
   * If an explicit position value conflicts with an existing script, your request succeeds,
   * but the original script at that position and all later scripts have their positions
   * incremented by 1.
   */
  position?: number | undefined;
  /** Specifies whether the script is enabled. The script runs only if enabled. */
  enabled?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UpdateGlobalInitScriptResponse {}

export const unmarshalCreateGlobalInitScriptRequestSchema: z.ZodType<CreateGlobalInitScriptRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      script: z
        .string()
        .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
        .nullish()
        .transform(v => v ?? undefined),
      position: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      script: d.script,
      position: d.position,
      enabled: d.enabled,
    }));

export const unmarshalCreateGlobalInitScriptResponseSchema: z.ZodType<CreateGlobalInitScriptResponse> =
  z
    .object({
      script_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scriptId: d.script_id,
    }));

export const unmarshalDeleteGlobalInitScriptRequestSchema: z.ZodType<DeleteGlobalInitScriptRequest> =
  z
    .object({
      script_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scriptId: d.script_id,
    }));

export const unmarshalDeleteGlobalInitScriptResponseSchema: z.ZodType<DeleteGlobalInitScriptResponse> =
  z.object({});

export const unmarshalGetGlobalInitScriptRequestSchema: z.ZodType<GetGlobalInitScriptRequest> =
  z
    .object({
      script_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scriptId: d.script_id,
    }));

export const unmarshalGlobalInitScriptDetailsSchema: z.ZodType<GlobalInitScriptDetails> =
  z
    .object({
      script_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      position: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scriptId: d.script_id,
      name: d.name,
      position: d.position,
      enabled: d.enabled,
      createdBy: d.created_by,
      createdAt: d.created_at,
      updatedBy: d.updated_by,
      updatedAt: d.updated_at,
    }));

export const unmarshalListGlobalInitScriptsRequestSchema: z.ZodType<ListGlobalInitScriptsRequest> =
  z.object({});

export const unmarshalListGlobalInitScriptsResponseSchema: z.ZodType<ListGlobalInitScriptsResponse> =
  z
    .object({
      scripts: z
        .array(z.lazy(() => unmarshalGlobalInitScriptDetailsSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scripts: d.scripts,
    }));

export const unmarshalUpdateGlobalInitScriptRequestSchema: z.ZodType<UpdateGlobalInitScriptRequest> =
  z
    .object({
      script_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      script: z
        .string()
        .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
        .nullish()
        .transform(v => v ?? undefined),
      position: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scriptId: d.script_id,
      name: d.name,
      script: d.script,
      position: d.position,
      enabled: d.enabled,
    }));

export const unmarshalUpdateGlobalInitScriptResponseSchema: z.ZodType<UpdateGlobalInitScriptResponse> =
  z.object({});

export const marshalCreateGlobalInitScriptRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    script: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
    position: z.number().int().optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    script: d.script,
    position: d.position,
    enabled: d.enabled,
  }));

export const marshalCreateGlobalInitScriptResponseSchema: z.ZodType = z
  .object({
    scriptId: z.string().optional(),
  })
  .transform(d => ({
    script_id: d.scriptId,
  }));

export const marshalDeleteGlobalInitScriptRequestSchema: z.ZodType = z
  .object({
    scriptId: z.string().optional(),
  })
  .transform(d => ({
    script_id: d.scriptId,
  }));

export const marshalDeleteGlobalInitScriptResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalGetGlobalInitScriptRequestSchema: z.ZodType = z
  .object({
    scriptId: z.string().optional(),
  })
  .transform(d => ({
    script_id: d.scriptId,
  }));

export const marshalGlobalInitScriptDetailsSchema: z.ZodType = z
  .object({
    scriptId: z.string().optional(),
    name: z.string().optional(),
    position: z.number().int().optional(),
    enabled: z.boolean().optional(),
    createdBy: z.string().optional(),
    createdAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
  })
  .transform(d => ({
    script_id: d.scriptId,
    name: d.name,
    position: d.position,
    enabled: d.enabled,
    created_by: d.createdBy,
    created_at: d.createdAt,
    updated_by: d.updatedBy,
    updated_at: d.updatedAt,
  }));

export const marshalListGlobalInitScriptsRequestSchema: z.ZodType = z.object(
  {}
);

export const marshalListGlobalInitScriptsResponseSchema: z.ZodType = z
  .object({
    scripts: z
      .array(z.lazy(() => marshalGlobalInitScriptDetailsSchema))
      .optional(),
  })
  .transform(d => ({
    scripts: d.scripts,
  }));

export const marshalUpdateGlobalInitScriptRequestSchema: z.ZodType = z
  .object({
    scriptId: z.string().optional(),
    name: z.string().optional(),
    script: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
    position: z.number().int().optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    script_id: d.scriptId,
    name: d.name,
    script: d.script,
    position: d.position,
    enabled: d.enabled,
  }));

export const marshalUpdateGlobalInitScriptResponseSchema: z.ZodType = z.object(
  {}
);

/** Converts CreateGlobalInitScriptRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateGlobalInitScriptRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateGlobalInitScriptRequest): string =>
    jsonBigint.stringify(
      marshalCreateGlobalInitScriptRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateGlobalInitScriptRequest =>
    unmarshalCreateGlobalInitScriptRequestSchema.parse(parseJson(json)),
};

/** Converts CreateGlobalInitScriptResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateGlobalInitScriptResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateGlobalInitScriptResponse): string =>
    jsonBigint.stringify(
      marshalCreateGlobalInitScriptResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateGlobalInitScriptResponse =>
    unmarshalCreateGlobalInitScriptResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteGlobalInitScriptRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteGlobalInitScriptRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteGlobalInitScriptRequest): string =>
    jsonBigint.stringify(
      marshalDeleteGlobalInitScriptRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteGlobalInitScriptRequest =>
    unmarshalDeleteGlobalInitScriptRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteGlobalInitScriptResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteGlobalInitScriptResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteGlobalInitScriptResponse): string =>
    jsonBigint.stringify(
      marshalDeleteGlobalInitScriptResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteGlobalInitScriptResponse =>
    unmarshalDeleteGlobalInitScriptResponseSchema.parse(parseJson(json)),
};

/** Converts GetGlobalInitScriptRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetGlobalInitScriptRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetGlobalInitScriptRequest): string =>
    jsonBigint.stringify(
      marshalGetGlobalInitScriptRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetGlobalInitScriptRequest =>
    unmarshalGetGlobalInitScriptRequestSchema.parse(parseJson(json)),
};

/** Converts GlobalInitScriptDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GlobalInitScriptDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: GlobalInitScriptDetails): string =>
    jsonBigint.stringify(marshalGlobalInitScriptDetailsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GlobalInitScriptDetails =>
    unmarshalGlobalInitScriptDetailsSchema.parse(parseJson(json)),
};

/** Converts ListGlobalInitScriptsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListGlobalInitScriptsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListGlobalInitScriptsRequest): string =>
    jsonBigint.stringify(
      marshalListGlobalInitScriptsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListGlobalInitScriptsRequest =>
    unmarshalListGlobalInitScriptsRequestSchema.parse(parseJson(json)),
};

/** Converts ListGlobalInitScriptsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListGlobalInitScriptsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListGlobalInitScriptsResponse): string =>
    jsonBigint.stringify(
      marshalListGlobalInitScriptsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListGlobalInitScriptsResponse =>
    unmarshalListGlobalInitScriptsResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateGlobalInitScriptRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateGlobalInitScriptRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateGlobalInitScriptRequest): string =>
    jsonBigint.stringify(
      marshalUpdateGlobalInitScriptRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateGlobalInitScriptRequest =>
    unmarshalUpdateGlobalInitScriptRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateGlobalInitScriptResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateGlobalInitScriptResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateGlobalInitScriptResponse): string =>
    jsonBigint.stringify(
      marshalUpdateGlobalInitScriptResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateGlobalInitScriptResponse =>
    unmarshalUpdateGlobalInitScriptResponseSchema.parse(parseJson(json)),
};
