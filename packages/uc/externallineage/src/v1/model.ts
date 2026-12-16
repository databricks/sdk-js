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
export const SystemType = {
  SYSTEM_TYPE_UNSPECIFIED: 'SYSTEM_TYPE_UNSPECIFIED',
  OTHER: 'OTHER',
  TABLEAU: 'TABLEAU',
  POWER_BI: 'POWER_BI',
  LOOKER: 'LOOKER',
  KAFKA: 'KAFKA',
  SAP: 'SAP',
  ORACLE: 'ORACLE',
  SALESFORCE: 'SALESFORCE',
  WORKDAY: 'WORKDAY',
  MYSQL: 'MYSQL',
  POSTGRESQL: 'POSTGRESQL',
  MICROSOFT_SQL_SERVER: 'MICROSOFT_SQL_SERVER',
  SERVICENOW: 'SERVICENOW',
  AMAZON_REDSHIFT: 'AMAZON_REDSHIFT',
  AZURE_SYNAPSE: 'AZURE_SYNAPSE',
  SNOWFLAKE: 'SNOWFLAKE',
  GOOGLE_BIGQUERY: 'GOOGLE_BIGQUERY',
  MICROSOFT_FABRIC: 'MICROSOFT_FABRIC',
  MONGODB: 'MONGODB',
  TERADATA: 'TERADATA',
  CONFLUENT: 'CONFLUENT',
  DATABRICKS: 'DATABRICKS',
  STREAM_NATIVE: 'STREAM_NATIVE',
} as const;
export type SystemType =
  | (typeof SystemType)[keyof typeof SystemType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Direction_LineageDirection = {
  LINEAGE_DIRECTION_UNSPECIFIED: 'LINEAGE_DIRECTION_UNSPECIFIED',
  UPSTREAM: 'UPSTREAM',
  DOWNSTREAM: 'DOWNSTREAM',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type Direction_LineageDirection =
  | (typeof Direction_LineageDirection)[keyof typeof Direction_LineageDirection]
  | (string & {});

/** Mapping from a column of the source object to a column of the target object. */
export interface ColumnRelationship {
  /** Name of the column in the source object. */
  source?: string | undefined;
  /** Name of the column in the target object. */
  target?: string | undefined;
}

export interface CreateExternalLineageRelationshipRequest {
  externalLineageRelationship?: CreateRequestExternalLineage | undefined;
}

/**
 * A lineage relationship between a source object and a target object, where at least one of the two is an
 * external metadata object. The other object can be a Unity Catalog table, a cloud storage path, a model
 * version, or another external metadata object. A relationship is identified by its source and target;
 * optional column mappings and key-value properties describe the data flow between them.
 */
export interface CreateRequestExternalLineage {
  /** Unique identifier of the external lineage relationship. */
  id?: string | undefined;
  /** Source object of the external lineage relationship. */
  source?: ExternalLineageRelationshipObject | undefined;
  /** Target object of the external lineage relationship. */
  target?: ExternalLineageRelationshipObject | undefined;
  /**
   * List of column relationships between source and target objects. The combined size of all source and
   * target column names is limited.
   */
  columns?: ColumnRelationship[] | undefined;
  /**
   * Key-value properties associated with the external lineage relationship. The combined length of all keys
   * and values must not exceed 5000 characters.
   */
  properties?: Record<string, string> | undefined;
}

export interface DeleteExternalLineageRelationshipRequest {
  /**
   * The relationship to delete, identified by its `source` and `target` objects. Since this field is a query
   * parameter, flatten the nested fields, for example
   * `external_lineage_relationship.source.table.name=main.sales.orders`.
   */
  externalLineageRelationship?: DeleteRequestExternalLineage | undefined;
}

/**
 * A lineage relationship between a source object and a target object, where at least one of the two is an
 * external metadata object. The other object can be a Unity Catalog table, a cloud storage path, a model
 * version, or another external metadata object. A relationship is identified by its source and target;
 * optional column mappings and key-value properties describe the data flow between them.
 */
export interface DeleteRequestExternalLineage {
  /** Unique identifier of the external lineage relationship. */
  id?: string | undefined;
  /** Source object of the external lineage relationship. */
  source?: ExternalLineageRelationshipObject | undefined;
  /** Target object of the external lineage relationship. */
  target?: ExternalLineageRelationshipObject | undefined;
  /**
   * List of column relationships between source and target objects. The combined size of all source and
   * target column names is limited.
   */
  columns?: ColumnRelationship[] | undefined;
  /**
   * Key-value properties associated with the external lineage relationship. The combined length of all keys
   * and values must not exceed 5000 characters.
   */
  properties?: Record<string, string> | undefined;
}

/** Represents the direction of lineage in a lineage event. */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface Direction {}

/** Lineage response containing lineage information of a data asset. */
export interface ExternalLineageInfo {
  /** Information about the table involved in the lineage relationship. */
  tableInfo?: LineageTableInfo | undefined;
  /** Information about the file involved in the lineage relationship. */
  fileInfo?: LineageFileInfo | undefined;
  /** Information about the model version involved in the lineage relationship. */
  modelInfo?: LineageModelVersionInfo | undefined;
  /** Information about external metadata involved in the lineage relationship. */
  externalMetadataInfo?: LineageExternalMetadataInfo | undefined;
  /** Information about the edge metadata of the external lineage relationship. */
  externalLineageInfo?: ExternalLineageRelationship | undefined;
}

/**
 * A lineage relationship between a source object and a target object, where at least one of the two is an
 * external metadata object. The other object can be a Unity Catalog table, a cloud storage path, a model
 * version, or another external metadata object. A relationship is identified by its source and target;
 * optional column mappings and key-value properties describe the data flow between them.
 */
export interface ExternalLineageRelationship {
  /** Unique identifier of the external lineage relationship. */
  id?: string | undefined;
  /** Source object of the external lineage relationship. */
  source?: ExternalLineageRelationshipObject | undefined;
  /** Target object of the external lineage relationship. */
  target?: ExternalLineageRelationshipObject | undefined;
  /**
   * List of column relationships between source and target objects. The combined size of all source and
   * target column names is limited.
   */
  columns?: ColumnRelationship[] | undefined;
  /**
   * Key-value properties associated with the external lineage relationship. The combined length of all keys
   * and values must not exceed 5000 characters.
   */
  properties?: Record<string, string> | undefined;
}

/** An external metadata object at one end of an external lineage relationship. */
export interface ExternalLineageRelationshipExternalMetadata {
  /** Name of the external metadata object. */
  name?: string | undefined;
}

/** A version of a Unity Catalog registered model at one end of an external lineage relationship. */
export interface ExternalLineageRelationshipModelVersion {
  /** Full name of the registered model, in the form `catalog.schema.model`. */
  name?: string | undefined;
  /** Version number of the model, as a string. */
  version?: string | undefined;
}

/** An object at one end of an external lineage relationship. Exactly one of the fields is set. */
export interface ExternalLineageRelationshipObject {
  tpe?:
    | {
        $case: 'table';
        /** A Unity Catalog table. */
        table: ExternalLineageRelationshipTable;
      }
    | {
        $case: 'path';
        /** A cloud storage path registered in Unity Catalog, i.e. under a table, volume, or external location. */
        path: ExternalLineageRelationshipPath;
      }
    | {
        $case: 'modelVersion';
        /** A version of a Unity Catalog registered model. */
        modelVersion: ExternalLineageRelationshipModelVersion;
      }
    | {
        $case: 'externalMetadata';
        /** An external metadata object registered in Unity Catalog. */
        externalMetadata: ExternalLineageRelationshipExternalMetadata;
      }
    | undefined;
}

/** A cloud storage path at one end of an external lineage relationship. */
export interface ExternalLineageRelationshipPath {
  /**
   * URL of the cloud storage path. The path must be registered in Unity Catalog, i.e. under a table, volume,
   * or external location.
   */
  url?: string | undefined;
}

/** A Unity Catalog table at one end of an external lineage relationship. */
export interface ExternalLineageRelationshipTable {
  /** Full name of the table, in the form `catalog.schema.table`. */
  name?: string | undefined;
}

/** Represents the external metadata object in the lineage event. */
export interface LineageExternalMetadataInfo {
  /** Name of the external metadata object. */
  name?: string | undefined;
  /** Type of external system. */
  systemType?: SystemType | undefined;
  /** Type of entity represented by the external metadata object. */
  entityType?: string | undefined;
  /** Timestamp of the lineage event. */
  eventTime?: Temporal.Instant | undefined;
}

/** Represents the path information in the lineage event. */
export interface LineageFileInfo {
  /** URL of the path. */
  path?: string | undefined;
  /** The full name of the securable on the path. */
  securableName?: string | undefined;
  /** The storage location associated with securable on the path. */
  storageLocation?: string | undefined;
  /** The securable type of the securable on the path. */
  securableType?: string | undefined;
  /** Timestamp of the lineage event. */
  eventTime?: Temporal.Instant | undefined;
}

/** Represents the model version information in the lineage event. */
export interface LineageModelVersionInfo {
  /** Name of the model. */
  modelName?: string | undefined;
  /** Version number of the model. */
  version?: bigint | undefined;
  /** Timestamp of the lineage event. */
  eventTime?: Temporal.Instant | undefined;
}

/** Represents the table information in the lineage event. */
export interface LineageTableInfo {
  /** Name of Table. */
  name?: string | undefined;
  /** Name of Catalog. */
  catalogName?: string | undefined;
  /** Name of Schema. */
  schemaName?: string | undefined;
  /** Timestamp of the lineage event. */
  eventTime?: Temporal.Instant | undefined;
}

export interface ListExternalLineageRelationshipsRequest {
  /**
   * The object to query external lineage relationships for.
   * Since this field is a query parameter, please flatten the nested fields. For example, if the object is a table, the query parameter should look like:
   * `object_info.table.name=main.sales.customers`
   */
  objectInfo?: ExternalLineageRelationshipObject | undefined;
  /**
   * Direction of the relationships to return, relative to `object_info`. `UPSTREAM` returns the relationships
   * in which the object is the target, so each result describes a source; `DOWNSTREAM` returns the
   * relationships in which the object is the source, so each result describes a target.
   */
  lineageDirection?: Direction_LineageDirection | undefined;
  /**
   * Specifies the maximum number of external lineage relationships to return in a single response.
   * The value must be less than or equal to 1000.
   */
  pageSize?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListExternalLineageRelationshipsResponse {
  /**
   * Relationships that match the query. Each entry describes the object at the other end of the relationship
   * in one of `table_info`, `file_info`, `model_info`, or `external_metadata_info`, together with the
   * relationship itself in `external_lineage_info`.
   */
  externalLineageRelationships?: ExternalLineageInfo[] | undefined;
  /** Opaque token to retrieve the next page of results. Omitted when there are no more results. */
  nextPageToken?: string | undefined;
}

export interface UpdateExternalLineageRelationshipRequest {
  externalLineageRelationship?: UpdateRequestExternalLineage | undefined;
  /**
   * The fields of the relationship to update. The field mask must be a single string, with multiple fields
   * separated by commas (no spaces), for example `columns,properties`. The `source` and `target` identify the
   * relationship and cannot be changed.
   */
  updateMask?: FieldMask<UpdateRequestExternalLineage> | undefined;
}

/**
 * A lineage relationship between a source object and a target object, where at least one of the two is an
 * external metadata object. The other object can be a Unity Catalog table, a cloud storage path, a model
 * version, or another external metadata object. A relationship is identified by its source and target;
 * optional column mappings and key-value properties describe the data flow between them.
 */
export interface UpdateRequestExternalLineage {
  /** Unique identifier of the external lineage relationship. */
  id?: string | undefined;
  /** Source object of the external lineage relationship. */
  source?: ExternalLineageRelationshipObject | undefined;
  /** Target object of the external lineage relationship. */
  target?: ExternalLineageRelationshipObject | undefined;
  /**
   * List of column relationships between source and target objects. The combined size of all source and
   * target column names is limited.
   */
  columns?: ColumnRelationship[] | undefined;
  /**
   * Key-value properties associated with the external lineage relationship. The combined length of all keys
   * and values must not exceed 5000 characters.
   */
  properties?: Record<string, string> | undefined;
}

export const unmarshalColumnRelationshipSchema: z.ZodType<ColumnRelationship> =
  z
    .object({
      source: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      target: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      source: d.source,
      target: d.target,
    }));

export const unmarshalCreateExternalLineageRelationshipRequestSchema: z.ZodType<CreateExternalLineageRelationshipRequest> =
  z
    .object({
      external_lineage_relationship: z
        .lazy(() => unmarshalCreateRequestExternalLineageSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      externalLineageRelationship: d.external_lineage_relationship,
    }));

export const unmarshalCreateRequestExternalLineageSchema: z.ZodType<CreateRequestExternalLineage> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source: z
        .lazy(() => unmarshalExternalLineageRelationshipObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
      target: z
        .lazy(() => unmarshalExternalLineageRelationshipObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
      columns: z
        .array(z.lazy(() => unmarshalColumnRelationshipSchema))
        .nullish()
        .transform(v => v ?? undefined),
      properties: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      source: d.source,
      target: d.target,
      columns: d.columns,
      properties: d.properties,
    }));

export const unmarshalDeleteExternalLineageRelationshipRequestSchema: z.ZodType<DeleteExternalLineageRelationshipRequest> =
  z
    .object({
      external_lineage_relationship: z
        .lazy(() => unmarshalDeleteRequestExternalLineageSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      externalLineageRelationship: d.external_lineage_relationship,
    }));

export const unmarshalDeleteRequestExternalLineageSchema: z.ZodType<DeleteRequestExternalLineage> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source: z
        .lazy(() => unmarshalExternalLineageRelationshipObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
      target: z
        .lazy(() => unmarshalExternalLineageRelationshipObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
      columns: z
        .array(z.lazy(() => unmarshalColumnRelationshipSchema))
        .nullish()
        .transform(v => v ?? undefined),
      properties: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      source: d.source,
      target: d.target,
      columns: d.columns,
      properties: d.properties,
    }));

