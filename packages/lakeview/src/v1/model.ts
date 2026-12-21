// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {Temporal} from '@js-temporal/polyfill';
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
export const DashboardView = {
  /** Includes summary metadata from the dashboard. */
  DASHBOARD_VIEW_BASIC: 'DASHBOARD_VIEW_BASIC',
} as const;
export type DashboardView =
  | (typeof DashboardView)[keyof typeof DashboardView]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const LifecycleState = {
  /** The dashboard is in an active state (not-trashed). */
  ACTIVE: 'ACTIVE',
  /** The dashboard is in a trashed state. */
  TRASHED: 'TRASHED',
} as const;
export type LifecycleState =
  | (typeof LifecycleState)[keyof typeof LifecycleState]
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
 * The output format of an exported tabular data file. Must be set to a value other than
 * `FILE_FORMAT_UNSPECIFIED`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Schedule_Attachment_DataAttachment_FileFormat = {
  /** Each widget's data is exported as a comma-separated values (CSV) file. */
  FILE_FORMAT_CSV: 'FILE_FORMAT_CSV',
  /** Each widget's data is exported as a tab-separated values (TSV) file. */
  FILE_FORMAT_TSV: 'FILE_FORMAT_TSV',
  /**
   * The data of all widgets is exported as a single Microsoft Excel (.xlsx) file, with one
   * sheet per widget.
   */
  FILE_FORMAT_EXCEL: 'FILE_FORMAT_EXCEL',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type Schedule_Attachment_DataAttachment_FileFormat =
  | (typeof Schedule_Attachment_DataAttachment_FileFormat)[keyof typeof Schedule_Attachment_DataAttachment_FileFormat]
  | (string & {});

/** Determines which dashboard pages are attached to the notification. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Schedule_Attachment_PageAttachment_PageSelection = {
  /** Attaches every page of the dashboard. */
  PAGE_SELECTION_ALL: 'PAGE_SELECTION_ALL',
  /** Attaches only the pages listed in `page_ids`. */
  PAGE_SELECTION_SUBSET: 'PAGE_SELECTION_SUBSET',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type Schedule_Attachment_PageAttachment_PageSelection =
  | (typeof Schedule_Attachment_PageAttachment_PageSelection)[keyof typeof Schedule_Attachment_PageAttachment_PageSelection]
  | (string & {});

export interface AuthorizationDetails {
  /**
   * The type of authorization downscoping policy. A `workspace_rule_set` policy defines access
   * rules for a specific workspace resource.
   */
  type?: string | undefined;
  /**
   * The resource name to which the authorization rule applies.
   * This field is specific to the `workspace_rule_set` constraint.
   * Format: `workspaces/{workspace_id}` for a workspace-level rule,
   * `workspaces/{workspace_id}/dashboards/{dashboard_id}` or
   * `workspaces/{workspace_id}/dashboards/{tree_node_id}` for a rule on a dashboard, or
   * `workspaces/{workspace_id}/inference-endpoints/{endpoint_id}` for a rule on a serving endpoint.
   * The dashboard's access check uses the `{tree_node_id}` form. Pass the entries returned by
   * `GetPublishedDashboardTokenInfo` rather than building them.
   */
  resourceName?: string | undefined;
  /** The legacy ACL path of the workspace object that the rule applies to. */
  resourceLegacyAclPath?: string | undefined;
  /**
   * Represents downscoped permission rules with specific access rights.
   * This field is specific to the `workspace_rule_set` constraint.
   */
  grantRules?: AuthorizationDetails_GrantRule[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface AuthorizationDetails_GrantRule {
  /** The permission set that the rule grants on the resource. */
  permissionSet?: string | undefined;
}

export interface CreateDashboardRequest {
  dashboard?: DashboardCreate | undefined;
  /**
   * Sets the default catalog for all datasets in this dashboard.
   * Does not impact table references that use fully qualified catalog names (ex: samples.nyctaxi.trips).
   * Leave blank to keep each dataset’s existing configuration.
   */
  datasetCatalog?: string | undefined;
  /**
   * Sets the default schema for all datasets in this dashboard.
   * Does not impact table references that use fully qualified schema names (ex: nyctaxi.trips).
   * Leave blank to keep each dataset’s existing configuration.
   */
  datasetSchema?: string | undefined;
}

export interface CreateScheduleRequest {
  /** The schedule to create. A dashboard is limited to 10 schedules. */
  schedule?: ScheduleCreate | undefined;
}

export interface CreateSubscriptionRequest {
  /** The subscription to create. A schedule is limited to 100 subscriptions. */
  subscription?: SubscriptionCreate | undefined;
}

export interface CronSchedule {
  /**
   * A cron expression in Quartz syntax that defines when the schedule runs.
   * See the [Quartz cron trigger tutorial](https://www.quartz-scheduler.org/documentation/quartz-2.3.0/tutorials/crontrigger.html) for the syntax.
   */
  quartzCronExpression?: string | undefined;
  /**
   * A Java timezone id. The schedule will be resolved with respect to this timezone.
   * See [Java TimeZone](https://docs.oracle.com/javase/7/docs/api/java/util/TimeZone.html) for details.
   */
  timezoneId?: string | undefined;
}

export interface Dashboard {
  /** UUID identifying the dashboard. */
  dashboardId?: string | undefined;
  /**
   * The display name of the dashboard. It is also the file name of the dashboard asset in the
   * workspace, so it must be unique within the parent folder, cannot contain `/`, and cannot end
   * with `.json`, `.lvdash` or `.yml`. The display name must not exceed 500 characters.
   */
  displayName?: string | undefined;
  /**
   * The workspace path of the dashboard asset, including the file name.
   * Exported dashboards always have the file extension `.lvdash.json`.
   * This field is excluded in List Dashboards responses.
   */
  path?: string | undefined;
  /** The timestamp of when the dashboard was created. */
  createTime?: Temporal.Instant | undefined;
  /**
   * The timestamp of when the dashboard was last updated by the user.
   * This field is excluded in List Dashboards responses.
   */
  updateTime?: Temporal.Instant | undefined;
  /** The warehouse ID used to run the dashboard. */
  warehouseId?: string | undefined;
  /**
   * The etag for the dashboard. Can be optionally provided on updates to ensure that the dashboard
   * has not been modified since the last read.
   * This field is excluded in List Dashboards responses.
   */
  etag?: string | undefined;
  /**
   * The dashboard definition (datasets, pages and widgets) as a JSON string, in the same format
   * as a dashboard file exported from the workspace (`.lvdash.json`). When omitted on create, an
   * empty dashboard is created; when omitted on update, the existing definition is kept and only
   * the other fields change. Use the
   * [get dashboard API](https://docs.databricks.com/api/workspace/lakeview/get) on an existing
   * dashboard to see a complete example.
   * This field is excluded in List Dashboards responses.
   */
  serializedDashboard?: string | undefined;
  /** The state of the dashboard resource. Used for tracking trashed status. */
  lifecycleState?: LifecycleState | undefined;
  /**
   * The workspace path of the folder containing the dashboard. Includes leading slash and no
   * trailing slash. The folder must already exist; when omitted on create, the dashboard is
   * created in the caller's home folder.
   * This field is excluded in List Dashboards responses.
   */
  parentPath?: string | undefined;
}

export interface DashboardCreate {
  /** UUID identifying the dashboard. */
  dashboardId?: string | undefined;
  /**
   * The display name of the dashboard. It is also the file name of the dashboard asset in the
   * workspace, so it must be unique within the parent folder, cannot contain `/`, and cannot end
   * with `.json`, `.lvdash` or `.yml`. The display name must not exceed 500 characters.
   */
  displayName?: string | undefined;
  /**
   * The workspace path of the dashboard asset, including the file name.
   * Exported dashboards always have the file extension `.lvdash.json`.
   * This field is excluded in List Dashboards responses.
   */
  path?: string | undefined;
  /** The timestamp of when the dashboard was created. */
  createTime?: Temporal.Instant | undefined;
  /**
   * The timestamp of when the dashboard was last updated by the user.
   * This field is excluded in List Dashboards responses.
   */
  updateTime?: Temporal.Instant | undefined;
  /** The warehouse ID used to run the dashboard. */
  warehouseId?: string | undefined;
  /**
   * The dashboard definition (datasets, pages and widgets) as a JSON string, in the same format
   * as a dashboard file exported from the workspace (`.lvdash.json`). When omitted on create, an
   * empty dashboard is created; when omitted on update, the existing definition is kept and only
   * the other fields change. Use the
   * [get dashboard API](https://docs.databricks.com/api/workspace/lakeview/get) on an existing
   * dashboard to see a complete example.
   * This field is excluded in List Dashboards responses.
   */
  serializedDashboard?: string | undefined;
  /** The state of the dashboard resource. Used for tracking trashed status. */
  lifecycleState?: LifecycleState | undefined;
  /**
   * The workspace path of the folder containing the dashboard. Includes leading slash and no
   * trailing slash. The folder must already exist; when omitted on create, the dashboard is
   * created in the caller's home folder.
   * This field is excluded in List Dashboards responses.
   */
  parentPath?: string | undefined;
}

export interface DeleteScheduleRequest {
  /** UUID identifying the schedule. */
  scheduleId?: string | undefined;
  /** UUID identifying the dashboard to which the schedule belongs. */
  dashboardId?: string | undefined;
  /**
   * The etag for the schedule. Optionally, it can be provided to verify that the schedule has not
   * been modified from its last retrieval.
   */
  etag?: string | undefined;
}

export interface DeleteSubscriptionRequest {
  /** UUID identifying the subscription. */
  subscriptionId?: string | undefined;
  /** UUID identifying the schedule to which the subscription belongs. */
  scheduleId?: string | undefined;
  /** UUID identifying the dashboard to which the subscription belongs. */
  dashboardId?: string | undefined;
  /**
   * The etag of the subscription, as returned when it was read. If it is provided and no longer
   * matches, the request fails with ABORTED and the subscription is not deleted.
   */
  etag?: string | undefined;
}

export interface GetDashboardRequest {
  /** UUID identifying the dashboard. */
  dashboardId?: string | undefined;
}

export interface GetPublishedDashboardRequest {
  /** UUID identifying the published dashboard. */
  dashboardId?: string | undefined;
}

export interface GetPublishedDashboardTokenInfoRequest {
  /** UUID identifying the published dashboard. */
  dashboardId?: string | undefined;
  /**
   * Value to carry in the token for this viewer, such as a tenant or region key. Dashboard dataset
   * queries can reference it as `__aibi_external_value` to filter data per viewer. The combined size
   * of `external_value` and `external_viewer_id` must be less than 1 KB.
   */
  externalValue?: string | undefined;
  /**
   * Identifier of the viewer in the external application. It is recorded in dashboard audit logs, so
   * it should be unique per viewer and must not contain personally identifiable information.
   */
  externalViewerId?: string | undefined;
  /**
   * IDs of the serving endpoints that the dashboard's datasets query, such as through
   * `ai_query`. For each ID, the response's `authorization_details` include a grant that lets the
   * minted token query that endpoint. Only dashboards published with individual data permissions
   * need this field. Dashboards published with shared data permissions query endpoints with the
   * publisher's credentials, so omit this field for those dashboards.
   *
   * Each ID is the 32-character `id` field returned by `GET /api/2.0/serving-endpoints/{name}`.
   * Foundation Model API endpoints don't have an ID and don't need to be listed. Repeat the query
   * parameter once per ID. Duplicate IDs count once, and at most 10 distinct IDs are allowed.
   *
   * The service principal that mints the token must have `CAN_QUERY` on every listed endpoint, or
   * the OAuth token request fails. Set this field from your server's configuration, not from viewer
   * input.
   */
  servingEndpointIds?: string[] | undefined;
}

export interface GetPublishedDashboardTokenInfoResponse {
  /**
   * Custom claim that carries `external_value` and `external_viewer_id` into the minted token. It is
   * only present when at least one of those query parameters was provided.
   * Format: `urn:aibi:external_data:<external_value>:<external_viewer_id>:<dashboard_id>`
   */
  customClaim?: string | undefined;
  /** The space-separated OAuth scopes to request when minting the token. */
  scope?: string | undefined;
  /**
   * Authorization constraints that restrict the minted token to viewing the published dashboard
   * and querying the serving endpoints listed in `serving_endpoint_ids`. Pass them to the OAuth
   * token endpoint serialized as a JSON array.
   */
  authorizationDetails?: AuthorizationDetails[] | undefined;
}

export interface GetScheduleRequest {
  /** UUID identifying the schedule. */
  scheduleId?: string | undefined;
  /** UUID identifying the dashboard to which the schedule belongs. */
  dashboardId?: string | undefined;
}

export interface GetSubscriptionRequest {
  /** UUID identifying the subscription. */
  subscriptionId?: string | undefined;
  /** UUID identifying the schedule to which the subscription belongs. */
  scheduleId?: string | undefined;
  /** UUID identifying the dashboard to which the subscription belongs. */
  dashboardId?: string | undefined;
}

export interface ListDashboardsRequest {
  /** The number of dashboards to return per page. */
  pageSize?: number | undefined;
  /**
   * A page token, received from a previous `ListDashboards` call.
   * This token can be used to retrieve the subsequent page.
   */
  pageToken?: string | undefined;
  /**
   * The flag to include dashboards located in the trash.
   * If unspecified, only active dashboards will be returned.
   */
  showTrashed?: boolean | undefined;
  /** `DASHBOARD_VIEW_BASIC` only includes summary metadata from the dashboard. */
  view?: DashboardView | undefined;
}

export interface ListDashboardsResponse {
  dashboards?: Dashboard[] | undefined;
  /**
   * A token, which can be sent as `page_token` to retrieve the next page.
   * If this field is omitted, there are no subsequent dashboards.
   */
  nextPageToken?: string | undefined;
}

export interface ListSchedulesRequest {
  /** UUID identifying the dashboard to which the schedules belong. */
  dashboardId?: string | undefined;
  /** The number of schedules to return per page. */
  pageSize?: number | undefined;
  /**
   * A page token, received from a previous `ListSchedules` call.
   * Use this to retrieve the subsequent page.
   */
  pageToken?: string | undefined;
}

export interface ListSchedulesResponse {
  schedules?: Schedule[] | undefined;
  /**
   * A token that can be used as a `page_token` in subsequent requests to retrieve the next page of results.
   * If this field is omitted, there are no subsequent schedules.
   */
  nextPageToken?: string | undefined;
}

export interface ListSubscriptionsRequest {
  /** UUID identifying the dashboard to which the subscriptions belong. */
  dashboardId?: string | undefined;
  /** UUID identifying the schedule to which the subscriptions belong. */
  scheduleId?: string | undefined;
  /** The number of subscriptions to return per page. */
  pageSize?: number | undefined;
  /**
   * A page token, received from a previous `ListSubscriptions` call.
   * Use this to retrieve the subsequent page.
   */
  pageToken?: string | undefined;
}

export interface ListSubscriptionsResponse {
  subscriptions?: Subscription[] | undefined;
  /**
   * A token that can be used as a `page_token` in subsequent requests to retrieve the next page of results.
   * If this field is omitted, there are no subsequent subscriptions.
   */
  nextPageToken?: string | undefined;
}

export interface MigrateDashboardRequest {
  /** UUID of the dashboard to be migrated. */
  sourceDashboardId?: string | undefined;
  /** Display name for the new Lakeview dashboard. */
  displayName?: string | undefined;
  /** The workspace path of the folder to contain the migrated Lakeview dashboard. */
  parentPath?: string | undefined;
  /**
   * Flag to indicate if mustache parameter syntax ({{ param }}) should be auto-updated
   * to named syntax (:param) when converting datasets in the dashboard.
   */
  updateParameterSyntax?: boolean | undefined;
}

export interface PublishDashboardRequest {
  /** UUID identifying the dashboard to be published. */
  dashboardId?: string | undefined;
  /**
   * Flag to indicate if the publisher's credentials should be embedded in the
   * published dashboard. These embedded credentials will be used to execute the
   * published dashboard's queries.
   */
  embedCredentials?: boolean | undefined;
  /**
   * The ID of the warehouse that can be used to override the warehouse which
   * was set in the draft.
   */
  warehouseId?: string | undefined;
}

export interface PublishedDashboard {
  /** The display name of the published dashboard. */
  displayName?: string | undefined;
  /**
   * The ID of the SQL warehouse that runs the published dashboard's queries. It is the warehouse
   * given when the dashboard was published, or the draft's warehouse if none was given.
   */
  warehouseId?: string | undefined;
  /**
   * Whether the publisher's credentials are embedded in the published dashboard. When true, viewers
   * run the dashboard's queries with the publisher's data permissions (shared data permissions);
   * when false, each viewer runs them with their own data permissions.
   */
  embedCredentials?: boolean | undefined;
  /**
   * The timestamp of when the current published version was created, that is, when the dashboard
   * was last published.
   */
  revisionCreateTime?: Temporal.Instant | undefined;
}

/** Request to revert a dashboard draft to its last published state. */
export interface RevertDashboardRequest {
  /** UUID identifying the dashboard. */
  dashboardId?: string | undefined;
  /**
   * The etag of the draft dashboard, as returned by the get dashboard API. When provided, the
   * request fails with ABORTED if the draft has been modified since that etag was read.
   */
  etag?: string | undefined;
}

/** Response to revert a dashboard draft to its last published state. */
export interface RevertDashboardResponse {
  /** The reverted dashboard. */
  dashboard?: Dashboard | undefined;
}

/**
 * A schedule periodically runs a dashboard on a cron cadence. Each run executes the dashboard's
 * queries to refresh its cached data and sends a snapshot of the dashboard to the schedule's
 * subscribers. See [Manage scheduled dashboard updates and subscriptions](https://docs.databricks.com/dashboards/share/schedule-subscribe)
 * for details.
 */
export interface Schedule {
  /** UUID identifying the schedule. */
  scheduleId?: string | undefined;
  /** UUID identifying the dashboard to which the schedule belongs. */
  dashboardId?: string | undefined;
  /** The cron expression and time zone that define when the schedule runs. */
  cronSchedule?: CronSchedule | undefined;
  /**
   * Whether the schedule is paused. A paused schedule keeps its configuration and subscribers, but
   * the dashboard is not refreshed and no notifications are sent until the schedule is unpaused.
   */
  pauseStatus?: SchedulePauseStatus | undefined;
  /** The name of the schedule, as shown in the dashboard's list of schedules. */
  displayName?: string | undefined;
  /**
   * The etag for the schedule. Must be left empty on create, must be provided on updates to ensure
   * that the schedule has not been modified since the last read, and can be optionally provided on delete.
   */
  etag?: string | undefined;
  /** A timestamp indicating when the schedule was created. */
  createTime?: Temporal.Instant | undefined;
  /** A timestamp indicating when the schedule was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /**
   * The ID of the SQL warehouse that runs the dashboard's queries during scheduled refreshes. If
   * omitted, the warehouse of the published dashboard is used.
   */
  warehouseId?: string | undefined;
  /** Allows users to specify a custom subject line on the email sent to subscribers. */
  customSubject?: string | undefined;
  /**
   * The configuration for the files attached to the dashboard snapshot notification. It
   * controls the underlying data of dashboard widgets that are attached as data files and which
   * pages are included in the attached PDF. If not specified, only the first dashboard page is
   * included in the attached PDF, and no tabular data files are attached.
   */
  attachment?: Schedule_Attachment | undefined;
  /**
   * Dashboard filter values applied during schedule execution.
   * Each entry targets a filter widget by `page_id` and `widget_id`.
   * The limit is server-configured.
   */
  filters?: Schedule_Filter[] | undefined;
}

/**
 * The configuration for the files attached to the dashboard snapshot notification sent to
 * subscribers. `data_attachment` describes the underlying data of dashboard widgets attached
 * as data files, and `page_attachment` describes which dashboard pages are included in the
 * attached PDF.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Schedule_Attachment {
  /**
   * The configuration for the underlying data of dashboard widgets attached as tabular data
   * files. If not specified, no tabular data is attached.
   */
  dataAttachment?: Schedule_Attachment_DataAttachment | undefined;
  /**
   * The selection of dashboard pages included in the attached PDF. If not specified, only the
   * first page is included.
   */
  pageAttachment?: Schedule_Attachment_PageAttachment | undefined;
}

/**
 * The configuration for the tabular data files attached to the dashboard snapshot. `widgets`
 * lists the widgets whose data is exported and `file_format` is the output format.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Schedule_Attachment_DataAttachment {
  /**
   * The widgets whose underlying data is exported. At least one widget must be referenced
   * unless `include_applied_filters` is true. The number of widgets per schedule is limited to
   * 5 by default, across all pages. This limit is configurable on the server. Requests that
   * exceed the configured limit are rejected.
   */
  widgets?: Schedule_Attachment_DataAttachment_Widget[] | undefined;
  /**
   * The file format of the exported tabular data files. Required: one of `FILE_FORMAT_CSV`,
   * `FILE_FORMAT_TSV`, or `FILE_FORMAT_EXCEL`.
   */
  fileFormat?: Schedule_Attachment_DataAttachment_FileFormat | undefined;
  /**
   * When true, the dashboard filter values applied when the schedule runs are included
   * alongside the tabular data as an additional attached file.
   */
  includeAppliedFilters?: boolean | undefined;
}

/** Identifies the dashboard widget whose data is attached. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Schedule_Attachment_DataAttachment_Widget {
  /**
   * The URL identifier of the page containing the widget. This is the value of the `name`
   * field of the corresponding entry under `pages` in the serialized dashboard definition.
   */
  pageId?: string | undefined;
  /**
   * The URL identifier of the widget. This is the value of the `name` field of the
   * corresponding widget under that page's `layout` in the serialized dashboard definition.
   */
  widgetId?: string | undefined;
}

