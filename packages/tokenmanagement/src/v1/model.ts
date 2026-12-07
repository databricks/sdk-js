// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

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

/**
 * State of inferred scope collection (autoscope) for an external PAT.
 * Mirrored in databricks.identity.AutoscopeState in common/principal-context/api/proto/tokendetails.proto.
 * Token store and token management proto can depend on this.
 * Principal context proto should NOT depend on this proto definitions because too many services depend on the principal context proto.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AutoscopeState = {
  AUTOSCOPE_STATE_UNSPECIFIED: 'AUTOSCOPE_STATE_UNSPECIFIED',
  AUTOSCOPE_STATE_DISABLED: 'AUTOSCOPE_STATE_DISABLED',
  AUTOSCOPE_STATE_RUNNING: 'AUTOSCOPE_STATE_RUNNING',
  AUTOSCOPE_STATE_COMPLETED: 'AUTOSCOPE_STATE_COMPLETED',
  AUTOSCOPE_STATE_BACKFILLED: 'AUTOSCOPE_STATE_BACKFILLED',
  AUTOSCOPE_STATE_USER_SELECTED: 'AUTOSCOPE_STATE_USER_SELECTED',
  AUTOSCOPE_STATE_API_NOT_COVERED: 'AUTOSCOPE_STATE_API_NOT_COVERED',
} as const;
export type AutoscopeState =
  | (typeof AutoscopeState)[keyof typeof AutoscopeState]
  | (string & {});

export interface AdminTokenInfo {
  /** ID of the token. */
  tokenId?: string | undefined;
  /** Timestamp when the token was created. */
  creationTime?: bigint | undefined;
  /** Timestamp when the token expires. */
  expiryTime?: bigint | undefined;
  /** Comment that describes the purpose of the token, specified by the token creator. */
  comment?: string | undefined;
  /** User ID of the user that created the token. */
  createdById?: bigint | undefined;
  /** Username of the user that created the token. */
  createdByUsername?: string | undefined;
  /** User ID of the user that owns the token. */
  ownerId?: bigint | undefined;
  /** If applicable, the ID of the workspace that the token was created in. */
  workspaceId?: bigint | undefined;
  /** Approximate timestamp for the day the token was last used. Accurate up to 1 day. */
  lastUsedDay?: bigint | undefined;
  /**
   * Scopes the user declared for the token, if applicable. Empty when autoscoping reduced the
   * token's access; `effective_scopes` holds the scopes the server enforces.
   */
  scopes?: string[] | undefined;
  /** Output only. The autoscope state of this token. */
  autoscopeState?: AutoscopeState | undefined;
  /** Output only. Inferred API path scopes collected for this token when autoscope is enabled. */
  inferredScopes?: string[] | undefined;
  /** Output only. Scopes inferred from offline backfill processing. */
  backfillScopes?: string[] | undefined;
  /**
   * Output only. Scopes the server enforces for this token. Equal to `scopes` unless autoscoping
   * has reduced the token's access, in which case `scopes` keeps what the user declared and this
   * field holds the reduced set.
   */
  effectiveScopes?: string[] | undefined;
  /**
   * Output only. Set only in the CreateOnBehalfOfToken and UpdateToken responses, where it echoes
   * the request's `disable_autoscoping` so a declarative client reads back exactly what it sent.
   * GetToken, ListTokens and the account token report leave it unset and report `autoscope_state`
   * instead: a token created with scopes and `disable_autoscoping` true is
   * `AUTOSCOPE_STATE_USER_SELECTED`, so a value derived from the state would contradict the input.
   * To change it, use the `disable_autoscoping` request field of UpdateToken; it is not accepted
   * in `update_mask`.
   */
  disableAutoscoping?: boolean | undefined;
}

/** Configuration details for creating on-behalf tokens. */
export interface CreateOnBehalfOfTokenRequest {
  /** Application ID of the service principal. */
  applicationId?: string | undefined;
  /** The number of seconds before the token expires. */
  lifetimeSeconds?: bigint | undefined;
  /** Comment that describes the purpose of the token. */
  comment?: string | undefined;
  /** Optional scopes of the token. */
  scopes?: string[] | undefined;
  /**
   * Deprecated: use `disable_autoscoping` instead. True enables autoscoping for this token (the
   * inverse of `disable_autoscoping`). When both are set, `disable_autoscoping` is the one read.
   */
  autoscopeEnabled?: boolean | undefined;
  /**
   * Whether to opt this token out of autoscoping. When false, the token collects inferred API
   * path scopes as it is used; when unset, the workspace default applies. Setting `scopes` also
   * disables autoscoping, whatever this field's value. When `autoscope_enabled` is also set,
   * this field wins. Applies only in workspaces with the PAT autoscoping preview enabled and to
   * tokens whose lifetime is at least the scope-collection period; otherwise the field is ignored
   * and the token is not autoscoped.
   */
  disableAutoscoping?: boolean | undefined;
}

