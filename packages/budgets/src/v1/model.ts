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

/** Type of action that a budget alert executes when its threshold is crossed. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ActionConfigurationType = {
  EMAIL_NOTIFICATION: 'EMAIL_NOTIFICATION',
  /**
   * Blocks further usage when the alert threshold is reached. Supported only on
   * AI Gateway budgets. No `target` is required for this action type.
   */
  BLOCK_USAGE: 'BLOCK_USAGE',
} as const;
export type ActionConfigurationType =
  | (typeof ActionConfigurationType)[keyof typeof ActionConfigurationType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AlertConfigurationQuantityType = {
  /**
   * US dollars. Despite its name, this value is used for budgets of any pricing basis: the
   * budget's `pricing_basis` determines whether spend is calculated at list or contract prices.
   */
  LIST_PRICE_DOLLARS_USD: 'LIST_PRICE_DOLLARS_USD',
} as const;
export type AlertConfigurationQuantityType =
  | (typeof AlertConfigurationQuantityType)[keyof typeof AlertConfigurationQuantityType]
  | (string & {});

/** Evaluation scope for an alert configuration. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AlertConfigurationScopeType = {
  /** Alert evaluates aggregate spend across all users. */
  ALERT_CONFIGURATION_SCOPE_TYPE_SHARED:
    'ALERT_CONFIGURATION_SCOPE_TYPE_SHARED',
  /** Alert evaluates spend per individual user identity. */
  ALERT_CONFIGURATION_SCOPE_TYPE_PER_USER:
    'ALERT_CONFIGURATION_SCOPE_TYPE_PER_USER',
} as const;
export type AlertConfigurationScopeType =
  | (typeof AlertConfigurationScopeType)[keyof typeof AlertConfigurationScopeType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AlertConfigurationTimePeriod = {
  MONTH: 'MONTH',
  /**
   * UTC calendar day. Only supported on per-user alerts (`scope_type` set to
   * `ALERT_CONFIGURATION_SCOPE_TYPE_PER_USER`) of Unity Gateway budgets.
   */
  DAY: 'DAY',
} as const;
export type AlertConfigurationTimePeriod =
  | (typeof AlertConfigurationTimePeriod)[keyof typeof AlertConfigurationTimePeriod]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AlertConfigurationTriggerType = {
  CUMULATIVE_SPENDING_EXCEEDED: 'CUMULATIVE_SPENDING_EXCEEDED',
} as const;
export type AlertConfigurationTriggerType =
  | (typeof AlertConfigurationTriggerType)[keyof typeof AlertConfigurationTriggerType]
  | (string & {});

/**
 * Resource scope for a budget configuration. Determines whether the budget tracks all
 * resources or a specific resource.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const BudgetResourceType = {
  /** The budget applies to spending across all resources. */
  BUDGET_RESOURCE_TYPE_ALL_RESOURCES: 'BUDGET_RESOURCE_TYPE_ALL_RESOURCES',
  /** The budget applies only to Unity AI Gateway spending. */
  BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY:
    'BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY',
} as const;
export type BudgetResourceType =
  | (typeof BudgetResourceType)[keyof typeof BudgetResourceType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const BudgetConfigurationFilter_Operator = {
  IN: 'IN',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type BudgetConfigurationFilter_Operator =
  | (typeof BudgetConfigurationFilter_Operator)[keyof typeof BudgetConfigurationFilter_Operator]
  | (string & {});

export interface ActionConfiguration {
  /** Databricks action configuration ID. */
  actionConfigurationId?: string | undefined;
  /**
   * The action to take when the alert enters a triggered state. `EMAIL_NOTIFICATION` sends an email and
   * `BLOCK_USAGE` blocks further usage. `BLOCK_USAGE` is only supported on Unity AI Gateway budgets, with
   * `resource_type` set to `BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY`.
   */
  actionType?: ActionConfigurationType | undefined;
  /**
   * Target of the action. For `EMAIL_NOTIFICATION`, the email address that receives the alert, up to 256
   * characters. Must be omitted for `BLOCK_USAGE`.
   */
  target?: string | undefined;
}

export interface AlertConfiguration {
  /** Databricks alert configuration ID. */
  alertConfigurationId?: string | undefined;
  /** The time window of usage data for the budget. */
  timePeriod?: AlertConfigurationTimePeriod | undefined;
  /** The evaluation method to determine when this budget alert is in a triggered state. */
  triggerType?: AlertConfigurationTriggerType | undefined;
  /**
   * The unit `quantity_threshold` is measured in. `LIST_PRICE_DOLLARS_USD` means US dollars, for
   * budgets of any `pricing_basis`: the budget's `pricing_basis` determines whether spend is
   * calculated at list or contract prices.
   */
  quantityType?: AlertConfigurationQuantityType | undefined;
  /**
   * The threshold for the budget alert to determine if it is in a triggered state. The number is evaluated based on `quantity_type`.
   * A decimal number passed as a string, from 0 to 1,000,000,000.
   */
  quantityThreshold?: string | undefined;
  /**
   * Configured actions for this alert. These define what happens when an alert enters a triggered state.
   * An alert can have up to 10 actions.
   */
  actionConfigurations?: ActionConfiguration[] | undefined;
  /** How the alert threshold is evaluated. Determines whether spend is tracked in aggregate or per individual user. */
  scopeType?: AlertConfigurationScopeType | undefined;
  /** Per-principal threshold overrides for this alert. Only applies to per-user alerts (`scope_type` = `ALERT_CONFIGURATION_SCOPE_TYPE_PER_USER`); ignored for shared alerts. */
  principalOverrides?: PrincipalOverride[] | undefined;
}

/**
 * The calling user's spend against a single blocking threshold. Values may be omitted if live
 * spend or threshold data is temporarily unavailable.
 */
export interface AlertSpendStatus {
  /**
   * Whether the threshold is evaluated per individual user
   * (`ALERT_CONFIGURATION_SCOPE_TYPE_PER_USER`) or on the shared spend across all users
   * (`ALERT_CONFIGURATION_SCOPE_TYPE_SHARED`).
   */
  scopeType?: AlertConfigurationScopeType | undefined;
  /** The time window the threshold applies to, for example `MONTH`. */
  timePeriod?: AlertConfigurationTimePeriod | undefined;
  /**
   * The calling user's live spend against this threshold, in USD at list price. Returns "0" if the
   * caller has no usage. Omitted for shared thresholds, where only `percent_consumed` is returned.
   */
  spend?: string | undefined;
  /**
   * The calling user's effective threshold, in USD at list price. The effective threshold is the
   * actual threshold amount that applies to the user, after adjusting for any user or group
   * overrides. Omitted for shared thresholds, where only `percent_consumed` is returned.
   */
  threshold?: string | undefined;
  /**
   * Percentage of the threshold consumed, as a decimal string rounded down to one decimal place (for
   * example, "68.4" means 68.4%). May exceed 100 when spend is over the threshold. Returns "0.0" if
   * there's no spend, except that a $0 threshold always returns "100.0". For shared thresholds, this
   * is the only value returned; the absolute `spend` and `threshold` dollar amounts are withheld.
   */
  percentConsumed?: string | undefined;
}

/**
 * A budget tracks the spend of your account, or of the workspaces and custom tags selected by its
 * filter, against one or more alert thresholds. Spend is measured in US dollars at list price. For an
 * overview, see https://docs.databricks.com/en/admin/account-settings/budgets.html.
 */
export interface BudgetConfiguration {
  /** Databricks budget configuration ID. */
  budgetConfigurationId?: string | undefined;
  /** Databricks account ID. */
  accountId?: string | undefined;
  /** Creation time of this budget configuration, in milliseconds since the Unix epoch. */
  createTime?: bigint | undefined;
  /** Time of the most recent update to this budget configuration, in milliseconds since the Unix epoch. */
  updateTime?: bigint | undefined;
  /**
   * Alerts to configure when this budget is in a triggered state. Budgets must have at least one alert configuration.
   * A budget can have up to four shared alerts per time period, each with a unique `quantity_threshold`.
   * Budgets with `resource_type` set to `BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY` can also use per-user alerts, with optional `principal_overrides`.
   * These budgets can have at most one per-user alert per time period, and can use shared alerts, a per-user alert, or both.
   * The `BLOCK_USAGE` action is only supported on budgets with `resource_type` set to `BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY`.
   * At most one shared alert per time period can have a `BLOCK_USAGE` action, and it must be the shared alert with the highest threshold in that period.
   */
  alertConfigurations?: AlertConfiguration[] | undefined;
  /**
   * Configured filters for this budget. These are applied to your account's usage to limit the scope of what is considered for this budget.
   * Leave empty to include all usage for this account. All provided filters must be matched for usage to be included.
   * The filter cannot be changed after the budget is created. To change it, delete the budget and create a new one.
   */
  filter?: BudgetConfigurationFilter | undefined;
  /** Human-readable name of budget configuration. Max Length: 128 */
  displayName?: string | undefined;
  /**
   * Whether this budget tracks external pass-through spend (third-party costs billed through a Databricks product) in addition to internal Databricks spend.
   * Only applicable to Unity Gateway budgets, i.e. when `resource_type` is `BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY`. This field is immutable after create.
   */
  includeExternalSpend?: boolean | undefined;
  /** The resource scope for this budget. Determines whether the budget tracks all resources or a specific resource. */
  resourceType?: BudgetResourceType | undefined;
}

export interface BudgetConfigurationFilter {
  /** If provided, usage must match with the provided Databricks workspace IDs. */
  workspaceId?: BudgetConfigurationFilter_WorkspaceIdClause | undefined;
  /**
   * A list of tag keys and values that will limit the budget to usage that includes those specific custom tags.
   * Tags are case-sensitive and should be entered exactly as they appear in your usage data.
   */
  tags?: BudgetConfigurationFilter_TagClause[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface BudgetConfigurationFilter_Clause {
  /** How usage is compared with `values`. `IN` matches usage whose value is one of `values`. */
  operator?: BudgetConfigurationFilter_Operator | undefined;
  /** Values to match. A clause can list up to 30 values. */
  values?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface BudgetConfigurationFilter_TagClause {
  /**
   * The custom tag key to match, exactly as it appears in your usage data. A key can appear in at
   * most one clause per operator.
   */
  key?: string | undefined;
  /**
   * The tag values to match for `key`. Usage is included when its value for `key` is one of the
   * listed values.
   */
  value?: BudgetConfigurationFilter_Clause | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface BudgetConfigurationFilter_WorkspaceIdClause {
  /** How usage is compared with `values`. `IN` matches usage from any of the listed workspaces. */
  operator?: BudgetConfigurationFilter_Operator | undefined;
  /**
   * IDs of the workspaces whose usage is included. A clause can list up to 30 workspaces, all of
   * which must belong to this account.
   */
  values?: bigint[] | undefined;
}

/** The calling user's live spend against the blocking thresholds of a single budget. */
export interface BudgetSpendStatus {
  /**
   * The resource name of this budget spend status, of the form
   * `accounts/{account_id}/budget-spend-statuses/{budget_id}`.
   */
  name?: string | undefined;
  /**
   * The calling user's spend against each blocking threshold on this budget, one entry per scope
   * type and time period. A blocking threshold is a threshold that, once reached, blocks further
   * requests through Unity Gateway.
   */
  alertSpendStatuses?: AlertSpendStatus[] | undefined;
}

/**
 * A budget tracks the spend of your account, or of the workspaces and custom tags selected by its
 * filter, against one or more alert thresholds. Spend is measured in US dollars at list price. For an
 * overview, see https://docs.databricks.com/en/admin/account-settings/budgets.html.
 */
export interface CreateBudgetConfigurationBudget {
  /** Databricks account ID. */
  accountId?: string | undefined;
  /**
   * Alerts to configure when this budget is in a triggered state. Budgets must have at least one alert configuration.
   * A budget can have up to four shared alerts per time period, each with a unique `quantity_threshold`.
   * Budgets with `resource_type` set to `BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY` can also use per-user alerts, with optional `principal_overrides`.
   * These budgets can have at most one per-user alert per time period, and can use shared alerts, a per-user alert, or both.
   * The `BLOCK_USAGE` action is only supported on budgets with `resource_type` set to `BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY`.
   * At most one shared alert per time period can have a `BLOCK_USAGE` action, and it must be the shared alert with the highest threshold in that period.
   */
  alertConfigurations?:
    | CreateBudgetConfigurationBudgetAlertConfigurations[]
    | undefined;
  /**
   * Configured filters for this budget. These are applied to your account's usage to limit the scope of what is considered for this budget.
   * Leave empty to include all usage for this account. All provided filters must be matched for usage to be included.
   * The filter cannot be changed after the budget is created. To change it, delete the budget and create a new one.
   */
  filter?: BudgetConfigurationFilter | undefined;
  /** Human-readable name of budget configuration. Max Length: 128 */
  displayName?: string | undefined;
  /**
   * Whether this budget tracks external pass-through spend (third-party costs billed through a Databricks product) in addition to internal Databricks spend.
   * Only applicable to Unity Gateway budgets, i.e. when `resource_type` is `BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY`. This field is immutable after create.
   */
  includeExternalSpend?: boolean | undefined;
  /** The resource scope for this budget. Determines whether the budget tracks all resources or a specific resource. */
  resourceType?: BudgetResourceType | undefined;
}

export interface CreateBudgetConfigurationBudgetActionConfigurations {
  /**
   * The action to take when the alert enters a triggered state. `EMAIL_NOTIFICATION` sends an email and
   * `BLOCK_USAGE` blocks further usage. `BLOCK_USAGE` is only supported on Unity AI Gateway budgets, with
   * `resource_type` set to `BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY`.
   */
  actionType?: ActionConfigurationType | undefined;
  /**
   * Target of the action. For `EMAIL_NOTIFICATION`, the email address that receives the alert, up to 256
   * characters. Must be omitted for `BLOCK_USAGE`.
   */
  target?: string | undefined;
}

export interface CreateBudgetConfigurationBudgetAlertConfigurations {
  /** The time window of usage data for the budget. */
  timePeriod?: AlertConfigurationTimePeriod | undefined;
  /** The evaluation method to determine when this budget alert is in a triggered state. */
  triggerType?: AlertConfigurationTriggerType | undefined;
  /**
   * The unit `quantity_threshold` is measured in. `LIST_PRICE_DOLLARS_USD` means US dollars, for
   * budgets of any `pricing_basis`: the budget's `pricing_basis` determines whether spend is
   * calculated at list or contract prices.
   */
  quantityType?: AlertConfigurationQuantityType | undefined;
  /**
   * The threshold for the budget alert to determine if it is in a triggered state. The number is evaluated based on `quantity_type`.
   * A decimal number passed as a string, from 0 to 1,000,000,000.
   */
  quantityThreshold?: string | undefined;
  /**
   * Configured actions for this alert. These define what happens when an alert enters a triggered state.
   * An alert can have up to 10 actions.
   */
  actionConfigurations?:
    | CreateBudgetConfigurationBudgetActionConfigurations[]
    | undefined;
  /** How the alert threshold is evaluated. Determines whether spend is tracked in aggregate or per individual user. */
  scopeType?: AlertConfigurationScopeType | undefined;
  /** Per-principal threshold overrides for this alert. Only applies to per-user alerts (`scope_type` = `ALERT_CONFIGURATION_SCOPE_TYPE_PER_USER`); ignored for shared alerts. */
  principalOverrides?: PrincipalOverride[] | undefined;
}

export interface CreateBudgetConfigurationRequest {
  /** Properties of the new budget configuration. */
  budget?: CreateBudgetConfigurationBudget | undefined;
}

export interface CreateBudgetConfigurationResponse {
  /** The created budget configuration. */
  budget?: BudgetConfiguration | undefined;
}

/**
 * *
 * Delete budget
 */
export interface DeleteBudgetConfigurationRequest {
  /** The Databricks budget configuration ID. */
  budgetId?: string | undefined;
  /** Databricks account ID. */
  accountId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteBudgetConfigurationResponse {}

export interface GetBudgetConfigurationRequest {
  /** The budget configuration ID */
  budgetId?: string | undefined;
  /** Databricks account ID. */
  accountId?: string | undefined;
}

export interface GetBudgetConfigurationResponse {
  /** The requested budget configuration. */
  budget?: BudgetConfiguration | undefined;
}

/** Request for the calling user's spend status for a single budget. */
export interface GetBudgetSpendStatusRequest {
  /**
   * The resource name of the budget spend status to read, of the form
   * `accounts/{account_id}/budget-spend-statuses/{budget_id}`. A `budget_id` that isn't a valid
   * UUID fails with INVALID_PARAMETER_VALUE.
   */
  name?: string | undefined;
}

export interface ListBudgetConfigurationsRequest {
  /** Databricks account ID. */
  accountId?: string | undefined;
  /**
   * A page token received from a previous get all budget configurations call. This token can be used to retrieve the subsequent page.
   * Requests first page if absent.
   */
  pageToken?: string | undefined;
}

export interface ListBudgetConfigurationsResponse {
  budgets?: BudgetConfiguration[] | undefined;
  /** Token which can be sent as `page_token` to retrieve the next page of results. If this field is omitted, there are no subsequent budgets. */
  nextPageToken?: string | undefined;
}

/** Request for the calling user's budget spend statuses. */
export interface ListBudgetSpendStatusesRequest {
  /** The parent account whose budget spend statuses to list, of the form `accounts/{account_id}`. */
  parent?: string | undefined;
  /**
   * A page token from a previous `ListBudgetSpendStatuses` response, used to fetch the next page.
   * Requests the first page if absent. All other request parameters except `page_size` must match
   * the request that returned the token; otherwise the request fails with INVALID_PARAMETER_VALUE.
   */
  pageToken?: string | undefined;
  /**
   * The maximum number of spend statuses to return per page. If unspecified or 0, at most 100 are
   * returned. The maximum value is 100; values above 100 are coerced to 100. Negative values fail
   * with INVALID_PARAMETER_VALUE. The server may return fewer results than requested, including
   * zero, even when more pages remain; page until `next_page_token` is absent.
   */
  pageSize?: number | undefined;
  /**
   * A filter expression that narrows the returned budgets by workspace. Only `workspace_id` is
   * supported, in lower case with numeric workspace IDs, for example `workspace_id = 123` or
   * `workspace_id IN (123, 456)`. Matches budgets that apply to any of the listed workspaces,
   * including budgets that apply to all workspaces. Any other expression, such as an empty `IN ()`
   * list, fails with INVALID_PARAMETER_VALUE. If empty, returns every budget in the account that has
   * a blocking threshold.
   */
  filter?: string | undefined;
}

/** Response for ListBudgetSpendStatuses. */
export interface ListBudgetSpendStatusesResponse {
  /** The calling user's spend status, one entry per returned budget. */
  budgetSpendStatuses?: BudgetSpendStatus[] | undefined;
  /**
   * Token to pass as `page_token` to retrieve the next page. Absent when there are no more results.
   * A page can contain fewer results than `page_size`, or none, while this token is still set, so
   * keep paging until it's absent.
   */
  nextPageToken?: string | undefined;
}

/** Per-principal threshold override on a PER_USER alert: bumps the alert's quantity_threshold for one principal_id. */
export interface PrincipalOverride {
  /** Account-level principal id (user, group, or service principal). */
  principalId?: bigint | undefined;
  /** Dollar amount that overrides the parent alert's quantity_threshold for this principal. */
  overrideThreshold?: string | undefined;
}

/**
 * A budget tracks the spend of your account, or of the workspaces and custom tags selected by its
 * filter, against one or more alert thresholds. Spend is measured in US dollars at list price. For an
 * overview, see https://docs.databricks.com/en/admin/account-settings/budgets.html.
 */
export interface UpdateBudgetConfigurationBudget {
  /** Databricks budget configuration ID. */
  budgetConfigurationId?: string | undefined;
  /** Databricks account ID. */
  accountId?: string | undefined;
  /**
   * Alerts to configure when this budget is in a triggered state. Budgets must have at least one alert configuration.
   * A budget can have up to four shared alerts per time period, each with a unique `quantity_threshold`.
   * Budgets with `resource_type` set to `BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY` can also use per-user alerts, with optional `principal_overrides`.
   * These budgets can have at most one per-user alert per time period, and can use shared alerts, a per-user alert, or both.
   * The `BLOCK_USAGE` action is only supported on budgets with `resource_type` set to `BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY`.
   * At most one shared alert per time period can have a `BLOCK_USAGE` action, and it must be the shared alert with the highest threshold in that period.
   */
  alertConfigurations?: AlertConfiguration[] | undefined;
  /**
   * Configured filters for this budget. These are applied to your account's usage to limit the scope of what is considered for this budget.
   * Leave empty to include all usage for this account. All provided filters must be matched for usage to be included.
   * The filter cannot be changed after the budget is created. To change it, delete the budget and create a new one.
   */
  filter?: BudgetConfigurationFilter | undefined;
  /** Human-readable name of budget configuration. Max Length: 128 */
  displayName?: string | undefined;
  /**
   * Whether this budget tracks external pass-through spend (third-party costs billed through a Databricks product) in addition to internal Databricks spend.
   * Only applicable to Unity Gateway budgets, i.e. when `resource_type` is `BUDGET_RESOURCE_TYPE_UNITY_AI_GATEWAY`. This field is immutable after create.
   */
  includeExternalSpend?: boolean | undefined;
  /** The resource scope for this budget. Determines whether the budget tracks all resources or a specific resource. */
  resourceType?: BudgetResourceType | undefined;
}

export interface UpdateBudgetConfigurationRequest {
  /** The Databricks budget configuration ID. */
  budgetId?: string | undefined;
  /**
   * The updated budget. This will overwrite the budget specified by the budget ID.
   * Alerts and actions are matched by ID: those omitted from the request are removed, and those
   * without an ID are created.
   */
  budget?: UpdateBudgetConfigurationBudget | undefined;
}

export interface UpdateBudgetConfigurationResponse {
  /** The updated budget. */
  budget?: BudgetConfiguration | undefined;
}

export const unmarshalActionConfigurationSchema: z.ZodType<ActionConfiguration> =
  z
    .object({
      action_configuration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      action_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      target: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      actionConfigurationId: d.action_configuration_id,
      actionType: d.action_type,
      target: d.target,
    }));

export const unmarshalAlertConfigurationSchema: z.ZodType<AlertConfiguration> =
  z
    .object({
      alert_configuration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      time_period: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      trigger_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      quantity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      quantity_threshold: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      action_configurations: z
        .array(z.lazy(() => unmarshalActionConfigurationSchema))
        .nullish()
        .transform(v => v ?? undefined),
      scope_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal_overrides: z
        .array(z.lazy(() => unmarshalPrincipalOverrideSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      alertConfigurationId: d.alert_configuration_id,
      timePeriod: d.time_period,
      triggerType: d.trigger_type,
      quantityType: d.quantity_type,
      quantityThreshold: d.quantity_threshold,
      actionConfigurations: d.action_configurations,
      scopeType: d.scope_type,
      principalOverrides: d.principal_overrides,
    }));

export const unmarshalAlertSpendStatusSchema: z.ZodType<AlertSpendStatus> = z
  .object({
    scope_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    time_period: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    spend: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    threshold: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    percent_consumed: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    scopeType: d.scope_type,
    timePeriod: d.time_period,
    spend: d.spend,
    threshold: d.threshold,
    percentConsumed: d.percent_consumed,
  }));

export const unmarshalBudgetConfigurationSchema: z.ZodType<BudgetConfiguration> =
  z
    .object({
      budget_configuration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      create_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      update_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      alert_configurations: z
        .array(z.lazy(() => unmarshalAlertConfigurationSchema))
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .lazy(() => unmarshalBudgetConfigurationFilterSchema)
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_external_spend: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      resource_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      budgetConfigurationId: d.budget_configuration_id,
      accountId: d.account_id,
      createTime: d.create_time,
      updateTime: d.update_time,
      alertConfigurations: d.alert_configurations,
      filter: d.filter,
      displayName: d.display_name,
      includeExternalSpend: d.include_external_spend,
      resourceType: d.resource_type,
    }));

export const unmarshalBudgetConfigurationFilterSchema: z.ZodType<BudgetConfigurationFilter> =
  z
    .object({
      workspace_id: z
        .lazy(() => unmarshalBudgetConfigurationFilter_WorkspaceIdClauseSchema)
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.lazy(() => unmarshalBudgetConfigurationFilter_TagClauseSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceId: d.workspace_id,
      tags: d.tags,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalBudgetConfigurationFilter_ClauseSchema: z.ZodType<BudgetConfigurationFilter_Clause> =
  z
    .object({
      operator: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      values: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      operator: d.operator,
      values: d.values,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalBudgetConfigurationFilter_TagClauseSchema: z.ZodType<BudgetConfigurationFilter_TagClause> =
  z
    .object({
      key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      value: z
        .lazy(() => unmarshalBudgetConfigurationFilter_ClauseSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      key: d.key,
      value: d.value,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalBudgetConfigurationFilter_WorkspaceIdClauseSchema: z.ZodType<BudgetConfigurationFilter_WorkspaceIdClause> =
  z
    .object({
      operator: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      values: z
        .array(
          z
            .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
            .transform(v => BigInt(v))
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      operator: d.operator,
      values: d.values,
    }));

export const unmarshalBudgetSpendStatusSchema: z.ZodType<BudgetSpendStatus> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    alert_spend_statuses: z
      .array(z.lazy(() => unmarshalAlertSpendStatusSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    alertSpendStatuses: d.alert_spend_statuses,
  }));

export const unmarshalCreateBudgetConfigurationBudgetSchema: z.ZodType<CreateBudgetConfigurationBudget> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      alert_configurations: z
        .array(
          z.lazy(
            () =>
              unmarshalCreateBudgetConfigurationBudgetAlertConfigurationsSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .lazy(() => unmarshalBudgetConfigurationFilterSchema)
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_external_spend: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      resource_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      alertConfigurations: d.alert_configurations,
      filter: d.filter,
      displayName: d.display_name,
      includeExternalSpend: d.include_external_spend,
      resourceType: d.resource_type,
    }));

export const unmarshalCreateBudgetConfigurationBudgetActionConfigurationsSchema: z.ZodType<CreateBudgetConfigurationBudgetActionConfigurations> =
  z
    .object({
      action_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      target: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      actionType: d.action_type,
      target: d.target,
    }));

export const unmarshalCreateBudgetConfigurationBudgetAlertConfigurationsSchema: z.ZodType<CreateBudgetConfigurationBudgetAlertConfigurations> =
  z
    .object({
      time_period: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      trigger_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      quantity_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      quantity_threshold: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      action_configurations: z
        .array(
          z.lazy(
            () =>
              unmarshalCreateBudgetConfigurationBudgetActionConfigurationsSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      scope_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal_overrides: z
        .array(z.lazy(() => unmarshalPrincipalOverrideSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      timePeriod: d.time_period,
      triggerType: d.trigger_type,
      quantityType: d.quantity_type,
      quantityThreshold: d.quantity_threshold,
      actionConfigurations: d.action_configurations,
      scopeType: d.scope_type,
      principalOverrides: d.principal_overrides,
    }));

export const unmarshalCreateBudgetConfigurationRequestSchema: z.ZodType<CreateBudgetConfigurationRequest> =
  z
    .object({
      budget: z
        .lazy(() => unmarshalCreateBudgetConfigurationBudgetSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      budget: d.budget,
    }));

export const unmarshalCreateBudgetConfigurationResponseSchema: z.ZodType<CreateBudgetConfigurationResponse> =
  z
    .object({
      budget: z
        .lazy(() => unmarshalBudgetConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      budget: d.budget,
    }));

export const unmarshalDeleteBudgetConfigurationRequestSchema: z.ZodType<DeleteBudgetConfigurationRequest> =
  z
    .object({
      budget_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      budgetId: d.budget_id,
      accountId: d.account_id,
    }));

export const unmarshalDeleteBudgetConfigurationResponseSchema: z.ZodType<DeleteBudgetConfigurationResponse> =
  z.object({});

export const unmarshalGetBudgetConfigurationRequestSchema: z.ZodType<GetBudgetConfigurationRequest> =
  z
    .object({
      budget_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      budgetId: d.budget_id,
      accountId: d.account_id,
    }));

export const unmarshalGetBudgetConfigurationResponseSchema: z.ZodType<GetBudgetConfigurationResponse> =
  z
    .object({
      budget: z
        .lazy(() => unmarshalBudgetConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      budget: d.budget,
    }));

export const unmarshalGetBudgetSpendStatusRequestSchema: z.ZodType<GetBudgetSpendStatusRequest> =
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

export const unmarshalListBudgetConfigurationsRequestSchema: z.ZodType<ListBudgetConfigurationsRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      pageToken: d.page_token,
    }));

export const unmarshalListBudgetConfigurationsResponseSchema: z.ZodType<ListBudgetConfigurationsResponse> =
  z
    .object({
      budgets: z
        .array(z.lazy(() => unmarshalBudgetConfigurationSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      budgets: d.budgets,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListBudgetSpendStatusesRequestSchema: z.ZodType<ListBudgetSpendStatusesRequest> =
  z
    .object({
      parent: z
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
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      pageToken: d.page_token,
      pageSize: d.page_size,
      filter: d.filter,
    }));

export const unmarshalListBudgetSpendStatusesResponseSchema: z.ZodType<ListBudgetSpendStatusesResponse> =
  z
    .object({
      budget_spend_statuses: z
        .array(z.lazy(() => unmarshalBudgetSpendStatusSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      budgetSpendStatuses: d.budget_spend_statuses,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalPrincipalOverrideSchema: z.ZodType<PrincipalOverride> = z
  .object({
    principal_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    override_threshold: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    principalId: d.principal_id,
    overrideThreshold: d.override_threshold,
  }));

export const unmarshalUpdateBudgetConfigurationBudgetSchema: z.ZodType<UpdateBudgetConfigurationBudget> =
  z
    .object({
      budget_configuration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      alert_configurations: z
        .array(z.lazy(() => unmarshalAlertConfigurationSchema))
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .lazy(() => unmarshalBudgetConfigurationFilterSchema)
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_external_spend: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      resource_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      budgetConfigurationId: d.budget_configuration_id,
      accountId: d.account_id,
      alertConfigurations: d.alert_configurations,
      filter: d.filter,
      displayName: d.display_name,
      includeExternalSpend: d.include_external_spend,
      resourceType: d.resource_type,
    }));

export const unmarshalUpdateBudgetConfigurationRequestSchema: z.ZodType<UpdateBudgetConfigurationRequest> =
  z
    .object({
      budget_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      budget: z
        .lazy(() => unmarshalUpdateBudgetConfigurationBudgetSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      budgetId: d.budget_id,
      budget: d.budget,
    }));

export const unmarshalUpdateBudgetConfigurationResponseSchema: z.ZodType<UpdateBudgetConfigurationResponse> =
  z
    .object({
      budget: z
        .lazy(() => unmarshalBudgetConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      budget: d.budget,
    }));

export const marshalActionConfigurationSchema: z.ZodType = z
  .object({
    actionConfigurationId: z.string().optional(),
    actionType: z.string().optional(),
    target: z.string().optional(),
  })
  .transform(d => ({
    action_configuration_id: d.actionConfigurationId,
    action_type: d.actionType,
    target: d.target,
  }));

export const marshalAlertConfigurationSchema: z.ZodType = z
  .object({
    alertConfigurationId: z.string().optional(),
    timePeriod: z.string().optional(),
    triggerType: z.string().optional(),
    quantityType: z.string().optional(),
    quantityThreshold: z.string().optional(),
    actionConfigurations: z
      .array(z.lazy(() => marshalActionConfigurationSchema))
      .optional(),
    scopeType: z.string().optional(),
    principalOverrides: z
      .array(z.lazy(() => marshalPrincipalOverrideSchema))
      .optional(),
  })
  .transform(d => ({
    alert_configuration_id: d.alertConfigurationId,
    time_period: d.timePeriod,
    trigger_type: d.triggerType,
    quantity_type: d.quantityType,
    quantity_threshold: d.quantityThreshold,
    action_configurations: d.actionConfigurations,
    scope_type: d.scopeType,
    principal_overrides: d.principalOverrides,
  }));

export const marshalAlertSpendStatusSchema: z.ZodType = z
  .object({
    scopeType: z.string().optional(),
    timePeriod: z.string().optional(),
    spend: z.string().optional(),
    threshold: z.string().optional(),
    percentConsumed: z.string().optional(),
  })
  .transform(d => ({
    scope_type: d.scopeType,
    time_period: d.timePeriod,
    spend: d.spend,
    threshold: d.threshold,
    percent_consumed: d.percentConsumed,
  }));

export const marshalBudgetConfigurationSchema: z.ZodType = z
  .object({
    budgetConfigurationId: z.string().optional(),
    accountId: z.string().optional(),
    createTime: z.bigint().optional(),
    updateTime: z.bigint().optional(),
    alertConfigurations: z
      .array(z.lazy(() => marshalAlertConfigurationSchema))
      .optional(),
    filter: z.lazy(() => marshalBudgetConfigurationFilterSchema).optional(),
    displayName: z.string().optional(),
    includeExternalSpend: z.boolean().optional(),
    resourceType: z.string().optional(),
  })
  .transform(d => ({
    budget_configuration_id: d.budgetConfigurationId,
    account_id: d.accountId,
    create_time: d.createTime,
    update_time: d.updateTime,
    alert_configurations: d.alertConfigurations,
    filter: d.filter,
    display_name: d.displayName,
    include_external_spend: d.includeExternalSpend,
    resource_type: d.resourceType,
  }));

export const marshalBudgetConfigurationFilterSchema: z.ZodType = z
  .object({
    workspaceId: z
      .lazy(() => marshalBudgetConfigurationFilter_WorkspaceIdClauseSchema)
      .optional(),
    tags: z
      .array(z.lazy(() => marshalBudgetConfigurationFilter_TagClauseSchema))
      .optional(),
  })
  .transform(d => ({
    workspace_id: d.workspaceId,
    tags: d.tags,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalBudgetConfigurationFilter_ClauseSchema: z.ZodType = z
  .object({
    operator: z.string().optional(),
    values: z.array(z.string()).optional(),
  })
  .transform(d => ({
    operator: d.operator,
    values: d.values,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalBudgetConfigurationFilter_TagClauseSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z
      .lazy(() => marshalBudgetConfigurationFilter_ClauseSchema)
      .optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalBudgetConfigurationFilter_WorkspaceIdClauseSchema: z.ZodType =
  z
    .object({
      operator: z.string().optional(),
      values: z.array(z.bigint()).optional(),
    })
    .transform(d => ({
      operator: d.operator,
      values: d.values,
    }));

export const marshalBudgetSpendStatusSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    alertSpendStatuses: z
      .array(z.lazy(() => marshalAlertSpendStatusSchema))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    alert_spend_statuses: d.alertSpendStatuses,
  }));

export const marshalCreateBudgetConfigurationBudgetSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    alertConfigurations: z
      .array(
        z.lazy(
          () => marshalCreateBudgetConfigurationBudgetAlertConfigurationsSchema
        )
      )
      .optional(),
    filter: z.lazy(() => marshalBudgetConfigurationFilterSchema).optional(),
    displayName: z.string().optional(),
    includeExternalSpend: z.boolean().optional(),
    resourceType: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    alert_configurations: d.alertConfigurations,
    filter: d.filter,
    display_name: d.displayName,
    include_external_spend: d.includeExternalSpend,
    resource_type: d.resourceType,
  }));

export const marshalCreateBudgetConfigurationBudgetActionConfigurationsSchema: z.ZodType =
  z
    .object({
      actionType: z.string().optional(),
      target: z.string().optional(),
    })
    .transform(d => ({
      action_type: d.actionType,
      target: d.target,
    }));

export const marshalCreateBudgetConfigurationBudgetAlertConfigurationsSchema: z.ZodType =
  z
    .object({
      timePeriod: z.string().optional(),
      triggerType: z.string().optional(),
      quantityType: z.string().optional(),
      quantityThreshold: z.string().optional(),
      actionConfigurations: z
        .array(
          z.lazy(
            () =>
              marshalCreateBudgetConfigurationBudgetActionConfigurationsSchema
          )
        )
        .optional(),
      scopeType: z.string().optional(),
      principalOverrides: z
        .array(z.lazy(() => marshalPrincipalOverrideSchema))
        .optional(),
    })
    .transform(d => ({
      time_period: d.timePeriod,
      trigger_type: d.triggerType,
      quantity_type: d.quantityType,
      quantity_threshold: d.quantityThreshold,
      action_configurations: d.actionConfigurations,
      scope_type: d.scopeType,
      principal_overrides: d.principalOverrides,
    }));

export const marshalCreateBudgetConfigurationRequestSchema: z.ZodType = z
  .object({
    budget: z
      .lazy(() => marshalCreateBudgetConfigurationBudgetSchema)
      .optional(),
  })
  .transform(d => ({
    budget: d.budget,
  }));

export const marshalCreateBudgetConfigurationResponseSchema: z.ZodType = z
  .object({
    budget: z.lazy(() => marshalBudgetConfigurationSchema).optional(),
  })
  .transform(d => ({
    budget: d.budget,
  }));

export const marshalDeleteBudgetConfigurationRequestSchema: z.ZodType = z
  .object({
    budgetId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    budget_id: d.budgetId,
    account_id: d.accountId,
  }));

export const marshalDeleteBudgetConfigurationResponseSchema: z.ZodType =
  z.object({});

export const marshalGetBudgetConfigurationRequestSchema: z.ZodType = z
  .object({
    budgetId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    budget_id: d.budgetId,
    account_id: d.accountId,
  }));

export const marshalGetBudgetConfigurationResponseSchema: z.ZodType = z
  .object({
    budget: z.lazy(() => marshalBudgetConfigurationSchema).optional(),
  })
  .transform(d => ({
    budget: d.budget,
  }));

export const marshalGetBudgetSpendStatusRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalListBudgetConfigurationsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    page_token: d.pageToken,
  }));

export const marshalListBudgetConfigurationsResponseSchema: z.ZodType = z
  .object({
    budgets: z.array(z.lazy(() => marshalBudgetConfigurationSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    budgets: d.budgets,
    next_page_token: d.nextPageToken,
  }));

export const marshalListBudgetSpendStatusesRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
    filter: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_token: d.pageToken,
    page_size: d.pageSize,
    filter: d.filter,
  }));

export const marshalListBudgetSpendStatusesResponseSchema: z.ZodType = z
  .object({
    budgetSpendStatuses: z
      .array(z.lazy(() => marshalBudgetSpendStatusSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    budget_spend_statuses: d.budgetSpendStatuses,
    next_page_token: d.nextPageToken,
  }));

export const marshalPrincipalOverrideSchema: z.ZodType = z
  .object({
    principalId: z.bigint().optional(),
    overrideThreshold: z.string().optional(),
  })
  .transform(d => ({
    principal_id: d.principalId,
    override_threshold: d.overrideThreshold,
  }));

export const marshalUpdateBudgetConfigurationBudgetSchema: z.ZodType = z
  .object({
    budgetConfigurationId: z.string().optional(),
    accountId: z.string().optional(),
    alertConfigurations: z
      .array(z.lazy(() => marshalAlertConfigurationSchema))
      .optional(),
    filter: z.lazy(() => marshalBudgetConfigurationFilterSchema).optional(),
    displayName: z.string().optional(),
    includeExternalSpend: z.boolean().optional(),
    resourceType: z.string().optional(),
  })
  .transform(d => ({
    budget_configuration_id: d.budgetConfigurationId,
    account_id: d.accountId,
    alert_configurations: d.alertConfigurations,
    filter: d.filter,
    display_name: d.displayName,
    include_external_spend: d.includeExternalSpend,
    resource_type: d.resourceType,
  }));

export const marshalUpdateBudgetConfigurationRequestSchema: z.ZodType = z
  .object({
    budgetId: z.string().optional(),
    budget: z
      .lazy(() => marshalUpdateBudgetConfigurationBudgetSchema)
      .optional(),
  })
  .transform(d => ({
    budget_id: d.budgetId,
    budget: d.budget,
  }));

export const marshalUpdateBudgetConfigurationResponseSchema: z.ZodType = z
  .object({
    budget: z.lazy(() => marshalBudgetConfigurationSchema).optional(),
  })
  .transform(d => ({
    budget: d.budget,
  }));

/** Converts ActionConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ActionConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: ActionConfiguration): string =>
    jsonBigint.stringify(marshalActionConfigurationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ActionConfiguration =>
    unmarshalActionConfigurationSchema.parse(parseJson(json)),
};

/** Converts AlertConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertConfiguration): string =>
    jsonBigint.stringify(marshalAlertConfigurationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertConfiguration =>
    unmarshalAlertConfigurationSchema.parse(parseJson(json)),
};

/** Converts AlertSpendStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AlertSpendStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: AlertSpendStatus): string =>
    jsonBigint.stringify(marshalAlertSpendStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AlertSpendStatus =>
    unmarshalAlertSpendStatusSchema.parse(parseJson(json)),
};

/** Converts BudgetConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BudgetConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: BudgetConfiguration): string =>
    jsonBigint.stringify(marshalBudgetConfigurationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BudgetConfiguration =>
    unmarshalBudgetConfigurationSchema.parse(parseJson(json)),
};

/** Converts BudgetConfigurationFilter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BudgetConfigurationFilter = {
  /** Returns the JSON of the message. */
  toJson: (message: BudgetConfigurationFilter): string =>
    jsonBigint.stringify(marshalBudgetConfigurationFilterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BudgetConfigurationFilter =>
    unmarshalBudgetConfigurationFilterSchema.parse(parseJson(json)),
};

/** Converts BudgetConfigurationFilter_Clause messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BudgetConfigurationFilter_Clause = {
  /** Returns the JSON of the message. */
  toJson: (message: BudgetConfigurationFilter_Clause): string =>
    jsonBigint.stringify(
      marshalBudgetConfigurationFilter_ClauseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BudgetConfigurationFilter_Clause =>
    unmarshalBudgetConfigurationFilter_ClauseSchema.parse(parseJson(json)),
};

/** Converts BudgetConfigurationFilter_TagClause messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BudgetConfigurationFilter_TagClause = {
  /** Returns the JSON of the message. */
  toJson: (message: BudgetConfigurationFilter_TagClause): string =>
    jsonBigint.stringify(
      marshalBudgetConfigurationFilter_TagClauseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BudgetConfigurationFilter_TagClause =>
    unmarshalBudgetConfigurationFilter_TagClauseSchema.parse(parseJson(json)),
};

/** Converts BudgetConfigurationFilter_WorkspaceIdClause messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BudgetConfigurationFilter_WorkspaceIdClause = {
  /** Returns the JSON of the message. */
  toJson: (message: BudgetConfigurationFilter_WorkspaceIdClause): string =>
    jsonBigint.stringify(
      marshalBudgetConfigurationFilter_WorkspaceIdClauseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BudgetConfigurationFilter_WorkspaceIdClause =>
    unmarshalBudgetConfigurationFilter_WorkspaceIdClauseSchema.parse(
      parseJson(json)
    ),
};

/** Converts BudgetSpendStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BudgetSpendStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: BudgetSpendStatus): string =>
    jsonBigint.stringify(marshalBudgetSpendStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BudgetSpendStatus =>
    unmarshalBudgetSpendStatusSchema.parse(parseJson(json)),
};

/** Converts CreateBudgetConfigurationBudget messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateBudgetConfigurationBudget = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateBudgetConfigurationBudget): string =>
    jsonBigint.stringify(
      marshalCreateBudgetConfigurationBudgetSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateBudgetConfigurationBudget =>
    unmarshalCreateBudgetConfigurationBudgetSchema.parse(parseJson(json)),
};

/** Converts CreateBudgetConfigurationBudgetActionConfigurations messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateBudgetConfigurationBudgetActionConfigurations = {
  /** Returns the JSON of the message. */
  toJson: (
    message: CreateBudgetConfigurationBudgetActionConfigurations
  ): string =>
    jsonBigint.stringify(
      marshalCreateBudgetConfigurationBudgetActionConfigurationsSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): CreateBudgetConfigurationBudgetActionConfigurations =>
    unmarshalCreateBudgetConfigurationBudgetActionConfigurationsSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreateBudgetConfigurationBudgetAlertConfigurations messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateBudgetConfigurationBudgetAlertConfigurations = {
  /** Returns the JSON of the message. */
  toJson: (
    message: CreateBudgetConfigurationBudgetAlertConfigurations
  ): string =>
    jsonBigint.stringify(
      marshalCreateBudgetConfigurationBudgetAlertConfigurationsSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): CreateBudgetConfigurationBudgetAlertConfigurations =>
    unmarshalCreateBudgetConfigurationBudgetAlertConfigurationsSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreateBudgetConfigurationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateBudgetConfigurationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateBudgetConfigurationRequest): string =>
    jsonBigint.stringify(
      marshalCreateBudgetConfigurationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateBudgetConfigurationRequest =>
    unmarshalCreateBudgetConfigurationRequestSchema.parse(parseJson(json)),
};

/** Converts CreateBudgetConfigurationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateBudgetConfigurationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateBudgetConfigurationResponse): string =>
    jsonBigint.stringify(
      marshalCreateBudgetConfigurationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateBudgetConfigurationResponse =>
    unmarshalCreateBudgetConfigurationResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteBudgetConfigurationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteBudgetConfigurationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteBudgetConfigurationRequest): string =>
    jsonBigint.stringify(
      marshalDeleteBudgetConfigurationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteBudgetConfigurationRequest =>
    unmarshalDeleteBudgetConfigurationRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteBudgetConfigurationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteBudgetConfigurationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteBudgetConfigurationResponse): string =>
    jsonBigint.stringify(
      marshalDeleteBudgetConfigurationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteBudgetConfigurationResponse =>
    unmarshalDeleteBudgetConfigurationResponseSchema.parse(parseJson(json)),
};

/** Converts GetBudgetConfigurationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetBudgetConfigurationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetBudgetConfigurationRequest): string =>
    jsonBigint.stringify(
      marshalGetBudgetConfigurationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetBudgetConfigurationRequest =>
    unmarshalGetBudgetConfigurationRequestSchema.parse(parseJson(json)),
};

/** Converts GetBudgetConfigurationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetBudgetConfigurationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetBudgetConfigurationResponse): string =>
    jsonBigint.stringify(
      marshalGetBudgetConfigurationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetBudgetConfigurationResponse =>
    unmarshalGetBudgetConfigurationResponseSchema.parse(parseJson(json)),
};

/** Converts GetBudgetSpendStatusRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetBudgetSpendStatusRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetBudgetSpendStatusRequest): string =>
    jsonBigint.stringify(
      marshalGetBudgetSpendStatusRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetBudgetSpendStatusRequest =>
    unmarshalGetBudgetSpendStatusRequestSchema.parse(parseJson(json)),
};

/** Converts ListBudgetConfigurationsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListBudgetConfigurationsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListBudgetConfigurationsRequest): string =>
    jsonBigint.stringify(
      marshalListBudgetConfigurationsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListBudgetConfigurationsRequest =>
    unmarshalListBudgetConfigurationsRequestSchema.parse(parseJson(json)),
};

/** Converts ListBudgetConfigurationsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListBudgetConfigurationsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListBudgetConfigurationsResponse): string =>
    jsonBigint.stringify(
      marshalListBudgetConfigurationsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListBudgetConfigurationsResponse =>
    unmarshalListBudgetConfigurationsResponseSchema.parse(parseJson(json)),
};

/** Converts ListBudgetSpendStatusesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListBudgetSpendStatusesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListBudgetSpendStatusesRequest): string =>
    jsonBigint.stringify(
      marshalListBudgetSpendStatusesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListBudgetSpendStatusesRequest =>
    unmarshalListBudgetSpendStatusesRequestSchema.parse(parseJson(json)),
};

/** Converts ListBudgetSpendStatusesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListBudgetSpendStatusesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListBudgetSpendStatusesResponse): string =>
    jsonBigint.stringify(
      marshalListBudgetSpendStatusesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListBudgetSpendStatusesResponse =>
    unmarshalListBudgetSpendStatusesResponseSchema.parse(parseJson(json)),
};

/** Converts PrincipalOverride messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PrincipalOverride = {
  /** Returns the JSON of the message. */
  toJson: (message: PrincipalOverride): string =>
    jsonBigint.stringify(marshalPrincipalOverrideSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PrincipalOverride =>
    unmarshalPrincipalOverrideSchema.parse(parseJson(json)),
};

/** Converts UpdateBudgetConfigurationBudget messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateBudgetConfigurationBudget = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateBudgetConfigurationBudget): string =>
    jsonBigint.stringify(
      marshalUpdateBudgetConfigurationBudgetSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateBudgetConfigurationBudget =>
    unmarshalUpdateBudgetConfigurationBudgetSchema.parse(parseJson(json)),
};

/** Converts UpdateBudgetConfigurationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateBudgetConfigurationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateBudgetConfigurationRequest): string =>
    jsonBigint.stringify(
      marshalUpdateBudgetConfigurationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateBudgetConfigurationRequest =>
    unmarshalUpdateBudgetConfigurationRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateBudgetConfigurationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateBudgetConfigurationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateBudgetConfigurationResponse): string =>
    jsonBigint.stringify(
      marshalUpdateBudgetConfigurationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateBudgetConfigurationResponse =>
    unmarshalUpdateBudgetConfigurationResponseSchema.parse(parseJson(json)),
};
