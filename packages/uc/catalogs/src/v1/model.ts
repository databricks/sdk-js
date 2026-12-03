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
export const CatalogIsolationMode = {
  OPEN: 'OPEN',
  ISOLATED: 'ISOLATED',
} as const;
export type CatalogIsolationMode =
  | (typeof CatalogIsolationMode)[keyof typeof CatalogIsolationMode]
  | (string & {});

/** The type of the catalog. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CatalogType = {
  MANAGED_CATALOG: 'MANAGED_CATALOG',
  DELTASHARING_CATALOG: 'DELTASHARING_CATALOG',
  SYSTEM_CATALOG: 'SYSTEM_CATALOG',
  INTERNAL_CATALOG: 'INTERNAL_CATALOG',
  FOREIGN_CATALOG: 'FOREIGN_CATALOG',
  MANAGED_ONLINE_CATALOG: 'MANAGED_ONLINE_CATALOG',
} as const;
export type CatalogType =
  | (typeof CatalogType)[keyof typeof CatalogType]
  | (string & {});

/** The type of Unity Catalog securable. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SecurableType = {
  CATALOG: 'CATALOG',
  SCHEMA: 'SCHEMA',
  TABLE: 'TABLE',
  STORAGE_CREDENTIAL: 'STORAGE_CREDENTIAL',
  EXTERNAL_LOCATION: 'EXTERNAL_LOCATION',
  FUNCTION: 'FUNCTION',
  SHARE: 'SHARE',
  PROVIDER: 'PROVIDER',
  RECIPIENT: 'RECIPIENT',
  CLEAN_ROOM: 'CLEAN_ROOM',
  METASTORE: 'METASTORE',
  PIPELINE: 'PIPELINE',
  VOLUME: 'VOLUME',
  CONNECTION: 'CONNECTION',
  CREDENTIAL: 'CREDENTIAL',
  EXTERNAL_METADATA: 'EXTERNAL_METADATA',
  /** TODO: [UC-2980] Staging tables aren't full-fleged securables yet. */
  STAGING_TABLE: 'STAGING_TABLE',
  MODEL: 'MODEL',
  MODEL_SERVICE: 'MODEL_SERVICE',
  MCP_SERVICE: 'MCP_SERVICE',
  MODEL_PROVIDER_SERVICE: 'MODEL_PROVIDER_SERVICE',
  AGENT_SERVICE: 'AGENT_SERVICE',
  SKILL: 'SKILL',
  /** A Feature Store feature in Unity Catalog. Three-level namespace catalog.schema.feature. */
  FEATURE: 'FEATURE',
} as const;
export type SecurableType =
  | (typeof SecurableType)[keyof typeof SecurableType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ProvisioningInfo_State = {
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  PROVISIONING: 'PROVISIONING',
  ACTIVE: 'ACTIVE',
  FAILED: 'FAILED',
  DELETING: 'DELETING',
  UPDATING: 'UPDATING',
  DEGRADED: 'DEGRADED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ProvisioningInfo_State =
  | (typeof ProvisioningInfo_State)[keyof typeof ProvisioningInfo_State]
  | (string & {});

export interface AzureEncryptionSettings {
  azureTenantId?: string | undefined;
  azureCmkAccessConnectorId?: string | undefined;
  azureCmkManagedIdentityId?: string | undefined;
}

/**
 * A catalog is the first layer of Unity Catalog's three-level namespace and groups the schemas, tables,
 * volumes, and other data assets under it. Catalogs created through this API are standard catalogs,
 * Delta Sharing catalogs created from a share, or foreign catalogs that mirror a database behind a
 * connection to an external data source.
 */
export interface CatalogInfo {
  /**
   * The name of the catalog is stored in lowercase, can be at most 255 characters long, and cannot
   * contain periods, spaces, forward slashes, or control characters.
   */
  name?: string | undefined;
  /** Username of current owner of catalog. */
  owner?: string | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Managed tables and volumes in the catalog are stored under this storage root URL. The path must be
   * inside an external location on which the caller has the CREATE MANAGED STORAGE privilege. If omitted,
   * managed data is stored under the metastore's root storage location, which must then be configured.
   * Delta Sharing catalogs cannot have a storage root.
   */
  storageRoot?: string | undefined;
  /**
   * Whether predictive optimization is enabled for this catalog and the objects under it. Valid values are
   * ENABLE, DISABLE, and INHERIT, where INHERIT applies the account-level setting. Standard catalogs start
   * as INHERIT and other catalog types as DISABLE. It cannot be set when creating a catalog; use the update
   * method instead.
   */
  enablePredictiveOptimization?: string | undefined;
  /**
   * The server sets the catalog type from the create request. Catalogs created through this API are
   * MANAGED_CATALOG (standard catalogs), DELTASHARING_CATALOG when created from a share with provider_name
   * and share_name, or FOREIGN_CATALOG when created from a connection with connection_name. The remaining
   * types are provisioned by Databricks.
   */
  catalogType?: CatalogType | undefined;
  /**
   * The Delta Sharing provider that owns the share must be named here, together with share_name, to
   * create a Delta Sharing catalog that exposes the data of the share on a remote sharing server. The
   * provider cannot be changed after creation.
   */
  providerName?: string | undefined;
  /**
   * The share under the Delta Sharing provider must be named here, together with provider_name, to
   * create a Delta Sharing catalog. The share cannot be changed after creation.
   */
  shareName?: string | undefined;
  /**
   * Naming a connection to an external data source creates a foreign catalog that mirrors a database in
   * that source, which requires ownership of or the CREATE FOREIGN CATALOG privilege on the connection.
   * Connection-specific settings, such as the database to mirror, go in options. The connection cannot be
   * changed after creation.
   */
  connectionName?: string | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this catalog was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of catalog creator. */
  createdBy?: string | undefined;
  /** Time at which this catalog was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified catalog. */
  updatedBy?: string | undefined;
  /**
   * The server derives this full storage location URL for managed tables and volumes within the catalog
   * from storage_root and the catalog ID.
   */
  storageLocation?: string | undefined;
  /**
   * Whether the catalog is accessible from all workspaces attached to the metastore (OPEN) or only from the
   * workspaces bound to it (ISOLATED). It cannot be set when creating a catalog; change it with the update
   * method and manage the bound workspaces with the workspace bindings API. See
   * [Workspace-catalog binding](https://docs.databricks.com/aws/en/catalogs/binding).
   */
  isolationMode?: CatalogIsolationMode | undefined;
  /**
   * Indicates the predictive optimization setting that is in effect for the catalog once inherited values
   * are resolved.
   */
  effectivePredictiveOptimizationFlag?:
    | EffectivePredictiveOptimizationFlag
    | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
  /**
   * Indicates the provisioning status of the catalog. It is present only for catalogs that are provisioned
   * asynchronously.
   */
  provisioningInfo?: ProvisioningInfo | undefined;
  /** The full name of the catalog. Corresponds with the name field. */
  fullName?: string | undefined;
  /** The securable type is always CATALOG for a catalog. */
  securableType?: SecurableType | undefined;
  /**
   * Dropped objects in the catalog remain recoverable for this number of hours before they are permanently
   * purged. The value applies to standard catalogs only, must be 0 or within the range allowed for the
   * metastore, and is inherited by schemas and tables that do not set their own value.
   */
  customMaxRetentionHours?: bigint | undefined;
  /** Customer-managed key (CMK) settings control the encryption at rest of the catalog's managed data. */
  managedEncryptionSettings?: EncryptionSettings | undefined;
  /** A map of key-value properties attached to the securable. */
  properties?: Record<string, string> | undefined;
  /** A map of key-value properties attached to the securable. */
  options?: Record<string, string> | undefined;
}

export interface CreateCatalogRequest {
  /**
   * The name of the catalog is stored in lowercase, can be at most 255 characters long, and cannot
   * contain periods, spaces, forward slashes, or control characters.
   */
  name?: string | undefined;
  /** Username of current owner of catalog. */
  owner?: string | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Managed tables and volumes in the catalog are stored under this storage root URL. The path must be
   * inside an external location on which the caller has the CREATE MANAGED STORAGE privilege. If omitted,
   * managed data is stored under the metastore's root storage location, which must then be configured.
   * Delta Sharing catalogs cannot have a storage root.
   */
  storageRoot?: string | undefined;
  /**
   * Whether predictive optimization is enabled for this catalog and the objects under it. Valid values are
   * ENABLE, DISABLE, and INHERIT, where INHERIT applies the account-level setting. Standard catalogs start
   * as INHERIT and other catalog types as DISABLE. It cannot be set when creating a catalog; use the update
   * method instead.
   */
  enablePredictiveOptimization?: string | undefined;
  /**
   * The server sets the catalog type from the create request. Catalogs created through this API are
   * MANAGED_CATALOG (standard catalogs), DELTASHARING_CATALOG when created from a share with provider_name
   * and share_name, or FOREIGN_CATALOG when created from a connection with connection_name. The remaining
   * types are provisioned by Databricks.
   */
  catalogType?: CatalogType | undefined;
  /**
   * The Delta Sharing provider that owns the share must be named here, together with share_name, to
   * create a Delta Sharing catalog that exposes the data of the share on a remote sharing server. The
   * provider cannot be changed after creation.
   */
  providerName?: string | undefined;
  /**
   * The share under the Delta Sharing provider must be named here, together with provider_name, to
   * create a Delta Sharing catalog. The share cannot be changed after creation.
   */
  shareName?: string | undefined;
  /**
   * Naming a connection to an external data source creates a foreign catalog that mirrors a database in
   * that source, which requires ownership of or the CREATE FOREIGN CATALOG privilege on the connection.
   * Connection-specific settings, such as the database to mirror, go in options. The connection cannot be
   * changed after creation.
   */
  connectionName?: string | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this catalog was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of catalog creator. */
  createdBy?: string | undefined;
  /** Time at which this catalog was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified catalog. */
  updatedBy?: string | undefined;
  /**
   * The server derives this full storage location URL for managed tables and volumes within the catalog
   * from storage_root and the catalog ID.
   */
  storageLocation?: string | undefined;
  /**
   * Whether the catalog is accessible from all workspaces attached to the metastore (OPEN) or only from the
   * workspaces bound to it (ISOLATED). It cannot be set when creating a catalog; change it with the update
   * method and manage the bound workspaces with the workspace bindings API. See
   * [Workspace-catalog binding](https://docs.databricks.com/aws/en/catalogs/binding).
   */
  isolationMode?: CatalogIsolationMode | undefined;
  /**
   * Indicates the predictive optimization setting that is in effect for the catalog once inherited values
   * are resolved.
   */
  effectivePredictiveOptimizationFlag?:
    | EffectivePredictiveOptimizationFlag
    | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
  /**
   * Indicates the provisioning status of the catalog. It is present only for catalogs that are provisioned
   * asynchronously.
   */
  provisioningInfo?: ProvisioningInfo | undefined;
  /** The full name of the catalog. Corresponds with the name field. */
  fullName?: string | undefined;
  /** The securable type is always CATALOG for a catalog. */
  securableType?: SecurableType | undefined;
  /**
   * Dropped objects in the catalog remain recoverable for this number of hours before they are permanently
   * purged. The value applies to standard catalogs only, must be 0 or within the range allowed for the
   * metastore, and is inherited by schemas and tables that do not set their own value.
   */
  customMaxRetentionHours?: bigint | undefined;
  /** Customer-managed key (CMK) settings control the encryption at rest of the catalog's managed data. */
  managedEncryptionSettings?: EncryptionSettings | undefined;
  /** A map of key-value properties attached to the securable. */
  properties?: Record<string, string> | undefined;
  /** A map of key-value properties attached to the securable. */
  options?: Record<string, string> | undefined;
}

export interface DeleteCatalogRequest {
  /** The name of the catalog. */
  nameArg?: string | undefined;
  /** Force deletion even if the catalog is not empty. */
  force?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteCatalogResponse {}

export interface EffectivePredictiveOptimizationFlag {
  /** Whether predictive optimization should be enabled for this object and objects under it. */
  value?: string | undefined;
  /** The type of the object from which the flag was inherited. If there was no inheritance, this field is left blank. */
  inheritedFromType?: string | undefined;
  /** The name of the object from which the flag was inherited. If there was no inheritance, this field is left blank. */
  inheritedFromName?: string | undefined;
}

/**
 * Encryption Settings are used to carry metadata for securable encryption at rest.
 * Currently used for catalogs, we can use the information supplied here to interact with a CMK.
 */
export interface EncryptionSettings {
  /** the CMK uuid in AWS and GCP, null otherwise. */
  customerManagedKeyId?: string | undefined;
  /** the AKV URL in Azure, null otherwise. */
  azureKeyVaultKeyId?: string | undefined;
  /** optional Azure settings - only required if an Azure CMK is used. */
  azureEncryptionSettings?: AzureEncryptionSettings | undefined;
}

export interface GetCatalogRequest {
  /** The name of the catalog. */
  nameArg?: string | undefined;
  /**
   * Whether to return the catalog when the principal can only access selective metadata for it through the
   * BROWSE privilege. The response then has browse_only set to true.
   */
  includeBrowse?: boolean | undefined;
}

export interface ListCatalogsRequest {
  /**
   * Whether to include catalogs for which the principal can only access selective metadata through the
   * BROWSE privilege. Such catalogs are returned with browse_only set to true.
   */
  includeBrowse?: boolean | undefined;
  /**
   * Maximum number of catalogs to return.
   * - when set to 0, the page length is set to a server configured value (recommended);
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - when set to a value less than 0, an invalid parameter error is returned;
   * - If not set, all valid catalogs are returned (not recommended).
   * - Note: The number of returned catalogs might be less than the specified max_results size, even zero.
   * The only definitive indication that no further catalogs can be fetched is when the next_page_token is unset from the response.
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
  /**
   * Whether to include catalogs not bound to the workspace.
   * Effective only if the user has permission to update the catalog–workspace binding.
   */
  includeUnbound?: boolean | undefined;
}

export interface ListCatalogsResponse {
  /** An array of catalog information objects. */
  catalogs?: CatalogInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

/** Status of an asynchronously provisioned resource. */
export interface ProvisioningInfo {
  /** The provisioning state of the resource. */
  state?: ProvisioningInfo_State | undefined;
}

export interface UpdateCatalogRequest {
  /** The name of the catalog. */
  nameArg?: string | undefined;
  /** New name for the catalog. */
  newName?: string | undefined;
  /**
   * The name of the catalog is stored in lowercase, can be at most 255 characters long, and cannot
   * contain periods, spaces, forward slashes, or control characters.
   */
  name?: string | undefined;
  /** Username of current owner of catalog. */
  owner?: string | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Managed tables and volumes in the catalog are stored under this storage root URL. The path must be
   * inside an external location on which the caller has the CREATE MANAGED STORAGE privilege. If omitted,
   * managed data is stored under the metastore's root storage location, which must then be configured.
   * Delta Sharing catalogs cannot have a storage root.
   */
  storageRoot?: string | undefined;
  /**
   * Whether predictive optimization is enabled for this catalog and the objects under it. Valid values are
   * ENABLE, DISABLE, and INHERIT, where INHERIT applies the account-level setting. Standard catalogs start
   * as INHERIT and other catalog types as DISABLE. It cannot be set when creating a catalog; use the update
   * method instead.
   */
  enablePredictiveOptimization?: string | undefined;
  /**
   * The server sets the catalog type from the create request. Catalogs created through this API are
   * MANAGED_CATALOG (standard catalogs), DELTASHARING_CATALOG when created from a share with provider_name
   * and share_name, or FOREIGN_CATALOG when created from a connection with connection_name. The remaining
   * types are provisioned by Databricks.
   */
  catalogType?: CatalogType | undefined;
  /**
   * The Delta Sharing provider that owns the share must be named here, together with share_name, to
   * create a Delta Sharing catalog that exposes the data of the share on a remote sharing server. The
   * provider cannot be changed after creation.
   */
  providerName?: string | undefined;
  /**
   * The share under the Delta Sharing provider must be named here, together with provider_name, to
   * create a Delta Sharing catalog. The share cannot be changed after creation.
   */
  shareName?: string | undefined;
  /**
   * Naming a connection to an external data source creates a foreign catalog that mirrors a database in
   * that source, which requires ownership of or the CREATE FOREIGN CATALOG privilege on the connection.
   * Connection-specific settings, such as the database to mirror, go in options. The connection cannot be
   * changed after creation.
   */
  connectionName?: string | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this catalog was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of catalog creator. */
  createdBy?: string | undefined;
  /** Time at which this catalog was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified catalog. */
  updatedBy?: string | undefined;
  /**
   * The server derives this full storage location URL for managed tables and volumes within the catalog
   * from storage_root and the catalog ID.
   */
  storageLocation?: string | undefined;
  /**
   * Whether the catalog is accessible from all workspaces attached to the metastore (OPEN) or only from the
   * workspaces bound to it (ISOLATED). It cannot be set when creating a catalog; change it with the update
   * method and manage the bound workspaces with the workspace bindings API. See
   * [Workspace-catalog binding](https://docs.databricks.com/aws/en/catalogs/binding).
   */
  isolationMode?: CatalogIsolationMode | undefined;
  /**
   * Indicates the predictive optimization setting that is in effect for the catalog once inherited values
   * are resolved.
   */
  effectivePredictiveOptimizationFlag?:
    | EffectivePredictiveOptimizationFlag
    | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
  /**
   * Indicates the provisioning status of the catalog. It is present only for catalogs that are provisioned
   * asynchronously.
   */
  provisioningInfo?: ProvisioningInfo | undefined;
  /** The full name of the catalog. Corresponds with the name field. */
  fullName?: string | undefined;
  /** The securable type is always CATALOG for a catalog. */
  securableType?: SecurableType | undefined;
  /**
   * Dropped objects in the catalog remain recoverable for this number of hours before they are permanently
   * purged. The value applies to standard catalogs only, must be 0 or within the range allowed for the
   * metastore, and is inherited by schemas and tables that do not set their own value.
   */
  customMaxRetentionHours?: bigint | undefined;
  /** Customer-managed key (CMK) settings control the encryption at rest of the catalog's managed data. */
  managedEncryptionSettings?: EncryptionSettings | undefined;
  /** A map of key-value properties attached to the securable. */
  properties?: Record<string, string> | undefined;
  /** A map of key-value properties attached to the securable. */
  options?: Record<string, string> | undefined;
}

export const unmarshalAzureEncryptionSettingsSchema: z.ZodType<AzureEncryptionSettings> =
  z
    .object({
      azure_tenant_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      azure_cmk_access_connector_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      azure_cmk_managed_identity_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      azureTenantId: d.azure_tenant_id,
      azureCmkAccessConnectorId: d.azure_cmk_access_connector_id,
      azureCmkManagedIdentityId: d.azure_cmk_managed_identity_id,
    }));

export const unmarshalCatalogInfoSchema: z.ZodType<CatalogInfo> = z
  .object({
    name: z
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
    storage_root: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    enable_predictive_optimization: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    catalog_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    provider_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    connection_name: z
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
    storage_location: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    isolation_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_predictive_optimization_flag: z
      .lazy(() => unmarshalEffectivePredictiveOptimizationFlagSchema)
      .nullish()
      .transform(v => v ?? undefined),
    browse_only: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    provisioning_info: z
      .lazy(() => unmarshalProvisioningInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    securable_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    custom_max_retention_hours: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    managed_encryption_settings: z
      .lazy(() => unmarshalEncryptionSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    properties: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    options: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    owner: d.owner,
    comment: d.comment,
    storageRoot: d.storage_root,
    enablePredictiveOptimization: d.enable_predictive_optimization,
    catalogType: d.catalog_type,
    providerName: d.provider_name,
    shareName: d.share_name,
    connectionName: d.connection_name,
    metastoreId: d.metastore_id,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    storageLocation: d.storage_location,
    isolationMode: d.isolation_mode,
    effectivePredictiveOptimizationFlag:
      d.effective_predictive_optimization_flag,
    browseOnly: d.browse_only,
    provisioningInfo: d.provisioning_info,
    fullName: d.full_name,
    securableType: d.securable_type,
    customMaxRetentionHours: d.custom_max_retention_hours,
    managedEncryptionSettings: d.managed_encryption_settings,
    properties: d.properties,
    options: d.options,
  }));

export const unmarshalCreateCatalogRequestSchema: z.ZodType<CreateCatalogRequest> =
  z
    .object({
      name: z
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
      storage_root: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enable_predictive_optimization: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      catalog_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      provider_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      share_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_name: z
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
      storage_location: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      effective_predictive_optimization_flag: z
        .lazy(() => unmarshalEffectivePredictiveOptimizationFlagSchema)
        .nullish()
        .transform(v => v ?? undefined),
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      provisioning_info: z
        .lazy(() => unmarshalProvisioningInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_max_retention_hours: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      managed_encryption_settings: z
        .lazy(() => unmarshalEncryptionSettingsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      properties: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      options: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      owner: d.owner,
      comment: d.comment,
      storageRoot: d.storage_root,
      enablePredictiveOptimization: d.enable_predictive_optimization,
      catalogType: d.catalog_type,
      providerName: d.provider_name,
      shareName: d.share_name,
      connectionName: d.connection_name,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      storageLocation: d.storage_location,
      isolationMode: d.isolation_mode,
      effectivePredictiveOptimizationFlag:
        d.effective_predictive_optimization_flag,
      browseOnly: d.browse_only,
      provisioningInfo: d.provisioning_info,
      fullName: d.full_name,
      securableType: d.securable_type,
      customMaxRetentionHours: d.custom_max_retention_hours,
      managedEncryptionSettings: d.managed_encryption_settings,
      properties: d.properties,
      options: d.options,
    }));

export const unmarshalDeleteCatalogRequestSchema: z.ZodType<DeleteCatalogRequest> =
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

export const unmarshalDeleteCatalogResponseSchema: z.ZodType<DeleteCatalogResponse> =
  z.object({});

export const unmarshalEffectivePredictiveOptimizationFlagSchema: z.ZodType<EffectivePredictiveOptimizationFlag> =
  z
    .object({
      value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      inherited_from_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      inherited_from_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      value: d.value,
      inheritedFromType: d.inherited_from_type,
      inheritedFromName: d.inherited_from_name,
    }));

export const unmarshalEncryptionSettingsSchema: z.ZodType<EncryptionSettings> =
  z
    .object({
      customer_managed_key_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      azure_key_vault_key_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      azure_encryption_settings: z
        .lazy(() => unmarshalAzureEncryptionSettingsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      customerManagedKeyId: d.customer_managed_key_id,
      azureKeyVaultKeyId: d.azure_key_vault_key_id,
      azureEncryptionSettings: d.azure_encryption_settings,
    }));

export const unmarshalGetCatalogRequestSchema: z.ZodType<GetCatalogRequest> = z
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

export const unmarshalListCatalogsRequestSchema: z.ZodType<ListCatalogsRequest> =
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

export const unmarshalListCatalogsResponseSchema: z.ZodType<ListCatalogsResponse> =
  z
    .object({
      catalogs: z
        .array(z.lazy(() => unmarshalCatalogInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      catalogs: d.catalogs,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalProvisioningInfoSchema: z.ZodType<ProvisioningInfo> = z
  .object({
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    state: d.state,
  }));

export const unmarshalUpdateCatalogRequestSchema: z.ZodType<UpdateCatalogRequest> =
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
      name: z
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
      storage_root: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enable_predictive_optimization: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      catalog_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      provider_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      share_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_name: z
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
      storage_location: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      isolation_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      effective_predictive_optimization_flag: z
        .lazy(() => unmarshalEffectivePredictiveOptimizationFlagSchema)
        .nullish()
        .transform(v => v ?? undefined),
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      provisioning_info: z
        .lazy(() => unmarshalProvisioningInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_max_retention_hours: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      managed_encryption_settings: z
        .lazy(() => unmarshalEncryptionSettingsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      properties: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      options: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
      newName: d.new_name,
      name: d.name,
      owner: d.owner,
      comment: d.comment,
      storageRoot: d.storage_root,
      enablePredictiveOptimization: d.enable_predictive_optimization,
      catalogType: d.catalog_type,
      providerName: d.provider_name,
      shareName: d.share_name,
      connectionName: d.connection_name,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      storageLocation: d.storage_location,
      isolationMode: d.isolation_mode,
      effectivePredictiveOptimizationFlag:
        d.effective_predictive_optimization_flag,
      browseOnly: d.browse_only,
      provisioningInfo: d.provisioning_info,
      fullName: d.full_name,
      securableType: d.securable_type,
      customMaxRetentionHours: d.custom_max_retention_hours,
      managedEncryptionSettings: d.managed_encryption_settings,
      properties: d.properties,
      options: d.options,
    }));

export const marshalAzureEncryptionSettingsSchema: z.ZodType = z
  .object({
    azureTenantId: z.string().optional(),
    azureCmkAccessConnectorId: z.string().optional(),
    azureCmkManagedIdentityId: z.string().optional(),
  })
  .transform(d => ({
    azure_tenant_id: d.azureTenantId,
    azure_cmk_access_connector_id: d.azureCmkAccessConnectorId,
    azure_cmk_managed_identity_id: d.azureCmkManagedIdentityId,
  }));

export const marshalCatalogInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageRoot: z.string().optional(),
    enablePredictiveOptimization: z.string().optional(),
    catalogType: z.string().optional(),
    providerName: z.string().optional(),
    shareName: z.string().optional(),
    connectionName: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    storageLocation: z.string().optional(),
    isolationMode: z.string().optional(),
    effectivePredictiveOptimizationFlag: z
      .lazy(() => marshalEffectivePredictiveOptimizationFlagSchema)
      .optional(),
    browseOnly: z.boolean().optional(),
    provisioningInfo: z.lazy(() => marshalProvisioningInfoSchema).optional(),
    fullName: z.string().optional(),
    securableType: z.string().optional(),
    customMaxRetentionHours: z.bigint().optional(),
    managedEncryptionSettings: z
      .lazy(() => marshalEncryptionSettingsSchema)
      .optional(),
    properties: z.record(z.string(), z.string()).optional(),
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    owner: d.owner,
    comment: d.comment,
    storage_root: d.storageRoot,
    enable_predictive_optimization: d.enablePredictiveOptimization,
    catalog_type: d.catalogType,
    provider_name: d.providerName,
    share_name: d.shareName,
    connection_name: d.connectionName,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    storage_location: d.storageLocation,
    isolation_mode: d.isolationMode,
    effective_predictive_optimization_flag:
      d.effectivePredictiveOptimizationFlag,
    browse_only: d.browseOnly,
    provisioning_info: d.provisioningInfo,
    full_name: d.fullName,
    securable_type: d.securableType,
    custom_max_retention_hours: d.customMaxRetentionHours,
    managed_encryption_settings: d.managedEncryptionSettings,
    properties: d.properties,
    options: d.options,
  }));

export const marshalCreateCatalogRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageRoot: z.string().optional(),
    enablePredictiveOptimization: z.string().optional(),
    catalogType: z.string().optional(),
    providerName: z.string().optional(),
    shareName: z.string().optional(),
    connectionName: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    storageLocation: z.string().optional(),
    isolationMode: z.string().optional(),
    effectivePredictiveOptimizationFlag: z
      .lazy(() => marshalEffectivePredictiveOptimizationFlagSchema)
      .optional(),
    browseOnly: z.boolean().optional(),
    provisioningInfo: z.lazy(() => marshalProvisioningInfoSchema).optional(),
    fullName: z.string().optional(),
    securableType: z.string().optional(),
    customMaxRetentionHours: z.bigint().optional(),
    managedEncryptionSettings: z
      .lazy(() => marshalEncryptionSettingsSchema)
      .optional(),
    properties: z.record(z.string(), z.string()).optional(),
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    owner: d.owner,
    comment: d.comment,
    storage_root: d.storageRoot,
    enable_predictive_optimization: d.enablePredictiveOptimization,
    catalog_type: d.catalogType,
    provider_name: d.providerName,
    share_name: d.shareName,
    connection_name: d.connectionName,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    storage_location: d.storageLocation,
    isolation_mode: d.isolationMode,
    effective_predictive_optimization_flag:
      d.effectivePredictiveOptimizationFlag,
    browse_only: d.browseOnly,
    provisioning_info: d.provisioningInfo,
    full_name: d.fullName,
    securable_type: d.securableType,
    custom_max_retention_hours: d.customMaxRetentionHours,
    managed_encryption_settings: d.managedEncryptionSettings,
    properties: d.properties,
    options: d.options,
  }));

