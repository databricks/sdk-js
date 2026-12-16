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
export const DatePrecision = {
  DAY_PRECISION: 'DAY_PRECISION',
  MINUTE_PRECISION: 'MINUTE_PRECISION',
  SECOND_PRECISION: 'SECOND_PRECISION',
} as const;
export type DatePrecision =
  | (typeof DatePrecision)[keyof typeof DatePrecision]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const LifecycleState = {
  ACTIVE: 'ACTIVE',
  TRASHED: 'TRASHED',
} as const;
export type LifecycleState =
  | (typeof LifecycleState)[keyof typeof LifecycleState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RunAsMode = {
  OWNER: 'OWNER',
  VIEWER: 'VIEWER',
} as const;
export type RunAsMode =
  | (typeof RunAsMode)[keyof typeof RunAsMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DateRangeValue_DynamicDateRange = {
  TODAY: 'TODAY',
  YESTERDAY: 'YESTERDAY',
  THIS_WEEK: 'THIS_WEEK',
  THIS_MONTH: 'THIS_MONTH',
  THIS_YEAR: 'THIS_YEAR',
  LAST_WEEK: 'LAST_WEEK',
  LAST_MONTH: 'LAST_MONTH',
  LAST_YEAR: 'LAST_YEAR',
  LAST_HOUR: 'LAST_HOUR',
  LAST_8_HOURS: 'LAST_8_HOURS',
  LAST_24_HOURS: 'LAST_24_HOURS',
  LAST_7_DAYS: 'LAST_7_DAYS',
  LAST_14_DAYS: 'LAST_14_DAYS',
  LAST_30_DAYS: 'LAST_30_DAYS',
  LAST_60_DAYS: 'LAST_60_DAYS',
  LAST_90_DAYS: 'LAST_90_DAYS',
  LAST_12_MONTHS: 'LAST_12_MONTHS',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type DateRangeValue_DynamicDateRange =
  | (typeof DateRangeValue_DynamicDateRange)[keyof typeof DateRangeValue_DynamicDateRange]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DateValue_DynamicDate = {
  NOW: 'NOW',
  YESTERDAY: 'YESTERDAY',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type DateValue_DynamicDate =
  | (typeof DateValue_DynamicDate)[keyof typeof DateValue_DynamicDate]
  | (string & {});

export interface CreateQueryRequest {
  /** The query to create. A display name and query text are required. */
  query?: CreateQueryRequestQuery | undefined;
  /** If true, automatically resolve query display name conflicts. Otherwise, fail the request if the query's display name conflicts with an existing query's display name. */
  autoResolveDisplayName?: boolean | undefined;
}

/**
 * A saved Databricks SQL query. A query stores the SQL text, the SQL warehouse it runs on, its
 * parameters, and metadata such as the display name, description, owner, and tags.
 */
export interface CreateQueryRequestQuery {
  /** Display name of the query that appears in list views, widget headings, and on the query page. */
  displayName?: string | undefined;
  /** General description that conveys additional information about this query such as usage notes. */
  description?: string | undefined;
  /** ID of the SQL warehouse attached to the query. */
  warehouseId?: string | undefined;
  /** Text of the query to be run. */
  queryText?: string | undefined;
  /**
   * Whose credentials the query runs with when it is shared. `VIEWER` uses the credentials of the
   * user running the query. `OWNER` uses the owner's credentials where the product supports that,
   * such as for legacy alerts and jobs. When omitted on create, the workspace default applies. A
   * workspace admin can disallow `OWNER`.
   */
  runAsMode?: RunAsMode | undefined;
  /** Workspace path of the workspace folder containing the object. */
  parentPath?: string | undefined;
  /** Tags attached to the query. Tags appear in the query list and can be used to filter it. */
  tags?: string[] | undefined;
  /** List of query parameter definitions. */
  parameters?: QueryParameter[] | undefined;
  /** Whether to apply a 1000 row limit to the query result. */
  applyAutoLimit?: boolean | undefined;
  /** Name of the catalog where this query will be executed. */
  catalog?: string | undefined;
  /** Name of the schema where this query will be executed. */
  schema?: string | undefined;
}

export interface DateRange {
  /**
   * Start of the range in the format `yyyy-MM-dd`, optionally followed by a time as ` HH:mm` or
   * ` HH:mm:ss`.
   */
  start?: string | undefined;
  /** End of the range, in the same format as `start`. */
  end?: string | undefined;
}

export interface DateRangeValue {
  value?:
    | {
        $case: 'dynamicDateRangeValue';
        /** Dynamic date-time range value based on current date-time. */
        dynamicDateRangeValue: DateRangeValue_DynamicDateRange;
      }
    | {
        $case: 'dateRangeValue';
        /** Manually specified date-time range value. */
        dateRangeValue: DateRange;
      }
    | undefined;
  /** Date-time precision to format the value into when the query is run. Defaults to DAY_PRECISION (YYYY-MM-DD). */
  precision?: DatePrecision | undefined;
  /**
   * Day the week starts on for week-based dynamic ranges such as `THIS_WEEK` and `LAST_WEEK`, from
   * 0 (Sunday) to 6 (Saturday). Defaults to 0.
   */
  startDayOfWeek?: number | undefined;
}

export interface DateValue {
  value?:
    | {
        $case: 'dynamicDateValue';
        /** Dynamic date-time value based on current date-time. */
        dynamicDateValue: DateValue_DynamicDate;
      }
    | {
        $case: 'dateValue';
        /**
         * Manually specified date-time value in the format `yyyy-MM-dd`, optionally followed by a time
         * as ` HH:mm` or ` HH:mm:ss`.
         */
        dateValue: string;
      }
    | undefined;
  /** Date-time precision to format the value into when the query is run. Defaults to DAY_PRECISION (YYYY-MM-DD). */
  precision?: DatePrecision | undefined;
}

/**
 * Represents an empty message, similar to google.protobuf.Empty, which is not available in the firm
 * right now.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface Empty {}

export interface EnumValue {
  /** List of selected query parameter values. */
  values?: string[] | undefined;
  /** List of valid query parameter values, newline delimited. */
  enumOptions?: string | undefined;
  /** If specified, allows multiple values to be selected for this parameter. */
  multiValuesOptions?: MultiValuesOptions | undefined;
}

export interface GetQueryRequest {
  /** UUID of the query to fetch. */
  id?: string | undefined;
}

export interface ListQueriesRequest {
  /** Token from the `next_page_token` of a previous response. Omit it to fetch the first page. */
  pageToken?: string | undefined;
  /** Maximum number of queries to return per page. Values above 100 are coerced to 100. */
  pageSize?: number | undefined;
}

export interface ListQueriesResponse {
  /** Queries on this page. */
  results?: ListQueryObjectsResponseQuery[] | undefined;
  /** Token to pass as `page_token` to fetch the next page. Omitted when there are no more pages. */
  nextPageToken?: string | undefined;
}

/**
 * A saved Databricks SQL query. A query stores the SQL text, the SQL warehouse it runs on, its
 * parameters, and metadata such as the display name, description, owner, and tags.
 */
export interface ListQueryObjectsResponseQuery {
  /** UUID identifying the query. */
  id?: string | undefined;
  /** Display name of the query that appears in list views, widget headings, and on the query page. */
  displayName?: string | undefined;
  /** General description that conveys additional information about this query such as usage notes. */
  description?: string | undefined;
  /** Username of the user that owns the query. */
  ownerUserName?: string | undefined;
  /** ID of the SQL warehouse attached to the query. */
  warehouseId?: string | undefined;
  /** Text of the query to be run. */
  queryText?: string | undefined;
  /**
   * Whose credentials the query runs with when it is shared. `VIEWER` uses the credentials of the
   * user running the query. `OWNER` uses the owner's credentials where the product supports that,
   * such as for legacy alerts and jobs. When omitted on create, the workspace default applies. A
   * workspace admin can disallow `OWNER`.
   */
  runAsMode?: RunAsMode | undefined;
  /** Indicates whether the query is trashed. */
  lifecycleState?: LifecycleState | undefined;
  /** Username of the user who last saved changes to this query. */
  lastModifierUserName?: string | undefined;
  /** Tags attached to the query. Tags appear in the query list and can be used to filter it. */
  tags?: string[] | undefined;
  /** Timestamp when this query was created. */
  createTime?: Temporal.Instant | undefined;
  /** Timestamp when this query was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /** List of query parameter definitions. */
  parameters?: QueryParameter[] | undefined;
  /** Whether to apply a 1000 row limit to the query result. */
  applyAutoLimit?: boolean | undefined;
  /** Name of the catalog where this query will be executed. */
  catalog?: string | undefined;
  /** Name of the schema where this query will be executed. */
  schema?: string | undefined;
}

export interface ListVisualizationsForQueryRequest {
  id?: string | undefined;
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

export interface ListVisualizationsForQueryResponse {
  results?: Visualization[] | undefined;
  nextPageToken?: string | undefined;
}

export interface MultiValuesOptions {
  /** Character that prefixes each selected parameter value. */
  prefix?: string | undefined;
  /** Character that separates each selected parameter value. Defaults to a comma. */
  separator?: string | undefined;
  /** Character that suffixes each selected parameter value. */
  suffix?: string | undefined;
}

export interface NumericValue {
  /** Number substituted for the parameter marker when the query runs. */
  value?: number | undefined;
}

/**
 * A saved Databricks SQL query. A query stores the SQL text, the SQL warehouse it runs on, its
 * parameters, and metadata such as the display name, description, owner, and tags.
 */
export interface Query {
  /** UUID identifying the query. */
  id?: string | undefined;
  /** Display name of the query that appears in list views, widget headings, and on the query page. */
  displayName?: string | undefined;
  /** General description that conveys additional information about this query such as usage notes. */
  description?: string | undefined;
  /** Username of the user that owns the query. */
  ownerUserName?: string | undefined;
  /** ID of the SQL warehouse attached to the query. */
  warehouseId?: string | undefined;
  /** Text of the query to be run. */
  queryText?: string | undefined;
  /**
   * Whose credentials the query runs with when it is shared. `VIEWER` uses the credentials of the
   * user running the query. `OWNER` uses the owner's credentials where the product supports that,
   * such as for legacy alerts and jobs. When omitted on create, the workspace default applies. A
   * workspace admin can disallow `OWNER`.
   */
  runAsMode?: RunAsMode | undefined;
  /** Indicates whether the query is trashed. */
  lifecycleState?: LifecycleState | undefined;
  /** Username of the user who last saved changes to this query. */
  lastModifierUserName?: string | undefined;
  /** Workspace path of the workspace folder containing the object. */
  parentPath?: string | undefined;
  /** Tags attached to the query. Tags appear in the query list and can be used to filter it. */
  tags?: string[] | undefined;
  /** Timestamp when this query was created. */
  createTime?: Temporal.Instant | undefined;
  /** Timestamp when this query was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /** List of query parameter definitions. */
  parameters?: QueryParameter[] | undefined;
  /** Whether to apply a 1000 row limit to the query result. */
  applyAutoLimit?: boolean | undefined;
  /** Name of the catalog where this query will be executed. */
  catalog?: string | undefined;
  /** Name of the schema where this query will be executed. */
  schema?: string | undefined;
}

export interface QueryBackedValue {
  /** List of selected query parameter values. */
  values?: string[] | undefined;
  /** UUID of the query that provides the parameter values. */
  queryId?: string | undefined;
  /** If specified, allows multiple values to be selected for this parameter. */
  multiValuesOptions?: MultiValuesOptions | undefined;
}

export interface QueryParameter {
  /** Text displayed in the user-facing parameter widget in the UI. */
  title?: string | undefined;
  /** Literal parameter marker that appears between double curly braces in the query text. */
  name?: string | undefined;
  /** Only one of the following fields may be set, depending on the type of parameter. */
  parameterValue?:
    | {
        $case: 'textValue';
        /** Text query parameter value. */
        textValue: TextValue;
      }
    | {
        $case: 'numericValue';
        /** Numeric query parameter value. */
        numericValue: NumericValue;
      }
    | {
        $case: 'enumValue';
        /** Dropdown query parameter value. */
        enumValue: EnumValue;
      }
    | {
        $case: 'dateValue';
        /** Date query parameter value. Can only specify one of `dynamic_date_value` or `date_value`. */
        dateValue: DateValue;
      }
    | {
        $case: 'dateRangeValue';
        /** Date-range query parameter value. Can only specify one of `dynamic_date_range_value` or `date_range_value`. */
        dateRangeValue: DateRangeValue;
      }
    | {
        $case: 'queryBackedValue';
        /** Query-based dropdown query parameter value. */
        queryBackedValue: QueryBackedValue;
      }
    | undefined;
}

export interface TextValue {
  /**
   * Text substituted for the parameter marker when the query runs. Quotation marks are added
   * around the value automatically.
   */
  value?: string | undefined;
}

export interface TrashQueryRequest {
  /** UUID of the query to move to the trash. */
  id?: string | undefined;
}

export interface UpdateQueryRequest {
  /** Query fields to update. Only the fields named in `update_mask` are changed. */
  query?: UpdateQueryRequestQuery | undefined;
  /**
   * Comma-separated list of the query fields to update, such as the display name or query text.
   * Fields not listed keep their current values.
   */
  updateMask?: FieldMask<UpdateQueryRequestQuery> | undefined;
  /** UUID of the query to update. */
  id?: string | undefined;
  /** If true, automatically resolve query display name conflicts. Otherwise, fail the request if the query's display name conflicts with an existing query's display name. */
  autoResolveDisplayName?: boolean | undefined;
}

/**
 * A saved Databricks SQL query. A query stores the SQL text, the SQL warehouse it runs on, its
 * parameters, and metadata such as the display name, description, owner, and tags.
 */
export interface UpdateQueryRequestQuery {
  /** Display name of the query that appears in list views, widget headings, and on the query page. */
  displayName?: string | undefined;
  /** General description that conveys additional information about this query such as usage notes. */
  description?: string | undefined;
  /** Username of the user that owns the query. */
  ownerUserName?: string | undefined;
  /** ID of the SQL warehouse attached to the query. */
  warehouseId?: string | undefined;
  /** Text of the query to be run. */
  queryText?: string | undefined;
  /**
   * Whose credentials the query runs with when it is shared. `VIEWER` uses the credentials of the
   * user running the query. `OWNER` uses the owner's credentials where the product supports that,
   * such as for legacy alerts and jobs. When omitted on create, the workspace default applies. A
   * workspace admin can disallow `OWNER`.
   */
  runAsMode?: RunAsMode | undefined;
  /** Tags attached to the query. Tags appear in the query list and can be used to filter it. */
  tags?: string[] | undefined;
  /** List of query parameter definitions. */
  parameters?: QueryParameter[] | undefined;
  /** Whether to apply a 1000 row limit to the query result. */
  applyAutoLimit?: boolean | undefined;
  /** Name of the catalog where this query will be executed. */
  catalog?: string | undefined;
  /** Name of the schema where this query will be executed. */
  schema?: string | undefined;
}

export interface Visualization {
  /** UUID identifying the visualization. */
  id?: string | undefined;
  /** The display name of the visualization. */
  displayName?: string | undefined;
  /** The type of visualization: counter, table, funnel, and so on. */
  type?: string | undefined;
  /** The timestamp indicating when the visualization was created. */
  createTime?: Temporal.Instant | undefined;
  /** The timestamp indicating when the visualization was updated. */
  updateTime?: Temporal.Instant | undefined;
  /** The visualization query plan varies widely from one visualization type to the next and is unsupported. Databricks does not recommend modifying the visualization query plan directly. */
  serializedQueryPlan?: string | undefined;
  /** The visualization options varies widely from one visualization type to the next and is unsupported. Databricks does not recommend modifying visualization options directly. */
  serializedOptions?: string | undefined;
  /** UUID of the query that the visualization is attached to. */
  queryId?: string | undefined;
}

export const unmarshalCreateQueryRequestSchema: z.ZodType<CreateQueryRequest> =
  z
    .object({
      query: z
        .lazy(() => unmarshalCreateQueryRequestQuerySchema)
        .nullish()
        .transform(v => v ?? undefined),
      auto_resolve_display_name: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      query: d.query,
      autoResolveDisplayName: d.auto_resolve_display_name,
    }));

export const unmarshalCreateQueryRequestQuerySchema: z.ZodType<CreateQueryRequestQuery> =
  z
    .object({
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query_text: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      run_as_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parent_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      parameters: z
        .array(z.lazy(() => unmarshalQueryParameterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      apply_auto_limit: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      displayName: d.display_name,
      description: d.description,
      warehouseId: d.warehouse_id,
      queryText: d.query_text,
      runAsMode: d.run_as_mode,
      parentPath: d.parent_path,
      tags: d.tags,
      parameters: d.parameters,
      applyAutoLimit: d.apply_auto_limit,
      catalog: d.catalog,
      schema: d.schema,
    }));

export const unmarshalDateRangeSchema: z.ZodType<DateRange> = z
  .object({
    start: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    end: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    start: d.start,
    end: d.end,
  }));

export const unmarshalDateRangeValueSchema: z.ZodType<DateRangeValue> = z
  .object({
    dynamic_date_range_value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    date_range_value: z
      .lazy(() => unmarshalDateRangeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    precision: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    start_day_of_week: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.dynamic_date_range_value, d.date_range_value].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'DateRangeValue.Value: multiple oneof members set'}
  )
  .transform(d => ({
    value:
      d.dynamic_date_range_value !== undefined
        ? {
            $case: 'dynamicDateRangeValue' as const,
            dynamicDateRangeValue: d.dynamic_date_range_value,
          }
        : d.date_range_value !== undefined
          ? {
              $case: 'dateRangeValue' as const,
              dateRangeValue: d.date_range_value,
            }
          : undefined,
    precision: d.precision,
    startDayOfWeek: d.start_day_of_week,
  }));

export const unmarshalDateValueSchema: z.ZodType<DateValue> = z
  .object({
    dynamic_date_value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    date_value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    precision: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.dynamic_date_value, d.date_value].filter(v => v !== undefined)
        .length <= 1,
    {message: 'DateValue.Value: multiple oneof members set'}
  )
  .transform(d => ({
    value:
      d.dynamic_date_value !== undefined
        ? {
            $case: 'dynamicDateValue' as const,
            dynamicDateValue: d.dynamic_date_value,
          }
        : d.date_value !== undefined
          ? {$case: 'dateValue' as const, dateValue: d.date_value}
          : undefined,
    precision: d.precision,
  }));

export const unmarshalEmptySchema: z.ZodType<Empty> = z.object({});

export const unmarshalEnumValueSchema: z.ZodType<EnumValue> = z
  .object({
    values: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    enum_options: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    multi_values_options: z
      .lazy(() => unmarshalMultiValuesOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    values: d.values,
    enumOptions: d.enum_options,
    multiValuesOptions: d.multi_values_options,
  }));

export const unmarshalGetQueryRequestSchema: z.ZodType<GetQueryRequest> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
  }));

