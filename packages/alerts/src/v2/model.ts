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
export const Aggregation = {
  SUM: 'SUM',
  COUNT: 'COUNT',
  COUNT_DISTINCT: 'COUNT_DISTINCT',
  AVG: 'AVG',
  MEDIAN: 'MEDIAN',
  MIN: 'MIN',
  MAX: 'MAX',
  STDDEV: 'STDDEV',
} as const;
export type Aggregation =
  | (typeof Aggregation)[keyof typeof Aggregation]
  | (string & {});

/**
 * UNSPECIFIED - default unspecify value for proto enum, do not use it in the code
 * UNKNOWN - alert not yet evaluated
 * TRIGGERED - alert is triggered
 * OK - alert is not triggered
 * ERROR - alert evaluation failed
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AlertEvaluationState = {
  /** Deprecated. Please avoid using `UNKNOWN` as empty_result_state. */
  UNKNOWN: 'UNKNOWN',
  TRIGGERED: 'TRIGGERED',
  OK: 'OK',
  ERROR: 'ERROR',
} as const;
export type AlertEvaluationState =
  | (typeof AlertEvaluationState)[keyof typeof AlertEvaluationState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AlertLifecycleState = {
  ACTIVE: 'ACTIVE',
  DELETED: 'DELETED',
} as const;
export type AlertLifecycleState =
  | (typeof AlertLifecycleState)[keyof typeof AlertLifecycleState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ComparisonOperator = {
  LESS_THAN: 'LESS_THAN',
  GREATER_THAN: 'GREATER_THAN',
  EQUAL: 'EQUAL',
  NOT_EQUAL: 'NOT_EQUAL',
  GREATER_THAN_OR_EQUAL: 'GREATER_THAN_OR_EQUAL',
  LESS_THAN_OR_EQUAL: 'LESS_THAN_OR_EQUAL',
  IS_NULL: 'IS_NULL',
  IS_NOT_NULL: 'IS_NOT_NULL',
} as const;
export type ComparisonOperator =
  | (typeof ComparisonOperator)[keyof typeof ComparisonOperator]
  | (string & {});

/** Rendering format for the `custom_summary` and `custom_description` templates. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CustomTemplateFormat = {
  /** Templates are HTML with Mustache `{{VARIABLE_NAME}}` placeholders. */
  HTML: 'HTML',
  /**
   * Templates are Markdown with allowlisted `@VARIABLE_NAME` placeholders, converted to the
   * format each notification destination expects.
   */
  MARKDOWN: 'MARKDOWN',
} as const;
export type CustomTemplateFormat =
  | (typeof CustomTemplateFormat)[keyof typeof CustomTemplateFormat]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SchedulePauseStatus = {
  UNPAUSED: 'UNPAUSED',
  PAUSED: 'PAUSED',
} as const;
export type SchedulePauseStatus =
  | (typeof SchedulePauseStatus)[keyof typeof SchedulePauseStatus]
  | (string & {});

/**
 * A SQL alert. An alert runs a query on a schedule, evaluates the result against a condition,
 * and notifies users or notification destinations when the condition is met.
 */
export interface Alert {
  /** The canonical identifier of the alert to retrieve information about. */
  id?: string | undefined;
  /** The display name of the alert. */
  displayName?: string | undefined;
  /** The owner's username. This field is set to "Unavailable" if the user has been deleted. */
  ownerUserName?: string | undefined;
  /** The timestamp indicating when the alert was created. */
  createTime?: Temporal.Instant | undefined;
  /** The timestamp indicating when the alert was updated. */
  updateTime?: Temporal.Instant | undefined;
  /** The workspace path of the folder containing the alert. Can only be set on create, and cannot be updated. */
  parentPath?: string | undefined;
  /** Text of the query to be run. */
  queryText?: string | undefined;
  /** ID of the SQL warehouse attached to the alert. */
  warehouseId?: string | undefined;
  /**
   * Deprecated: Use `run_as` field instead. This field will be removed in a future release.
   * The run as username or application ID of service principal.
   * On Create and Update, this field can be set to application ID of an active service principal. Setting this field requires the servicePrincipal/user role.
   */
  runAsUserName?: string | undefined;
  /** Condition evaluated against the query result, and who is notified when it is met. */
  evaluation?: AlertEvaluation | undefined;
  /** Schedule on which the alert runs its query and evaluates the condition. */
  schedule?: CronSchedule | undefined;
  /** Indicates whether the alert is active (`ACTIVE`) or has been moved to the trash (`DELETED`). */
  lifecycleState?: AlertLifecycleState | undefined;
  /** Custom summary for the alert, used as the notification subject. Interpreted according to `custom_template_format`. */
  customSummary?: string | undefined;
  /**
   * Custom description for the alert, used as the notification body. Interpreted according to `custom_template_format`.
   * The available template variables are listed at https://docs.databricks.com/aws/en/sql/user/alerts/create#notification-templates.
   */
  customDescription?: string | undefined;
  /**
   * Specifies the identity that will be used to run the alert.
   * This field allows you to configure alerts to run as a specific user or service principal.
   * - For user identity: Set `user_name` to the email of an active workspace user. Users can only set this to their own email.
   * - For service principal: Set `service_principal_name` to the application ID. Requires the `servicePrincipal/user` role.
   * If not specified, the alert will run as the request user.
   */
  runAs?: AlertRunAs | undefined;
  /**
   * The actual identity that will be used to execute the alert.
   * This is an output-only field that shows the resolved run-as identity after applying
   * permissions and defaults.
   */
  effectiveRunAs?: AlertRunAs | undefined;
  /**
   * A list of parameters to pass into the alert SQL query statement containing parameter markers. Static values only.
   *
   * Reference a parameter in the query text as `:name`. Each parameter must have a unique, non-empty name.
   * Each parameter consists of a name, a value, and optionally a type. To represent a NULL
   * value, the `value` field may be omitted or set to `null` explicitly. If the `type` field
   * is omitted, the value is interpreted as a string.
   *
   * If the type is given, parameters will be checked for type correctness according
   * to the given type. A value is correct if the provided string can be converted to
   * the requested type using the `cast` function. The exact semantics are described in
   * the section [`cast` function](https://docs.databricks.com/sql/language-manual/functions/cast.html) of the SQL language reference.
   */
  parameters?: AlertStatementParameter[] | undefined;
  /**
   * The format used to interpret the `custom_summary` and `custom_description` templates.
   *
   * `HTML` treats both templates as HTML with Mustache `{{VARIABLE_NAME}}` placeholders.
   * `MARKDOWN` treats them as Markdown with allowlisted `@VARIABLE_NAME` placeholders and converts
   * them to the format each notification destination expects, so a single template renders
   * correctly in email, Slack, and Microsoft Teams.
   *
   * When unset, the API applies no default. Responses omit the field unless a format is stored,
   * and a template with no format is rendered as HTML.
   */
  customTemplateFormat?: CustomTemplateFormat | undefined;
}

export interface AlertEvaluation {
  /** Source column from result to use to evaluate alert */
  source?: AlertOperandColumn | undefined;
  /** Operator used for comparison in alert evaluation. The alert is triggered when the comparison of the source value with the threshold is true. `IS_NULL` and `IS_NOT_NULL` take no threshold. */
  comparisonOperator?: ComparisonOperator | undefined;
  /** Threshold to compare the source column against, either another column or a fixed value. Not needed when `comparison_operator` is `IS_NULL` or `IS_NOT_NULL`. */
  threshold?: AlertOperand | undefined;
  /** User or Notification Destination to notify when alert is triggered. */
  notification?: AlertNotification | undefined;
  /** Latest state of alert evaluation: `TRIGGERED` when the condition was met, `OK` when it was not, and `ERROR` when the evaluation failed. */
  state?: AlertEvaluationState | undefined;
  /** Timestamp of the last evaluation. */
  lastEvaluatedAt?: Temporal.Instant | undefined;
  /** Alert state if result is empty. If not set, an empty result sets the state to `ERROR`. Please avoid setting this field to be `UNKNOWN` because `UNKNOWN` state is planned to be deprecated. */
  emptyResultState?: AlertEvaluationState | undefined;
}

export interface AlertNotification {
  /** Users and notification destinations that receive notifications. */
  subscriptions?: AlertSubscription[] | undefined;
  /**
   * Number of seconds an alert waits after being triggered before it is allowed to send another notification.
   * If set to 0 or omitted, the alert will not send any further notifications after the first trigger
   * Setting this value to 1 allows the alert to send a notification on every evaluation where the condition is met, effectively making it always retrigger for notification purposes.
   */
  retriggerSeconds?: number | undefined;
  /** Whether to notify alert subscribers when alert returns back to normal. */
  notifyOnOk?: boolean | undefined;
}

export interface AlertOperand {
  /** Only one of the following fields may be set, depending on the type of operand/threshold. */
  operand?:
    | {
        $case: 'column';
        /** Compare the source against another column of the query result. */
        column: AlertOperandColumn;
      }
    | {
        $case: 'value';
        /** Compare the source against a fixed value. */
        value: AlertOperandValue;
      }
    | undefined;
}

export interface AlertOperandColumn {
  /** Name of the column in the query result. */
  name?: string | undefined;
  /** Label for the column in notifications. Defaults to `name`. */
  display?: string | undefined;
  /**
   * Aggregation applied to the column across all rows of the query result: `SUM`, `COUNT`, `COUNT_DISTINCT`, `AVG`, `MEDIAN`, `MIN`, `MAX` or `STDDEV`.
   * If not set, the value in the first row is used, which is equivalent to using `First row` in the UI.
   */
  aggregation?: Aggregation | undefined;
}

export interface AlertOperandValue {
  /** Only one of the following fields may be set, depending on the type of threshold value. */
  value?:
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

export interface AlertRunAs {
  identity?:
    | {
        $case: 'userName';
        /** The email of an active workspace user. Can only set this field to their own email. */
        userName: string;
      }
    | {
        $case: 'servicePrincipalName';
        /** Application ID of an active service principal. Setting this field requires the `servicePrincipal/user` role. */
        servicePrincipalName: string;
      }
    | undefined;
}

/**
 * A named parameter bound to the alert query. Only flat, named scalar parameters are
 * supported; complex types such as ARRAY, MAP, and STRUCT are not.
 */
export interface AlertStatementParameter {
  /**
   * The name of the parameter. Reference it in the query text as `:name`. Required, must be
   * non-empty, and must be unique across the alert's parameters.
   */
  name?: string | undefined;
  /** The value bound to the parameter, represented as a string. If omitted, the value is interpreted as NULL. */
  value?: string | undefined;
  /**
   * The SQL data type of the parameter, for example `STRING`, `INT`, or `DECIMAL(10, 2)`. If no type is given
   * the type is assumed to be `STRING`. Complex types such as `ARRAY`, `MAP`, and `STRUCT` are not supported.
   */
  type?: string | undefined;
}

export interface AlertSubscription {
  subscriptionType?:
    | {
        $case: 'userEmail';
        /** Email address of the workspace user to notify. */
        userEmail: string;
      }
    | {
        $case: 'destinationId';
        /** ID of the notification destination to notify, as returned by the Notification Destinations API. */
        destinationId: string;
      }
    | undefined;
}

export interface CreateAlertRequest {
  alert?: Alert | undefined;
}

export interface CronSchedule {
  /**
   * A cron expression using quartz syntax that specifies the schedule for this alert.
   * Should use the quartz format described here: http://www.quartz-scheduler.org/documentation/quartz-2.1.7/tutorials/tutorial-lesson-06.html
   */
  quartzCronSchedule?: string | undefined;
  /**
   * A Java timezone id. The schedule will be resolved using this timezone.
   * This will be combined with the quartz_cron_schedule to determine the schedule.
   * See https://docs.databricks.com/sql/language-manual/sql-ref-syntax-aux-conf-mgmt-set-timezone.html for details.
   */
  timezoneId?: string | undefined;
  /** Indicates whether this schedule is paused. While paused, the alert is not evaluated. */
  pauseStatus?: SchedulePauseStatus | undefined;
}

/**
 * Represents an empty message, similar to google.protobuf.Empty, which is not available in the firm
 * right now.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface Empty {}

export interface GetAlertRequest {
  /** ID of the alert to retrieve, as returned in the alert's `id` field. */
  id?: string | undefined;
}

export interface ListAlertsRequest {
  /** Page token returned as `next_page_token` by a previous call. Omit it to retrieve the first page. */
  pageToken?: string | undefined;
  /** Maximum number of alerts to return per page. Values above 100 are coerced to 100. */
  pageSize?: number | undefined;
}

export interface ListAlertsResponse {
  alerts?: Alert[] | undefined;
  nextPageToken?: string | undefined;
}

export interface TrashAlertRequest {
  /** ID of the alert to move to the trash. */
  id?: string | undefined;
  /** Whether to permanently delete the alert. If not set, the alert will only be soft deleted. */
  purge?: boolean | undefined;
}

export interface UpdateAlertRequest {
  alert?: Alert | undefined;
  /**
   * Comma-separated list of the alert fields to update, for example `display_name,query_text` or `schedule.pause_status`.
   * Only the listed fields are changed; all other fields keep their current values. `parent_path` cannot be updated.
   */
  updateMask?: FieldMask<Alert> | undefined;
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
    parent_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    query_text: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_as_user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    evaluation: z
      .lazy(() => unmarshalAlertEvaluationSchema)
      .nullish()
      .transform(v => v ?? undefined),
    schedule: z
      .lazy(() => unmarshalCronScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    lifecycle_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    custom_summary: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    custom_description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_as: z
      .lazy(() => unmarshalAlertRunAsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    effective_run_as: z
      .lazy(() => unmarshalAlertRunAsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    parameters: z
      .array(z.lazy(() => unmarshalAlertStatementParameterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    custom_template_format: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    displayName: d.display_name,
    ownerUserName: d.owner_user_name,
    createTime: d.create_time,
    updateTime: d.update_time,
    parentPath: d.parent_path,
    queryText: d.query_text,
    warehouseId: d.warehouse_id,
    runAsUserName: d.run_as_user_name,
    evaluation: d.evaluation,
    schedule: d.schedule,
    lifecycleState: d.lifecycle_state,
    customSummary: d.custom_summary,
    customDescription: d.custom_description,
    runAs: d.run_as,
    effectiveRunAs: d.effective_run_as,
    parameters: d.parameters,
    customTemplateFormat: d.custom_template_format,
  }));

export const unmarshalAlertEvaluationSchema: z.ZodType<AlertEvaluation> = z
  .object({
    source: z
      .lazy(() => unmarshalAlertOperandColumnSchema)
      .nullish()
      .transform(v => v ?? undefined),
    comparison_operator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    threshold: z
      .lazy(() => unmarshalAlertOperandSchema)
      .nullish()
      .transform(v => v ?? undefined),
    notification: z
      .lazy(() => unmarshalAlertNotificationSchema)
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    last_evaluated_at: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    empty_result_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    source: d.source,
    comparisonOperator: d.comparison_operator,
    threshold: d.threshold,
    notification: d.notification,
    state: d.state,
    lastEvaluatedAt: d.last_evaluated_at,
    emptyResultState: d.empty_result_state,
  }));

export const unmarshalAlertNotificationSchema: z.ZodType<AlertNotification> = z
  .object({
    subscriptions: z
      .array(z.lazy(() => unmarshalAlertSubscriptionSchema))
      .nullish()
      .transform(v => v ?? undefined),
    retrigger_seconds: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    notify_on_ok: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    subscriptions: d.subscriptions,
    retriggerSeconds: d.retrigger_seconds,
    notifyOnOk: d.notify_on_ok,
  }));

export const unmarshalAlertOperandSchema: z.ZodType<AlertOperand> = z
  .object({
    column: z
      .lazy(() => unmarshalAlertOperandColumnSchema)
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .lazy(() => unmarshalAlertOperandValueSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(d => [d.column, d.value].filter(v => v !== undefined).length <= 1, {
    message: 'AlertOperand.Operand: multiple oneof members set',
  })
  .transform(d => ({
    operand:
      d.column !== undefined
        ? {$case: 'column' as const, column: d.column}
        : d.value !== undefined
          ? {$case: 'value' as const, value: d.value}
          : undefined,
  }));

export const unmarshalAlertOperandColumnSchema: z.ZodType<AlertOperandColumn> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      display: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aggregation: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      display: d.display,
      aggregation: d.aggregation,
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
    {message: 'AlertOperandValue.Value: multiple oneof members set'}
  )
  .transform(d => ({
    value:
      d.string_value !== undefined
        ? {$case: 'stringValue' as const, stringValue: d.string_value}
        : d.double_value !== undefined
          ? {$case: 'doubleValue' as const, doubleValue: d.double_value}
          : d.bool_value !== undefined
            ? {$case: 'boolValue' as const, boolValue: d.bool_value}
            : undefined,
  }));

export const unmarshalAlertRunAsSchema: z.ZodType<AlertRunAs> = z
  .object({
    user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    service_principal_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.user_name, d.service_principal_name].filter(v => v !== undefined)
        .length <= 1,
    {message: 'AlertRunAs.Identity: multiple oneof members set'}
  )
  .transform(d => ({
    identity:
      d.user_name !== undefined
        ? {$case: 'userName' as const, userName: d.user_name}
        : d.service_principal_name !== undefined
          ? {
              $case: 'servicePrincipalName' as const,
              servicePrincipalName: d.service_principal_name,
            }
          : undefined,
  }));

export const unmarshalAlertStatementParameterSchema: z.ZodType<AlertStatementParameter> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      value: d.value,
      type: d.type,
    }));

export const unmarshalAlertSubscriptionSchema: z.ZodType<AlertSubscription> = z
  .object({
    user_email: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    destination_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.user_email, d.destination_id].filter(v => v !== undefined).length <= 1,
    {message: 'AlertSubscription.SubscriptionType: multiple oneof members set'}
  )
  .transform(d => ({
    subscriptionType:
      d.user_email !== undefined
        ? {$case: 'userEmail' as const, userEmail: d.user_email}
        : d.destination_id !== undefined
          ? {$case: 'destinationId' as const, destinationId: d.destination_id}
          : undefined,
  }));

export const unmarshalCreateAlertRequestSchema: z.ZodType<CreateAlertRequest> =
  z
    .object({
      alert: z
        .lazy(() => unmarshalAlertSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      alert: d.alert,
    }));

export const unmarshalCronScheduleSchema: z.ZodType<CronSchedule> = z
  .object({
    quartz_cron_schedule: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timezone_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pause_status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    quartzCronSchedule: d.quartz_cron_schedule,
    timezoneId: d.timezone_id,
    pauseStatus: d.pause_status,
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
      alerts: z
        .array(z.lazy(() => unmarshalAlertSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      alerts: d.alerts,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalTrashAlertRequestSchema: z.ZodType<TrashAlertRequest> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    purge: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    purge: d.purge,
  }));

export const unmarshalUpdateAlertRequestSchema: z.ZodType<UpdateAlertRequest> =
  z
    .object({
      alert: z
        .lazy(() => unmarshalAlertSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Alert>(s, alertFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      alert: d.alert,
      updateMask: d.update_mask,
    }));

export const marshalAlertSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    displayName: z.string().optional(),
    ownerUserName: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    parentPath: z.string().optional(),
    queryText: z.string().optional(),
    warehouseId: z.string().optional(),
    runAsUserName: z.string().optional(),
    evaluation: z.lazy(() => marshalAlertEvaluationSchema).optional(),
    schedule: z.lazy(() => marshalCronScheduleSchema).optional(),
    lifecycleState: z.string().optional(),
    customSummary: z.string().optional(),
    customDescription: z.string().optional(),
    runAs: z.lazy(() => marshalAlertRunAsSchema).optional(),
    effectiveRunAs: z.lazy(() => marshalAlertRunAsSchema).optional(),
    parameters: z
      .array(z.lazy(() => marshalAlertStatementParameterSchema))
      .optional(),
    customTemplateFormat: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    display_name: d.displayName,
    owner_user_name: d.ownerUserName,
    create_time: d.createTime,
    update_time: d.updateTime,
    parent_path: d.parentPath,
    query_text: d.queryText,
    warehouse_id: d.warehouseId,
    run_as_user_name: d.runAsUserName,
    evaluation: d.evaluation,
    schedule: d.schedule,
    lifecycle_state: d.lifecycleState,
    custom_summary: d.customSummary,
    custom_description: d.customDescription,
    run_as: d.runAs,
    effective_run_as: d.effectiveRunAs,
    parameters: d.parameters,
    custom_template_format: d.customTemplateFormat,
  }));

