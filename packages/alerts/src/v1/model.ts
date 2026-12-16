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
export const AlertOperator = {
  GREATER_THAN: 'GREATER_THAN',
  GREATER_THAN_OR_EQUAL: 'GREATER_THAN_OR_EQUAL',
  LESS_THAN: 'LESS_THAN',
  LESS_THAN_OR_EQUAL: 'LESS_THAN_OR_EQUAL',
  EQUAL: 'EQUAL',
  NOT_EQUAL: 'NOT_EQUAL',
  IS_NULL: 'IS_NULL',
} as const;
export type AlertOperator =
  | (typeof AlertOperator)[keyof typeof AlertOperator]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AlertState = {
  UNKNOWN: 'UNKNOWN',
  OK: 'OK',
  TRIGGERED: 'TRIGGERED',
} as const;
export type AlertState =
  | (typeof AlertState)[keyof typeof AlertState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const LifecycleState = {
  ACTIVE: 'ACTIVE',
  TRASHED: 'TRASHED',
} as const;
export type LifecycleState =
  | (typeof LifecycleState)[keyof typeof LifecycleState]
  | (string & {});

/**
 * A legacy Databricks SQL alert. An alert runs a saved query, compares a column of the result against
 * a threshold, and notifies its subscribers when the condition is met. See
 * https://docs.databricks.com/aws/en/sql/user/alerts/legacy for details.
 */
export interface Alert {
  /** UUID identifying the alert. */
  id?: string | undefined;
  /** Display name of the alert, shown in list views and notifications. It must not be empty. */
  displayName?: string | undefined;
  /**
   * UUID of the saved query whose result the alert evaluates. The caller must have permission to
   * view the query.
   */
  queryId?: string | undefined;
  /**
   * Current state of the alert's trigger status: `TRIGGERED` if the condition was met on the last
   * evaluation, `OK` if it was not, and `UNKNOWN` if the alert has not yet been evaluated or ran into
   * an error during the last evaluation.
   */
  state?: AlertState | undefined;
  /**
   * Number of seconds the alert waits after a notification before it can notify again while its state
   * stays `TRIGGERED`. If 0 or not specified, the alert notifies once when its state changes to
   * `TRIGGERED` and does not notify again until its state has changed.
   */
  secondsToRetrigger?: number | undefined;
  /** Lifecycle state of the alert: `ACTIVE`, or `TRASHED` after it has been moved to the trash. */
  lifecycleState?: LifecycleState | undefined;
  /** Timestamp when the alert was last triggered, if the alert has been triggered before. */
  triggerTime?: Temporal.Instant | undefined;
  /**
   * Custom body of the alert notification. It can use the template variables and HTML described at
   * https://docs.databricks.com/aws/en/sql/user/alerts/legacy. If omitted, the default notification
   * body is used.
   */
  customBody?: string | undefined;
  /**
   * Custom subject of the alert notification, used as the email subject or the Slack message header.
   * It can use the template variables described at https://docs.databricks.com/aws/en/sql/user/alerts/legacy.
   * If omitted, the default subject is used.
   */
  customSubject?: string | undefined;
  /**
   * Condition that triggers the alert: a column of the query result, a comparison operator, and a
   * threshold value. The value in the first row of the column is evaluated; aggregations are not
   * supported through this API.
   */
  condition?: AlertCondition | undefined;
  /** The owner's username. This field is set to "Unavailable" if the user has been deleted. */
  ownerUserName?: string | undefined;
  /**
   * Workspace path of the folder containing the alert. Defaults to the creator's home folder when
   * omitted on create. It cannot be changed after creation.
   */
  parentPath?: string | undefined;
  /** The timestamp indicating when the alert was created. */
  createTime?: Temporal.Instant | undefined;
  /** The timestamp indicating when the alert was updated. */
  updateTime?: Temporal.Instant | undefined;
  /**
   * Whether to notify subscribers when the alert state changes from `TRIGGERED` back to `OK`.
   * Defaults to true.
   */
  notifyOnOk?: boolean | undefined;
}

export interface AlertCondition {
  /**
   * Comparison operator applied between the operand column value and the threshold. The alert is
   * triggered when the comparison is true. `IS_NULL` triggers when the column value is null; a
   * threshold must still be supplied but its value is ignored.
   */
  op?: AlertOperator | undefined;
  /**
   * Left-hand side of the comparison. Through this API it must be a `column` naming a column of the
   * query result; the value in the first row of that column is compared against the threshold.
   */
  operand?: AlertOperand | undefined;
  /**
   * Right-hand side of the comparison. Through this API it must be a fixed `value` whose type matches
   * the operand column.
   */
  threshold?: AlertOperand | undefined;
  /** State the alert takes when the query returns no rows. Defaults to `UNKNOWN` when not set. */
  emptyResultState?: AlertState | undefined;
}

export interface AlertOperand {
  /** Only one of the following fields may be set, depending on the type of operand/threshold. */
  operand?:
    | {
        $case: 'value';
        /** A fixed value. Used for the `threshold` of a condition. */
        value: AlertOperandValue;
      }
    | {
        $case: 'column';
        /** A column of the query result. Used for the `operand` of a condition. */
        column: AlertOperandColumn;
      }
    | undefined;
}

export interface AlertOperandColumn {
  /** Name of the column in the query result. */
  name?: string | undefined;
}

export interface AlertOperandValue {
  /** Only one of the following fields may be set, depending on the type of threshold value. */
  thresholdValue?:
    | {
        $case: 'stringValue';
        /** String threshold, for string or timestamp columns. */
        stringValue: string;
      }
    | {
        $case: 'doubleValue';
        /** Numeric threshold, for numeric columns. */
        doubleValue: number;
      }
    | {
        $case: 'boolValue';
        /** Boolean threshold, for boolean columns. */
        boolValue: boolean;
      }
    | undefined;
}

export interface CreateAlertRequest {
  /** The alert to create. A display name, a `query_id`, and a `condition` are required. */
  alert?: CreateAlertRequestAlert | undefined;
  /** If true, automatically resolve alert display name conflicts. Otherwise, fail the request if the alert's display name conflicts with an existing alert's display name. */
  autoResolveDisplayName?: boolean | undefined;
}

/**
 * A legacy Databricks SQL alert. An alert runs a saved query, compares a column of the result against
 * a threshold, and notifies its subscribers when the condition is met. See
 * https://docs.databricks.com/aws/en/sql/user/alerts/legacy for details.
 */
export interface CreateAlertRequestAlert {
  /** Display name of the alert, shown in list views and notifications. It must not be empty. */
  displayName?: string | undefined;
  /**
   * UUID of the saved query whose result the alert evaluates. The caller must have permission to
   * view the query.
   */
  queryId?: string | undefined;
  /**
   * Number of seconds the alert waits after a notification before it can notify again while its state
   * stays `TRIGGERED`. If 0 or not specified, the alert notifies once when its state changes to
   * `TRIGGERED` and does not notify again until its state has changed.
   */
  secondsToRetrigger?: number | undefined;
  /**
   * Custom body of the alert notification. It can use the template variables and HTML described at
   * https://docs.databricks.com/aws/en/sql/user/alerts/legacy. If omitted, the default notification
   * body is used.
   */
  customBody?: string | undefined;
  /**
   * Custom subject of the alert notification, used as the email subject or the Slack message header.
   * It can use the template variables described at https://docs.databricks.com/aws/en/sql/user/alerts/legacy.
   * If omitted, the default subject is used.
   */
  customSubject?: string | undefined;
  /**
   * Condition that triggers the alert: a column of the query result, a comparison operator, and a
   * threshold value. The value in the first row of the column is evaluated; aggregations are not
   * supported through this API.
   */
  condition?: AlertCondition | undefined;
  /**
   * Workspace path of the folder containing the alert. Defaults to the creator's home folder when
   * omitted on create. It cannot be changed after creation.
   */
  parentPath?: string | undefined;
  /**
   * Whether to notify subscribers when the alert state changes from `TRIGGERED` back to `OK`.
   * Defaults to true.
   */
  notifyOnOk?: boolean | undefined;
}

/**
 * Represents an empty message, similar to google.protobuf.Empty, which is not available in the firm
 * right now.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface Empty {}

export interface GetAlertRequest {
  /** UUID of the alert to fetch. */
  id?: string | undefined;
}

