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
export const ModelVersionStatus = {
  MODEL_VERSION_STATUS_UNKNOWN: 'MODEL_VERSION_STATUS_UNKNOWN',
  /** Request to register a new model version is pending as client uploads model files. */
  PENDING_REGISTRATION: 'PENDING_REGISTRATION',
  /** Request to register a new model version has failed. */
  FAILED_REGISTRATION: 'FAILED_REGISTRATION',
  /** Model version is ready for use. */
  READY: 'READY',
} as const;
export type ModelVersionStatus =
  | (typeof ModelVersionStatus)[keyof typeof ModelVersionStatus]
  | (string & {});

/** A connection that is dependent on a SQL object. */
export interface ConnectionDependency {
  /** Name of the dependent connection: connection_name or catalog.schema.connection_name. */
  connectionName?: string | undefined;
}

export interface CreateRegisteredModelRequest {
  /** The name of the registered model */
  name?: string | undefined;
  /** The name of the catalog where the schema and the registered model reside */
  catalogName?: string | undefined;
  /** The name of the schema where the registered model resides */
  schemaName?: string | undefined;
  /** The identifier of the user who owns the registered model */
  owner?: string | undefined;
  /** The comment attached to the registered model */
  comment?: string | undefined;
  /** The storage location on the cloud under which model version data files are stored */
  storageLocation?: string | undefined;
  /** The unique identifier of the metastore */
  metastoreId?: string | undefined;
  /** The three-level (fully qualified) name of the registered model */
  fullName?: string | undefined;
  /** Creation timestamp of the registered model in milliseconds since the Unix epoch */
  createdAt?: bigint | undefined;
  /** The identifier of the user who created the registered model */
  createdBy?: string | undefined;
  /** Last-update timestamp of the registered model in milliseconds since the Unix epoch */
  updatedAt?: bigint | undefined;
  /** The identifier of the user who updated the registered model last time */
  updatedBy?: string | undefined;
  /** List of aliases associated with the registered model */
  aliases?: RegisteredModelAliasInfo[] | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
}

/** A credential that is dependent on a SQL object. */
export interface CredentialDependency {
  /** Full name of the dependent credential, in the form of __credential_name__. */
  credentialName?: string | undefined;
}