export const unmarshalListQueriesRequestSchema: z.ZodType<ListQueriesRequest> =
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

export const unmarshalListQueriesResponseSchema: z.ZodType<ListQueriesResponse> =
  z
    .object({
      results: z
        .array(z.lazy(() => unmarshalListQueryObjectsResponseQuerySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      results: d.results,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListQueryObjectsResponseQuerySchema: z.ZodType<ListQueryObjectsResponseQuery> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner_user_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query_text: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      run_as_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      lifecycle_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      last_modifier_user_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.string())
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
      parameters: z
        .array(z.lazy(() => unmarshalQueryParameterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      apply_auto_limit: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      displayName: d.display_name,
      description: d.description,
      ownerUserName: d.owner_user_name,
      warehouseId: d.warehouse_id,
      queryText: d.query_text,
      runAsMode: d.run_as_mode,
      lifecycleState: d.lifecycle_state,
      lastModifierUserName: d.last_modifier_user_name,
      tags: d.tags,
      createTime: d.create_time,
      updateTime: d.update_time,
      parameters: d.parameters,
      applyAutoLimit: d.apply_auto_limit,
      catalog: d.catalog,
      schema: d.schema,
    }));

export const unmarshalListVisualizationsForQueryRequestSchema: z.ZodType<ListVisualizationsForQueryRequest> =
  z
    .object({
      id: z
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
      id: d.id,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListVisualizationsForQueryResponseSchema: z.ZodType<ListVisualizationsForQueryResponse> =
  z
    .object({
      results: z
        .array(z.lazy(() => unmarshalVisualizationSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      results: d.results,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalMultiValuesOptionsSchema: z.ZodType<MultiValuesOptions> =
  z
    .object({
      prefix: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      separator: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      suffix: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      prefix: d.prefix,
      separator: d.separator,
      suffix: d.suffix,
    }));

export const unmarshalNumericValueSchema: z.ZodType<NumericValue> = z
  .object({
    value: z
      .union([z.number(), z.bigint()])
      .transform(v => Number(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    value: d.value,
  }));

export const unmarshalQuerySchema: z.ZodType<Query> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner_user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    query_text: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_as_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    lifecycle_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    last_modifier_user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.string())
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
    parameters: z
      .array(z.lazy(() => unmarshalQueryParameterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    apply_auto_limit: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    catalog: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    displayName: d.display_name,
    description: d.description,
    ownerUserName: d.owner_user_name,
    warehouseId: d.warehouse_id,
    queryText: d.query_text,
    runAsMode: d.run_as_mode,
    lifecycleState: d.lifecycle_state,
    lastModifierUserName: d.last_modifier_user_name,
    parentPath: d.parent_path,
    tags: d.tags,
    createTime: d.create_time,
    updateTime: d.update_time,
    parameters: d.parameters,
    applyAutoLimit: d.apply_auto_limit,
    catalog: d.catalog,
    schema: d.schema,
  }));

export const unmarshalQueryBackedValueSchema: z.ZodType<QueryBackedValue> = z
  .object({
    values: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    query_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    multi_values_options: z
      .lazy(() => unmarshalMultiValuesOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    values: d.values,
    queryId: d.query_id,
    multiValuesOptions: d.multi_values_options,
  }));

export const unmarshalQueryParameterSchema: z.ZodType<QueryParameter> = z
  .object({
    title: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    text_value: z
      .lazy(() => unmarshalTextValueSchema)
      .nullish()
      .transform(v => v ?? undefined),
    numeric_value: z
      .lazy(() => unmarshalNumericValueSchema)
      .nullish()
      .transform(v => v ?? undefined),
    enum_value: z
      .lazy(() => unmarshalEnumValueSchema)
      .nullish()
      .transform(v => v ?? undefined),
    date_value: z
      .lazy(() => unmarshalDateValueSchema)
      .nullish()
      .transform(v => v ?? undefined),
    date_range_value: z
      .lazy(() => unmarshalDateRangeValueSchema)
      .nullish()
      .transform(v => v ?? undefined),
    query_backed_value: z
      .lazy(() => unmarshalQueryBackedValueSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.text_value,
        d.numeric_value,
        d.enum_value,
        d.date_value,
        d.date_range_value,
        d.query_backed_value,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'QueryParameter.ParameterValue: multiple oneof members set'}
  )
  .transform(d => ({
    title: d.title,
    name: d.name,
    parameterValue:
      d.text_value !== undefined
        ? {$case: 'textValue' as const, textValue: d.text_value}
        : d.numeric_value !== undefined
          ? {$case: 'numericValue' as const, numericValue: d.numeric_value}
          : d.enum_value !== undefined
            ? {$case: 'enumValue' as const, enumValue: d.enum_value}
            : d.date_value !== undefined
              ? {$case: 'dateValue' as const, dateValue: d.date_value}
              : d.date_range_value !== undefined
                ? {
                    $case: 'dateRangeValue' as const,
                    dateRangeValue: d.date_range_value,
                  }
                : d.query_backed_value !== undefined
                  ? {
                      $case: 'queryBackedValue' as const,
                      queryBackedValue: d.query_backed_value,
                    }
                  : undefined,
  }));

export const unmarshalTextValueSchema: z.ZodType<TextValue> = z
  .object({
    value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    value: d.value,
  }));

export const unmarshalTrashQueryRequestSchema: z.ZodType<TrashQueryRequest> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
  }));

export const unmarshalUpdateQueryRequestSchema: z.ZodType<UpdateQueryRequest> =
  z
    .object({
      query: z
        .lazy(() => unmarshalUpdateQueryRequestQuerySchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<UpdateQueryRequestQuery>(
            s,
            updateQueryRequestQueryFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      auto_resolve_display_name: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      query: d.query,
      updateMask: d.update_mask,
      id: d.id,
      autoResolveDisplayName: d.auto_resolve_display_name,
    }));

export const unmarshalUpdateQueryRequestQuerySchema: z.ZodType<UpdateQueryRequestQuery> =
  z
    .object({
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      owner_user_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query_text: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      run_as_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      parameters: z
        .array(z.lazy(() => unmarshalQueryParameterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      apply_auto_limit: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      displayName: d.display_name,
      description: d.description,
      ownerUserName: d.owner_user_name,
      warehouseId: d.warehouse_id,
      queryText: d.query_text,
      runAsMode: d.run_as_mode,
      tags: d.tags,
      parameters: d.parameters,
      applyAutoLimit: d.apply_auto_limit,
      catalog: d.catalog,
      schema: d.schema,
    }));

export const unmarshalVisualizationSchema: z.ZodType<Visualization> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    type: z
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
    serialized_query_plan: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    serialized_options: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    query_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    displayName: d.display_name,
    type: d.type,
    createTime: d.create_time,
    updateTime: d.update_time,
    serializedQueryPlan: d.serialized_query_plan,
    serializedOptions: d.serialized_options,
    queryId: d.query_id,
  }));

export const marshalCreateQueryRequestSchema: z.ZodType = z
  .object({
    query: z.lazy(() => marshalCreateQueryRequestQuerySchema).optional(),
    autoResolveDisplayName: z.boolean().optional(),
  })
  .transform(d => ({
    query: d.query,
    auto_resolve_display_name: d.autoResolveDisplayName,
  }));

export const marshalCreateQueryRequestQuerySchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    description: z.string().optional(),
    warehouseId: z.string().optional(),
    queryText: z.string().optional(),
    runAsMode: z.string().optional(),
    parentPath: z.string().optional(),
    tags: z.array(z.string()).optional(),
    parameters: z.array(z.lazy(() => marshalQueryParameterSchema)).optional(),
    applyAutoLimit: z.boolean().optional(),
    catalog: z.string().optional(),
    schema: z.string().optional(),
  })
  .transform(d => ({
    display_name: d.displayName,
    description: d.description,
    warehouse_id: d.warehouseId,
    query_text: d.queryText,
    run_as_mode: d.runAsMode,
    parent_path: d.parentPath,
    tags: d.tags,
    parameters: d.parameters,
    apply_auto_limit: d.applyAutoLimit,
    catalog: d.catalog,
    schema: d.schema,
  }));

