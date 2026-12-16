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

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ProvisioningPhase = {
  /** The default phase. It should not be reported by any synced tables. */
  PROVISIONING_PHASE_UNSPECIFIED: 'PROVISIONING_PHASE_UNSPECIFIED',
  /** Ingestion phase of the synced table. This is when the synced table is ingesting data from the delta table. */
  PROVISIONING_PHASE_MAIN: 'PROVISIONING_PHASE_MAIN',
  /** Index scan phase of the synced table. This is when the synced table is creating indexes on the ingested data. */
  PROVISIONING_PHASE_INDEX_SCAN: 'PROVISIONING_PHASE_INDEX_SCAN',
  /** Index sort phase of the synced table. This is when the synced table is creating indexes on the ingested data. */
  PROVISIONING_PHASE_INDEX_SORT: 'PROVISIONING_PHASE_INDEX_SORT',
} as const;
export type ProvisioningPhase =
  | (typeof ProvisioningPhase)[keyof typeof ProvisioningPhase]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SyncedTableSchedulingPolicy = {
  SYNCED_TABLE_SCHEDULING_POLICY_UNSPECIFIED:
    'SYNCED_TABLE_SCHEDULING_POLICY_UNSPECIFIED',
  /**
   * Pipeline runs continuously after generating the initial data.
   * Requires the source table to have Change Data Feed (CDF) enabled.
   */
  CONTINUOUS: 'CONTINUOUS',
  /**
   * Pipeline stops after generating the initial data and can be triggered later (manually, through a cron job or through data triggers).
   * Requires the source table to have Change Data Feed (CDF) enabled.
   */
  TRIGGERED: 'TRIGGERED',
  /**
   * Pipeline stops after generating the initial data and can be triggered later (manually, through a cron job or through data triggers).
   * Successive updates always perform a full copy of the source table data (no incremental updates).
   * Does not require the source table to have Change Data Feed (CDF) enabled.
   */
  SNAPSHOT: 'SNAPSHOT',
} as const;
export type SyncedTableSchedulingPolicy =
  | (typeof SyncedTableSchedulingPolicy)[keyof typeof SyncedTableSchedulingPolicy]
  | (string & {});