export interface ListAlertsRequest {
  /** Token from the `next_page_token` of a previous response. Omit it to fetch the first page. */
  pageToken?: string | undefined;
  /** Maximum number of alerts to return per page. */
  pageSize?: number | undefined;
}

export interface ListAlertsResponse {
  /** Alerts on this page. */
  results?: ListAlertsResponseAlert[] | undefined;
  /** Token to pass as `page_token` to fetch the next page. Omitted when there are no more pages. */
  nextPageToken?: string | undefined;
}

/**
 * A legacy Databricks SQL alert. An alert runs a saved query, compares a column of the result against
 * a threshold, and notifies its subscribers when the condition is met. See
 * https://docs.databricks.com/aws/en/sql/user/alerts/legacy for details.
 */
export interface ListAlertsResponseAlert {
  /** UUID identifying the alert. */
  id?: string | undefined;
  /** Display name of the alert, shown in list views and notifications. It must not be empty. */
  displayName?: string | undefined;
  /**
   * UUID of the saved query whose result the alert evaluates. The caller must have permission to
   * view the query.
   */
  queryId?: string | undefined;
  /**
   * Current state of the alert's trigger status: `TRIGGERED` if the condition was met on the last
   * evaluation, `OK` if it was not, and `UNKNOWN` if the alert has not yet been evaluated or ran into
   * an error during the last evaluation.
   */
  state?: AlertState | undefined;
  /**
   * Number of seconds the alert waits after a notification before it can notify again while its state
   * stays `TRIGGERED`. If 0 or not specified, the alert notifies once when its state changes to
   * `TRIGGERED` and does not notify again until its state has changed.
   */
  secondsToRetrigger?: number | undefined;
  /** Lifecycle state of the alert: `ACTIVE`, or `TRASHED` after it has been moved to the trash. */
  lifecycleState?: LifecycleState | undefined;
  /** Timestamp when the alert was last triggered, if the alert has been triggered before. */
  triggerTime?: Temporal.Instant | undefined;
  /**
   * Custom body of the alert notification. It can use the template variables and HTML described at
   * https://docs.databricks.com/aws/en/sql/user/alerts/legacy. If omitted, the default notification
   * body is used.
   */
  customBody?: string | undefined;
  /**
   * Custom subject of the alert notification, used as the email subject or the Slack message header.
   * It can use the template variables described at https://docs.databricks.com/aws/en/sql/user/alerts/legacy.
   * If omitted, the default subject is used.
   */
  customSubject?: string | undefined;
  /**
   * Condition that triggers the alert: a column of the query result, a comparison operator, and a
   * threshold value. The value in the first row of the column is evaluated; aggregations are not
   * supported through this API.
   */
  condition?: AlertCondition | undefined;
  /** The owner's username. This field is set to "Unavailable" if the user has been deleted. */
  ownerUserName?: string | undefined;
  /** The timestamp indicating when the alert was created. */
  createTime?: Temporal.Instant | undefined;
  /** The timestamp indicating when the alert was updated. */
  updateTime?: Temporal.Instant | undefined;
  /**
   * Whether to notify subscribers when the alert state changes from `TRIGGERED` back to `OK`.
   * Defaults to true.
   */
  notifyOnOk?: boolean | undefined;
}