export const unmarshalDirectionSchema: z.ZodType<Direction> = z.object({});

export const unmarshalExternalLineageInfoSchema: z.ZodType<ExternalLineageInfo> =
  z
    .object({
      table_info: z
        .lazy(() => unmarshalLineageTableInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      file_info: z
        .lazy(() => unmarshalLineageFileInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      model_info: z
        .lazy(() => unmarshalLineageModelVersionInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      external_metadata_info: z
        .lazy(() => unmarshalLineageExternalMetadataInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      external_lineage_info: z
        .lazy(() => unmarshalExternalLineageRelationshipSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tableInfo: d.table_info,
      fileInfo: d.file_info,
      modelInfo: d.model_info,
      externalMetadataInfo: d.external_metadata_info,
      externalLineageInfo: d.external_lineage_info,
    }));

export const unmarshalExternalLineageRelationshipSchema: z.ZodType<ExternalLineageRelationship> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source: z
        .lazy(() => unmarshalExternalLineageRelationshipObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
      target: z
        .lazy(() => unmarshalExternalLineageRelationshipObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
      columns: z
        .array(z.lazy(() => unmarshalColumnRelationshipSchema))
        .nullish()
        .transform(v => v ?? undefined),
      properties: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      source: d.source,
      target: d.target,
      columns: d.columns,
      properties: d.properties,
    }));

export const unmarshalExternalLineageRelationshipExternalMetadataSchema: z.ZodType<ExternalLineageRelationshipExternalMetadata> =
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

export const unmarshalExternalLineageRelationshipModelVersionSchema: z.ZodType<ExternalLineageRelationshipModelVersion> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      version: d.version,
    }));