export const marshalDateRangeSchema: z.ZodType = z
  .object({
    start: z.string().optional(),
    end: z.string().optional(),
  })
  .transform(d => ({
    start: d.start,
    end: d.end,
  }));

export const marshalDateRangeValueSchema: z.ZodType = z
  .object({
    value: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('dynamicDateRangeValue'),
          dynamicDateRangeValue: z.string(),
        }),
        z.object({
          $case: z.literal('dateRangeValue'),
          dateRangeValue: z.lazy(() => marshalDateRangeSchema),
        }),
      ])
      .optional(),
    precision: z.string().optional(),
    startDayOfWeek: z.number().int().optional(),
  })
  .transform(d => ({
    ...(d.value?.$case === 'dynamicDateRangeValue' && {
      dynamic_date_range_value: d.value.dynamicDateRangeValue,
    }),
    ...(d.value?.$case === 'dateRangeValue' && {
      date_range_value: d.value.dateRangeValue,
    }),
    precision: d.precision,
    start_day_of_week: d.startDayOfWeek,
  }));

export const marshalDateValueSchema: z.ZodType = z
  .object({
    value: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('dynamicDateValue'),
          dynamicDateValue: z.string(),
        }),
        z.object({$case: z.literal('dateValue'), dateValue: z.string()}),
      ])
      .optional(),
    precision: z.string().optional(),
  })
  .transform(d => ({
    ...(d.value?.$case === 'dynamicDateValue' && {
      dynamic_date_value: d.value.dynamicDateValue,
    }),
    ...(d.value?.$case === 'dateValue' && {date_value: d.value.dateValue}),
    precision: d.precision,
  }));