export interface DeleteModelVersionRequest {
  /**
   * The three-level (fully qualified) name of the parent registered model, in the form
   * `catalog_name.schema_name.model_name`.
   */
  fullNameArg?: string | undefined;
  /** The integer version number of the model version */
  versionArg?: bigint | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteModelVersionResponse {}

export interface DeleteRegisteredModelAliasRequest {
  /** The three-level (fully qualified) name of the registered model */
  fullNameArg?: string | undefined;
  /** The name of the alias, at most 255 characters. Names in the form v followed by a number are reserved. */
  aliasArg?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteRegisteredModelAliasResponse {}

export interface DeleteRegisteredModelRequest {
  /** The three-level (fully qualified) name of the registered model */
  fullNameArg?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteRegisteredModelResponse {}

/**
 * A dependency of a SQL object. One of the following fields must be defined:
 * __table__, __function__, __connection__, __credential__, __volume__, or __secret__.
 */
export interface Dependency {
  value?:
    | {
        $case: 'table';
        /** A dependency on a Unity Catalog table. */
        table: TableDependency;
      }
    | {
        $case: 'function';
        /** A dependency on a Unity Catalog function. */
        function: FunctionDependency;
      }
    | {
        $case: 'connection';
        /** A dependency on a Unity Catalog connection. */
        connection: ConnectionDependency;
      }
    | {
        $case: 'credential';
        /** A dependency on a Unity Catalog credential. */
        credential: CredentialDependency;
      }
    | undefined;
}

/** A list of dependencies. */
export interface DependencyList {
  /** Array of dependencies. */
  dependencies?: Dependency[] | undefined;
}

/** A function that is dependent on a SQL object. */
export interface FunctionDependency {
  /** Full name of the dependent function, in the form of __catalog_name__.__schema_name__.__function_name__. */
  functionFullName?: string | undefined;
}

export interface GetModelVersionByAliasRequest {
  /** The three-level (fully qualified) name of the registered model */
  fullNameArg?: string | undefined;
  /** The name of the alias */
  aliasArg?: string | undefined;
  /** Whether to include aliases associated with the model version in the response */
  includeAliases?: boolean | undefined;
}

export interface GetModelVersionRequest {
  /**
   * The three-level (fully qualified) name of the parent registered model, in the form
   * `catalog_name.schema_name.model_name`.
   */
  fullNameArg?: string | undefined;
  /** The integer version number of the model version */
  versionArg?: bigint | undefined;
  /** Whether to include aliases associated with the model version in the response */
  includeAliases?: boolean | undefined;
  /** Whether to include model versions in the response for which the principal can only access selective metadata for */
  includeBrowse?: boolean | undefined;
}

export interface GetRegisteredModelRequest {
  /** The three-level (fully qualified) name of the registered model */
  fullNameArg?: string | undefined;
  /** Whether to include registered model aliases in the response */
  includeAliases?: boolean | undefined;
  /** Whether to include registered models in the response for which the principal can only access selective metadata for */
  includeBrowse?: boolean | undefined;
}

export interface ListModelVersionsRequest {
  /** The full three-level name of the registered model under which to list model versions */
  fullNameArg?: string | undefined;
  /**
   * Maximum number of model versions to return.
   * If not set, the page length is set to a server configured value (100, as of 1/3/2024).
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value(1000, as of 1/3/2024);
   * - when set to 0, the page length is set to a server configured value (100, as of 1/3/2024) (recommended);
   * - when set to a value less than 0, an invalid parameter error is returned;
   */
  maxResults?: bigint | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
  /** Whether to include model versions in the response for which the principal can only access selective metadata for */
  includeBrowse?: boolean | undefined;
}

export interface ListModelVersionsResponse {
  modelVersions?: ModelVersionInfo[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * __page_token__ should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface ListRegisteredModelsRequest {
  /**
   * The identifier of the catalog under which to list registered models.
   * If specified, schema_name must be specified.
   */
  catalogName?: string | undefined;
  /**
   * The identifier of the schema under which to list registered models.
   * If specified, catalog_name must be specified.
   */
  schemaName?: string | undefined;
  /** Whether to include registered models in the response for which the principal can only access selective metadata for */
  includeBrowse?: boolean | undefined;
  /**
   * Max number of registered models to return.
   *
   * If both catalog and schema are specified:
   * - when max_results is not specified, the page length is set to a server configured value (10000, as of 4/2/2024).
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value (10000, as of 4/2/2024);
   * - when set to 0, the page length is set to a server configured value (10000, as of 4/2/2024);
   * - when set to a value less than 0, an invalid parameter error is returned;
   *
   * If neither schema nor catalog is specified:
   * - when max_results is not specified, the page length is set to a server configured value (100, as of 4/2/2024).
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value (1000, as of 4/2/2024);
   * - when set to 0, the page length is set to a server configured value (100, as of 4/2/2024);
   * - when set to a value less than 0, an invalid parameter error is returned;
   */
  maxResults?: bigint | undefined;
  /** Opaque token to send for the next page of results (pagination). */
  pageToken?: string | undefined;
}

export interface ListRegisteredModelsResponse {
  registeredModels?: RegisteredModelInfo[] | undefined;
  /**
   * Opaque token for pagination. Omitted if there are no more results. page_token should
   * be set to this value for fetching the next page.
   */
  nextPageToken?: string | undefined;
}

/**
 * A numbered version of a registered model in Unity Catalog. A model version is identified by the
 * full name of its parent registered model and its version number, or by an alias that points to it.
 * See https://docs.databricks.com/aws/en/machine-learning/manage-model-lifecycle/.
 */
export interface ModelVersionInfo {
  /** The name of the parent registered model of the model version, relative to parent schema */
  modelName?: string | undefined;
  /** The name of the catalog containing the model version */
  catalogName?: string | undefined;
  /** The name of the schema containing the model version, relative to parent catalog */
  schemaName?: string | undefined;
  /** URI indicating the location of the source artifacts (files) for the model version */
  source?: string | undefined;
  /** The comment attached to the model version */
  comment?: string | undefined;
  /**
   * MLflow run ID used when creating the model version, if ``source`` was generated by an
   * experiment run stored in an MLflow tracking server
   */
  runId?: string | undefined;
  /**
   * ID of the <Databricks> workspace containing the MLflow run that generated this model
   * version, if applicable
   */
  runWorkspaceId?: bigint | undefined;
  /** Model version dependencies, for feature-store packaged models */
  modelVersionDependencies?: DependencyList | undefined;
  /**
   * Current status of the model version. Newly created model versions start in
   * PENDING_REGISTRATION status, then move to READY status once the model version files are uploaded and
   * the model version is finalized. Only model versions in READY status can be loaded for inference or
   * served.
   */
  status?: ModelVersionStatus | undefined;
  /** Integer model version number, used to reference the model version in API requests. */
  version?: bigint | undefined;
  /** The storage location on the cloud under which model version data files are stored */
  storageLocation?: string | undefined;
  /** The unique identifier of the metastore containing the model version */
  metastoreId?: string | undefined;
  /** Time at which the model version was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** The identifier of the user who created the model version */
  createdBy?: string | undefined;
  /** Time at which the model version was last updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** The identifier of the user who updated the model version last time */
  updatedBy?: string | undefined;
  /** The unique identifier of the model version */
  id?: string | undefined;
  /** List of aliases associated with the model version */
  aliases?: RegisteredModelAliasInfo[] | undefined;
}

export interface RegisteredModelAliasInfo {
  /** Name of the alias, e.g. 'champion' or 'latest_stable' */
  aliasName?: string | undefined;
  /** Integer version number of the model version to which this alias points. */
  versionNum?: bigint | undefined;
  /** The unique identifier of the alias */
  id?: string | undefined;
  /** The name of the parent registered model of the model version, relative to parent schema */
  modelName?: string | undefined;
  /** The name of the catalog containing the model version */
  catalogName?: string | undefined;
  /** The name of the schema containing the model version, relative to parent catalog */
  schemaName?: string | undefined;
}

export interface RegisteredModelInfo {
  /** The name of the registered model */
  name?: string | undefined;
  /** The name of the catalog where the schema and the registered model reside */
  catalogName?: string | undefined;
  /** The name of the schema where the registered model resides */
  schemaName?: string | undefined;
  /** The identifier of the user who owns the registered model */
  owner?: string | undefined;
  /** The comment attached to the registered model */
  comment?: string | undefined;
  /** The storage location on the cloud under which model version data files are stored */
  storageLocation?: string | undefined;
  /** The unique identifier of the metastore */
  metastoreId?: string | undefined;
  /** The three-level (fully qualified) name of the registered model */
  fullName?: string | undefined;
  /** Creation timestamp of the registered model in milliseconds since the Unix epoch */
  createdAt?: bigint | undefined;
  /** The identifier of the user who created the registered model */
  createdBy?: string | undefined;
  /** Last-update timestamp of the registered model in milliseconds since the Unix epoch */
  updatedAt?: bigint | undefined;
  /** The identifier of the user who updated the registered model last time */
  updatedBy?: string | undefined;
  /** List of aliases associated with the registered model */
  aliases?: RegisteredModelAliasInfo[] | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
}

export interface SetRegisteredModelAliasRequest {
  /** The three-level (fully qualified) name of the registered model */
  fullNameArg?: string | undefined;
  /** The name of the alias, at most 255 characters. Names in the form v followed by a number are reserved. */
  aliasArg?: string | undefined;
  /** The version number of the model version that the alias points to. It must be at least 1. */
  versionNum?: bigint | undefined;
}

/** A table that is dependent on a SQL object. */
export interface TableDependency {
  /** Full name of the dependent table, in the form of __catalog_name__.__schema_name__.__table_name__. */
  tableFullName?: string | undefined;
}

export interface UpdateModelVersionRequest {
  /**
   * The three-level (fully qualified) name of the parent registered model, in the form
   * `catalog_name.schema_name.model_name`.
   */
  fullNameArg?: string | undefined;
  /** The integer version number of the model version */
  versionArg?: bigint | undefined;
  /** The name of the parent registered model of the model version, relative to parent schema */
  modelName?: string | undefined;
  /** The name of the catalog containing the model version */
  catalogName?: string | undefined;
  /** The name of the schema containing the model version, relative to parent catalog */
  schemaName?: string | undefined;
  /** URI indicating the location of the source artifacts (files) for the model version */
  source?: string | undefined;
  /** The comment attached to the model version */
  comment?: string | undefined;
  /**
   * MLflow run ID used when creating the model version, if ``source`` was generated by an
   * experiment run stored in an MLflow tracking server
   */
  runId?: string | undefined;
  /**
   * ID of the <Databricks> workspace containing the MLflow run that generated this model
   * version, if applicable
   */
  runWorkspaceId?: bigint | undefined;
  /** Model version dependencies, for feature-store packaged models */
  modelVersionDependencies?: DependencyList | undefined;
  /**
   * Current status of the model version. Newly created model versions start in
   * PENDING_REGISTRATION status, then move to READY status once the model version files are uploaded and
   * the model version is finalized. Only model versions in READY status can be loaded for inference or
   * served.
   */
  status?: ModelVersionStatus | undefined;
  /** Integer model version number, used to reference the model version in API requests. */
  version?: bigint | undefined;
  /** The storage location on the cloud under which model version data files are stored */
  storageLocation?: string | undefined;
  /** The unique identifier of the metastore containing the model version */
  metastoreId?: string | undefined;
  /** Time at which the model version was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** The identifier of the user who created the model version */
  createdBy?: string | undefined;
  /** Time at which the model version was last updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** The identifier of the user who updated the model version last time */
  updatedBy?: string | undefined;
  /** The unique identifier of the model version */
  id?: string | undefined;
  /** List of aliases associated with the model version */
  aliases?: RegisteredModelAliasInfo[] | undefined;
}

export interface UpdateRegisteredModelRequest {
  /** The three-level (fully qualified) name of the registered model */
  fullNameArg?: string | undefined;
  /** New name for the registered model. */
  newName?: string | undefined;
  /** The name of the registered model */
  name?: string | undefined;
  /** The name of the catalog where the schema and the registered model reside */
  catalogName?: string | undefined;
  /** The name of the schema where the registered model resides */
  schemaName?: string | undefined;
  /** The identifier of the user who owns the registered model */
  owner?: string | undefined;
  /** The comment attached to the registered model */
  comment?: string | undefined;
  /** The storage location on the cloud under which model version data files are stored */
  storageLocation?: string | undefined;
  /** The unique identifier of the metastore */
  metastoreId?: string | undefined;
  /** The three-level (fully qualified) name of the registered model */
  fullName?: string | undefined;
  /** Creation timestamp of the registered model in milliseconds since the Unix epoch */
  createdAt?: bigint | undefined;
  /** The identifier of the user who created the registered model */
  createdBy?: string | undefined;
  /** Last-update timestamp of the registered model in milliseconds since the Unix epoch */
  updatedAt?: bigint | undefined;
  /** The identifier of the user who updated the registered model last time */
  updatedBy?: string | undefined;
  /** List of aliases associated with the registered model */
  aliases?: RegisteredModelAliasInfo[] | undefined;
  /** Indicates whether the principal is limited to retrieving metadata for the associated object through the BROWSE privilege when include_browse is enabled in the request. */
  browseOnly?: boolean | undefined;
}

export const unmarshalConnectionDependencySchema: z.ZodType<ConnectionDependency> =
  z
    .object({
      connection_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      connectionName: d.connection_name,
    }));

export const unmarshalCreateRegisteredModelRequestSchema: z.ZodType<CreateRegisteredModelRequest> =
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
      schema_name: z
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
      storage_location: z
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
      aliases: z
        .array(z.lazy(() => unmarshalRegisteredModelAliasInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      owner: d.owner,
      comment: d.comment,
      storageLocation: d.storage_location,
      metastoreId: d.metastore_id,
      fullName: d.full_name,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      aliases: d.aliases,
      browseOnly: d.browse_only,
    }));

export const unmarshalCredentialDependencySchema: z.ZodType<CredentialDependency> =
  z
    .object({
      credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      credentialName: d.credential_name,
    }));

export const unmarshalDeleteModelVersionRequestSchema: z.ZodType<DeleteModelVersionRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version_arg: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
      versionArg: d.version_arg,
    }));

