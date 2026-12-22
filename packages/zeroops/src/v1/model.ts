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

/** ZeroOps events that can trigger notifications. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const NotificationEventType = {
  /** No event type specified. */
  NOTIFICATION_EVENT_TYPE_UNSPECIFIED: 'NOTIFICATION_EVENT_TYPE_UNSPECIFIED',
  /** A new ZeroOps insight is available. */
  ZERO_OPS_NEW_INSIGHT: 'ZERO_OPS_NEW_INSIGHT',
} as const;
export type NotificationEventType =
  | (typeof NotificationEventType)[keyof typeof NotificationEventType]
  | (string & {});

/** Asset types that support selection by visibility. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AllAccessibleSelector_ResourceType = {
  /** No resource type specified. */
  RESOURCE_TYPE_UNSPECIFIED: 'RESOURCE_TYPE_UNSPECIFIED',
  /** A workspace job. */
  JOB: 'JOB',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type AllAccessibleSelector_ResourceType =
  | (typeof AllAccessibleSelector_ResourceType)[keyof typeof AllAccessibleSelector_ResourceType]
  | (string & {});

/** Asset types that support owner selection. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const OwnerSelector_ResourceType = {
  /** No resource type specified. */
  RESOURCE_TYPE_UNSPECIFIED: 'RESOURCE_TYPE_UNSPECIFIED',
  /** A workspace job. */
  JOB: 'JOB',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type OwnerSelector_ResourceType =
  | (typeof OwnerSelector_ResourceType)[keyof typeof OwnerSelector_ResourceType]
  | (string & {});

/** Asset types that have a run-as identity. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RunAsSelector_ResourceType = {
  /** No resource type specified. */
  RESOURCE_TYPE_UNSPECIFIED: 'RESOURCE_TYPE_UNSPECIFIED',
  /** A workspace job. */
  JOB: 'JOB',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type RunAsSelector_ResourceType =
  | (typeof RunAsSelector_ResourceType)[keyof typeof RunAsSelector_ResourceType]
  | (string & {});

/** Asset types that support selection by tag. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TagSelector_ResourceType = {
  /** No resource type specified. */
  RESOURCE_TYPE_UNSPECIFIED: 'RESOURCE_TYPE_UNSPECIFIED',
  /** A workspace job. */
  JOB: 'JOB',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type TagSelector_ResourceType =
  | (typeof TagSelector_ResourceType)[keyof typeof TagSelector_ResourceType]
  | (string & {});

/**
 * Controls which maintenance actions the agent may take automatically.
 * A mode must be explicitly set.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ZeroOpsAgent_AutomaticMaintenance_Mode = {
  /** Unspecified mode. Set an explicit mode instead. */
  MODE_UNSPECIFIED: 'MODE_UNSPECIFIED',
  /** Automatic retries for transient failures are coming soon. This mode is not yet active. */
  BASIC_RETRY_ONLY: 'BASIC_RETRY_ONLY',
  /** The agent takes no automatic maintenance actions. */
  NO_AUTOMATIC_MAINTENANCE: 'NO_AUTOMATIC_MAINTENANCE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ZeroOpsAgent_AutomaticMaintenance_Mode =
  | (typeof ZeroOpsAgent_AutomaticMaintenance_Mode)[keyof typeof ZeroOpsAgent_AutomaticMaintenance_Mode]
  | (string & {});

/** Controls whether the agent investigates new issues. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ZeroOpsAgent_PauseStatus = {
  /** Uses the server default. */
  PAUSE_STATUS_UNSPECIFIED: 'PAUSE_STATUS_UNSPECIFIED',
  /** Allows new investigations to start. */
  UNPAUSED: 'UNPAUSED',
  /** Prevents new investigations; running work may finish. */
  PAUSED: 'PAUSED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ZeroOpsAgent_PauseStatus =
  | (typeof ZeroOpsAgent_PauseStatus)[keyof typeof ZeroOpsAgent_PauseStatus]
  | (string & {});

/**
 * Selects all eligible assets that the agent's execution identity can access,
 * limited to the specified resource types.
 */
export interface AllAccessibleSelector {
  /**
   * Asset types to select. If empty, selects every type supported by this
   * selector, including types added in the future. Specify types to restrict
   * selection to that set. Duplicate and unsupported values are invalid.
   */
  resourceTypes?: AllAccessibleSelector_ResourceType[] | undefined;
}

/** Request to create a ZeroOps Agent with the specified configuration. */
export interface CreateZeroOpsAgentRequest {
  /** The configuration for the new agent. Its `name` and output-only fields are ignored. */
  zeroOpsAgent?: ZeroOpsAgent | undefined;
  /**
   * Optional client-chosen ID: 1-63 lowercase ASCII letters, digits, or hyphens;
   * for example, `daily-monitor` produces `agents/daily-monitor`.
   * If you omit the ID, the server generates one. If the ID is already in use,
   * the API returns either `ALREADY_EXISTS` or `RESOURCE_ALREADY_EXISTS`.
   */
  zeroOpsAgentId?: string | undefined;
}

/** Request to remove a ZeroOps Agent. */
export interface DeleteZeroOpsAgentRequest {
  /** The agent to remove, identified by its resource name: `agents/{zero_ops_agent_id}`. */
  name?: string | undefined;
}