export const marshalEmptySchema: z.ZodType = z.object({});

export const marshalEnumValueSchema: z.ZodType = z
  .object({
    values: z.array(z.string()).optional(),
    enumOptions: z.string().optional(),
    multiValuesOptions: z
      .lazy(() => marshalMultiValuesOptionsSchema)
      .optional(),
  })
  .transform(d => ({
    values: d.values,
    enum_options: d.enumOptions,
    multi_values_options: d.multiValuesOptions,
  }));

export const marshalGetQueryRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalListQueriesRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListQueriesResponseSchema: z.ZodType = z
  .object({
    results: z
      .array(z.lazy(() => marshalListQueryObjectsResponseQuerySchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    results: d.results,
    next_page_token: d.nextPageToken,
  }));

export const marshalListQueryObjectsResponseQuerySchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    displayName: z.string().optional(),
    description: z.string().optional(),
    ownerUserName: z.string().optional(),
    warehouseId: z.string().optional(),
    queryText: z.string().optional(),
    runAsMode: z.string().optional(),
    lifecycleState: z.string().optional(),
    lastModifierUserName: z.string().optional(),
    tags: z.array(z.string()).optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    parameters: z.array(z.lazy(() => marshalQueryParameterSchema)).optional(),
    applyAutoLimit: z.boolean().optional(),
    catalog: z.string().optional(),
    schema: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    display_name: d.displayName,
    description: d.description,
    owner_user_name: d.ownerUserName,
    warehouse_id: d.warehouseId,
    query_text: d.queryText,
    run_as_mode: d.runAsMode,
    lifecycle_state: d.lifecycleState,
    last_modifier_user_name: d.lastModifierUserName,
    tags: d.tags,
    create_time: d.createTime,
    update_time: d.updateTime,
    parameters: d.parameters,
    apply_auto_limit: d.applyAutoLimit,
    catalog: d.catalog,
    schema: d.schema,
  }));

export const marshalListVisualizationsForQueryRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    id: d.id,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListVisualizationsForQueryResponseSchema: z.ZodType = z
  .object({
    results: z.array(z.lazy(() => marshalVisualizationSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    results: d.results,
    next_page_token: d.nextPageToken,
  }));

export const marshalMultiValuesOptionsSchema: z.ZodType = z
  .object({
    prefix: z.string().optional(),
    separator: z.string().optional(),
    suffix: z.string().optional(),
  })
  .transform(d => ({
    prefix: d.prefix,
    separator: d.separator,
    suffix: d.suffix,
  }));

export const marshalNumericValueSchema: z.ZodType = z
  .object({
    value: z.number().optional(),
  })
  .transform(d => ({
    value: d.value,
  }));

export const marshalQuerySchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    displayName: z.string().optional(),
    description: z.string().optional(),
    ownerUserName: z.string().optional(),
    warehouseId: z.string().optional(),
    queryText: z.string().optional(),
    runAsMode: z.string().optional(),
    lifecycleState: z.string().optional(),
    lastModifierUserName: z.string().optional(),
    parentPath: z.string().optional(),
    tags: z.array(z.string()).optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    parameters: z.array(z.lazy(() => marshalQueryParameterSchema)).optional(),
    applyAutoLimit: z.boolean().optional(),
    catalog: z.string().optional(),
    schema: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    display_name: d.displayName,
    description: d.description,
    owner_user_name: d.ownerUserName,
    warehouse_id: d.warehouseId,
    query_text: d.queryText,
    run_as_mode: d.runAsMode,
    lifecycle_state: d.lifecycleState,
    last_modifier_user_name: d.lastModifierUserName,
    parent_path: d.parentPath,
    tags: d.tags,
    create_time: d.createTime,
    update_time: d.updateTime,
    parameters: d.parameters,
    apply_auto_limit: d.applyAutoLimit,
    catalog: d.catalog,
    schema: d.schema,
  }));