export const unmarshalDeleteModelVersionResponseSchema: z.ZodType<DeleteModelVersionResponse> =
  z.object({});

export const unmarshalDeleteRegisteredModelAliasRequestSchema: z.ZodType<DeleteRegisteredModelAliasRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      alias_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
      aliasArg: d.alias_arg,
    }));

export const unmarshalDeleteRegisteredModelAliasResponseSchema: z.ZodType<DeleteRegisteredModelAliasResponse> =
  z.object({});

export const unmarshalDeleteRegisteredModelRequestSchema: z.ZodType<DeleteRegisteredModelRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
    }));

export const unmarshalDeleteRegisteredModelResponseSchema: z.ZodType<DeleteRegisteredModelResponse> =
  z.object({});

export const unmarshalDependencySchema: z.ZodType<Dependency> = z
  .object({
    table: z
      .lazy(() => unmarshalTableDependencySchema)
      .nullish()
      .transform(v => v ?? undefined),
    function: z
      .lazy(() => unmarshalFunctionDependencySchema)
      .nullish()
      .transform(v => v ?? undefined),
    connection: z
      .lazy(() => unmarshalConnectionDependencySchema)
      .nullish()
      .transform(v => v ?? undefined),
    credential: z
      .lazy(() => unmarshalCredentialDependencySchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.table, d.function, d.connection, d.credential].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'Dependency.Value: multiple oneof members set'}
  )
  .transform(d => ({
    value:
      d.table !== undefined
        ? {$case: 'table' as const, table: d.table}
        : d.function !== undefined
          ? {$case: 'function' as const, function: d.function}
          : d.connection !== undefined
            ? {$case: 'connection' as const, connection: d.connection}
            : d.credential !== undefined
              ? {$case: 'credential' as const, credential: d.credential}
              : undefined,
  }));

