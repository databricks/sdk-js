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

/** Identifies where the schema's secrets are stored. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SchemaInfo_SchemaSecretStorage_StorageType = {
  /** In an update, this value without a connection name resets storage to the managed default. */
  STORAGE_TYPE_UNSPECIFIED: 'STORAGE_TYPE_UNSPECIFIED',
  /** Secrets are stored and managed by Databricks. */
  STORAGE_TYPE_MANAGED: 'STORAGE_TYPE_MANAGED',
  /** Secrets are imported through an external secret-manager connection. */
  STORAGE_TYPE_EXTERNAL: 'STORAGE_TYPE_EXTERNAL',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type SchemaInfo_SchemaSecretStorage_StorageType =
  | (typeof SchemaInfo_SchemaSecretStorage_StorageType)[keyof typeof SchemaInfo_SchemaSecretStorage_StorageType]
  | (string & {});

export interface CreateSchemaRequest {
  /** Name of schema, relative to parent catalog. */
  name?: string | undefined;
  /** Name of parent catalog. */
  catalogName?: string | undefined;
  /**
   * The user or group that owns the schema. The creator becomes the owner, and the owner can be changed
   * only through the update method.
   */
  owner?: string | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Managed tables and volumes in the schema are stored under this storage root URL. The path must be
   * inside an external location on which the caller has the CREATE MANAGED STORAGE privilege. If omitted,
   * managed data is stored under the parent catalog's storage root, or under the metastore's root storage
   * location when the catalog has none. Schemas in Delta Sharing catalogs cannot have a storage root, and
   * schemas in a federated Hive metastore catalog must set one.
   */
  storageRoot?: string | undefined;
  /**
   * Whether predictive optimization is enabled for this schema and the objects under it. Valid values are
   * ENABLE, DISABLE, and INHERIT, where INHERIT applies the parent catalog's setting. New schemas start as
   * INHERIT. It cannot be set when creating a schema; use the update method instead.
   */
  enablePredictiveOptimization?: string | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Full name of schema, in form of __catalog_name__.__schema_name__. */
  fullName?: string | undefined;
  /** Time at which this schema was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of schema creator. */
  createdBy?: string | undefined;
  /** Time at which this schema was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified schema. */
  updatedBy?: string | undefined;
  /** The type of the parent catalog, which the server copies from the catalog. */
  catalogType?: CatalogType | undefined;
  /**
   * The server derives this full storage location URL for managed tables and volumes within the schema
   * from storage_root and the schema ID. It is absent when the schema has no storage root of its own.
   */
  storageLocation?: string | undefined;
  /**
   * Indicates the predictive optimization setting that is in effect for the schema once inherited values
   * are resolved.
   */
  effectivePredictiveOptimizationFlag?:
    | EffectivePredictiveOptimizationFlag
    | undefined;
  /** The unique identifier (UUID) that the server assigns to the schema when it is created. */
  schemaId?: string | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
  /**
   * Dropped objects in the schema remain recoverable for this number of hours before they are permanently
   * purged. The value must be 0 or within the range allowed for the metastore. Schemas that do not set
   * their own value inherit the parent catalog's value.
   */
  customMaxRetentionHours?: bigint | undefined;
  /**
   * Secret storage for a schema directly under a catalog. Create returns the resolved storage,
   * defaulting to managed when omitted. Nested schemas reject this setting and omit it on Create.
   * A full GetSchema returns the external binding or a recorded explicit MANAGED selection.
   * It omits an implicit managed default.
   *
   * On update, omitting this field preserves the binding. An empty object or
   * STORAGE_TYPE_UNSPECIFIED without a connection name resets storage to the managed default.
   * To request managed storage explicitly, set storage_type to STORAGE_TYPE_MANAGED.
   * Switching from managed to external checks that the schema's secret store is empty.
   * After switching between external connections, earlier imports can remain visible until
   * reconciliation. Switching to managed hides imported Unity Catalog entries. Reads can remove
   * those entries, and remaining entries can prevent switching back. Reimport creates new entries
   * with new IDs, so direct grants must be reapplied. Values remain in the external secret manager.
   */
  secretStorage?: SchemaInfo_SchemaSecretStorage | undefined;
  /** A map of key-value properties attached to the securable. */
  properties?: Record<string, string> | undefined;
  /** A map of key-value properties attached to the securable. */
  options?: Record<string, string> | undefined;
}