/** The state of a synced table. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SyncedTableState = {
  /** The default state. It should not be reported by any synced tables. */
  SYNCED_TABLE_STATE_UNSPECIFIED: 'SYNCED_TABLE_STATE_UNSPECIFIED',
  /**
   * The synced table has just been created and resources are being provisioned. This is also the
   * catch-all state if there is not a more suitable state to report for the synced table.
   */
  SYNCED_TABLE_PROVISIONING: 'SYNCED_TABLE_PROVISIONING',
  /** The synced table is provisioning resources for the data synchronization pipeline. */
  SYNCED_TABLE_PROVISIONING_PIPELINE_RESOURCES:
    'SYNCED_TABLE_PROVISIONING_PIPELINE_RESOURCES',
  /** The synced table is executing the initial data synchronization. */
  SYNCED_TABLE_PROVISIONING_INITIAL_SNAPSHOT:
    'SYNCED_TABLE_PROVISIONING_INITIAL_SNAPSHOT',
  /** The synced table is ready to serve data. */
  SYNCED_TABLE_ONLINE: 'SYNCED_TABLE_ONLINE',
  /**
   * The synced table is ready to serve data and is continuously updating. Only shown for synced
   * tables using the "Continuous" sync mode.
   */
  SYNCED_TABLE_ONLINE_CONTINUOUS_UPDATE:
    'SYNCED_TABLE_ONLINE_CONTINUOUS_UPDATE',
  /**
   * The synced table is ready to serve data and an active update is in progress. Only shown for
   * synced tables using the "Triggered" sync mode.
   */
  SYNCED_TABLE_ONLINE_TRIGGERED_UPDATE: 'SYNCED_TABLE_ONLINE_TRIGGERED_UPDATE',
  /**
   * The synced table is ready to serve data and there are no active updates. Only shown for synced
   * tables using the "Triggered" sync mode.
   */
  SYNCED_TABLE_ONLINE_NO_PENDING_UPDATE:
    'SYNCED_TABLE_ONLINE_NO_PENDING_UPDATE',
  /** The synced table has encountered an internal error and is not available for serving. */
  SYNCED_TABLED_OFFLINE: 'SYNCED_TABLED_OFFLINE',
  /**
   * The synced table is not available for serving because the data synchronization pipeline has
   * failed. Please review the pipeline event logs to troubleshoot.
   */
  SYNCED_TABLE_OFFLINE_FAILED: 'SYNCED_TABLE_OFFLINE_FAILED',
  /**
   * The data synchronization pipeline has encountered an error but the synced table is still
   * available for serving (potentially stale) data. Please review the pipeline event logs to
   * troubleshoot.
   */
  SYNCED_TABLE_ONLINE_PIPELINE_FAILED: 'SYNCED_TABLE_ONLINE_PIPELINE_FAILED',
  /**
   * The synced table is available for serving, and is provisioning resources for a newly started
   * data synchronization pipeline.
   */
  SYNCED_TABLE_ONLINE_UPDATING_PIPELINE_RESOURCES:
    'SYNCED_TABLE_ONLINE_UPDATING_PIPELINE_RESOURCES',
} as const;
export type SyncedTableState =
  | (typeof SyncedTableState)[keyof typeof SyncedTableState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DatabaseInstance_State = {
  /** Default value, not used */
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  /** The instance is being brought online. */
  STARTING: 'STARTING',
  /** The instance is active and ready to use. */
  AVAILABLE: 'AVAILABLE',
  /** The instance is being deleted. */
  DELETING: 'DELETING',
  /** The instance is stopped. */
  STOPPED: 'STOPPED',
  /** The instance is being updated. */
  UPDATING: 'UPDATING',
  /** The instance is failing over. */
  FAILING_OVER: 'FAILING_OVER',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type DatabaseInstance_State =
  | (typeof DatabaseInstance_State)[keyof typeof DatabaseInstance_State]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DatabaseInstanceRole_IdentityType = {
  /** Default value, not used */
  IDENTITY_TYPE_UNSPECIFIED: 'IDENTITY_TYPE_UNSPECIFIED',
  /** A role without a Databricks identity. */
  PG_ONLY: 'PG_ONLY',
  /** A user in a Databricks workspace. */
  USER: 'USER',
  /** A service principal in a Databricks workspace. */
  SERVICE_PRINCIPAL: 'SERVICE_PRINCIPAL',
  /** A group in a Databricks workspace. */
  GROUP: 'GROUP',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type DatabaseInstanceRole_IdentityType =
  | (typeof DatabaseInstanceRole_IdentityType)[keyof typeof DatabaseInstanceRole_IdentityType]
  | (string & {});

/** Roles that the DatabaseInstanceRole can be a member of. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DatabaseInstanceRole_MembershipRole = {
  /** Indicates that the DatabaseInstanceRole is not a member of any standard, managed roles. */
  MEMBERSHIP_ROLE_UNSPECIFIED: 'MEMBERSHIP_ROLE_UNSPECIFIED',
  /** Indicates membership in DATABRICKS_SUPERUSER, the highest set of privileges exposed to customers. */
  DATABRICKS_SUPERUSER: 'DATABRICKS_SUPERUSER',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type DatabaseInstanceRole_MembershipRole =
  | (typeof DatabaseInstanceRole_MembershipRole)[keyof typeof DatabaseInstanceRole_MembershipRole]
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

/** The level of access that a claim grants on its resources. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RequestedClaims_PermissionSet = {
  PERMISSION_SET_UNSPECIFIED: 'PERMISSION_SET_UNSPECIFIED',
  READ_ONLY: 'READ_ONLY',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type RequestedClaims_PermissionSet =
  | (typeof RequestedClaims_PermissionSet)[keyof typeof RequestedClaims_PermissionSet]
  | (string & {});

/** PostgreSQL-specific target types that can override the default Delta-to-PG mapping. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SyncedTableSpec_PgSpecificType = {
  /** Default value. Indicates that no type override was selected. */
  PG_SPECIFIC_TYPE_UNSPECIFIED: 'PG_SPECIFIC_TYPE_UNSPECIFIED',
  /** Maps the column to the pgvector vector type. */
  PG_SPECIFIC_TYPE_VECTOR: 'PG_SPECIFIC_TYPE_VECTOR',
  /** Maps the column to the pgvector half-precision halfvec type. */
  PG_SPECIFIC_TYPE_HALFVEC: 'PG_SPECIFIC_TYPE_HALFVEC',
  /** Maps the column to a length-bounded character varying(N) type. */
  PG_SPECIFIC_TYPE_VARCHAR: 'PG_SPECIFIC_TYPE_VARCHAR',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type SyncedTableSpec_PgSpecificType =
  | (typeof SyncedTableSpec_PgSpecificType)[keyof typeof SyncedTableSpec_PgSpecificType]
  | (string & {});

export interface CreateDatabaseCatalogRequest {
  catalog?: DatabaseCatalog | undefined;
}

export interface CreateDatabaseInstanceRequest {
  /** Instance to create. */
  databaseInstance?: DatabaseInstance | undefined;
}

export interface CreateDatabaseInstanceRoleRequest {
  instanceName?: string | undefined;
  databaseInstanceRole?: DatabaseInstanceRole | undefined;
  databaseInstanceName?: string | undefined;
}

export interface CreateDatabaseTableRequest {
  table?: DatabaseTable | undefined;
}

export interface CreateSyncedDatabaseTableRequest {
  syncedTable?: SyncedDatabaseTable | undefined;
}

export interface CustomTag {
  /** The key of the custom tag. */
  key?: string | undefined;
  /** The value of the custom tag. */
  value?: string | undefined;
}

/**
 * A Database Catalog registers a Postgres database that lives in a Lakebase database instance as a
 * catalog in Unity Catalog, so that the database's schemas and tables are governed and discoverable
 * through Unity Catalog. For an overview, see
 * https://docs.databricks.com/aws/en/oltp/projects/register-uc.
 */
export interface DatabaseCatalog {
  /** The name of the catalog in Unity Catalog. */
  name?: string | undefined;
  /** The name of the DatabaseInstance housing the database. */
  databaseInstanceName?: string | undefined;
  /**
   * The name of the Postgres database in the instance that the catalog registers. The database must
   * already exist unless create_database_if_not_exists is true. The system databases postgres,
   * databricks_system, template0 and template1 cannot be registered.
   */
  databaseName?: string | undefined;
  /** An immutable UUID identifier for the catalog, assigned when the catalog is created. */
  uid?: string | undefined;
  /**
   * If true, the database named in database_name is created in the instance when it does not already
   * exist, with the calling user as its owner. Defaults to false.
   */
  createDatabaseIfNotExists?: boolean | undefined;
}

/**
 * A short-lived credential for connecting to database instances with the caller's Databricks
 * identity.
 */
export interface DatabaseCredential {
  /** The OAuth token to use as the Postgres password when connecting to a database instance. */
  token?: string | undefined;
  /**
   * The time at which the token expires. Tokens are valid for one hour after they are issued, and a
   * new token is needed to open connections after that time.
   */
  expirationTime?: Temporal.Instant | undefined;
}

/** A DatabaseInstance represents a logical Postgres instance, comprised of both compute and storage. */
export interface DatabaseInstance {
  /** An immutable UUID identifier for the instance. */
  uid?: string | undefined;
  /**
   * The name of the instance. This is the unique identifier for the instance. Must be 1 to 63
   * characters long, contain only letters, digits and hyphens, start with a letter, and not contain
   * consecutive hyphens.
   */
  name?: string | undefined;
  /** The email of the creator of the instance. */
  creator?: string | undefined;
  /** The DNS endpoint to connect to the instance for read+write access. */
  readWriteDns?: string | undefined;
  /** The timestamp when the instance was created. */
  creationTime?: Temporal.Instant | undefined;
  /** The current state of the instance. */
  state?: DatabaseInstance_State | undefined;
  /** The version of Postgres running on the instance. */
  pgVersion?: string | undefined;
  /**
   * The sku of the instance. Valid values are "CU_1", "CU_2", "CU_4", "CU_8". Must be set when
   * creating an instance.
   */
  capacity?: string | undefined;
  /**
   * Deprecated: this field always matches the value of capacity; read capacity instead.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveCapacity?: string | undefined;
  /**
   * Whether to stop the instance. An input only param, see effective_stopped for the output. An
   * instance cannot be created in the stopped state; set this field on update to stop or start
   * the instance.
   */
  stopped?: boolean | undefined;
  /**
   * Whether the instance is stopped.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveStopped?: boolean | undefined;
  /**
   * The number of nodes in the instance, composed of 1 primary and 0 or more secondaries. Defaults to
   * 1 primary and 0 secondaries. This field is input only, see effective_node_count for the output.
   */
  nodeCount?: number | undefined;
  /**
   * The number of nodes in the instance, composed of 1 primary and 0 or more secondaries. Defaults to
   * 1 primary and 0 secondaries.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveNodeCount?: number | undefined;
  /**
   * Whether to enable secondaries to serve read-only traffic. Defaults to false. Requires a
   * node_count greater than 1.
   */
  enableReadableSecondaries?: boolean | undefined;
  /**
   * Whether secondaries serving read-only traffic are enabled. Defaults to false.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveEnableReadableSecondaries?: boolean | undefined;
  /**
   * The DNS endpoint to connect to the instance for read only access. This is only available if
   * enable_readable_secondaries is true.
   */
  readOnlyDns?: string | undefined;
  /**
   * The retention window for the instance. This is the time window in days
   * for which the historical data is retained. The default value is 7 days.
   * Valid values are 2 to 35 days.
   */
  retentionWindowInDays?: number | undefined;
  /**
   * The retention window for the instance. This is the time window in days
   * for which the historical data is retained.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveRetentionWindowInDays?: number | undefined;
  /**
   * The ref of the parent instance. This is only available if the instance is a
   * child instance. A child instance inherits custom_tags and usage_policy_id from
   * its parent and cannot set them.
   * Input: For specifying the parent instance to create a child instance. Optional.
   * Output: Only populated if provided as input to create a child instance.
   */
  parentInstanceRef?: DatabaseInstanceRef | undefined;
  /**
   * The refs of the child instances. This is only available if the instance is
   * parent instance.
   */
  childInstanceRefs?: DatabaseInstanceRef[] | undefined;
  /** Whether to enable PG native password login on the instance. Defaults to false. */
  enablePgNativeLogin?: boolean | undefined;
  /**
   * Whether the instance has PG native password login enabled.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveEnablePgNativeLogin?: boolean | undefined;
  /** The desired usage policy to associate with the instance. */
  usagePolicyId?: string | undefined;
  /**
   * The policy that is applied to the instance.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveUsagePolicyId?: string | undefined;
  /**
   * Custom tags associated with the instance. This field is only included on create and update responses.
   * An instance can have at most 10 tags; keys must be unique ignoring case.
   */
  customTags?: CustomTag[] | undefined;
  /**
   * The recorded custom tags associated with the instance.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveCustomTags?: CustomTag[] | undefined;
}

/**
 * DatabaseInstanceRef is a reference to a database instance. It is used in the
 * DatabaseInstance object to refer to the parent instance of an instance and
 * to refer the child instances of an instance.
 * To specify as a parent instance during creation of an instance,
 * the lsn and branch_time fields are optional. If not specified, the child
 * instance will be created from the latest lsn of the parent.
 * If both lsn and branch_time are specified, the lsn will be used to create
 * the child instance.
 */
export interface DatabaseInstanceRef {
  /** Id of the ref database instance. */
  uid?: string | undefined;
  /** Name of the ref database instance. */
  name?: string | undefined;
  /**
   * User-specified WAL LSN of the ref database instance.
   *
   * Input: For specifying the WAL LSN to create a child instance. Optional.
   * Output: Only populated if provided as input to create a child instance.
   */
  lsn?: string | undefined;
  /**
   * For a parent ref instance, this is the LSN on the parent instance from which the
   * instance was created.
   * For a child ref instance, this is the LSN on the instance from which the child instance
   * was created.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveLsn?: string | undefined;
  /**
   * Branch time of the ref database instance.
   * For a parent ref instance, this is the point in time on the parent instance from which the
   * instance was created.
   * For a child ref instance, this is the point in time on the instance from which the child
   * instance was created.
   * Input: For specifying the point in time to create a child instance. Optional.
   * Output: Only populated if provided as input to create a child instance.
   */
  branchTime?: Temporal.Instant | undefined;
}

/** A DatabaseInstanceRole represents a Postgres role in a database instance. */
export interface DatabaseInstanceRole {
  /** The name of the role. This is the unique identifier for the role in an instance. */
  name?: string | undefined;
  /** The type of the role. */
  identityType?: DatabaseInstanceRole_IdentityType | undefined;
  /** An enum value for a standard role that this role is a member of. */
  membershipRole?: DatabaseInstanceRole_MembershipRole | undefined;
  /** The desired API-exposed Postgres role attribute to associate with the role. Optional. */
  attributes?: DatabaseInstanceRole_Attributes | undefined;
  /**
   * The attributes that are applied to the role.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveAttributes?: DatabaseInstanceRole_Attributes | undefined;
  instanceName?: string | undefined;
}

/**
 * Attributes that can be granted to a Postgres role. We are only implementing a subset for now, see xref:
 * https://www.postgresql.org/docs/16/sql-createrole.html
 * The values follow Postgres keyword naming e.g. CREATEDB, BYPASSRLS, etc. which is why they don't include typical
 * underscores between words. We were requested to make this a nested object/struct representation since these are
 * knobs from an external spec.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface DatabaseInstanceRole_Attributes {
  createdb?: boolean | undefined;
  createrole?: boolean | undefined;
  bypassrls?: boolean | undefined;
}

/**
 * A database table is a table that already exists in a Postgres database of a Lakebase database
 * instance and is registered in Unity Catalog, so that it is governed and discoverable there while
 * the Postgres table remains the source of truth. Unlike a synced table, no data is copied from a
 * Unity Catalog source table into Postgres.
 */
export interface DatabaseTable {
  /**
   * Full three-part (catalog, schema, table) name of the table in Unity Catalog. The catalog must be a
   * standard or default storage catalog; database tables cannot be registered in a database catalog.
   * The schema and table parts must match the schema and table names of the Postgres table that is
   * registered.
   */
  name?: string | undefined;
  /**
   * The name of the database instance that hosts the Postgres table. It must be set when creating a
   * database table.
   */
  databaseInstanceName?: string | undefined;
  /**
   * The name of the Postgres database in the instance that contains the table. It must be set when
   * creating a database table. Tables in the system databases postgres, databricks_system, template0
   * and template1, and tables in the schemas pg_catalog and information_schema, cannot be registered.
   */
  logicalDatabaseName?: string | undefined;
}

export interface DeleteDatabaseCatalogRequest {
  /** The Unity Catalog name of the catalog to delete. */
  name?: string | undefined;
}

export interface DeleteDatabaseInstanceRequest {
  /** Name of the instance to delete. */
  name?: string | undefined;
  /**
   * By default, an instance cannot be deleted if it has descendant instances created via PITR.
   * Setting this flag to true is not supported and the request is rejected; delete the child
   * instances first.
   */
  force?: boolean | undefined;
  /**
   * Deprecated: omitting the field or setting it to true hard deletes the instance. Setting it to
   * false returns a bad request.
   */
  purge?: boolean | undefined;
}

export interface DeleteDatabaseInstanceRoleRequest {
  instanceName?: string | undefined;
  name?: string | undefined;
  reassignOwnedTo?: string | undefined;
  /** This is the AIP standard name for the equivalent of Postgres' `IF EXISTS` option */
  allowMissing?: boolean | undefined;
}

export interface DeleteDatabaseTableRequest {
  /** Specifies the database table by its full three-part (catalog, schema, table) name. */
  name?: string | undefined;
}

export interface DeleteSyncedDatabaseTableRequest {
  /** Specifies the synced table by its full three-part (catalog, schema, table) name. */
  name?: string | undefined;
  /**
   * When true, the Postgres table is also dropped from the database. When false, the synced table is
   * unregistered from Unity Catalog and its pipeline stops syncing it, but the Postgres table and its
   * data are kept.
   */
  purgeData?: boolean | undefined;
}

export interface DeltaTableSyncInfo {
  /** The Delta Lake commit version that was last successfully synced. */
  deltaCommitVersion?: bigint | undefined;
  /**
   * The timestamp when the above Delta version was committed in the source Delta table.
   * Note: This is the Delta commit time, not the time the data was written to the synced table.
   */
  deltaCommitTimestamp?: Temporal.Instant | undefined;
}

export interface FindDatabaseInstanceByUidRequest {
  /** UID of the instance to get, as returned in the uid field of the instance. */
  uid?: string | undefined;
}

/** Generates a credential that can be used to access database instances */
export interface GenerateDatabaseCredentialRequest {
  /**
   * A client-generated identifier for this request, such as a UUID. The request fails when it is
   * omitted.
   */
  requestId?: string | undefined;
  /**
   * Names of the database instances to connect to with the credential. Every named instance must
   * exist in the workspace, or the request fails. At least one of instance_names or claims must be
   * specified.
   */
  instanceNames?: string[] | undefined;
  /**
   * Unity Catalog permissions to embed in the credential. Databricks verifies that the caller holds
   * each permission in Unity Catalog and records a reference to it in the token. When the user
   * connects, Postgres grants them the matching privileges on the Postgres objects that back those
   * Unity Catalog resources. Each resource must have a Postgres counterpart, such as a synced table
   * or a table in a database catalog.
   */
  claims?: RequestedClaims[] | undefined;
}

export interface GetDatabaseCatalogRequest {
  /** The Unity Catalog name of the catalog to retrieve. */
  name?: string | undefined;
}

export interface GetDatabaseInstanceRequest {
  /** Name of the instance to get. */
  name?: string | undefined;
}

export interface GetDatabaseInstanceRoleRequest {
  instanceName?: string | undefined;
  name?: string | undefined;
}

export interface GetDatabaseTableRequest {
  /** Specifies the database table by its full three-part (catalog, schema, table) name. */
  name?: string | undefined;
}

export interface GetSyncedDatabaseTableRequest {
  /** Specifies the synced table by its full three-part (catalog, schema, table) name. */
  name?: string | undefined;
}

export interface ListDatabaseCatalogsRequest {
  /** Name of the instance to get database catalogs for. */
  instanceName?: string | undefined;
  /** Pagination token to go to the next page of synced database tables. Requests first page if absent. */
  pageToken?: string | undefined;
  /** Upper bound for items returned. */
  pageSize?: number | undefined;
}

export interface ListDatabaseCatalogsResponse {
  databaseCatalogs?: DatabaseCatalog[] | undefined;
  /** Pagination token to request the next page of database catalogs. */
  nextPageToken?: string | undefined;
}

export interface ListDatabaseInstanceRolesRequest {
  instanceName?: string | undefined;
  /** Pagination token to go to the next page of Database Instances. Requests first page if absent. */
  pageToken?: string | undefined;
  /** Upper bound for items returned. */
  pageSize?: number | undefined;
}

export interface ListDatabaseInstanceRolesResponse {
  /** List of database instance roles. */
  databaseInstanceRoles?: DatabaseInstanceRole[] | undefined;
  /** Pagination token to request the next page of instances. */
  nextPageToken?: string | undefined;
}

export interface ListDatabaseInstancesRequest {
  /** Pagination token to go to the next page of Database Instances. Requests first page if absent. */
  pageToken?: string | undefined;
  /** Upper bound for items returned. Defaults to 100, which is also the maximum value. */
  pageSize?: number | undefined;
}

export interface ListDatabaseInstancesResponse {
  /** List of instances. */
  databaseInstances?: DatabaseInstance[] | undefined;
  /** Pagination token to request the next page of instances. */
  nextPageToken?: string | undefined;
}

export interface ListSyncedDatabaseTablesRequest {
  /** Name of the instance to get synced tables for. */
  instanceName?: string | undefined;
  /** Pagination token to go to the next page of synced database tables. Requests first page if absent. */
  pageToken?: string | undefined;
  /** Upper bound for items returned. */
  pageSize?: number | undefined;
}

export interface ListSyncedDatabaseTablesResponse {
  syncedTables?: SyncedDatabaseTable[] | undefined;
  /** Pagination token to request the next page of synced tables. */
  nextPageToken?: string | undefined;
}

/**
 * Custom fields that user can set for pipeline while creating SyncedDatabaseTable.
 * Note that other fields of pipeline are still inferred by table def internally
 */
export interface NewPipelineSpec {
  /**
   * This field needs to be specified if the destination catalog is a managed postgres catalog.
   *
   * UC catalog for the pipeline to store intermediate files (checkpoints, event logs etc).
   * This needs to be a standard catalog where the user has permissions to create Delta tables.
   */
  storageCatalog?: string | undefined;
  /**
   * This field needs to be specified if the destination catalog is a managed postgres catalog.
   *
   * UC schema for the pipeline to store intermediate files (checkpoints, event logs etc).
   * This needs to be in the standard catalog where the user has permissions to create Delta tables.
   */
  storageSchema?: string | undefined;
  /** Budget policy to set on the newly created pipeline. */
  budgetPolicyId?: string | undefined;
}

/**
 * Copied over from managed-catalog/api/messages/common.proto to decouple SDK packages.
 * xref go/unified-api-packages-dd
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ProvisioningInfo {}

export interface RequestedClaims {
  /**
   * The level of access that the credential grants on the listed resources. READ_ONLY covers SELECT
   * on each table, along with USE SCHEMA on its schema and USE CATALOG on its catalog.
   */
  permissionSet?: RequestedClaims_PermissionSet | undefined;
  /** The Unity Catalog resources that the permission set applies to. */
  resources?: RequestedResource[] | undefined;
}

export interface RequestedResource {
  /** Might add UC_SCHEMA & UC_CATALOG later */
  resourceName?:
    | {$case: 'unspecifiedResourceName'; unspecifiedResourceName: string}
    | {
        $case: 'tableName';
        /**
         * The full three-level Unity Catalog name of the database table or synced table, in the form
         * catalog.schema.table.
         */
        tableName: string;
      }
    | undefined;
}

/**
 * A synced table is a Postgres table in a Lakebase database instance that Databricks keeps in sync
 * with a source table in Unity Catalog. A data synchronization pipeline loads the source data and
 * then applies later changes according to the scheduling policy, so the table can serve low-latency
 * queries without a hand-built ETL process. For an overview, see
 * https://docs.databricks.com/aws/en/oltp/projects/sync-tables.
 */
export interface SyncedDatabaseTable {
  /** Full three-part (catalog, schema, table) name of the table. */
  name?: string | undefined;
  /**
   * Name of the target database instance. This is required when creating synced database tables in standard catalogs.
   * This is optional when creating synced database tables in registered catalogs. If this field is specified
   * when creating synced database tables in registered catalogs, the database instance name MUST
   * match that of the registered catalog (or the request will be rejected).
   */
  databaseInstanceName?: string | undefined;
  /**
   * The name of the database instance that this table is registered to. This field is always returned; for
   * tables inside database catalogs it is the database instance associated with the catalog.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveDatabaseInstanceName?: string | undefined;
  /**
   * Target Postgres database object (logical database) name for this table.
   *
   * When creating a synced table in a registered Postgres catalog, the
   * target Postgres database name is inferred to be that of the registered catalog.
   * If this field is specified in this scenario, the Postgres database name MUST
   * match that of the registered catalog (or the request will be rejected).
   *
   * When creating a synced table in a standard catalog, this field is required.
   * In this scenario, specifying this field will allow targeting an arbitrary postgres database.
   * If this database does not exist yet, it is created when `create_database_objects_if_missing` in `spec` is true.
   */
  logicalDatabaseName?: string | undefined;
  /**
   * The name of the logical database that this table is registered to.
   * This is an output only field that contains the value computed from the input field combined with
   * server side defaults. Use the field without the effective_ prefix to set the value.
   */
  effectiveLogicalDatabaseName?: string | undefined;
  /** Specifies the source table, the key columns and how the data synchronization pipeline runs. */
  spec?: SyncedTableSpec | undefined;
  /**
   * The provisioning state of the synced table entity in Unity Catalog. This is distinct from the
   * state of the data synchronization pipeline (i.e. the table may be in "ACTIVE" but the pipeline
   * may be in "PROVISIONING" as it runs asynchronously).
   */
  unityCatalogProvisioningState?: ProvisioningInfo_State | undefined;
  /**
   * Reports the status of the data synchronization pipeline that keeps this table in sync with its
   * source, including the pipeline ID and the position of the last successful sync.
   */
  dataSynchronizationStatus?: SyncedTableStatus | undefined;
}

/**
 * Detailed status of a synced table. Shown if the synced table is in the SYNCED_CONTINUOUS_UPDATE
 * or the SYNCED_UPDATING_PIPELINE_RESOURCES state.
 */
export interface SyncedTableContinuousUpdateStatus {
  /** The last source table Delta version that was successfully synced to the synced table. */
  lastProcessedCommitVersion?: bigint | undefined;
  /**
   * The end timestamp of the last time any data was synchronized from the source table to the synced
   * table. This is when the data is available in the synced table.
   */
  timestamp?: Temporal.Instant | undefined;
  /** Progress of the initial data synchronization. */
  initialPipelineSyncProgress?: SyncedTablePipelineProgress | undefined;
}

/**
 * Detailed status of a synced table. Shown if the synced table is in the OFFLINE_FAILED or the
 * SYNCED_PIPELINE_FAILED state.
 */
export interface SyncedTableFailedStatus {
  /**
   * The last source table Delta version that was successfully synced to the synced table.
   * Only populated if the table is still synced and available for serving.
   */
  lastProcessedCommitVersion?: bigint | undefined;
  /**
   * The end timestamp of the last time any data was synchronized from the source table to the synced
   * table. Only populated if the table is still synced and available for serving.
   */
  timestamp?: Temporal.Instant | undefined;
}

/** Progress information of the Synced Table data synchronization pipeline. */
export interface SyncedTablePipelineProgress {
  /**
   * The source table Delta version that was last processed by the pipeline. The pipeline may not
   * have completely processed this version yet.
   */
  latestVersionCurrentlyProcessing?: bigint | undefined;
  /** The number of rows that have been synced in this update. */
  syncedRowCount?: bigint | undefined;
  /** The total number of rows that need to be synced in this update. This number may be an estimate. */
  totalRowCount?: bigint | undefined;
  /** The completion ratio of this update. This is a number between 0 and 1. */
  syncProgressCompletion?: number | undefined;
  /** The estimated time remaining to complete this update in seconds. */
  estimatedCompletionTimeSeconds?: number | undefined;
  /** The current phase of the data synchronization pipeline. */
  provisioningPhase?: ProvisioningPhase | undefined;
}

export interface SyncedTablePosition {
  /**
   * The starting timestamp of the most recent successful synchronization from the source table
   * to the destination (synced) table.
   * Note this is the starting timestamp of the sync operation, not the end time.
   * E.g., for a batch, this is the time when the sync operation started.
   */
  syncStartTimestamp?: Temporal.Instant | undefined;
  /**
   * The end timestamp of the most recent successful synchronization.
   * This is the time when the data is available in the synced table.
   */
  syncEndTimestamp?: Temporal.Instant | undefined;
  /** Information about the source system at the time of the last sync. */
  sourceSyncInfo?:
    | {
        $case: 'deltaTableSyncInfo';
        /** Identifies the position in the source Delta table at the time of the last successful sync. */
        deltaTableSyncInfo: DeltaTableSyncInfo;
      }
    | undefined;
}

/**
 * Detailed status of a synced table. Shown if the synced table is in the
 * PROVISIONING_PIPELINE_RESOURCES or the PROVISIONING_INITIAL_SNAPSHOT state.
 */
export interface SyncedTableProvisioningStatus {
  /**
   * Details about initial data synchronization. Only populated when in the
   * PROVISIONING_INITIAL_SNAPSHOT state.
   */
  initialPipelineSyncProgress?: SyncedTablePipelineProgress | undefined;
}

/** Specification of a synced database table. */
export interface SyncedTableSpec {
  /**
   * Specifies the scheduling policy of the underlying pipeline. With CONTINUOUS, the pipeline keeps running and
   * applies source changes as they happen. With TRIGGERED and SNAPSHOT, the pipeline stops after the
   * initial load and syncs again only when it is run (manually, on a schedule or from a job); TRIGGERED
   * applies source changes incrementally, while SNAPSHOT copies the full source table on every run.
   * CONTINUOUS and TRIGGERED require the source table to provide a change data feed.
   */
  schedulingPolicy?: SyncedTableSchedulingPolicy | undefined;
  /** Three-part (catalog, schema, table) name of the source Delta table. */
  sourceTableFullName?: string | undefined;
  /**
   * The primary key columns are used to insert and update rows in the destination table. At least one
   * column is required. Rows whose primary key columns contain null values are not synced, and the primary
   * key cannot be changed after the table is created.
   */
  primaryKeyColumns?: string[] | undefined;
  /**
   * The time series key deduplicates (tie-breaks) rows with the same primary key. When primary key values
   * can repeat in the source table, the synced table keeps only the row with the latest value of this
   * column for each primary key. The key cannot be changed after the table is created.
   */
  timeseriesKey?: string | undefined;
  /**
   * At most one of existing_pipeline_id and new_pipeline_spec should be defined.
   *
   * If existing_pipeline_id is defined, the synced table will be bin packed into the existing pipeline
   * referenced. This avoids creating a new pipeline and allows sharing existing compute.
   * In this case, the scheduling_policy of this synced table must match the scheduling policy of the existing pipeline.
   */
  existingPipelineId?: string | undefined;
  /**
   * If true, the synced table's logical database and schema resources in PG
   * will be created if they do not already exist. The request fails if this is false and the database
   * or schema does not exist.
   */
  createDatabaseObjectsIfMissing?: boolean | undefined;
  /**
   * At most one of existing_pipeline_id and new_pipeline_spec should be defined.
   *
   * If new_pipeline_spec is defined, a new pipeline is created for this synced table. The location pointed to is used
   * to store intermediate files (checkpoints, event logs etc). The caller must have write permissions to create Delta
   * tables in the specified catalog and schema. Again, note this requires write permissions, whereas the source table
   * only requires read permissions.
   */
  newPipelineSpec?: NewPipelineSpec | undefined;
  /**
   * When true, enables accelerated sync mode for the initial data load.
   * This significantly improves performance for large tables.
   * Requires workspace-level enablement.
   */
  acceleratedSync?: boolean | undefined;
  /**
   * Override the default Delta->PG type mapping for specific columns.
   * A TypeOverride with PG_SPECIFIC_TYPE_UNSPECIFIED is rejected; a valid pg_type must be set.
   */
  typeOverrides?: SyncedTableSpec_TypeOverride[] | undefined;
}

/** Overrides the default Delta-to-PostgreSQL type mapping for a single column. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface SyncedTableSpec_TypeOverride {
  /** Name of the source column whose target PostgreSQL type should be overridden. */
  columnName?: string | undefined;
  /** PostgreSQL-specific target type to use for the column. */
  pgType?: SyncedTableSpec_PgSpecificType | undefined;
  /**
   * Size parameter for the target type, for types that take one (e.g. vector
   * dimension, varchar length). Required when the chosen pg_type needs a size.
   */
  size?: number | undefined;
}

/** Status of a synced table. */
export interface SyncedTableStatus {
  /** The state of the synced table. */
  detailedState?: SyncedTableState | undefined;
  /** A text description of the current state of the synced table. */
  message?: string | undefined;
  /** The detailed status based on the synced table state. */
  detailedStatus?:
    | {
        $case: 'provisioningStatus';
        /**
         * Provides detailed status while the table is being provisioned. It is populated when detailed_state is
         * SYNCED_TABLE_PROVISIONING_PIPELINE_RESOURCES or SYNCED_TABLE_PROVISIONING_INITIAL_SNAPSHOT.
         */
        provisioningStatus: SyncedTableProvisioningStatus;
      }
    | {
        $case: 'continuousUpdateStatus';
        /**
         * Provides detailed status for an online table with the CONTINUOUS scheduling policy. It is populated when
         * detailed_state is SYNCED_TABLE_ONLINE_CONTINUOUS_UPDATE or SYNCED_TABLE_ONLINE_UPDATING_PIPELINE_RESOURCES.
         */
        continuousUpdateStatus: SyncedTableContinuousUpdateStatus;
      }
    | {
        $case: 'triggeredUpdateStatus';
        /**
         * Provides detailed status for an online table with the TRIGGERED or SNAPSHOT scheduling policy. It is
         * populated when detailed_state is SYNCED_TABLE_ONLINE_TRIGGERED_UPDATE, SYNCED_TABLE_ONLINE_NO_PENDING_UPDATE
         * or SYNCED_TABLE_ONLINE_UPDATING_PIPELINE_RESOURCES.
         */
        triggeredUpdateStatus: SyncedTableTriggeredUpdateStatus;
      }
    | {
        $case: 'failedStatus';
        /**
         * Provides detailed status for a table whose data synchronization pipeline has failed. It is populated when
         * detailed_state is SYNCED_TABLE_OFFLINE_FAILED or SYNCED_TABLE_ONLINE_PIPELINE_FAILED.
         */
        failedStatus: SyncedTableFailedStatus;
      }
    | undefined;
  /**
   * ID of the associated pipeline. The pipeline ID may have been provided by the client
   * (in the case of bin packing), or generated by the server (when creating a new pipeline).
   */
  pipelineId?: string | undefined;
  /**
   * Summary of the last successful synchronization from source to destination.
   *
   * Will always be present if there has been a successful sync. Even if the most recent syncs have failed.
   *
   * Limitation:
   * The only exception is if the synced table is doing a FULL REFRESH, then the last sync information
   * will not be available until the full refresh is complete. This limitation will be addressed in a future version.
   *
   * This top-level field is a convenience for consumers who want easy access to last sync information
   * without having to traverse detailed_status.
   */
  lastSync?: SyncedTablePosition | undefined;
}

/**
 * Detailed status of a synced table. Shown if the synced table is in the SYNCED_TRIGGERED_UPDATE
 * or the SYNCED_NO_PENDING_UPDATE state.
 */
export interface SyncedTableTriggeredUpdateStatus {
  /** The last source table Delta version that was successfully synced to the synced table. */
  lastProcessedCommitVersion?: bigint | undefined;
  /**
   * The end timestamp of the last time any data was synchronized from the source table to the synced
   * table. This is when the data is available in the synced table.
   */
  timestamp?: Temporal.Instant | undefined;
  /** Progress of the active data synchronization pipeline. */
  triggeredUpdateProgress?: SyncedTablePipelineProgress | undefined;
}

export interface UpdateDatabaseCatalogRequest {
  /** Note that updating a database catalog is not yet supported. */
  databaseCatalog?: DatabaseCatalog | undefined;
  /** The list of fields to update. Setting this field is not yet supported. */
  updateMask?: FieldMask<DatabaseCatalog> | undefined;
}

export interface UpdateDatabaseInstanceRequest {
  /** Specifies the instance to update, identified by its name. */
  databaseInstance?: DatabaseInstance | undefined;
  /**
   * The list of fields to update. If unspecified, all fields will be updated when possible. Use "*" to
   * update every field. To wipe out custom_tags, specify custom_tags in the update_mask with an empty
   * custom_tags list.
   */
  updateMask?: FieldMask<DatabaseInstance> | undefined;
}

export interface UpdateSyncedDatabaseTableRequest {
  /** The synced database table and requested spec values. */
  syncedTable?: SyncedDatabaseTable | undefined;
  /** The list of fields to update. Updatable paths include spec.accelerated_sync and *. */
  updateMask?: FieldMask<SyncedDatabaseTable> | undefined;
}

export const unmarshalCreateDatabaseCatalogRequestSchema: z.ZodType<CreateDatabaseCatalogRequest> =
  z
    .object({
      catalog: z
        .lazy(() => unmarshalDatabaseCatalogSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      catalog: d.catalog,
    }));

export const unmarshalCreateDatabaseInstanceRequestSchema: z.ZodType<CreateDatabaseInstanceRequest> =
  z
    .object({
      database_instance: z
        .lazy(() => unmarshalDatabaseInstanceSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      databaseInstance: d.database_instance,
    }));

export const unmarshalCreateDatabaseInstanceRoleRequestSchema: z.ZodType<CreateDatabaseInstanceRoleRequest> =
  z
    .object({
      instance_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      database_instance_role: z
        .lazy(() => unmarshalDatabaseInstanceRoleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      database_instance_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instanceName: d.instance_name,
      databaseInstanceRole: d.database_instance_role,
      databaseInstanceName: d.database_instance_name,
    }));

export const unmarshalCreateDatabaseTableRequestSchema: z.ZodType<CreateDatabaseTableRequest> =
  z
    .object({
      table: z
        .lazy(() => unmarshalDatabaseTableSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      table: d.table,
    }));

export const unmarshalCreateSyncedDatabaseTableRequestSchema: z.ZodType<CreateSyncedDatabaseTableRequest> =
  z
    .object({
      synced_table: z
        .lazy(() => unmarshalSyncedDatabaseTableSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      syncedTable: d.synced_table,
    }));

export const unmarshalCustomTagSchema: z.ZodType<CustomTag> = z
  .object({
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const unmarshalDatabaseCatalogSchema: z.ZodType<DatabaseCatalog> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    database_instance_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    database_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    uid: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_database_if_not_exists: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    databaseInstanceName: d.database_instance_name,
    databaseName: d.database_name,
    uid: d.uid,
    createDatabaseIfNotExists: d.create_database_if_not_exists,
  }));

export const unmarshalDatabaseCredentialSchema: z.ZodType<DatabaseCredential> =
  z
    .object({
      token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      expiration_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      token: d.token,
      expirationTime: d.expiration_time,
    }));

export const unmarshalDatabaseInstanceSchema: z.ZodType<DatabaseInstance> = z
  .object({
    uid: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    read_write_dns: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creation_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pg_version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    capacity: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_capacity: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    stopped: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    effective_stopped: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    node_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    effective_node_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    enable_readable_secondaries: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    effective_enable_readable_secondaries: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    read_only_dns: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    retention_window_in_days: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    effective_retention_window_in_days: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    parent_instance_ref: z
      .lazy(() => unmarshalDatabaseInstanceRefSchema)
      .nullish()
      .transform(v => v ?? undefined),
    child_instance_refs: z
      .array(z.lazy(() => unmarshalDatabaseInstanceRefSchema))
      .nullish()
      .transform(v => v ?? undefined),
    enable_pg_native_login: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    effective_enable_pg_native_login: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    custom_tags: z
      .array(z.lazy(() => unmarshalCustomTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
    effective_custom_tags: z
      .array(z.lazy(() => unmarshalCustomTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    uid: d.uid,
    name: d.name,
    creator: d.creator,
    readWriteDns: d.read_write_dns,
    creationTime: d.creation_time,
    state: d.state,
    pgVersion: d.pg_version,
    capacity: d.capacity,
    effectiveCapacity: d.effective_capacity,
    stopped: d.stopped,
    effectiveStopped: d.effective_stopped,
    nodeCount: d.node_count,
    effectiveNodeCount: d.effective_node_count,
    enableReadableSecondaries: d.enable_readable_secondaries,
    effectiveEnableReadableSecondaries: d.effective_enable_readable_secondaries,
    readOnlyDns: d.read_only_dns,
    retentionWindowInDays: d.retention_window_in_days,
    effectiveRetentionWindowInDays: d.effective_retention_window_in_days,
    parentInstanceRef: d.parent_instance_ref,
    childInstanceRefs: d.child_instance_refs,
    enablePgNativeLogin: d.enable_pg_native_login,
    effectiveEnablePgNativeLogin: d.effective_enable_pg_native_login,
    usagePolicyId: d.usage_policy_id,
    effectiveUsagePolicyId: d.effective_usage_policy_id,
    customTags: d.custom_tags,
    effectiveCustomTags: d.effective_custom_tags,
  }));

export const unmarshalDatabaseInstanceRefSchema: z.ZodType<DatabaseInstanceRef> =
  z
    .object({
      uid: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      lsn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      effective_lsn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      branch_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      uid: d.uid,
      name: d.name,
      lsn: d.lsn,
      effectiveLsn: d.effective_lsn,
      branchTime: d.branch_time,
    }));

export const unmarshalDatabaseInstanceRoleSchema: z.ZodType<DatabaseInstanceRole> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      identity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      membership_role: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      attributes: z
        .lazy(() => unmarshalDatabaseInstanceRole_AttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      effective_attributes: z
        .lazy(() => unmarshalDatabaseInstanceRole_AttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      instance_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      identityType: d.identity_type,
      membershipRole: d.membership_role,
      attributes: d.attributes,
      effectiveAttributes: d.effective_attributes,
      instanceName: d.instance_name,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalDatabaseInstanceRole_AttributesSchema: z.ZodType<DatabaseInstanceRole_Attributes> =
  z
    .object({
      createdb: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      createrole: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      bypassrls: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      createdb: d.createdb,
      createrole: d.createrole,
      bypassrls: d.bypassrls,
    }));

export const unmarshalDatabaseTableSchema: z.ZodType<DatabaseTable> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    database_instance_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    logical_database_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    databaseInstanceName: d.database_instance_name,
    logicalDatabaseName: d.logical_database_name,
  }));

export const unmarshalDeleteDatabaseCatalogRequestSchema: z.ZodType<DeleteDatabaseCatalogRequest> =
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

export const unmarshalDeleteDatabaseInstanceRequestSchema: z.ZodType<DeleteDatabaseInstanceRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      purge: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      force: d.force,
      purge: d.purge,
    }));