export interface TrashAlertRequest {
  /** UUID of the alert to move to the trash. */
  id?: string | undefined;
}

export interface UpdateAlertRequest {
  /** Alert fields to update. Only the fields named in `update_mask` are changed. */
  alert?: UpdateAlertRequestAlert | undefined;
  /**
   * Comma-separated list of the alert fields to update, such as `display_name` or `condition`.
   * Fields not listed keep their current values.
   */
  updateMask?: FieldMask<UpdateAlertRequestAlert> | undefined;
  /** UUID of the alert to update. */
  id?: string | undefined;
  /** If true, automatically resolve alert display name conflicts. Otherwise, fail the request if the alert's display name conflicts with an existing alert's display name. */
  autoResolveDisplayName?: boolean | undefined;
}

/**
 * A legacy Databricks SQL alert. An alert runs a saved query, compares a column of the result against
 * a threshold, and notifies its subscribers when the condition is met. See
 * https://docs.databricks.com/aws/en/sql/user/alerts/legacy for details.
 */
export interface UpdateAlertRequestAlert {
  /** Display name of the alert, shown in list views and notifications. It must not be empty. */
  displayName?: string | undefined;
  /**
   * UUID of the saved query whose result the alert evaluates. The caller must have permission to
   * view the query.
   */
  queryId?: string | undefined;
  /**
   * Number of seconds the alert waits after a notification before it can notify again while its state
   * stays `TRIGGERED`. If 0 or not specified, the alert notifies once when its state changes to
   * `TRIGGERED` and does not notify again until its state has changed.
   */
  secondsToRetrigger?: number | undefined;
  /**
   * Custom body of the alert notification. It can use the template variables and HTML described at
   * https://docs.databricks.com/aws/en/sql/user/alerts/legacy. If omitted, the default notification
   * body is used.
   */
  customBody?: string | undefined;
  /**
   * Custom subject of the alert notification, used as the email subject or the Slack message header.
   * It can use the template variables described at https://docs.databricks.com/aws/en/sql/user/alerts/legacy.
   * If omitted, the default subject is used.
   */
  customSubject?: string | undefined;
  /**
   * Condition that triggers the alert: a column of the query result, a comparison operator, and a
   * threshold value. The value in the first row of the column is evaluated; aggregations are not
   * supported through this API.
   */
  condition?: AlertCondition | undefined;
  /** The owner's username. This field is set to "Unavailable" if the user has been deleted. */
  ownerUserName?: string | undefined;
  /**
   * Whether to notify subscribers when the alert state changes from `TRIGGERED` back to `OK`.
   * Defaults to true.
   */
  notifyOnOk?: boolean | undefined;
}