/** An on-behalf token was successfully created for the service principal. */
export interface CreateOnBehalfOfTokenResponse {
  /** Value of the token. */
  tokenValue?: string | undefined;
  /** Metadata of the created token. Does not include the token value. */
  tokenInfo?: AdminTokenInfo | undefined;
}

/**
 * !! KEEP THIS IN-SYNC WITH THE WORKSPACE PROTO DEFINITIONS IN SERVICE.PROTO !!
 *
 * The only differences should be:
 * 1. The OpenAPI labels.
 * 2. The account_id request parameter.
 */
export interface GetTokenRequest {
  /** The ID of the token to get. */
  tokenId?: string | undefined;
}

/** Token with specified Token ID was successfully returned. */
export interface GetTokenResponse {
  tokenInfo?: AdminTokenInfo | undefined;
}

/**
 * !! KEEP THIS IN-SYNC WITH THE ACCOUNT PROTO DEFINITIONS IN ACCOUNT_SERVICE.PROTO !!
 *
 * The only differences should be:
 * 1. The OpenAPI labels.
 * 2. The account_id request parameter.
 * 3. The string filter parameter instead of hard-coded filters.
 */
export interface ListTokensRequest {
  /** User ID of the user that created the token. */
  createdById?: bigint | undefined;
  /** Username of the user that created the token. */
  createdByUsername?: string | undefined;
}

/** Tokens were successfully returned. */
export interface ListTokensResponse {
  /** Token metadata of each user-created token in the workspace */
  tokenInfos?: AdminTokenInfo[] | undefined;
}

export interface RevokeTokenRequest {
  /** The ID of the token to revoke. */
  tokenId?: string | undefined;
}

/** The token was successfully deleted. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RevokeTokenResponse {}

/**
 * For the list of supported token scopes, see
 * https://docs.databricks.com/api/workspace/api/scopes.
 */
export interface UpdateTokenRequest {
  token?: AdminTokenInfo | undefined;
  /** A list of field name under token, For example, {"update_mask": "comment,scopes"} */
  updateMask?: FieldMask<AdminTokenInfo> | undefined;
  /**
   * Whether to opt this token out of autoscoping. Requires the PAT autoscoping preview for the
   * workspace; otherwise the request fails with `PERMISSION_DENIED`. This field is not part of
   * `token` or `update_mask`.  True
   * stops autoscoping; if `scopes` is also updated, the token keeps those scopes. True without
   * `scopes` is rejected for a token whose scopes autoscoping already reduced. False is
   * accepted but can't turn autoscoping back on, so it is rejected for a token whose autoscoping
   * is disabled unless `scopes` is also updated. Setting `scopes` disables autoscoping on its own.
   */
  disableAutoscoping?: boolean | undefined;
}

export const unmarshalAdminTokenInfoSchema: z.ZodType<AdminTokenInfo> = z
  .object({
    token_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creation_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    expiry_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_by_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_by_username: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    workspace_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    last_used_day: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    autoscope_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    inferred_scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    backfill_scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    effective_scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    disable_autoscoping: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tokenId: d.token_id,
    creationTime: d.creation_time,
    expiryTime: d.expiry_time,
    comment: d.comment,
    createdById: d.created_by_id,
    createdByUsername: d.created_by_username,
    ownerId: d.owner_id,
    workspaceId: d.workspace_id,
    lastUsedDay: d.last_used_day,
    scopes: d.scopes,
    autoscopeState: d.autoscope_state,
    inferredScopes: d.inferred_scopes,
    backfillScopes: d.backfill_scopes,
    effectiveScopes: d.effective_scopes,
    disableAutoscoping: d.disable_autoscoping,
  }));

export const unmarshalCreateOnBehalfOfTokenRequestSchema: z.ZodType<CreateOnBehalfOfTokenRequest> =
  z
    .object({
      application_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      lifetime_seconds: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      autoscope_enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      disable_autoscoping: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      applicationId: d.application_id,
      lifetimeSeconds: d.lifetime_seconds,
      comment: d.comment,
      scopes: d.scopes,
      autoscopeEnabled: d.autoscope_enabled,
      disableAutoscoping: d.disable_autoscoping,
    }));

export const unmarshalCreateOnBehalfOfTokenResponseSchema: z.ZodType<CreateOnBehalfOfTokenResponse> =
  z
    .object({
      token_value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      token_info: z
        .lazy(() => unmarshalAdminTokenInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tokenValue: d.token_value,
      tokenInfo: d.token_info,
    }));