export const unmarshalDependencyListSchema: z.ZodType<DependencyList> = z
  .object({
    dependencies: z
      .array(z.lazy(() => unmarshalDependencySchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    dependencies: d.dependencies,
  }));

export const unmarshalFunctionDependencySchema: z.ZodType<FunctionDependency> =
  z
    .object({
      function_full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      functionFullName: d.function_full_name,
    }));

export const unmarshalGetModelVersionByAliasRequestSchema: z.ZodType<GetModelVersionByAliasRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      alias_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_aliases: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
      aliasArg: d.alias_arg,
      includeAliases: d.include_aliases,
    }));

export const unmarshalGetModelVersionRequestSchema: z.ZodType<GetModelVersionRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version_arg: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      include_aliases: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      include_browse: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
      versionArg: d.version_arg,
      includeAliases: d.include_aliases,
      includeBrowse: d.include_browse,
    }));

export const unmarshalGetRegisteredModelRequestSchema: z.ZodType<GetRegisteredModelRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_aliases: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      include_browse: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
      includeAliases: d.include_aliases,
      includeBrowse: d.include_browse,
    }));

export const unmarshalListModelVersionsRequestSchema: z.ZodType<ListModelVersionsRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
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
      fullNameArg: d.full_name_arg,
      maxResults: d.max_results,
      pageToken: d.page_token,
      includeBrowse: d.include_browse,
    }));