export const marshalDeleteCatalogRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    force: z.boolean().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    force: d.force,
  }));

export const marshalDeleteCatalogResponseSchema: z.ZodType = z.object({});

export const marshalEffectivePredictiveOptimizationFlagSchema: z.ZodType = z
  .object({
    value: z.string().optional(),
    inheritedFromType: z.string().optional(),
    inheritedFromName: z.string().optional(),
  })
  .transform(d => ({
    value: d.value,
    inherited_from_type: d.inheritedFromType,
    inherited_from_name: d.inheritedFromName,
  }));

export const marshalEncryptionSettingsSchema: z.ZodType = z
  .object({
    customerManagedKeyId: z.string().optional(),
    azureKeyVaultKeyId: z.string().optional(),
    azureEncryptionSettings: z
      .lazy(() => marshalAzureEncryptionSettingsSchema)
      .optional(),
  })
  .transform(d => ({
    customer_managed_key_id: d.customerManagedKeyId,
    azure_key_vault_key_id: d.azureKeyVaultKeyId,
    azure_encryption_settings: d.azureEncryptionSettings,
  }));

export const marshalGetCatalogRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    includeBrowse: z.boolean().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    include_browse: d.includeBrowse,
  }));

export const marshalListCatalogsRequestSchema: z.ZodType = z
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