/** Receivers to notify when one type of ZeroOps event occurs. */
export interface EventSubscription {
  /** The event that triggers notifications. */
  eventType?: NotificationEventType | undefined;
  /**
   * A list of 1 to 25 unique notification destinations.
   * To stop notifying everyone about this event type, remove its entry.
   */
  receivers?: Receiver[] | undefined;
}

/** Identifies assets to exclude from monitoring. */
export interface ExcludeAssetSelector {
  selector?:
    | {
        $case: 'jobId';
        /** ID of a job to exclude. Supports up to 100 job exclusions per scope. */
        jobId: string;
      }
    | undefined;
}

/** The user or service principal whose permissions the agent uses to investigate issues. */
export interface ExecutionIdentity {
  identity?:
    | {
        $case: 'userName';
        /** Workspace user's email address. */
        userName: string;
      }
    | {
        $case: 'servicePrincipalName';
        /** Service principal application ID (UUID). */
        servicePrincipalName: string;
      }
    | undefined;
}

/** Request to retrieve a ZeroOps Agent's notification subscription. */
export interface GetZeroOpsAgentNotificationSubscriptionRequest {
  /**
   * The notification subscription to retrieve, identified by the resource name
   * `agents/{zero_ops_agent_id}/notificationSubscription`.
   */
  name?: string | undefined;
}

/** Request to retrieve a ZeroOps Agent by resource name. */
export interface GetZeroOpsAgentRequest {
  /** The agent to retrieve, identified by its resource name: `agents/{zero_ops_agent_id}`. */
  name?: string | undefined;
}

/** A rule identifying assets whose health ZeroOps should maintain. */
export interface IncludeAssetSelector {
  selector?:
    | {
        $case: 'jobId';
        /**
         * ID of a job to monitor. Supports up to 100 job selectors per scope list.
         * Use other selectors, such as `tag`, to monitor more jobs.
         */
        jobId: string;
      }
    | {
        $case: 'schema';
        /**
         * Fully qualified name of a Unity Catalog schema whose tables the agent monitors,
         * in the format `catalog.schema`. Supports up to 500 schema selectors per scope list.
         *
         * Newly added schemas must be accessible to the caller and have Data Quality Monitoring
         * (DQM) enabled. This API does not enable DQM. Without DQM, ZeroOps cannot detect
         * data quality issues in the schema.
         */
        schema: string;
      }
    | {
        $case: 'tag';
        /**
         * Selects assets carrying this tag. Supports up to 10 tag selectors per
         * scope list.
         */
        tag: TagSelector;
      }
    | {
        $case: 'runAs';
        /**
         * Selects assets running as this identity. Supports up to 10 run-as selectors
         * per scope list.
         */
        runAs: RunAsSelector;
      }
    | {
        $case: 'owner';
        /**
         * Selects assets owned by the specified identity. Supports one owner selector
         * per scope list.
         */
        owner: OwnerSelector;
      }
    | {
        $case: 'allAccessible';
        /**
         * Selects assets that the agent's execution identity can access
         * (for example, assets on which the identity has the `CAN_VIEW` permission level,
         * or all assets if the execution identity has admin privileges).
         * Supports one all-accessible selector per scope list.
         */
        allAccessible: AllAccessibleSelector;
      }
    | undefined;
}

/** Request to list ZeroOps Agents the caller can view. */
export interface ListZeroOpsAgentsRequest {
  /**
   * Maximum number of agents to return. If `page_size` is omitted or set to 0, the default is 20.
   * Values greater than 20 are reduced to 20; negative values return `INVALID_PARAMETER_VALUE`.
   * The service may return fewer results, including zero, with a next-page token.
   */
  pageSize?: number | undefined;
  /**
   * The `next_page_token` returned by the previous list response. Omit it to
   * retrieve the first page. Tokens are opaque and at most 4,096 ASCII characters.
   * Use the same workspace, caller, and request parameters; only `page_size`
   * may change. Invalid or expired tokens return `INVALID_PARAMETER_VALUE`;
   * restart listing without a token. Tokens grant no access.
   */
  pageToken?: string | undefined;
}

/** A page of ZeroOps Agents the caller can view, with a token for the next page. */
export interface ListZeroOpsAgentsResponse {
  /** Agents with their full configuration. Result order is not guaranteed. */
  zeroOpsAgents?: ZeroOpsAgent[] | undefined;
  /**
   * Pass this token as `page_token` in the next request to continue listing.
   * At most 4,096 ASCII characters. Empty only when there are no more results.
   */
  nextPageToken?: string | undefined;
}

/**
 * Selects assets owned by a particular user or service principal.
 * Ownership selection does not change the agent's execution identity.
 */
export interface OwnerSelector {
  /**
   * Asset types to select. If empty, selects every type supported by this
   * selector, including types added in the future. Specify types to restrict
   * selection to that set. Duplicate and unsupported values are invalid.
   */
  resourceTypes?: OwnerSelector_ResourceType[] | undefined;
  identity?:
    | {
        $case: 'userName';
        /** Workspace user's email address, at most 320 characters. */
        userName: string;
      }
    | {
        $case: 'servicePrincipalName';
        /** Service principal application ID (UUID). */
        servicePrincipalName: string;
      }
    | undefined;
}