export const marshalAlertEvaluationSchema: z.ZodType = z
  .object({
    source: z.lazy(() => marshalAlertOperandColumnSchema).optional(),
    comparisonOperator: z.string().optional(),
    threshold: z.lazy(() => marshalAlertOperandSchema).optional(),
    notification: z.lazy(() => marshalAlertNotificationSchema).optional(),
    state: z.string().optional(),
    lastEvaluatedAt: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    emptyResultState: z.string().optional(),
  })
  .transform(d => ({
    source: d.source,
    comparison_operator: d.comparisonOperator,
    threshold: d.threshold,
    notification: d.notification,
    state: d.state,
    last_evaluated_at: d.lastEvaluatedAt,
    empty_result_state: d.emptyResultState,
  }));

export const marshalAlertNotificationSchema: z.ZodType = z
  .object({
    subscriptions: z
      .array(z.lazy(() => marshalAlertSubscriptionSchema))
      .optional(),
    retriggerSeconds: z.number().int().optional(),
    notifyOnOk: z.boolean().optional(),
  })
  .transform(d => ({
    subscriptions: d.subscriptions,
    retrigger_seconds: d.retriggerSeconds,
    notify_on_ok: d.notifyOnOk,
  }));

export const marshalAlertOperandSchema: z.ZodType = z
  .object({
    operand: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('column'),
          column: z.lazy(() => marshalAlertOperandColumnSchema),
        }),
        z.object({
          $case: z.literal('value'),
          value: z.lazy(() => marshalAlertOperandValueSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.operand?.$case === 'column' && {column: d.operand.column}),
    ...(d.operand?.$case === 'value' && {value: d.operand.value}),
  }));

export const marshalAlertOperandColumnSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    display: z.string().optional(),
    aggregation: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    display: d.display,
    aggregation: d.aggregation,
  }));

export const marshalAlertOperandValueSchema: z.ZodType = z
  .object({
    value: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('stringValue'), stringValue: z.string()}),
        z.object({$case: z.literal('doubleValue'), doubleValue: z.number()}),
        z.object({$case: z.literal('boolValue'), boolValue: z.boolean()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.value?.$case === 'stringValue' && {
      string_value: d.value.stringValue,
    }),
    ...(d.value?.$case === 'doubleValue' && {
      double_value: d.value.doubleValue,
    }),
    ...(d.value?.$case === 'boolValue' && {bool_value: d.value.boolValue}),
  }));

export const marshalAlertRunAsSchema: z.ZodType = z
  .object({
    identity: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('userName'), userName: z.string()}),
        z.object({
          $case: z.literal('servicePrincipalName'),
          servicePrincipalName: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.identity?.$case === 'userName' && {user_name: d.identity.userName}),
    ...(d.identity?.$case === 'servicePrincipalName' && {
      service_principal_name: d.identity.servicePrincipalName,
    }),
  }));

export const marshalAlertStatementParameterSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    value: z.string().optional(),
    type: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    value: d.value,
    type: d.type,
  }));