export interface DeleteSchemaRequest {
  /** Full name of the schema, in the form catalog_name.schema_name. */
  fullNameArg?: string | undefined;
  /** Force deletion even if the schema is not empty. */
  force?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteSchemaResponse {}

export interface EffectivePredictiveOptimizationFlag {
  /** Whether predictive optimization should be enabled for this object and objects under it. */
  value?: string | undefined;
  /** The type of the object from which the flag was inherited. If there was no inheritance, this field is left blank. */
  inheritedFromType?: string | undefined;
  /** The name of the object from which the flag was inherited. If there was no inheritance, this field is left blank. */
  inheritedFromName?: string | undefined;
}

export interface GetSchemaRequest {
  /** Full name of the schema, in the form catalog_name.schema_name. */
  fullNameArg?: string | undefined;
  /**
   * Whether to return the schema when the principal can only access selective metadata for it through the
   * BROWSE privilege. The response then has browse_only set to true.
   */
  includeBrowse?: boolean | undefined;
}

export interface ListSchemasRequest {
  /** Parent catalog for schemas of interest. */
  catalogName?: string | undefined;
  /**
   * Maximum number of schemas to return.
   * If not set, all the schemas are returned (not recommended).
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - when set to 0, the page length is set to a server configured value (recommended);
   * - when set to a value less than 0, an invalid parameter error is returned;
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
  /**
   * Whether to include schemas for which the principal can only access selective metadata through the
   * BROWSE privilege. Such schemas are returned with browse_only set to true.
   */
  includeBrowse?: boolean | undefined;
}

export interface ListSchemasResponse {
  /** An array of schema information objects. */
  schemas?: SchemaInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

/**
 * A schema (also called a database) is the second layer of Unity Catalog's three-level namespace and
 * groups the tables, views, volumes, models, and functions under its parent catalog. Managed tables and
 * volumes in the schema are stored under the schema's storage root when it has one, and otherwise under
 * the storage of the parent catalog or the metastore.
 */
export interface SchemaInfo {
  /** Name of schema, relative to parent catalog. */
  name?: string | undefined;
  /** Name of parent catalog. */
  catalogName?: string | undefined;
  /**
   * The user or group that owns the schema. The creator becomes the owner, and the owner can be changed
   * only through the update method.
   */
  owner?: string | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Managed tables and volumes in the schema are stored under this storage root URL. The path must be
   * inside an external location on which the caller has the CREATE MANAGED STORAGE privilege. If omitted,
   * managed data is stored under the parent catalog's storage root, or under the metastore's root storage
   * location when the catalog has none. Schemas in Delta Sharing catalogs cannot have a storage root, and
   * schemas in a federated Hive metastore catalog must set one.
   */
  storageRoot?: string | undefined;
  /**
   * Whether predictive optimization is enabled for this schema and the objects under it. Valid values are
   * ENABLE, DISABLE, and INHERIT, where INHERIT applies the parent catalog's setting. New schemas start as
   * INHERIT. It cannot be set when creating a schema; use the update method instead.
   */
  enablePredictiveOptimization?: string | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Full name of schema, in form of __catalog_name__.__schema_name__. */
  fullName?: string | undefined;
  /** Time at which this schema was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of schema creator. */
  createdBy?: string | undefined;
  /** Time at which this schema was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified schema. */
  updatedBy?: string | undefined;
  /** The type of the parent catalog, which the server copies from the catalog. */
  catalogType?: CatalogType | undefined;
  /**
   * The server derives this full storage location URL for managed tables and volumes within the schema
   * from storage_root and the schema ID. It is absent when the schema has no storage root of its own.
   */
  storageLocation?: string | undefined;
  /**
   * Indicates the predictive optimization setting that is in effect for the schema once inherited values
   * are resolved.
   */
  effectivePredictiveOptimizationFlag?:
    | EffectivePredictiveOptimizationFlag
    | undefined;
  /** The unique identifier (UUID) that the server assigns to the schema when it is created. */
  schemaId?: string | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
  /**
   * Dropped objects in the schema remain recoverable for this number of hours before they are permanently
   * purged. The value must be 0 or within the range allowed for the metastore. Schemas that do not set
   * their own value inherit the parent catalog's value.
   */
  customMaxRetentionHours?: bigint | undefined;
  /**
   * Secret storage for a schema directly under a catalog. Create returns the resolved storage,
   * defaulting to managed when omitted. Nested schemas reject this setting and omit it on Create.
   * A full GetSchema returns the external binding or a recorded explicit MANAGED selection.
   * It omits an implicit managed default.
   *
   * On update, omitting this field preserves the binding. An empty object or
   * STORAGE_TYPE_UNSPECIFIED without a connection name resets storage to the managed default.
   * To request managed storage explicitly, set storage_type to STORAGE_TYPE_MANAGED.
   * Switching from managed to external checks that the schema's secret store is empty.
   * After switching between external connections, earlier imports can remain visible until
   * reconciliation. Switching to managed hides imported Unity Catalog entries. Reads can remove
   * those entries, and remaining entries can prevent switching back. Reimport creates new entries
   * with new IDs, so direct grants must be reapplied. Values remain in the external secret manager.
   */
  secretStorage?: SchemaInfo_SchemaSecretStorage | undefined;
  /** A map of key-value properties attached to the securable. */
  properties?: Record<string, string> | undefined;
  /** A map of key-value properties attached to the securable. */
  options?: Record<string, string> | undefined;
}

/** Configures how secrets in a schema are stored. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SchemaInfo_SchemaSecretStorage {
  /**
   * To bind external storage, set storage_type to STORAGE_TYPE_EXTERNAL and supply the
   * secret-manager connection name. Omit the name for managed storage. Reads return the
   * connection's current name when available. Updates resolve a supplied name at update time.
   */
  connectionName?: string | undefined;
  /** Whether secrets are managed by Databricks or imported from an external secret manager. */
  storageType?: SchemaInfo_SchemaSecretStorage_StorageType | undefined;
}

export interface UpdateSchemaRequest {
  /** Full name of the schema, in the form catalog_name.schema_name. */
  fullNameArg?: string | undefined;
  /** New name for the schema. */
  newName?: string | undefined;
  /** Name of schema, relative to parent catalog. */
  name?: string | undefined;
  /** Name of parent catalog. */
  catalogName?: string | undefined;
  /**
   * The user or group that owns the schema. The creator becomes the owner, and the owner can be changed
   * only through the update method.
   */
  owner?: string | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Managed tables and volumes in the schema are stored under this storage root URL. The path must be
   * inside an external location on which the caller has the CREATE MANAGED STORAGE privilege. If omitted,
   * managed data is stored under the parent catalog's storage root, or under the metastore's root storage
   * location when the catalog has none. Schemas in Delta Sharing catalogs cannot have a storage root, and
   * schemas in a federated Hive metastore catalog must set one.
   */
  storageRoot?: string | undefined;
  /**
   * Whether predictive optimization is enabled for this schema and the objects under it. Valid values are
   * ENABLE, DISABLE, and INHERIT, where INHERIT applies the parent catalog's setting. New schemas start as
   * INHERIT. It cannot be set when creating a schema; use the update method instead.
   */
  enablePredictiveOptimization?: string | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Full name of schema, in form of __catalog_name__.__schema_name__. */
  fullName?: string | undefined;
  /** Time at which this schema was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of schema creator. */
  createdBy?: string | undefined;
  /** Time at which this schema was last modified, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified schema. */
  updatedBy?: string | undefined;
  /** The type of the parent catalog, which the server copies from the catalog. */
  catalogType?: CatalogType | undefined;
  /**
   * The server derives this full storage location URL for managed tables and volumes within the schema
   * from storage_root and the schema ID. It is absent when the schema has no storage root of its own.
   */
  storageLocation?: string | undefined;
  /**
   * Indicates the predictive optimization setting that is in effect for the schema once inherited values
   * are resolved.
   */
  effectivePredictiveOptimizationFlag?:
    | EffectivePredictiveOptimizationFlag
    | undefined;
  /** The unique identifier (UUID) that the server assigns to the schema when it is created. */
  schemaId?: string | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
  /**
   * Dropped objects in the schema remain recoverable for this number of hours before they are permanently
   * purged. The value must be 0 or within the range allowed for the metastore. Schemas that do not set
   * their own value inherit the parent catalog's value.
   */
  customMaxRetentionHours?: bigint | undefined;
  /**
   * Secret storage for a schema directly under a catalog. Create returns the resolved storage,
   * defaulting to managed when omitted. Nested schemas reject this setting and omit it on Create.
   * A full GetSchema returns the external binding or a recorded explicit MANAGED selection.
   * It omits an implicit managed default.
   *
   * On update, omitting this field preserves the binding. An empty object or
   * STORAGE_TYPE_UNSPECIFIED without a connection name resets storage to the managed default.
   * To request managed storage explicitly, set storage_type to STORAGE_TYPE_MANAGED.
   * Switching from managed to external checks that the schema's secret store is empty.
   * After switching between external connections, earlier imports can remain visible until
   * reconciliation. Switching to managed hides imported Unity Catalog entries. Reads can remove
   * those entries, and remaining entries can prevent switching back. Reimport creates new entries
   * with new IDs, so direct grants must be reapplied. Values remain in the external secret manager.
   */
  secretStorage?: SchemaInfo_SchemaSecretStorage | undefined;
  /** A map of key-value properties attached to the securable. */
  properties?: Record<string, string> | undefined;
  /** A map of key-value properties attached to the securable. */
  options?: Record<string, string> | undefined;
}

export const unmarshalCreateSchemaRequestSchema: z.ZodType<CreateSchemaRequest> =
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
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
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
      catalog_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_location: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      effective_predictive_optimization_flag: z
        .lazy(() => unmarshalEffectivePredictiveOptimizationFlagSchema)
        .nullish()
        .transform(v => v ?? undefined),
      schema_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      custom_max_retention_hours: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      secret_storage: z
        .lazy(() => unmarshalSchemaInfo_SchemaSecretStorageSchema)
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
      catalogName: d.catalog_name,
      owner: d.owner,
      comment: d.comment,
      storageRoot: d.storage_root,
      enablePredictiveOptimization: d.enable_predictive_optimization,
      metastoreId: d.metastore_id,
      fullName: d.full_name,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      catalogType: d.catalog_type,
      storageLocation: d.storage_location,
      effectivePredictiveOptimizationFlag:
        d.effective_predictive_optimization_flag,
      schemaId: d.schema_id,
      browseOnly: d.browse_only,
      customMaxRetentionHours: d.custom_max_retention_hours,
      secretStorage: d.secret_storage,
      properties: d.properties,
      options: d.options,
    }));

