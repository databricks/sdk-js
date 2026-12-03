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

/** The kind of destination that notifications are sent to. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DestinationType = {
  /** Notifications are sent to a Slack incoming webhook. */
  SLACK: 'SLACK',
  /** Notifications are sent to email addresses. */
  EMAIL: 'EMAIL',
  /** Notifications are sent to a generic HTTPS webhook. */
  WEBHOOK: 'WEBHOOK',
  /** Notifications are sent to a PagerDuty service. */
  PAGERDUTY: 'PAGERDUTY',
  /** Notifications are sent to a Microsoft Teams incoming webhook. */
  MICROSOFT_TEAMS: 'MICROSOFT_TEAMS',
  /** Notifications are sent to a Slack channel through the Databricks Genie app for Slack. */
  DATABRICKS_APP_SLACK: 'DATABRICKS_APP_SLACK',
  /** Notifications are sent to a Microsoft Teams channel through the Databricks Genie app for Microsoft Teams. */
  DATABRICKS_APP_TEAMS: 'DATABRICKS_APP_TEAMS',
  /** Notifications create a task or run a rule in Asana. */
  ASANA: 'ASANA',
  /** Notifications are posted as records to a ServiceNow table. */
  SERVICE_NOW: 'SERVICE_NOW',
  /** Notifications are published to an AWS EventBridge event bus. */
  EVENT_BRIDGE: 'EVENT_BRIDGE',
} as const;
export type DestinationType =
  | (typeof DestinationType)[keyof typeof DestinationType]
  | (string & {});

/** Scope of the ServiceNow table that a ServiceNow destination posts records to. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ServiceNowTableScope = {
  /** The table belongs to a scoped application. Field names are sent unchanged. */
  SERVICE_NOW_TABLE_SCOPE_APPLICATION: 'SERVICE_NOW_TABLE_SCOPE_APPLICATION',
  /** The table is in the global scope. Field names are prefixed with u_ to match its custom columns. */
  SERVICE_NOW_TABLE_SCOPE_GLOBAL: 'SERVICE_NOW_TABLE_SCOPE_GLOBAL',
} as const;
export type ServiceNowTableScope =
  | (typeof ServiceNowTableScope)[keyof typeof ServiceNowTableScope]
  | (string & {});

/**
 * Configures an Asana destination. Each notification either creates a task in a project or runs an
 * Asana rule. Databricks authenticates with an Asana personal access token, so the token's user
 * needs access to the project, rule and task.
 */
export interface AsanaConfig {
  /** [Input-Only] Asana personal access token used to authenticate notifications. Use a token from a dedicated Asana user that can access only the target project, rule and task. */
  personalAccessToken?: string | undefined;
  /** [Output-Only] Whether personal access token is set. */
  personalAccessTokenSet?: boolean | undefined;
  /** What each notification does in Asana. Exactly one target is required. */
  target?:
    | {
        $case: 'taskCreation';
        /** Creates a task in an Asana project for each notification. */
        taskCreation: AsanaTaskCreationTarget;
      }
    | {
        $case: 'ruleTrigger';
        /** Runs an existing Asana rule for each notification. */
        ruleTrigger: AsanaRuleTriggerTarget;
      }
    | undefined;
}

/**
 * Asana rule that an Asana destination runs for each notification. The rule must have an incoming
 * web request trigger. Retries can run the rule again, so its actions should handle repeated
 * notifications.
 */
export interface AsanaRuleTriggerTarget {
  /** Numeric ID of the rule's incoming web request trigger. */
  ruleTriggerGid?: string | undefined;
  /** Numeric ID of an existing task that the rule runs against. Asana requires one even when the rule's actions don't use it. */
  anchorTaskGid?: string | undefined;
}

/**
 * Asana project that an Asana destination adds a task to for each notification. The task's title
 * and notes are derived from the notification.
 */
export interface AsanaTaskCreationTarget {
  /** Numeric ID of the Asana project. */
  projectGid?: string | undefined;
}

/** Holds the destination-specific configuration. Exactly one of the nested configs is set. */
export interface Config {
  config?:
    | {
        $case: 'slack';
        /** Configures a Slack incoming webhook destination. */
        slack: SlackConfig;
      }
    | {
        $case: 'email';
        /** Configures an email destination. */
        email: EmailConfig;
      }
    | {
        $case: 'genericWebhook';
        /** Configures a generic HTTPS webhook destination. */
        genericWebhook: GenericWebhookConfig;
      }
    | {
        $case: 'pagerduty';
        /** Configures a PagerDuty destination. */
        pagerduty: PagerdutyConfig;
      }
    | {
        $case: 'microsoftTeams';
        /** Configures a Microsoft Teams incoming webhook destination. */
        microsoftTeams: MicrosoftTeamsConfig;
      }
    | {
        $case: 'databricksAppSlack';
        /** Configures a Slack channel reached through the Databricks Genie app for Slack. */
        databricksAppSlack: DatabricksAppSlackConfig;
      }
    | {
        $case: 'databricksAppTeams';
        /** Configures a Microsoft Teams channel reached through the Databricks Genie app for Microsoft Teams. */
        databricksAppTeams: DatabricksAppTeamsConfig;
      }
    | {
        $case: 'asana';
        /** Configures an Asana destination. */
        asana: AsanaConfig;
      }
    | {
        $case: 'serviceNow';
        /** Configures a ServiceNow destination. */
        serviceNow: ServiceNowConfig;
      }
    | {
        $case: 'eventBridge';
        /** Configures an AWS EventBridge destination. */
        eventBridge: EventBridgeConfig;
      }
    | undefined;
}

