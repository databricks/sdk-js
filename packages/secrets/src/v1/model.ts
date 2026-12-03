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

/** The ACL permission levels for Secret ACLs applied to secret scopes. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AclPermission = {
  /** Allowed to perform read operations (get, list) on secrets in this scope. */
  READ: 'READ',
  /** Allowed to read and write secrets to this secret scope. */
  WRITE: 'WRITE',
  /** Allowed to read/write ACLs, and read/write secrets to this secret scope. */
  MANAGE: 'MANAGE',
} as const;
export type AclPermission =
  | (typeof AclPermission)[keyof typeof AclPermission]
  | (string & {});

/** The types of secret scope backends in the Secret Manager. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ScopeBackendType = {
  /**
   * A secret scope in which secrets are stored in Databricks-managed storage
   * and encrypted with a cloud-based specific encryption key.
   */
  DATABRICKS: 'DATABRICKS',
  /**
   * A customer Azure KeyVault backed secret scope. Reading secrets from this scope will directly
   * read secrets from the customer vault. Only scope and secret ACL metadata are stored in Databricks.
   */
  AZURE_KEYVAULT: 'AZURE_KEYVAULT',
} as const;
export type ScopeBackendType =
  | (typeof ScopeBackendType)[keyof typeof ScopeBackendType]
  | (string & {});

/**
 * An item representing an ACL rule applied to the given principal (user or group)
 * on the associated scope point.
 */
export interface AclItem {
  /**
   * The user name or group name of an existing Databricks principal that the
   * permission applies to.
   */
  principal?: string | undefined;
  /** The permission level applied to the principal. */
  permission?: AclPermission | undefined;
}

/** The metadata of the Azure KeyVault for a secret scope of type `AZURE_KEYVAULT` */
export interface AzureKeyVaultSecretScopeMetadata {
  /** The Azure resource ID of the key vault to associate with the scope. */
  resourceId?: string | undefined;
  /** The DNS name of the key vault, for example ``https://my-key-vault.vault.azure.net/``. */
  dnsName?: string | undefined;
}