export const unmarshalDeleteSchemaRequestSchema: z.ZodType<DeleteSchemaRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
      force: d.force,
    }));

export const unmarshalDeleteSchemaResponseSchema: z.ZodType<DeleteSchemaResponse> =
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

export const unmarshalGetSchemaRequestSchema: z.ZodType<GetSchemaRequest> = z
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

export const unmarshalListSchemasRequestSchema: z.ZodType<ListSchemasRequest> =
  z
    .object({
      catalog_name: z
        .string()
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
      include_browse: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      catalogName: d.catalog_name,
      maxResults: d.max_results,
      pageToken: d.page_token,
      includeBrowse: d.include_browse,
    }));

export const unmarshalListSchemasResponseSchema: z.ZodType<ListSchemasResponse> =
  z
    .object({
      schemas: z
        .array(z.lazy(() => unmarshalSchemaInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      schemas: d.schemas,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalSchemaInfoSchema: z.ZodType<SchemaInfo> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    catalog_name: z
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
    metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    full_name: z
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
    catalog_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    storage_location: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_predictive_optimization_flag: z
      .lazy(() => unmarshalEffectivePredictiveOptimizationFlagSchema)
      .nullish()
      .transform(v => v ?? undefined),
    schema_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    browse_only: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    custom_max_retention_hours: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    secret_storage: z
      .lazy(() => unmarshalSchemaInfo_SchemaSecretStorageSchema)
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
    catalogName: d.catalog_name,
    owner: d.owner,
    comment: d.comment,
    storageRoot: d.storage_root,
    enablePredictiveOptimization: d.enable_predictive_optimization,
    metastoreId: d.metastore_id,
    fullName: d.full_name,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    catalogType: d.catalog_type,
    storageLocation: d.storage_location,
    effectivePredictiveOptimizationFlag:
      d.effective_predictive_optimization_flag,
    schemaId: d.schema_id,
    browseOnly: d.browse_only,
    customMaxRetentionHours: d.custom_max_retention_hours,
    secretStorage: d.secret_storage,
    properties: d.properties,
    options: d.options,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSchemaInfo_SchemaSecretStorageSchema: z.ZodType<SchemaInfo_SchemaSecretStorage> =
  z
    .object({
      connection_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      connectionName: d.connection_name,
      storageType: d.storage_type,
    }));

export const unmarshalUpdateSchemaRequestSchema: z.ZodType<UpdateSchemaRequest> =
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
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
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
      catalog_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      storage_location: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      effective_predictive_optimization_flag: z
        .lazy(() => unmarshalEffectivePredictiveOptimizationFlagSchema)
        .nullish()
        .transform(v => v ?? undefined),
      schema_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      custom_max_retention_hours: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      secret_storage: z
        .lazy(() => unmarshalSchemaInfo_SchemaSecretStorageSchema)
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
      fullNameArg: d.full_name_arg,
      newName: d.new_name,
      name: d.name,
      catalogName: d.catalog_name,
      owner: d.owner,
      comment: d.comment,
      storageRoot: d.storage_root,
      enablePredictiveOptimization: d.enable_predictive_optimization,
      metastoreId: d.metastore_id,
      fullName: d.full_name,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      catalogType: d.catalog_type,
      storageLocation: d.storage_location,
      effectivePredictiveOptimizationFlag:
        d.effective_predictive_optimization_flag,
      schemaId: d.schema_id,
      browseOnly: d.browse_only,
      customMaxRetentionHours: d.custom_max_retention_hours,
      secretStorage: d.secret_storage,
      properties: d.properties,
      options: d.options,
    }));