export const marshalAlertSubscriptionSchema: z.ZodType = z
  .object({
    subscriptionType: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('userEmail'), userEmail: z.string()}),
        z.object({
          $case: z.literal('destinationId'),
          destinationId: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.subscriptionType?.$case === 'userEmail' && {
      user_email: d.subscriptionType.userEmail,
    }),
    ...(d.subscriptionType?.$case === 'destinationId' && {
      destination_id: d.subscriptionType.destinationId,
    }),
  }));

export const marshalCreateAlertRequestSchema: z.ZodType = z
  .object({
    alert: z.lazy(() => marshalAlertSchema).optional(),
  })
  .transform(d => ({
    alert: d.alert,
  }));

export const marshalCronScheduleSchema: z.ZodType = z
  .object({
    quartzCronSchedule: z.string().optional(),
    timezoneId: z.string().optional(),
    pauseStatus: z.string().optional(),
  })
  .transform(d => ({
    quartz_cron_schedule: d.quartzCronSchedule,
    timezone_id: d.timezoneId,
    pause_status: d.pauseStatus,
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
    alerts: z.array(z.lazy(() => marshalAlertSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    alerts: d.alerts,
    next_page_token: d.nextPageToken,
  }));

export const marshalTrashAlertRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    purge: z.boolean().optional(),
  })
  .transform(d => ({
    id: d.id,
    purge: d.purge,
  }));