export const unmarshalListModelVersionsResponseSchema: z.ZodType<ListModelVersionsResponse> =
  z
    .object({
      model_versions: z
        .array(z.lazy(() => unmarshalModelVersionInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelVersions: d.model_versions,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListRegisteredModelsRequestSchema: z.ZodType<ListRegisteredModelsRequest> =
  z
    .object({
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_browse: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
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
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      includeBrowse: d.include_browse,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListRegisteredModelsResponseSchema: z.ZodType<ListRegisteredModelsResponse> =
  z
    .object({
      registered_models: z
        .array(z.lazy(() => unmarshalRegisteredModelInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      registeredModels: d.registered_models,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalModelVersionInfoSchema: z.ZodType<ModelVersionInfo> = z
  .object({
    model_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_workspace_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    model_version_dependencies: z
      .lazy(() => unmarshalDependencyListSchema)
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    storage_location: z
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
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    aliases: z
      .array(z.lazy(() => unmarshalRegisteredModelAliasInfoSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    modelName: d.model_name,
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    source: d.source,
    comment: d.comment,
    runId: d.run_id,
    runWorkspaceId: d.run_workspace_id,
    modelVersionDependencies: d.model_version_dependencies,
    status: d.status,
    version: d.version,
    storageLocation: d.storage_location,
    metastoreId: d.metastore_id,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    id: d.id,
    aliases: d.aliases,
  }));

export const unmarshalRegisteredModelAliasInfoSchema: z.ZodType<RegisteredModelAliasInfo> =
  z
    .object({
      alias_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version_num: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      model_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      aliasName: d.alias_name,
      versionNum: d.version_num,
      id: d.id,
      modelName: d.model_name,
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
    }));

export const unmarshalRegisteredModelInfoSchema: z.ZodType<RegisteredModelInfo> =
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
      schema_name: z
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
      storage_location: z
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
      aliases: z
        .array(z.lazy(() => unmarshalRegisteredModelAliasInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      owner: d.owner,
      comment: d.comment,
      storageLocation: d.storage_location,
      metastoreId: d.metastore_id,
      fullName: d.full_name,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      aliases: d.aliases,
      browseOnly: d.browse_only,
    }));

export const unmarshalSetRegisteredModelAliasRequestSchema: z.ZodType<SetRegisteredModelAliasRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      alias_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version_num: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
      aliasArg: d.alias_arg,
      versionNum: d.version_num,
    }));

export const unmarshalTableDependencySchema: z.ZodType<TableDependency> = z
  .object({
    table_full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tableFullName: d.table_full_name,
  }));

export const unmarshalUpdateModelVersionRequestSchema: z.ZodType<UpdateModelVersionRequest> =
  z
    .object({
      full_name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version_arg: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      model_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      run_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      run_workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      model_version_dependencies: z
        .lazy(() => unmarshalDependencyListSchema)
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      storage_location: z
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
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aliases: z
        .array(z.lazy(() => unmarshalRegisteredModelAliasInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
      versionArg: d.version_arg,
      modelName: d.model_name,
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      source: d.source,
      comment: d.comment,
      runId: d.run_id,
      runWorkspaceId: d.run_workspace_id,
      modelVersionDependencies: d.model_version_dependencies,
      status: d.status,
      version: d.version,
      storageLocation: d.storage_location,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      id: d.id,
      aliases: d.aliases,
    }));

export const unmarshalUpdateRegisteredModelRequestSchema: z.ZodType<UpdateRegisteredModelRequest> =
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
      schema_name: z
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
      storage_location: z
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
      aliases: z
        .array(z.lazy(() => unmarshalRegisteredModelAliasInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      browse_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fullNameArg: d.full_name_arg,
      newName: d.new_name,
      name: d.name,
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      owner: d.owner,
      comment: d.comment,
      storageLocation: d.storage_location,
      metastoreId: d.metastore_id,
      fullName: d.full_name,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      aliases: d.aliases,
      browseOnly: d.browse_only,
    }));

export const marshalConnectionDependencySchema: z.ZodType = z
  .object({
    connectionName: z.string().optional(),
  })
  .transform(d => ({
    connection_name: d.connectionName,
  }));

export const marshalCreateRegisteredModelRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageLocation: z.string().optional(),
    metastoreId: z.string().optional(),
    fullName: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    aliases: z
      .array(z.lazy(() => marshalRegisteredModelAliasInfoSchema))
      .optional(),
    browseOnly: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    owner: d.owner,
    comment: d.comment,
    storage_location: d.storageLocation,
    metastore_id: d.metastoreId,
    full_name: d.fullName,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    aliases: d.aliases,
    browse_only: d.browseOnly,
  }));

export const marshalCredentialDependencySchema: z.ZodType = z
  .object({
    credentialName: z.string().optional(),
  })
  .transform(d => ({
    credential_name: d.credentialName,
  }));

export const marshalDeleteModelVersionRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    versionArg: z.bigint().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    version_arg: d.versionArg,
  }));