export const marshalCreateSchemaRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    catalogName: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageRoot: z.string().optional(),
    enablePredictiveOptimization: z.string().optional(),
    metastoreId: z.string().optional(),
    fullName: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    catalogType: z.string().optional(),
    storageLocation: z.string().optional(),
    effectivePredictiveOptimizationFlag: z
      .lazy(() => marshalEffectivePredictiveOptimizationFlagSchema)
      .optional(),
    schemaId: z.string().optional(),
    browseOnly: z.boolean().optional(),
    customMaxRetentionHours: z.bigint().optional(),
    secretStorage: z
      .lazy(() => marshalSchemaInfo_SchemaSecretStorageSchema)
      .optional(),
    properties: z.record(z.string(), z.string()).optional(),
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    catalog_name: d.catalogName,
    owner: d.owner,
    comment: d.comment,
    storage_root: d.storageRoot,
    enable_predictive_optimization: d.enablePredictiveOptimization,
    metastore_id: d.metastoreId,
    full_name: d.fullName,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    catalog_type: d.catalogType,
    storage_location: d.storageLocation,
    effective_predictive_optimization_flag:
      d.effectivePredictiveOptimizationFlag,
    schema_id: d.schemaId,
    browse_only: d.browseOnly,
    custom_max_retention_hours: d.customMaxRetentionHours,
    secret_storage: d.secretStorage,
    properties: d.properties,
    options: d.options,
  }));