/** A destination for ZeroOps notifications. */
export interface Receiver {
  receiver?:
    | {
        $case: 'destinationId';
        /** ID of an existing notification destination the caller is allowed to use. */
        destinationId: string;
      }
    | undefined;
}

/** Selects assets configured to run as a particular user or service principal. */
export interface RunAsSelector {
  /**
   * Asset types to select. If empty, selects every type supported by this
   * selector, including types added in the future. Specify types to restrict
   * selection to that set. Duplicate and unsupported values are rejected.
   */
  resourceTypes?: RunAsSelector_ResourceType[] | undefined;
  identity?:
    | {
        $case: 'userName';
        /** Workspace user's email address, at most 320 characters. */
        userName: string;
      }
    | {
        $case: 'servicePrincipalName';
        /** Service principal application ID (UUID). */
        servicePrincipalName: string;
      }
    | undefined;
}

/**
 * Selects assets with a matching tag. Keys and values are case-sensitive.
 * Surrounding whitespace is removed when the agent is saved.
 * Equivalent tag rules are rejected as duplicates. An unset value and an empty
 * value are treated as equivalent.
 */
export interface TagSelector {
  /**
   * Asset types to select. If empty, selects every type supported by this
   * selector, including types added in the future. Specify types to restrict
   * selection to that set. Duplicate and unsupported values are rejected.
   */
  resourceTypes?: TagSelector_ResourceType[] | undefined;
  /** Specifies the tag key, which must contain 1-127 characters. */
  key?: string | undefined;
  /**
   * Specifies the tag value, which can contain at most 256 characters. If the value
   * is unset or empty, the selector matches any value for the specified key.
   */
  value?: string | undefined;
}

/** Request to replace a ZeroOps Agent's notification subscription. */
export interface UpdateZeroOpsAgentNotificationSubscriptionRequest {
  /**
   * The complete notification subscription. Set `name` to identify the agent's
   * notification subscription. An empty `event_subscriptions` list disables notifications.
   */
  zeroOpsAgentNotificationSubscription?:
    | ZeroOpsAgentNotificationSubscription
    | undefined;
  /** Must be `*` or `event_subscriptions`. Either replaces the whole `event_subscriptions` list. */
  updateMask?: FieldMask<ZeroOpsAgentNotificationSubscription> | undefined;
}

/** Request to update selected fields of a ZeroOps Agent. */
export interface UpdateZeroOpsAgentRequest {
  /**
   * The agent configuration with the desired changes. Set `name` to identify
   * the existing agent and `update_mask` to select the fields to update.
   */
  zeroOpsAgent?: ZeroOpsAgent | undefined;
  /**
   * Required, non-empty paths relative to `ZeroOpsAgent`. Supports `*` for full replacement
   * of mutable configuration. Repeated fields are replaced as a whole. If an optional field
   * is included in `update_mask` but omitted from the request, it is cleared.
   * Fields outside the mask are unchanged.
   * Output-only fields and their paths are ignored. Unknown fields, unknown
   * paths, and identifier changes return `INVALID_PARAMETER_VALUE`.
   *
   * Required configuration must remain valid after the update. Existing `job_id` and
   * `schema` selectors that reference deleted or inaccessible assets don't block
   * updates, including when the client sends an updated scope. New references are
   * rejected if the asset doesn't exist or the caller doesn't have access to it.
   * Note that if the run-as identity loses access to an asset, the agent won't
   * investigate any new issues with that asset, even if it remains in scope.
   */
  updateMask?: FieldMask<ZeroOpsAgent> | undefined;
}

/**
 * Genie ZeroOps Agents run in the background to maintain jobs and other
 * Databricks resources. They discover issues, investigate root causes,
 * and propose fixes to keep data and AI assets healthy.
 *
 * A ZeroOps Agent defines which assets to monitor, which identity to use when
 * investigating issues, and other maintenance settings.
 */
export interface ZeroOpsAgent {
  /**
   * The agent's immutable resource name, in the format `agents/{zero_ops_agent_id}`.
   * Ignored when creating an agent; identifies the agent when updating it.
   */
  name?: string | undefined;
  /**
   * User-provided display name for the agent, between 1 and 63 Unicode characters.
   * Must not be blank. Does not need to be unique. May be unset on existing agents.
   */
  displayName?: string | undefined;
  /**
   * User-provided description of the agent, at most 1,024 Unicode characters.
   * May be empty.
   */
  description?: string | undefined;
  /**
   * The identity used to investigate issues. Create requests and update requests
   * that change this field must set it to the caller or to a service principal
   * for which the caller has the `CAN_USE` permission. Update requests that resend
   * the unchanged identity don't require this permission.
   *
   * The agent can monitor assets and query data only if the `run_as` identity can access them.
   */
  runAs?: ExecutionIdentity | undefined;
  /**
   * Controls whether the agent investigates new issues. When unspecified, the behavior
   * defaults to `UNPAUSED`. If the agent was previously unpaused, pausing it does not
   * automatically disable data quality monitoring for referenced schemas.
   */
  pauseStatus?: ZeroOpsAgent_PauseStatus | undefined;
  /**
   * Rules defining which assets the agent monitors. If the scope is omitted or its
   * inclusion list is empty, the agent does not monitor any assets. When determining
   * the scope, all "include" rules are applied first, and then all "exclude" rules
   * are applied afterwards.
   */
  scope?: ZeroOpsAgentScope | undefined;
  /**
   * Path to a workspace file containing custom instructions for the agent.
   *
   * Custom instructions may contain guidance for the agent, such as
   * "Treat failures in development jobs as low priority."
   *
   * Paths must start with `/Workspace/`, for example, `/Workspace/Shared/zero_ops`.
   * Backslashes and `.` or `..` path segments are not supported.
   */
  customInstructionsPath?: string | undefined;
  /**
   * Configures automatic maintenance. This field must be explicitly set.
   *
   * Automatic maintenance is coming soon. `BASIC_RETRY_ONLY` will not trigger retries yet.
   */
  automaticMaintenance?: ZeroOpsAgent_AutomaticMaintenance | undefined;
  /** Time the agent was created, in UTC. */
  createTime?: Temporal.Instant | undefined;
  /** Time the agent configuration last changed, in UTC. */
  updateTime?: Temporal.Instant | undefined;
}