export const marshalListCatalogsResponseSchema: z.ZodType = z
  .object({
    catalogs: z.array(z.lazy(() => marshalCatalogInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    catalogs: d.catalogs,
    next_page_token: d.nextPageToken,
  }));

export const marshalProvisioningInfoSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
  })
  .transform(d => ({
    state: d.state,
  }));

export const marshalUpdateCatalogRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    newName: z.string().optional(),
    name: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageRoot: z.string().optional(),
    enablePredictiveOptimization: z.string().optional(),
    catalogType: z.string().optional(),
    providerName: z.string().optional(),
    shareName: z.string().optional(),
    connectionName: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    storageLocation: z.string().optional(),
    isolationMode: z.string().optional(),
    effectivePredictiveOptimizationFlag: z
      .lazy(() => marshalEffectivePredictiveOptimizationFlagSchema)
      .optional(),
    browseOnly: z.boolean().optional(),
    provisioningInfo: z.lazy(() => marshalProvisioningInfoSchema).optional(),
    fullName: z.string().optional(),
    securableType: z.string().optional(),
    customMaxRetentionHours: z.bigint().optional(),
    managedEncryptionSettings: z
      .lazy(() => marshalEncryptionSettingsSchema)
      .optional(),
    properties: z.record(z.string(), z.string()).optional(),
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    new_name: d.newName,
    name: d.name,
    owner: d.owner,
    comment: d.comment,
    storage_root: d.storageRoot,
    enable_predictive_optimization: d.enablePredictiveOptimization,
    catalog_type: d.catalogType,
    provider_name: d.providerName,
    share_name: d.shareName,
    connection_name: d.connectionName,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    storage_location: d.storageLocation,
    isolation_mode: d.isolationMode,
    effective_predictive_optimization_flag:
      d.effectivePredictiveOptimizationFlag,
    browse_only: d.browseOnly,
    provisioning_info: d.provisioningInfo,
    full_name: d.fullName,
    securable_type: d.securableType,
    custom_max_retention_hours: d.customMaxRetentionHours,
    managed_encryption_settings: d.managedEncryptionSettings,
    properties: d.properties,
    options: d.options,
  }));