export const unmarshalExternalLineageRelationshipObjectSchema: z.ZodType<ExternalLineageRelationshipObject> =
  z
    .object({
      table: z
        .lazy(() => unmarshalExternalLineageRelationshipTableSchema)
        .nullish()
        .transform(v => v ?? undefined),
      path: z
        .lazy(() => unmarshalExternalLineageRelationshipPathSchema)
        .nullish()
        .transform(v => v ?? undefined),
      model_version: z
        .lazy(() => unmarshalExternalLineageRelationshipModelVersionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      external_metadata: z
        .lazy(() => unmarshalExternalLineageRelationshipExternalMetadataSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.table, d.path, d.model_version, d.external_metadata].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'ExternalLineageRelationshipObject.Tpe: multiple oneof members set',
      }
    )
    .transform(d => ({
      tpe:
        d.table !== undefined
          ? {$case: 'table' as const, table: d.table}
          : d.path !== undefined
            ? {$case: 'path' as const, path: d.path}
            : d.model_version !== undefined
              ? {$case: 'modelVersion' as const, modelVersion: d.model_version}
              : d.external_metadata !== undefined
                ? {
                    $case: 'externalMetadata' as const,
                    externalMetadata: d.external_metadata,
                  }
                : undefined,
    }));

export const unmarshalExternalLineageRelationshipPathSchema: z.ZodType<ExternalLineageRelationshipPath> =
  z
    .object({
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      url: d.url,
    }));