export const unmarshalAlertSchema: z.ZodType<Alert> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    query_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    seconds_to_retrigger: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    lifecycle_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    trigger_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    custom_body: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    custom_subject: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    condition: z
      .lazy(() => unmarshalAlertConditionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    owner_user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_path: z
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
    notify_on_ok: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    displayName: d.display_name,
    queryId: d.query_id,
    state: d.state,
    secondsToRetrigger: d.seconds_to_retrigger,
    lifecycleState: d.lifecycle_state,
    triggerTime: d.trigger_time,
    customBody: d.custom_body,
    customSubject: d.custom_subject,
    condition: d.condition,
    ownerUserName: d.owner_user_name,
    parentPath: d.parent_path,
    createTime: d.create_time,
    updateTime: d.update_time,
    notifyOnOk: d.notify_on_ok,
  }));

export const unmarshalAlertConditionSchema: z.ZodType<AlertCondition> = z
  .object({
    op: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    operand: z
      .lazy(() => unmarshalAlertOperandSchema)
      .nullish()
      .transform(v => v ?? undefined),
    threshold: z
      .lazy(() => unmarshalAlertOperandSchema)
      .nullish()
      .transform(v => v ?? undefined),
    empty_result_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    op: d.op,
    operand: d.operand,
    threshold: d.threshold,
    emptyResultState: d.empty_result_state,
  }));