export const marshalDeleteSchemaRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    force: z.boolean().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    force: d.force,
  }));

export const marshalDeleteSchemaResponseSchema: z.ZodType = z.object({});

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

export const marshalGetSchemaRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    includeBrowse: z.boolean().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    include_browse: d.includeBrowse,
  }));

export const marshalListSchemasRequestSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
    includeBrowse: z.boolean().optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    max_results: d.maxResults,
    page_token: d.pageToken,
    include_browse: d.includeBrowse,
  }));

export const marshalListSchemasResponseSchema: z.ZodType = z
  .object({
    schemas: z.array(z.lazy(() => marshalSchemaInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    schemas: d.schemas,
    next_page_token: d.nextPageToken,
  }));

export const marshalSchemaInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    catalogName: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageRoot: z.string().optional(),
    enablePredictiveOptimization: z.string().optional(),
    metastoreId: z.string().optional(),
    fullName: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    catalogType: z.string().optional(),
    storageLocation: z.string().optional(),
    effectivePredictiveOptimizationFlag: z
      .lazy(() => marshalEffectivePredictiveOptimizationFlagSchema)
      .optional(),
    schemaId: z.string().optional(),
    browseOnly: z.boolean().optional(),
    customMaxRetentionHours: z.bigint().optional(),
    secretStorage: z
      .lazy(() => marshalSchemaInfo_SchemaSecretStorageSchema)
      .optional(),
    properties: z.record(z.string(), z.string()).optional(),
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    catalog_name: d.catalogName,
    owner: d.owner,
    comment: d.comment,
    storage_root: d.storageRoot,
    enable_predictive_optimization: d.enablePredictiveOptimization,
    metastore_id: d.metastoreId,
    full_name: d.fullName,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    catalog_type: d.catalogType,
    storage_location: d.storageLocation,
    effective_predictive_optimization_flag:
      d.effectivePredictiveOptimizationFlag,
    schema_id: d.schemaId,
    browse_only: d.browseOnly,
    custom_max_retention_hours: d.customMaxRetentionHours,
    secret_storage: d.secretStorage,
    properties: d.properties,
    options: d.options,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSchemaInfo_SchemaSecretStorageSchema: z.ZodType = z
  .object({
    connectionName: z.string().optional(),
    storageType: z.string().optional(),
  })
  .transform(d => ({
    connection_name: d.connectionName,
    storage_type: d.storageType,
  }));

export const marshalUpdateSchemaRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    newName: z.string().optional(),
    name: z.string().optional(),
    catalogName: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageRoot: z.string().optional(),
    enablePredictiveOptimization: z.string().optional(),
    metastoreId: z.string().optional(),
    fullName: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    catalogType: z.string().optional(),
    storageLocation: z.string().optional(),
    effectivePredictiveOptimizationFlag: z
      .lazy(() => marshalEffectivePredictiveOptimizationFlagSchema)
      .optional(),
    schemaId: z.string().optional(),
    browseOnly: z.boolean().optional(),
    customMaxRetentionHours: z.bigint().optional(),
    secretStorage: z
      .lazy(() => marshalSchemaInfo_SchemaSecretStorageSchema)
      .optional(),
    properties: z.record(z.string(), z.string()).optional(),
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    new_name: d.newName,
    name: d.name,
    catalog_name: d.catalogName,
    owner: d.owner,
    comment: d.comment,
    storage_root: d.storageRoot,
    enable_predictive_optimization: d.enablePredictiveOptimization,
    metastore_id: d.metastoreId,
    full_name: d.fullName,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    catalog_type: d.catalogType,
    storage_location: d.storageLocation,
    effective_predictive_optimization_flag:
      d.effectivePredictiveOptimizationFlag,
    schema_id: d.schemaId,
    browse_only: d.browseOnly,
    custom_max_retention_hours: d.customMaxRetentionHours,
    secret_storage: d.secretStorage,
    properties: d.properties,
    options: d.options,
  }));