export interface CreateScopeRequest {
  /** Scope name requested by the user. Scope names are unique. */
  scope?: string | undefined;
  /** The principal that is initially granted ``MANAGE`` permission to the created scope. */
  initialManagePrincipal?: string | undefined;
  /** The backend type of the new scope. Defaults to ``DATABRICKS``. */
  scopeBackendType?: ScopeBackendType | undefined;
  /** The metadata for the secret scope if the type is ``AZURE_KEYVAULT`` */
  backendAzureKeyvault?: AzureKeyVaultSecretScopeMetadata | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CreateScopeResponse {}

export interface DeleteAclRequest {
  /** The name of the scope to remove permissions from. */
  scope?: string | undefined;
  /** The principal to remove an existing ACL from. */
  principal?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteAclResponse {}

export interface DeleteScopeRequest {
  /** Name of the scope to delete. */
  scope?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteScopeResponse {}

export interface DeleteSecretRequest {
  /** The name of the scope that contains the secret to delete. */
  scope?: string | undefined;
  /** Name of the secret to delete. */
  key?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteSecretResponse {}

export interface GetAclRequest {
  /** The name of the scope to fetch ACL information from. */
  scope?: string | undefined;
  /** The principal to fetch ACL information for. */
  principal?: string | undefined;
}

export interface GetSecretRequest {
  /** The name of the scope that contains the secret. */
  scope?: string | undefined;
  /** Name of the secret to fetch value information. */
  key?: string | undefined;
}

export interface GetSecretResponse {
  /** A unique name to identify the secret. */
  key?: string | undefined;
  /**
   * The secret value, base64-encoded. A secret written with ``string_value`` is returned
   * as the base64 encoding of its UTF-8 bytes.
   */
  value?: Uint8Array | undefined;
}

export interface ListAclsRequest {
  /** The name of the scope to fetch ACL information from. */
  scope?: string | undefined;
}

export interface ListAclsResponse {
  /** The associated ACLs rule applied to principals in the given scope. */
  items?: AclItem[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ListScopesRequest {}

export interface ListScopesResponse {
  /** The available secret scopes. */
  scopes?: SecretScope[] | undefined;
}

export interface ListSecretsRequest {
  /** The name of the scope to list secrets within. */
  scope?: string | undefined;
}

export interface ListSecretsResponse {
  /** Metadata information of all secrets contained within the given scope. */
  secrets?: SecretMetadata[] | undefined;
}

export interface PutAclRequest {
  /** The name of the scope to apply permissions to. */
  scope?: string | undefined;
  /**
   * The user name or group name of an existing Databricks principal that the
   * permission applies to.
   */
  principal?: string | undefined;
  /** The permission level applied to the principal. */
  permission?: AclPermission | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface PutAclResponse {}

export interface PutSecretRequest {
  /** The name of the scope to store the secret in. */
  scope?: string | undefined;
  /** A unique name to identify the secret. */
  key?: string | undefined;
  value?:
    | {
        $case: 'stringValue';
        /** The secret value as text. The server stores it as the UTF-8 encoding of the string. */
        stringValue: string;
      }
    | {
        $case: 'bytesValue';
        /** The secret value as raw bytes. The bytes must be base64-encoded in the JSON request body. */
        bytesValue: Uint8Array;
      }
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface PutSecretResponse {}

/**
 * The metadata about a secret. Returned when listing secrets. Does not contain the
 * actual secret value.
 */
export interface SecretMetadata {
  /** A unique name to identify the secret. */
  key?: string | undefined;
  /** The time the secret was last written, in milliseconds since the Unix epoch. */
  lastUpdatedTimestamp?: bigint | undefined;
}

/**
 * An organizational resource for storing secrets. A secret scope is either Databricks-backed
 * or Azure Key Vault-backed, and ACLs can be applied to control permissions for all secrets
 * within a scope.
 */
export interface SecretScope {
  /** A unique name to identify the secret scope. */
  name?: string | undefined;
  /** The type of secret scope backend. */
  backendType?: ScopeBackendType | undefined;
  /** The metadata for the secret scope if the type is ``AZURE_KEYVAULT``. */
  keyvaultMetadata?: AzureKeyVaultSecretScopeMetadata | undefined;
}

export const unmarshalAclItemSchema: z.ZodType<AclItem> = z
  .object({
    principal: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    permission: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    principal: d.principal,
    permission: d.permission,
  }));

export const unmarshalAzureKeyVaultSecretScopeMetadataSchema: z.ZodType<AzureKeyVaultSecretScopeMetadata> =
  z
    .object({
      resource_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dns_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      resourceId: d.resource_id,
      dnsName: d.dns_name,
    }));

export const unmarshalCreateScopeRequestSchema: z.ZodType<CreateScopeRequest> =
  z
    .object({
      scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      initial_manage_principal: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      scope_backend_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      backend_azure_keyvault: z
        .lazy(() => unmarshalAzureKeyVaultSecretScopeMetadataSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scope: d.scope,
      initialManagePrincipal: d.initial_manage_principal,
      scopeBackendType: d.scope_backend_type,
      backendAzureKeyvault: d.backend_azure_keyvault,
    }));

export const unmarshalCreateScopeResponseSchema: z.ZodType<CreateScopeResponse> =
  z.object({});

export const unmarshalDeleteAclRequestSchema: z.ZodType<DeleteAclRequest> = z
  .object({
    scope: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    principal: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    scope: d.scope,
    principal: d.principal,
  }));

export const unmarshalDeleteAclResponseSchema: z.ZodType<DeleteAclResponse> =
  z.object({});

export const unmarshalDeleteScopeRequestSchema: z.ZodType<DeleteScopeRequest> =
  z
    .object({
      scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scope: d.scope,
    }));

export const unmarshalDeleteScopeResponseSchema: z.ZodType<DeleteScopeResponse> =
  z.object({});

export const unmarshalDeleteSecretRequestSchema: z.ZodType<DeleteSecretRequest> =
  z
    .object({
      scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scope: d.scope,
      key: d.key,
    }));

export const unmarshalDeleteSecretResponseSchema: z.ZodType<DeleteSecretResponse> =
  z.object({});

export const unmarshalGetAclRequestSchema: z.ZodType<GetAclRequest> = z
  .object({
    scope: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    principal: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    scope: d.scope,
    principal: d.principal,
  }));

export const unmarshalGetSecretRequestSchema: z.ZodType<GetSecretRequest> = z
  .object({
    scope: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    scope: d.scope,
    key: d.key,
  }));

export const unmarshalGetSecretResponseSchema: z.ZodType<GetSecretResponse> = z
  .object({
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .string()
      .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const unmarshalListAclsRequestSchema: z.ZodType<ListAclsRequest> = z
  .object({
    scope: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    scope: d.scope,
  }));

export const unmarshalListAclsResponseSchema: z.ZodType<ListAclsResponse> = z
  .object({
    items: z
      .array(z.lazy(() => unmarshalAclItemSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    items: d.items,
  }));

export const unmarshalListScopesRequestSchema: z.ZodType<ListScopesRequest> =
  z.object({});

export const unmarshalListScopesResponseSchema: z.ZodType<ListScopesResponse> =
  z
    .object({
      scopes: z
        .array(z.lazy(() => unmarshalSecretScopeSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scopes: d.scopes,
    }));

export const unmarshalListSecretsRequestSchema: z.ZodType<ListSecretsRequest> =
  z
    .object({
      scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scope: d.scope,
    }));

export const unmarshalListSecretsResponseSchema: z.ZodType<ListSecretsResponse> =
  z
    .object({
      secrets: z
        .array(z.lazy(() => unmarshalSecretMetadataSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      secrets: d.secrets,
    }));

export const unmarshalPutAclRequestSchema: z.ZodType<PutAclRequest> = z
  .object({
    scope: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    principal: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    permission: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    scope: d.scope,
    principal: d.principal,
    permission: d.permission,
  }));

export const unmarshalPutAclResponseSchema: z.ZodType<PutAclResponse> =
  z.object({});

export const unmarshalPutSecretRequestSchema: z.ZodType<PutSecretRequest> = z
  .object({
    scope: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    string_value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    bytes_value: z
      .string()
      .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.string_value, d.bytes_value].filter(v => v !== undefined).length <= 1,
    {message: 'PutSecretRequest.Value: multiple oneof members set'}
  )
  .transform(d => ({
    scope: d.scope,
    key: d.key,
    value:
      d.string_value !== undefined
        ? {$case: 'stringValue' as const, stringValue: d.string_value}
        : d.bytes_value !== undefined
          ? {$case: 'bytesValue' as const, bytesValue: d.bytes_value}
          : undefined,
  }));

export const unmarshalPutSecretResponseSchema: z.ZodType<PutSecretResponse> =
  z.object({});

export const unmarshalSecretMetadataSchema: z.ZodType<SecretMetadata> = z
  .object({
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    last_updated_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    key: d.key,
    lastUpdatedTimestamp: d.last_updated_timestamp,
  }));

export const unmarshalSecretScopeSchema: z.ZodType<SecretScope> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    backend_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    keyvault_metadata: z
      .lazy(() => unmarshalAzureKeyVaultSecretScopeMetadataSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    backendType: d.backend_type,
    keyvaultMetadata: d.keyvault_metadata,
  }));