/**
 * The selection of dashboard pages included in the attached PDF. `page_selection` chooses
 * between all pages, the first page only, or an explicit subset listed in `page_ids`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Schedule_Attachment_PageAttachment {
  /**
   * How the attached pages are selected. When set to `PAGE_SELECTION_SUBSET`, the pages to
   * include are listed in `page_ids`. If not set, only the first page is attached.
   */
  pageSelection?: Schedule_Attachment_PageAttachment_PageSelection | undefined;
  /**
   * The identifiers of the pages to include in the PDF. Required and non-empty when
   * `page_selection` is `PAGE_SELECTION_SUBSET`, and must be empty otherwise. Each value is the
   * identifier of a page in the dashboard's serialized definition returned by the Get dashboard
   * API (`serialized_dashboard`): the value of the `name` field of an entry under `pages`.
   * At most 15 IDs, the same limit as the dashboard UI. Create and Update reject a longer
   * list, including one returned by Get for a schedule saved outside this API.
   */
  pageIds?: string[] | undefined;
}

/** A value applied to one filter widget on the dashboard when the schedule runs. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Schedule_Filter {
  /**
   * The URL identifier of the page containing the filter widget. This is the value of the `name`
   * field of the corresponding entry under `pages` in the serialized dashboard definition.
   */
  pageId?: string | undefined;
  /**
   * The URL identifier of the filter widget. This is the value of the `name` field of the
   * corresponding widget under that page's `layout` in the serialized dashboard definition.
   */
  widgetId?: string | undefined;
  /**
   * The filter value. The format depends on the filter type:
   * - For text and single-select filters, provide a single value (e.g. `"value"`).
   * - For date and datetime filters, provide the value in ISO 8601 format
   * (e.g. `"2000-01-01T00:00:00"`).
   * - For multi-select filters, provide a JSON array of values (e.g. `"[\"value1\",\"value2\"]"`).
   * - For range and date range filters, provide a JSON object with `start` and `end`
   * (e.g. `"{\"start\":\"1\",\"end\":\"10\"}"`).
   */
  value?: string | undefined;
  /** When true, the filter excludes the given values instead of including them. */
  isExclude?: boolean | undefined;
}