export const marshalQueryBackedValueSchema: z.ZodType = z
  .object({
    values: z.array(z.string()).optional(),
    queryId: z.string().optional(),
    multiValuesOptions: z
      .lazy(() => marshalMultiValuesOptionsSchema)
      .optional(),
  })
  .transform(d => ({
    values: d.values,
    query_id: d.queryId,
    multi_values_options: d.multiValuesOptions,
  }));

export const marshalQueryParameterSchema: z.ZodType = z
  .object({
    title: z.string().optional(),
    name: z.string().optional(),
    parameterValue: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('textValue'),
          textValue: z.lazy(() => marshalTextValueSchema),
        }),
        z.object({
          $case: z.literal('numericValue'),
          numericValue: z.lazy(() => marshalNumericValueSchema),
        }),
        z.object({
          $case: z.literal('enumValue'),
          enumValue: z.lazy(() => marshalEnumValueSchema),
        }),
        z.object({
          $case: z.literal('dateValue'),
          dateValue: z.lazy(() => marshalDateValueSchema),
        }),
        z.object({
          $case: z.literal('dateRangeValue'),
          dateRangeValue: z.lazy(() => marshalDateRangeValueSchema),
        }),
        z.object({
          $case: z.literal('queryBackedValue'),
          queryBackedValue: z.lazy(() => marshalQueryBackedValueSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    title: d.title,
    name: d.name,
    ...(d.parameterValue?.$case === 'textValue' && {
      text_value: d.parameterValue.textValue,
    }),
    ...(d.parameterValue?.$case === 'numericValue' && {
      numeric_value: d.parameterValue.numericValue,
    }),
    ...(d.parameterValue?.$case === 'enumValue' && {
      enum_value: d.parameterValue.enumValue,
    }),
    ...(d.parameterValue?.$case === 'dateValue' && {
      date_value: d.parameterValue.dateValue,
    }),
    ...(d.parameterValue?.$case === 'dateRangeValue' && {
      date_range_value: d.parameterValue.dateRangeValue,
    }),
    ...(d.parameterValue?.$case === 'queryBackedValue' && {
      query_backed_value: d.parameterValue.queryBackedValue,
    }),
  }));

