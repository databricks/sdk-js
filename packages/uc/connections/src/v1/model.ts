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
export const ConnectionType = {
  UNKNOWN_CONNECTION_TYPE: 'UNKNOWN_CONNECTION_TYPE',
  MYSQL: 'MYSQL',
  POSTGRESQL: 'POSTGRESQL',
  SNOWFLAKE: 'SNOWFLAKE',
  REDSHIFT: 'REDSHIFT',
  SQLDW: 'SQLDW',
  SQLSERVER: 'SQLSERVER',
  DATABRICKS: 'DATABRICKS',
  SALESFORCE: 'SALESFORCE',
  BIGQUERY: 'BIGQUERY',
  NETSUITE: 'NETSUITE',
  WORKDAY_RAAS: 'WORKDAY_RAAS',
  HIVE_METASTORE: 'HIVE_METASTORE',
  GA4_RAW_DATA: 'GA4_RAW_DATA',
  SERVICENOW: 'SERVICENOW',
  SALESFORCE_DATA_CLOUD: 'SALESFORCE_DATA_CLOUD',
  GLUE: 'GLUE',
  ORACLE: 'ORACLE',
  TERADATA: 'TERADATA',
  HTTP: 'HTTP',
  POWER_BI: 'POWER_BI',
  DYNAMICS365: 'DYNAMICS365',
  CONFLUENCE: 'CONFLUENCE',
  /**
   * Connection to a dbt platform account (formerly dbt Cloud) that the Lakeflow Jobs dbt
   * platform task uses to trigger and monitor dbt platform jobs.
   */
  DBT_PLATFORM: 'DBT_PLATFORM',
  JDBC: 'JDBC',
  META_MARKETING: 'META_MARKETING',
  /** Connection to Google Ads for accessing advertising data. */
  GOOGLE_ADS: 'GOOGLE_ADS',
  /** Connection to TikTok Ads for accessing advertising data. */
  TIKTOK_ADS: 'TIKTOK_ADS',
  HUBSPOT: 'HUBSPOT',
  ZENDESK: 'ZENDESK',
  AWS_SECRETS_MANAGER: 'AWS_SECRETS_MANAGER',
  AZURE_KEY_VAULT: 'AZURE_KEY_VAULT',
  GITHUB: 'GITHUB',
  OUTLOOK: 'OUTLOOK',
  SMARTSHEET: 'SMARTSHEET',
} as const;
export type ConnectionType =
  | (typeof ConnectionType)[keyof typeof ConnectionType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CredentialType = {
  UNKNOWN_CREDENTIAL_TYPE: 'UNKNOWN_CREDENTIAL_TYPE',
  USERNAME_PASSWORD: 'USERNAME_PASSWORD',
  OAUTH_U2M: 'OAUTH_U2M',
  OAUTH_M2M: 'OAUTH_M2M',
  OAUTH_REFRESH_TOKEN: 'OAUTH_REFRESH_TOKEN',
  OAUTH_ACCESS_TOKEN: 'OAUTH_ACCESS_TOKEN',
  OAUTH_RESOURCE_OWNER_PASSWORD: 'OAUTH_RESOURCE_OWNER_PASSWORD',
  SERVICE_CREDENTIAL: 'SERVICE_CREDENTIAL',
  BEARER_TOKEN: 'BEARER_TOKEN',
  OIDC_TOKEN: 'OIDC_TOKEN',
  PEM_PRIVATE_KEY: 'PEM_PRIVATE_KEY',
  OAUTH_U2M_MAPPING: 'OAUTH_U2M_MAPPING',
  ANY_STATIC_CREDENTIAL: 'ANY_STATIC_CREDENTIAL',
  OAUTH_MTLS: 'OAUTH_MTLS',
  SSWS_TOKEN: 'SSWS_TOKEN',
  EDGEGRID_AKAMAI: 'EDGEGRID_AKAMAI',
} as const;
export type CredentialType =
  | (typeof CredentialType)[keyof typeof CredentialType]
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

export interface ConnectionInfo {
  /** Name of the connection. */
  name?: string | undefined;
  /**
   * The type of external data source or service that the connection reaches. The connection type
   * determines which keys are required in options and cannot be changed after creation.
   */
  connectionType?: ConnectionType | undefined;
  /**
   * Username of the current owner of the connection. The creator becomes the owner at creation, and
   * ownership can be transferred on update.
   */
  owner?: string | undefined;
  /**
   * Whether the connection is read only. All connections are currently read only, so a value set on
   * create or update is ignored.
   */
  readOnly?: boolean | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Environment settings for the connection, such as the Java libraries that it needs and the
   * environment version.
   */
  environmentSettings?: EnvironmentSettings | undefined;
  /** Full name of connection. */
  fullName?: string | undefined;
  /** URL of the remote data source. The server derives it from the host, port and path options. */
  url?: string | undefined;
  /**
   * The type of credential that is used to authenticate to the external data source. The server
   * derives it from the connection type and the keys present in options.
   */
  credentialType?: CredentialType | undefined;
  /** Unique identifier of the Connection. */
  connectionId?: string | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this connection was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of connection creator. */
  createdBy?: string | undefined;
  /** Time at which this connection was updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified connection. */
  updatedBy?: string | undefined;
  /** The type of Unity Catalog securable. This is always CONNECTION. */
  securableType?: SecurableType | undefined;
  /** Provisioning status of the connection. */
  provisioningInfo?: ProvisioningInfo | undefined;
  /** A map of key-value properties attached to the securable. */
  options?: Record<string, string> | undefined;
  /**
   * A map of option names to UC Secret references. Keys are connection option names
   * (same as in OptionsKVPairs) and values are UC Secret fully qualified names.
   */
  secrets?: Record<string, string> | undefined;
  /** A map of key-value properties attached to the securable. */
  properties?: Record<string, string> | undefined;
}

export interface CreateConnectionRequest {
  /**
   * Parent schema for schema-level connections, in format "schemas/{catalog}.{schema}".
   * Absent for metastore-level (L1) connections.
   */
  parent?: string | undefined;
  /** Name of the connection. */
  name?: string | undefined;
  /**
   * The type of external data source or service that the connection reaches. The connection type
   * determines which keys are required in options and cannot be changed after creation.
   */
  connectionType?: ConnectionType | undefined;
  /**
   * Username of the current owner of the connection. The creator becomes the owner at creation, and
   * ownership can be transferred on update.
   */
  owner?: string | undefined;
  /**
   * Whether the connection is read only. All connections are currently read only, so a value set on
   * create or update is ignored.
   */
  readOnly?: boolean | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Environment settings for the connection, such as the Java libraries that it needs and the
   * environment version.
   */
  environmentSettings?: EnvironmentSettings | undefined;
  /** Full name of connection. */
  fullName?: string | undefined;
  /** URL of the remote data source. The server derives it from the host, port and path options. */
  url?: string | undefined;
  /**
   * The type of credential that is used to authenticate to the external data source. The server
   * derives it from the connection type and the keys present in options.
   */
  credentialType?: CredentialType | undefined;
  /** Unique identifier of the Connection. */
  connectionId?: string | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this connection was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of connection creator. */
  createdBy?: string | undefined;
  /** Time at which this connection was updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified connection. */
  updatedBy?: string | undefined;
  /** The type of Unity Catalog securable. This is always CONNECTION. */
  securableType?: SecurableType | undefined;
  /** Provisioning status of the connection. */
  provisioningInfo?: ProvisioningInfo | undefined;
  /** A map of key-value properties attached to the securable. */
  options?: Record<string, string> | undefined;
  /**
   * A map of option names to UC Secret references. Keys are connection option names
   * (same as in OptionsKVPairs) and values are UC Secret fully qualified names.
   */
  secrets?: Record<string, string> | undefined;
  /** A map of key-value properties attached to the securable. */
  properties?: Record<string, string> | undefined;
}

export interface DeleteConnectionRequest {
  /** The name of the connection to be deleted. */
  nameArg?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteConnectionResponse {}

export interface EnvironmentSettings {
  javaDependencies?: string[] | undefined;
  environmentVersion?: string | undefined;
}

export interface GetConnectionRequest {
  /** Name of the connection. */
  nameArg?: string | undefined;
}

export interface ListConnectionsRequest {
  /**
   * Maximum number of connections to return.
   * - If not set, all connections are returned (not recommended).
   * - when set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   * - when set to 0, the page length is set to a server configured value (recommended);
   * - when set to a value less than 0, an invalid parameter error is returned;
   */
  maxResults?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
  /** Optional. Parent schema filter for listing schema-level connections, in format "schemas/{catalog}.{schema}". */
  parent?: string | undefined;
}

export interface ListConnectionsResponse {
  /** An array of connection information objects. */
  connections?: ConnectionInfo[] | undefined;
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

export interface UpdateConnectionRequest {
  /** Name of the connection. */
  nameArg?: string | undefined;
  /** New name for the connection. */
  newName?: string | undefined;
  /** Name of the connection. */
  name?: string | undefined;
  /**
   * The type of external data source or service that the connection reaches. The connection type
   * determines which keys are required in options and cannot be changed after creation.
   */
  connectionType?: ConnectionType | undefined;
  /**
   * Username of the current owner of the connection. The creator becomes the owner at creation, and
   * ownership can be transferred on update.
   */
  owner?: string | undefined;
  /**
   * Whether the connection is read only. All connections are currently read only, so a value set on
   * create or update is ignored.
   */
  readOnly?: boolean | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /**
   * Environment settings for the connection, such as the Java libraries that it needs and the
   * environment version.
   */
  environmentSettings?: EnvironmentSettings | undefined;
  /** Full name of connection. */
  fullName?: string | undefined;
  /** URL of the remote data source. The server derives it from the host, port and path options. */
  url?: string | undefined;
  /**
   * The type of credential that is used to authenticate to the external data source. The server
   * derives it from the connection type and the keys present in options.
   */
  credentialType?: CredentialType | undefined;
  /** Unique identifier of the Connection. */
  connectionId?: string | undefined;
  /** Unique identifier of parent metastore. */
  metastoreId?: string | undefined;
  /** Time at which this connection was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of connection creator. */
  createdBy?: string | undefined;
  /** Time at which this connection was updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of user who last modified connection. */
  updatedBy?: string | undefined;
  /** The type of Unity Catalog securable. This is always CONNECTION. */
  securableType?: SecurableType | undefined;
  /** Provisioning status of the connection. */
  provisioningInfo?: ProvisioningInfo | undefined;
  /** A map of key-value properties attached to the securable. */
  options?: Record<string, string> | undefined;
  /**
   * A map of option names to UC Secret references. Keys are connection option names
   * (same as in OptionsKVPairs) and values are UC Secret fully qualified names.
   */
  secrets?: Record<string, string> | undefined;
  /** A map of key-value properties attached to the securable. */
  properties?: Record<string, string> | undefined;
}

export const unmarshalConnectionInfoSchema: z.ZodType<ConnectionInfo> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    connection_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    read_only: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    environment_settings: z
      .lazy(() => unmarshalEnvironmentSettingsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    credential_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    connection_id: z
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
    securable_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    provisioning_info: z
      .lazy(() => unmarshalProvisioningInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    options: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    secrets: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    properties: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    connectionType: d.connection_type,
    owner: d.owner,
    readOnly: d.read_only,
    comment: d.comment,
    environmentSettings: d.environment_settings,
    fullName: d.full_name,
    url: d.url,
    credentialType: d.credential_type,
    connectionId: d.connection_id,
    metastoreId: d.metastore_id,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    securableType: d.securable_type,
    provisioningInfo: d.provisioning_info,
    options: d.options,
    secrets: d.secrets,
    properties: d.properties,
  }));

export const unmarshalCreateConnectionRequestSchema: z.ZodType<CreateConnectionRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      environment_settings: z
        .lazy(() => unmarshalEnvironmentSettingsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_id: z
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
      securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      provisioning_info: z
        .lazy(() => unmarshalProvisioningInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      options: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      secrets: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      properties: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      name: d.name,
      connectionType: d.connection_type,
      owner: d.owner,
      readOnly: d.read_only,
      comment: d.comment,
      environmentSettings: d.environment_settings,
      fullName: d.full_name,
      url: d.url,
      credentialType: d.credential_type,
      connectionId: d.connection_id,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      securableType: d.securable_type,
      provisioningInfo: d.provisioning_info,
      options: d.options,
      secrets: d.secrets,
      properties: d.properties,
    }));

export const unmarshalDeleteConnectionRequestSchema: z.ZodType<DeleteConnectionRequest> =
  z
    .object({
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
    }));