export const marshalUpdateAlertRequestSchema: z.ZodType = z
  .object({
    alert: z.lazy(() => marshalAlertSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    alert: d.alert,
    update_mask: d.updateMask,
  }));

const alertFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  customDescription: {wire: 'custom_description'},
  customSummary: {wire: 'custom_summary'},
  customTemplateFormat: {wire: 'custom_template_format'},
  displayName: {wire: 'display_name'},
  effectiveRunAs: {
    wire: 'effective_run_as',
    children: () => alertRunAsFieldMaskSchema,
  },
  evaluation: {
    wire: 'evaluation',
    children: () => alertEvaluationFieldMaskSchema,
  },
  id: {wire: 'id'},
  lifecycleState: {wire: 'lifecycle_state'},
  ownerUserName: {wire: 'owner_user_name'},
  parameters: {wire: 'parameters'},
  parentPath: {wire: 'parent_path'},
  queryText: {wire: 'query_text'},
  runAs: {wire: 'run_as', children: () => alertRunAsFieldMaskSchema},
  runAsUserName: {wire: 'run_as_user_name'},
  schedule: {wire: 'schedule', children: () => cronScheduleFieldMaskSchema},
  updateTime: {wire: 'update_time'},
  warehouseId: {wire: 'warehouse_id'},
};