export const unmarshalExternalLineageRelationshipTableSchema: z.ZodType<ExternalLineageRelationshipTable> =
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

export const unmarshalLineageExternalMetadataInfoSchema: z.ZodType<LineageExternalMetadataInfo> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      system_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      entity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      event_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      systemType: d.system_type,
      entityType: d.entity_type,
      eventTime: d.event_time,
    }));

export const unmarshalLineageFileInfoSchema: z.ZodType<LineageFileInfo> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    securable_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    storage_location: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    securable_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    event_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
    securableName: d.securable_name,
    storageLocation: d.storage_location,
    securableType: d.securable_type,
    eventTime: d.event_time,
  }));

export const unmarshalLineageModelVersionInfoSchema: z.ZodType<LineageModelVersionInfo> =
  z
    .object({
      model_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      event_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelName: d.model_name,
      version: d.version,
      eventTime: d.event_time,
    }));

export const unmarshalLineageTableInfoSchema: z.ZodType<LineageTableInfo> = z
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
    event_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    eventTime: d.event_time,
  }));

export const unmarshalListExternalLineageRelationshipsRequestSchema: z.ZodType<ListExternalLineageRelationshipsRequest> =
  z
    .object({
      object_info: z
        .lazy(() => unmarshalExternalLineageRelationshipObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
      lineage_direction: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      objectInfo: d.object_info,
      lineageDirection: d.lineage_direction,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListExternalLineageRelationshipsResponseSchema: z.ZodType<ListExternalLineageRelationshipsResponse> =
  z
    .object({
      external_lineage_relationships: z
        .array(z.lazy(() => unmarshalExternalLineageInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      externalLineageRelationships: d.external_lineage_relationships,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalUpdateExternalLineageRelationshipRequestSchema: z.ZodType<UpdateExternalLineageRelationshipRequest> =
  z
    .object({
      external_lineage_relationship: z
        .lazy(() => unmarshalUpdateRequestExternalLineageSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<UpdateRequestExternalLineage>(
            s,
            updateRequestExternalLineageFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      externalLineageRelationship: d.external_lineage_relationship,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateRequestExternalLineageSchema: z.ZodType<UpdateRequestExternalLineage> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source: z
        .lazy(() => unmarshalExternalLineageRelationshipObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
      target: z
        .lazy(() => unmarshalExternalLineageRelationshipObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
      columns: z
        .array(z.lazy(() => unmarshalColumnRelationshipSchema))
        .nullish()
        .transform(v => v ?? undefined),
      properties: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      source: d.source,
      target: d.target,
      columns: d.columns,
      properties: d.properties,
    }));

export const marshalColumnRelationshipSchema: z.ZodType = z
  .object({
    source: z.string().optional(),
    target: z.string().optional(),
  })
  .transform(d => ({
    source: d.source,
    target: d.target,
  }));

export const marshalCreateExternalLineageRelationshipRequestSchema: z.ZodType =
  z
    .object({
      externalLineageRelationship: z
        .lazy(() => marshalCreateRequestExternalLineageSchema)
        .optional(),
    })
    .transform(d => ({
      external_lineage_relationship: d.externalLineageRelationship,
    }));

export const marshalCreateRequestExternalLineageSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    source: z
      .lazy(() => marshalExternalLineageRelationshipObjectSchema)
      .optional(),
    target: z
      .lazy(() => marshalExternalLineageRelationshipObjectSchema)
      .optional(),
    columns: z.array(z.lazy(() => marshalColumnRelationshipSchema)).optional(),
    properties: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    source: d.source,
    target: d.target,
    columns: d.columns,
    properties: d.properties,
  }));

export const marshalDeleteExternalLineageRelationshipRequestSchema: z.ZodType =
  z
    .object({
      externalLineageRelationship: z
        .lazy(() => marshalDeleteRequestExternalLineageSchema)
        .optional(),
    })
    .transform(d => ({
      external_lineage_relationship: d.externalLineageRelationship,
    }));

export const marshalDeleteRequestExternalLineageSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    source: z
      .lazy(() => marshalExternalLineageRelationshipObjectSchema)
      .optional(),
    target: z
      .lazy(() => marshalExternalLineageRelationshipObjectSchema)
      .optional(),
    columns: z.array(z.lazy(() => marshalColumnRelationshipSchema)).optional(),
    properties: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    source: d.source,
    target: d.target,
    columns: d.columns,
    properties: d.properties,
  }));

export const marshalDirectionSchema: z.ZodType = z.object({});

export const marshalExternalLineageInfoSchema: z.ZodType = z
  .object({
    tableInfo: z.lazy(() => marshalLineageTableInfoSchema).optional(),
    fileInfo: z.lazy(() => marshalLineageFileInfoSchema).optional(),
    modelInfo: z.lazy(() => marshalLineageModelVersionInfoSchema).optional(),
    externalMetadataInfo: z
      .lazy(() => marshalLineageExternalMetadataInfoSchema)
      .optional(),
    externalLineageInfo: z
      .lazy(() => marshalExternalLineageRelationshipSchema)
      .optional(),
  })
  .transform(d => ({
    table_info: d.tableInfo,
    file_info: d.fileInfo,
    model_info: d.modelInfo,
    external_metadata_info: d.externalMetadataInfo,
    external_lineage_info: d.externalLineageInfo,
  }));

export const marshalExternalLineageRelationshipSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    source: z
      .lazy(() => marshalExternalLineageRelationshipObjectSchema)
      .optional(),
    target: z
      .lazy(() => marshalExternalLineageRelationshipObjectSchema)
      .optional(),
    columns: z.array(z.lazy(() => marshalColumnRelationshipSchema)).optional(),
    properties: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    source: d.source,
    target: d.target,
    columns: d.columns,
    properties: d.properties,
  }));

export const marshalExternalLineageRelationshipExternalMetadataSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
    })
    .transform(d => ({
      name: d.name,
    }));