export const unmarshalDeleteConnectionResponseSchema: z.ZodType<DeleteConnectionResponse> =
  z.object({});

export const unmarshalEnvironmentSettingsSchema: z.ZodType<EnvironmentSettings> =
  z
    .object({
      java_dependencies: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      environment_version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      javaDependencies: d.java_dependencies,
      environmentVersion: d.environment_version,
    }));

export const unmarshalGetConnectionRequestSchema: z.ZodType<GetConnectionRequest> =
  z
    .object({
      name_arg: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
    }));

export const unmarshalListConnectionsRequestSchema: z.ZodType<ListConnectionsRequest> =
  z
    .object({
      max_results: z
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
      maxResults: d.max_results,
      pageToken: d.page_token,
      parent: d.parent,
    }));

export const unmarshalListConnectionsResponseSchema: z.ZodType<ListConnectionsResponse> =
  z
    .object({
      connections: z
        .array(z.lazy(() => unmarshalConnectionInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      connections: d.connections,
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

export const unmarshalUpdateConnectionRequestSchema: z.ZodType<UpdateConnectionRequest> =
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
      connection_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      read_only: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      environment_settings: z
        .lazy(() => unmarshalEnvironmentSettingsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      full_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      credential_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      connection_id: z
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
      securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      provisioning_info: z
        .lazy(() => unmarshalProvisioningInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      options: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      secrets: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      properties: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      nameArg: d.name_arg,
      newName: d.new_name,
      name: d.name,
      connectionType: d.connection_type,
      owner: d.owner,
      readOnly: d.read_only,
      comment: d.comment,
      environmentSettings: d.environment_settings,
      fullName: d.full_name,
      url: d.url,
      credentialType: d.credential_type,
      connectionId: d.connection_id,
      metastoreId: d.metastore_id,
      createdAt: d.created_at,
      createdBy: d.created_by,
      updatedAt: d.updated_at,
      updatedBy: d.updated_by,
      securableType: d.securable_type,
      provisioningInfo: d.provisioning_info,
      options: d.options,
      secrets: d.secrets,
      properties: d.properties,
    }));

export const marshalConnectionInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    connectionType: z.string().optional(),
    owner: z.string().optional(),
    readOnly: z.boolean().optional(),
    comment: z.string().optional(),
    environmentSettings: z
      .lazy(() => marshalEnvironmentSettingsSchema)
      .optional(),
    fullName: z.string().optional(),
    url: z.string().optional(),
    credentialType: z.string().optional(),
    connectionId: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    securableType: z.string().optional(),
    provisioningInfo: z.lazy(() => marshalProvisioningInfoSchema).optional(),
    options: z.record(z.string(), z.string()).optional(),
    secrets: z.record(z.string(), z.string()).optional(),
    properties: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    connection_type: d.connectionType,
    owner: d.owner,
    read_only: d.readOnly,
    comment: d.comment,
    environment_settings: d.environmentSettings,
    full_name: d.fullName,
    url: d.url,
    credential_type: d.credentialType,
    connection_id: d.connectionId,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    securable_type: d.securableType,
    provisioning_info: d.provisioningInfo,
    options: d.options,
    secrets: d.secrets,
    properties: d.properties,
  }));