export const marshalDeleteModelVersionResponseSchema: z.ZodType = z.object({});

export const marshalDeleteRegisteredModelAliasRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    aliasArg: z.string().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    alias_arg: d.aliasArg,
  }));

export const marshalDeleteRegisteredModelAliasResponseSchema: z.ZodType =
  z.object({});

export const marshalDeleteRegisteredModelRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
  }));

export const marshalDeleteRegisteredModelResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalDependencySchema: z.ZodType = z
  .object({
    value: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('table'),
          table: z.lazy(() => marshalTableDependencySchema),
        }),
        z.object({
          $case: z.literal('function'),
          function: z.lazy(() => marshalFunctionDependencySchema),
        }),
        z.object({
          $case: z.literal('connection'),
          connection: z.lazy(() => marshalConnectionDependencySchema),
        }),
        z.object({
          $case: z.literal('credential'),
          credential: z.lazy(() => marshalCredentialDependencySchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.value?.$case === 'table' && {table: d.value.table}),
    ...(d.value?.$case === 'function' && {function: d.value.function}),
    ...(d.value?.$case === 'connection' && {connection: d.value.connection}),
    ...(d.value?.$case === 'credential' && {credential: d.value.credential}),
  }));

export const marshalDependencyListSchema: z.ZodType = z
  .object({
    dependencies: z.array(z.lazy(() => marshalDependencySchema)).optional(),
  })
  .transform(d => ({
    dependencies: d.dependencies,
  }));

export const marshalFunctionDependencySchema: z.ZodType = z
  .object({
    functionFullName: z.string().optional(),
  })
  .transform(d => ({
    function_full_name: d.functionFullName,
  }));

export const marshalGetModelVersionByAliasRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    aliasArg: z.string().optional(),
    includeAliases: z.boolean().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    alias_arg: d.aliasArg,
    include_aliases: d.includeAliases,
  }));

export const marshalGetModelVersionRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    versionArg: z.bigint().optional(),
    includeAliases: z.boolean().optional(),
    includeBrowse: z.boolean().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    version_arg: d.versionArg,
    include_aliases: d.includeAliases,
    include_browse: d.includeBrowse,
  }));

export const marshalGetRegisteredModelRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    includeAliases: z.boolean().optional(),
    includeBrowse: z.boolean().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    include_aliases: d.includeAliases,
    include_browse: d.includeBrowse,
  }));

export const marshalListModelVersionsRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    maxResults: z.bigint().optional(),
    pageToken: z.string().optional(),
    includeBrowse: z.boolean().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    max_results: d.maxResults,
    page_token: d.pageToken,
    include_browse: d.includeBrowse,
  }));

export const marshalListModelVersionsResponseSchema: z.ZodType = z
  .object({
    modelVersions: z
      .array(z.lazy(() => marshalModelVersionInfoSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    model_versions: d.modelVersions,
    next_page_token: d.nextPageToken,
  }));

export const marshalListRegisteredModelsRequestSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    includeBrowse: z.boolean().optional(),
    maxResults: z.bigint().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    include_browse: d.includeBrowse,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListRegisteredModelsResponseSchema: z.ZodType = z
  .object({
    registeredModels: z
      .array(z.lazy(() => marshalRegisteredModelInfoSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    registered_models: d.registeredModels,
    next_page_token: d.nextPageToken,
  }));

export const marshalModelVersionInfoSchema: z.ZodType = z
  .object({
    modelName: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    source: z.string().optional(),
    comment: z.string().optional(),
    runId: z.string().optional(),
    runWorkspaceId: z.bigint().optional(),
    modelVersionDependencies: z
      .lazy(() => marshalDependencyListSchema)
      .optional(),
    status: z.string().optional(),
    version: z.bigint().optional(),
    storageLocation: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    id: z.string().optional(),
    aliases: z
      .array(z.lazy(() => marshalRegisteredModelAliasInfoSchema))
      .optional(),
  })
  .transform(d => ({
    model_name: d.modelName,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    source: d.source,
    comment: d.comment,
    run_id: d.runId,
    run_workspace_id: d.runWorkspaceId,
    model_version_dependencies: d.modelVersionDependencies,
    status: d.status,
    version: d.version,
    storage_location: d.storageLocation,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    id: d.id,
    aliases: d.aliases,
  }));

export const marshalRegisteredModelAliasInfoSchema: z.ZodType = z
  .object({
    aliasName: z.string().optional(),
    versionNum: z.bigint().optional(),
    id: z.string().optional(),
    modelName: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
  })
  .transform(d => ({
    alias_name: d.aliasName,
    version_num: d.versionNum,
    id: d.id,
    model_name: d.modelName,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
  }));

export const marshalRegisteredModelInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageLocation: z.string().optional(),
    metastoreId: z.string().optional(),
    fullName: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    aliases: z
      .array(z.lazy(() => marshalRegisteredModelAliasInfoSchema))
      .optional(),
    browseOnly: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    owner: d.owner,
    comment: d.comment,
    storage_location: d.storageLocation,
    metastore_id: d.metastoreId,
    full_name: d.fullName,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    aliases: d.aliases,
    browse_only: d.browseOnly,
  }));

export const marshalSetRegisteredModelAliasRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    aliasArg: z.string().optional(),
    versionNum: z.bigint().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    alias_arg: d.aliasArg,
    version_num: d.versionNum,
  }));

export const marshalTableDependencySchema: z.ZodType = z
  .object({
    tableFullName: z.string().optional(),
  })
  .transform(d => ({
    table_full_name: d.tableFullName,
  }));

export const marshalUpdateModelVersionRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    versionArg: z.bigint().optional(),
    modelName: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    source: z.string().optional(),
    comment: z.string().optional(),
    runId: z.string().optional(),
    runWorkspaceId: z.bigint().optional(),
    modelVersionDependencies: z
      .lazy(() => marshalDependencyListSchema)
      .optional(),
    status: z.string().optional(),
    version: z.bigint().optional(),
    storageLocation: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    id: z.string().optional(),
    aliases: z
      .array(z.lazy(() => marshalRegisteredModelAliasInfoSchema))
      .optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    version_arg: d.versionArg,
    model_name: d.modelName,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    source: d.source,
    comment: d.comment,
    run_id: d.runId,
    run_workspace_id: d.runWorkspaceId,
    model_version_dependencies: d.modelVersionDependencies,
    status: d.status,
    version: d.version,
    storage_location: d.storageLocation,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    id: d.id,
    aliases: d.aliases,
  }));

export const marshalUpdateRegisteredModelRequestSchema: z.ZodType = z
  .object({
    fullNameArg: z.string().optional(),
    newName: z.string().optional(),
    name: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    storageLocation: z.string().optional(),
    metastoreId: z.string().optional(),
    fullName: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    aliases: z
      .array(z.lazy(() => marshalRegisteredModelAliasInfoSchema))
      .optional(),
    browseOnly: z.boolean().optional(),
  })
  .transform(d => ({
    full_name_arg: d.fullNameArg,
    new_name: d.newName,
    name: d.name,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    owner: d.owner,
    comment: d.comment,
    storage_location: d.storageLocation,
    metastore_id: d.metastoreId,
    full_name: d.fullName,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    aliases: d.aliases,
    browse_only: d.browseOnly,
  }));

/** Converts ConnectionDependency messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ConnectionDependency = {
  /** Returns the JSON of the message. */
  toJson: (message: ConnectionDependency): string =>
    jsonBigint.stringify(marshalConnectionDependencySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ConnectionDependency =>
    unmarshalConnectionDependencySchema.parse(parseJson(json)),
};

/** Converts CreateRegisteredModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRegisteredModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRegisteredModelRequest): string =>
    jsonBigint.stringify(
      marshalCreateRegisteredModelRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRegisteredModelRequest =>
    unmarshalCreateRegisteredModelRequestSchema.parse(parseJson(json)),
};

/** Converts CredentialDependency messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CredentialDependency = {
  /** Returns the JSON of the message. */
  toJson: (message: CredentialDependency): string =>
    jsonBigint.stringify(marshalCredentialDependencySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CredentialDependency =>
    unmarshalCredentialDependencySchema.parse(parseJson(json)),
};

/** Converts DeleteModelVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteModelVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteModelVersionRequest): string =>
    jsonBigint.stringify(marshalDeleteModelVersionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteModelVersionRequest =>
    unmarshalDeleteModelVersionRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteModelVersionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteModelVersionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteModelVersionResponse): string =>
    jsonBigint.stringify(
      marshalDeleteModelVersionResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteModelVersionResponse =>
    unmarshalDeleteModelVersionResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteRegisteredModelAliasRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRegisteredModelAliasRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRegisteredModelAliasRequest): string =>
    jsonBigint.stringify(
      marshalDeleteRegisteredModelAliasRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRegisteredModelAliasRequest =>
    unmarshalDeleteRegisteredModelAliasRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteRegisteredModelAliasResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRegisteredModelAliasResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRegisteredModelAliasResponse): string =>
    jsonBigint.stringify(
      marshalDeleteRegisteredModelAliasResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRegisteredModelAliasResponse =>
    unmarshalDeleteRegisteredModelAliasResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteRegisteredModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRegisteredModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRegisteredModelRequest): string =>
    jsonBigint.stringify(
      marshalDeleteRegisteredModelRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRegisteredModelRequest =>
    unmarshalDeleteRegisteredModelRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteRegisteredModelResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRegisteredModelResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRegisteredModelResponse): string =>
    jsonBigint.stringify(
      marshalDeleteRegisteredModelResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRegisteredModelResponse =>
    unmarshalDeleteRegisteredModelResponseSchema.parse(parseJson(json)),
};

/** Converts Dependency messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Dependency = {
  /** Returns the JSON of the message. */
  toJson: (message: Dependency): string =>
    jsonBigint.stringify(marshalDependencySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Dependency =>
    unmarshalDependencySchema.parse(parseJson(json)),
};