export interface CreateNotificationDestinationRequest {
  /** The display name for the notification destination. */
  displayName?: string | undefined;
  /** The configuration for the notification destination. Must wrap EXACTLY one of the nested configs. */
  config?: Config | undefined;
}

/**
 * Slack channel reached through the Databricks app. The app must already be installed in the
 * Slack workspace and connected to this Databricks workspace.
 */
export interface DatabricksAppSlackConfig {
  /** [Input-Only] Slack workspace (team) ID the Databricks app is installed in. */
  teamId?: string | undefined;
  /** [Output-Only] Whether team ID is set. */
  teamIdSet?: boolean | undefined;
  /** [Input-Only] Slack channel ID notifications are posted to. */
  channelId?: string | undefined;
  /** [Output-Only] Whether channel ID is set. */
  channelIdSet?: boolean | undefined;
}

/**
 * Microsoft Teams channel reached through the Databricks app. The app must already be installed in
 * the Microsoft 365 tenant and connected to this Databricks workspace.
 */
export interface DatabricksAppTeamsConfig {
  /** [Input-Only] Microsoft Entra tenant ID of the Microsoft 365 tenant the app is installed in. */
  tenantId?: string | undefined;
  /** [Output-Only] Whether tenant ID is set. */
  tenantIdSet?: boolean | undefined;
  /** [Input-Only] Microsoft Entra group ID of the team that owns the channel. */
  teamId?: string | undefined;
  /** [Output-Only] Whether team ID is set. */
  teamIdSet?: boolean | undefined;
  /** [Input-Only] Teams channel ID notifications are posted to. */
  channelId?: string | undefined;
  /** [Output-Only] Whether channel ID is set. */
  channelIdSet?: boolean | undefined;
}

export interface DeleteNotificationDestinationRequest {
  /** A UUID identifying the notification destination. */
  id?: string | undefined;
}