export const unmarshalAlertOperandSchema: z.ZodType<AlertOperand> = z
  .object({
    value: z
      .lazy(() => unmarshalAlertOperandValueSchema)
      .nullish()
      .transform(v => v ?? undefined),
    column: z
      .lazy(() => unmarshalAlertOperandColumnSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(d => [d.value, d.column].filter(v => v !== undefined).length <= 1, {
    message: 'AlertOperand.Operand: multiple oneof members set',
  })
  .transform(d => ({
    operand:
      d.value !== undefined
        ? {$case: 'value' as const, value: d.value}
        : d.column !== undefined
          ? {$case: 'column' as const, column: d.column}
          : undefined,
  }));

export const unmarshalAlertOperandColumnSchema: z.ZodType<AlertOperandColumn> =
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

export const unmarshalAlertOperandValueSchema: z.ZodType<AlertOperandValue> = z
  .object({
    string_value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    double_value: z
      .union([z.number(), z.bigint()])
      .transform(v => Number(v))
      .nullish()
      .transform(v => v ?? undefined),
    bool_value: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.string_value, d.double_value, d.bool_value].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'AlertOperandValue.ThresholdValue: multiple oneof members set'}
  )
  .transform(d => ({
    thresholdValue:
      d.string_value !== undefined
        ? {$case: 'stringValue' as const, stringValue: d.string_value}
        : d.double_value !== undefined
          ? {$case: 'doubleValue' as const, doubleValue: d.double_value}
          : d.bool_value !== undefined
            ? {$case: 'boolValue' as const, boolValue: d.bool_value}
            : undefined,
  }));

export const unmarshalCreateAlertRequestSchema: z.ZodType<CreateAlertRequest> =
  z
    .object({
      alert: z
        .lazy(() => unmarshalCreateAlertRequestAlertSchema)
        .nullish()
        .transform(v => v ?? undefined),
      auto_resolve_display_name: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      alert: d.alert,
      autoResolveDisplayName: d.auto_resolve_display_name,
    }));

export const unmarshalCreateAlertRequestAlertSchema: z.ZodType<CreateAlertRequestAlert> =
  z
    .object({
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      seconds_to_retrigger: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      custom_body: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_subject: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      condition: z
        .lazy(() => unmarshalAlertConditionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      parent_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      notify_on_ok: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      displayName: d.display_name,
      queryId: d.query_id,
      secondsToRetrigger: d.seconds_to_retrigger,
      customBody: d.custom_body,
      customSubject: d.custom_subject,
      condition: d.condition,
      parentPath: d.parent_path,
      notifyOnOk: d.notify_on_ok,
    }));

export const unmarshalEmptySchema: z.ZodType<Empty> = z.object({});

export const unmarshalGetAlertRequestSchema: z.ZodType<GetAlertRequest> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
  }));

export const unmarshalListAlertsRequestSchema: z.ZodType<ListAlertsRequest> = z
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

export const unmarshalListAlertsResponseSchema: z.ZodType<ListAlertsResponse> =
  z
    .object({
      results: z
        .array(z.lazy(() => unmarshalListAlertsResponseAlertSchema))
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

export const unmarshalListAlertsResponseAlertSchema: z.ZodType<ListAlertsResponseAlert> =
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
      query_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      seconds_to_retrigger: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      lifecycle_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      trigger_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      custom_body: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_subject: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      condition: z
        .lazy(() => unmarshalAlertConditionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      owner_user_name: z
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
      notify_on_ok: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      displayName: d.display_name,
      queryId: d.query_id,
      state: d.state,
      secondsToRetrigger: d.seconds_to_retrigger,
      lifecycleState: d.lifecycle_state,
      triggerTime: d.trigger_time,
      customBody: d.custom_body,
      customSubject: d.custom_subject,
      condition: d.condition,
      ownerUserName: d.owner_user_name,
      createTime: d.create_time,
      updateTime: d.update_time,
      notifyOnOk: d.notify_on_ok,
    }));

export const unmarshalTrashAlertRequestSchema: z.ZodType<TrashAlertRequest> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
  }));