export const marshalExternalLineageRelationshipModelVersionSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
  }));

export const marshalExternalLineageRelationshipObjectSchema: z.ZodType = z
  .object({
    tpe: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('table'),
          table: z.lazy(() => marshalExternalLineageRelationshipTableSchema),
        }),
        z.object({
          $case: z.literal('path'),
          path: z.lazy(() => marshalExternalLineageRelationshipPathSchema),
        }),
        z.object({
          $case: z.literal('modelVersion'),
          modelVersion: z.lazy(
            () => marshalExternalLineageRelationshipModelVersionSchema
          ),
        }),
        z.object({
          $case: z.literal('externalMetadata'),
          externalMetadata: z.lazy(
            () => marshalExternalLineageRelationshipExternalMetadataSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.tpe?.$case === 'table' && {table: d.tpe.table}),
    ...(d.tpe?.$case === 'path' && {path: d.tpe.path}),
    ...(d.tpe?.$case === 'modelVersion' && {model_version: d.tpe.modelVersion}),
    ...(d.tpe?.$case === 'externalMetadata' && {
      external_metadata: d.tpe.externalMetadata,
    }),
  }));

export const marshalExternalLineageRelationshipPathSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
  })
  .transform(d => ({
    url: d.url,
  }));

export const marshalExternalLineageRelationshipTableSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalLineageExternalMetadataInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    systemType: z.string().optional(),
    entityType: z.string().optional(),
    eventTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    system_type: d.systemType,
    entity_type: d.entityType,
    event_time: d.eventTime,
  }));