export function alertFieldMask(...paths: string[]): FieldMask<Alert> {
  return FieldMask.build<Alert>(paths, alertFieldMaskSchema);
}

const alertEvaluationFieldMaskSchema: FieldMaskSchema = {
  comparisonOperator: {wire: 'comparison_operator'},
  emptyResultState: {wire: 'empty_result_state'},
  lastEvaluatedAt: {wire: 'last_evaluated_at'},
  notification: {
    wire: 'notification',
    children: () => alertNotificationFieldMaskSchema,
  },
  source: {wire: 'source', children: () => alertOperandColumnFieldMaskSchema},
  state: {wire: 'state'},
  threshold: {wire: 'threshold', children: () => alertOperandFieldMaskSchema},
};

const alertNotificationFieldMaskSchema: FieldMaskSchema = {
  notifyOnOk: {wire: 'notify_on_ok'},
  retriggerSeconds: {wire: 'retrigger_seconds'},
  subscriptions: {wire: 'subscriptions'},
};

const alertOperandFieldMaskSchema: FieldMaskSchema = {
  column: {wire: 'column', children: () => alertOperandColumnFieldMaskSchema},
  value: {wire: 'value', children: () => alertOperandValueFieldMaskSchema},
};

const alertOperandColumnFieldMaskSchema: FieldMaskSchema = {
  aggregation: {wire: 'aggregation'},
  display: {wire: 'display'},
  name: {wire: 'name'},
};