export const unmarshalUpdateAlertRequestSchema: z.ZodType<UpdateAlertRequest> =
  z
    .object({
      alert: z
        .lazy(() => unmarshalUpdateAlertRequestAlertSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<UpdateAlertRequestAlert>(
            s,
            updateAlertRequestAlertFieldMaskSchema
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
      alert: d.alert,
      updateMask: d.update_mask,
      id: d.id,
      autoResolveDisplayName: d.auto_resolve_display_name,
    }));

export const unmarshalUpdateAlertRequestAlertSchema: z.ZodType<UpdateAlertRequestAlert> =
  z
    .object({
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      query_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      seconds_to_retrigger: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      custom_body: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_subject: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      condition: z
        .lazy(() => unmarshalAlertConditionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      owner_user_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      notify_on_ok: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      displayName: d.display_name,
      queryId: d.query_id,
      secondsToRetrigger: d.seconds_to_retrigger,
      customBody: d.custom_body,
      customSubject: d.custom_subject,
      condition: d.condition,
      ownerUserName: d.owner_user_name,
      notifyOnOk: d.notify_on_ok,
    }));

export const marshalAlertSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    displayName: z.string().optional(),
    queryId: z.string().optional(),
    state: z.string().optional(),
    secondsToRetrigger: z.number().int().optional(),
    lifecycleState: z.string().optional(),
    triggerTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    customBody: z.string().optional(),
    customSubject: z.string().optional(),
    condition: z.lazy(() => marshalAlertConditionSchema).optional(),
    ownerUserName: z.string().optional(),
    parentPath: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    notifyOnOk: z.boolean().optional(),
  })
  .transform(d => ({
    id: d.id,
    display_name: d.displayName,
    query_id: d.queryId,
    state: d.state,
    seconds_to_retrigger: d.secondsToRetrigger,
    lifecycle_state: d.lifecycleState,
    trigger_time: d.triggerTime,
    custom_body: d.customBody,
    custom_subject: d.customSubject,
    condition: d.condition,
    owner_user_name: d.ownerUserName,
    parent_path: d.parentPath,
    create_time: d.createTime,
    update_time: d.updateTime,
    notify_on_ok: d.notifyOnOk,
  }));

export const marshalAlertConditionSchema: z.ZodType = z
  .object({
    op: z.string().optional(),
    operand: z.lazy(() => marshalAlertOperandSchema).optional(),
    threshold: z.lazy(() => marshalAlertOperandSchema).optional(),
    emptyResultState: z.string().optional(),
  })
  .transform(d => ({
    op: d.op,
    operand: d.operand,
    threshold: d.threshold,
    empty_result_state: d.emptyResultState,
  }));

export const marshalAlertOperandSchema: z.ZodType = z
  .object({
    operand: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('value'),
          value: z.lazy(() => marshalAlertOperandValueSchema),
        }),
        z.object({
          $case: z.literal('column'),
          column: z.lazy(() => marshalAlertOperandColumnSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.operand?.$case === 'value' && {value: d.operand.value}),
    ...(d.operand?.$case === 'column' && {column: d.operand.column}),
  }));

export const marshalAlertOperandColumnSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalAlertOperandValueSchema: z.ZodType = z
  .object({
    thresholdValue: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('stringValue'), stringValue: z.string()}),
        z.object({$case: z.literal('doubleValue'), doubleValue: z.number()}),
        z.object({$case: z.literal('boolValue'), boolValue: z.boolean()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.thresholdValue?.$case === 'stringValue' && {
      string_value: d.thresholdValue.stringValue,
    }),
    ...(d.thresholdValue?.$case === 'doubleValue' && {
      double_value: d.thresholdValue.doubleValue,
    }),
    ...(d.thresholdValue?.$case === 'boolValue' && {
      bool_value: d.thresholdValue.boolValue,
    }),
  }));

export const marshalCreateAlertRequestSchema: z.ZodType = z
  .object({
    alert: z.lazy(() => marshalCreateAlertRequestAlertSchema).optional(),
    autoResolveDisplayName: z.boolean().optional(),
  })
  .transform(d => ({
    alert: d.alert,
    auto_resolve_display_name: d.autoResolveDisplayName,
  }));

export const marshalCreateAlertRequestAlertSchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    queryId: z.string().optional(),
    secondsToRetrigger: z.number().int().optional(),
    customBody: z.string().optional(),
    customSubject: z.string().optional(),
    condition: z.lazy(() => marshalAlertConditionSchema).optional(),
    parentPath: z.string().optional(),
    notifyOnOk: z.boolean().optional(),
  })
  .transform(d => ({
    display_name: d.displayName,
    query_id: d.queryId,
    seconds_to_retrigger: d.secondsToRetrigger,
    custom_body: d.customBody,
    custom_subject: d.customSubject,
    condition: d.condition,
    parent_path: d.parentPath,
    notify_on_ok: d.notifyOnOk,
  }));