/** Controls which maintenance actions the agent may take automatically. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ZeroOpsAgent_AutomaticMaintenance {
  /**
   * Controls which maintenance actions the agent may take automatically.
   * This field must be explicitly set.
   *
   * Automatic maintenance is coming soon. `BASIC_RETRY_ONLY` will not trigger retries yet.
   */
  mode?: ZeroOpsAgent_AutomaticMaintenance_Mode | undefined;
}

/**
 * Configures who receives notifications for each ZeroOps event type.
 * Each agent has one notification subscription resource, initially with no
 * receivers configured.
 */
export interface ZeroOpsAgentNotificationSubscription {
  /**
   * The notification subscription's resource name, in the format
   * `agents/{zero_ops_agent_id}/notificationSubscription`.
   */
  name?: string | undefined;
  /**
   * Receivers for each event type. Each event type may appear only once.
   * An empty list disables notifications.
   */
  eventSubscriptions?: EventSubscription[] | undefined;
}

/**
 * Defines which assets are monitored by a ZeroOps Agent. An asset is selected when it
 * matches any inclusion selector and no exclusion selector. The agent can
 * monitor only eligible assets accessible to its execution identity.
 *
 * All selectors are limited to assets in the agent's workspace or its attached
 * Unity Catalog metastore.
 */
export interface ZeroOpsAgentScope {
  /**
   * Rules that select assets to monitor. An asset can match any rule in this
   * list; an empty list selects no assets.
   */
  include?: IncludeAssetSelector[] | undefined;
  /** Assets to exclude by ID, even if an inclusion rule matches. */
  exclude?: ExcludeAssetSelector[] | undefined;
}

export const unmarshalAllAccessibleSelectorSchema: z.ZodType<AllAccessibleSelector> =
  z
    .object({
      resource_types: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      resourceTypes: d.resource_types,
    }));

export const unmarshalCreateZeroOpsAgentRequestSchema: z.ZodType<CreateZeroOpsAgentRequest> =
  z
    .object({
      zero_ops_agent: z
        .lazy(() => unmarshalZeroOpsAgentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      zero_ops_agent_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      zeroOpsAgent: d.zero_ops_agent,
      zeroOpsAgentId: d.zero_ops_agent_id,
    }));

export const unmarshalDeleteZeroOpsAgentRequestSchema: z.ZodType<DeleteZeroOpsAgentRequest> =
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

export const unmarshalEventSubscriptionSchema: z.ZodType<EventSubscription> = z
  .object({
    event_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    receivers: z
      .array(z.lazy(() => unmarshalReceiverSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    eventType: d.event_type,
    receivers: d.receivers,
  }));

export const unmarshalExcludeAssetSelectorSchema: z.ZodType<ExcludeAssetSelector> =
  z
    .object({
      job_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      selector:
        d.job_id !== undefined
          ? {$case: 'jobId' as const, jobId: d.job_id}
          : undefined,
    }));

export const unmarshalExecutionIdentitySchema: z.ZodType<ExecutionIdentity> = z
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
    {message: 'ExecutionIdentity.Identity: multiple oneof members set'}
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

export const unmarshalGetZeroOpsAgentNotificationSubscriptionRequestSchema: z.ZodType<GetZeroOpsAgentNotificationSubscriptionRequest> =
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

export const unmarshalGetZeroOpsAgentRequestSchema: z.ZodType<GetZeroOpsAgentRequest> =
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