/** Configures an email destination. */
export interface EmailConfig {
  /** Email addresses to notify. At least one address is required. */
  addresses?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface Empty {}

/**
 * Configures an AWS EventBridge destination. Databricks assumes the customer IAM role to publish
 * notifications to the event bus. Both ARNs must belong to the same AWS account.
 */
export interface EventBridgeConfig {
  /** ARN of the AWS EventBridge event bus that receives notifications. The region is derived from this ARN. */
  eventBusArn?: string | undefined;
  /** ARN of the customer IAM role Databricks assumes to publish to the event bus. Configure its trust policy before using the destination. */
  roleArn?: string | undefined;
}

/**
 * Configures a generic webhook destination. Notifications are delivered as HTTPS POST requests
 * to url, optionally authenticated with HTTP Basic authentication.
 */
export interface GenericWebhookConfig {
  /** [Input-Only] HTTPS URL that notifications are posted to. */
  url?: string | undefined;
  /** [Output-Only] Whether URL is set. */
  urlSet?: boolean | undefined;
  /** [Input-Only][Optional] Username for HTTP Basic authentication. Set it together with password. */
  username?: string | undefined;
  /** [Output-Only] Whether username is set. */
  usernameSet?: boolean | undefined;
  /** [Input-Only][Optional] Password for HTTP Basic authentication. Set it together with username. */
  password?: string | undefined;
  /** [Output-Only] Whether password is set. */
  passwordSet?: boolean | undefined;
}

export interface GetNotificationDestinationRequest {
  /** A UUID identifying the notification destination. */
  id?: string | undefined;
}

export interface ListNotificationDestinationsRequest {
  /** Opaque token returned as next_page_token by a previous call. Omit it to request the first page. */
  pageToken?: string | undefined;
  /** Maximum number of notification destinations to return per page. Defaults to 20. */
  pageSize?: bigint | undefined;
}

export interface ListNotificationDestinationsResponse {
  /** Notification destinations in the current page. */
  results?: ListNotificationDestinationsResult[] | undefined;
  /** Token to pass as page_token to fetch the next page of results. Absent when there are no more results. */
  nextPageToken?: string | undefined;
}

/**
 * A reusable definition of where a workspace sends notifications, such as a Slack channel, a set
 * of email addresses, a PagerDuty service, a Microsoft Teams channel or a generic webhook. Job
 * notifications, SQL alerts and other workspace features reference a destination by its id. Only
 * workspace admins can create, update and delete destinations; once created, a destination is
 * available to all users in the workspace. Secret values such as webhook URLs and tokens are
 * write-only: responses report whether each one is set, never its value.
 */
export interface ListNotificationDestinationsResult {
  /** A UUID identifying the notification destination. */
  id?: string | undefined;
  /** The display name for the notification destination. */
  displayName?: string | undefined;
  /** [Output-only] The type of the notification destination, determined by which nested config was provided on creation. The type can not be changed once set. */
  destinationType?: DestinationType | undefined;
  /** The configuration for the notification destination. Will be exactly one of the nested configs. Only returned to users with workspace admin permissions. */
  config?: Config | undefined;
}

/**
 * Configures a Microsoft Teams destination. Notifications are posted to the incoming webhook
 * url, which is required. The app_id, auth_secret, channel_url and tenant_id fields can optionally
 * be set together to post through a Microsoft Teams app.
 */
export interface MicrosoftTeamsConfig {
  /** [Input-Only] Microsoft Teams incoming webhook URL that notifications are posted to. Must be an HTTPS URL. The URL is required even when the app fields are set. */
  url?: string | undefined;
  /** [Output-Only] Whether URL is set. */
  urlSet?: boolean | undefined;
  /** [Input-Only] Application (client) ID of the Microsoft Teams app, as a UUID. Optional; set it together with auth_secret, channel_url and tenant_id. */
  appId?: string | undefined;
  /** [Output-Only] Whether App ID is set. */
  appIdSet?: boolean | undefined;
  /** [Input-Only] Client secret of the Microsoft Teams app. Optional; set it together with app_id, channel_url and tenant_id. */
  authSecret?: string | undefined;
  /** [Output-Only] Whether secret is set. */
  authSecretSet?: boolean | undefined;
  /** [Input-Only] URL of the Microsoft Teams channel that the app posts to. Optional; set it together with app_id, auth_secret and tenant_id. */
  channelUrl?: string | undefined;
  /** [Output-Only] Whether Channel URL is set. */
  channelUrlSet?: boolean | undefined;
  /** [Input-Only] Microsoft Entra tenant ID of the Microsoft Teams app, as a UUID. Optional; set it together with app_id, auth_secret and channel_url. */
  tenantId?: string | undefined;
  /** [Output-Only] Whether Tenant ID is set. */
  tenantIdSet?: boolean | undefined;
}

/**
 * A reusable definition of where a workspace sends notifications, such as a Slack channel, a set
 * of email addresses, a PagerDuty service, a Microsoft Teams channel or a generic webhook. Job
 * notifications, SQL alerts and other workspace features reference a destination by its id. Only
 * workspace admins can create, update and delete destinations; once created, a destination is
 * available to all users in the workspace. Secret values such as webhook URLs and tokens are
 * write-only: responses report whether each one is set, never its value.
 */
export interface NotificationDestination {
  /** A UUID identifying the notification destination. */
  id?: string | undefined;
  /** The display name for the notification destination. */
  displayName?: string | undefined;
  /** [Output-only] The type of the notification destination, determined by which nested config was provided on creation. The type can not be changed once set. */
  destinationType?: DestinationType | undefined;
  /** The configuration for the notification destination. Will be exactly one of the nested configs. Only returned to users with workspace admin permissions. */
  config?: Config | undefined;
}

/**
 * Configures a PagerDuty destination. Notifications are sent as events to the PagerDuty Events
 * API v2.
 */
export interface PagerdutyConfig {
  /** [Input-Only] Integration key from an Events API v2 integration on the PagerDuty service that receives the notifications. */
  integrationKey?: string | undefined;
  /** [Output-Only] Whether integration key is set. */
  integrationKeySet?: boolean | undefined;
}

/**
 * Configures a ServiceNow destination. Notifications are posted as records to the table at url
 * through the ServiceNow Table API. Databricks authenticates with an access token that it obtains
 * from oauth_token_url using the OAuth 2.0 client credentials grant.
 */
export interface ServiceNowConfig {
  /** [Input-Only] HTTPS Table API URL of the table that receives the records. Must not contain credentials. */
  url?: string | undefined;
  /** [Output-Only] Whether URL is set. */
  urlSet?: boolean | undefined;
  /** [Input-Only] OAuth 2.0 client ID of the ServiceNow OAuth application. */
  oauthClientId?: string | undefined;
  /** [Output-Only] Whether OAuth client ID is set. */
  oauthClientIdSet?: boolean | undefined;
  /** [Input-Only] OAuth 2.0 client secret of the ServiceNow OAuth application. */
  oauthClientSecret?: string | undefined;
  /** [Output-Only] Whether OAuth client secret is set. */
  oauthClientSecretSet?: boolean | undefined;
  /** [Input-Only] HTTPS token endpoint of the ServiceNow OAuth application. Must not contain credentials. */
  oauthTokenUrl?: string | undefined;
  /** [Output-Only] Whether OAuth token URL is set. */
  oauthTokenUrlSet?: boolean | undefined;
  /** Scope of the table at url. Unset means application-scoped. */
  tableScope?: ServiceNowTableScope | undefined;
}

/**
 * Configures a Slack destination. Notifications are posted to the incoming webhook url, which is
 * required. A bot oauth_token and channel_id can optionally be set together to post to the channel
 * through the Slack API.
 */
export interface SlackConfig {
  /** [Input-Only] Slack incoming webhook URL that notifications are posted to. Must be an HTTPS URL. The URL is required even when oauth_token and channel_id are set. */
  url?: string | undefined;
  /** [Output-Only] Whether URL is set. */
  urlSet?: boolean | undefined;
  /** [Input-Only] Slack bot OAuth token (xoxb-...). Optional; when set together with channel_id, notifications are posted to that channel through the Slack API. */
  oauthToken?: string | undefined;
  /** [Output-Only] Whether OAuth token is set. */
  oauthTokenSet?: boolean | undefined;
  /** [Input-Only] ID of the Slack channel that notifications are posted to through the Slack API. Optional; set it together with oauth_token. */
  channelId?: string | undefined;
  /** [Output-Only] Whether channel ID is set. */
  channelIdSet?: boolean | undefined;
}

export interface UpdateNotificationDestinationRequest {
  /** A UUID identifying the notification destination. */
  id?: string | undefined;
  /** The display name for the notification destination. */
  displayName?: string | undefined;
  /** The configuration for the notification destination. Must wrap EXACTLY one of the nested configs. */
  config?: Config | undefined;
}

export const unmarshalAsanaConfigSchema: z.ZodType<AsanaConfig> = z
  .object({
    personal_access_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    personal_access_token_set: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    task_creation: z
      .lazy(() => unmarshalAsanaTaskCreationTargetSchema)
      .nullish()
      .transform(v => v ?? undefined),
    rule_trigger: z
      .lazy(() => unmarshalAsanaRuleTriggerTargetSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.task_creation, d.rule_trigger].filter(v => v !== undefined).length <=
      1,
    {message: 'AsanaConfig.Target: multiple oneof members set'}
  )
  .transform(d => ({
    personalAccessToken: d.personal_access_token,
    personalAccessTokenSet: d.personal_access_token_set,
    target:
      d.task_creation !== undefined
        ? {$case: 'taskCreation' as const, taskCreation: d.task_creation}
        : d.rule_trigger !== undefined
          ? {$case: 'ruleTrigger' as const, ruleTrigger: d.rule_trigger}
          : undefined,
  }));

export const unmarshalAsanaRuleTriggerTargetSchema: z.ZodType<AsanaRuleTriggerTarget> =
  z
    .object({
      rule_trigger_gid: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      anchor_task_gid: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ruleTriggerGid: d.rule_trigger_gid,
      anchorTaskGid: d.anchor_task_gid,
    }));

export const unmarshalAsanaTaskCreationTargetSchema: z.ZodType<AsanaTaskCreationTarget> =
  z
    .object({
      project_gid: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      projectGid: d.project_gid,
    }));