export const marshalCreateConnectionRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    name: z.string().optional(),
    connectionType: z.string().optional(),
    owner: z.string().optional(),
    readOnly: z.boolean().optional(),
    comment: z.string().optional(),
    environmentSettings: z
      .lazy(() => marshalEnvironmentSettingsSchema)
      .optional(),
    fullName: z.string().optional(),
    url: z.string().optional(),
    credentialType: z.string().optional(),
    connectionId: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    securableType: z.string().optional(),
    provisioningInfo: z.lazy(() => marshalProvisioningInfoSchema).optional(),
    options: z.record(z.string(), z.string()).optional(),
    secrets: z.record(z.string(), z.string()).optional(),
    properties: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    parent: d.parent,
    name: d.name,
    connection_type: d.connectionType,
    owner: d.owner,
    read_only: d.readOnly,
    comment: d.comment,
    environment_settings: d.environmentSettings,
    full_name: d.fullName,
    url: d.url,
    credential_type: d.credentialType,
    connection_id: d.connectionId,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    securable_type: d.securableType,
    provisioning_info: d.provisioningInfo,
    options: d.options,
    secrets: d.secrets,
    properties: d.properties,
  }));

export const marshalDeleteConnectionRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
  }));

export const marshalDeleteConnectionResponseSchema: z.ZodType = z.object({});