/** Converts AzureEncryptionSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AzureEncryptionSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: AzureEncryptionSettings): string =>
    jsonBigint.stringify(marshalAzureEncryptionSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AzureEncryptionSettings =>
    unmarshalAzureEncryptionSettingsSchema.parse(parseJson(json)),
};

/** Converts CatalogInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CatalogInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: CatalogInfo): string =>
    jsonBigint.stringify(marshalCatalogInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CatalogInfo =>
    unmarshalCatalogInfoSchema.parse(parseJson(json)),
};

/** Converts CreateCatalogRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCatalogRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCatalogRequest): string =>
    jsonBigint.stringify(marshalCreateCatalogRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCatalogRequest =>
    unmarshalCreateCatalogRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteCatalogRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCatalogRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCatalogRequest): string =>
    jsonBigint.stringify(marshalDeleteCatalogRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCatalogRequest =>
    unmarshalDeleteCatalogRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteCatalogResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCatalogResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCatalogResponse): string =>
    jsonBigint.stringify(marshalDeleteCatalogResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCatalogResponse =>
    unmarshalDeleteCatalogResponseSchema.parse(parseJson(json)),
};

/** Converts EffectivePredictiveOptimizationFlag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EffectivePredictiveOptimizationFlag = {
  /** Returns the JSON of the message. */
  toJson: (message: EffectivePredictiveOptimizationFlag): string =>
    jsonBigint.stringify(
      marshalEffectivePredictiveOptimizationFlagSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EffectivePredictiveOptimizationFlag =>
    unmarshalEffectivePredictiveOptimizationFlagSchema.parse(parseJson(json)),
};