export const unmarshalConfigSchema: z.ZodType<Config> = z
  .object({
    slack: z
      .lazy(() => unmarshalSlackConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    email: z
      .lazy(() => unmarshalEmailConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    generic_webhook: z
      .lazy(() => unmarshalGenericWebhookConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    pagerduty: z
      .lazy(() => unmarshalPagerdutyConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    microsoft_teams: z
      .lazy(() => unmarshalMicrosoftTeamsConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    databricks_app_slack: z
      .lazy(() => unmarshalDatabricksAppSlackConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    databricks_app_teams: z
      .lazy(() => unmarshalDatabricksAppTeamsConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    asana: z
      .lazy(() => unmarshalAsanaConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    service_now: z
      .lazy(() => unmarshalServiceNowConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    event_bridge: z
      .lazy(() => unmarshalEventBridgeConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.slack,
        d.email,
        d.generic_webhook,
        d.pagerduty,
        d.microsoft_teams,
        d.databricks_app_slack,
        d.databricks_app_teams,
        d.asana,
        d.service_now,
        d.event_bridge,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'Config.Config: multiple oneof members set'}
  )
  .transform(d => ({
    config:
      d.slack !== undefined
        ? {$case: 'slack' as const, slack: d.slack}
        : d.email !== undefined
          ? {$case: 'email' as const, email: d.email}
          : d.generic_webhook !== undefined
            ? {
                $case: 'genericWebhook' as const,
                genericWebhook: d.generic_webhook,
              }
            : d.pagerduty !== undefined
              ? {$case: 'pagerduty' as const, pagerduty: d.pagerduty}
              : d.microsoft_teams !== undefined
                ? {
                    $case: 'microsoftTeams' as const,
                    microsoftTeams: d.microsoft_teams,
                  }
                : d.databricks_app_slack !== undefined
                  ? {
                      $case: 'databricksAppSlack' as const,
                      databricksAppSlack: d.databricks_app_slack,
                    }
                  : d.databricks_app_teams !== undefined
                    ? {
                        $case: 'databricksAppTeams' as const,
                        databricksAppTeams: d.databricks_app_teams,
                      }
                    : d.asana !== undefined
                      ? {$case: 'asana' as const, asana: d.asana}
                      : d.service_now !== undefined
                        ? {
                            $case: 'serviceNow' as const,
                            serviceNow: d.service_now,
                          }
                        : d.event_bridge !== undefined
                          ? {
                              $case: 'eventBridge' as const,
                              eventBridge: d.event_bridge,
                            }
                          : undefined,
  }));

export const unmarshalCreateNotificationDestinationRequestSchema: z.ZodType<CreateNotificationDestinationRequest> =
  z
    .object({
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      config: z
        .lazy(() => unmarshalConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      displayName: d.display_name,
      config: d.config,
    }));

export const unmarshalDatabricksAppSlackConfigSchema: z.ZodType<DatabricksAppSlackConfig> =
  z
    .object({
      team_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      team_id_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      channel_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      channel_id_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      teamId: d.team_id,
      teamIdSet: d.team_id_set,
      channelId: d.channel_id,
      channelIdSet: d.channel_id_set,
    }));

export const unmarshalDatabricksAppTeamsConfigSchema: z.ZodType<DatabricksAppTeamsConfig> =
  z
    .object({
      tenant_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tenant_id_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      team_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      team_id_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      channel_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      channel_id_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tenantId: d.tenant_id,
      tenantIdSet: d.tenant_id_set,
      teamId: d.team_id,
      teamIdSet: d.team_id_set,
      channelId: d.channel_id,
      channelIdSet: d.channel_id_set,
    }));

export const unmarshalDeleteNotificationDestinationRequestSchema: z.ZodType<DeleteNotificationDestinationRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
    }));

export const unmarshalEmailConfigSchema: z.ZodType<EmailConfig> = z
  .object({
    addresses: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    addresses: d.addresses,
  }));

export const unmarshalEmptySchema: z.ZodType<Empty> = z.object({});

export const unmarshalEventBridgeConfigSchema: z.ZodType<EventBridgeConfig> = z
  .object({
    event_bus_arn: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    role_arn: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    eventBusArn: d.event_bus_arn,
    roleArn: d.role_arn,
  }));

export const unmarshalGenericWebhookConfigSchema: z.ZodType<GenericWebhookConfig> =
  z
    .object({
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      url_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      username: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      username_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      password: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      password_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      url: d.url,
      urlSet: d.url_set,
      username: d.username,
      usernameSet: d.username_set,
      password: d.password,
      passwordSet: d.password_set,
    }));

export const unmarshalGetNotificationDestinationRequestSchema: z.ZodType<GetNotificationDestinationRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
    }));