export const marshalEnvironmentSettingsSchema: z.ZodType = z
  .object({
    javaDependencies: z.array(z.string()).optional(),
    environmentVersion: z.string().optional(),
  })
  .transform(d => ({
    java_dependencies: d.javaDependencies,
    environment_version: d.environmentVersion,
  }));

export const marshalGetConnectionRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
  }));

export const marshalListConnectionsRequestSchema: z.ZodType = z
  .object({
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
    parent: z.string().optional(),
  })
  .transform(d => ({
    max_results: d.maxResults,
    page_token: d.pageToken,
    parent: d.parent,
  }));

export const marshalListConnectionsResponseSchema: z.ZodType = z
  .object({
    connections: z.array(z.lazy(() => marshalConnectionInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    connections: d.connections,
    next_page_token: d.nextPageToken,
  }));

export const marshalProvisioningInfoSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
  })
  .transform(d => ({
    state: d.state,
  }));

export const marshalUpdateConnectionRequestSchema: z.ZodType = z
  .object({
    nameArg: z.string().optional(),
    newName: z.string().optional(),
    name: z.string().optional(),
    connectionType: z.string().optional(),
    owner: z.string().optional(),
    readOnly: z.boolean().optional(),
    comment: z.string().optional(),
    environmentSettings: z
      .lazy(() => marshalEnvironmentSettingsSchema)
      .optional(),
    fullName: z.string().optional(),
    url: z.string().optional(),
    credentialType: z.string().optional(),
    connectionId: z.string().optional(),
    metastoreId: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    securableType: z.string().optional(),
    provisioningInfo: z.lazy(() => marshalProvisioningInfoSchema).optional(),
    options: z.record(z.string(), z.string()).optional(),
    secrets: z.record(z.string(), z.string()).optional(),
    properties: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    name_arg: d.nameArg,
    new_name: d.newName,
    name: d.name,
    connection_type: d.connectionType,
    owner: d.owner,
    read_only: d.readOnly,
    comment: d.comment,
    environment_settings: d.environmentSettings,
    full_name: d.fullName,
    url: d.url,
    credential_type: d.credentialType,
    connection_id: d.connectionId,
    metastore_id: d.metastoreId,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    securable_type: d.securableType,
    provisioning_info: d.provisioningInfo,
    options: d.options,
    secrets: d.secrets,
    properties: d.properties,
  }));