export const marshalTextValueSchema: z.ZodType = z
  .object({
    value: z.string().optional(),
  })
  .transform(d => ({
    value: d.value,
  }));

export const marshalTrashQueryRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalUpdateQueryRequestSchema: z.ZodType = z
  .object({
    query: z.lazy(() => marshalUpdateQueryRequestQuerySchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    id: z.string().optional(),
    autoResolveDisplayName: z.boolean().optional(),
  })
  .transform(d => ({
    query: d.query,
    update_mask: d.updateMask,
    id: d.id,
    auto_resolve_display_name: d.autoResolveDisplayName,
  }));

export const marshalUpdateQueryRequestQuerySchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    description: z.string().optional(),
    ownerUserName: z.string().optional(),
    warehouseId: z.string().optional(),
    queryText: z.string().optional(),
    runAsMode: z.string().optional(),
    tags: z.array(z.string()).optional(),
    parameters: z.array(z.lazy(() => marshalQueryParameterSchema)).optional(),
    applyAutoLimit: z.boolean().optional(),
    catalog: z.string().optional(),
    schema: z.string().optional(),
  })
  .transform(d => ({
    display_name: d.displayName,
    description: d.description,
    owner_user_name: d.ownerUserName,
    warehouse_id: d.warehouseId,
    query_text: d.queryText,
    run_as_mode: d.runAsMode,
    tags: d.tags,
    parameters: d.parameters,
    apply_auto_limit: d.applyAutoLimit,
    catalog: d.catalog,
    schema: d.schema,
  }));

export const marshalVisualizationSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    displayName: z.string().optional(),
    type: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    serializedQueryPlan: z.string().optional(),
    serializedOptions: z.string().optional(),
    queryId: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    display_name: d.displayName,
    type: d.type,
    create_time: d.createTime,
    update_time: d.updateTime,
    serialized_query_plan: d.serializedQueryPlan,
    serialized_options: d.serializedOptions,
    query_id: d.queryId,
  }));

const updateQueryRequestQueryFieldMaskSchema: FieldMaskSchema = {
  applyAutoLimit: {wire: 'apply_auto_limit'},
  catalog: {wire: 'catalog'},
  description: {wire: 'description'},
  displayName: {wire: 'display_name'},
  ownerUserName: {wire: 'owner_user_name'},
  parameters: {wire: 'parameters'},
  queryText: {wire: 'query_text'},
  runAsMode: {wire: 'run_as_mode'},
  schema: {wire: 'schema'},
  tags: {wire: 'tags'},
  warehouseId: {wire: 'warehouse_id'},
};