export const unmarshalListNotificationDestinationsRequestSchema: z.ZodType<ListNotificationDestinationsRequest> =
  z
    .object({
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_size: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListNotificationDestinationsResponseSchema: z.ZodType<ListNotificationDestinationsResponse> =
  z
    .object({
      results: z
        .array(z.lazy(() => unmarshalListNotificationDestinationsResultSchema))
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

export const unmarshalListNotificationDestinationsResultSchema: z.ZodType<ListNotificationDestinationsResult> =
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
      destination_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      config: z
        .lazy(() => unmarshalConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      displayName: d.display_name,
      destinationType: d.destination_type,
      config: d.config,
    }));

export const unmarshalMicrosoftTeamsConfigSchema: z.ZodType<MicrosoftTeamsConfig> =
  z
    .object({
      url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      url_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      app_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      app_id_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      auth_secret: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      auth_secret_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      channel_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      channel_url_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      tenant_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tenant_id_set: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      url: d.url,
      urlSet: d.url_set,
      appId: d.app_id,
      appIdSet: d.app_id_set,
      authSecret: d.auth_secret,
      authSecretSet: d.auth_secret_set,
      channelUrl: d.channel_url,
      channelUrlSet: d.channel_url_set,
      tenantId: d.tenant_id,
      tenantIdSet: d.tenant_id_set,
    }));

export const unmarshalNotificationDestinationSchema: z.ZodType<NotificationDestination> =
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
      destination_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      config: z
        .lazy(() => unmarshalConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      displayName: d.display_name,
      destinationType: d.destination_type,
      config: d.config,
    }));

export const unmarshalPagerdutyConfigSchema: z.ZodType<PagerdutyConfig> = z
  .object({
    integration_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    integration_key_set: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    integrationKey: d.integration_key,
    integrationKeySet: d.integration_key_set,
  }));

export const unmarshalServiceNowConfigSchema: z.ZodType<ServiceNowConfig> = z
  .object({
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    url_set: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    oauth_client_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    oauth_client_id_set: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    oauth_client_secret: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    oauth_client_secret_set: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    oauth_token_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    oauth_token_url_set: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    table_scope: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    url: d.url,
    urlSet: d.url_set,
    oauthClientId: d.oauth_client_id,
    oauthClientIdSet: d.oauth_client_id_set,
    oauthClientSecret: d.oauth_client_secret,
    oauthClientSecretSet: d.oauth_client_secret_set,
    oauthTokenUrl: d.oauth_token_url,
    oauthTokenUrlSet: d.oauth_token_url_set,
    tableScope: d.table_scope,
  }));

export const unmarshalSlackConfigSchema: z.ZodType<SlackConfig> = z
  .object({
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    url_set: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    oauth_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    oauth_token_set: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    channel_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    channel_id_set: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    url: d.url,
    urlSet: d.url_set,
    oauthToken: d.oauth_token,
    oauthTokenSet: d.oauth_token_set,
    channelId: d.channel_id,
    channelIdSet: d.channel_id_set,
  }));

export const unmarshalUpdateNotificationDestinationRequestSchema: z.ZodType<UpdateNotificationDestinationRequest> =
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
      config: z
        .lazy(() => unmarshalConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      displayName: d.display_name,
      config: d.config,
    }));

export const marshalAsanaConfigSchema: z.ZodType = z
  .object({
    personalAccessToken: z.string().optional(),
    personalAccessTokenSet: z.boolean().optional(),
    target: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('taskCreation'),
          taskCreation: z.lazy(() => marshalAsanaTaskCreationTargetSchema),
        }),
        z.object({
          $case: z.literal('ruleTrigger'),
          ruleTrigger: z.lazy(() => marshalAsanaRuleTriggerTargetSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    personal_access_token: d.personalAccessToken,
    personal_access_token_set: d.personalAccessTokenSet,
    ...(d.target?.$case === 'taskCreation' && {
      task_creation: d.target.taskCreation,
    }),
    ...(d.target?.$case === 'ruleTrigger' && {
      rule_trigger: d.target.ruleTrigger,
    }),
  }));