const alertOperandValueFieldMaskSchema: FieldMaskSchema = {
  boolValue: {wire: 'bool_value'},
  doubleValue: {wire: 'double_value'},
  stringValue: {wire: 'string_value'},
};

const alertRunAsFieldMaskSchema: FieldMaskSchema = {
  servicePrincipalName: {wire: 'service_principal_name'},
  userName: {wire: 'user_name'},
};

const cronScheduleFieldMaskSchema: FieldMaskSchema = {
  pauseStatus: {wire: 'pause_status'},
  quartzCronSchedule: {wire: 'quartz_cron_schedule'},
  timezoneId: {wire: 'timezone_id'},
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

/** Converts AlertEvaluation messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertEvaluation = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertEvaluation): string =>
    jsonBigint.stringify(marshalAlertEvaluationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertEvaluation =>
    unmarshalAlertEvaluationSchema.parse(parseJson(json)),
};

/** Converts AlertNotification messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertNotification = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertNotification): string =>
    jsonBigint.stringify(marshalAlertNotificationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertNotification =>
    unmarshalAlertNotificationSchema.parse(parseJson(json)),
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

/** Converts AlertRunAs messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertRunAs = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertRunAs): string =>
    jsonBigint.stringify(marshalAlertRunAsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertRunAs =>
    unmarshalAlertRunAsSchema.parse(parseJson(json)),
};

/** Converts AlertStatementParameter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertStatementParameter = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertStatementParameter): string =>
    jsonBigint.stringify(marshalAlertStatementParameterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertStatementParameter =>
    unmarshalAlertStatementParameterSchema.parse(parseJson(json)),
};

/** Converts AlertSubscription messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertSubscription = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertSubscription): string =>
    jsonBigint.stringify(marshalAlertSubscriptionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertSubscription =>
    unmarshalAlertSubscriptionSchema.parse(parseJson(json)),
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

/** Converts CronSchedule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CronSchedule = {
  /** Returns the JSON of the message. */
  toJson: (message: CronSchedule): string =>
    jsonBigint.stringify(marshalCronScheduleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CronSchedule =>
    unmarshalCronScheduleSchema.parse(parseJson(json)),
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