export const unmarshalDeleteDatabaseInstanceRoleRequestSchema: z.ZodType<DeleteDatabaseInstanceRoleRequest> =
  z
    .object({
      instance_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      reassign_owned_to: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      allow_missing: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instanceName: d.instance_name,
      name: d.name,
      reassignOwnedTo: d.reassign_owned_to,
      allowMissing: d.allow_missing,
    }));

export const unmarshalDeleteDatabaseTableRequestSchema: z.ZodType<DeleteDatabaseTableRequest> =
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

export const unmarshalDeleteSyncedDatabaseTableRequestSchema: z.ZodType<DeleteSyncedDatabaseTableRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      purge_data: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      purgeData: d.purge_data,
    }));

export const unmarshalDeltaTableSyncInfoSchema: z.ZodType<DeltaTableSyncInfo> =
  z
    .object({
      delta_commit_version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      delta_commit_timestamp: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      deltaCommitVersion: d.delta_commit_version,
      deltaCommitTimestamp: d.delta_commit_timestamp,
    }));

export const unmarshalFindDatabaseInstanceByUidRequestSchema: z.ZodType<FindDatabaseInstanceByUidRequest> =
  z
    .object({
      uid: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      uid: d.uid,
    }));

export const unmarshalGenerateDatabaseCredentialRequestSchema: z.ZodType<GenerateDatabaseCredentialRequest> =
  z
    .object({
      request_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instance_names: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      claims: z
        .array(z.lazy(() => unmarshalRequestedClaimsSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      requestId: d.request_id,
      instanceNames: d.instance_names,
      claims: d.claims,
    }));

export const unmarshalGetDatabaseCatalogRequestSchema: z.ZodType<GetDatabaseCatalogRequest> =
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

export const unmarshalGetDatabaseInstanceRequestSchema: z.ZodType<GetDatabaseInstanceRequest> =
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

export const unmarshalGetDatabaseInstanceRoleRequestSchema: z.ZodType<GetDatabaseInstanceRoleRequest> =
  z
    .object({
      instance_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instanceName: d.instance_name,
      name: d.name,
    }));