export const marshalAsanaRuleTriggerTargetSchema: z.ZodType = z
  .object({
    ruleTriggerGid: z.string().optional(),
    anchorTaskGid: z.string().optional(),
  })
  .transform(d => ({
    rule_trigger_gid: d.ruleTriggerGid,
    anchor_task_gid: d.anchorTaskGid,
  }));

export const marshalAsanaTaskCreationTargetSchema: z.ZodType = z
  .object({
    projectGid: z.string().optional(),
  })
  .transform(d => ({
    project_gid: d.projectGid,
  }));

export const marshalConfigSchema: z.ZodType = z
  .object({
    config: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('slack'),
          slack: z.lazy(() => marshalSlackConfigSchema),
        }),
        z.object({
          $case: z.literal('email'),
          email: z.lazy(() => marshalEmailConfigSchema),
        }),
        z.object({
          $case: z.literal('genericWebhook'),
          genericWebhook: z.lazy(() => marshalGenericWebhookConfigSchema),
        }),
        z.object({
          $case: z.literal('pagerduty'),
          pagerduty: z.lazy(() => marshalPagerdutyConfigSchema),
        }),
        z.object({
          $case: z.literal('microsoftTeams'),
          microsoftTeams: z.lazy(() => marshalMicrosoftTeamsConfigSchema),
        }),
        z.object({
          $case: z.literal('databricksAppSlack'),
          databricksAppSlack: z.lazy(
            () => marshalDatabricksAppSlackConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('databricksAppTeams'),
          databricksAppTeams: z.lazy(
            () => marshalDatabricksAppTeamsConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('asana'),
          asana: z.lazy(() => marshalAsanaConfigSchema),
        }),
        z.object({
          $case: z.literal('serviceNow'),
          serviceNow: z.lazy(() => marshalServiceNowConfigSchema),
        }),
        z.object({
          $case: z.literal('eventBridge'),
          eventBridge: z.lazy(() => marshalEventBridgeConfigSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.config?.$case === 'slack' && {slack: d.config.slack}),
    ...(d.config?.$case === 'email' && {email: d.config.email}),
    ...(d.config?.$case === 'genericWebhook' && {
      generic_webhook: d.config.genericWebhook,
    }),
    ...(d.config?.$case === 'pagerduty' && {pagerduty: d.config.pagerduty}),
    ...(d.config?.$case === 'microsoftTeams' && {
      microsoft_teams: d.config.microsoftTeams,
    }),
    ...(d.config?.$case === 'databricksAppSlack' && {
      databricks_app_slack: d.config.databricksAppSlack,
    }),
    ...(d.config?.$case === 'databricksAppTeams' && {
      databricks_app_teams: d.config.databricksAppTeams,
    }),
    ...(d.config?.$case === 'asana' && {asana: d.config.asana}),
    ...(d.config?.$case === 'serviceNow' && {service_now: d.config.serviceNow}),
    ...(d.config?.$case === 'eventBridge' && {
      event_bridge: d.config.eventBridge,
    }),
  }));

export const marshalCreateNotificationDestinationRequestSchema: z.ZodType = z
  .object({
    displayName: z.string().optional(),
    config: z.lazy(() => marshalConfigSchema).optional(),
  })
  .transform(d => ({
    display_name: d.displayName,
    config: d.config,
  }));

export const marshalDatabricksAppSlackConfigSchema: z.ZodType = z
  .object({
    teamId: z.string().optional(),
    teamIdSet: z.boolean().optional(),
    channelId: z.string().optional(),
    channelIdSet: z.boolean().optional(),
  })
  .transform(d => ({
    team_id: d.teamId,
    team_id_set: d.teamIdSet,
    channel_id: d.channelId,
    channel_id_set: d.channelIdSet,
  }));

export const marshalDatabricksAppTeamsConfigSchema: z.ZodType = z
  .object({
    tenantId: z.string().optional(),
    tenantIdSet: z.boolean().optional(),
    teamId: z.string().optional(),
    teamIdSet: z.boolean().optional(),
    channelId: z.string().optional(),
    channelIdSet: z.boolean().optional(),
  })
  .transform(d => ({
    tenant_id: d.tenantId,
    tenant_id_set: d.tenantIdSet,
    team_id: d.teamId,
    team_id_set: d.teamIdSet,
    channel_id: d.channelId,
    channel_id_set: d.channelIdSet,
  }));

export const marshalDeleteNotificationDestinationRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalEmailConfigSchema: z.ZodType = z
  .object({
    addresses: z.array(z.string()).optional(),
  })
  .transform(d => ({
    addresses: d.addresses,
  }));

export const marshalEmptySchema: z.ZodType = z.object({});

export const marshalEventBridgeConfigSchema: z.ZodType = z
  .object({
    eventBusArn: z.string().optional(),
    roleArn: z.string().optional(),
  })
  .transform(d => ({
    event_bus_arn: d.eventBusArn,
    role_arn: d.roleArn,
  }));

export const marshalGenericWebhookConfigSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    urlSet: z.boolean().optional(),
    username: z.string().optional(),
    usernameSet: z.boolean().optional(),
    password: z.string().optional(),
    passwordSet: z.boolean().optional(),
  })
  .transform(d => ({
    url: d.url,
    url_set: d.urlSet,
    username: d.username,
    username_set: d.usernameSet,
    password: d.password,
    password_set: d.passwordSet,
  }));

export const marshalGetNotificationDestinationRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalListNotificationDestinationsRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.bigint().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListNotificationDestinationsResponseSchema: z.ZodType = z
  .object({
    results: z
      .array(z.lazy(() => marshalListNotificationDestinationsResultSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    results: d.results,
    next_page_token: d.nextPageToken,
  }));

export const marshalListNotificationDestinationsResultSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    displayName: z.string().optional(),
    destinationType: z.string().optional(),
    config: z.lazy(() => marshalConfigSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    display_name: d.displayName,
    destination_type: d.destinationType,
    config: d.config,
  }));

export const marshalMicrosoftTeamsConfigSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    urlSet: z.boolean().optional(),
    appId: z.string().optional(),
    appIdSet: z.boolean().optional(),
    authSecret: z.string().optional(),
    authSecretSet: z.boolean().optional(),
    channelUrl: z.string().optional(),
    channelUrlSet: z.boolean().optional(),
    tenantId: z.string().optional(),
    tenantIdSet: z.boolean().optional(),
  })
  .transform(d => ({
    url: d.url,
    url_set: d.urlSet,
    app_id: d.appId,
    app_id_set: d.appIdSet,
    auth_secret: d.authSecret,
    auth_secret_set: d.authSecretSet,
    channel_url: d.channelUrl,
    channel_url_set: d.channelUrlSet,
    tenant_id: d.tenantId,
    tenant_id_set: d.tenantIdSet,
  }));

export const marshalNotificationDestinationSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    displayName: z.string().optional(),
    destinationType: z.string().optional(),
    config: z.lazy(() => marshalConfigSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    display_name: d.displayName,
    destination_type: d.destinationType,
    config: d.config,
  }));

export const marshalPagerdutyConfigSchema: z.ZodType = z
  .object({
    integrationKey: z.string().optional(),
    integrationKeySet: z.boolean().optional(),
  })
  .transform(d => ({
    integration_key: d.integrationKey,
    integration_key_set: d.integrationKeySet,
  }));

export const marshalServiceNowConfigSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    urlSet: z.boolean().optional(),
    oauthClientId: z.string().optional(),
    oauthClientIdSet: z.boolean().optional(),
    oauthClientSecret: z.string().optional(),
    oauthClientSecretSet: z.boolean().optional(),
    oauthTokenUrl: z.string().optional(),
    oauthTokenUrlSet: z.boolean().optional(),
    tableScope: z.string().optional(),
  })
  .transform(d => ({
    url: d.url,
    url_set: d.urlSet,
    oauth_client_id: d.oauthClientId,
    oauth_client_id_set: d.oauthClientIdSet,
    oauth_client_secret: d.oauthClientSecret,
    oauth_client_secret_set: d.oauthClientSecretSet,
    oauth_token_url: d.oauthTokenUrl,
    oauth_token_url_set: d.oauthTokenUrlSet,
    table_scope: d.tableScope,
  }));

export const marshalSlackConfigSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    urlSet: z.boolean().optional(),
    oauthToken: z.string().optional(),
    oauthTokenSet: z.boolean().optional(),
    channelId: z.string().optional(),
    channelIdSet: z.boolean().optional(),
  })
  .transform(d => ({
    url: d.url,
    url_set: d.urlSet,
    oauth_token: d.oauthToken,
    oauth_token_set: d.oauthTokenSet,
    channel_id: d.channelId,
    channel_id_set: d.channelIdSet,
  }));

export const marshalUpdateNotificationDestinationRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    displayName: z.string().optional(),
    config: z.lazy(() => marshalConfigSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    display_name: d.displayName,
    config: d.config,
  }));

/** Converts AsanaConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AsanaConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: AsanaConfig): string =>
    jsonBigint.stringify(marshalAsanaConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AsanaConfig =>
    unmarshalAsanaConfigSchema.parse(parseJson(json)),
};

/** Converts AsanaRuleTriggerTarget messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AsanaRuleTriggerTarget = {
  /** Returns the JSON of the message. */
  toJson: (message: AsanaRuleTriggerTarget): string =>
    jsonBigint.stringify(marshalAsanaRuleTriggerTargetSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AsanaRuleTriggerTarget =>
    unmarshalAsanaRuleTriggerTargetSchema.parse(parseJson(json)),
};

/** Converts AsanaTaskCreationTarget messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AsanaTaskCreationTarget = {
  /** Returns the JSON of the message. */
  toJson: (message: AsanaTaskCreationTarget): string =>
    jsonBigint.stringify(marshalAsanaTaskCreationTargetSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AsanaTaskCreationTarget =>
    unmarshalAsanaTaskCreationTargetSchema.parse(parseJson(json)),
};