/**
 * A schedule periodically runs a dashboard on a cron cadence. Each run executes the dashboard's
 * queries to refresh its cached data and sends a snapshot of the dashboard to the schedule's
 * subscribers. See [Manage scheduled dashboard updates and subscriptions](https://docs.databricks.com/dashboards/share/schedule-subscribe)
 * for details.
 */
export interface ScheduleCreate {
  /** UUID identifying the schedule. */
  scheduleId?: string | undefined;
  /** UUID identifying the dashboard to which the schedule belongs. */
  dashboardId?: string | undefined;
  /** The cron expression and time zone that define when the schedule runs. */
  cronSchedule?: CronSchedule | undefined;
  /**
   * Whether the schedule is paused. A paused schedule keeps its configuration and subscribers, but
   * the dashboard is not refreshed and no notifications are sent until the schedule is unpaused.
   */
  pauseStatus?: SchedulePauseStatus | undefined;
  /** The name of the schedule, as shown in the dashboard's list of schedules. */
  displayName?: string | undefined;
  /** A timestamp indicating when the schedule was created. */
  createTime?: Temporal.Instant | undefined;
  /** A timestamp indicating when the schedule was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /**
   * The ID of the SQL warehouse that runs the dashboard's queries during scheduled refreshes. If
   * omitted, the warehouse of the published dashboard is used.
   */
  warehouseId?: string | undefined;
  /** Allows users to specify a custom subject line on the email sent to subscribers. */
  customSubject?: string | undefined;
  /**
   * The configuration for the files attached to the dashboard snapshot notification. It
   * controls the underlying data of dashboard widgets that are attached as data files and which
   * pages are included in the attached PDF. If not specified, only the first dashboard page is
   * included in the attached PDF, and no tabular data files are attached.
   */
  attachment?: Schedule_Attachment | undefined;
  /**
   * Dashboard filter values applied during schedule execution.
   * Each entry targets a filter widget by `page_id` and `widget_id`.
   * The limit is server-configured.
   */
  filters?: Schedule_Filter[] | undefined;
}

/**
 * A subscription registers a workspace user or a notification destination as a subscriber of a
 * dashboard schedule. Each time the schedule runs, the subscriber receives a snapshot of the
 * published dashboard, unless the subscription is refresh-only. See
 * [Manage scheduled dashboard updates and subscriptions](https://docs.databricks.com/dashboards/share/schedule-subscribe).
 */