export const marshalLineageFileInfoSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    securableName: z.string().optional(),
    storageLocation: z.string().optional(),
    securableType: z.string().optional(),
    eventTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    path: d.path,
    securable_name: d.securableName,
    storage_location: d.storageLocation,
    securable_type: d.securableType,
    event_time: d.eventTime,
  }));

export const marshalLineageModelVersionInfoSchema: z.ZodType = z
  .object({
    modelName: z.string().optional(),
    version: z.bigint().optional(),
    eventTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    model_name: d.modelName,
    version: d.version,
    event_time: d.eventTime,
  }));

export const marshalLineageTableInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    eventTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    event_time: d.eventTime,
  }));

export const marshalListExternalLineageRelationshipsRequestSchema: z.ZodType = z
  .object({
    objectInfo: z
      .lazy(() => marshalExternalLineageRelationshipObjectSchema)
      .optional(),
    lineageDirection: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    object_info: d.objectInfo,
    lineage_direction: d.lineageDirection,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListExternalLineageRelationshipsResponseSchema: z.ZodType =
  z
    .object({
      externalLineageRelationships: z
        .array(z.lazy(() => marshalExternalLineageInfoSchema))
        .optional(),
      nextPageToken: z.string().optional(),
    })
    .transform(d => ({
      external_lineage_relationships: d.externalLineageRelationships,
      next_page_token: d.nextPageToken,
    }));

export const marshalUpdateExternalLineageRelationshipRequestSchema: z.ZodType =
  z
    .object({
      externalLineageRelationship: z
        .lazy(() => marshalUpdateRequestExternalLineageSchema)
        .optional(),
      updateMask: z
        .any()
        .transform((m: FieldMask) => m.toString())
        .optional(),
    })
    .transform(d => ({
      external_lineage_relationship: d.externalLineageRelationship,
      update_mask: d.updateMask,
    }));

export const marshalUpdateRequestExternalLineageSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    source: z
      .lazy(() => marshalExternalLineageRelationshipObjectSchema)
      .optional(),
    target: z
      .lazy(() => marshalExternalLineageRelationshipObjectSchema)
      .optional(),
    columns: z.array(z.lazy(() => marshalColumnRelationshipSchema)).optional(),
    properties: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    source: d.source,
    target: d.target,
    columns: d.columns,
    properties: d.properties,
  }));