/** Converts Config messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Config = {
  /** Returns the JSON of the message. */
  toJson: (message: Config): string =>
    jsonBigint.stringify(marshalConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Config =>
    unmarshalConfigSchema.parse(parseJson(json)),
};

/** Converts CreateNotificationDestinationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateNotificationDestinationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateNotificationDestinationRequest): string =>
    jsonBigint.stringify(
      marshalCreateNotificationDestinationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateNotificationDestinationRequest =>
    unmarshalCreateNotificationDestinationRequestSchema.parse(parseJson(json)),
};

/** Converts DatabricksAppSlackConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabricksAppSlackConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabricksAppSlackConfig): string =>
    jsonBigint.stringify(marshalDatabricksAppSlackConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabricksAppSlackConfig =>
    unmarshalDatabricksAppSlackConfigSchema.parse(parseJson(json)),
};

/** Converts DatabricksAppTeamsConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabricksAppTeamsConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabricksAppTeamsConfig): string =>
    jsonBigint.stringify(marshalDatabricksAppTeamsConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabricksAppTeamsConfig =>
    unmarshalDatabricksAppTeamsConfigSchema.parse(parseJson(json)),
};

/** Converts DeleteNotificationDestinationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteNotificationDestinationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteNotificationDestinationRequest): string =>
    jsonBigint.stringify(
      marshalDeleteNotificationDestinationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteNotificationDestinationRequest =>
    unmarshalDeleteNotificationDestinationRequestSchema.parse(parseJson(json)),
};

/** Converts EmailConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EmailConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: EmailConfig): string =>
    jsonBigint.stringify(marshalEmailConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EmailConfig =>
    unmarshalEmailConfigSchema.parse(parseJson(json)),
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

/** Converts EventBridgeConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EventBridgeConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: EventBridgeConfig): string =>
    jsonBigint.stringify(marshalEventBridgeConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EventBridgeConfig =>
    unmarshalEventBridgeConfigSchema.parse(parseJson(json)),
};

/** Converts GenericWebhookConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenericWebhookConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: GenericWebhookConfig): string =>
    jsonBigint.stringify(marshalGenericWebhookConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenericWebhookConfig =>
    unmarshalGenericWebhookConfigSchema.parse(parseJson(json)),
};

/** Converts GetNotificationDestinationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetNotificationDestinationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetNotificationDestinationRequest): string =>
    jsonBigint.stringify(
      marshalGetNotificationDestinationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetNotificationDestinationRequest =>
    unmarshalGetNotificationDestinationRequestSchema.parse(parseJson(json)),
};

/** Converts ListNotificationDestinationsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListNotificationDestinationsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListNotificationDestinationsRequest): string =>
    jsonBigint.stringify(
      marshalListNotificationDestinationsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListNotificationDestinationsRequest =>
    unmarshalListNotificationDestinationsRequestSchema.parse(parseJson(json)),
};

/** Converts ListNotificationDestinationsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListNotificationDestinationsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListNotificationDestinationsResponse): string =>
    jsonBigint.stringify(
      marshalListNotificationDestinationsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListNotificationDestinationsResponse =>
    unmarshalListNotificationDestinationsResponseSchema.parse(parseJson(json)),
};

/** Converts ListNotificationDestinationsResult messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListNotificationDestinationsResult = {
  /** Returns the JSON of the message. */
  toJson: (message: ListNotificationDestinationsResult): string =>
    jsonBigint.stringify(
      marshalListNotificationDestinationsResultSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListNotificationDestinationsResult =>
    unmarshalListNotificationDestinationsResultSchema.parse(parseJson(json)),
};

/** Converts MicrosoftTeamsConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MicrosoftTeamsConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: MicrosoftTeamsConfig): string =>
    jsonBigint.stringify(marshalMicrosoftTeamsConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MicrosoftTeamsConfig =>
    unmarshalMicrosoftTeamsConfigSchema.parse(parseJson(json)),
};

/** Converts NotificationDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NotificationDestination = {
  /** Returns the JSON of the message. */
  toJson: (message: NotificationDestination): string =>
    jsonBigint.stringify(marshalNotificationDestinationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NotificationDestination =>
    unmarshalNotificationDestinationSchema.parse(parseJson(json)),
};

/** Converts PagerdutyConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PagerdutyConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: PagerdutyConfig): string =>
    jsonBigint.stringify(marshalPagerdutyConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PagerdutyConfig =>
    unmarshalPagerdutyConfigSchema.parse(parseJson(json)),
};

/** Converts ServiceNowConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceNowConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceNowConfig): string =>
    jsonBigint.stringify(marshalServiceNowConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceNowConfig =>
    unmarshalServiceNowConfigSchema.parse(parseJson(json)),
};

/** Converts SlackConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SlackConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: SlackConfig): string =>
    jsonBigint.stringify(marshalSlackConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SlackConfig =>
    unmarshalSlackConfigSchema.parse(parseJson(json)),
};

/** Converts UpdateNotificationDestinationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateNotificationDestinationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateNotificationDestinationRequest): string =>
    jsonBigint.stringify(
      marshalUpdateNotificationDestinationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateNotificationDestinationRequest =>
    unmarshalUpdateNotificationDestinationRequestSchema.parse(parseJson(json)),
};