export interface Subscription {
  /** UUID identifying the subscription. */
  subscriptionId?: string | undefined;
  /** UUID identifying the schedule to which the subscription belongs. */
  scheduleId?: string | undefined;
  /** UUID identifying the dashboard to which the subscription belongs. */
  dashboardId?: string | undefined;
  /**
   * The subscriber that receives the dashboard snapshot. Exactly one of `user_subscriber` and
   * `destination_subscriber` must be set.
   */
  subscriber?: Subscription_Subscriber | undefined;
  /** UserId of the user who adds subscribers (users or notification destinations) to the dashboard's schedule. */
  createdByUserId?: bigint | undefined;
  /**
   * The etag of the subscription. It must be left empty on create. It can be passed as the `etag`
   * parameter of the delete method to make sure the subscription has not changed since it was read.
   */
  etag?: string | undefined;
  /** A timestamp indicating when the subscription was created. */
  createTime?: Temporal.Instant | undefined;
  /** A timestamp indicating when the subscription was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /**
   * Whether the subscription is refresh-only. When true, each scheduled run refreshes the dashboard
   * data for the subscriber without sending a notification. Defaults to false. Refresh-only
   * subscriptions are only allowed on dashboards published without embedded credentials.
   */
  skipNotify?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Subscription_Subscriber {
  /** The workspace user who receives the subscription. */
  userSubscriber?: Subscription_Subscriber_User | undefined;
  /**
   * The notification destination that receives the subscription, such as an email list or a
   * Slack or Microsoft Teams channel. Workspace admins configure notification destinations.
   */
  destinationSubscriber?: Subscription_Subscriber_Destination | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Subscription_Subscriber_Destination {
  /**
   * The UUID of the notification destination that receives the subscription, as returned by the
   * [Notification Destinations API](https://docs.databricks.com/api/workspace/notificationdestinations).
   */
  destinationId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface Subscription_Subscriber_User {
  /**
   * The ID of the workspace user who receives the subscription, as returned by the
   * [Workspace Users API](https://docs.databricks.com/api/workspace/users).
   */
  userId?: bigint | undefined;
}

/**
 * A subscription registers a workspace user or a notification destination as a subscriber of a
 * dashboard schedule. Each time the schedule runs, the subscriber receives a snapshot of the
 * published dashboard, unless the subscription is refresh-only. See
 * [Manage scheduled dashboard updates and subscriptions](https://docs.databricks.com/dashboards/share/schedule-subscribe).
 */
export interface SubscriptionCreate {
  /** UUID identifying the subscription. */
  subscriptionId?: string | undefined;
  /** UUID identifying the schedule to which the subscription belongs. */
  scheduleId?: string | undefined;
  /** UUID identifying the dashboard to which the subscription belongs. */
  dashboardId?: string | undefined;
  /**
   * The subscriber that receives the dashboard snapshot. Exactly one of `user_subscriber` and
   * `destination_subscriber` must be set.
   */
  subscriber?: Subscription_Subscriber | undefined;
  /** UserId of the user who adds subscribers (users or notification destinations) to the dashboard's schedule. */
  createdByUserId?: bigint | undefined;
  /** A timestamp indicating when the subscription was created. */
  createTime?: Temporal.Instant | undefined;
  /** A timestamp indicating when the subscription was last updated. */
  updateTime?: Temporal.Instant | undefined;
  /**
   * Whether the subscription is refresh-only. When true, each scheduled run refreshes the dashboard
   * data for the subscriber without sending a notification. Defaults to false. Refresh-only
   * subscriptions are only allowed on dashboards published without embedded credentials.
   */
  skipNotify?: boolean | undefined;
}

export interface TrashDashboardRequest {
  /** UUID identifying the dashboard. */
  dashboardId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface TrashDashboardResponse {}

export interface UnpublishDashboardRequest {
  /** UUID identifying the published dashboard. */
  dashboardId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UnpublishDashboardResponse {}

export interface UpdateDashboardRequest {
  dashboard?: Dashboard | undefined;
  /**
   * Sets the default catalog for all datasets in this dashboard.
   * Does not impact table references that use fully qualified catalog names (ex: samples.nyctaxi.trips).
   * Leave blank to keep each dataset’s existing configuration.
   */
  datasetCatalog?: string | undefined;
  /**
   * Sets the default schema for all datasets in this dashboard.
   * Does not impact table references that use fully qualified schema names (ex: nyctaxi.trips).
   * Leave blank to keep each dataset’s existing configuration.
   */
  datasetSchema?: string | undefined;
}

export interface UpdateScheduleRequest {
  /** The schedule to update. */
  schedule?: Schedule | undefined;
}

export const unmarshalAuthorizationDetailsSchema: z.ZodType<AuthorizationDetails> =
  z
    .object({
      type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      resource_legacy_acl_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      grant_rules: z
        .array(z.lazy(() => unmarshalAuthorizationDetails_GrantRuleSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      type: d.type,
      resourceName: d.resource_name,
      resourceLegacyAclPath: d.resource_legacy_acl_path,
      grantRules: d.grant_rules,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalAuthorizationDetails_GrantRuleSchema: z.ZodType<AuthorizationDetails_GrantRule> =
  z
    .object({
      permission_set: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      permissionSet: d.permission_set,
    }));

export const unmarshalCreateDashboardRequestSchema: z.ZodType<CreateDashboardRequest> =
  z
    .object({
      dashboard: z
        .lazy(() => unmarshalDashboardCreateSchema)
        .nullish()
        .transform(v => v ?? undefined),
      dataset_catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dataset_schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dashboard: d.dashboard,
      datasetCatalog: d.dataset_catalog,
      datasetSchema: d.dataset_schema,
    }));

export const unmarshalCreateScheduleRequestSchema: z.ZodType<CreateScheduleRequest> =
  z
    .object({
      schedule: z
        .lazy(() => unmarshalScheduleCreateSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      schedule: d.schedule,
    }));

export const unmarshalCreateSubscriptionRequestSchema: z.ZodType<CreateSubscriptionRequest> =
  z
    .object({
      subscription: z
        .lazy(() => unmarshalSubscriptionCreateSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      subscription: d.subscription,
    }));

export const unmarshalCronScheduleSchema: z.ZodType<CronSchedule> = z
  .object({
    quartz_cron_expression: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    timezone_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    quartzCronExpression: d.quartz_cron_expression,
    timezoneId: d.timezone_id,
  }));

export const unmarshalDashboardSchema: z.ZodType<Dashboard> = z
  .object({
    dashboard_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    path: z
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
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    serialized_dashboard: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    lifecycle_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    dashboardId: d.dashboard_id,
    displayName: d.display_name,
    path: d.path,
    createTime: d.create_time,
    updateTime: d.update_time,
    warehouseId: d.warehouse_id,
    etag: d.etag,
    serializedDashboard: d.serialized_dashboard,
    lifecycleState: d.lifecycle_state,
    parentPath: d.parent_path,
  }));

export const unmarshalDashboardCreateSchema: z.ZodType<DashboardCreate> = z
  .object({
    dashboard_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    path: z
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
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    serialized_dashboard: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    lifecycle_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    dashboardId: d.dashboard_id,
    displayName: d.display_name,
    path: d.path,
    createTime: d.create_time,
    updateTime: d.update_time,
    warehouseId: d.warehouse_id,
    serializedDashboard: d.serialized_dashboard,
    lifecycleState: d.lifecycle_state,
    parentPath: d.parent_path,
  }));

export const unmarshalDeleteScheduleRequestSchema: z.ZodType<DeleteScheduleRequest> =
  z
    .object({
      schedule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scheduleId: d.schedule_id,
      dashboardId: d.dashboard_id,
      etag: d.etag,
    }));

export const unmarshalDeleteSubscriptionRequestSchema: z.ZodType<DeleteSubscriptionRequest> =
  z
    .object({
      subscription_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schedule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      subscriptionId: d.subscription_id,
      scheduleId: d.schedule_id,
      dashboardId: d.dashboard_id,
      etag: d.etag,
    }));

export const unmarshalGetDashboardRequestSchema: z.ZodType<GetDashboardRequest> =
  z
    .object({
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dashboardId: d.dashboard_id,
    }));

export const unmarshalGetPublishedDashboardRequestSchema: z.ZodType<GetPublishedDashboardRequest> =
  z
    .object({
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dashboardId: d.dashboard_id,
    }));

export const unmarshalGetPublishedDashboardTokenInfoRequestSchema: z.ZodType<GetPublishedDashboardTokenInfoRequest> =
  z
    .object({
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      external_value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      external_viewer_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      serving_endpoint_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dashboardId: d.dashboard_id,
      externalValue: d.external_value,
      externalViewerId: d.external_viewer_id,
      servingEndpointIds: d.serving_endpoint_ids,
    }));

export const unmarshalGetPublishedDashboardTokenInfoResponseSchema: z.ZodType<GetPublishedDashboardTokenInfoResponse> =
  z
    .object({
      custom_claim: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      authorization_details: z
        .array(z.lazy(() => unmarshalAuthorizationDetailsSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      customClaim: d.custom_claim,
      scope: d.scope,
      authorizationDetails: d.authorization_details,
    }));

export const unmarshalGetScheduleRequestSchema: z.ZodType<GetScheduleRequest> =
  z
    .object({
      schedule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      scheduleId: d.schedule_id,
      dashboardId: d.dashboard_id,
    }));

export const unmarshalGetSubscriptionRequestSchema: z.ZodType<GetSubscriptionRequest> =
  z
    .object({
      subscription_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schedule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      subscriptionId: d.subscription_id,
      scheduleId: d.schedule_id,
      dashboardId: d.dashboard_id,
    }));

export const unmarshalListDashboardsRequestSchema: z.ZodType<ListDashboardsRequest> =
  z
    .object({
      page_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      show_trashed: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      view: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageSize: d.page_size,
      pageToken: d.page_token,
      showTrashed: d.show_trashed,
      view: d.view,
    }));