export function updateQueryRequestQueryFieldMask(
  ...paths: string[]
): FieldMask<UpdateQueryRequestQuery> {
  return FieldMask.build<UpdateQueryRequestQuery>(
    paths,
    updateQueryRequestQueryFieldMaskSchema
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

/** Converts CreateQueryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateQueryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateQueryRequest): string =>
    jsonBigint.stringify(marshalCreateQueryRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateQueryRequest =>
    unmarshalCreateQueryRequestSchema.parse(parseJson(json)),
};

/** Converts CreateQueryRequestQuery messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateQueryRequestQuery = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateQueryRequestQuery): string =>
    jsonBigint.stringify(marshalCreateQueryRequestQuerySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateQueryRequestQuery =>
    unmarshalCreateQueryRequestQuerySchema.parse(parseJson(json)),
};

/** Converts DateRange messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DateRange = {
  /** Returns the JSON of the message. */
  toJson: (message: DateRange): string =>
    jsonBigint.stringify(marshalDateRangeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DateRange =>
    unmarshalDateRangeSchema.parse(parseJson(json)),
};

/** Converts DateRangeValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DateRangeValue = {
  /** Returns the JSON of the message. */
  toJson: (message: DateRangeValue): string =>
    jsonBigint.stringify(marshalDateRangeValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DateRangeValue =>
    unmarshalDateRangeValueSchema.parse(parseJson(json)),
};

/** Converts DateValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DateValue = {
  /** Returns the JSON of the message. */
  toJson: (message: DateValue): string =>
    jsonBigint.stringify(marshalDateValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DateValue =>
    unmarshalDateValueSchema.parse(parseJson(json)),
};

/** Converts Empty messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Empty = {
  /** Returns the JSON of the message. */
  toJson: (message: Empty): string =>
    jsonBigint.stringify(marshalEmptySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Empty =>
    unmarshalEmptySchema.parse(parseJson(json)),
};

/** Converts EnumValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EnumValue = {
  /** Returns the JSON of the message. */
  toJson: (message: EnumValue): string =>
    jsonBigint.stringify(marshalEnumValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EnumValue =>
    unmarshalEnumValueSchema.parse(parseJson(json)),
};

/** Converts GetQueryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetQueryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetQueryRequest): string =>
    jsonBigint.stringify(marshalGetQueryRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetQueryRequest =>
    unmarshalGetQueryRequestSchema.parse(parseJson(json)),
};

/** Converts ListQueriesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListQueriesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListQueriesRequest): string =>
    jsonBigint.stringify(marshalListQueriesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListQueriesRequest =>
    unmarshalListQueriesRequestSchema.parse(parseJson(json)),
};

/** Converts ListQueriesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListQueriesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListQueriesResponse): string =>
    jsonBigint.stringify(marshalListQueriesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListQueriesResponse =>
    unmarshalListQueriesResponseSchema.parse(parseJson(json)),
};

/** Converts ListQueryObjectsResponseQuery messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListQueryObjectsResponseQuery = {
  /** Returns the JSON of the message. */
  toJson: (message: ListQueryObjectsResponseQuery): string =>
    jsonBigint.stringify(
      marshalListQueryObjectsResponseQuerySchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListQueryObjectsResponseQuery =>
    unmarshalListQueryObjectsResponseQuerySchema.parse(parseJson(json)),
};

/** Converts ListVisualizationsForQueryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListVisualizationsForQueryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListVisualizationsForQueryRequest): string =>
    jsonBigint.stringify(
      marshalListVisualizationsForQueryRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListVisualizationsForQueryRequest =>
    unmarshalListVisualizationsForQueryRequestSchema.parse(parseJson(json)),
};

/** Converts ListVisualizationsForQueryResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListVisualizationsForQueryResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListVisualizationsForQueryResponse): string =>
    jsonBigint.stringify(
      marshalListVisualizationsForQueryResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListVisualizationsForQueryResponse =>
    unmarshalListVisualizationsForQueryResponseSchema.parse(parseJson(json)),
};

/** Converts MultiValuesOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MultiValuesOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: MultiValuesOptions): string =>
    jsonBigint.stringify(marshalMultiValuesOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MultiValuesOptions =>
    unmarshalMultiValuesOptionsSchema.parse(parseJson(json)),
};

/** Converts NumericValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NumericValue = {
  /** Returns the JSON of the message. */
  toJson: (message: NumericValue): string =>
    jsonBigint.stringify(marshalNumericValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NumericValue =>
    unmarshalNumericValueSchema.parse(parseJson(json)),
};

/** Converts Query messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Query = {
  /** Returns the JSON of the message. */
  toJson: (message: Query): string =>
    jsonBigint.stringify(marshalQuerySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Query =>
    unmarshalQuerySchema.parse(parseJson(json)),
};

/** Converts QueryBackedValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const QueryBackedValue = {
  /** Returns the JSON of the message. */
  toJson: (message: QueryBackedValue): string =>
    jsonBigint.stringify(marshalQueryBackedValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): QueryBackedValue =>
    unmarshalQueryBackedValueSchema.parse(parseJson(json)),
};

/** Converts QueryParameter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const QueryParameter = {
  /** Returns the JSON of the message. */
  toJson: (message: QueryParameter): string =>
    jsonBigint.stringify(marshalQueryParameterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): QueryParameter =>
    unmarshalQueryParameterSchema.parse(parseJson(json)),
};

/** Converts TextValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TextValue = {
  /** Returns the JSON of the message. */
  toJson: (message: TextValue): string =>
    jsonBigint.stringify(marshalTextValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TextValue =>
    unmarshalTextValueSchema.parse(parseJson(json)),
};

/** Converts TrashQueryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TrashQueryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: TrashQueryRequest): string =>
    jsonBigint.stringify(marshalTrashQueryRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TrashQueryRequest =>
    unmarshalTrashQueryRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateQueryRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateQueryRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateQueryRequest): string =>
    jsonBigint.stringify(marshalUpdateQueryRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateQueryRequest =>
    unmarshalUpdateQueryRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateQueryRequestQuery messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateQueryRequestQuery = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateQueryRequestQuery): string =>
    jsonBigint.stringify(marshalUpdateQueryRequestQuerySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateQueryRequestQuery =>
    unmarshalUpdateQueryRequestQuerySchema.parse(parseJson(json)),
};

/** Converts Visualization messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Visualization = {
  /** Returns the JSON of the message. */
  toJson: (message: Visualization): string =>
    jsonBigint.stringify(marshalVisualizationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Visualization =>
    unmarshalVisualizationSchema.parse(parseJson(json)),
};