export const marshalEmptySchema: z.ZodType = z.object({});

export const marshalGetAlertRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalListAlertsRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListAlertsResponseSchema: z.ZodType = z
  .object({
    results: z
      .array(z.lazy(() => marshalListAlertsResponseAlertSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    results: d.results,
    next_page_token: d.nextPageToken,
  }));

export const marshalListAlertsResponseAlertSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    displayName: z.string().optional(),
    queryId: z.string().optional(),
    state: z.string().optional(),
    secondsToRetrigger: z.number().int().optional(),
    lifecycleState: z.string().optional(),
    triggerTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    customBody: z.string().optional(),
    customSubject: z.string().optional(),
    condition: z.lazy(() => marshalAlertConditionSchema).optional(),
    ownerUserName: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    notifyOnOk: z.boolean().optional(),
  })
  .transform(d => ({
    id: d.id,
    display_name: d.displayName,
    query_id: d.queryId,
    state: d.state,
    seconds_to_retrigger: d.secondsToRetrigger,
    lifecycle_state: d.lifecycleState,
    trigger_time: d.triggerTime,
    custom_body: d.customBody,
    custom_subject: d.customSubject,
    condition: d.condition,
    owner_user_name: d.ownerUserName,
    create_time: d.createTime,
    update_time: d.updateTime,
    notify_on_ok: d.notifyOnOk,
  }));

export const marshalTrashAlertRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalUpdateAlertRequestSchema: z.ZodType = z
  .object({
    alert: z.lazy(() => marshalUpdateAlertRequestAlertSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    id: z.string().optional(),
    autoResolveDisplayName: z.boolean().optional(),
  })
  .transform(d => ({
    alert: d.alert,
    update_mask: d.updateMask,
    id: d.id,
    auto_resolve_display_name: d.autoResolveDisplayName,
  }));

export const marshalUpdateAlertRequestAlertSchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    queryId: z.string().optional(),
    secondsToRetrigger: z.number().int().optional(),
    customBody: z.string().optional(),
    customSubject: z.string().optional(),
    condition: z.lazy(() => marshalAlertConditionSchema).optional(),
    ownerUserName: z.string().optional(),
    notifyOnOk: z.boolean().optional(),
  })
  .transform(d => ({
    display_name: d.displayName,
    query_id: d.queryId,
    seconds_to_retrigger: d.secondsToRetrigger,
    custom_body: d.customBody,
    custom_subject: d.customSubject,
    condition: d.condition,
    owner_user_name: d.ownerUserName,
    notify_on_ok: d.notifyOnOk,
  }));

const alertConditionFieldMaskSchema: FieldMaskSchema = {
  emptyResultState: {wire: 'empty_result_state'},
  op: {wire: 'op'},
  operand: {wire: 'operand', children: () => alertOperandFieldMaskSchema},
  threshold: {wire: 'threshold', children: () => alertOperandFieldMaskSchema},
};

const alertOperandFieldMaskSchema: FieldMaskSchema = {
  column: {wire: 'column', children: () => alertOperandColumnFieldMaskSchema},
  value: {wire: 'value', children: () => alertOperandValueFieldMaskSchema},
};

const alertOperandColumnFieldMaskSchema: FieldMaskSchema = {
  name: {wire: 'name'},
};

const alertOperandValueFieldMaskSchema: FieldMaskSchema = {
  boolValue: {wire: 'bool_value'},
  doubleValue: {wire: 'double_value'},
  stringValue: {wire: 'string_value'},
};