/** Converts ConnectionInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ConnectionInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ConnectionInfo): string =>
    jsonBigint.stringify(marshalConnectionInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ConnectionInfo =>
    unmarshalConnectionInfoSchema.parse(parseJson(json)),
};

/** Converts CreateConnectionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateConnectionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateConnectionRequest): string =>
    jsonBigint.stringify(marshalCreateConnectionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateConnectionRequest =>
    unmarshalCreateConnectionRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteConnectionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteConnectionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteConnectionRequest): string =>
    jsonBigint.stringify(marshalDeleteConnectionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteConnectionRequest =>
    unmarshalDeleteConnectionRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteConnectionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteConnectionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteConnectionResponse): string =>
    jsonBigint.stringify(marshalDeleteConnectionResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteConnectionResponse =>
    unmarshalDeleteConnectionResponseSchema.parse(parseJson(json)),
};

/** Converts EnvironmentSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EnvironmentSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: EnvironmentSettings): string =>
    jsonBigint.stringify(marshalEnvironmentSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EnvironmentSettings =>
    unmarshalEnvironmentSettingsSchema.parse(parseJson(json)),
};

/** Converts GetConnectionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetConnectionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetConnectionRequest): string =>
    jsonBigint.stringify(marshalGetConnectionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetConnectionRequest =>
    unmarshalGetConnectionRequestSchema.parse(parseJson(json)),
};

/** Converts ListConnectionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListConnectionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListConnectionsRequest): string =>
    jsonBigint.stringify(marshalListConnectionsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListConnectionsRequest =>
    unmarshalListConnectionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListConnectionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListConnectionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListConnectionsResponse): string =>
    jsonBigint.stringify(marshalListConnectionsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListConnectionsResponse =>
    unmarshalListConnectionsResponseSchema.parse(parseJson(json)),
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

/** Converts UpdateConnectionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateConnectionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateConnectionRequest): string =>
    jsonBigint.stringify(marshalUpdateConnectionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateConnectionRequest =>
    unmarshalUpdateConnectionRequestSchema.parse(parseJson(json)),
};