const externalLineageRelationshipExternalMetadataFieldMaskSchema: FieldMaskSchema =
  {
    name: {wire: 'name'},
  };

const externalLineageRelationshipModelVersionFieldMaskSchema: FieldMaskSchema =
  {
    name: {wire: 'name'},
    version: {wire: 'version'},
  };

const externalLineageRelationshipObjectFieldMaskSchema: FieldMaskSchema = {
  externalMetadata: {
    wire: 'external_metadata',
    children: () => externalLineageRelationshipExternalMetadataFieldMaskSchema,
  },
  modelVersion: {
    wire: 'model_version',
    children: () => externalLineageRelationshipModelVersionFieldMaskSchema,
  },
  path: {
    wire: 'path',
    children: () => externalLineageRelationshipPathFieldMaskSchema,
  },
  table: {
    wire: 'table',
    children: () => externalLineageRelationshipTableFieldMaskSchema,
  },
};

const externalLineageRelationshipPathFieldMaskSchema: FieldMaskSchema = {
  url: {wire: 'url'},
};

const externalLineageRelationshipTableFieldMaskSchema: FieldMaskSchema = {
  name: {wire: 'name'},
};

const updateRequestExternalLineageFieldMaskSchema: FieldMaskSchema = {
  columns: {wire: 'columns'},
  id: {wire: 'id'},
  properties: {wire: 'properties'},
  source: {
    wire: 'source',
    children: () => externalLineageRelationshipObjectFieldMaskSchema,
  },
  target: {
    wire: 'target',
    children: () => externalLineageRelationshipObjectFieldMaskSchema,
  },
};