const updateAlertRequestAlertFieldMaskSchema: FieldMaskSchema = {
  condition: {wire: 'condition', children: () => alertConditionFieldMaskSchema},
  customBody: {wire: 'custom_body'},
  customSubject: {wire: 'custom_subject'},
  displayName: {wire: 'display_name'},
  notifyOnOk: {wire: 'notify_on_ok'},
  ownerUserName: {wire: 'owner_user_name'},
  queryId: {wire: 'query_id'},
  secondsToRetrigger: {wire: 'seconds_to_retrigger'},
};

export function updateAlertRequestAlertFieldMask(
  ...paths: string[]
): FieldMask<UpdateAlertRequestAlert> {
  return FieldMask.build<UpdateAlertRequestAlert>(
    paths,
    updateAlertRequestAlertFieldMaskSchema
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

/** Converts Alert messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Alert = {
  /** Returns the JSON of the message. */
  toJson: (message: Alert): string =>
    jsonBigint.stringify(marshalAlertSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Alert =>
    unmarshalAlertSchema.parse(parseJson(json)),
};

/** Converts AlertCondition messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertCondition = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertCondition): string =>
    jsonBigint.stringify(marshalAlertConditionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertCondition =>
    unmarshalAlertConditionSchema.parse(parseJson(json)),
};

/** Converts AlertOperand messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertOperand = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertOperand): string =>
    jsonBigint.stringify(marshalAlertOperandSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertOperand =>
    unmarshalAlertOperandSchema.parse(parseJson(json)),
};

/** Converts AlertOperandColumn messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertOperandColumn = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertOperandColumn): string =>
    jsonBigint.stringify(marshalAlertOperandColumnSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertOperandColumn =>
    unmarshalAlertOperandColumnSchema.parse(parseJson(json)),
};

/** Converts AlertOperandValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertOperandValue = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertOperandValue): string =>
    jsonBigint.stringify(marshalAlertOperandValueSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertOperandValue =>
    unmarshalAlertOperandValueSchema.parse(parseJson(json)),
};

/** Converts CreateAlertRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAlertRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAlertRequest): string =>
    jsonBigint.stringify(marshalCreateAlertRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAlertRequest =>
    unmarshalCreateAlertRequestSchema.parse(parseJson(json)),
};

/** Converts CreateAlertRequestAlert messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAlertRequestAlert = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAlertRequestAlert): string =>
    jsonBigint.stringify(marshalCreateAlertRequestAlertSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAlertRequestAlert =>
    unmarshalCreateAlertRequestAlertSchema.parse(parseJson(json)),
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

/** Converts GetAlertRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAlertRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAlertRequest): string =>
    jsonBigint.stringify(marshalGetAlertRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAlertRequest =>
    unmarshalGetAlertRequestSchema.parse(parseJson(json)),
};

/** Converts ListAlertsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAlertsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAlertsRequest): string =>
    jsonBigint.stringify(marshalListAlertsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAlertsRequest =>
    unmarshalListAlertsRequestSchema.parse(parseJson(json)),
};

/** Converts ListAlertsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAlertsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAlertsResponse): string =>
    jsonBigint.stringify(marshalListAlertsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAlertsResponse =>
    unmarshalListAlertsResponseSchema.parse(parseJson(json)),
};

/** Converts ListAlertsResponseAlert messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAlertsResponseAlert = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAlertsResponseAlert): string =>
    jsonBigint.stringify(marshalListAlertsResponseAlertSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAlertsResponseAlert =>
    unmarshalListAlertsResponseAlertSchema.parse(parseJson(json)),
};

/** Converts TrashAlertRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TrashAlertRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: TrashAlertRequest): string =>
    jsonBigint.stringify(marshalTrashAlertRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TrashAlertRequest =>
    unmarshalTrashAlertRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateAlertRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAlertRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAlertRequest): string =>
    jsonBigint.stringify(marshalUpdateAlertRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAlertRequest =>
    unmarshalUpdateAlertRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateAlertRequestAlert messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAlertRequestAlert = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAlertRequestAlert): string =>
    jsonBigint.stringify(marshalUpdateAlertRequestAlertSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAlertRequestAlert =>
    unmarshalUpdateAlertRequestAlertSchema.parse(parseJson(json)),
};