export const unmarshalGetDatabaseTableRequestSchema: z.ZodType<GetDatabaseTableRequest> =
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

export const unmarshalGetSyncedDatabaseTableRequestSchema: z.ZodType<GetSyncedDatabaseTableRequest> =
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

export const unmarshalListDatabaseCatalogsRequestSchema: z.ZodType<ListDatabaseCatalogsRequest> =
  z
    .object({
      instance_name: z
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
      instanceName: d.instance_name,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListDatabaseCatalogsResponseSchema: z.ZodType<ListDatabaseCatalogsResponse> =
  z
    .object({
      database_catalogs: z
        .array(z.lazy(() => unmarshalDatabaseCatalogSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      databaseCatalogs: d.database_catalogs,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListDatabaseInstanceRolesRequestSchema: z.ZodType<ListDatabaseInstanceRolesRequest> =
  z
    .object({
      instance_name: z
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
      instanceName: d.instance_name,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListDatabaseInstanceRolesResponseSchema: z.ZodType<ListDatabaseInstanceRolesResponse> =
  z
    .object({
      database_instance_roles: z
        .array(z.lazy(() => unmarshalDatabaseInstanceRoleSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      databaseInstanceRoles: d.database_instance_roles,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListDatabaseInstancesRequestSchema: z.ZodType<ListDatabaseInstancesRequest> =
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

export const unmarshalListDatabaseInstancesResponseSchema: z.ZodType<ListDatabaseInstancesResponse> =
  z
    .object({
      database_instances: z
        .array(z.lazy(() => unmarshalDatabaseInstanceSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      databaseInstances: d.database_instances,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSyncedDatabaseTablesRequestSchema: z.ZodType<ListSyncedDatabaseTablesRequest> =
  z
    .object({
      instance_name: z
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
      instanceName: d.instance_name,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListSyncedDatabaseTablesResponseSchema: z.ZodType<ListSyncedDatabaseTablesResponse> =
  z
    .object({
      synced_tables: z
        .array(z.lazy(() => unmarshalSyncedDatabaseTableSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      syncedTables: d.synced_tables,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalNewPipelineSpecSchema: z.ZodType<NewPipelineSpec> = z
  .object({
    storage_catalog: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    storage_schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    storageCatalog: d.storage_catalog,
    storageSchema: d.storage_schema,
    budgetPolicyId: d.budget_policy_id,
  }));

export const unmarshalProvisioningInfoSchema: z.ZodType<ProvisioningInfo> =
  z.object({});

export const unmarshalRequestedClaimsSchema: z.ZodType<RequestedClaims> = z
  .object({
    permission_set: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    resources: z
      .array(z.lazy(() => unmarshalRequestedResourceSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    permissionSet: d.permission_set,
    resources: d.resources,
  }));

export const unmarshalRequestedResourceSchema: z.ZodType<RequestedResource> = z
  .object({
    unspecified_resource_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    table_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.unspecified_resource_name, d.table_name].filter(v => v !== undefined)
        .length <= 1,
    {message: 'RequestedResource.ResourceName: multiple oneof members set'}
  )
  .transform(d => ({
    resourceName:
      d.unspecified_resource_name !== undefined
        ? {
            $case: 'unspecifiedResourceName' as const,
            unspecifiedResourceName: d.unspecified_resource_name,
          }
        : d.table_name !== undefined
          ? {$case: 'tableName' as const, tableName: d.table_name}
          : undefined,
  }));

export const unmarshalSyncedDatabaseTableSchema: z.ZodType<SyncedDatabaseTable> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      database_instance_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      effective_database_instance_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      logical_database_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      effective_logical_database_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      spec: z
        .lazy(() => unmarshalSyncedTableSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      unity_catalog_provisioning_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      data_synchronization_status: z
        .lazy(() => unmarshalSyncedTableStatusSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      databaseInstanceName: d.database_instance_name,
      effectiveDatabaseInstanceName: d.effective_database_instance_name,
      logicalDatabaseName: d.logical_database_name,
      effectiveLogicalDatabaseName: d.effective_logical_database_name,
      spec: d.spec,
      unityCatalogProvisioningState: d.unity_catalog_provisioning_state,
      dataSynchronizationStatus: d.data_synchronization_status,
    }));

export const unmarshalSyncedTableContinuousUpdateStatusSchema: z.ZodType<SyncedTableContinuousUpdateStatus> =
  z
    .object({
      last_processed_commit_version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      timestamp: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      initial_pipeline_sync_progress: z
        .lazy(() => unmarshalSyncedTablePipelineProgressSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      lastProcessedCommitVersion: d.last_processed_commit_version,
      timestamp: d.timestamp,
      initialPipelineSyncProgress: d.initial_pipeline_sync_progress,
    }));

export const unmarshalSyncedTableFailedStatusSchema: z.ZodType<SyncedTableFailedStatus> =
  z
    .object({
      last_processed_commit_version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      timestamp: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      lastProcessedCommitVersion: d.last_processed_commit_version,
      timestamp: d.timestamp,
    }));

export const unmarshalSyncedTablePipelineProgressSchema: z.ZodType<SyncedTablePipelineProgress> =
  z
    .object({
      latest_version_currently_processing: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      synced_row_count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      total_row_count: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      sync_progress_completion: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      estimated_completion_time_seconds: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      provisioning_phase: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      latestVersionCurrentlyProcessing: d.latest_version_currently_processing,
      syncedRowCount: d.synced_row_count,
      totalRowCount: d.total_row_count,
      syncProgressCompletion: d.sync_progress_completion,
      estimatedCompletionTimeSeconds: d.estimated_completion_time_seconds,
      provisioningPhase: d.provisioning_phase,
    }));

export const unmarshalSyncedTablePositionSchema: z.ZodType<SyncedTablePosition> =
  z
    .object({
      sync_start_timestamp: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      sync_end_timestamp: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      delta_table_sync_info: z
        .lazy(() => unmarshalDeltaTableSyncInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      syncStartTimestamp: d.sync_start_timestamp,
      syncEndTimestamp: d.sync_end_timestamp,
      sourceSyncInfo:
        d.delta_table_sync_info !== undefined
          ? {
              $case: 'deltaTableSyncInfo' as const,
              deltaTableSyncInfo: d.delta_table_sync_info,
            }
          : undefined,
    }));

export const unmarshalSyncedTableProvisioningStatusSchema: z.ZodType<SyncedTableProvisioningStatus> =
  z
    .object({
      initial_pipeline_sync_progress: z
        .lazy(() => unmarshalSyncedTablePipelineProgressSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      initialPipelineSyncProgress: d.initial_pipeline_sync_progress,
    }));

export const unmarshalSyncedTableSpecSchema: z.ZodType<SyncedTableSpec> = z
  .object({
    scheduling_policy: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source_table_full_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    primary_key_columns: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    timeseries_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    existing_pipeline_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_database_objects_if_missing: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    new_pipeline_spec: z
      .lazy(() => unmarshalNewPipelineSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    accelerated_sync: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    type_overrides: z
      .array(z.lazy(() => unmarshalSyncedTableSpec_TypeOverrideSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    schedulingPolicy: d.scheduling_policy,
    sourceTableFullName: d.source_table_full_name,
    primaryKeyColumns: d.primary_key_columns,
    timeseriesKey: d.timeseries_key,
    existingPipelineId: d.existing_pipeline_id,
    createDatabaseObjectsIfMissing: d.create_database_objects_if_missing,
    newPipelineSpec: d.new_pipeline_spec,
    acceleratedSync: d.accelerated_sync,
    typeOverrides: d.type_overrides,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSyncedTableSpec_TypeOverrideSchema: z.ZodType<SyncedTableSpec_TypeOverride> =
  z
    .object({
      column_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      pg_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      columnName: d.column_name,
      pgType: d.pg_type,
      size: d.size,
    }));

export const unmarshalSyncedTableStatusSchema: z.ZodType<SyncedTableStatus> = z
  .object({
    detailed_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    provisioning_status: z
      .lazy(() => unmarshalSyncedTableProvisioningStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    continuous_update_status: z
      .lazy(() => unmarshalSyncedTableContinuousUpdateStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    triggered_update_status: z
      .lazy(() => unmarshalSyncedTableTriggeredUpdateStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    failed_status: z
      .lazy(() => unmarshalSyncedTableFailedStatusSchema)
      .nullish()
      .transform(v => v ?? undefined),
    pipeline_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    last_sync: z
      .lazy(() => unmarshalSyncedTablePositionSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.provisioning_status,
        d.continuous_update_status,
        d.triggered_update_status,
        d.failed_status,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'SyncedTableStatus.DetailedStatus: multiple oneof members set'}
  )
  .transform(d => ({
    detailedState: d.detailed_state,
    message: d.message,
    detailedStatus:
      d.provisioning_status !== undefined
        ? {
            $case: 'provisioningStatus' as const,
            provisioningStatus: d.provisioning_status,
          }
        : d.continuous_update_status !== undefined
          ? {
              $case: 'continuousUpdateStatus' as const,
              continuousUpdateStatus: d.continuous_update_status,
            }
          : d.triggered_update_status !== undefined
            ? {
                $case: 'triggeredUpdateStatus' as const,
                triggeredUpdateStatus: d.triggered_update_status,
              }
            : d.failed_status !== undefined
              ? {$case: 'failedStatus' as const, failedStatus: d.failed_status}
              : undefined,
    pipelineId: d.pipeline_id,
    lastSync: d.last_sync,
  }));

export const unmarshalSyncedTableTriggeredUpdateStatusSchema: z.ZodType<SyncedTableTriggeredUpdateStatus> =
  z
    .object({
      last_processed_commit_version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      timestamp: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      triggered_update_progress: z
        .lazy(() => unmarshalSyncedTablePipelineProgressSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      lastProcessedCommitVersion: d.last_processed_commit_version,
      timestamp: d.timestamp,
      triggeredUpdateProgress: d.triggered_update_progress,
    }));

export const unmarshalUpdateDatabaseCatalogRequestSchema: z.ZodType<UpdateDatabaseCatalogRequest> =
  z
    .object({
      database_catalog: z
        .lazy(() => unmarshalDatabaseCatalogSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<DatabaseCatalog>(s, databaseCatalogFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      databaseCatalog: d.database_catalog,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateDatabaseInstanceRequestSchema: z.ZodType<UpdateDatabaseInstanceRequest> =
  z
    .object({
      database_instance: z
        .lazy(() => unmarshalDatabaseInstanceSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<DatabaseInstance>(
            s,
            databaseInstanceFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      databaseInstance: d.database_instance,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateSyncedDatabaseTableRequestSchema: z.ZodType<UpdateSyncedDatabaseTableRequest> =
  z
    .object({
      synced_table: z
        .lazy(() => unmarshalSyncedDatabaseTableSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<SyncedDatabaseTable>(
            s,
            syncedDatabaseTableFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      syncedTable: d.synced_table,
      updateMask: d.update_mask,
    }));

export const marshalCreateDatabaseCatalogRequestSchema: z.ZodType = z
  .object({
    catalog: z.lazy(() => marshalDatabaseCatalogSchema).optional(),
  })
  .transform(d => ({
    catalog: d.catalog,
  }));

export const marshalCreateDatabaseInstanceRequestSchema: z.ZodType = z
  .object({
    databaseInstance: z.lazy(() => marshalDatabaseInstanceSchema).optional(),
  })
  .transform(d => ({
    database_instance: d.databaseInstance,
  }));

export const marshalCreateDatabaseInstanceRoleRequestSchema: z.ZodType = z
  .object({
    instanceName: z.string().optional(),
    databaseInstanceRole: z
      .lazy(() => marshalDatabaseInstanceRoleSchema)
      .optional(),
    databaseInstanceName: z.string().optional(),
  })
  .transform(d => ({
    instance_name: d.instanceName,
    database_instance_role: d.databaseInstanceRole,
    database_instance_name: d.databaseInstanceName,
  }));

export const marshalCreateDatabaseTableRequestSchema: z.ZodType = z
  .object({
    table: z.lazy(() => marshalDatabaseTableSchema).optional(),
  })
  .transform(d => ({
    table: d.table,
  }));

export const marshalCreateSyncedDatabaseTableRequestSchema: z.ZodType = z
  .object({
    syncedTable: z.lazy(() => marshalSyncedDatabaseTableSchema).optional(),
  })
  .transform(d => ({
    synced_table: d.syncedTable,
  }));

export const marshalCustomTagSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalDatabaseCatalogSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    databaseInstanceName: z.string().optional(),
    databaseName: z.string().optional(),
    uid: z.string().optional(),
    createDatabaseIfNotExists: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    database_instance_name: d.databaseInstanceName,
    database_name: d.databaseName,
    uid: d.uid,
    create_database_if_not_exists: d.createDatabaseIfNotExists,
  }));

export const marshalDatabaseCredentialSchema: z.ZodType = z
  .object({
    token: z.string().optional(),
    expirationTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    token: d.token,
    expiration_time: d.expirationTime,
  }));

export const marshalDatabaseInstanceSchema: z.ZodType = z
  .object({
    uid: z.string().optional(),
    name: z.string().optional(),
    creator: z.string().optional(),
    readWriteDns: z.string().optional(),
    creationTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    state: z.string().optional(),
    pgVersion: z.string().optional(),
    capacity: z.string().optional(),
    effectiveCapacity: z.string().optional(),
    stopped: z.boolean().optional(),
    effectiveStopped: z.boolean().optional(),
    nodeCount: z.number().int().optional(),
    effectiveNodeCount: z.number().int().optional(),
    enableReadableSecondaries: z.boolean().optional(),
    effectiveEnableReadableSecondaries: z.boolean().optional(),
    readOnlyDns: z.string().optional(),
    retentionWindowInDays: z.number().int().optional(),
    effectiveRetentionWindowInDays: z.number().int().optional(),
    parentInstanceRef: z
      .lazy(() => marshalDatabaseInstanceRefSchema)
      .optional(),
    childInstanceRefs: z
      .array(z.lazy(() => marshalDatabaseInstanceRefSchema))
      .optional(),
    enablePgNativeLogin: z.boolean().optional(),
    effectiveEnablePgNativeLogin: z.boolean().optional(),
    usagePolicyId: z.string().optional(),
    effectiveUsagePolicyId: z.string().optional(),
    customTags: z.array(z.lazy(() => marshalCustomTagSchema)).optional(),
    effectiveCustomTags: z
      .array(z.lazy(() => marshalCustomTagSchema))
      .optional(),
  })
  .transform(d => ({
    uid: d.uid,
    name: d.name,
    creator: d.creator,
    read_write_dns: d.readWriteDns,
    creation_time: d.creationTime,
    state: d.state,
    pg_version: d.pgVersion,
    capacity: d.capacity,
    effective_capacity: d.effectiveCapacity,
    stopped: d.stopped,
    effective_stopped: d.effectiveStopped,
    node_count: d.nodeCount,
    effective_node_count: d.effectiveNodeCount,
    enable_readable_secondaries: d.enableReadableSecondaries,
    effective_enable_readable_secondaries: d.effectiveEnableReadableSecondaries,
    read_only_dns: d.readOnlyDns,
    retention_window_in_days: d.retentionWindowInDays,
    effective_retention_window_in_days: d.effectiveRetentionWindowInDays,
    parent_instance_ref: d.parentInstanceRef,
    child_instance_refs: d.childInstanceRefs,
    enable_pg_native_login: d.enablePgNativeLogin,
    effective_enable_pg_native_login: d.effectiveEnablePgNativeLogin,
    usage_policy_id: d.usagePolicyId,
    effective_usage_policy_id: d.effectiveUsagePolicyId,
    custom_tags: d.customTags,
    effective_custom_tags: d.effectiveCustomTags,
  }));

export const marshalDatabaseInstanceRefSchema: z.ZodType = z
  .object({
    uid: z.string().optional(),
    name: z.string().optional(),
    lsn: z.string().optional(),
    effectiveLsn: z.string().optional(),
    branchTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    uid: d.uid,
    name: d.name,
    lsn: d.lsn,
    effective_lsn: d.effectiveLsn,
    branch_time: d.branchTime,
  }));

export const marshalDatabaseInstanceRoleSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    identityType: z.string().optional(),
    membershipRole: z.string().optional(),
    attributes: z
      .lazy(() => marshalDatabaseInstanceRole_AttributesSchema)
      .optional(),
    effectiveAttributes: z
      .lazy(() => marshalDatabaseInstanceRole_AttributesSchema)
      .optional(),
    instanceName: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    identity_type: d.identityType,
    membership_role: d.membershipRole,
    attributes: d.attributes,
    effective_attributes: d.effectiveAttributes,
    instance_name: d.instanceName,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalDatabaseInstanceRole_AttributesSchema: z.ZodType = z
  .object({
    createdb: z.boolean().optional(),
    createrole: z.boolean().optional(),
    bypassrls: z.boolean().optional(),
  })
  .transform(d => ({
    createdb: d.createdb,
    createrole: d.createrole,
    bypassrls: d.bypassrls,
  }));

export const marshalDatabaseTableSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    databaseInstanceName: z.string().optional(),
    logicalDatabaseName: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    database_instance_name: d.databaseInstanceName,
    logical_database_name: d.logicalDatabaseName,
  }));

export const marshalDeleteDatabaseCatalogRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteDatabaseInstanceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    force: z.boolean().optional(),
    purge: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    force: d.force,
    purge: d.purge,
  }));

export const marshalDeleteDatabaseInstanceRoleRequestSchema: z.ZodType = z
  .object({
    instanceName: z.string().optional(),
    name: z.string().optional(),
    reassignOwnedTo: z.string().optional(),
    allowMissing: z.boolean().optional(),
  })
  .transform(d => ({
    instance_name: d.instanceName,
    name: d.name,
    reassign_owned_to: d.reassignOwnedTo,
    allow_missing: d.allowMissing,
  }));

export const marshalDeleteDatabaseTableRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteSyncedDatabaseTableRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    purgeData: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    purge_data: d.purgeData,
  }));

export const marshalDeltaTableSyncInfoSchema: z.ZodType = z
  .object({
    deltaCommitVersion: z.bigint().optional(),
    deltaCommitTimestamp: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    delta_commit_version: d.deltaCommitVersion,
    delta_commit_timestamp: d.deltaCommitTimestamp,
  }));

export const marshalFindDatabaseInstanceByUidRequestSchema: z.ZodType = z
  .object({
    uid: z.string().optional(),
  })
  .transform(d => ({
    uid: d.uid,
  }));

export const marshalGenerateDatabaseCredentialRequestSchema: z.ZodType = z
  .object({
    requestId: z.string().optional(),
    instanceNames: z.array(z.string()).optional(),
    claims: z.array(z.lazy(() => marshalRequestedClaimsSchema)).optional(),
  })
  .transform(d => ({
    request_id: d.requestId,
    instance_names: d.instanceNames,
    claims: d.claims,
  }));

export const marshalGetDatabaseCatalogRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetDatabaseInstanceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetDatabaseInstanceRoleRequestSchema: z.ZodType = z
  .object({
    instanceName: z.string().optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    instance_name: d.instanceName,
    name: d.name,
  }));

export const marshalGetDatabaseTableRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetSyncedDatabaseTableRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalListDatabaseCatalogsRequestSchema: z.ZodType = z
  .object({
    instanceName: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    instance_name: d.instanceName,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListDatabaseCatalogsResponseSchema: z.ZodType = z
  .object({
    databaseCatalogs: z
      .array(z.lazy(() => marshalDatabaseCatalogSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    database_catalogs: d.databaseCatalogs,
    next_page_token: d.nextPageToken,
  }));

export const marshalListDatabaseInstanceRolesRequestSchema: z.ZodType = z
  .object({
    instanceName: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    instance_name: d.instanceName,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListDatabaseInstanceRolesResponseSchema: z.ZodType = z
  .object({
    databaseInstanceRoles: z
      .array(z.lazy(() => marshalDatabaseInstanceRoleSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    database_instance_roles: d.databaseInstanceRoles,
    next_page_token: d.nextPageToken,
  }));

export const marshalListDatabaseInstancesRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListDatabaseInstancesResponseSchema: z.ZodType = z
  .object({
    databaseInstances: z
      .array(z.lazy(() => marshalDatabaseInstanceSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    database_instances: d.databaseInstances,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSyncedDatabaseTablesRequestSchema: z.ZodType = z
  .object({
    instanceName: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    instance_name: d.instanceName,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListSyncedDatabaseTablesResponseSchema: z.ZodType = z
  .object({
    syncedTables: z
      .array(z.lazy(() => marshalSyncedDatabaseTableSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    synced_tables: d.syncedTables,
    next_page_token: d.nextPageToken,
  }));

export const marshalNewPipelineSpecSchema: z.ZodType = z
  .object({
    storageCatalog: z.string().optional(),
    storageSchema: z.string().optional(),
    budgetPolicyId: z.string().optional(),
  })
  .transform(d => ({
    storage_catalog: d.storageCatalog,
    storage_schema: d.storageSchema,
    budget_policy_id: d.budgetPolicyId,
  }));

export const marshalProvisioningInfoSchema: z.ZodType = z.object({});

export const marshalRequestedClaimsSchema: z.ZodType = z
  .object({
    permissionSet: z.string().optional(),
    resources: z.array(z.lazy(() => marshalRequestedResourceSchema)).optional(),
  })
  .transform(d => ({
    permission_set: d.permissionSet,
    resources: d.resources,
  }));

export const marshalRequestedResourceSchema: z.ZodType = z
  .object({
    resourceName: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('unspecifiedResourceName'),
          unspecifiedResourceName: z.string(),
        }),
        z.object({$case: z.literal('tableName'), tableName: z.string()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.resourceName?.$case === 'unspecifiedResourceName' && {
      unspecified_resource_name: d.resourceName.unspecifiedResourceName,
    }),
    ...(d.resourceName?.$case === 'tableName' && {
      table_name: d.resourceName.tableName,
    }),
  }));

export const marshalSyncedDatabaseTableSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    databaseInstanceName: z.string().optional(),
    effectiveDatabaseInstanceName: z.string().optional(),
    logicalDatabaseName: z.string().optional(),
    effectiveLogicalDatabaseName: z.string().optional(),
    spec: z.lazy(() => marshalSyncedTableSpecSchema).optional(),
    unityCatalogProvisioningState: z.string().optional(),
    dataSynchronizationStatus: z
      .lazy(() => marshalSyncedTableStatusSchema)
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    database_instance_name: d.databaseInstanceName,
    effective_database_instance_name: d.effectiveDatabaseInstanceName,
    logical_database_name: d.logicalDatabaseName,
    effective_logical_database_name: d.effectiveLogicalDatabaseName,
    spec: d.spec,
    unity_catalog_provisioning_state: d.unityCatalogProvisioningState,
    data_synchronization_status: d.dataSynchronizationStatus,
  }));

export const marshalSyncedTableContinuousUpdateStatusSchema: z.ZodType = z
  .object({
    lastProcessedCommitVersion: z.bigint().optional(),
    timestamp: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    initialPipelineSyncProgress: z
      .lazy(() => marshalSyncedTablePipelineProgressSchema)
      .optional(),
  })
  .transform(d => ({
    last_processed_commit_version: d.lastProcessedCommitVersion,
    timestamp: d.timestamp,
    initial_pipeline_sync_progress: d.initialPipelineSyncProgress,
  }));

export const marshalSyncedTableFailedStatusSchema: z.ZodType = z
  .object({
    lastProcessedCommitVersion: z.bigint().optional(),
    timestamp: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    last_processed_commit_version: d.lastProcessedCommitVersion,
    timestamp: d.timestamp,
  }));

export const marshalSyncedTablePipelineProgressSchema: z.ZodType = z
  .object({
    latestVersionCurrentlyProcessing: z.bigint().optional(),
    syncedRowCount: z.bigint().optional(),
    totalRowCount: z.bigint().optional(),
    syncProgressCompletion: z.number().optional(),
    estimatedCompletionTimeSeconds: z.number().optional(),
    provisioningPhase: z.string().optional(),
  })
  .transform(d => ({
    latest_version_currently_processing: d.latestVersionCurrentlyProcessing,
    synced_row_count: d.syncedRowCount,
    total_row_count: d.totalRowCount,
    sync_progress_completion: d.syncProgressCompletion,
    estimated_completion_time_seconds: d.estimatedCompletionTimeSeconds,
    provisioning_phase: d.provisioningPhase,
  }));

export const marshalSyncedTablePositionSchema: z.ZodType = z
  .object({
    syncStartTimestamp: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    syncEndTimestamp: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    sourceSyncInfo: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('deltaTableSyncInfo'),
          deltaTableSyncInfo: z.lazy(() => marshalDeltaTableSyncInfoSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    sync_start_timestamp: d.syncStartTimestamp,
    sync_end_timestamp: d.syncEndTimestamp,
    ...(d.sourceSyncInfo?.$case === 'deltaTableSyncInfo' && {
      delta_table_sync_info: d.sourceSyncInfo.deltaTableSyncInfo,
    }),
  }));

export const marshalSyncedTableProvisioningStatusSchema: z.ZodType = z
  .object({
    initialPipelineSyncProgress: z
      .lazy(() => marshalSyncedTablePipelineProgressSchema)
      .optional(),
  })
  .transform(d => ({
    initial_pipeline_sync_progress: d.initialPipelineSyncProgress,
  }));

export const marshalSyncedTableSpecSchema: z.ZodType = z
  .object({
    schedulingPolicy: z.string().optional(),
    sourceTableFullName: z.string().optional(),
    primaryKeyColumns: z.array(z.string()).optional(),
    timeseriesKey: z.string().optional(),
    existingPipelineId: z.string().optional(),
    createDatabaseObjectsIfMissing: z.boolean().optional(),
    newPipelineSpec: z.lazy(() => marshalNewPipelineSpecSchema).optional(),
    acceleratedSync: z.boolean().optional(),
    typeOverrides: z
      .array(z.lazy(() => marshalSyncedTableSpec_TypeOverrideSchema))
      .optional(),
  })
  .transform(d => ({
    scheduling_policy: d.schedulingPolicy,
    source_table_full_name: d.sourceTableFullName,
    primary_key_columns: d.primaryKeyColumns,
    timeseries_key: d.timeseriesKey,
    existing_pipeline_id: d.existingPipelineId,
    create_database_objects_if_missing: d.createDatabaseObjectsIfMissing,
    new_pipeline_spec: d.newPipelineSpec,
    accelerated_sync: d.acceleratedSync,
    type_overrides: d.typeOverrides,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSyncedTableSpec_TypeOverrideSchema: z.ZodType = z
  .object({
    columnName: z.string().optional(),
    pgType: z.string().optional(),
    size: z.number().int().optional(),
  })
  .transform(d => ({
    column_name: d.columnName,
    pg_type: d.pgType,
    size: d.size,
  }));

export const marshalSyncedTableStatusSchema: z.ZodType = z
  .object({
    detailedState: z.string().optional(),
    message: z.string().optional(),
    detailedStatus: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('provisioningStatus'),
          provisioningStatus: z.lazy(
            () => marshalSyncedTableProvisioningStatusSchema
          ),
        }),
        z.object({
          $case: z.literal('continuousUpdateStatus'),
          continuousUpdateStatus: z.lazy(
            () => marshalSyncedTableContinuousUpdateStatusSchema
          ),
        }),
        z.object({
          $case: z.literal('triggeredUpdateStatus'),
          triggeredUpdateStatus: z.lazy(
            () => marshalSyncedTableTriggeredUpdateStatusSchema
          ),
        }),
        z.object({
          $case: z.literal('failedStatus'),
          failedStatus: z.lazy(() => marshalSyncedTableFailedStatusSchema),
        }),
      ])
      .optional(),
    pipelineId: z.string().optional(),
    lastSync: z.lazy(() => marshalSyncedTablePositionSchema).optional(),
  })
  .transform(d => ({
    detailed_state: d.detailedState,
    message: d.message,
    ...(d.detailedStatus?.$case === 'provisioningStatus' && {
      provisioning_status: d.detailedStatus.provisioningStatus,
    }),
    ...(d.detailedStatus?.$case === 'continuousUpdateStatus' && {
      continuous_update_status: d.detailedStatus.continuousUpdateStatus,
    }),
    ...(d.detailedStatus?.$case === 'triggeredUpdateStatus' && {
      triggered_update_status: d.detailedStatus.triggeredUpdateStatus,
    }),
    ...(d.detailedStatus?.$case === 'failedStatus' && {
      failed_status: d.detailedStatus.failedStatus,
    }),
    pipeline_id: d.pipelineId,
    last_sync: d.lastSync,
  }));

export const marshalSyncedTableTriggeredUpdateStatusSchema: z.ZodType = z
  .object({
    lastProcessedCommitVersion: z.bigint().optional(),
    timestamp: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    triggeredUpdateProgress: z
      .lazy(() => marshalSyncedTablePipelineProgressSchema)
      .optional(),
  })
  .transform(d => ({
    last_processed_commit_version: d.lastProcessedCommitVersion,
    timestamp: d.timestamp,
    triggered_update_progress: d.triggeredUpdateProgress,
  }));

export const marshalUpdateDatabaseCatalogRequestSchema: z.ZodType = z
  .object({
    databaseCatalog: z.lazy(() => marshalDatabaseCatalogSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    database_catalog: d.databaseCatalog,
    update_mask: d.updateMask,
  }));

export const marshalUpdateDatabaseInstanceRequestSchema: z.ZodType = z
  .object({
    databaseInstance: z.lazy(() => marshalDatabaseInstanceSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    database_instance: d.databaseInstance,
    update_mask: d.updateMask,
  }));

export const marshalUpdateSyncedDatabaseTableRequestSchema: z.ZodType = z
  .object({
    syncedTable: z.lazy(() => marshalSyncedDatabaseTableSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    synced_table: d.syncedTable,
    update_mask: d.updateMask,
  }));

const databaseCatalogFieldMaskSchema: FieldMaskSchema = {
  createDatabaseIfNotExists: {wire: 'create_database_if_not_exists'},
  databaseInstanceName: {wire: 'database_instance_name'},
  databaseName: {wire: 'database_name'},
  name: {wire: 'name'},
  uid: {wire: 'uid'},
};

export function databaseCatalogFieldMask(
  ...paths: string[]
): FieldMask<DatabaseCatalog> {
  return FieldMask.build<DatabaseCatalog>(
    paths,
    databaseCatalogFieldMaskSchema
  );
}

const databaseInstanceFieldMaskSchema: FieldMaskSchema = {
  capacity: {wire: 'capacity'},
  childInstanceRefs: {wire: 'child_instance_refs'},
  creationTime: {wire: 'creation_time'},
  creator: {wire: 'creator'},
  customTags: {wire: 'custom_tags'},
  effectiveCapacity: {wire: 'effective_capacity'},
  effectiveCustomTags: {wire: 'effective_custom_tags'},
  effectiveEnablePgNativeLogin: {wire: 'effective_enable_pg_native_login'},
  effectiveEnableReadableSecondaries: {
    wire: 'effective_enable_readable_secondaries',
  },
  effectiveNodeCount: {wire: 'effective_node_count'},
  effectiveRetentionWindowInDays: {wire: 'effective_retention_window_in_days'},
  effectiveStopped: {wire: 'effective_stopped'},
  effectiveUsagePolicyId: {wire: 'effective_usage_policy_id'},
  enablePgNativeLogin: {wire: 'enable_pg_native_login'},
  enableReadableSecondaries: {wire: 'enable_readable_secondaries'},
  name: {wire: 'name'},
  nodeCount: {wire: 'node_count'},
  parentInstanceRef: {
    wire: 'parent_instance_ref',
    children: () => databaseInstanceRefFieldMaskSchema,
  },
  pgVersion: {wire: 'pg_version'},
  readOnlyDns: {wire: 'read_only_dns'},
  readWriteDns: {wire: 'read_write_dns'},
  retentionWindowInDays: {wire: 'retention_window_in_days'},
  state: {wire: 'state'},
  stopped: {wire: 'stopped'},
  uid: {wire: 'uid'},
  usagePolicyId: {wire: 'usage_policy_id'},
};

export function databaseInstanceFieldMask(
  ...paths: string[]
): FieldMask<DatabaseInstance> {
  return FieldMask.build<DatabaseInstance>(
    paths,
    databaseInstanceFieldMaskSchema
  );
}

const databaseInstanceRefFieldMaskSchema: FieldMaskSchema = {
  branchTime: {wire: 'branch_time'},
  effectiveLsn: {wire: 'effective_lsn'},
  lsn: {wire: 'lsn'},
  name: {wire: 'name'},
  uid: {wire: 'uid'},
};

const deltaTableSyncInfoFieldMaskSchema: FieldMaskSchema = {
  deltaCommitTimestamp: {wire: 'delta_commit_timestamp'},
  deltaCommitVersion: {wire: 'delta_commit_version'},
};

const newPipelineSpecFieldMaskSchema: FieldMaskSchema = {
  budgetPolicyId: {wire: 'budget_policy_id'},
  storageCatalog: {wire: 'storage_catalog'},
  storageSchema: {wire: 'storage_schema'},
};

const syncedDatabaseTableFieldMaskSchema: FieldMaskSchema = {
  dataSynchronizationStatus: {
    wire: 'data_synchronization_status',
    children: () => syncedTableStatusFieldMaskSchema,
  },
  databaseInstanceName: {wire: 'database_instance_name'},
  effectiveDatabaseInstanceName: {wire: 'effective_database_instance_name'},
  effectiveLogicalDatabaseName: {wire: 'effective_logical_database_name'},
  logicalDatabaseName: {wire: 'logical_database_name'},
  name: {wire: 'name'},
  spec: {wire: 'spec', children: () => syncedTableSpecFieldMaskSchema},
  unityCatalogProvisioningState: {wire: 'unity_catalog_provisioning_state'},
};

export function syncedDatabaseTableFieldMask(
  ...paths: string[]
): FieldMask<SyncedDatabaseTable> {
  return FieldMask.build<SyncedDatabaseTable>(
    paths,
    syncedDatabaseTableFieldMaskSchema
  );
}

const syncedTableContinuousUpdateStatusFieldMaskSchema: FieldMaskSchema = {
  initialPipelineSyncProgress: {
    wire: 'initial_pipeline_sync_progress',
    children: () => syncedTablePipelineProgressFieldMaskSchema,
  },
  lastProcessedCommitVersion: {wire: 'last_processed_commit_version'},
  timestamp: {wire: 'timestamp'},
};

const syncedTableFailedStatusFieldMaskSchema: FieldMaskSchema = {
  lastProcessedCommitVersion: {wire: 'last_processed_commit_version'},
  timestamp: {wire: 'timestamp'},
};

const syncedTablePipelineProgressFieldMaskSchema: FieldMaskSchema = {
  estimatedCompletionTimeSeconds: {wire: 'estimated_completion_time_seconds'},
  latestVersionCurrentlyProcessing: {
    wire: 'latest_version_currently_processing',
  },
  provisioningPhase: {wire: 'provisioning_phase'},
  syncProgressCompletion: {wire: 'sync_progress_completion'},
  syncedRowCount: {wire: 'synced_row_count'},
  totalRowCount: {wire: 'total_row_count'},
};

const syncedTablePositionFieldMaskSchema: FieldMaskSchema = {
  deltaTableSyncInfo: {
    wire: 'delta_table_sync_info',
    children: () => deltaTableSyncInfoFieldMaskSchema,
  },
  syncEndTimestamp: {wire: 'sync_end_timestamp'},
  syncStartTimestamp: {wire: 'sync_start_timestamp'},
};

const syncedTableProvisioningStatusFieldMaskSchema: FieldMaskSchema = {
  initialPipelineSyncProgress: {
    wire: 'initial_pipeline_sync_progress',
    children: () => syncedTablePipelineProgressFieldMaskSchema,
  },
};

const syncedTableSpecFieldMaskSchema: FieldMaskSchema = {
  acceleratedSync: {wire: 'accelerated_sync'},
  createDatabaseObjectsIfMissing: {wire: 'create_database_objects_if_missing'},
  existingPipelineId: {wire: 'existing_pipeline_id'},
  newPipelineSpec: {
    wire: 'new_pipeline_spec',
    children: () => newPipelineSpecFieldMaskSchema,
  },
  primaryKeyColumns: {wire: 'primary_key_columns'},
  schedulingPolicy: {wire: 'scheduling_policy'},
  sourceTableFullName: {wire: 'source_table_full_name'},
  timeseriesKey: {wire: 'timeseries_key'},
  typeOverrides: {wire: 'type_overrides'},
};

const syncedTableStatusFieldMaskSchema: FieldMaskSchema = {
  continuousUpdateStatus: {
    wire: 'continuous_update_status',
    children: () => syncedTableContinuousUpdateStatusFieldMaskSchema,
  },
  detailedState: {wire: 'detailed_state'},
  failedStatus: {
    wire: 'failed_status',
    children: () => syncedTableFailedStatusFieldMaskSchema,
  },
  lastSync: {
    wire: 'last_sync',
    children: () => syncedTablePositionFieldMaskSchema,
  },
  message: {wire: 'message'},
  pipelineId: {wire: 'pipeline_id'},
  provisioningStatus: {
    wire: 'provisioning_status',
    children: () => syncedTableProvisioningStatusFieldMaskSchema,
  },
  triggeredUpdateStatus: {
    wire: 'triggered_update_status',
    children: () => syncedTableTriggeredUpdateStatusFieldMaskSchema,
  },
};

const syncedTableTriggeredUpdateStatusFieldMaskSchema: FieldMaskSchema = {
  lastProcessedCommitVersion: {wire: 'last_processed_commit_version'},
  timestamp: {wire: 'timestamp'},
  triggeredUpdateProgress: {
    wire: 'triggered_update_progress',
    children: () => syncedTablePipelineProgressFieldMaskSchema,
  },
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

/** Converts CreateDatabaseCatalogRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateDatabaseCatalogRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateDatabaseCatalogRequest): string =>
    jsonBigint.stringify(
      marshalCreateDatabaseCatalogRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateDatabaseCatalogRequest =>
    unmarshalCreateDatabaseCatalogRequestSchema.parse(parseJson(json)),
};

/** Converts CreateDatabaseInstanceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateDatabaseInstanceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateDatabaseInstanceRequest): string =>
    jsonBigint.stringify(
      marshalCreateDatabaseInstanceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateDatabaseInstanceRequest =>
    unmarshalCreateDatabaseInstanceRequestSchema.parse(parseJson(json)),
};

/** Converts CreateDatabaseInstanceRoleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateDatabaseInstanceRoleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateDatabaseInstanceRoleRequest): string =>
    jsonBigint.stringify(
      marshalCreateDatabaseInstanceRoleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateDatabaseInstanceRoleRequest =>
    unmarshalCreateDatabaseInstanceRoleRequestSchema.parse(parseJson(json)),
};

/** Converts CreateDatabaseTableRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateDatabaseTableRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateDatabaseTableRequest): string =>
    jsonBigint.stringify(
      marshalCreateDatabaseTableRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateDatabaseTableRequest =>
    unmarshalCreateDatabaseTableRequestSchema.parse(parseJson(json)),
};

/** Converts CreateSyncedDatabaseTableRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateSyncedDatabaseTableRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateSyncedDatabaseTableRequest): string =>
    jsonBigint.stringify(
      marshalCreateSyncedDatabaseTableRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateSyncedDatabaseTableRequest =>
    unmarshalCreateSyncedDatabaseTableRequestSchema.parse(parseJson(json)),
};

/** Converts CustomTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CustomTag = {
  /** Returns the JSON of the message. */
  toJson: (message: CustomTag): string =>
    jsonBigint.stringify(marshalCustomTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CustomTag =>
    unmarshalCustomTagSchema.parse(parseJson(json)),
};

/** Converts DatabaseCatalog messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabaseCatalog = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabaseCatalog): string =>
    jsonBigint.stringify(marshalDatabaseCatalogSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabaseCatalog =>
    unmarshalDatabaseCatalogSchema.parse(parseJson(json)),
};

/** Converts DatabaseCredential messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabaseCredential = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabaseCredential): string =>
    jsonBigint.stringify(marshalDatabaseCredentialSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabaseCredential =>
    unmarshalDatabaseCredentialSchema.parse(parseJson(json)),
};

/** Converts DatabaseInstance messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabaseInstance = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabaseInstance): string =>
    jsonBigint.stringify(marshalDatabaseInstanceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabaseInstance =>
    unmarshalDatabaseInstanceSchema.parse(parseJson(json)),
};

/** Converts DatabaseInstanceRef messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabaseInstanceRef = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabaseInstanceRef): string =>
    jsonBigint.stringify(marshalDatabaseInstanceRefSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabaseInstanceRef =>
    unmarshalDatabaseInstanceRefSchema.parse(parseJson(json)),
};

/** Converts DatabaseInstanceRole messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabaseInstanceRole = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabaseInstanceRole): string =>
    jsonBigint.stringify(marshalDatabaseInstanceRoleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabaseInstanceRole =>
    unmarshalDatabaseInstanceRoleSchema.parse(parseJson(json)),
};

/** Converts DatabaseInstanceRole_Attributes messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabaseInstanceRole_Attributes = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabaseInstanceRole_Attributes): string =>
    jsonBigint.stringify(
      marshalDatabaseInstanceRole_AttributesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabaseInstanceRole_Attributes =>
    unmarshalDatabaseInstanceRole_AttributesSchema.parse(parseJson(json)),
};

/** Converts DatabaseTable messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabaseTable = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabaseTable): string =>
    jsonBigint.stringify(marshalDatabaseTableSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabaseTable =>
    unmarshalDatabaseTableSchema.parse(parseJson(json)),
};

/** Converts DeleteDatabaseCatalogRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteDatabaseCatalogRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteDatabaseCatalogRequest): string =>
    jsonBigint.stringify(
      marshalDeleteDatabaseCatalogRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteDatabaseCatalogRequest =>
    unmarshalDeleteDatabaseCatalogRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteDatabaseInstanceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteDatabaseInstanceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteDatabaseInstanceRequest): string =>
    jsonBigint.stringify(
      marshalDeleteDatabaseInstanceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteDatabaseInstanceRequest =>
    unmarshalDeleteDatabaseInstanceRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteDatabaseInstanceRoleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteDatabaseInstanceRoleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteDatabaseInstanceRoleRequest): string =>
    jsonBigint.stringify(
      marshalDeleteDatabaseInstanceRoleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteDatabaseInstanceRoleRequest =>
    unmarshalDeleteDatabaseInstanceRoleRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteDatabaseTableRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteDatabaseTableRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteDatabaseTableRequest): string =>
    jsonBigint.stringify(
      marshalDeleteDatabaseTableRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteDatabaseTableRequest =>
    unmarshalDeleteDatabaseTableRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSyncedDatabaseTableRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSyncedDatabaseTableRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSyncedDatabaseTableRequest): string =>
    jsonBigint.stringify(
      marshalDeleteSyncedDatabaseTableRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSyncedDatabaseTableRequest =>
    unmarshalDeleteSyncedDatabaseTableRequestSchema.parse(parseJson(json)),
};

/** Converts DeltaTableSyncInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeltaTableSyncInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: DeltaTableSyncInfo): string =>
    jsonBigint.stringify(marshalDeltaTableSyncInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeltaTableSyncInfo =>
    unmarshalDeltaTableSyncInfoSchema.parse(parseJson(json)),
};

/** Converts FindDatabaseInstanceByUidRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FindDatabaseInstanceByUidRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: FindDatabaseInstanceByUidRequest): string =>
    jsonBigint.stringify(
      marshalFindDatabaseInstanceByUidRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FindDatabaseInstanceByUidRequest =>
    unmarshalFindDatabaseInstanceByUidRequestSchema.parse(parseJson(json)),
};

/** Converts GenerateDatabaseCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenerateDatabaseCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GenerateDatabaseCredentialRequest): string =>
    jsonBigint.stringify(
      marshalGenerateDatabaseCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenerateDatabaseCredentialRequest =>
    unmarshalGenerateDatabaseCredentialRequestSchema.parse(parseJson(json)),
};

/** Converts GetDatabaseCatalogRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetDatabaseCatalogRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetDatabaseCatalogRequest): string =>
    jsonBigint.stringify(marshalGetDatabaseCatalogRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetDatabaseCatalogRequest =>
    unmarshalGetDatabaseCatalogRequestSchema.parse(parseJson(json)),
};

/** Converts GetDatabaseInstanceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetDatabaseInstanceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetDatabaseInstanceRequest): string =>
    jsonBigint.stringify(
      marshalGetDatabaseInstanceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetDatabaseInstanceRequest =>
    unmarshalGetDatabaseInstanceRequestSchema.parse(parseJson(json)),
};

/** Converts GetDatabaseInstanceRoleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetDatabaseInstanceRoleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetDatabaseInstanceRoleRequest): string =>
    jsonBigint.stringify(
      marshalGetDatabaseInstanceRoleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetDatabaseInstanceRoleRequest =>
    unmarshalGetDatabaseInstanceRoleRequestSchema.parse(parseJson(json)),
};

/** Converts GetDatabaseTableRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetDatabaseTableRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetDatabaseTableRequest): string =>
    jsonBigint.stringify(marshalGetDatabaseTableRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetDatabaseTableRequest =>
    unmarshalGetDatabaseTableRequestSchema.parse(parseJson(json)),
};

/** Converts GetSyncedDatabaseTableRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSyncedDatabaseTableRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSyncedDatabaseTableRequest): string =>
    jsonBigint.stringify(
      marshalGetSyncedDatabaseTableRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSyncedDatabaseTableRequest =>
    unmarshalGetSyncedDatabaseTableRequestSchema.parse(parseJson(json)),
};

/** Converts ListDatabaseCatalogsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDatabaseCatalogsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDatabaseCatalogsRequest): string =>
    jsonBigint.stringify(
      marshalListDatabaseCatalogsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDatabaseCatalogsRequest =>
    unmarshalListDatabaseCatalogsRequestSchema.parse(parseJson(json)),
};

/** Converts ListDatabaseCatalogsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDatabaseCatalogsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDatabaseCatalogsResponse): string =>
    jsonBigint.stringify(
      marshalListDatabaseCatalogsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDatabaseCatalogsResponse =>
    unmarshalListDatabaseCatalogsResponseSchema.parse(parseJson(json)),
};

/** Converts ListDatabaseInstanceRolesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDatabaseInstanceRolesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDatabaseInstanceRolesRequest): string =>
    jsonBigint.stringify(
      marshalListDatabaseInstanceRolesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDatabaseInstanceRolesRequest =>
    unmarshalListDatabaseInstanceRolesRequestSchema.parse(parseJson(json)),
};

/** Converts ListDatabaseInstanceRolesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDatabaseInstanceRolesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDatabaseInstanceRolesResponse): string =>
    jsonBigint.stringify(
      marshalListDatabaseInstanceRolesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDatabaseInstanceRolesResponse =>
    unmarshalListDatabaseInstanceRolesResponseSchema.parse(parseJson(json)),
};

/** Converts ListDatabaseInstancesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDatabaseInstancesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDatabaseInstancesRequest): string =>
    jsonBigint.stringify(
      marshalListDatabaseInstancesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDatabaseInstancesRequest =>
    unmarshalListDatabaseInstancesRequestSchema.parse(parseJson(json)),
};

/** Converts ListDatabaseInstancesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDatabaseInstancesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDatabaseInstancesResponse): string =>
    jsonBigint.stringify(
      marshalListDatabaseInstancesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDatabaseInstancesResponse =>
    unmarshalListDatabaseInstancesResponseSchema.parse(parseJson(json)),
};

/** Converts ListSyncedDatabaseTablesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSyncedDatabaseTablesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSyncedDatabaseTablesRequest): string =>
    jsonBigint.stringify(
      marshalListSyncedDatabaseTablesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSyncedDatabaseTablesRequest =>
    unmarshalListSyncedDatabaseTablesRequestSchema.parse(parseJson(json)),
};

/** Converts ListSyncedDatabaseTablesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSyncedDatabaseTablesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSyncedDatabaseTablesResponse): string =>
    jsonBigint.stringify(
      marshalListSyncedDatabaseTablesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSyncedDatabaseTablesResponse =>
    unmarshalListSyncedDatabaseTablesResponseSchema.parse(parseJson(json)),
};

/** Converts NewPipelineSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NewPipelineSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: NewPipelineSpec): string =>
    jsonBigint.stringify(marshalNewPipelineSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NewPipelineSpec =>
    unmarshalNewPipelineSpecSchema.parse(parseJson(json)),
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

/** Converts RequestedClaims messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RequestedClaims = {
  /** Returns the JSON of the message. */
  toJson: (message: RequestedClaims): string =>
    jsonBigint.stringify(marshalRequestedClaimsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RequestedClaims =>
    unmarshalRequestedClaimsSchema.parse(parseJson(json)),
};

/** Converts RequestedResource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RequestedResource = {
  /** Returns the JSON of the message. */
  toJson: (message: RequestedResource): string =>
    jsonBigint.stringify(marshalRequestedResourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RequestedResource =>
    unmarshalRequestedResourceSchema.parse(parseJson(json)),
};

/** Converts SyncedDatabaseTable messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncedDatabaseTable = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncedDatabaseTable): string =>
    jsonBigint.stringify(marshalSyncedDatabaseTableSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncedDatabaseTable =>
    unmarshalSyncedDatabaseTableSchema.parse(parseJson(json)),
};

/** Converts SyncedTableContinuousUpdateStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncedTableContinuousUpdateStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncedTableContinuousUpdateStatus): string =>
    jsonBigint.stringify(
      marshalSyncedTableContinuousUpdateStatusSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncedTableContinuousUpdateStatus =>
    unmarshalSyncedTableContinuousUpdateStatusSchema.parse(parseJson(json)),
};

/** Converts SyncedTableFailedStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncedTableFailedStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncedTableFailedStatus): string =>
    jsonBigint.stringify(marshalSyncedTableFailedStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncedTableFailedStatus =>
    unmarshalSyncedTableFailedStatusSchema.parse(parseJson(json)),
};

/** Converts SyncedTablePipelineProgress messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncedTablePipelineProgress = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncedTablePipelineProgress): string =>
    jsonBigint.stringify(
      marshalSyncedTablePipelineProgressSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncedTablePipelineProgress =>
    unmarshalSyncedTablePipelineProgressSchema.parse(parseJson(json)),
};

/** Converts SyncedTablePosition messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncedTablePosition = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncedTablePosition): string =>
    jsonBigint.stringify(marshalSyncedTablePositionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncedTablePosition =>
    unmarshalSyncedTablePositionSchema.parse(parseJson(json)),
};

/** Converts SyncedTableProvisioningStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncedTableProvisioningStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncedTableProvisioningStatus): string =>
    jsonBigint.stringify(
      marshalSyncedTableProvisioningStatusSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncedTableProvisioningStatus =>
    unmarshalSyncedTableProvisioningStatusSchema.parse(parseJson(json)),
};

/** Converts SyncedTableSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncedTableSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncedTableSpec): string =>
    jsonBigint.stringify(marshalSyncedTableSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncedTableSpec =>
    unmarshalSyncedTableSpecSchema.parse(parseJson(json)),
};

/** Converts SyncedTableSpec_TypeOverride messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncedTableSpec_TypeOverride = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncedTableSpec_TypeOverride): string =>
    jsonBigint.stringify(
      marshalSyncedTableSpec_TypeOverrideSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncedTableSpec_TypeOverride =>
    unmarshalSyncedTableSpec_TypeOverrideSchema.parse(parseJson(json)),
};

/** Converts SyncedTableStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncedTableStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncedTableStatus): string =>
    jsonBigint.stringify(marshalSyncedTableStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncedTableStatus =>
    unmarshalSyncedTableStatusSchema.parse(parseJson(json)),
};

/** Converts SyncedTableTriggeredUpdateStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncedTableTriggeredUpdateStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncedTableTriggeredUpdateStatus): string =>
    jsonBigint.stringify(
      marshalSyncedTableTriggeredUpdateStatusSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncedTableTriggeredUpdateStatus =>
    unmarshalSyncedTableTriggeredUpdateStatusSchema.parse(parseJson(json)),
};

/** Converts UpdateDatabaseCatalogRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateDatabaseCatalogRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateDatabaseCatalogRequest): string =>
    jsonBigint.stringify(
      marshalUpdateDatabaseCatalogRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateDatabaseCatalogRequest =>
    unmarshalUpdateDatabaseCatalogRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateDatabaseInstanceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateDatabaseInstanceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateDatabaseInstanceRequest): string =>
    jsonBigint.stringify(
      marshalUpdateDatabaseInstanceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateDatabaseInstanceRequest =>
    unmarshalUpdateDatabaseInstanceRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateSyncedDatabaseTableRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSyncedDatabaseTableRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSyncedDatabaseTableRequest): string =>
    jsonBigint.stringify(
      marshalUpdateSyncedDatabaseTableRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSyncedDatabaseTableRequest =>
    unmarshalUpdateSyncedDatabaseTableRequestSchema.parse(parseJson(json)),
};