export const unmarshalListDashboardsResponseSchema: z.ZodType<ListDashboardsResponse> =
  z
    .object({
      dashboards: z
        .array(z.lazy(() => unmarshalDashboardSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dashboards: d.dashboards,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSchedulesRequestSchema: z.ZodType<ListSchedulesRequest> =
  z
    .object({
      dashboard_id: z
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
      dashboardId: d.dashboard_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListSchedulesResponseSchema: z.ZodType<ListSchedulesResponse> =
  z
    .object({
      schedules: z
        .array(z.lazy(() => unmarshalScheduleSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      schedules: d.schedules,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSubscriptionsRequestSchema: z.ZodType<ListSubscriptionsRequest> =
  z
    .object({
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schedule_id: z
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
      dashboardId: d.dashboard_id,
      scheduleId: d.schedule_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListSubscriptionsResponseSchema: z.ZodType<ListSubscriptionsResponse> =
  z
    .object({
      subscriptions: z
        .array(z.lazy(() => unmarshalSubscriptionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      subscriptions: d.subscriptions,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalMigrateDashboardRequestSchema: z.ZodType<MigrateDashboardRequest> =
  z
    .object({
      source_dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parent_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      update_parameter_syntax: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sourceDashboardId: d.source_dashboard_id,
      displayName: d.display_name,
      parentPath: d.parent_path,
      updateParameterSyntax: d.update_parameter_syntax,
    }));

export const unmarshalPublishDashboardRequestSchema: z.ZodType<PublishDashboardRequest> =
  z
    .object({
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      embed_credentials: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dashboardId: d.dashboard_id,
      embedCredentials: d.embed_credentials,
      warehouseId: d.warehouse_id,
    }));

export const unmarshalPublishedDashboardSchema: z.ZodType<PublishedDashboard> =
  z
    .object({
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      warehouse_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      embed_credentials: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      revision_create_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      displayName: d.display_name,
      warehouseId: d.warehouse_id,
      embedCredentials: d.embed_credentials,
      revisionCreateTime: d.revision_create_time,
    }));

export const unmarshalRevertDashboardRequestSchema: z.ZodType<RevertDashboardRequest> =
  z
    .object({
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dashboardId: d.dashboard_id,
      etag: d.etag,
    }));

export const unmarshalRevertDashboardResponseSchema: z.ZodType<RevertDashboardResponse> =
  z
    .object({
      dashboard: z
        .lazy(() => unmarshalDashboardSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dashboard: d.dashboard,
    }));

export const unmarshalScheduleSchema: z.ZodType<Schedule> = z
  .object({
    schedule_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dashboard_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cron_schedule: z
      .lazy(() => unmarshalCronScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    pause_status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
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
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    custom_subject: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    attachment: z
      .lazy(() => unmarshalSchedule_AttachmentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    filters: z
      .array(z.lazy(() => unmarshalSchedule_FilterSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    scheduleId: d.schedule_id,
    dashboardId: d.dashboard_id,
    cronSchedule: d.cron_schedule,
    pauseStatus: d.pause_status,
    displayName: d.display_name,
    etag: d.etag,
    createTime: d.create_time,
    updateTime: d.update_time,
    warehouseId: d.warehouse_id,
    customSubject: d.custom_subject,
    attachment: d.attachment,
    filters: d.filters,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSchedule_AttachmentSchema: z.ZodType<Schedule_Attachment> =
  z
    .object({
      data_attachment: z
        .lazy(() => unmarshalSchedule_Attachment_DataAttachmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      page_attachment: z
        .lazy(() => unmarshalSchedule_Attachment_PageAttachmentSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dataAttachment: d.data_attachment,
      pageAttachment: d.page_attachment,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSchedule_Attachment_DataAttachmentSchema: z.ZodType<Schedule_Attachment_DataAttachment> =
  z
    .object({
      widgets: z
        .array(
          z.lazy(() => unmarshalSchedule_Attachment_DataAttachment_WidgetSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      file_format: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_applied_filters: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      widgets: d.widgets,
      fileFormat: d.file_format,
      includeAppliedFilters: d.include_applied_filters,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSchedule_Attachment_DataAttachment_WidgetSchema: z.ZodType<Schedule_Attachment_DataAttachment_Widget> =
  z
    .object({
      page_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      widget_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageId: d.page_id,
      widgetId: d.widget_id,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSchedule_Attachment_PageAttachmentSchema: z.ZodType<Schedule_Attachment_PageAttachment> =
  z
    .object({
      page_selection: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageSelection: d.page_selection,
      pageIds: d.page_ids,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSchedule_FilterSchema: z.ZodType<Schedule_Filter> = z
  .object({
    page_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    widget_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    is_exclude: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    pageId: d.page_id,
    widgetId: d.widget_id,
    value: d.value,
    isExclude: d.is_exclude,
  }));

export const unmarshalScheduleCreateSchema: z.ZodType<ScheduleCreate> = z
  .object({
    schedule_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dashboard_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cron_schedule: z
      .lazy(() => unmarshalCronScheduleSchema)
      .nullish()
      .transform(v => v ?? undefined),
    pause_status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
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
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    custom_subject: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    attachment: z
      .lazy(() => unmarshalSchedule_AttachmentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    filters: z
      .array(z.lazy(() => unmarshalSchedule_FilterSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    scheduleId: d.schedule_id,
    dashboardId: d.dashboard_id,
    cronSchedule: d.cron_schedule,
    pauseStatus: d.pause_status,
    displayName: d.display_name,
    createTime: d.create_time,
    updateTime: d.update_time,
    warehouseId: d.warehouse_id,
    customSubject: d.custom_subject,
    attachment: d.attachment,
    filters: d.filters,
  }));

export const unmarshalSubscriptionSchema: z.ZodType<Subscription> = z
  .object({
    subscription_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schedule_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dashboard_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subscriber: z
      .lazy(() => unmarshalSubscription_SubscriberSchema)
      .nullish()
      .transform(v => v ?? undefined),
    created_by_user_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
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
    skip_notify: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    subscriptionId: d.subscription_id,
    scheduleId: d.schedule_id,
    dashboardId: d.dashboard_id,
    subscriber: d.subscriber,
    createdByUserId: d.created_by_user_id,
    etag: d.etag,
    createTime: d.create_time,
    updateTime: d.update_time,
    skipNotify: d.skip_notify,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSubscription_SubscriberSchema: z.ZodType<Subscription_Subscriber> =
  z
    .object({
      user_subscriber: z
        .lazy(() => unmarshalSubscription_Subscriber_UserSchema)
        .nullish()
        .transform(v => v ?? undefined),
      destination_subscriber: z
        .lazy(() => unmarshalSubscription_Subscriber_DestinationSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      userSubscriber: d.user_subscriber,
      destinationSubscriber: d.destination_subscriber,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSubscription_Subscriber_DestinationSchema: z.ZodType<Subscription_Subscriber_Destination> =
  z
    .object({
      destination_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      destinationId: d.destination_id,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalSubscription_Subscriber_UserSchema: z.ZodType<Subscription_Subscriber_User> =
  z
    .object({
      user_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      userId: d.user_id,
    }));

export const unmarshalSubscriptionCreateSchema: z.ZodType<SubscriptionCreate> =
  z
    .object({
      subscription_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schedule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      subscriber: z
        .lazy(() => unmarshalSubscription_SubscriberSchema)
        .nullish()
        .transform(v => v ?? undefined),
      created_by_user_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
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
      skip_notify: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      subscriptionId: d.subscription_id,
      scheduleId: d.schedule_id,
      dashboardId: d.dashboard_id,
      subscriber: d.subscriber,
      createdByUserId: d.created_by_user_id,
      createTime: d.create_time,
      updateTime: d.update_time,
      skipNotify: d.skip_notify,
    }));

export const unmarshalTrashDashboardRequestSchema: z.ZodType<TrashDashboardRequest> =
  z
    .object({
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dashboardId: d.dashboard_id,
    }));

export const unmarshalTrashDashboardResponseSchema: z.ZodType<TrashDashboardResponse> =
  z.object({});

export const unmarshalUnpublishDashboardRequestSchema: z.ZodType<UnpublishDashboardRequest> =
  z
    .object({
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dashboardId: d.dashboard_id,
    }));

export const unmarshalUnpublishDashboardResponseSchema: z.ZodType<UnpublishDashboardResponse> =
  z.object({});

export const unmarshalUpdateDashboardRequestSchema: z.ZodType<UpdateDashboardRequest> =
  z
    .object({
      dashboard: z
        .lazy(() => unmarshalDashboardSchema)
        .nullish()
        .transform(v => v ?? undefined),
      dataset_catalog: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      dataset_schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      dashboard: d.dashboard,
      datasetCatalog: d.dataset_catalog,
      datasetSchema: d.dataset_schema,
    }));

export const unmarshalUpdateScheduleRequestSchema: z.ZodType<UpdateScheduleRequest> =
  z
    .object({
      schedule: z
        .lazy(() => unmarshalScheduleSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      schedule: d.schedule,
    }));

export const marshalAuthorizationDetailsSchema: z.ZodType = z
  .object({
    type: z.string().optional(),
    resourceName: z.string().optional(),
    resourceLegacyAclPath: z.string().optional(),
    grantRules: z
      .array(z.lazy(() => marshalAuthorizationDetails_GrantRuleSchema))
      .optional(),
  })
  .transform(d => ({
    type: d.type,
    resource_name: d.resourceName,
    resource_legacy_acl_path: d.resourceLegacyAclPath,
    grant_rules: d.grantRules,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalAuthorizationDetails_GrantRuleSchema: z.ZodType = z
  .object({
    permissionSet: z.string().optional(),
  })
  .transform(d => ({
    permission_set: d.permissionSet,
  }));

export const marshalCreateDashboardRequestSchema: z.ZodType = z
  .object({
    dashboard: z.lazy(() => marshalDashboardCreateSchema).optional(),
    datasetCatalog: z.string().optional(),
    datasetSchema: z.string().optional(),
  })
  .transform(d => ({
    dashboard: d.dashboard,
    dataset_catalog: d.datasetCatalog,
    dataset_schema: d.datasetSchema,
  }));

export const marshalCreateScheduleRequestSchema: z.ZodType = z
  .object({
    schedule: z.lazy(() => marshalScheduleCreateSchema).optional(),
  })
  .transform(d => ({
    schedule: d.schedule,
  }));

export const marshalCreateSubscriptionRequestSchema: z.ZodType = z
  .object({
    subscription: z.lazy(() => marshalSubscriptionCreateSchema).optional(),
  })
  .transform(d => ({
    subscription: d.subscription,
  }));

export const marshalCronScheduleSchema: z.ZodType = z
  .object({
    quartzCronExpression: z.string().optional(),
    timezoneId: z.string().optional(),
  })
  .transform(d => ({
    quartz_cron_expression: d.quartzCronExpression,
    timezone_id: d.timezoneId,
  }));

export const marshalDashboardSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
    displayName: z.string().optional(),
    path: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    warehouseId: z.string().optional(),
    etag: z.string().optional(),
    serializedDashboard: z.string().optional(),
    lifecycleState: z.string().optional(),
    parentPath: z.string().optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
    display_name: d.displayName,
    path: d.path,
    create_time: d.createTime,
    update_time: d.updateTime,
    warehouse_id: d.warehouseId,
    etag: d.etag,
    serialized_dashboard: d.serializedDashboard,
    lifecycle_state: d.lifecycleState,
    parent_path: d.parentPath,
  }));

export const marshalDashboardCreateSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
    displayName: z.string().optional(),
    path: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    warehouseId: z.string().optional(),
    serializedDashboard: z.string().optional(),
    lifecycleState: z.string().optional(),
    parentPath: z.string().optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
    display_name: d.displayName,
    path: d.path,
    create_time: d.createTime,
    update_time: d.updateTime,
    warehouse_id: d.warehouseId,
    serialized_dashboard: d.serializedDashboard,
    lifecycle_state: d.lifecycleState,
    parent_path: d.parentPath,
  }));

export const marshalDeleteScheduleRequestSchema: z.ZodType = z
  .object({
    scheduleId: z.string().optional(),
    dashboardId: z.string().optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    schedule_id: d.scheduleId,
    dashboard_id: d.dashboardId,
    etag: d.etag,
  }));

export const marshalDeleteSubscriptionRequestSchema: z.ZodType = z
  .object({
    subscriptionId: z.string().optional(),
    scheduleId: z.string().optional(),
    dashboardId: z.string().optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    subscription_id: d.subscriptionId,
    schedule_id: d.scheduleId,
    dashboard_id: d.dashboardId,
    etag: d.etag,
  }));

export const marshalGetDashboardRequestSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
  }));

export const marshalGetPublishedDashboardRequestSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
  }));

export const marshalGetPublishedDashboardTokenInfoRequestSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
    externalValue: z.string().optional(),
    externalViewerId: z.string().optional(),
    servingEndpointIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
    external_value: d.externalValue,
    external_viewer_id: d.externalViewerId,
    serving_endpoint_ids: d.servingEndpointIds,
  }));

export const marshalGetPublishedDashboardTokenInfoResponseSchema: z.ZodType = z
  .object({
    customClaim: z.string().optional(),
    scope: z.string().optional(),
    authorizationDetails: z
      .array(z.lazy(() => marshalAuthorizationDetailsSchema))
      .optional(),
  })
  .transform(d => ({
    custom_claim: d.customClaim,
    scope: d.scope,
    authorization_details: d.authorizationDetails,
  }));

export const marshalGetScheduleRequestSchema: z.ZodType = z
  .object({
    scheduleId: z.string().optional(),
    dashboardId: z.string().optional(),
  })
  .transform(d => ({
    schedule_id: d.scheduleId,
    dashboard_id: d.dashboardId,
  }));

export const marshalGetSubscriptionRequestSchema: z.ZodType = z
  .object({
    subscriptionId: z.string().optional(),
    scheduleId: z.string().optional(),
    dashboardId: z.string().optional(),
  })
  .transform(d => ({
    subscription_id: d.subscriptionId,
    schedule_id: d.scheduleId,
    dashboard_id: d.dashboardId,
  }));

export const marshalListDashboardsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    showTrashed: z.boolean().optional(),
    view: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
    show_trashed: d.showTrashed,
    view: d.view,
  }));

export const marshalListDashboardsResponseSchema: z.ZodType = z
  .object({
    dashboards: z.array(z.lazy(() => marshalDashboardSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    dashboards: d.dashboards,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSchedulesRequestSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListSchedulesResponseSchema: z.ZodType = z
  .object({
    schedules: z.array(z.lazy(() => marshalScheduleSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    schedules: d.schedules,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSubscriptionsRequestSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
    scheduleId: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
    schedule_id: d.scheduleId,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListSubscriptionsResponseSchema: z.ZodType = z
  .object({
    subscriptions: z.array(z.lazy(() => marshalSubscriptionSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    subscriptions: d.subscriptions,
    next_page_token: d.nextPageToken,
  }));

export const marshalMigrateDashboardRequestSchema: z.ZodType = z
  .object({
    sourceDashboardId: z.string().optional(),
    displayName: z.string().optional(),
    parentPath: z.string().optional(),
    updateParameterSyntax: z.boolean().optional(),
  })
  .transform(d => ({
    source_dashboard_id: d.sourceDashboardId,
    display_name: d.displayName,
    parent_path: d.parentPath,
    update_parameter_syntax: d.updateParameterSyntax,
  }));

export const marshalPublishDashboardRequestSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
    embedCredentials: z.boolean().optional(),
    warehouseId: z.string().optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
    embed_credentials: d.embedCredentials,
    warehouse_id: d.warehouseId,
  }));

export const marshalPublishedDashboardSchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    warehouseId: z.string().optional(),
    embedCredentials: z.boolean().optional(),
    revisionCreateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    display_name: d.displayName,
    warehouse_id: d.warehouseId,
    embed_credentials: d.embedCredentials,
    revision_create_time: d.revisionCreateTime,
  }));

export const marshalRevertDashboardRequestSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
    etag: d.etag,
  }));

export const marshalRevertDashboardResponseSchema: z.ZodType = z
  .object({
    dashboard: z.lazy(() => marshalDashboardSchema).optional(),
  })
  .transform(d => ({
    dashboard: d.dashboard,
  }));

export const marshalScheduleSchema: z.ZodType = z
  .object({
    scheduleId: z.string().optional(),
    dashboardId: z.string().optional(),
    cronSchedule: z.lazy(() => marshalCronScheduleSchema).optional(),
    pauseStatus: z.string().optional(),
    displayName: z.string().optional(),
    etag: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    warehouseId: z.string().optional(),
    customSubject: z.string().optional(),
    attachment: z.lazy(() => marshalSchedule_AttachmentSchema).optional(),
    filters: z.array(z.lazy(() => marshalSchedule_FilterSchema)).optional(),
  })
  .transform(d => ({
    schedule_id: d.scheduleId,
    dashboard_id: d.dashboardId,
    cron_schedule: d.cronSchedule,
    pause_status: d.pauseStatus,
    display_name: d.displayName,
    etag: d.etag,
    create_time: d.createTime,
    update_time: d.updateTime,
    warehouse_id: d.warehouseId,
    custom_subject: d.customSubject,
    attachment: d.attachment,
    filters: d.filters,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSchedule_AttachmentSchema: z.ZodType = z
  .object({
    dataAttachment: z
      .lazy(() => marshalSchedule_Attachment_DataAttachmentSchema)
      .optional(),
    pageAttachment: z
      .lazy(() => marshalSchedule_Attachment_PageAttachmentSchema)
      .optional(),
  })
  .transform(d => ({
    data_attachment: d.dataAttachment,
    page_attachment: d.pageAttachment,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSchedule_Attachment_DataAttachmentSchema: z.ZodType = z
  .object({
    widgets: z
      .array(
        z.lazy(() => marshalSchedule_Attachment_DataAttachment_WidgetSchema)
      )
      .optional(),
    fileFormat: z.string().optional(),
    includeAppliedFilters: z.boolean().optional(),
  })
  .transform(d => ({
    widgets: d.widgets,
    file_format: d.fileFormat,
    include_applied_filters: d.includeAppliedFilters,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSchedule_Attachment_DataAttachment_WidgetSchema: z.ZodType =
  z
    .object({
      pageId: z.string().optional(),
      widgetId: z.string().optional(),
    })
    .transform(d => ({
      page_id: d.pageId,
      widget_id: d.widgetId,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSchedule_Attachment_PageAttachmentSchema: z.ZodType = z
  .object({
    pageSelection: z.string().optional(),
    pageIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    page_selection: d.pageSelection,
    page_ids: d.pageIds,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSchedule_FilterSchema: z.ZodType = z
  .object({
    pageId: z.string().optional(),
    widgetId: z.string().optional(),
    value: z.string().optional(),
    isExclude: z.boolean().optional(),
  })
  .transform(d => ({
    page_id: d.pageId,
    widget_id: d.widgetId,
    value: d.value,
    is_exclude: d.isExclude,
  }));

export const marshalScheduleCreateSchema: z.ZodType = z
  .object({
    scheduleId: z.string().optional(),
    dashboardId: z.string().optional(),
    cronSchedule: z.lazy(() => marshalCronScheduleSchema).optional(),
    pauseStatus: z.string().optional(),
    displayName: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    warehouseId: z.string().optional(),
    customSubject: z.string().optional(),
    attachment: z.lazy(() => marshalSchedule_AttachmentSchema).optional(),
    filters: z.array(z.lazy(() => marshalSchedule_FilterSchema)).optional(),
  })
  .transform(d => ({
    schedule_id: d.scheduleId,
    dashboard_id: d.dashboardId,
    cron_schedule: d.cronSchedule,
    pause_status: d.pauseStatus,
    display_name: d.displayName,
    create_time: d.createTime,
    update_time: d.updateTime,
    warehouse_id: d.warehouseId,
    custom_subject: d.customSubject,
    attachment: d.attachment,
    filters: d.filters,
  }));

export const marshalSubscriptionSchema: z.ZodType = z
  .object({
    subscriptionId: z.string().optional(),
    scheduleId: z.string().optional(),
    dashboardId: z.string().optional(),
    subscriber: z.lazy(() => marshalSubscription_SubscriberSchema).optional(),
    createdByUserId: z.bigint().optional(),
    etag: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    skipNotify: z.boolean().optional(),
  })
  .transform(d => ({
    subscription_id: d.subscriptionId,
    schedule_id: d.scheduleId,
    dashboard_id: d.dashboardId,
    subscriber: d.subscriber,
    created_by_user_id: d.createdByUserId,
    etag: d.etag,
    create_time: d.createTime,
    update_time: d.updateTime,
    skip_notify: d.skipNotify,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSubscription_SubscriberSchema: z.ZodType = z
  .object({
    userSubscriber: z
      .lazy(() => marshalSubscription_Subscriber_UserSchema)
      .optional(),
    destinationSubscriber: z
      .lazy(() => marshalSubscription_Subscriber_DestinationSchema)
      .optional(),
  })
  .transform(d => ({
    user_subscriber: d.userSubscriber,
    destination_subscriber: d.destinationSubscriber,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSubscription_Subscriber_DestinationSchema: z.ZodType = z
  .object({
    destinationId: z.string().optional(),
  })
  .transform(d => ({
    destination_id: d.destinationId,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalSubscription_Subscriber_UserSchema: z.ZodType = z
  .object({
    userId: z.bigint().optional(),
  })
  .transform(d => ({
    user_id: d.userId,
  }));

export const marshalSubscriptionCreateSchema: z.ZodType = z
  .object({
    subscriptionId: z.string().optional(),
    scheduleId: z.string().optional(),
    dashboardId: z.string().optional(),
    subscriber: z.lazy(() => marshalSubscription_SubscriberSchema).optional(),
    createdByUserId: z.bigint().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    skipNotify: z.boolean().optional(),
  })
  .transform(d => ({
    subscription_id: d.subscriptionId,
    schedule_id: d.scheduleId,
    dashboard_id: d.dashboardId,
    subscriber: d.subscriber,
    created_by_user_id: d.createdByUserId,
    create_time: d.createTime,
    update_time: d.updateTime,
    skip_notify: d.skipNotify,
  }));

export const marshalTrashDashboardRequestSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
  }));

export const marshalTrashDashboardResponseSchema: z.ZodType = z.object({});

export const marshalUnpublishDashboardRequestSchema: z.ZodType = z
  .object({
    dashboardId: z.string().optional(),
  })
  .transform(d => ({
    dashboard_id: d.dashboardId,
  }));

export const marshalUnpublishDashboardResponseSchema: z.ZodType = z.object({});

export const marshalUpdateDashboardRequestSchema: z.ZodType = z
  .object({
    dashboard: z.lazy(() => marshalDashboardSchema).optional(),
    datasetCatalog: z.string().optional(),
    datasetSchema: z.string().optional(),
  })
  .transform(d => ({
    dashboard: d.dashboard,
    dataset_catalog: d.datasetCatalog,
    dataset_schema: d.datasetSchema,
  }));

export const marshalUpdateScheduleRequestSchema: z.ZodType = z
  .object({
    schedule: z.lazy(() => marshalScheduleSchema).optional(),
  })
  .transform(d => ({
    schedule: d.schedule,
  }));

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

/** Converts AuthorizationDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AuthorizationDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: AuthorizationDetails): string =>
    jsonBigint.stringify(marshalAuthorizationDetailsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AuthorizationDetails =>
    unmarshalAuthorizationDetailsSchema.parse(parseJson(json)),
};

/** Converts AuthorizationDetails_GrantRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AuthorizationDetails_GrantRule = {
  /** Returns the JSON of the message. */
  toJson: (message: AuthorizationDetails_GrantRule): string =>
    jsonBigint.stringify(
      marshalAuthorizationDetails_GrantRuleSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AuthorizationDetails_GrantRule =>
    unmarshalAuthorizationDetails_GrantRuleSchema.parse(parseJson(json)),
};

/** Converts CreateDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateDashboardRequest): string =>
    jsonBigint.stringify(marshalCreateDashboardRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateDashboardRequest =>
    unmarshalCreateDashboardRequestSchema.parse(parseJson(json)),
};

/** Converts CreateScheduleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateScheduleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateScheduleRequest): string =>
    jsonBigint.stringify(marshalCreateScheduleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateScheduleRequest =>
    unmarshalCreateScheduleRequestSchema.parse(parseJson(json)),
};

/** Converts CreateSubscriptionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateSubscriptionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateSubscriptionRequest): string =>
    jsonBigint.stringify(marshalCreateSubscriptionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateSubscriptionRequest =>
    unmarshalCreateSubscriptionRequestSchema.parse(parseJson(json)),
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

/** Converts Dashboard messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Dashboard = {
  /** Returns the JSON of the message. */
  toJson: (message: Dashboard): string =>
    jsonBigint.stringify(marshalDashboardSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Dashboard =>
    unmarshalDashboardSchema.parse(parseJson(json)),
};

/** Converts DashboardCreate messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DashboardCreate = {
  /** Returns the JSON of the message. */
  toJson: (message: DashboardCreate): string =>
    jsonBigint.stringify(marshalDashboardCreateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DashboardCreate =>
    unmarshalDashboardCreateSchema.parse(parseJson(json)),
};

/** Converts DeleteScheduleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteScheduleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteScheduleRequest): string =>
    jsonBigint.stringify(marshalDeleteScheduleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteScheduleRequest =>
    unmarshalDeleteScheduleRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSubscriptionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSubscriptionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSubscriptionRequest): string =>
    jsonBigint.stringify(marshalDeleteSubscriptionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSubscriptionRequest =>
    unmarshalDeleteSubscriptionRequestSchema.parse(parseJson(json)),
};

/** Converts GetDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetDashboardRequest): string =>
    jsonBigint.stringify(marshalGetDashboardRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetDashboardRequest =>
    unmarshalGetDashboardRequestSchema.parse(parseJson(json)),
};

/** Converts GetPublishedDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPublishedDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPublishedDashboardRequest): string =>
    jsonBigint.stringify(
      marshalGetPublishedDashboardRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPublishedDashboardRequest =>
    unmarshalGetPublishedDashboardRequestSchema.parse(parseJson(json)),
};

/** Converts GetPublishedDashboardTokenInfoRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPublishedDashboardTokenInfoRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPublishedDashboardTokenInfoRequest): string =>
    jsonBigint.stringify(
      marshalGetPublishedDashboardTokenInfoRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPublishedDashboardTokenInfoRequest =>
    unmarshalGetPublishedDashboardTokenInfoRequestSchema.parse(parseJson(json)),
};

/** Converts GetPublishedDashboardTokenInfoResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPublishedDashboardTokenInfoResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPublishedDashboardTokenInfoResponse): string =>
    jsonBigint.stringify(
      marshalGetPublishedDashboardTokenInfoResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPublishedDashboardTokenInfoResponse =>
    unmarshalGetPublishedDashboardTokenInfoResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetScheduleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetScheduleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetScheduleRequest): string =>
    jsonBigint.stringify(marshalGetScheduleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetScheduleRequest =>
    unmarshalGetScheduleRequestSchema.parse(parseJson(json)),
};

/** Converts GetSubscriptionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSubscriptionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSubscriptionRequest): string =>
    jsonBigint.stringify(marshalGetSubscriptionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSubscriptionRequest =>
    unmarshalGetSubscriptionRequestSchema.parse(parseJson(json)),
};

/** Converts ListDashboardsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDashboardsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDashboardsRequest): string =>
    jsonBigint.stringify(marshalListDashboardsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDashboardsRequest =>
    unmarshalListDashboardsRequestSchema.parse(parseJson(json)),
};

/** Converts ListDashboardsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDashboardsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDashboardsResponse): string =>
    jsonBigint.stringify(marshalListDashboardsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDashboardsResponse =>
    unmarshalListDashboardsResponseSchema.parse(parseJson(json)),
};

/** Converts ListSchedulesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSchedulesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSchedulesRequest): string =>
    jsonBigint.stringify(marshalListSchedulesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSchedulesRequest =>
    unmarshalListSchedulesRequestSchema.parse(parseJson(json)),
};

/** Converts ListSchedulesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSchedulesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSchedulesResponse): string =>
    jsonBigint.stringify(marshalListSchedulesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSchedulesResponse =>
    unmarshalListSchedulesResponseSchema.parse(parseJson(json)),
};

/** Converts ListSubscriptionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSubscriptionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSubscriptionsRequest): string =>
    jsonBigint.stringify(marshalListSubscriptionsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSubscriptionsRequest =>
    unmarshalListSubscriptionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSubscriptionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSubscriptionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSubscriptionsResponse): string =>
    jsonBigint.stringify(marshalListSubscriptionsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSubscriptionsResponse =>
    unmarshalListSubscriptionsResponseSchema.parse(parseJson(json)),
};

/** Converts MigrateDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MigrateDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: MigrateDashboardRequest): string =>
    jsonBigint.stringify(marshalMigrateDashboardRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MigrateDashboardRequest =>
    unmarshalMigrateDashboardRequestSchema.parse(parseJson(json)),
};

/** Converts PublishDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PublishDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PublishDashboardRequest): string =>
    jsonBigint.stringify(marshalPublishDashboardRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PublishDashboardRequest =>
    unmarshalPublishDashboardRequestSchema.parse(parseJson(json)),
};

/** Converts PublishedDashboard messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PublishedDashboard = {
  /** Returns the JSON of the message. */
  toJson: (message: PublishedDashboard): string =>
    jsonBigint.stringify(marshalPublishedDashboardSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PublishedDashboard =>
    unmarshalPublishedDashboardSchema.parse(parseJson(json)),
};

/** Converts RevertDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RevertDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RevertDashboardRequest): string =>
    jsonBigint.stringify(marshalRevertDashboardRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RevertDashboardRequest =>
    unmarshalRevertDashboardRequestSchema.parse(parseJson(json)),
};

/** Converts RevertDashboardResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RevertDashboardResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RevertDashboardResponse): string =>
    jsonBigint.stringify(marshalRevertDashboardResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RevertDashboardResponse =>
    unmarshalRevertDashboardResponseSchema.parse(parseJson(json)),
};

/** Converts Schedule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Schedule = {
  /** Returns the JSON of the message. */
  toJson: (message: Schedule): string =>
    jsonBigint.stringify(marshalScheduleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Schedule =>
    unmarshalScheduleSchema.parse(parseJson(json)),
};

/** Converts Schedule_Attachment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Schedule_Attachment = {
  /** Returns the JSON of the message. */
  toJson: (message: Schedule_Attachment): string =>
    jsonBigint.stringify(marshalSchedule_AttachmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Schedule_Attachment =>
    unmarshalSchedule_AttachmentSchema.parse(parseJson(json)),
};

/** Converts Schedule_Attachment_DataAttachment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Schedule_Attachment_DataAttachment = {
  /** Returns the JSON of the message. */
  toJson: (message: Schedule_Attachment_DataAttachment): string =>
    jsonBigint.stringify(
      marshalSchedule_Attachment_DataAttachmentSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Schedule_Attachment_DataAttachment =>
    unmarshalSchedule_Attachment_DataAttachmentSchema.parse(parseJson(json)),
};

/** Converts Schedule_Attachment_DataAttachment_Widget messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Schedule_Attachment_DataAttachment_Widget = {
  /** Returns the JSON of the message. */
  toJson: (message: Schedule_Attachment_DataAttachment_Widget): string =>
    jsonBigint.stringify(
      marshalSchedule_Attachment_DataAttachment_WidgetSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Schedule_Attachment_DataAttachment_Widget =>
    unmarshalSchedule_Attachment_DataAttachment_WidgetSchema.parse(
      parseJson(json)
    ),
};

/** Converts Schedule_Attachment_PageAttachment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Schedule_Attachment_PageAttachment = {
  /** Returns the JSON of the message. */
  toJson: (message: Schedule_Attachment_PageAttachment): string =>
    jsonBigint.stringify(
      marshalSchedule_Attachment_PageAttachmentSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Schedule_Attachment_PageAttachment =>
    unmarshalSchedule_Attachment_PageAttachmentSchema.parse(parseJson(json)),
};

/** Converts Schedule_Filter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Schedule_Filter = {
  /** Returns the JSON of the message. */
  toJson: (message: Schedule_Filter): string =>
    jsonBigint.stringify(marshalSchedule_FilterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Schedule_Filter =>
    unmarshalSchedule_FilterSchema.parse(parseJson(json)),
};

/** Converts ScheduleCreate messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ScheduleCreate = {
  /** Returns the JSON of the message. */
  toJson: (message: ScheduleCreate): string =>
    jsonBigint.stringify(marshalScheduleCreateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ScheduleCreate =>
    unmarshalScheduleCreateSchema.parse(parseJson(json)),
};

/** Converts Subscription messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Subscription = {
  /** Returns the JSON of the message. */
  toJson: (message: Subscription): string =>
    jsonBigint.stringify(marshalSubscriptionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Subscription =>
    unmarshalSubscriptionSchema.parse(parseJson(json)),
};

/** Converts Subscription_Subscriber messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Subscription_Subscriber = {
  /** Returns the JSON of the message. */
  toJson: (message: Subscription_Subscriber): string =>
    jsonBigint.stringify(marshalSubscription_SubscriberSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Subscription_Subscriber =>
    unmarshalSubscription_SubscriberSchema.parse(parseJson(json)),
};

/** Converts Subscription_Subscriber_Destination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Subscription_Subscriber_Destination = {
  /** Returns the JSON of the message. */
  toJson: (message: Subscription_Subscriber_Destination): string =>
    jsonBigint.stringify(
      marshalSubscription_Subscriber_DestinationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Subscription_Subscriber_Destination =>
    unmarshalSubscription_Subscriber_DestinationSchema.parse(parseJson(json)),
};

/** Converts Subscription_Subscriber_User messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Subscription_Subscriber_User = {
  /** Returns the JSON of the message. */
  toJson: (message: Subscription_Subscriber_User): string =>
    jsonBigint.stringify(
      marshalSubscription_Subscriber_UserSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Subscription_Subscriber_User =>
    unmarshalSubscription_Subscriber_UserSchema.parse(parseJson(json)),
};

/** Converts SubscriptionCreate messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SubscriptionCreate = {
  /** Returns the JSON of the message. */
  toJson: (message: SubscriptionCreate): string =>
    jsonBigint.stringify(marshalSubscriptionCreateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SubscriptionCreate =>
    unmarshalSubscriptionCreateSchema.parse(parseJson(json)),
};

/** Converts TrashDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TrashDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: TrashDashboardRequest): string =>
    jsonBigint.stringify(marshalTrashDashboardRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TrashDashboardRequest =>
    unmarshalTrashDashboardRequestSchema.parse(parseJson(json)),
};

/** Converts TrashDashboardResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TrashDashboardResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: TrashDashboardResponse): string =>
    jsonBigint.stringify(marshalTrashDashboardResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TrashDashboardResponse =>
    unmarshalTrashDashboardResponseSchema.parse(parseJson(json)),
};

/** Converts UnpublishDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UnpublishDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UnpublishDashboardRequest): string =>
    jsonBigint.stringify(marshalUnpublishDashboardRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UnpublishDashboardRequest =>
    unmarshalUnpublishDashboardRequestSchema.parse(parseJson(json)),
};

/** Converts UnpublishDashboardResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UnpublishDashboardResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UnpublishDashboardResponse): string =>
    jsonBigint.stringify(
      marshalUnpublishDashboardResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UnpublishDashboardResponse =>
    unmarshalUnpublishDashboardResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateDashboardRequest): string =>
    jsonBigint.stringify(marshalUpdateDashboardRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateDashboardRequest =>
    unmarshalUpdateDashboardRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateScheduleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateScheduleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateScheduleRequest): string =>
    jsonBigint.stringify(marshalUpdateScheduleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateScheduleRequest =>
    unmarshalUpdateScheduleRequestSchema.parse(parseJson(json)),
};