export const unmarshalIncludeAssetSelectorSchema: z.ZodType<IncludeAssetSelector> =
  z
    .object({
      job_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag: z
        .lazy(() => unmarshalTagSelectorSchema)
        .nullish()
        .transform(v => v ?? undefined),
      run_as: z
        .lazy(() => unmarshalRunAsSelectorSchema)
        .nullish()
        .transform(v => v ?? undefined),
      owner: z
        .lazy(() => unmarshalOwnerSelectorSchema)
        .nullish()
        .transform(v => v ?? undefined),
      all_accessible: z
        .lazy(() => unmarshalAllAccessibleSelectorSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.job_id, d.schema, d.tag, d.run_as, d.owner, d.all_accessible].filter(
          v => v !== undefined
        ).length <= 1,
      {message: 'IncludeAssetSelector.Selector: multiple oneof members set'}
    )
    .transform(d => ({
      selector:
        d.job_id !== undefined
          ? {$case: 'jobId' as const, jobId: d.job_id}
          : d.schema !== undefined
            ? {$case: 'schema' as const, schema: d.schema}
            : d.tag !== undefined
              ? {$case: 'tag' as const, tag: d.tag}
              : d.run_as !== undefined
                ? {$case: 'runAs' as const, runAs: d.run_as}
                : d.owner !== undefined
                  ? {$case: 'owner' as const, owner: d.owner}
                  : d.all_accessible !== undefined
                    ? {
                        $case: 'allAccessible' as const,
                        allAccessible: d.all_accessible,
                      }
                    : undefined,
    }));

export const unmarshalListZeroOpsAgentsRequestSchema: z.ZodType<ListZeroOpsAgentsRequest> =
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
    })
    .transform(d => ({
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListZeroOpsAgentsResponseSchema: z.ZodType<ListZeroOpsAgentsResponse> =
  z
    .object({
      zero_ops_agents: z
        .array(z.lazy(() => unmarshalZeroOpsAgentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      zeroOpsAgents: d.zero_ops_agents,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalOwnerSelectorSchema: z.ZodType<OwnerSelector> = z
  .object({
    resource_types: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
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
    {message: 'OwnerSelector.Identity: multiple oneof members set'}
  )
  .transform(d => ({
    resourceTypes: d.resource_types,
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

export const unmarshalReceiverSchema: z.ZodType<Receiver> = z
  .object({
    destination_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    receiver:
      d.destination_id !== undefined
        ? {$case: 'destinationId' as const, destinationId: d.destination_id}
        : undefined,
  }));

export const unmarshalRunAsSelectorSchema: z.ZodType<RunAsSelector> = z
  .object({
    resource_types: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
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
    {message: 'RunAsSelector.Identity: multiple oneof members set'}
  )
  .transform(d => ({
    resourceTypes: d.resource_types,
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

export const unmarshalTagSelectorSchema: z.ZodType<TagSelector> = z
  .object({
    resource_types: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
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
    resourceTypes: d.resource_types,
    key: d.key,
    value: d.value,
  }));

export const unmarshalUpdateZeroOpsAgentNotificationSubscriptionRequestSchema: z.ZodType<UpdateZeroOpsAgentNotificationSubscriptionRequest> =
  z
    .object({
      zero_ops_agent_notification_subscription: z
        .lazy(() => unmarshalZeroOpsAgentNotificationSubscriptionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<ZeroOpsAgentNotificationSubscription>(
            s,
            zeroOpsAgentNotificationSubscriptionFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      zeroOpsAgentNotificationSubscription:
        d.zero_ops_agent_notification_subscription,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateZeroOpsAgentRequestSchema: z.ZodType<UpdateZeroOpsAgentRequest> =
  z
    .object({
      zero_ops_agent: z
        .lazy(() => unmarshalZeroOpsAgentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<ZeroOpsAgent>(s, zeroOpsAgentFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      zeroOpsAgent: d.zero_ops_agent,
      updateMask: d.update_mask,
    }));

export const unmarshalZeroOpsAgentSchema: z.ZodType<ZeroOpsAgent> = z
  .object({
    name: z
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
    run_as: z
      .lazy(() => unmarshalExecutionIdentitySchema)
      .nullish()
      .transform(v => v ?? undefined),
    pause_status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    scope: z
      .lazy(() => unmarshalZeroOpsAgentScopeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    custom_instructions_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    automatic_maintenance: z
      .lazy(() => unmarshalZeroOpsAgent_AutomaticMaintenanceSchema)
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
  })
  .transform(d => ({
    name: d.name,
    displayName: d.display_name,
    description: d.description,
    runAs: d.run_as,
    pauseStatus: d.pause_status,
    scope: d.scope,
    customInstructionsPath: d.custom_instructions_path,
    automaticMaintenance: d.automatic_maintenance,
    createTime: d.create_time,
    updateTime: d.update_time,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalZeroOpsAgent_AutomaticMaintenanceSchema: z.ZodType<ZeroOpsAgent_AutomaticMaintenance> =
  z
    .object({
      mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      mode: d.mode,
    }));

export const unmarshalZeroOpsAgentNotificationSubscriptionSchema: z.ZodType<ZeroOpsAgentNotificationSubscription> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      event_subscriptions: z
        .array(z.lazy(() => unmarshalEventSubscriptionSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      eventSubscriptions: d.event_subscriptions,
    }));

export const unmarshalZeroOpsAgentScopeSchema: z.ZodType<ZeroOpsAgentScope> = z
  .object({
    include: z
      .array(z.lazy(() => unmarshalIncludeAssetSelectorSchema))
      .nullish()
      .transform(v => v ?? undefined),
    exclude: z
      .array(z.lazy(() => unmarshalExcludeAssetSelectorSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    include: d.include,
    exclude: d.exclude,
  }));

export const marshalAllAccessibleSelectorSchema: z.ZodType = z
  .object({
    resourceTypes: z.array(z.string()).optional(),
  })
  .transform(d => ({
    resource_types: d.resourceTypes,
  }));

export const marshalCreateZeroOpsAgentRequestSchema: z.ZodType = z
  .object({
    zeroOpsAgent: z.lazy(() => marshalZeroOpsAgentSchema).optional(),
    zeroOpsAgentId: z.string().optional(),
  })
  .transform(d => ({
    zero_ops_agent: d.zeroOpsAgent,
    zero_ops_agent_id: d.zeroOpsAgentId,
  }));

export const marshalDeleteZeroOpsAgentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalEventSubscriptionSchema: z.ZodType = z
  .object({
    eventType: z.string().optional(),
    receivers: z.array(z.lazy(() => marshalReceiverSchema)).optional(),
  })
  .transform(d => ({
    event_type: d.eventType,
    receivers: d.receivers,
  }));

export const marshalExcludeAssetSelectorSchema: z.ZodType = z
  .object({
    selector: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('jobId'), jobId: z.string()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.selector?.$case === 'jobId' && {job_id: d.selector.jobId}),
  }));

export const marshalExecutionIdentitySchema: z.ZodType = z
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

export const marshalGetZeroOpsAgentNotificationSubscriptionRequestSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
    })
    .transform(d => ({
      name: d.name,
    }));

export const marshalGetZeroOpsAgentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalIncludeAssetSelectorSchema: z.ZodType = z
  .object({
    selector: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('jobId'), jobId: z.string()}),
        z.object({$case: z.literal('schema'), schema: z.string()}),
        z.object({
          $case: z.literal('tag'),
          tag: z.lazy(() => marshalTagSelectorSchema),
        }),
        z.object({
          $case: z.literal('runAs'),
          runAs: z.lazy(() => marshalRunAsSelectorSchema),
        }),
        z.object({
          $case: z.literal('owner'),
          owner: z.lazy(() => marshalOwnerSelectorSchema),
        }),
        z.object({
          $case: z.literal('allAccessible'),
          allAccessible: z.lazy(() => marshalAllAccessibleSelectorSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.selector?.$case === 'jobId' && {job_id: d.selector.jobId}),
    ...(d.selector?.$case === 'schema' && {schema: d.selector.schema}),
    ...(d.selector?.$case === 'tag' && {tag: d.selector.tag}),
    ...(d.selector?.$case === 'runAs' && {run_as: d.selector.runAs}),
    ...(d.selector?.$case === 'owner' && {owner: d.selector.owner}),
    ...(d.selector?.$case === 'allAccessible' && {
      all_accessible: d.selector.allAccessible,
    }),
  }));

export const marshalListZeroOpsAgentsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListZeroOpsAgentsResponseSchema: z.ZodType = z
  .object({
    zeroOpsAgents: z.array(z.lazy(() => marshalZeroOpsAgentSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    zero_ops_agents: d.zeroOpsAgents,
    next_page_token: d.nextPageToken,
  }));

export const marshalOwnerSelectorSchema: z.ZodType = z
  .object({
    resourceTypes: z.array(z.string()).optional(),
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
    resource_types: d.resourceTypes,
    ...(d.identity?.$case === 'userName' && {user_name: d.identity.userName}),
    ...(d.identity?.$case === 'servicePrincipalName' && {
      service_principal_name: d.identity.servicePrincipalName,
    }),
  }));

export const marshalReceiverSchema: z.ZodType = z
  .object({
    receiver: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('destinationId'),
          destinationId: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.receiver?.$case === 'destinationId' && {
      destination_id: d.receiver.destinationId,
    }),
  }));

export const marshalRunAsSelectorSchema: z.ZodType = z
  .object({
    resourceTypes: z.array(z.string()).optional(),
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
    resource_types: d.resourceTypes,
    ...(d.identity?.$case === 'userName' && {user_name: d.identity.userName}),
    ...(d.identity?.$case === 'servicePrincipalName' && {
      service_principal_name: d.identity.servicePrincipalName,
    }),
  }));

export const marshalTagSelectorSchema: z.ZodType = z
  .object({
    resourceTypes: z.array(z.string()).optional(),
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    resource_types: d.resourceTypes,
    key: d.key,
    value: d.value,
  }));

export const marshalUpdateZeroOpsAgentNotificationSubscriptionRequestSchema: z.ZodType =
  z
    .object({
      zeroOpsAgentNotificationSubscription: z
        .lazy(() => marshalZeroOpsAgentNotificationSubscriptionSchema)
        .optional(),
      updateMask: z
        .any()
        .transform((m: FieldMask) => m.toString())
        .optional(),
    })
    .transform(d => ({
      zero_ops_agent_notification_subscription:
        d.zeroOpsAgentNotificationSubscription,
      update_mask: d.updateMask,
    }));

export const marshalUpdateZeroOpsAgentRequestSchema: z.ZodType = z
  .object({
    zeroOpsAgent: z.lazy(() => marshalZeroOpsAgentSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    zero_ops_agent: d.zeroOpsAgent,
    update_mask: d.updateMask,
  }));

export const marshalZeroOpsAgentSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    displayName: z.string().optional(),
    description: z.string().optional(),
    runAs: z.lazy(() => marshalExecutionIdentitySchema).optional(),
    pauseStatus: z.string().optional(),
    scope: z.lazy(() => marshalZeroOpsAgentScopeSchema).optional(),
    customInstructionsPath: z.string().optional(),
    automaticMaintenance: z
      .lazy(() => marshalZeroOpsAgent_AutomaticMaintenanceSchema)
      .optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    display_name: d.displayName,
    description: d.description,
    run_as: d.runAs,
    pause_status: d.pauseStatus,
    scope: d.scope,
    custom_instructions_path: d.customInstructionsPath,
    automatic_maintenance: d.automaticMaintenance,
    create_time: d.createTime,
    update_time: d.updateTime,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalZeroOpsAgent_AutomaticMaintenanceSchema: z.ZodType = z
  .object({
    mode: z.string().optional(),
  })
  .transform(d => ({
    mode: d.mode,
  }));

export const marshalZeroOpsAgentNotificationSubscriptionSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    eventSubscriptions: z
      .array(z.lazy(() => marshalEventSubscriptionSchema))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    event_subscriptions: d.eventSubscriptions,
  }));

export const marshalZeroOpsAgentScopeSchema: z.ZodType = z
  .object({
    include: z
      .array(z.lazy(() => marshalIncludeAssetSelectorSchema))
      .optional(),
    exclude: z
      .array(z.lazy(() => marshalExcludeAssetSelectorSchema))
      .optional(),
  })
  .transform(d => ({
    include: d.include,
    exclude: d.exclude,
  }));

const executionIdentityFieldMaskSchema: FieldMaskSchema = {
  servicePrincipalName: {wire: 'service_principal_name'},
  userName: {wire: 'user_name'},
};

const zeroOpsAgentFieldMaskSchema: FieldMaskSchema = {
  automaticMaintenance: {
    wire: 'automatic_maintenance',
    children: () => zeroOpsAgent_AutomaticMaintenanceFieldMaskSchema,
  },
  createTime: {wire: 'create_time'},
  customInstructionsPath: {wire: 'custom_instructions_path'},
  description: {wire: 'description'},
  displayName: {wire: 'display_name'},
  name: {wire: 'name'},
  pauseStatus: {wire: 'pause_status'},
  runAs: {wire: 'run_as', children: () => executionIdentityFieldMaskSchema},
  scope: {wire: 'scope', children: () => zeroOpsAgentScopeFieldMaskSchema},
  updateTime: {wire: 'update_time'},
};

export function zeroOpsAgentFieldMask(
  ...paths: string[]
): FieldMask<ZeroOpsAgent> {
  return FieldMask.build<ZeroOpsAgent>(paths, zeroOpsAgentFieldMaskSchema);
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const zeroOpsAgent_AutomaticMaintenanceFieldMaskSchema: FieldMaskSchema = {
  mode: {wire: 'mode'},
};

const zeroOpsAgentNotificationSubscriptionFieldMaskSchema: FieldMaskSchema = {
  eventSubscriptions: {wire: 'event_subscriptions'},
  name: {wire: 'name'},
};

export function zeroOpsAgentNotificationSubscriptionFieldMask(
  ...paths: string[]
): FieldMask<ZeroOpsAgentNotificationSubscription> {
  return FieldMask.build<ZeroOpsAgentNotificationSubscription>(
    paths,
    zeroOpsAgentNotificationSubscriptionFieldMaskSchema
  );
}

const zeroOpsAgentScopeFieldMaskSchema: FieldMaskSchema = {
  exclude: {wire: 'exclude'},
  include: {wire: 'include'},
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

/** Converts AllAccessibleSelector messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AllAccessibleSelector = {
  /** Returns the JSON of the message. */
  toJson: (message: AllAccessibleSelector): string =>
    jsonBigint.stringify(marshalAllAccessibleSelectorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AllAccessibleSelector =>
    unmarshalAllAccessibleSelectorSchema.parse(parseJson(json)),
};

/** Converts CreateZeroOpsAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateZeroOpsAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateZeroOpsAgentRequest): string =>
    jsonBigint.stringify(marshalCreateZeroOpsAgentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateZeroOpsAgentRequest =>
    unmarshalCreateZeroOpsAgentRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteZeroOpsAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteZeroOpsAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteZeroOpsAgentRequest): string =>
    jsonBigint.stringify(marshalDeleteZeroOpsAgentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteZeroOpsAgentRequest =>
    unmarshalDeleteZeroOpsAgentRequestSchema.parse(parseJson(json)),
};

/** Converts EventSubscription messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EventSubscription = {
  /** Returns the JSON of the message. */
  toJson: (message: EventSubscription): string =>
    jsonBigint.stringify(marshalEventSubscriptionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EventSubscription =>
    unmarshalEventSubscriptionSchema.parse(parseJson(json)),
};

/** Converts ExcludeAssetSelector messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExcludeAssetSelector = {
  /** Returns the JSON of the message. */
  toJson: (message: ExcludeAssetSelector): string =>
    jsonBigint.stringify(marshalExcludeAssetSelectorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExcludeAssetSelector =>
    unmarshalExcludeAssetSelectorSchema.parse(parseJson(json)),
};

/** Converts ExecutionIdentity messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExecutionIdentity = {
  /** Returns the JSON of the message. */
  toJson: (message: ExecutionIdentity): string =>
    jsonBigint.stringify(marshalExecutionIdentitySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExecutionIdentity =>
    unmarshalExecutionIdentitySchema.parse(parseJson(json)),
};

/** Converts GetZeroOpsAgentNotificationSubscriptionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetZeroOpsAgentNotificationSubscriptionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetZeroOpsAgentNotificationSubscriptionRequest): string =>
    jsonBigint.stringify(
      marshalGetZeroOpsAgentNotificationSubscriptionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetZeroOpsAgentNotificationSubscriptionRequest =>
    unmarshalGetZeroOpsAgentNotificationSubscriptionRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetZeroOpsAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetZeroOpsAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetZeroOpsAgentRequest): string =>
    jsonBigint.stringify(marshalGetZeroOpsAgentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetZeroOpsAgentRequest =>
    unmarshalGetZeroOpsAgentRequestSchema.parse(parseJson(json)),
};

/** Converts IncludeAssetSelector messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IncludeAssetSelector = {
  /** Returns the JSON of the message. */
  toJson: (message: IncludeAssetSelector): string =>
    jsonBigint.stringify(marshalIncludeAssetSelectorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IncludeAssetSelector =>
    unmarshalIncludeAssetSelectorSchema.parse(parseJson(json)),
};

/** Converts ListZeroOpsAgentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListZeroOpsAgentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListZeroOpsAgentsRequest): string =>
    jsonBigint.stringify(marshalListZeroOpsAgentsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListZeroOpsAgentsRequest =>
    unmarshalListZeroOpsAgentsRequestSchema.parse(parseJson(json)),
};

/** Converts ListZeroOpsAgentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListZeroOpsAgentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListZeroOpsAgentsResponse): string =>
    jsonBigint.stringify(marshalListZeroOpsAgentsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListZeroOpsAgentsResponse =>
    unmarshalListZeroOpsAgentsResponseSchema.parse(parseJson(json)),
};

/** Converts OwnerSelector messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OwnerSelector = {
  /** Returns the JSON of the message. */
  toJson: (message: OwnerSelector): string =>
    jsonBigint.stringify(marshalOwnerSelectorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OwnerSelector =>
    unmarshalOwnerSelectorSchema.parse(parseJson(json)),
};

/** Converts Receiver messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Receiver = {
  /** Returns the JSON of the message. */
  toJson: (message: Receiver): string =>
    jsonBigint.stringify(marshalReceiverSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Receiver =>
    unmarshalReceiverSchema.parse(parseJson(json)),
};

/** Converts RunAsSelector messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RunAsSelector = {
  /** Returns the JSON of the message. */
  toJson: (message: RunAsSelector): string =>
    jsonBigint.stringify(marshalRunAsSelectorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RunAsSelector =>
    unmarshalRunAsSelectorSchema.parse(parseJson(json)),
};

/** Converts TagSelector messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TagSelector = {
  /** Returns the JSON of the message. */
  toJson: (message: TagSelector): string =>
    jsonBigint.stringify(marshalTagSelectorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TagSelector =>
    unmarshalTagSelectorSchema.parse(parseJson(json)),
};

/** Converts UpdateZeroOpsAgentNotificationSubscriptionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateZeroOpsAgentNotificationSubscriptionRequest = {
  /** Returns the JSON of the message. */
  toJson: (
    message: UpdateZeroOpsAgentNotificationSubscriptionRequest
  ): string =>
    jsonBigint.stringify(
      marshalUpdateZeroOpsAgentNotificationSubscriptionRequestSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateZeroOpsAgentNotificationSubscriptionRequest =>
    unmarshalUpdateZeroOpsAgentNotificationSubscriptionRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateZeroOpsAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateZeroOpsAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateZeroOpsAgentRequest): string =>
    jsonBigint.stringify(marshalUpdateZeroOpsAgentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateZeroOpsAgentRequest =>
    unmarshalUpdateZeroOpsAgentRequestSchema.parse(parseJson(json)),
};

/** Converts ZeroOpsAgent messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ZeroOpsAgent = {
  /** Returns the JSON of the message. */
  toJson: (message: ZeroOpsAgent): string =>
    jsonBigint.stringify(marshalZeroOpsAgentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ZeroOpsAgent =>
    unmarshalZeroOpsAgentSchema.parse(parseJson(json)),
};

/** Converts ZeroOpsAgent_AutomaticMaintenance messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ZeroOpsAgent_AutomaticMaintenance = {
  /** Returns the JSON of the message. */
  toJson: (message: ZeroOpsAgent_AutomaticMaintenance): string =>
    jsonBigint.stringify(
      marshalZeroOpsAgent_AutomaticMaintenanceSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ZeroOpsAgent_AutomaticMaintenance =>
    unmarshalZeroOpsAgent_AutomaticMaintenanceSchema.parse(parseJson(json)),
};

/** Converts ZeroOpsAgentNotificationSubscription messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ZeroOpsAgentNotificationSubscription = {
  /** Returns the JSON of the message. */
  toJson: (message: ZeroOpsAgentNotificationSubscription): string =>
    jsonBigint.stringify(
      marshalZeroOpsAgentNotificationSubscriptionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ZeroOpsAgentNotificationSubscription =>
    unmarshalZeroOpsAgentNotificationSubscriptionSchema.parse(parseJson(json)),
};

/** Converts ZeroOpsAgentScope messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ZeroOpsAgentScope = {
  /** Returns the JSON of the message. */
  toJson: (message: ZeroOpsAgentScope): string =>
    jsonBigint.stringify(marshalZeroOpsAgentScopeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ZeroOpsAgentScope =>
    unmarshalZeroOpsAgentScopeSchema.parse(parseJson(json)),
};