/** Converts DependencyList messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DependencyList = {
  /** Returns the JSON of the message. */
  toJson: (message: DependencyList): string =>
    jsonBigint.stringify(marshalDependencyListSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DependencyList =>
    unmarshalDependencyListSchema.parse(parseJson(json)),
};

/** Converts FunctionDependency messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FunctionDependency = {
  /** Returns the JSON of the message. */
  toJson: (message: FunctionDependency): string =>
    jsonBigint.stringify(marshalFunctionDependencySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FunctionDependency =>
    unmarshalFunctionDependencySchema.parse(parseJson(json)),
};

/** Converts GetModelVersionByAliasRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetModelVersionByAliasRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetModelVersionByAliasRequest): string =>
    jsonBigint.stringify(
      marshalGetModelVersionByAliasRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetModelVersionByAliasRequest =>
    unmarshalGetModelVersionByAliasRequestSchema.parse(parseJson(json)),
};

/** Converts GetModelVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetModelVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetModelVersionRequest): string =>
    jsonBigint.stringify(marshalGetModelVersionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetModelVersionRequest =>
    unmarshalGetModelVersionRequestSchema.parse(parseJson(json)),
};

/** Converts GetRegisteredModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRegisteredModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRegisteredModelRequest): string =>
    jsonBigint.stringify(marshalGetRegisteredModelRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRegisteredModelRequest =>
    unmarshalGetRegisteredModelRequestSchema.parse(parseJson(json)),
};

/** Converts ListModelVersionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListModelVersionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListModelVersionsRequest): string =>
    jsonBigint.stringify(marshalListModelVersionsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListModelVersionsRequest =>
    unmarshalListModelVersionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListModelVersionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListModelVersionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListModelVersionsResponse): string =>
    jsonBigint.stringify(marshalListModelVersionsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListModelVersionsResponse =>
    unmarshalListModelVersionsResponseSchema.parse(parseJson(json)),
};

/** Converts ListRegisteredModelsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRegisteredModelsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRegisteredModelsRequest): string =>
    jsonBigint.stringify(
      marshalListRegisteredModelsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRegisteredModelsRequest =>
    unmarshalListRegisteredModelsRequestSchema.parse(parseJson(json)),
};

/** Converts ListRegisteredModelsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRegisteredModelsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRegisteredModelsResponse): string =>
    jsonBigint.stringify(
      marshalListRegisteredModelsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRegisteredModelsResponse =>
    unmarshalListRegisteredModelsResponseSchema.parse(parseJson(json)),
};

/** Converts ModelVersionInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelVersionInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelVersionInfo): string =>
    jsonBigint.stringify(marshalModelVersionInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelVersionInfo =>
    unmarshalModelVersionInfoSchema.parse(parseJson(json)),
};

/** Converts RegisteredModelAliasInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RegisteredModelAliasInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: RegisteredModelAliasInfo): string =>
    jsonBigint.stringify(marshalRegisteredModelAliasInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RegisteredModelAliasInfo =>
    unmarshalRegisteredModelAliasInfoSchema.parse(parseJson(json)),
};

/** Converts RegisteredModelInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RegisteredModelInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: RegisteredModelInfo): string =>
    jsonBigint.stringify(marshalRegisteredModelInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RegisteredModelInfo =>
    unmarshalRegisteredModelInfoSchema.parse(parseJson(json)),
};

/** Converts SetRegisteredModelAliasRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetRegisteredModelAliasRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SetRegisteredModelAliasRequest): string =>
    jsonBigint.stringify(
      marshalSetRegisteredModelAliasRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetRegisteredModelAliasRequest =>
    unmarshalSetRegisteredModelAliasRequestSchema.parse(parseJson(json)),
};

/** Converts TableDependency messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TableDependency = {
  /** Returns the JSON of the message. */
  toJson: (message: TableDependency): string =>
    jsonBigint.stringify(marshalTableDependencySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TableDependency =>
    unmarshalTableDependencySchema.parse(parseJson(json)),
};

/** Converts UpdateModelVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateModelVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateModelVersionRequest): string =>
    jsonBigint.stringify(marshalUpdateModelVersionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateModelVersionRequest =>
    unmarshalUpdateModelVersionRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateRegisteredModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRegisteredModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRegisteredModelRequest): string =>
    jsonBigint.stringify(
      marshalUpdateRegisteredModelRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRegisteredModelRequest =>
    unmarshalUpdateRegisteredModelRequestSchema.parse(parseJson(json)),
};