/** Converts EncryptionSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EncryptionSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: EncryptionSettings): string =>
    jsonBigint.stringify(marshalEncryptionSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EncryptionSettings =>
    unmarshalEncryptionSettingsSchema.parse(parseJson(json)),
};

/** Converts GetCatalogRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCatalogRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCatalogRequest): string =>
    jsonBigint.stringify(marshalGetCatalogRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCatalogRequest =>
    unmarshalGetCatalogRequestSchema.parse(parseJson(json)),
};

/** Converts ListCatalogsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCatalogsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCatalogsRequest): string =>
    jsonBigint.stringify(marshalListCatalogsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCatalogsRequest =>
    unmarshalListCatalogsRequestSchema.parse(parseJson(json)),
};

/** Converts ListCatalogsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCatalogsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCatalogsResponse): string =>
    jsonBigint.stringify(marshalListCatalogsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCatalogsResponse =>
    unmarshalListCatalogsResponseSchema.parse(parseJson(json)),
};

/** Converts ProvisioningInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ProvisioningInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ProvisioningInfo): string =>
    jsonBigint.stringify(marshalProvisioningInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ProvisioningInfo =>
    unmarshalProvisioningInfoSchema.parse(parseJson(json)),
};

/** Converts UpdateCatalogRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCatalogRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCatalogRequest): string =>
    jsonBigint.stringify(marshalUpdateCatalogRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCatalogRequest =>
    unmarshalUpdateCatalogRequestSchema.parse(parseJson(json)),
};