export const marshalAclItemSchema: z.ZodType = z
  .object({
    principal: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    principal: d.principal,
    permission: d.permission,
  }));

export const marshalAzureKeyVaultSecretScopeMetadataSchema: z.ZodType = z
  .object({
    resourceId: z.string().optional(),
    dnsName: z.string().optional(),
  })
  .transform(d => ({
    resource_id: d.resourceId,
    dns_name: d.dnsName,
  }));

export const marshalCreateScopeRequestSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
    initialManagePrincipal: z.string().optional(),
    scopeBackendType: z.string().optional(),
    backendAzureKeyvault: z
      .lazy(() => marshalAzureKeyVaultSecretScopeMetadataSchema)
      .optional(),
  })
  .transform(d => ({
    scope: d.scope,
    initial_manage_principal: d.initialManagePrincipal,
    scope_backend_type: d.scopeBackendType,
    backend_azure_keyvault: d.backendAzureKeyvault,
  }));

export const marshalCreateScopeResponseSchema: z.ZodType = z.object({});

export const marshalDeleteAclRequestSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
    principal: z.string().optional(),
  })
  .transform(d => ({
    scope: d.scope,
    principal: d.principal,
  }));

export const marshalDeleteAclResponseSchema: z.ZodType = z.object({});

export const marshalDeleteScopeRequestSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
  })
  .transform(d => ({
    scope: d.scope,
  }));

export const marshalDeleteScopeResponseSchema: z.ZodType = z.object({});

export const marshalDeleteSecretRequestSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
    key: z.string().optional(),
  })
  .transform(d => ({
    scope: d.scope,
    key: d.key,
  }));

export const marshalDeleteSecretResponseSchema: z.ZodType = z.object({});

export const marshalGetAclRequestSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
    principal: z.string().optional(),
  })
  .transform(d => ({
    scope: d.scope,
    principal: d.principal,
  }));

export const marshalGetSecretRequestSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
    key: z.string().optional(),
  })
  .transform(d => ({
    scope: d.scope,
    key: d.key,
  }));

export const marshalGetSecretResponseSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalListAclsRequestSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
  })
  .transform(d => ({
    scope: d.scope,
  }));

export const marshalListAclsResponseSchema: z.ZodType = z
  .object({
    items: z.array(z.lazy(() => marshalAclItemSchema)).optional(),
  })
  .transform(d => ({
    items: d.items,
  }));

export const marshalListScopesRequestSchema: z.ZodType = z.object({});

export const marshalListScopesResponseSchema: z.ZodType = z
  .object({
    scopes: z.array(z.lazy(() => marshalSecretScopeSchema)).optional(),
  })
  .transform(d => ({
    scopes: d.scopes,
  }));

export const marshalListSecretsRequestSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
  })
  .transform(d => ({
    scope: d.scope,
  }));

export const marshalListSecretsResponseSchema: z.ZodType = z
  .object({
    secrets: z.array(z.lazy(() => marshalSecretMetadataSchema)).optional(),
  })
  .transform(d => ({
    secrets: d.secrets,
  }));

export const marshalPutAclRequestSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
    principal: z.string().optional(),
    permission: z.string().optional(),
  })
  .transform(d => ({
    scope: d.scope,
    principal: d.principal,
    permission: d.permission,
  }));

export const marshalPutAclResponseSchema: z.ZodType = z.object({});

export const marshalPutSecretRequestSchema: z.ZodType = z
  .object({
    scope: z.string().optional(),
    key: z.string().optional(),
    value: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('stringValue'), stringValue: z.string()}),
        z.object({
          $case: z.literal('bytesValue'),
          bytesValue: z
            .any()
            .transform((d: Uint8Array) =>
              btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
            ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    scope: d.scope,
    key: d.key,
    ...(d.value?.$case === 'stringValue' && {
      string_value: d.value.stringValue,
    }),
    ...(d.value?.$case === 'bytesValue' && {bytes_value: d.value.bytesValue}),
  }));

export const marshalPutSecretResponseSchema: z.ZodType = z.object({});

export const marshalSecretMetadataSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
  })
  .transform(d => ({
    key: d.key,
    last_updated_timestamp: d.lastUpdatedTimestamp,
  }));

export const marshalSecretScopeSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    backendType: z.string().optional(),
    keyvaultMetadata: z
      .lazy(() => marshalAzureKeyVaultSecretScopeMetadataSchema)
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    backend_type: d.backendType,
    keyvault_metadata: d.keyvaultMetadata,
  }));

/** Converts AclItem messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AclItem = {
  /** Returns the JSON of the message. */
  toJson: (message: AclItem): string =>
    jsonBigint.stringify(marshalAclItemSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AclItem =>
    unmarshalAclItemSchema.parse(parseJson(json)),
};

/** Converts AzureKeyVaultSecretScopeMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AzureKeyVaultSecretScopeMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: AzureKeyVaultSecretScopeMetadata): string =>
    jsonBigint.stringify(
      marshalAzureKeyVaultSecretScopeMetadataSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AzureKeyVaultSecretScopeMetadata =>
    unmarshalAzureKeyVaultSecretScopeMetadataSchema.parse(parseJson(json)),
};

/** Converts CreateScopeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateScopeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateScopeRequest): string =>
    jsonBigint.stringify(marshalCreateScopeRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateScopeRequest =>
    unmarshalCreateScopeRequestSchema.parse(parseJson(json)),
};

/** Converts CreateScopeResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateScopeResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateScopeResponse): string =>
    jsonBigint.stringify(marshalCreateScopeResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateScopeResponse =>
    unmarshalCreateScopeResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteAclRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteAclRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteAclRequest): string =>
    jsonBigint.stringify(marshalDeleteAclRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteAclRequest =>
    unmarshalDeleteAclRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteAclResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteAclResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteAclResponse): string =>
    jsonBigint.stringify(marshalDeleteAclResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteAclResponse =>
    unmarshalDeleteAclResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteScopeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteScopeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteScopeRequest): string =>
    jsonBigint.stringify(marshalDeleteScopeRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteScopeRequest =>
    unmarshalDeleteScopeRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteScopeResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteScopeResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteScopeResponse): string =>
    jsonBigint.stringify(marshalDeleteScopeResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteScopeResponse =>
    unmarshalDeleteScopeResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteSecretRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSecretRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSecretRequest): string =>
    jsonBigint.stringify(marshalDeleteSecretRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSecretRequest =>
    unmarshalDeleteSecretRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSecretResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSecretResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSecretResponse): string =>
    jsonBigint.stringify(marshalDeleteSecretResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSecretResponse =>
    unmarshalDeleteSecretResponseSchema.parse(parseJson(json)),
};

/** Converts GetAclRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAclRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAclRequest): string =>
    jsonBigint.stringify(marshalGetAclRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAclRequest =>
    unmarshalGetAclRequestSchema.parse(parseJson(json)),
};

/** Converts GetSecretRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSecretRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSecretRequest): string =>
    jsonBigint.stringify(marshalGetSecretRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSecretRequest =>
    unmarshalGetSecretRequestSchema.parse(parseJson(json)),
};

/** Converts GetSecretResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSecretResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSecretResponse): string =>
    jsonBigint.stringify(marshalGetSecretResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSecretResponse =>
    unmarshalGetSecretResponseSchema.parse(parseJson(json)),
};

/** Converts ListAclsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAclsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAclsRequest): string =>
    jsonBigint.stringify(marshalListAclsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAclsRequest =>
    unmarshalListAclsRequestSchema.parse(parseJson(json)),
};

/** Converts ListAclsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAclsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAclsResponse): string =>
    jsonBigint.stringify(marshalListAclsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAclsResponse =>
    unmarshalListAclsResponseSchema.parse(parseJson(json)),
};

/** Converts ListScopesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListScopesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListScopesRequest): string =>
    jsonBigint.stringify(marshalListScopesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListScopesRequest =>
    unmarshalListScopesRequestSchema.parse(parseJson(json)),
};

/** Converts ListScopesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListScopesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListScopesResponse): string =>
    jsonBigint.stringify(marshalListScopesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListScopesResponse =>
    unmarshalListScopesResponseSchema.parse(parseJson(json)),
};

/** Converts ListSecretsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSecretsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSecretsRequest): string =>
    jsonBigint.stringify(marshalListSecretsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSecretsRequest =>
    unmarshalListSecretsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSecretsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSecretsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSecretsResponse): string =>
    jsonBigint.stringify(marshalListSecretsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSecretsResponse =>
    unmarshalListSecretsResponseSchema.parse(parseJson(json)),
};

/** Converts PutAclRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutAclRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PutAclRequest): string =>
    jsonBigint.stringify(marshalPutAclRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutAclRequest =>
    unmarshalPutAclRequestSchema.parse(parseJson(json)),
};

/** Converts PutAclResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutAclResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: PutAclResponse): string =>
    jsonBigint.stringify(marshalPutAclResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutAclResponse =>
    unmarshalPutAclResponseSchema.parse(parseJson(json)),
};

/** Converts PutSecretRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutSecretRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PutSecretRequest): string =>
    jsonBigint.stringify(marshalPutSecretRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutSecretRequest =>
    unmarshalPutSecretRequestSchema.parse(parseJson(json)),
};

/** Converts PutSecretResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutSecretResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: PutSecretResponse): string =>
    jsonBigint.stringify(marshalPutSecretResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutSecretResponse =>
    unmarshalPutSecretResponseSchema.parse(parseJson(json)),
};

/** Converts SecretMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SecretMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: SecretMetadata): string =>
    jsonBigint.stringify(marshalSecretMetadataSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SecretMetadata =>
    unmarshalSecretMetadataSchema.parse(parseJson(json)),
};

/** Converts SecretScope messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SecretScope = {
  /** Returns the JSON of the message. */
  toJson: (message: SecretScope): string =>
    jsonBigint.stringify(marshalSecretScopeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SecretScope =>
    unmarshalSecretScopeSchema.parse(parseJson(json)),
};