export function updateRequestExternalLineageFieldMask(
  ...paths: string[]
): FieldMask<UpdateRequestExternalLineage> {
  return FieldMask.build<UpdateRequestExternalLineage>(
    paths,
    updateRequestExternalLineageFieldMaskSchema
  );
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

/** Converts ColumnRelationship messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ColumnRelationship = {
  /** Returns the JSON of the message. */
  toJson: (message: ColumnRelationship): string =>
    jsonBigint.stringify(marshalColumnRelationshipSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ColumnRelationship =>
    unmarshalColumnRelationshipSchema.parse(parseJson(json)),
};

/** Converts CreateExternalLineageRelationshipRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateExternalLineageRelationshipRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateExternalLineageRelationshipRequest): string =>
    jsonBigint.stringify(
      marshalCreateExternalLineageRelationshipRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateExternalLineageRelationshipRequest =>
    unmarshalCreateExternalLineageRelationshipRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreateRequestExternalLineage messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRequestExternalLineage = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRequestExternalLineage): string =>
    jsonBigint.stringify(
      marshalCreateRequestExternalLineageSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRequestExternalLineage =>
    unmarshalCreateRequestExternalLineageSchema.parse(parseJson(json)),
};

/** Converts DeleteExternalLineageRelationshipRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteExternalLineageRelationshipRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteExternalLineageRelationshipRequest): string =>
    jsonBigint.stringify(
      marshalDeleteExternalLineageRelationshipRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteExternalLineageRelationshipRequest =>
    unmarshalDeleteExternalLineageRelationshipRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts DeleteRequestExternalLineage messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRequestExternalLineage = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRequestExternalLineage): string =>
    jsonBigint.stringify(
      marshalDeleteRequestExternalLineageSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRequestExternalLineage =>
    unmarshalDeleteRequestExternalLineageSchema.parse(parseJson(json)),
};

/** Converts Direction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Direction = {
  /** Returns the JSON of the message. */
  toJson: (message: Direction): string =>
    jsonBigint.stringify(marshalDirectionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Direction =>
    unmarshalDirectionSchema.parse(parseJson(json)),
};

/** Converts ExternalLineageInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalLineageInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalLineageInfo): string =>
    jsonBigint.stringify(marshalExternalLineageInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalLineageInfo =>
    unmarshalExternalLineageInfoSchema.parse(parseJson(json)),
};

/** Converts ExternalLineageRelationship messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalLineageRelationship = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalLineageRelationship): string =>
    jsonBigint.stringify(
      marshalExternalLineageRelationshipSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalLineageRelationship =>
    unmarshalExternalLineageRelationshipSchema.parse(parseJson(json)),
};

/** Converts ExternalLineageRelationshipExternalMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalLineageRelationshipExternalMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalLineageRelationshipExternalMetadata): string =>
    jsonBigint.stringify(
      marshalExternalLineageRelationshipExternalMetadataSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalLineageRelationshipExternalMetadata =>
    unmarshalExternalLineageRelationshipExternalMetadataSchema.parse(
      parseJson(json)
    ),
};

/** Converts ExternalLineageRelationshipModelVersion messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalLineageRelationshipModelVersion = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalLineageRelationshipModelVersion): string =>
    jsonBigint.stringify(
      marshalExternalLineageRelationshipModelVersionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalLineageRelationshipModelVersion =>
    unmarshalExternalLineageRelationshipModelVersionSchema.parse(
      parseJson(json)
    ),
};

/** Converts ExternalLineageRelationshipObject messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalLineageRelationshipObject = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalLineageRelationshipObject): string =>
    jsonBigint.stringify(
      marshalExternalLineageRelationshipObjectSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalLineageRelationshipObject =>
    unmarshalExternalLineageRelationshipObjectSchema.parse(parseJson(json)),
};

/** Converts ExternalLineageRelationshipPath messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalLineageRelationshipPath = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalLineageRelationshipPath): string =>
    jsonBigint.stringify(
      marshalExternalLineageRelationshipPathSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalLineageRelationshipPath =>
    unmarshalExternalLineageRelationshipPathSchema.parse(parseJson(json)),
};

/** Converts ExternalLineageRelationshipTable messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalLineageRelationshipTable = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalLineageRelationshipTable): string =>
    jsonBigint.stringify(
      marshalExternalLineageRelationshipTableSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalLineageRelationshipTable =>
    unmarshalExternalLineageRelationshipTableSchema.parse(parseJson(json)),
};

/** Converts LineageExternalMetadataInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LineageExternalMetadataInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: LineageExternalMetadataInfo): string =>
    jsonBigint.stringify(
      marshalLineageExternalMetadataInfoSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LineageExternalMetadataInfo =>
    unmarshalLineageExternalMetadataInfoSchema.parse(parseJson(json)),
};

/** Converts LineageFileInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LineageFileInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: LineageFileInfo): string =>
    jsonBigint.stringify(marshalLineageFileInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LineageFileInfo =>
    unmarshalLineageFileInfoSchema.parse(parseJson(json)),
};

/** Converts LineageModelVersionInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LineageModelVersionInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: LineageModelVersionInfo): string =>
    jsonBigint.stringify(marshalLineageModelVersionInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LineageModelVersionInfo =>
    unmarshalLineageModelVersionInfoSchema.parse(parseJson(json)),
};

/** Converts LineageTableInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LineageTableInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: LineageTableInfo): string =>
    jsonBigint.stringify(marshalLineageTableInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LineageTableInfo =>
    unmarshalLineageTableInfoSchema.parse(parseJson(json)),
};

/** Converts ListExternalLineageRelationshipsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExternalLineageRelationshipsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExternalLineageRelationshipsRequest): string =>
    jsonBigint.stringify(
      marshalListExternalLineageRelationshipsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExternalLineageRelationshipsRequest =>
    unmarshalListExternalLineageRelationshipsRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListExternalLineageRelationshipsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExternalLineageRelationshipsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExternalLineageRelationshipsResponse): string =>
    jsonBigint.stringify(
      marshalListExternalLineageRelationshipsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExternalLineageRelationshipsResponse =>
    unmarshalListExternalLineageRelationshipsResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateExternalLineageRelationshipRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateExternalLineageRelationshipRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateExternalLineageRelationshipRequest): string =>
    jsonBigint.stringify(
      marshalUpdateExternalLineageRelationshipRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateExternalLineageRelationshipRequest =>
    unmarshalUpdateExternalLineageRelationshipRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateRequestExternalLineage messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRequestExternalLineage = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRequestExternalLineage): string =>
    jsonBigint.stringify(
      marshalUpdateRequestExternalLineageSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRequestExternalLineage =>
    unmarshalUpdateRequestExternalLineageSchema.parse(parseJson(json)),
};