export const unmarshalGetTokenRequestSchema: z.ZodType<GetTokenRequest> = z
  .object({
    token_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tokenId: d.token_id,
  }));

export const unmarshalGetTokenResponseSchema: z.ZodType<GetTokenResponse> = z
  .object({
    token_info: z
      .lazy(() => unmarshalAdminTokenInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tokenInfo: d.token_info,
  }));

export const unmarshalListTokensRequestSchema: z.ZodType<ListTokensRequest> = z
  .object({
    created_by_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_by_username: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    createdById: d.created_by_id,
    createdByUsername: d.created_by_username,
  }));

export const unmarshalListTokensResponseSchema: z.ZodType<ListTokensResponse> =
  z
    .object({
      token_infos: z
        .array(z.lazy(() => unmarshalAdminTokenInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tokenInfos: d.token_infos,
    }));

export const unmarshalRevokeTokenRequestSchema: z.ZodType<RevokeTokenRequest> =
  z
    .object({
      token_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tokenId: d.token_id,
    }));

export const unmarshalRevokeTokenResponseSchema: z.ZodType<RevokeTokenResponse> =
  z.object({});

export const unmarshalUpdateTokenRequestSchema: z.ZodType<UpdateTokenRequest> =
  z
    .object({
      token: z
        .lazy(() => unmarshalAdminTokenInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<AdminTokenInfo>(s, adminTokenInfoFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      disable_autoscoping: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      token: d.token,
      updateMask: d.update_mask,
      disableAutoscoping: d.disable_autoscoping,
    }));

export const marshalAdminTokenInfoSchema: z.ZodType = z
  .object({
    tokenId: z.string().optional(),
    creationTime: z.bigint().optional(),
    expiryTime: z.bigint().optional(),
    comment: z.string().optional(),
    createdById: z.bigint().optional(),
    createdByUsername: z.string().optional(),
    ownerId: z.bigint().optional(),
    workspaceId: z.bigint().optional(),
    lastUsedDay: z.bigint().optional(),
    scopes: z.array(z.string()).optional(),
    autoscopeState: z.string().optional(),
    inferredScopes: z.array(z.string()).optional(),
    backfillScopes: z.array(z.string()).optional(),
    effectiveScopes: z.array(z.string()).optional(),
    disableAutoscoping: z.boolean().optional(),
  })
  .transform(d => ({
    token_id: d.tokenId,
    creation_time: d.creationTime,
    expiry_time: d.expiryTime,
    comment: d.comment,
    created_by_id: d.createdById,
    created_by_username: d.createdByUsername,
    owner_id: d.ownerId,
    workspace_id: d.workspaceId,
    last_used_day: d.lastUsedDay,
    scopes: d.scopes,
    autoscope_state: d.autoscopeState,
    inferred_scopes: d.inferredScopes,
    backfill_scopes: d.backfillScopes,
    effective_scopes: d.effectiveScopes,
    disable_autoscoping: d.disableAutoscoping,
  }));

export const marshalCreateOnBehalfOfTokenRequestSchema: z.ZodType = z
  .object({
    applicationId: z.string().optional(),
    lifetimeSeconds: z.bigint().optional(),
    comment: z.string().optional(),
    scopes: z.array(z.string()).optional(),
    autoscopeEnabled: z.boolean().optional(),
    disableAutoscoping: z.boolean().optional(),
  })
  .transform(d => ({
    application_id: d.applicationId,
    lifetime_seconds: d.lifetimeSeconds,
    comment: d.comment,
    scopes: d.scopes,
    autoscope_enabled: d.autoscopeEnabled,
    disable_autoscoping: d.disableAutoscoping,
  }));

export const marshalCreateOnBehalfOfTokenResponseSchema: z.ZodType = z
  .object({
    tokenValue: z.string().optional(),
    tokenInfo: z.lazy(() => marshalAdminTokenInfoSchema).optional(),
  })
  .transform(d => ({
    token_value: d.tokenValue,
    token_info: d.tokenInfo,
  }));

export const marshalGetTokenRequestSchema: z.ZodType = z
  .object({
    tokenId: z.string().optional(),
  })
  .transform(d => ({
    token_id: d.tokenId,
  }));

export const marshalGetTokenResponseSchema: z.ZodType = z
  .object({
    tokenInfo: z.lazy(() => marshalAdminTokenInfoSchema).optional(),
  })
  .transform(d => ({
    token_info: d.tokenInfo,
  }));

export const marshalListTokensRequestSchema: z.ZodType = z
  .object({
    createdById: z.bigint().optional(),
    createdByUsername: z.string().optional(),
  })
  .transform(d => ({
    created_by_id: d.createdById,
    created_by_username: d.createdByUsername,
  }));

export const marshalListTokensResponseSchema: z.ZodType = z
  .object({
    tokenInfos: z.array(z.lazy(() => marshalAdminTokenInfoSchema)).optional(),
  })
  .transform(d => ({
    token_infos: d.tokenInfos,
  }));

export const marshalRevokeTokenRequestSchema: z.ZodType = z
  .object({
    tokenId: z.string().optional(),
  })
  .transform(d => ({
    token_id: d.tokenId,
  }));

export const marshalRevokeTokenResponseSchema: z.ZodType = z.object({});

export const marshalUpdateTokenRequestSchema: z.ZodType = z
  .object({
    token: z.lazy(() => marshalAdminTokenInfoSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    disableAutoscoping: z.boolean().optional(),
  })
  .transform(d => ({
    token: d.token,
    update_mask: d.updateMask,
    disable_autoscoping: d.disableAutoscoping,
  }));

const adminTokenInfoFieldMaskSchema: FieldMaskSchema = {
  autoscopeState: {wire: 'autoscope_state'},
  backfillScopes: {wire: 'backfill_scopes'},
  comment: {wire: 'comment'},
  createdById: {wire: 'created_by_id'},
  createdByUsername: {wire: 'created_by_username'},
  creationTime: {wire: 'creation_time'},
  disableAutoscoping: {wire: 'disable_autoscoping'},
  effectiveScopes: {wire: 'effective_scopes'},
  expiryTime: {wire: 'expiry_time'},
  inferredScopes: {wire: 'inferred_scopes'},
  lastUsedDay: {wire: 'last_used_day'},
  ownerId: {wire: 'owner_id'},
  scopes: {wire: 'scopes'},
  tokenId: {wire: 'token_id'},
  workspaceId: {wire: 'workspace_id'},
};

export function adminTokenInfoFieldMask(
  ...paths: string[]
): FieldMask<AdminTokenInfo> {
  return FieldMask.build<AdminTokenInfo>(paths, adminTokenInfoFieldMaskSchema);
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

/** Converts AdminTokenInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AdminTokenInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: AdminTokenInfo): string =>
    jsonBigint.stringify(marshalAdminTokenInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AdminTokenInfo =>
    unmarshalAdminTokenInfoSchema.parse(parseJson(json)),
};

/** Converts CreateOnBehalfOfTokenRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateOnBehalfOfTokenRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateOnBehalfOfTokenRequest): string =>
    jsonBigint.stringify(
      marshalCreateOnBehalfOfTokenRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateOnBehalfOfTokenRequest =>
    unmarshalCreateOnBehalfOfTokenRequestSchema.parse(parseJson(json)),
};

/** Converts CreateOnBehalfOfTokenResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateOnBehalfOfTokenResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateOnBehalfOfTokenResponse): string =>
    jsonBigint.stringify(
      marshalCreateOnBehalfOfTokenResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateOnBehalfOfTokenResponse =>
    unmarshalCreateOnBehalfOfTokenResponseSchema.parse(parseJson(json)),
};

/** Converts GetTokenRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetTokenRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetTokenRequest): string =>
    jsonBigint.stringify(marshalGetTokenRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetTokenRequest =>
    unmarshalGetTokenRequestSchema.parse(parseJson(json)),
};

/** Converts GetTokenResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetTokenResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetTokenResponse): string =>
    jsonBigint.stringify(marshalGetTokenResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetTokenResponse =>
    unmarshalGetTokenResponseSchema.parse(parseJson(json)),
};

/** Converts ListTokensRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListTokensRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListTokensRequest): string =>
    jsonBigint.stringify(marshalListTokensRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListTokensRequest =>
    unmarshalListTokensRequestSchema.parse(parseJson(json)),
};

/** Converts ListTokensResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListTokensResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListTokensResponse): string =>
    jsonBigint.stringify(marshalListTokensResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListTokensResponse =>
    unmarshalListTokensResponseSchema.parse(parseJson(json)),
};

/** Converts RevokeTokenRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RevokeTokenRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RevokeTokenRequest): string =>
    jsonBigint.stringify(marshalRevokeTokenRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RevokeTokenRequest =>
    unmarshalRevokeTokenRequestSchema.parse(parseJson(json)),
};

/** Converts RevokeTokenResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RevokeTokenResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RevokeTokenResponse): string =>
    jsonBigint.stringify(marshalRevokeTokenResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RevokeTokenResponse =>
    unmarshalRevokeTokenResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateTokenRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateTokenRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateTokenRequest): string =>
    jsonBigint.stringify(marshalUpdateTokenRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateTokenRequest =>
    unmarshalUpdateTokenRequestSchema.parse(parseJson(json)),
};