/** Converts CreateSchemaRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateSchemaRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateSchemaRequest): string =>
    jsonBigint.stringify(marshalCreateSchemaRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateSchemaRequest =>
    unmarshalCreateSchemaRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSchemaRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSchemaRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSchemaRequest): string =>
    jsonBigint.stringify(marshalDeleteSchemaRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSchemaRequest =>
    unmarshalDeleteSchemaRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSchemaResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSchemaResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSchemaResponse): string =>
    jsonBigint.stringify(marshalDeleteSchemaResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSchemaResponse =>
    unmarshalDeleteSchemaResponseSchema.parse(parseJson(json)),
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

/** Converts GetSchemaRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSchemaRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSchemaRequest): string =>
    jsonBigint.stringify(marshalGetSchemaRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSchemaRequest =>
    unmarshalGetSchemaRequestSchema.parse(parseJson(json)),
};

/** Converts ListSchemasRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSchemasRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSchemasRequest): string =>
    jsonBigint.stringify(marshalListSchemasRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSchemasRequest =>
    unmarshalListSchemasRequestSchema.parse(parseJson(json)),
};

/** Converts ListSchemasResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSchemasResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSchemasResponse): string =>
    jsonBigint.stringify(marshalListSchemasResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSchemasResponse =>
    unmarshalListSchemasResponseSchema.parse(parseJson(json)),
};

/** Converts SchemaInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SchemaInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: SchemaInfo): string =>
    jsonBigint.stringify(marshalSchemaInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SchemaInfo =>
    unmarshalSchemaInfoSchema.parse(parseJson(json)),
};

/** Converts SchemaInfo_SchemaSecretStorage messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SchemaInfo_SchemaSecretStorage = {
  /** Returns the JSON of the message. */
  toJson: (message: SchemaInfo_SchemaSecretStorage): string =>
    jsonBigint.stringify(
      marshalSchemaInfo_SchemaSecretStorageSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SchemaInfo_SchemaSecretStorage =>
    unmarshalSchemaInfo_SchemaSecretStorageSchema.parse(parseJson(json)),
};

/** Converts UpdateSchemaRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSchemaRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSchemaRequest): string =>
    jsonBigint.stringify(marshalUpdateSchemaRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSchemaRequest =>
    unmarshalUpdateSchemaRequestSchema.parse(parseJson(json)),
};
